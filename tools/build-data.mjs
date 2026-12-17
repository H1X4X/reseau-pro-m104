/**
 * Génère `js/data.js` à partir du support de cours PowerPoint et de la playlist YouTube.
 *
 * Usage : node tools/build-data.mjs [chemin/vers/Resume-Theorique-M104.pptx]
 *
 * Le fichier généré contient : les 4 parties, 12 chapitres, les 265 diapositives
 * (texte + images), les 10 QCM (60 questions) et les 87 vidéos de la playlist.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PPTX = process.argv[2] || 'C:\\doc\\Resume-Theorique-M104.pptx';
const EXTRACT = path.join(ROOT, 'tools', '.extract');
const SLIDES_DIR = path.join(EXTRACT, 'ppt', 'slides');
const MEDIA_DIR = path.join(EXTRACT, 'ppt', 'media');
const IMG_OUT = path.join(ROOT, 'assets', 'img');
const PLAYLIST_JSON = path.join(ROOT, 'tools', 'playlist.json');

if (!fs.existsSync(SLIDES_DIR)) {
  console.log('Extraction du PowerPoint…');
  fs.mkdirSync(EXTRACT, { recursive: true });
  const ps = `Add-Type -AssemblyName System.IO.Compression.FileSystem; ` +
    `[System.IO.Compression.ZipFile]::ExtractToDirectory('${PPTX.replace(/'/g, "''")}', '${EXTRACT.replace(/'/g, "''")}')`;
  execFileSync('powershell', ['-NoProfile', '-Command', ps], { stdio: 'inherit' });
}

const decode = (s) => s
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&apos;/g, "'").replace(/&#(\d+);/g, (_, d) => String.fromCharCode(+d))
  .replace(/&amp;/g, '&');

const clean = (s) => s
  .replace(/[\u200b\u00a0]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

// ---------------------------------------------------------------------------
// Diapositive de cours qui explique chaque question de QCM (recherche par mots-clés)
// ---------------------------------------------------------------------------
const STOP_WORDS = new Set(('a afin ainsi alors apres au aucun aucune aussi autre autres aux avant avec avoir bon bonne car ce cet cette ces chaque chez comme comment dans de des deux doit doivent donc dont du elle elles en encore est et etre eux fait faire font il ils je la le les leur leurs lui ma mais me meme mes moins mon ne ni non nos notre nous on ont ou par parce pas peu peut peuvent plus pour pourquoi quand que quel quelle quels quelles qui quoi sa sans se ses si son sont sous sur ta te tes toi ton tous tout toute toutes tres tu un une vos votre vous y reponse reponses vrai vraie vrais vraies').split(' '));
const keywordsOf = (s) => [...new Set(
  ((s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]+/g) || [])
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w))
    .map((w) => w.replace(/(aux|x)$/, '').replace(/(ees|ee|es|e|s)$/, '').replace(/(er|ez|ons|ent)$/, ''))
    .filter((w) => w.length >= 2),
)];

function rankSlides(question, slides) {
  const docs = slides.map((sl) => ({
    sl,
    title: new Set(keywordsOf(sl.title)),
    body: new Set(keywordsOf((sl.text || []).join(' '))),
  }));
  const n = docs.length;
  const df = {};
  for (const doc of docs) for (const t of new Set([...doc.title, ...doc.body])) df[t] = (df[t] || 0) + 1;
  const idf = (t) => Math.log((n + 1) / ((df[t] || 0) + 0.5)) + 1;
  const weights = {};
  for (const t of keywordsOf(question.question)) weights[t] = (weights[t] || 0) + 1;
  for (const ai of question.answer) for (const t of keywordsOf(question.options[ai])) weights[t] = (weights[t] || 0) + 2;
  return docs.map((doc) => {
    let score = 0;
    for (const [t, w] of Object.entries(weights)) {
      if (doc.title.has(t)) score += w * idf(t) * 3;
      else if (doc.body.has(t)) score += w * idf(t) * 1;
    }
    return { num: doc.sl.num, score };
  }).sort((a, b) => b.score - a.score || a.num - b.num);
}

/** Ajoute le champ slide (numero de diapositive) a chaque question, en cherchant d abord dans le chapitre puis dans tout le cours. */
function attachSupportSlides(quizzes, parts) {
  const allSlides = parts.flatMap((p) => p.chapters.flatMap((c) => c.sections.flatMap((s) => s.slides)));
  for (const quiz of quizzes) {
    const chapter = parts.flatMap((p) => p.chapters).find((c) => c.id === quiz.chapterId);
    const chapterSlides = chapter ? chapter.sections.flatMap((s) => s.slides) : [];
    for (const question of quiz.questions) {
      if (!chapterSlides.length) continue;
      const inChapter = rankSlides(question, chapterSlides)[0];
      let pick = inChapter.num;
      if (inChapter.score < 18) {
        const global = rankSlides(question, allSlides)[0];
        if (global.score >= 20 && global.score >= inChapter.score * 2.2) pick = global.num;
      }
      question.slide = pick;
    }
  }
}

