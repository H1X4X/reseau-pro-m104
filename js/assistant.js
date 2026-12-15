/* ============================================================
   Assistant M104 — tuteur intégré au cours
   - Mode local : recherche dans les 186 diapositives, 65 QCM et 87 vidéos
   - Mode IA : réponses générées avec une clé Gemini fournie par l'utilisateur
     (la clé reste dans le navigateur, elle n'est envoyée qu'à Google)
   ============================================================ */
(() => {
  const C = window.COURSE;
  if (!C) return;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${{
    spark: '<path d="M12 3v4m0 10v4M3 12h4m10 0h4M5.6 5.6l2.8 2.8m7.2 7.2 2.8 2.8m0-12.8-2.8 2.8m-7.2 7.2-2.8 2.8"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    send: '<path d="m4 12 16-8-6 16-3-6z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V21H9v-.2a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1-2.8-2.8.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H3V9h.2a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1L7.2 3.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10.2 2V2h3.6v.2a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1 2.8 2.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1H21v3.6h-.2a1.7 1.7 0 0 0-1.4 1z"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/>',
    quiz: '<path d="M9 9a3 3 0 1 1 5.1 2.1c-.7.7-1.1 1.2-1.1 2.4M9 17.5h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z"/>',
    video: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3m-8 0 1 14h8l1-14"/>',
  }[n] || ''}</svg>`;

  /* ---------------- Index de connaissances ---------------- */
  const STOP = new Set(('le la les un une des de du au aux et ou est sont etait etaient pour dans sur avec par plus pas ne se ce cet cette ces que qui quoi comment pourquoi quel quelle quels quelles il elle ils elles on nous vous leur vos nos mon ma mes ton ta tes son sa ses en y a ai as avons avez ont etre ete aussi comme mais donc car si me te lui faire fait font peut peuvent doit doivent entre chez depuis sans sous vers tout tous toute toutes autre autres meme memes bien encore deja tres peu trop ici alors ainsi chaque plusieurs certains quelques donne donner expliquer explique veux dire chose facon cas besoin').split(/\s+/));
  const normalize = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ').trim();
  const stem = (w) => {
    if (w.length > 4 && w.endsWith('aux')) return w.slice(0, -3) + 'au';
    if (w.length > 4 && w.endsWith('eux')) return w.slice(0, -3) + 'eu';
    if (w.length > 4 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1);
    return w;
  };
  const tokens = (s) => normalize(s).split(/\s+/).map(stem).filter((w) => w.length > 2 && !STOP.has(w));
  const counts = (arr) => { const m = new Map(); for (const w of arr) m.set(w, (m.get(w) || 0) + 1); return m; };

  const docs = [];
  const addDoc = (d) => {
    const titleNorm = normalize(d.title);
    const text = String(d.text || '').replace(/\s+/g, ' ').trim();
    docs.push({
      ...d,
      text,
      titleNorm,
      textNorm: normalize(text),
      titleTokens: counts(tokens(d.title)),
      bodyTokens: counts(tokens(text)),
    });
  };

  for (const part of C.parts) {
    for (const chapter of part.chapters) {
      addDoc({
        type: 'chapitre', icon: 'book',
        title: `Chapitre ${chapter.number} — ${chapter.title}`,
        text: `Partie ${part.number} : ${part.title}. ${part.description}. Durée : ${chapter.hours} heures.`,
        link: `#/cours/${chapter.id}`, linkLabel: 'Ouvrir le chapitre', chapterId: chapter.id,
      });
      for (const section of chapter.sections) {
        for (const slide of section.slides) {
          const body = slide.text.filter((t) => !/^\d{2}\s*[-–]/.test(t)).join(' · ');
          addDoc({
            type: `Diapositive ${slide.num}`, icon: 'book',
            title: slide.title,
            text: `${section.title}. ${body}`,
            link: `#/cours/${chapter.id}`, linkLabel: 'Voir la diapositive',
            focusSlide: slide.num, chapterId: chapter.id,
          });
        }
      }
      if (chapter.quizId) {
        const quiz = C.quizzes.find((q) => q.id === chapter.quizId);
        if (quiz) {
          for (const q of quiz.questions) {
            addDoc({
              type: 'QCM', icon: 'quiz',
              title: q.question,
              text: `Réponse correcte : ${q.answer.map((i) => q.options[i]).join(' ; ')}. ${quiz.title}.`,
              link: `#/exercices/${quiz.id}`, linkLabel: 'Faire ce QCM', chapterId: chapter.id,
            });
          }
        }
      }
      for (const vid of chapter.videoIds) {
        const v = C.videos.find((x) => x.id === vid);
        if (v) addDoc({
          type: 'Vidéo', icon: 'video',
          title: v.fullTitle,
          text: `${v.title}. ${chapter.title}. Vidéo ${v.ep} de la playlist du cours.`,
          link: '#/videos', linkLabel: 'Lire la vidéo', playVideo: v.id, chapterId: chapter.id,
        });
      }
    }
  }

  function intent(query) {
    const n = normalize(query);
    if (/\b(qcm|exercice|quiz|question|questions)\b/.test(n)) return 'quiz';
    if (/\b(video|videos|episode|regarder)\b/.test(n)) return 'video';
    return 'concept';
  }

  function search(query, limit = 4) {
    const qt = [...new Set(tokens(query))];
    if (!qt.length) return [];
    const qn = normalize(query);
    const want = intent(query);
    const scored = docs.map((d) => {
      let score = 0;
      for (const t of qt) {
        const a = d.titleTokens.get(t) || 0;
        const b = d.bodyTokens.get(t) || 0;
        if (a || b) score += (a ? 3 + Math.min(a, 2) : 0) + Math.min(b, 5) * 0.55;
      }
      if (d.titleNorm.includes(qn)) score += 10;
      else if (qn.length > 5 && d.textNorm.includes(qn)) score += 3;
      const hits = qt.filter((t) => d.titleTokens.has(t) || d.bodyTokens.has(t)).length;
      score += (hits / qt.length) * 4;
      // Priorité selon l'intention de la question
      if (want === 'quiz') score *= d.type === 'QCM' ? 3.2 : 0.55;
      else if (want === 'video') score *= d.type === 'Vidéo' ? 3.2 : 0.55;
      else score *= d.type === 'Vidéo' ? 0.5 : d.type === 'QCM' ? 0.8 : 1.2;
      // Les diapositives de synthèse sont moins utiles qu'une explication ciblée
      if (/^(bilan|synthese|questions|reponses|contenu du chapitre)$/.test(d.titleNorm)) score *= 0.35;
      return { doc: d, score };
    }).filter((x) => x.score > 1.2)
      .sort((a, b) => b.score - a.score);

    // Éviter que 4 diapositives du même chapitre monopolisent la réponse
    const picked = [];
    const perChapter = new Map();
    for (const item of scored) {
      const ch = item.doc.chapterId || '-';
      if ((perChapter.get(ch) || 0) >= 2) continue;
      perChapter.set(ch, (perChapter.get(ch) || 0) + 1);
      picked.push(item.doc);
      if (picked.length >= limit) break;
    }
    return picked;
  }

  function snippet(doc, query) {
    const qt = tokens(query);
    const sentences = doc.text.split(/(?<=[.!?;])\s+/).filter((s) => s.length > 15);
    if (!sentences.length) return doc.text.slice(0, 300);
    const scored = sentences.map((s) => {
      const n = normalize(s);
      return { s, score: qt.filter((t) => n.includes(t)).length - (n.length > 320 ? 0.5 : 0) };
    }).sort((a, b) => b.score - a.score);
    let out = scored.slice(0, 2).map((x) => x.s).join(' ').replace(/\s+/g, ' ').trim();
    if (out.length > 330) out = out.slice(0, 327).replace(/\s+\S*$/, '') + '…';
    return out;
  }

  /* ---------------- Réponses ---------------- */
  const SUGGESTIONS = [
    'Qu’est-ce que le modèle OSI ?',
    'Comment fonctionne un VLAN ?',
    'Différence entre TCP/IP et OSI ?',
    'Explique l’adressage IP',
    'Donne-moi un QCM sur les adresses MAC',
    'Quelles vidéos sur le routage ?',
  ];

  function sourceHtml(doc, query) {
    const focus = doc.focusSlide ? ` data-focus-slide="${doc.focusSlide}"` : '';
    const play = doc.playVideo ? ` data-play-video="${esc(doc.playVideo)}"` : '';
    return `<div class="ai-source">
      <div class="ai-source-head">${icon(doc.icon)}<strong>${esc(doc.title)}</strong><span>${esc(doc.type)}</span></div>
      <p>${esc(snippet(doc, query))}</p>
      <a href="${esc(doc.link)}"${focus}${play}>${esc(doc.linkLabel)} ${icon('arrow')}</a>
    </div>`;
  }

  function localAnswer(query, hits) {
    const want = intent(query);
    if (!hits.length) {
      return `<p>Je n’ai pas trouvé cette notion dans le support du cours. Essayez avec d’autres mots-clés, ou utilisez la recherche globale (Ctrl+K).</p>
        <p class="ai-hint">Par exemple : « modèle OSI », « VLAN », « adresse MAC », « routage dynamique »…</p>`;
    }
    const n = normalize(query);
    const intro = /^(resume|explique|c est quoi|quest ce que|qu est ce que|definition|comment fonctionne|difference entre)/.test(n)
      ? 'Voici ce que le cours explique sur ce sujet :'
      : want === 'quiz' ? 'Voici les questions de QCM qui correspondent :'
      : want === 'video' ? 'Voici les vidéos qui correspondent :'
      : 'J’ai trouvé ces passages dans le cours :';
    return `<p>${intro}</p>${hits.map((d) => sourceHtml(d, query)).join('')}`;
  }

  const KEY_AI = 'reseaupro-ai-key';
  let aiKey = '';
  try { aiKey = localStorage.getItem(KEY_AI) || ''; } catch {}

  function md(text) {
    return esc(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n+/g, '<br>');
  }

  async function geminiAnswer(query, hits) {
    const context = hits.slice(0, 5).map((d, i) =>
      `[${i + 1}] ${d.title} (${d.type}) : ${d.text.slice(0, 700)}`).join('\n\n');
    const prompt = `Tu es le tuteur du cours M104 « Concevoir un réseau informatique ». Réponds en français, en 80 à 150 mots maximum, de façon claire et pédagogique. Utilise UNIQUEMENT les informations du contexte ci-dessous. Si le contexte ne suffit pas, dis-le simplement.\n\nCONTEXTE DU COURS :\n${context}\n\nQUESTION DE L'ÉTUDIANT : ${query}`;
    const models = ['gemini-2.5-flash', 'gemini-2.0-flash'];
    let lastError;
    for (const model of models) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 25000);
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(aiKey)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.3 } }),
          signal: controller.signal,
        });
        clearTimeout(timer);
        if (!res.ok) { lastError = new Error('HTTP ' + res.status); continue; }
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('');
        if (!text) throw new Error('Réponse vide');
        return `<p>${md(text.trim())}</p>
          <p class="ai-hint">Réponse générée par Gemini à partir du cours. Sources :</p>
          ${hits.slice(0, 3).map((d) => sourceHtml(d, query)).join('')}`;
      } catch (err) {
        lastError = err;
        if (err.name === 'AbortError') break;
      }
    }
    throw lastError || new Error('Indisponible');
  }

  /* ---------------- Interface ---------------- */
  const launcher = document.createElement('div');
  launcher.id = 'aiLauncher';
  launcher.className = 'ai-launcher';
  launcher.tabIndex = 0;
  launcher.setAttribute('role', 'button');
  launcher.setAttribute('aria-label', 'Ouvrir l’assistant du cours');
  launcher.title = 'Assistant M104 (Alt + A)';
  launcher.innerHTML = `${icon('spark')}<span class="ai-dot"></span>`;
  document.body.appendChild(launcher);

  const panel = document.createElement('section');
  panel.id = 'aiPanel';
  panel.className = 'ai-panel';
  panel.setAttribute('aria-label', 'Assistant M104');
  panel.hidden = true;
  panel.innerHTML = `
    <header class="ai-head">
      <div class="ai-avatar">${icon('spark')}</div>
      <div class="ai-head-text"><strong>Assistant M104</strong><small id="aiStatus">Basé sur le support du cours</small></div>
      <button class="ai-icon-btn" id="aiSettingsBtn" title="Réglages IA" aria-label="Réglages IA">${icon('gear')}</button>
      <button class="ai-icon-btn" id="aiClearBtn" title="Effacer la conversation" aria-label="Effacer la conversation">${icon('trash')}</button>
      <button class="ai-icon-btn" id="aiCloseBtn" title="Fermer" aria-label="Fermer l’assistant">${icon('close')}</button>
    </header>
    <div class="ai-settings" id="aiSettings" hidden>
      <label for="aiKeyInput">Clé Gemini (facultative)</label>
      <input type="password" id="aiKeyInput" placeholder="AIza…" autocomplete="off" spellcheck="false" value="${esc(aiKey)}">
      <p>Sans clé, l’assistant répond en extrayant les passages du cours. Avec une clé personnelle, il génère des réponses avec Gemini. La clé reste dans ce navigateur et n’est envoyée qu’à Google.</p>
      <div class="ai-settings-actions">
        <button class="ai-btn-small primary" id="aiSaveKey">Enregistrer</button>
        <button class="ai-btn-small" id="aiRemoveKey">Supprimer</button>
      </div>
    </div>
    <div class="ai-messages" id="aiMessages" role="log" aria-live="polite"></div>
    <div class="ai-suggestions" id="aiSuggestions">
      ${SUGGESTIONS.map((s) => `<button class="ai-chip">${esc(s)}</button>`).join('')}
    </div>
    <form class="ai-form" id="aiForm">
      <input id="aiInput" placeholder="Posez votre question…" autocomplete="off" aria-label="Votre question">
      <button type="submit" id="aiSend" aria-label="Envoyer">${icon('send')}</button>
    </form>`;
  document.body.appendChild(panel);

  const messages = $('#aiMessages');
  const input = $('#aiInput');
  const suggestions = $('#aiSuggestions');
  const statusEl = $('#aiStatus');
  const updateStatus = () => { statusEl.textContent = aiKey ? 'Réponses IA activées (Gemini)' : 'Basé sur le support du cours'; };
  updateStatus();

  function addMessage(role, html) {
    const div = document.createElement('div');
    div.className = 'ai-msg ' + role;
    div.innerHTML = role === 'user' ? `<div class="ai-bubble">${esc(html)}</div>` : `<div class="ai-avatar small">${icon('spark')}</div><div class="ai-bubble">${html}</div>`;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    return div;
  }
  function typing(on) {
    let t = $('#aiTyping');
    if (on && !t) {
      t = document.createElement('div');
      t.id = 'aiTyping';
      t.className = 'ai-msg assistant';
      t.innerHTML = '<div class="ai-avatar small">' + icon('spark') + '</div><div class="ai-bubble ai-typing"><span></span><span></span><span></span></div>';
      messages.appendChild(t);
    } else if (!on && t) t.remove();
    messages.scrollTop = messages.scrollHeight;
  }
  function welcome() {
    messages.innerHTML = '';
    addMessage('assistant', `<p>Bonjour ! Je suis l’assistant du cours <strong>M104</strong>. Posez-moi une question sur une notion, un chapitre, un QCM ou une vidéo — je vous oriente dans le cours.</p><p class="ai-hint">${C.stats.chapters} chapitres · ${Object.values(C.parts).reduce((n, p) => n + p.chapters.reduce((m, c) => m + c.sections.reduce((k, s) => k + s.slides.length, 0), 0), 0)} diapositives · ${C.videos.length} vidéos indexées.</p>`);
  }
  welcome();

  async function ask(question) {
    const q = String(question || '').trim();
    if (!q) return;
    addMessage('user', q);
    input.value = '';
    suggestions.hidden = true;
    typing(true);
    const hits = search(q, 4);
    let html;
    if (aiKey && hits.length) {
      try { html = await geminiAnswer(q, hits); }
      catch { html = localAnswer(q, hits) + '<p class="ai-hint">Gemini est momentanément indisponible — voici les passages du cours à la place.</p>'; }
    } else {
      html = localAnswer(q, hits);
      await new Promise((r) => setTimeout(r, 180));
    }
    typing(false);
    addMessage('assistant', html);
  }

  function open(openIt = true) {
    panel.hidden = !openIt;
    launcher.classList.toggle('active', openIt);
    if (openIt) { setTimeout(() => input.focus(), 60); messages.scrollTop = messages.scrollHeight; }
  }

  launcher.addEventListener('click', () => open(panel.hidden));
  launcher.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(panel.hidden); } });
  $('#aiCloseBtn').addEventListener('click', () => open(false));
  $('#aiClearBtn').addEventListener('click', () => { welcome(); suggestions.hidden = false; });
  $('#aiSettingsBtn').addEventListener('click', () => { const s = $('#aiSettings'); s.hidden = !s.hidden; });
  $('#aiSaveKey').addEventListener('click', () => {
    aiKey = $('#aiKeyInput').value.trim();
    try { if (aiKey) localStorage.setItem(KEY_AI, aiKey); else localStorage.removeItem(KEY_AI); } catch {}
    updateStatus(); $('#aiSettings').hidden = true;
    addMessage('assistant', aiKey ? '<p>Clé enregistrée dans ce navigateur. Les prochaines réponses seront générées avec Gemini.</p>' : '<p>Mode local activé.</p>');
  });
  $('#aiRemoveKey').addEventListener('click', () => {
    aiKey = ''; $('#aiKeyInput').value = '';
    try { localStorage.removeItem(KEY_AI); } catch {}
    updateStatus(); $('#aiSettings').hidden = true;
    addMessage('assistant', '<p>Clé supprimée. L’assistant répond désormais à partir du cours uniquement.</p>');
  });
  suggestions.addEventListener('click', (e) => {
    const chip = e.target.closest('.ai-chip');
    if (chip) ask(chip.textContent);
  });
  $('#aiForm').addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); });
  document.addEventListener('keydown', (e) => {
    if (e.altKey && e.key.toLowerCase() === 'a') { e.preventDefault(); open(panel.hidden); }
    if (e.key === 'Escape' && !panel.hidden) open(false);
  });

  window.Assistant = { open, ask, search };
})();
