/* ============================================================
   Réseau Pro — Pack Examen
   Mode examen blanc chronométré, banque de questions premium,
   flashcards et activation par clé.
   ============================================================ */
(() => {
  const C = window.COURSE;
  if (!C) return;
  const P = window.PREMIUM || { questions: [], flashcards: [] };
  const SHOP = window.PREMIUM_SHOP || {};
  const HASHES = Array.isArray(window.PREMIUM_KEY_HASHES) ? window.PREMIUM_KEY_HASHES : [];

  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const ICONS = {
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    left: '<path d="M19 12H5m6-6-6 6 6 6"/>',
    right: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    spark: '<path d="M12 3v4m0 10v4M3 12h4m10 0h4M5.6 5.6l2.8 2.8m7.2 7.2 2.8 2.8m0-12.8-2.8 2.8m-7.2 7.2-2.8 2.8"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    quiz: '<path d="M9 9a3 3 0 1 1 5.1 2.1c-.7.7-1.1 1.2-1.1 2.4M9 17.5h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"/>',
    play: '<path d="m8 5 11 7-11 7z" fill="currentColor" stroke="none"/>',
    cards: '<rect x="5" y="4" width="12" height="16" rx="2"/><path d="M9 20h8a2 2 0 0 0 2-2V8"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    lockOpen: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 7.5-2"/>',
  };
  const icon = (name, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;

  /* ---------------- Index du cours ---------------- */
  const chapters = C.parts.flatMap((p) => p.chapters.map((c) => ({ ...c, part: p, partId: p.id })));
  const chapterById = Object.fromEntries(chapters.map((c) => [c.id, c]));
  const partById = Object.fromEntries(C.parts.map((p) => [p.id, p]));
  const slideChapter = {};
  for (const c of chapters) for (const s of c.sections.flatMap((x) => x.slides)) slideChapter[s.num] = c.id;

  /* ---------------- Banque de questions ---------------- */
  const officialPool = [];
  for (const qz of C.quizzes) {
    const partId = qz.partId || chapterById[qz.chapterId]?.partId || 'p1';
    qz.questions.forEach((q, i) => {
      officialPool.push({
        id: `o-${qz.id}-${i}`,
        chapterId: qz.chapterId,
        partId,
        question: q.question,
        options: q.options,
        answer: q.answer,
        slide: q.slide,
        explanation: '',
        source: 'officiel',
      });
    });
  }
  const premiumPool = (P.questions || []).map((q) => ({
    ...q,
    partId: chapterById[q.chapterId]?.partId || 'p1',
    explanation: q.explanation || '',
    source: 'premium',
  }));
  const fullPool = [...officialPool, ...premiumPool];
  const byId = Object.fromEntries(fullPool.map((q) => [q.id, q]));

  /* ---------------- Examens ---------------- */
  const EXAMS = [
    {
      id: 'decouverte', premium: false, seed: 7, count: 15, minutes: 15,
      title: 'Examen blanc découverte',
      desc: '15 questions officielles du cours, toutes parties confondues. Idéal pour découvrir le format de l’EFM.',
      quota: { p1: 4, p2: 4, p3: 4, p4: 3 },
    },
    {
      id: 'blanc-1', premium: true, seed: 101, count: 25, minutes: 30,
      title: 'Examen blanc n°1',
      desc: '25 questions (officielles + nouvelles), 30 minutes, correction détaillée et score par partie.',
      quota: { p1: 6, p2: 8, p3: 6, p4: 5 },
    },
    {
      id: 'blanc-2', premium: true, seed: 202, count: 25, minutes: 30,
      title: 'Examen blanc n°2',
      desc: 'Un second tirage différent pour tester votre régularité sur les 13 chapitres.',
      quota: { p1: 6, p2: 8, p3: 6, p4: 5 },
    },
    {
      id: 'blanc-3', premium: true, seed: 303, count: 25, minutes: 30,
      title: 'Examen blanc n°3',
      desc: 'Le troisième sujet pour arriver serein le jour de l’EFM.',
      quota: { p1: 6, p2: 8, p3: 6, p4: 5 },
    },
    {
      id: 'eclair', premium: true, random: true, count: 20, minutes: 20,
      title: 'Révision éclair',
      desc: '20 questions tirées au hasard dans toute la banque, différentes à chaque lancement.',
      quota: { p1: 5, p2: 6, p3: 5, p4: 4 },
    },
  ];

  /* ---------------- Aléatoire déterministe ---------------- */
  function mulberry32(seed) {
    return function () {
      let t = (seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rng) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function pickExamQuestions(exam) {
    const rng = mulberry32(exam.random ? (Date.now() & 0x7fffffff) : exam.seed);
    const pool = exam.premium ? fullPool : officialPool;
    const picked = [];
    for (const [partId, n] of Object.entries(exam.quota)) {
      const partQs = shuffle(pool.filter((q) => q.partId === partId), rng);
      picked.push(...partQs.slice(0, n));
    }
    return shuffle(picked, rng);
  }

  /* ---------------- Stockage local ---------------- */
  const STORE_KEY = 'reseaupro-exams-v1';
  const LICENSE_KEY = 'reseaupro-license-v1';
  const loadStore = () => {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
      if (s && typeof s === 'object') return { best: s.best || {}, history: Array.isArray(s.history) ? s.history : [] };
    } catch { /* stockage indisponible */ }
    return { best: {}, history: [] };
  };
  let store = loadStore();
  const saveStore = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch { /* stockage indisponible */ } };

  /* ---------------- SHA-256 synchrone (clés) ---------------- */
  function sha256(ascii) {
    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
    ];
    const H0 = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const bytes = [];
    for (let i = 0; i < ascii.length; i++) {
      const c = ascii.charCodeAt(i);
      if (c < 0x80) bytes.push(c);
      else if (c < 0x800) bytes.push(0xc0 | (c >> 6), 0x80 | (c & 63));
      else bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    }
    const bitLen = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    const hi = Math.floor(bitLen / 0x100000000);
    const lo = bitLen >>> 0;
    bytes.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255,
      (lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    const H = H0.slice();
    const w = new Array(64);
    for (let off = 0; off < bytes.length; off += 64) {
      for (let i = 0; i < 16; i++) {
        w[i] = ((bytes[off + i * 4] << 24) | (bytes[off + i * 4 + 1] << 16) | (bytes[off + i * 4 + 2] << 8) | bytes[off + i * 4 + 3]) | 0;
      }
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }
      let a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K[i] + w[i]) | 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0;
        d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    return H.map((x) => (x >>> 0).toString(16).padStart(8, '0')).join('');
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { sha256 };

  function normalizeKey(raw) {
    const clean = String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    const m = clean.match(/^RP([A-Z0-9]{12})$/);
    if (!m) return null;
    const s = m[1];
    return `RP-${s.slice(0, 4)}-${s.slice(4, 8)}-${s.slice(8, 12)}`;
  }

  let premiumActive = false;
  try {
    const saved = localStorage.getItem(LICENSE_KEY);
    const norm = saved ? normalizeKey(saved) : null;
    premiumActive = !!(norm && HASHES.includes(sha256(norm)));
  } catch { premiumActive = false; }

  let activationMsg = null; // { ok: bool, text: string }

  /* ---------------- Utilitaires ---------------- */
  const fmtTime = (ms) => {
    const total = Math.max(0, Math.ceil(ms / 1000));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };
  const fmtDate = (ts) => {
    try { return new Date(ts).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }); }
    catch { return ''; }
  };
  const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
  const isMulti = (q) => q.answer.length > 1 || /deux réponses|plusieurs réponses/i.test(q.question);
  const appRoot = () => $('#app');

  const SHARE_URL = 'https://h1x4x.github.io/reseau-pro-m104/efm-reseau-informatique.html';
  const shareHref = (text) => `https://wa.me/?text=${encodeURIComponent(text)}`;

  const slideLinkFor = (q) => {
    if (!q.slide) return '';
    const ch = slideChapter[q.slide] || q.chapterId;
    return `<a class="btn btn-ghost btn-sm ex-slide-link" href="#/cours/${esc(ch)}" data-focus-slide="${q.slide}">${icon('file')} Diapositive ${q.slide} du cours</a>`;
  };

  /* ---------------- Mode examen : état ---------------- */
  let rt = null;       // runtime de l'examen en cours
  let timerId = null;
  let fc = null;       // état des flashcards
  let lastFlash = null; // message temporaire (activation, etc.)

  function clearTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function startExam(exam) {
    if (exam.premium && !premiumActive) { location.hash = '#/premium'; return; }
    const qs = pickExamQuestions(exam);
    const now = Date.now();
    rt = {
      exam,
      qs,
      picks: qs.map(() => []),
      index: 0,
      startedAt: now,
      deadline: now + exam.minutes * 60 * 1000,
      finished: false,
      timeUp: false,
    };
    paint(runningHTML(), true);
    clearTimer();
    timerId = setInterval(tick, 250);
    tick();
  }

  function tick() {
    if (!rt || rt.finished) { clearTimer(); return; }
    const remaining = rt.deadline - Date.now();
    const el = $('#exTimer');
    if (el) {
      el.textContent = fmtTime(remaining);
      el.classList.toggle('low', remaining <= 60 * 1000);
    }
    if (remaining <= 0) finishExam(true);
  }

  function finishExam(timeUp) {
    if (!rt || rt.finished) return;
    rt.finished = true;
    rt.timeUp = !!timeUp;
    clearTimer();
    const results = rt.qs.map((q, i) => sameSet(rt.picks[i], q.answer));
    const score = results.filter(Boolean).length;
    const total = rt.qs.length;
    const entry = {
      examId: rt.exam.id,
      examTitle: rt.exam.title,
      score,
      total,
      date: Date.now(),
      durationSec: Math.round((Date.now() - rt.startedAt) / 1000),
    };
    const prev = store.best[rt.exam.id];
    if (!prev || score / total >= prev.score / prev.total) store.best[rt.exam.id] = { score, total, date: entry.date };
    store.history.unshift(entry);
    store.history = store.history.slice(0, 25);
    saveStore();
    rt.results = results;
    paint(resultHTML(), true);
  }

  /* ---------------- Vues : examen ---------------- */
  function bestBadge(examId) {
    const b = store.best[examId];
    if (!b) return '';
    const pct = Math.round((b.score / b.total) * 100);
    return `<span class="badge ${pct >= 60 ? 'green' : 'amber'}">${icon('check')} Meilleur score : ${b.score}/${b.total} (${pct} %)</span>`;
  }

  function examCard(exam) {
    const locked = exam.premium && !premiumActive;
    const best = store.best[exam.id];
    return `<article class="card ex-exam-card ${locked ? 'locked' : ''}">
      <div class="ex-exam-main">
        <div class="ex-exam-tags">
          <span class="badge ${exam.premium ? 'amber' : 'green'}">${exam.premium ? icon('spark') + ' Pack Examen' : icon('play') + ' Gratuit'}</span>
          <span class="badge">${icon('quiz')} ${exam.count} questions</span>
          <span class="badge">${icon('clock')} ${exam.minutes} min</span>
          ${bestBadge(exam.id)}
        </div>
        <h3>${esc(exam.title)}</h3>
        <p>${esc(exam.desc)}</p>
      </div>
      <div class="ex-exam-action">
        ${locked
          ? `<a class="btn btn-primary" href="#/premium">${icon('lock')} Débloquer · ${esc(SHOP.price || '49 MAD')}</a>`
          : `<button class="btn btn-primary" data-ex="start-exam" data-id="${exam.id}">${icon('play')} Commencer</button>`}
      </div>
    </article>`;
  }

  function historyHTML() {
    if (!store.history.length) return '';
    return `<section class="block" style="margin-top:30px">
      <div class="section-title" style="margin-top:0"><h2>Mes derniers essais</h2><div class="rule"></div></div>
      <div class="card ex-history">
        ${store.history.slice(0, 6).map((h) => {
          const pct = Math.round((h.score / h.total) * 100);
          return `<div class="ex-history-row">
            <span class="ex-h-title">${esc(h.examTitle)}</span>
            <span class="ex-h-date">${fmtDate(h.date)}</span>
            <span class="score ${pct >= 60 ? 'ok' : 'ko'}">${h.score}/${h.total} · ${pct} %</span>
          </div>`;
        }).join('')}
      </div>
    </section>`;
  }

  function examHomeHTML() {
    const free = EXAMS.filter((e) => !e.premium);
    const prem = EXAMS.filter((e) => e.premium);
    const totalQ = officialPool.length + premiumPool.length;
    return `<div class="container">
      <div class="page-head">
        <div class="breadcrumb"><a href="#/">Accueil</a><span class="sep">/</span><span>Examens blancs</span></div>
        <span class="eyebrow">Mode examen</span>
        <h1>Examens blancs chronométrés</h1>
        <p class="lead">Entraînez-vous dans les conditions de l’EFM : chrono, pas de correction immédiate, puis un corrigé détaillé avec le lien vers la diapositive du cours.</p>
        <div class="ex-kpis">
          <span class="badge primary">${icon('quiz')} ${totalQ} questions dans la banque</span>
          <span class="badge cyan">${icon('clock')} Chronométré</span>
          <span class="badge green">${icon('check')} Corrigé détaillé</span>
        </div>
      </div>

      ${!premiumActive ? `<div class="card ex-upsell">
        <div class="ex-upsell-text">
          <span class="eyebrow">Pack Examen</span>
          <strong>Débloquez ${EXAMS.filter((e) => e.premium).length} examens blancs, ${premiumPool.length} questions inédites et ${P.flashcards.length} flashcards</strong>
          <small>Paiement unique de ${esc(SHOP.price || '49 MAD')} · accès à vie sur cet appareil.</small>
        </div>
        <a class="btn btn-primary" href="#/premium">${icon('spark')} Découvrir le pack ${icon('right')}</a>
      </div>` : `<div class="card ex-active-banner">
        <span>${icon('lockOpen')} <strong>Pack Examen activé</strong> — tous les examens et les flashcards sont disponibles.</span>
        <a class="btn btn-outline btn-sm" href="#/fiches">${icon('cards')} Mes flashcards</a>
      </div>`}

      <div class="section-title"><h2>Gratuit</h2><div class="rule"></div></div>
      <div class="ex-exam-list">${free.map(examCard).join('')}</div>

      <div class="section-title"><h2>Pack Examen</h2><div class="rule"></div></div>
      <div class="ex-exam-list">${prem.map(examCard).join('')}</div>

      ${historyHTML()}

      <div class="card ex-share">
        <span>Tu connais des étudiants qui passent l’EFM réseau ? Partage-leur l’examen blanc gratuit :</span>
        <a class="btn btn-outline btn-sm" href="${shareHref('🎓 Examen blanc gratuit + corrigé pour l’EFM Réseau informatique (M103/M104) : ' + SHARE_URL)}" target="_blank" rel="noopener">Partager sur WhatsApp</a>
      </div>

      <div class="card ex-tips">
        <strong>${icon('spark')} Comment bien utiliser les examens blancs</strong>
        <ul>
          <li>Installez-vous au calme, sans cours ouvert, et respectez le chrono jusqu’au bout.</li>
          <li>Répondez d’abord aux questions faciles, puis revenez sur les plus difficiles via la grille de navigation.</li>
          <li>Après la correction, ouvrez la diapositive liée pour chaque erreur et refaites l’examen quelques jours plus tard.</li>
        </ul>
      </div>
    </div>`;
  }

  function runningHTML() {
    if (!rt) return examHomeHTML();
    const exam = rt.exam;
    const total = rt.qs.length;
    const i = rt.index;
    const q = rt.qs[i];
    const picked = rt.picks[i];
    const multi = isMulti(q);
    const remaining = Math.max(0, rt.deadline - Date.now());
    const unanswered = rt.picks.filter((p) => !p.length).length;
    return `<div class="container ex-shell">
      <div class="ex-topbar">
        <div class="ex-topbar-title">
          <button class="btn btn-ghost btn-sm" data-ex="exam-quit">${icon('left')} Quitter</button>
          <div>
            <span class="eyebrow">${esc(exam.title)}</span>
            <strong>Question ${i + 1} / ${total}</strong>
          </div>
        </div>
        <div class="ex-timer ${remaining <= 60000 ? 'low' : ''}" id="exTimer" aria-live="off">${fmtTime(remaining)}</div>
      </div>
      <div class="progress"><div class="progress-bar" style="width:${(i / total) * 100}%"></div></div>

      <nav class="ex-nav-grid" aria-label="Aller à une question">
        ${rt.qs.map((_, k) => `<button class="ex-dot ${k === i ? 'current' : ''} ${rt.picks[k].length ? 'answered' : ''}" data-ex="exam-goto" data-index="${k}" aria-label="Question ${k + 1}">${k + 1}</button>`).join('')}
      </nav>

      <div class="card quiz-card ex-question-card">
        <div class="question-label">Question ${i + 1} · ${esc(partById[q.partId]?.title || '')}${multi ? ' · plusieurs réponses possibles' : ''}</div>
        <div class="question-text">${esc(q.question)}</div>
        <div class="options">
          ${q.options.map((o, oi) => {
            const sel = picked.includes(oi);
            const letter = String.fromCharCode(65 + oi);
            return `<button class="option ${sel ? 'selected' : ''}" data-ex="exam-pick" data-index="${oi}">
              <span class="marker">${multi ? (sel ? icon('check') : letter) : letter}</span>
              <span>${esc(o)}</span>
            </button>`;
          }).join('')}
        </div>
        <div class="quiz-footer ex-footer">
          <button class="btn btn-ghost btn-sm" data-ex="exam-nav" data-dir="-1" ${i === 0 ? 'disabled' : ''}>${icon('left')} Précédent</button>
          <div class="ex-footer-right">
            <button class="btn btn-outline btn-sm" data-ex="exam-finish">Terminer l’examen</button>
            ${i + 1 >= total
              ? `<button class="btn btn-primary" data-ex="exam-finish">Terminer ${icon('check')}</button>`
              : `<button class="btn btn-primary" data-ex="exam-nav" data-dir="1">Suivant ${icon('right')}</button>`}
          </div>
        </div>
      </div>
      <p class="ex-running-hint">${unanswered ? `${unanswered} question${unanswered > 1 ? 's' : ''} sans réponse pour l’instant.` : 'Toutes les questions ont une réponse. Vous pouvez encore modifier vos choix.'}</p>
    </div>`;
  }

  function resultHTML() {
    const exam = rt.exam;
    const total = rt.qs.length;
    const score = rt.results.filter(Boolean).length;
    const pct = total ? Math.round((score / total) * 100) : 0;
    const msg = pct >= 90 ? 'Excellent ! Vous êtes prêt pour l’EFM.'
      : pct >= 70 ? 'Très bien ! Encore quelques notions à consolider.'
      : pct >= 50 ? 'Correct, mais révisez les chapitres où vous avez chuté.'
      : 'Il faut retravailler le cours avant de refaire cet examen.';

    const parts = C.parts.map((p) => {
      let t = 0, ok = 0;
      rt.qs.forEach((q, i) => { if (q.partId === p.id) { t++; if (rt.results[i]) ok++; } });
      return { p, t, ok };
    }).filter((x) => x.t > 0);

    const review = rt.qs.map((q, i) => {
      const ok = rt.results[i];
      const pickedText = rt.picks[i].map((a) => q.options[a]).join(' · ');
      const answerText = q.answer.map((a) => q.options[a]).join(' · ');
      return `<div class="review-item ex-review-item">
        <div class="r-q">${i + 1}. ${esc(q.question)}</div>
        <div class="r-picked">Votre réponse : ${pickedText ? esc(pickedText) : '<em>aucune</em>'}</div>
        ${ok ? `<div class="r-a ok">✔ Bonne réponse</div>` : `<div class="r-a ko">✘ Réponse attendue : ${esc(answerText)}</div>`}
        ${q.explanation ? `<div class="ex-explanation">${icon('spark')} <span>${esc(q.explanation)}</span></div>` : ''}
        <div class="ex-review-links">${slideLinkFor(q)}</div>
      </div>`;
    }).join('');

    const usedMin = Math.round((Date.now() - rt.startedAt) / 60000);
    return `<div class="container ex-shell">
      <div class="card result-card">
        <span class="eyebrow">${esc(exam.title)} ${rt.timeUp ? '· temps écoulé' : ''}</span>
        <div class="result-score">${score}<small> / ${total}</small></div>
        <p class="result-msg">${pct} % — ${msg}</p>
        <div class="ex-parts">
          ${parts.map(({ p, t, ok }) => {
            const pp = Math.round((ok / t) * 100);
            return `<div class="ex-part">
              <span class="ex-part-name">Partie ${p.number} · ${esc(p.title)}</span>
              <span class="ex-part-score ${pp >= 60 ? 'ok' : 'ko'}">${ok}/${t}</span>
            </div>`;
          }).join('')}
        </div>
        <p class="muted ex-used">Durée : ${usedMin} min ${pct >= 60 ? '' : '· Conseil : relisez les diapositives liées aux erreurs ci-dessous.'}</p>
        <div class="result-actions">
          <button class="btn btn-primary" data-ex="exam-restart" data-id="${exam.id}">${icon('refresh')} Refaire cet examen</button>
          <button class="btn btn-outline" data-ex="exam-back">${icon('left')} Tous les examens</button>
          ${!premiumActive ? `<a class="btn btn-outline" href="#/premium">${icon('spark')} Voir le Pack Examen</a>` : `<a class="btn btn-outline" href="#/fiches">${icon('cards')} Mes flashcards</a>`}
          <a class="btn btn-outline" href="${shareHref(`J’ai eu ${score}/${total} à l’examen blanc de Réseau informatique 💻 Teste-toi gratuitement : ` + SHARE_URL)}" target="_blank" rel="noopener">Partager sur WhatsApp</a>
        </div>
        <div class="answer-review">
          <h3 style="margin-bottom:8px">Corrigé détaillé</h3>
          ${review}
        </div>
      </div>
    </div>`;
  }

  /* ---------------- Vues : Pack Examen ---------------- */
  function orderHref() {
    if (SHOP.paymentUrl) return SHOP.paymentUrl;
    const hasRib = !!String(SHOP.rib || '').trim();
    const subject = encodeURIComponent(hasRib ? 'Preuve de paiement — Pack Examen Réseau Pro' : 'Commande Pack Examen Réseau Pro');
    const body = encodeURIComponent(
      hasRib
        ? `Bonjour,\n\nJe viens d’effectuer le virement de ${SHOP.price || '49 MAD'} pour le Pack Examen Réseau Pro.\n\nNom : \nDate du virement : \nRéférence / numéro de transaction : \n\nLa capture du virement est en pièce jointe.\n\nMerci !`
        : `Bonjour,\n\nJe souhaite commander le Pack Examen Réseau Pro (${SHOP.price || '49 MAD'}).\n\nNom : \nTéléphone : \nMéthode de paiement souhaitée : \n\nMerci !`
    );
    return `mailto:${SHOP.orderEmail || ''}?subject=${subject}&body=${body}`;
  }
  function contactLinks() {
    const links = [];
    if (SHOP.whatsapp) {
      const wa = /^https?:/i.test(SHOP.whatsapp) ? SHOP.whatsapp : `https://wa.me/${String(SHOP.whatsapp).replace(/\D/g, '')}`;
      links.push(`<a class="btn btn-outline btn-sm" href="${esc(wa)}" target="_blank" rel="noopener">WhatsApp ↗</a>`);
    }
    if (SHOP.instagram) {
      const ig = /^https?:/i.test(SHOP.instagram) ? SHOP.instagram : `https://instagram.com/${String(SHOP.instagram).replace(/^@/, '')}`;
      links.push(`<a class="btn btn-outline btn-sm" href="${esc(ig)}" target="_blank" rel="noopener">Instagram ↗</a>`);
    }
    if (SHOP.orderEmail) links.push(`<a class="btn btn-ghost btn-sm" href="mailto:${esc(SHOP.orderEmail)}">${icon('mail')} ${esc(SHOP.orderEmail)}</a>`);
    return links.join('');
  }

  function premiumHTML() {
    const totalQ = officialPool.length + premiumPool.length;
    const examsCount = EXAMS.filter((e) => e.premium).length;
    const fcCount = (P.flashcards || []).length;
    const payDirect = !!SHOP.paymentUrl;
    const rib = String(SHOP.rib || '').replace(/\s+/g, '');
    return `<div class="container ex-premium">
      <div class="breadcrumb"><a href="#/">Accueil</a><span class="sep">/</span><a href="#/examen">Examens blancs</a><span class="sep">/</span><span>Pack Examen</span></div>

      <section class="ex-hero">
        <div class="ex-hero-copy">
          <span class="eyebrow">Pack Examen · Réseau Pro</span>
          <h1>Passez votre EFM réseau avec confiance.</h1>
          <p class="lead">Tout ce qu’il faut pour s’entraîner en conditions réelles : une banque de ${totalQ} questions, ${examsCount} examens blancs chronométrés, des corrigés expliqués et des flashcards pour mémoriser l’essentiel.</p>
          <div class="ex-hero-badges">
            <span class="badge primary">${icon('quiz')} ${totalQ} questions</span>
            <span class="badge cyan">${icon('clock')} ${examsCount} examens chronométrés</span>
            <span class="badge green">${icon('cards')} ${fcCount} flashcards</span>
          </div>
        </div>
        <div class="card ex-price-card">
          ${premiumActive ? `
            <div class="ex-activated">
              <span class="ex-activated-icon">${icon('lockOpen')}</span>
              <strong>Pack activé sur cet appareil</strong>
              <small>Bon courage pour vos révisions !</small>
            </div>
            <a class="btn btn-primary ex-buy" href="#/examen">${icon('play')} Lancer un examen blanc</a>
            <a class="btn btn-outline ex-buy" href="#/fiches">${icon('cards')} Réviser les flashcards</a>
          ` : `
            <span class="eyebrow">Paiement unique</span>
            <div class="ex-price">${esc(SHOP.price || '49 MAD')}</div>
            <p class="ex-price-note">${esc(SHOP.priceNote || 'Accès à vie · mises à jour incluses')}</p>
            ${rib ? `
              <div class="ex-pay-box">
                <span class="ex-pay-label">${icon('file')} Virement bancaire — RIB</span>
                <div class="ex-rib-row">
                  <code class="ex-rib" id="ribValue">${esc(rib)}</code>
                  <button class="btn btn-outline btn-sm" type="button" data-ex="copy-rib" data-rib="${esc(rib)}">Copier</button>
                </div>
                ${SHOP.bankName ? `<small class="ex-bank-name">${esc(SHOP.bankName)}</small>` : ''}
              </div>
              <a class="btn btn-primary ex-buy" href="${esc(orderHref())}">${icon('mail')} Envoyer ma preuve de paiement</a>
              <small class="ex-order-note">1. Faites le virement de ${esc(SHOP.price || '49 MAD')} au RIB ci-dessus. 2. Envoyez la capture du virement par e-mail. 3. Recevez votre clé d’activation et débloquez le pack immédiatement.</small>
              <div class="ex-contact-links">${contactLinks()}</div>
            ` : `
              <a class="btn btn-primary ex-buy" href="${esc(orderHref())}" ${payDirect ? 'target="_blank" rel="noopener"' : ''}>${icon('mail')} ${payDirect ? 'Commander et payer' : 'Commander par e-mail'}</a>
              <small class="ex-order-note">${payDirect
                ? 'Après le paiement, envoyez votre preuve de paiement par e-mail pour recevoir votre clé d’activation.'
                : `Vous recevez les instructions de paiement par e-mail, puis votre clé d’activation dès réception du règlement.`}</small>
              <div class="ex-contact-links">${contactLinks()}</div>
            `}
          `}
        </div>
      </section>

      <div class="ex-feature-grid">
        <div class="card ex-feature">${icon('layers', 'ex-f-icon')}<strong>${premiumPool.length} questions inédites</strong><p>Rédigées spécialement pour le pack, avec explication et diapositive du cours pour chaque réponse. Ajoutées aux ${officialPool.length} questions officielles.</p></div>
        <div class="card ex-feature">${icon('clock', 'ex-f-icon')}<strong>${examsCount} examens blancs</strong><p>Trois sujets de 25 questions (30 min) et une révision éclair de 20 questions tirées au hasard, à chaque fois différentes.</p></div>
        <div class="card ex-feature">${icon('cards', 'ex-f-icon')}<strong>${fcCount} flashcards</strong><p>Les définitions, ports, protocoles et formules à connaître par cœur, avec filtre par chapitre et révision mélangée.</p></div>
        <div class="card ex-feature">${icon('spark', 'ex-f-icon')}<strong>Corrigés détaillés</strong><p>Score par partie, votre réponse, la bonne réponse, l’explication et un lien direct vers la diapositive à revoir.</p></div>
      </div>

      ${!premiumActive ? `
      <section class="card ex-activate-card">
        <div>
          <span class="eyebrow">Déjà une clé ?</span>
          <h2>Activer le Pack Examen</h2>
          <p class="lead">Saisissez la clé reçue après votre commande (format <code>RP-XXXX-XXXX-XXXX</code>). Elle reste enregistrée sur cet appareil.</p>
        </div>
        <form class="ex-activate-form" id="licForm" autocomplete="off">
          <input id="licInput" type="text" inputmode="text" autocapitalize="characters" spellcheck="false" placeholder="RP-XXXX-XXXX-XXXX" aria-label="Clé d’activation" maxlength="24">
          <button class="btn btn-primary" type="submit">${icon('lockOpen')} Activer</button>
        </form>
        <div id="licMsg" class="ex-lic-msg ${activationMsg ? (activationMsg.ok ? 'ok' : 'ko') : ''}" aria-live="polite">${activationMsg ? esc(activationMsg.text) : ''}</div>
      </section>` : ''}

      <section class="block ex-steps">
        <div class="section-title"><h2>Comment ça marche</h2><div class="rule"></div></div>
        <ol>
          <li><strong>Payez ${esc(SHOP.price || '49 MAD')}</strong>${rib ? ` par virement bancaire au RIB <code>${esc(rib)}</code>, puis envoyez la capture du virement par e-mail` : payDirect ? ' via le lien de paiement sécurisé, puis envoyez votre preuve de paiement par e-mail' : ' par e-mail : vous recevez les instructions de paiement en réponse'}.</li>
          <li><strong>Recevez votre clé</strong> d’activation par e-mail dès réception du paiement.</li>
          <li><strong>Activez-la</strong> sur cette page : les examens et flashcards se débloquent immédiatement, même sur un autre appareil.</li>
        </ol>
      </section>

      <section class="block ex-faq">
        <div class="section-title"><h2>Questions fréquentes</h2><div class="rule"></div></div>
        <details><summary>Le pack est-il à jour par rapport au cours ?</summary><p>Oui : les questions sont tirées du support de cours et de la banque officielle, avec un lien vers la diapositive correspondante pour chaque correction. Le pack est mis à jour gratuitement.</p></details>
        <details><summary>Combien de temps ai-je accès ?</summary><p>L’accès est à vie : la clé reste valable et enregistrée sur votre navigateur, sans abonnement.</p></details>
        <details><summary>Puis-je utiliser ma clé sur mon téléphone et mon ordinateur ?</summary><p>Oui, la même clé fonctionne sur tous vos appareils : saisissez-la une fois sur chacun d’eux.</p></details>
        <details><summary>Comment se passe le paiement ?</summary><p>${rib ? `Faites un virement de ${esc(SHOP.price || '49 MAD')} au RIB <strong>${esc(rib)}</strong> (bouton « Copier » ci-dessus), puis envoyez la capture du virement par e-mail à ${esc(SHOP.orderEmail || 'notre adresse')}. Dès réception du virement, vous recevez votre clé d’activation par e-mail.` : payDirect ? 'Le bouton de commande ouvre le lien de paiement. Après paiement, envoyez votre preuve de paiement par e-mail pour recevoir votre clé.' : 'Cliquez sur « Commander par e-mail » : le message est prérempli. Vous recevez en réponse les instructions de paiement (virement, CashPlus ou autre), puis votre clé dès réception.'}</p></details>
        <details><summary>Les examens gratuits restent-ils accessibles ?</summary><p>Oui, l’examen blanc découverte et tout le cours (QCM, diapositives, vidéos, guide PDF) restent gratuits.</p></details>
      </section>
    </div>`;
  }

  /* ---------------- Vues : flashcards ---------------- */
  function fcFilteredList(filter) {
    const all = P.flashcards || [];
    let list = filter === 'all' ? all : all.filter((c) => c.chapterId === filter);
    if (fc && fc.shuffled) {
      // ordre mélangé figé par carte (par id front)
      const pos = {};
      (fc.order || []).forEach((k, i) => { pos[k] = i; });
      list = list.slice().sort((a, b) => (pos[a.front] ?? 0) - (pos[b.front] ?? 0));
    }
    return list;
  }

  function resetFlash(filter = 'all', shuffled = false) {
    const base = P.flashcards || [];
    fc = {
      filter,
      shuffled,
      order: shuffled ? shuffle(base, Math.random).map((c) => c.front) : null,
      index: 0,
      flipped: false,
      known: 0,
      review: 0,
      done: false,
    };
  }

  function fichesHTML() {
    if (!premiumActive) {
      return `<div class="container">
        <div class="page-head">
          <div class="breadcrumb"><a href="#/">Accueil</a><span class="sep">/</span><a href="#/examen">Examens blancs</a><span class="sep">/</span><span>Flashcards</span></div>
          <span class="eyebrow">Pack Examen</span>
          <h1>Flashcards</h1>
        </div>
        <div class="card ex-locked-card">
          <span class="ex-locked-icon">${icon('lock')}</span>
          <h2>Les ${(P.flashcards || []).length} flashcards font partie du Pack Examen</h2>
          <p class="lead">Mémorisez les définitions, ports et protocoles essentiels avec des cartes recto-verso, filtrables par chapitre et mélangées à chaque session.</p>
          <div class="result-actions">
            <a class="btn btn-primary" href="#/premium">${icon('spark')} Débloquer le Pack Examen · ${esc(SHOP.price || '49 MAD')}</a>
            <a class="btn btn-outline" href="#/examen">Retour aux examens</a>
          </div>
        </div>
      </div>`;
    }
    if (!fc) resetFlash('all', false);
    const list = fcFilteredList(fc.filter);
    const total = list.length;
    if (!total) {
      return `<div class="container"><div class="card ex-locked-card"><h2>Aucune carte pour ce filtre.</h2><button class="btn btn-primary" data-ex="fc-reset">${icon('refresh')} Tout afficher</button></div></div>`;
    }
    if (fc.index >= total) {
      return `<div class="container ex-fc-shell">
        <div class="page-head">
          <div class="breadcrumb"><a href="#/">Accueil</a><span class="sep">/</span><a href="#/examen">Examens blancs</a><span class="sep">/</span><span>Flashcards</span></div>
          <h1>Flashcards</h1>
        </div>
        <div class="card result-card">
          <span class="eyebrow">Session terminée</span>
          <div class="result-score">${fc.known}<small> / ${total}</small></div>
          <p class="result-msg">Cartes maîtrisées · ${fc.review} à revoir</p>
          <div class="result-actions">
            <button class="btn btn-primary" data-ex="fc-reset">${icon('refresh')} Recommencer</button>
            <a class="btn btn-outline" href="#/examen">Retour aux examens</a>
          </div>
        </div>
      </div>`;
    }
    const card = list[fc.index];
    const ch = chapterById[card.chapterId];
    return `<div class="container ex-fc-shell">
      <div class="page-head">
        <div class="breadcrumb"><a href="#/">Accueil</a><span class="sep">/</span><a href="#/examen">Examens blancs</a><span class="sep">/</span><span>Flashcards</span></div>
        <span class="eyebrow">Pack Examen</span>
        <h1>Flashcards</h1>
        <p class="lead">Cliquez sur la carte pour la retourner, puis indiquez si vous la maîtrisez.</p>
      </div>
      <div class="ex-fc-toolbar">
        <label class="ex-fc-filter">Filtrer :
          <select id="fcFilter">
            <option value="all" ${fc.filter === 'all' ? 'selected' : ''}>Tous les chapitres (${(P.flashcards || []).length})</option>
            ${chapters.map((c) => `<option value="${c.id}" ${fc.filter === c.id ? 'selected' : ''}>${esc(c.title)}</option>`).join('')}
          </select>
        </label>
        <button class="btn btn-outline btn-sm" data-ex="fc-shuffle">${icon('refresh')} ${fc.shuffled ? 'Ordre aléatoire ✓' : 'Mélanger'}</button>
        <span class="ex-fc-progress">Carte ${fc.index + 1} / ${total} · ${fc.known} maîtrisées</span>
      </div>
      <button class="card ex-fc-card ${fc.flipped ? 'flipped' : ''}" data-ex="fc-flip" aria-label="Retourner la carte">
        <span class="ex-fc-tag">${esc(ch ? `Partie ${ch.part.number} · ${ch.title}` : '')}</span>
        ${fc.flipped
          ? `<span class="ex-fc-back">${esc(card.back)}</span><small class="ex-fc-hint">Cliquez pour revoir la question</small>`
          : `<span class="ex-fc-front">${esc(card.front)}</span><small class="ex-fc-hint">Cliquez pour afficher la réponse</small>`}
      </button>
      <div class="ex-fc-actions">
        <button class="btn btn-ghost btn-sm" data-ex="fc-prev" ${fc.index === 0 ? 'disabled' : ''}>${icon('left')} Précédente</button>
        <div class="ex-fc-mark">
          ${fc.flipped ? `
            <button class="btn btn-outline" data-ex="fc-review">${icon('refresh')} À revoir</button>
            <button class="btn btn-primary" data-ex="fc-known">${icon('check')} Je maîtrise</button>
          ` : `<button class="btn btn-primary" data-ex="fc-flip">Retourner la carte</button>`}
        </div>
        <button class="btn btn-ghost btn-sm" data-ex="fc-next">Suivante ${icon('right')}</button>
      </div>
    </div>`;
  }

  /* ---------------- Rendu / événements ---------------- */
  let currentRoute = null;
  function paint(html, scrollTop = false) {
    const root = appRoot();
    if (root) root.innerHTML = html;
    document.querySelectorAll('#mainNav a').forEach((a) => a.classList.toggle('active', a.dataset.nav === 'examen'));
    if (scrollTop) window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function render(parts) {
    currentRoute = parts[0];
    clearTimer();
    if (parts[0] === 'examen') {
      rt = null;
      return examHomeHTML();
    }
    if (parts[0] === 'premium') return premiumHTML();
    if (parts[0] === 'fiches') return fichesHTML();
    return '';
  }

  function unmount() {
    clearTimer();
    rt = null;
    currentRoute = null;
    fc = null;
  }

  function activateFromInput(raw) {
    const norm = normalizeKey(raw);
    if (!norm) {
      activationMsg = { ok: false, text: 'Format invalide. La clé ressemble à RP-XXXX-XXXX-XXXX.' };
    } else if (HASHES.includes(sha256(norm))) {
      premiumActive = true;
      activationMsg = { ok: true, text: 'Pack Examen activé ! Les examens et flashcards sont débloqués.' };
      try { localStorage.setItem(LICENSE_KEY, norm); } catch { /* stockage indisponible */ }
    } else {
      activationMsg = { ok: false, text: 'Clé non reconnue. Vérifiez la saisie ou contactez-nous.' };
    }
    paint(premiumHTML());
  }

  function fallbackCopyText(text, done) {
    let ok = false;
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ok = document.execCommand('copy');
      ta.remove();
    } catch { ok = false; }
    if (ok && done) done();
  }

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-ex]');
    if (!el) return;
    const action = el.dataset.ex;

    if (action === 'copy-rib') {
      const rib = el.dataset.rib || '';
      const done = () => {
        const old = el.textContent;
        el.textContent = 'Copié ✓';
        clearTimeout(el._copyTimer);
        el._copyTimer = setTimeout(() => { if (el.isConnected) el.textContent = old; }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(rib).then(done).catch(() => fallbackCopyText(rib, done));
      } else fallbackCopyText(rib, done);
    } else if (action === 'start-exam') {
      const exam = EXAMS.find((x) => x.id === el.dataset.id);
      if (exam) startExam(exam);
    } else if (action === 'exam-pick') {
      if (!rt || rt.finished) return;
      const q = rt.qs[rt.index];
      const idx = Number(el.dataset.index);
      if (isMulti(q)) {
        const p = rt.picks[rt.index];
        const pos = p.indexOf(idx);
        if (pos >= 0) p.splice(pos, 1); else p.push(idx);
      } else {
        rt.picks[rt.index] = [idx];
      }
      paint(runningHTML());
    } else if (action === 'exam-nav') {
      if (!rt || rt.finished) return;
      const dir = Number(el.dataset.dir);
      const ni = rt.index + dir;
      if (ni >= 0 && ni < rt.qs.length) { rt.index = ni; paint(runningHTML()); }
    } else if (action === 'exam-goto') {
      if (!rt || rt.finished) return;
      const ni = Number(el.dataset.index);
      if (ni >= 0 && ni < rt.qs.length) { rt.index = ni; paint(runningHTML()); }
    } else if (action === 'exam-finish') {
      if (!rt || rt.finished) return;
      const unanswered = rt.picks.filter((p) => !p.length).length;
      if (unanswered && !window.confirm(`Il reste ${unanswered} question${unanswered > 1 ? 's' : ''} sans réponse. Terminer quand même ?`)) return;
      finishExam(false);
    } else if (action === 'exam-quit') {
      if (rt && !rt.finished && !window.confirm('Quitter l’examen ? Votre progression ne sera pas enregistrée.')) return;
      clearTimer();
      rt = null;
      paint(examHomeHTML(), true);
    } else if (action === 'exam-restart') {
      const exam = EXAMS.find((x) => x.id === el.dataset.id);
      if (exam) startExam(exam);
    } else if (action === 'exam-back') {
      clearTimer();
      rt = null;
      paint(examHomeHTML(), true);
    } else if (action === 'fc-flip') {
      if (!fc) return;
      fc.flipped = !fc.flipped;
      paint(fichesHTML());
    } else if (action === 'fc-prev') {
      if (!fc || fc.index === 0) return;
      fc.index--; fc.flipped = false;
      paint(fichesHTML());
    } else if (action === 'fc-next') {
      if (!fc) return;
      const total = fcFilteredList(fc.filter).length;
      if (fc.index < total) { fc.index++; fc.flipped = false; paint(fichesHTML(), true); }
    } else if (action === 'fc-known') {
      if (!fc) return;
      fc.known++; fc.index++; fc.flipped = false;
      paint(fichesHTML(), true);
    } else if (action === 'fc-review') {
      if (!fc) return;
      fc.review++;
      const total = fcFilteredList(fc.filter).length;
      if (fc.index < total) { fc.index++; fc.flipped = false; }
      paint(fichesHTML(), true);
    } else if (action === 'fc-shuffle') {
      if (!fc) return;
      const filter = fc.filter;
      resetFlash(filter, !fc.shuffled);
      paint(fichesHTML(), true);
    } else if (action === 'fc-reset') {
      resetFlash(fc?.filter || 'all', false);
      paint(fichesHTML(), true);
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'fcFilter') {
      resetFlash(e.target.value, fc ? fc.shuffled : false);
      paint(fichesHTML(), true);
    }
  });

  document.addEventListener('submit', (e) => {
    if (e.target && e.target.id === 'licForm') {
      e.preventDefault();
      const input = $('#licInput');
      activateFromInput(input ? input.value : '');
    }
  });

  window.ExamApp = { render, unmount, _debug: { sha256, normalizeKey } };
})();