const shapes = (xml) => [...xml.matchAll(/<p:sp>([\s\S]*?)<\/p:sp>/g)].map((m) => m[1]);
const paragraphs = (shape) => [...shape.matchAll(/<a:p(?:\s[^>]*)?>([\s\S]*?)<\/a:p>/g)].map((m) => m[1]);

function paragraphText(fragment) {
  return clean([...fragment.matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)]
    .map((m) => decode(m[1])).join(''));
}

function slideParagraphs(xml) {
  const out = [];
  for (const shape of shapes(xml)) {
    for (const p of paragraphs(shape)) {
      const t = paragraphText(p);
      if (t) out.push(t);
    }
  }
  return out;
}

function slideImages(num, xml) {
  const relFile = path.join(SLIDES_DIR, '_rels', `slide${num}.xml.rels`);
  if (!fs.existsSync(relFile)) return [];
  const relXml = fs.readFileSync(relFile, 'utf8');
  const map = new Map();
  for (const m of relXml.matchAll(/<Relationship\b[^>]*\bId="([^"]+)"[^>]*\bTarget="([^"]+)"/g)) {
    if (/media\//.test(m[2])) map.set(m[1], path.basename(m[2]));
  }
  const images = [];
  for (const m of xml.matchAll(/<a:blip\b[^>]*\br:embed="([^"]+)"/g)) {
    const file = map.get(m[1]);
    if (file && !images.includes(file)) images.push(file);
  }
  return images;
}

/** Extrait les questions d'une diapo "Réponses" : le bon choix est en gras orange FF7800. */
function quizFromAnswerSlide(xml) {
  const questions = [];
  for (const shape of shapes(xml)) {
    let current = null;
    for (const p of paragraphs(shape)) {
      const runs = [...p.matchAll(/<a:r>([\s\S]*?)<\/a:r>/g)].map((m) => {
        const body = m[1];
        return {
          text: decode((body.match(/<a:t>([\s\S]*?)<\/a:t>/) || [, ''])[1]),
          orange: /srgbClr val="FF7800"/i.test(body),
          bold: /<a:rPr[^>]*\bb="1"/.test(body),
        };
      });
      const text = clean(runs.map((r) => r.text).join(''));
      if (!text) continue;
      const isCorrect = runs.some((r) => r.orange);
      const isQuestion = runs.some((r) => r.bold) && !isCorrect;
      if (isQuestion) {
        current = { question: text, options: [], answer: [] };
        questions.push(current);
      } else if (current && runs.length) {
        if (!current.options.includes(text)) {
          if (isCorrect) current.answer.push(current.options.length);
          current.options.push(text);
        }
      }
    }
  }
  return questions.filter((q) => q.options.length >= 2 && q.answer.length >= 1);
}

// ---------------------------------------------------------------------------
// Structure du cours (diapositives 1 → 265)
// ---------------------------------------------------------------------------
const PARTS = [
  {
    id: 'p1', number: 1, title: 'Notions de base du réseau informatique', hours: 30,
    description: 'Types de réseaux, topologies, Ethernet, supports de transmission et systèmes numériques.',
    chapters: [
      { id: 'p1c1', number: 1, title: 'Les différents types de réseaux', hours: 5, from: 5, to: 33, quizSlide: 33, ep: '0-2,7-9' },
      { id: 'p1c2', number: 2, title: 'Les réseaux locaux', hours: 10, from: 34, to: 60, quizSlide: 60, ep: '3-6' },
      { id: 'p1c3', number: 3, title: 'Les supports de transmission Ethernet', hours: 10, from: 61, to: 73, ep: '13-16' },
      { id: 'p1c4', number: 4, title: 'Les systèmes numériques', hours: 5, from: 74, to: 81, quizSlide: 83, ep: '' },
    ],
  },
  {
    id: 'p2', number: 2, title: 'Modèles et protocoles de communication IP', hours: 30,
    description: 'Modèles OSI et TCP/IP, commutation, adressage IP et protocoles de services.',
    chapters: [
      { id: 'p2c1', number: 1, title: 'Les modèles OSI et TCP/IP', hours: 5, from: 85, to: 111, quizSlide: 111, ep: '10-12' },
      { id: 'p2c2', number: 2, title: 'Comprendre la commutation Ethernet', hours: 5, from: 112, to: 125, quizSlide: 125, ep: '57-59' },
      { id: 'p2c3', number: 3, title: 'L’adressage IP', hours: 10, from: 126, to: 148, quizSlide: 148, ep: '17-41' },
      { id: 'p2c4', number: 4, title: 'Protocoles et services réseau', hours: 10, from: 149, to: 166, quizSlide: 166, ep: '41-46' },
    ],
  },
  {
    id: 'p3', number: 3, title: 'Application des bases de la commutation', hours: 25,
    description: 'Switchs, conception et dépannage d’un LAN, mise en œuvre des VLAN.',
    chapters: [
      { id: 'p3c1', number: 1, title: 'Définir la commutation', hours: 5, from: 168, to: 175, ep: '53-59' },
      { id: 'p3c2', number: 2, title: 'Mise en place d’un réseau LAN', hours: 10, from: 176, to: 197, quizSlide: 199, ep: '46-52' },
      { id: 'p3c3', number: 3, title: 'Mise en œuvre des VLAN', hours: 10, from: 200, to: 216, quizSlide: 218, ep: '60-73' },
    ],
  },
  {
    id: 'p4', number: 4, title: 'Mise en œuvre du routage d’un réseau d’entreprise', hours: 30,
    description: 'Fonctionnement du routage, routes statiques et protocole RIP.',
    chapters: [
      { id: 'p4c1', number: 1, title: 'Fonctionnement du routage', hours: 15, from: 220, to: 245, quizSlide: 247, ep: '74-80' },
      { id: 'p4c2', number: 2, title: 'Le routage dynamique', hours: 15, from: 248, to: 263, quizSlide: 265, ep: '81-86' },
    ],
  },
];

// ---------------------------------------------------------------------------
// Lecture des vidéos de la playlist
// ---------------------------------------------------------------------------
const videos = [];
if (fs.existsSync(PLAYLIST_JSON)) {
  const raw = fs.readFileSync(PLAYLIST_JSON, 'utf8').replace(/^\uFEFF/, '');
  const pl = JSON.parse(raw);
  for (const e of pl.entries || []) {
    const title = clean(e.title || '');
    const m = title.match(/^EP0*(\d+)\b/i);
    videos.push({
      id: e.id,
      ep: m ? Number(m[1]) : 0,
      title: title.replace(/^EP0*\d+\s*[-–—:.]?\s*/i, ''),
      fullTitle: title,
    });
  }
}

function epMatch(spec, ep) {
  if (!spec) return false;
  return spec.split(',').some((part) => {
    const p = part.trim();
    if (!p) return false;
    if (/^\d+-\d+$/.test(p)) {
      const [a, b] = p.split('-').map(Number);
      return ep >= a && ep <= b;
    }
    return Number(p) === ep;
  });
}

const chapterVideoIds = (spec) => videos.filter((v) => epMatch(spec, v.ep)).map((v) => v.id);

// ---------------------------------------------------------------------------
// Construction des chapitres
// ---------------------------------------------------------------------------
fs.mkdirSync(IMG_OUT, { recursive: true });
const usedImages = new Set();
let questionCounter = 0;
const quizzes = [];

function sectionTitle(p) {
  const m = p.match(/^(\d{2})\s*[-–]\s*(.+)$/);
  return m ? clean(m[2]) : null;
}

for (const part of PARTS) {
  for (const chapter of part.chapters) {
    const slides = [];
    let currentSection = null;

    for (let n = chapter.from; n <= chapter.to; n++) {
      const file = path.join(SLIDES_DIR, `slide${n}.xml`);
      if (!fs.existsSync(file)) continue;
      const xml = fs.readFileSync(file, 'utf8');
      const ps = slideParagraphs(xml);
      if (!ps.length) continue;
      const joined = ps.join(' ');
      if (/^Chapitre\s+\d+/i.test(joined)) continue;
      if (ps.slice(0, 3).some((p) => /^QCM$/i.test(p))) continue;

      const images = slideImages(n, xml);
      images.forEach((i) => usedImages.add(i));

      const sec = ps.map(sectionTitle).find(Boolean);
      if (sec && (!currentSection || currentSection.title !== sec)) {
        currentSection = { id: `${chapter.id}-s${slides.length + 1}`, title: sec, slides: [] };
        slides.push(currentSection);
      }
      const target = currentSection || { id: `${chapter.id}-s0`, title: 'Contenu du chapitre', slides: [] };
      if (!currentSection) slides.push(target);

      // Titre de la diapo = le paragraphe qui suit le libellé de section
      const secIdx = ps.findIndex((p) => sectionTitle(p) === sec);
      let title = '';
      for (let k = (secIdx < 0 ? 0 : secIdx + 1); k < ps.length; k++) {
        const cand = ps[k];
        if (cand.length >= 4 && cand.length <= 95 && !/^(PARTIE|QCM|Questions|Réponses)\b/i.test(cand)) {
          title = cand;
          break;
        }
      }
      target.slides.push({
        num: n,
        title: title || sec || `Diapositive ${n}`,
        text: ps,
        images,
      });
    }

    chapter.sections = slides.filter((s) => s.slides.length);
    chapter.videoIds = chapterVideoIds(chapter.ep);

    if (chapter.quizSlide) {
      const file = path.join(SLIDES_DIR, `slide${chapter.quizSlide}.xml`);
      if (fs.existsSync(file)) {
        const qs = quizFromAnswerSlide(fs.readFileSync(file, 'utf8'));
        if (qs.length) {
          questionCounter += qs.length;
          const quiz = {
            id: `q${quizzes.length + 1}`,
            chapterId: chapter.id,
            title: chapter.title,
            partId: part.id,
            questions: qs,
          };
          quizzes.push(quiz);
          chapter.quizId = quiz.id;
        }
      }
    }
    delete chapter.from; delete chapter.to; delete chapter.quizSlide; delete chapter.ep;
  }
}

// Diapositive explicative de chaque question de QCM
attachSupportSlides(quizzes, PARTS);

// Copie des images utilisées
for (const img of usedImages) {
  const src = path.join(MEDIA_DIR, img);
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(IMG_OUT, img));
}

const data = {
  meta: {
    title: 'Réseau Pro',
    course: 'M104 — Concevoir un réseau informatique',
    subtitle: 'Résumé théorique · Filière Infrastructure Digitale',
    hours: 120,
    playlistUrl: 'https://www.youtube.com/playlist?list=PLaGwJ6zqHsQdIDtgOi1xl53rLg3obsVcf',
    source: 'Resume-Theorique-M104.pptx',
  },
  stats: {
    parts: PARTS.length,
    chapters: PARTS.reduce((a, p) => a + p.chapters.length, 0),
    slides: 265,
    videos: videos.length,
    questions: questionCounter,
  },
  parts: PARTS,
  videos,
  quizzes,
};

const out = `/* Généré par tools/build-data.mjs — ne pas modifier à la main. */\nwindow.COURSE = ${JSON.stringify(data, null, 2)};\n`;
fs.mkdirSync(path.join(ROOT, 'js'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'js', 'data.js'), out, 'utf8');

console.log(`✓ ${data.stats.parts} parties, ${data.stats.chapters} chapitres, ${data.stats.slides} diapositives`);
console.log(`✓ ${quizzes.length} QCM / ${questionCounter} questions, ${videos.length} vidéos, ${usedImages.size} images`);
