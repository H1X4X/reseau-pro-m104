/* ============================================================
   Réseau Pro — application (routeur SPA + interactions)
   ============================================================ */
(() => {
  const C = window.COURSE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/>',
    quiz: '<path d="M9 9a3 3 0 1 1 5.1 2.1c-.7.7-1.1 1.2-1.1 2.4M9 17.5h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z"/>',
    video: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>',
    play: '<path d="m8 5 11 7-11 7z" fill="currentColor" stroke="none"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    spark: '<path d="M12 3v4m0 10v4M3 12h4m10 0h4M5.6 5.6l2.8 2.8m7.2 7.2 2.8 2.8m0-12.8-2.8 2.8m-7.2 7.2-2.8 2.8"/>',
  };
  const icon = (name, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------------- État / persistance ---------------- */
  const KEY = 'reseaupro-state-v1';
  const defaultState = () => ({ slides: [], videos: [], scores: {}, mistakes: {}, theme: 'light', lastChapter: null });
  let state = defaultState();
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && typeof saved === 'object') state = { ...defaultState(), ...saved };
  } catch { /* stockage indisponible */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };
  const inSet = (key, id) => (state[key] || []).includes(id);
  const toggleInSet = (key, id) => {
    state[key] = state[key] || [];
    const i = state[key].indexOf(id);
    if (i >= 0) state[key].splice(i, 1); else state[key].push(id);
    save();
  };

  document.documentElement.dataset.theme = state.theme === 'dark' ? 'dark' : 'light';

  /* ---------------- Indexation ---------------- */
  const chapters = C.parts.flatMap((p) => p.chapters.map((c) => ({ ...c, part: p })));
  const chapterById = Object.fromEntries(chapters.map((c) => [c.id, c]));
  const quizById = Object.fromEntries(C.quizzes.map((q) => [q.id, q]));
  const videoById = Object.fromEntries(C.videos.map((v) => [v.id, v]));
  const allSlides = chapters.flatMap((c) => c.sections.flatMap((s) => s.slides));
  const slideById = Object.fromEntries(allSlides.map((s) => [s.num, s]));
  const totalSlides = allSlides.length;

  const videoLocation = {};
  for (const c of chapters) for (const id of c.videoIds) videoLocation[id] = c;

  const chapterSlides = (c) => c.sections.flatMap((s) => s.slides);
  const slideChapter = {};
  for (const c of chapters) for (const s of chapterSlides(c)) slideChapter[s.num] = c.id;
  const mistakeList = (quizId) => (Array.isArray(state.mistakes?.[quizId]) ? state.mistakes[quizId] : []);
  const slideLink = (num) => {
    const s = slideById[num];
    if (!s) return '';
    return `<a class="btn btn-ghost btn-sm review-link" href="#/cours/${esc(slideChapter[num] || '')}" data-focus-slide="${num}">${icon('file')} Diapositive ${num} · ${esc(s.title)}</a>`;
  };
  const chapterDone = (c) => {
    const slides = chapterSlides(c);
    return slides.length > 0 && slides.every((s) => inSet('slides', s.num));
  };
  const globalProgress = () => {
    const total = totalSlides + C.videos.length + C.quizzes.length;
    const done = state.slides.length + state.videos.length + Object.values(state.scores).filter((s) => s.score / s.total >= 0.6).length;
    return Math.min(100, Math.round((done / total) * 100));
  };
  const partProgress = (p) => {
    const slides = p.chapters.flatMap(chapterSlides);
    const done = slides.filter((s) => inSet('slides', s.num)).length;
    return slides.length ? Math.round((done / slides.length) * 100) : 0;
  };

  /* ---------------- Utilitaires UI ---------------- */
  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }
  const app = $('#app');

  function openModal(html) {
    const m = $('#modal');
    m.innerHTML = html;
    m.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    const m = $('#modal');
    m.hidden = true;
    m.innerHTML = '';
    document.body.style.overflow = '';
  }
  $('#modal').addEventListener('click', (e) => {
    if (e.target.id === 'modal' || e.target.closest('[data-action="close-modal"]')) closeModal();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  function videoModal(id) {
    const v = videoById[id];
    if (!v) return;
    const listId = (C.meta.playlistUrl.split('list=')[1] || '').split('&')[0];
    const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(id)}${listId ? '&list=' + listId : ''}`;
    // YouTube refuse les lecteurs intégrés lorsque la page est ouverte en file://
    const player = location.protocol === 'file:'
      ? `<div class="modal-fallback" style="background-image:url('https://img.youtube.com/vi/${encodeURIComponent(id)}/hqdefault.jpg')">
           <a class="btn btn-primary" href="${esc(watchUrl)}" target="_blank" rel="noopener">${icon('play')} Lire sur YouTube ↗</a>
           <p>La lecture intégrée nécessite un serveur local (voir README.md). Le lien s'ouvre dans un nouvel onglet.</p>
         </div>`
      : `<div class="modal-video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="${esc(v.fullTitle)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
    openModal(`<div class="modal-inner">
      <div class="modal-head">${icon('video')}<strong>${esc(v.fullTitle)}</strong>
        <button class="icon-btn" data-action="close-modal" aria-label="Fermer">${icon('close')}</button></div>
      ${player}
      <div class="modal-body">
        <span class="muted" style="font-size:.8rem">${esc(videoLocation[id] ? videoLocation[id].title : 'Vidéo du cours')}</span>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <a class="btn btn-ghost btn-sm" href="${esc(watchUrl)}" target="_blank" rel="noopener">Ouvrir sur YouTube ↗</a>
          <button class="btn ${inSet('videos', id) ? 'btn-outline' : 'btn-primary'} btn-sm" data-action="toggle-video" data-id="${esc(id)}">
            ${icon('check')} ${inSet('videos', id) ? 'Démarquer comme vue' : 'Marquer comme vue'}</button>
        </div>
      </div></div>`);
  }
  function imageModal(src) {
    openModal(`<div class="modal-inner" style="background:transparent;box-shadow:none">
      <button class="icon-btn" style="margin:0 0 8px auto;background:#fff" data-action="close-modal" aria-label="Fermer">${icon('close')}</button>
      <img src="${esc(src)}" alt="Schéma du cours" decoding="async" style="border-radius:12px;max-height:82vh;object-fit:contain">
    </div>`);
  }

  /* ---------------- Sidebar ---------------- */
  function renderSidebar(activeChapterId) {
    const nav = $('#sidebarNav');
    nav.innerHTML = C.parts.map((p) => `
      <div class="side-part">
        <button class="side-part-title" data-action="goto" data-href="#/cours">
          <span class="side-part-num">${p.number}</span><span>Partie ${p.number} · ${esc(p.title)}</span>
        </button>
        <div class="side-chapters">
          ${p.chapters.map((c) => `<a class="side-chapter ${c.id === activeChapterId ? 'active' : ''}" href="#/cours/${c.id}">
            <span class="dot ${chapterDone(c) ? 'done' : ''}"></span><span>${esc(c.title)}</span>
            ${c.quizId ? `<span class="quiz-count">?</span>` : ''}
          </a>`).join('')}
        </div>
      </div>`).join('');
    const pct = globalProgress();
    $('#globalPct').textContent = pct + ' %';
    $('#globalBar').style.width = pct + '%';
    $('#sidebarTitle').textContent = activeChapterId ? chapterById[activeChapterId]?.title || 'Sommaire' : 'Sommaire du cours';
  }

  /* Mise à jour légère : pas de reconstruction du sommaire entier */
  function refreshProgress(activeChapterId) {
    const pct = globalProgress();
    $('#globalPct').textContent = pct + ' %';
    $('#globalBar').style.width = pct + '%';
    if (!activeChapterId) return;
    const link = $(`#sidebarNav a[href="#/cours/${activeChapterId}"]`);
    const dot = link?.querySelector('.dot');
    const chapter = chapterById[activeChapterId];
    if (dot && chapter) dot.className = `dot ${chapterDone(chapter) ? 'done' : ''}`;
  }

  /* ---------------- Vues ---------------- */
  function viewHome() {
    const next = state.lastChapter && chapterById[state.lastChapter] ? chapterById[state.lastChapter] : chapters[0];
    return `<div class="container">
      <section class="hero">
        <div class="hero-content">
          <span class="eyebrow">${esc(C.meta.subtitle)}</span>
          <h1>Maîtrisez la conception<br>de <span>réseaux informatiques</span></h1>
          <p>Le cours complet M104 en un seul endroit : ${C.stats.chapters} chapitres, ${totalSlides} diapositives annotées, ${C.stats.videos} vidéos et ${C.stats.questions} questions d'exercices.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#/cours/${next.id}">${icon('book')} Commencer le cours</a>
            <a class="btn btn-outline" href="#/exercices">${icon('quiz')} Faire les exercices</a>
            <a class="btn btn-outline" href="Guide-de-revision-M104.pdf" download>${icon('file')} Guide PDF</a>
          </div>
        </div>
      </section>

      <div class="stats-grid">
        ${[
          ['layers', C.stats.chapters, 'Chapitres'],
          ['file', totalSlides, 'Diapositives'],
          ['video', C.videos.length, 'Vidéos'],
          ['quiz', C.stats.questions, 'Questions QCM'],
          ['clock', C.meta.hours, 'Heures de cours'],
        ].map(([ic, n, l]) => `<div class="card stat-card">${icon(ic, 'icon')}<div class="num">${n}</div><div class="label">${l}</div></div>`).join('')}
      </div>

      <div class="card ex-home-promo">
        <div class="ex-home-promo-copy">
          <span class="eyebrow">Nouveau · Mode examen</span>
          <h2>Entraînez-vous comme le jour de l’EFM</h2>
          <p>Examen blanc chronométré, corrigé détaillé et lien direct vers la diapositive du cours. L’examen découverte est gratuit ; le Pack Examen débloque 3 sujets complets, ${window.PREMIUM ? window.PREMIUM.questions.length : 69} nouvelles questions expliquées et ${window.PREMIUM ? window.PREMIUM.flashcards.length : 36} flashcards.</p>
        </div>
        <div class="ex-home-promo-actions">
          <a class="btn btn-primary" href="#/examen">${icon('clock')} Lancer un examen blanc</a>
          <a class="btn btn-outline" href="#/premium">Découvrir le Pack Examen</a>
        </div>
      </div>

      <div class="section-title"><h2>Reprendre là où vous en étiez</h2><div class="rule"></div></div>
      <div class="card" style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;padding:18px 20px">
        <div style="flex:1;min-width:220px">
          <span class="eyebrow">Partie ${next.part.number}</span>
          <strong style="display:block;margin-top:3px">${esc(next.title)}</strong>
          <small class="muted">${chapterSlides(next).filter((s) => inSet('slides', s.num)).length} / ${chapterSlides(next).length} diapositives lues</small>
        </div>
        <a class="btn btn-primary btn-sm" href="#/cours/${next.id}">Ouvrir le chapitre ${icon('arrow')}</a>
      </div>

      <div class="section-title"><h2>Les 4 parties du cours</h2><div class="rule"></div></div>
      ${partCards()}
    </div>`;
  }

  function partCards() {
    return `<div class="part-grid">${C.parts.map((p) => `
      <article class="card part-card">
        <div class="part-top">
          <div class="part-num">${String(p.number).padStart(2, '0')}</div>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.description)}</p>
        </div>
        <div class="part-body">
          ${p.chapters.map((c) => `<a class="chapter-row" href="#/cours/${c.id}">
            <span class="cnum">${String(c.number).padStart(2, '0')}</span>
            <span class="ctitle">${esc(c.title)}</span>
            <span class="arrow">${icon('arrow')}</span>
          </a>`).join('')}
        </div>
        <div class="part-progress">
          <div class="labels"><span>${p.chapters.length} chapitres · ${p.hours} h</span><span>${partProgress(p)} % lu</span></div>
          <div class="progress"><div class="progress-bar" style="width:${partProgress(p)}%"></div></div>
        </div>
      </article>`).join('')}</div>`;
  }

  function viewCourses() {
    return `<div class="container">
      <div class="page-head">
        <div class="breadcrumb"><a href="#/">Accueil</a><span class="sep">/</span><span>Cours</span></div>
        <h1>Tout le cours</h1>
        <p class="lead">Parcourez les ${C.stats.chapters} chapitres : la théorie du support, les schémas originaux et les vidéos associées.</p>
      </div>
      ${partCards()}
    </div>`;
  }

  function slideCard(s) {
    const read = inSet('slides', s.num);
    const longText = s.text.join(' ').length > 460;
    const textLines = s.text.filter((t) => !/^(PARTIE\s*\d*|Questions|Réponses|QCM)$/i.test(t.trim()) && t.trim().length > 1);
    return `<article class="slide-card ${read ? 'read' : ''}" data-slide="${s.num}" id="slide-${s.num}">
      <div class="slide-top">
        <span class="slide-num">${s.num}</span>
        <h3>${esc(s.title)}</h3>
      </div>
      <div class="slide-text ${longText ? 'clamp' : ''}">${textLines.map((t) => `<p>${esc(t)}</p>`).join('')}</div>
      ${longText ? `<button class="btn btn-ghost btn-sm slide-more" data-action="expand-slide">Lire la suite ${icon('chevron')}</button>` : ''}
      ${s.images.length ? `<div class="slide-images">${s.images.map((img) => `<img src="assets/img/${encodeURIComponent(img)}" alt="Schéma — ${esc(s.title)}" loading="lazy" decoding="async" data-action="image" data-src="assets/img/${encodeURIComponent(img)}">`).join('')}</div>` : ''}
      <div class="slide-actions">
        <button class="btn ${read ? 'btn-outline' : 'btn-primary'} btn-sm" data-action="toggle-slide" data-num="${s.num}">
          ${icon('check')} ${read ? 'Démarquer comme lu' : 'Marquer comme lu'}</button>
      </div>
    </article>`;
  }

  function chapterView(id) {
    const c = chapterById[id];
    if (!c) return notFound();
    state.lastChapter = id; save();
    const slides = chapterSlides(c);
    const readCount = slides.filter((s) => inSet('slides', s.num)).length;
    const quiz = c.quizId ? quizById[c.quizId] : null;
    const score = state.scores[c.quizId];
    const chapterIndex = chapters.findIndex((x) => x.id === c.id);
    const prevChapter = chapterIndex > 0 ? chapters[chapterIndex - 1] : null;
    const nextChapter = chapterIndex >= 0 && chapterIndex < chapters.length - 1 ? chapters[chapterIndex + 1] : null;

    return `<div class="container">
      <div class="breadcrumb">
        <a href="#/">Accueil</a><span class="sep">/</span><a href="#/cours">Cours</a><span class="sep">/</span>
        <span>Partie ${c.part.number}</span><span class="sep">/</span><span>${esc(c.title)}</span>
      </div>

      <div class="card chapter-hero">
        <div style="flex:1;min-width:260px">
          <span class="eyebrow">Partie ${c.part.number} · Chapitre ${c.number}</span>
          <h1 style="margin-top:7px">${esc(c.title)}</h1>
          <p class="lead">${esc(c.part.description)}</p>
          <div class="chapter-kpis">
            <span class="badge primary">${icon('clock')} ${c.hours} h</span>
            <span class="badge">${icon('file')} ${slides.length} diapositives</span>
            <span class="badge cyan">${icon('video')} ${c.videoIds.length} vidéos</span>
            <span class="badge green">${icon('check')} ${readCount}/${slides.length} lues</span>
          </div>
        </div>
      </div>

      ${c.videoIds.length ? `<section class="block">
        <div class="block-head">
          <h2>${icon('video')} Vidéos du chapitre</h2>
          <span class="hint">Cliquez sur une vidéo pour la lire</span>
        </div>
        <div class="video-strip">${c.videoIds.map((vid) => videoCard(vid)).join('')}</div>
      </section>` : ''}

      <section class="block">
        <div class="block-head">
          <h2>${icon('book')} Support de cours</h2>
          <button class="btn btn-ghost btn-sm" data-action="toggle-all">${icon('layers')} Tout déplier</button>
        </div>
        ${c.sections.map((s, i) => `
          <div class="section-block ${i === 0 ? 'open' : ''}" data-section="${esc(s.id)}">
            <button class="section-head" data-action="toggle-section">
              <span class="sec-icon">${icon('layers')}</span>
              <strong>${esc(s.title)}</strong>
              <span class="count">${s.slides.length} diapo${s.slides.length > 1 ? 's' : ''}</span>
              ${icon('chevron', 'chev')}
            </button>
            <div class="section-body">${s.slides.map(slideCard).join('')}</div>
          </div>`).join('')}
      </section>

      ${quiz ? `<section class="block">
        <div class="quiz-cta">
          <div class="qi">${icon('quiz')}</div>
          <div class="qtext">
            <strong>Testez vos connaissances — ${quiz.questions.length} questions</strong>
            <small>${score ? `Dernier score : ${score.score}/${score.total} (${Math.round(score.score / score.total * 100)} %)` : 'QCM issu du support de cours, corrigé inclus.'}</small>
          </div>
          <a class="btn btn-primary" href="#/exercices/${quiz.id}">${icon('arrow')} Lancer le QCM</a>
        </div>
      </section>` : ''}

      <nav class="chapter-nav" aria-label="Chapitre précédent et suivant">
        ${prevChapter ? `<a class="btn btn-outline" href="#/cours/${prevChapter.id}"><span class="nav-dir">Chapitre précédent</span>${esc(prevChapter.title)}</a>` : '<span></span>'}
        ${nextChapter ? `<a class="btn btn-primary" href="#/cours/${nextChapter.id}"><span class="nav-dir">Chapitre suivant</span>${esc(nextChapter.title)} ${icon('arrow')}</a>` : ''}
      </nav>
    </div>`;
  }

  function videoCard(id, large = false) {
    const v = videoById[id];
    if (!v) return '';
    const watched = inSet('videos', id);
    return `<article class="card video-card ${large ? '' : ''}" data-action="play-video" data-id="${esc(id)}" tabindex="0" role="button" aria-label="Lire ${esc(v.fullTitle)}">
      <div class="thumb">
        <img src="https://img.youtube.com/vi/${encodeURIComponent(id)}/mqdefault.jpg" alt="" loading="lazy" decoding="async" width="320" height="180">
        <span class="ep-tag">EP${String(v.ep).padStart(2, '0')}</span>
        ${watched ? '<span class="watched-tag">VUE</span>' : ''}
        <div class="thumb-play"><span>${icon('play')}</span></div>
      </div>
      <div class="vinfo"><strong>${esc(v.title)}</strong><small>${esc(v.fullTitle)}</small></div>
    </article>`;
  }

  function viewExercises() {
    return `<div class="container">
      <div class="page-head">
        <div class="breadcrumb"><a href="#/">Accueil</a><span class="sep">/</span><span>Exercices</span></div>
        <h1>Exercices & QCM</h1>
        <p class="lead">${C.quizzes.length} questionnaire, ${C.stats.questions} questions corrigées, directement extraits du support de cours.</p>
      </div>
      <div class="quiz-list">${C.quizzes.map((q) => {
        const c = chapterById[q.chapterId];
        const s = state.scores[q.id];
        const pct = s ? Math.round(s.score / s.total * 100) : null;
        return `<a class="card quiz-item" href="#/exercices/${q.id}">
          <div>
            <div class="part-tag">Partie ${c.part.number} · Chapitre ${c.number}</div>
            <h3>${esc(q.title)}</h3>
          </div>
          <div class="qmeta">
            <span class="badge">${icon('quiz')} ${q.questions.length} questions</span>
            ${s ? `<span class="score ${pct >= 60 ? 'ok' : 'ko'}">${pct >= 60 ? '✔' : '↺'} ${s.score}/${s.total} · ${pct} %</span>` : '<span class="badge amber">À faire</span>'}
            ${mistakeList(q.id).length ? `<span class="badge red">${icon('spark')} ${mistakeList(q.id).length} à corriger</span>` : ''}
          </div>
        </a>`;
      }).join('')}</div>
    </div>`;
  }

  /* ---------- Moteur de QCM ---------- */
  let quizRuntime = null;
  function quizView(id, mode = 'full') {
    const q = quizById[id];
    if (!q) return notFound();
    if (!quizRuntime || quizRuntime.id !== id) {
      const all = q.questions.map((_, i) => i);
      let order = all;
      if (mode === 'fix') {
        const idx = mistakeList(id).map((m) => m.q).filter((i) => Number.isInteger(i) && i >= 0 && i < q.questions.length);
        order = [...new Set(idx)];
      }
      quizRuntime = { id, mode: mode === 'fix' ? 'fix' : 'full', order, index: 0, picked: [], done: false, results: [], picks: [] };
    }
    return `<div class="container quiz-shell">
      <div class="breadcrumb"><a href="#/">Accueil</a><span class="sep">/</span><a href="#/exercices">Exercices</a><span class="sep">/</span><span>${esc(q.title)}</span></div>
      <div id="fixBanner"></div>
      <div id="quizArea"></div>
    </div>`;
  }

  function renderFixBanner() {
    const el = $('#fixBanner');
    if (!el || !quizRuntime) return;
    const rt = quizRuntime;
    const errs = mistakeList(rt.id).length;
    if (rt.mode === 'fix' || !errs) { el.innerHTML = ''; return; }
    el.innerHTML = `<div class="card fix-banner">
      <div class="fix-text"><strong>${errs} erreur${errs > 1 ? 's' : ''} à corriger</strong><small>Refaites seulement les questions ratées, avec la diapositive du cours à revoir.</small></div>
      <a class="btn btn-outline btn-sm" href="#/exercices/${esc(rt.id)}/erreurs">${icon('spark')} Corriger mes erreurs</a>
    </div>`;
  }

  function renderQuiz() {
    const area = $('#quizArea');
    if (!area || !quizRuntime) return;
    renderFixBanner();
    const rt = quizRuntime;
    const q = quizById[rt.id];
    if (!rt.order.length) {
      area.innerHTML = `<div class="card result-card">
        <span class="eyebrow">Correction des erreurs</span>
        <p class="result-msg" style="margin-top:12px">Aucune erreur à corriger pour ce QCM. Bravo !</p>
        <div class="result-actions">
          <a class="btn btn-primary" href="#/exercices/${esc(q.id)}">${icon('quiz')} Refaire le QCM</a>
          <a class="btn btn-outline" href="#/exercices">Tous les exercices</a>
        </div></div>`;
      return;
    }
    const current = q.questions[rt.order[rt.index]];
    const i = rt.index;
    const multi = current.answer.length > 1 || /deux réponses|plusieurs réponses/i.test(current.question);
    const picked = quizRuntime.picked;
    const done = quizRuntime.done;
    const isOk = done && picked.length === current.answer.length && current.answer.every((a) => picked.includes(a));

    area.innerHTML = `
      <div class="quiz-progress">
        <div class="lbl"><span>${esc(q.title)}${rt.mode === 'fix' ? ' · Correction des erreurs' : ''}</span><span>${rt.mode === 'fix' ? 'Erreur' : 'Question'} ${i + 1} / ${rt.order.length}</span></div>
        <div class="progress"><div class="progress-bar" style="width:${(i / rt.order.length) * 100}%"></div></div>
      </div>
      <div class="card quiz-card">
        <div class="question-label">Question ${i + 1} ${multi ? '· plusieurs réponses possibles' : ''}</div>
        <div class="question-text">${esc(current.question)}</div>
        <div class="options">
          ${current.options.map((o, oi) => {
            let cls = 'option';
            if (picked.includes(oi)) cls += ' selected';
            if (done) {
              if (current.answer.includes(oi)) cls += ' correct';
              else if (picked.includes(oi)) cls += ' wrong';
            }
            return `<button class="${cls}" data-action="pick" data-index="${oi}" ${done ? 'disabled' : ''}>
              <span class="marker">${multi ? (picked.includes(oi) ? icon('check') : String.fromCharCode(65 + oi)) : String.fromCharCode(65 + oi)}</span>
              <span>${esc(o)}</span>
            </button>`;
          }).join('')}
        </div>
        <div class="quiz-footer">
          <button class="btn btn-ghost btn-sm" data-action="quit-quiz">← Quitter</button>
          ${done
            ? `<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
                 <span class="feedback ${isOk ? 'ok' : 'ko'}">${isOk ? '✔ Bonne réponse !' : '✘ ' + (current.answer.length > 1 ? 'Réponses : ' : 'Réponse : ') + current.answer.map((a) => String.fromCharCode(65 + a)).join(', ')}</span>
                 <button class="btn btn-primary" data-action="next-question">${i + 1 === rt.order.length ? 'Voir le résultat' : 'Question suivante'} ${icon('arrow')}</button>
               </div>`
            : `<button class="btn btn-primary" data-action="validate" ${picked.length ? '' : 'disabled'}>Valider ${icon('check')}</button>`}
        </div>
      </div>`;
  }

  function showResult() {
    const rt = quizRuntime;
    const q = quizById[rt.id];
    const results = rt.results;
    const total = rt.order.length;
    const score = results.filter(Boolean).length;
    const pct = total ? Math.round((score / total) * 100) : 0;
    const isFix = rt.mode === 'fix';

    // Mémorise les réponses ratées pour le mode « Corriger mes erreurs »
    const wrong = rt.order
      .map((qi, pos) => ({ q: qi, picked: (rt.picks[pos] || []).slice() }))
      .filter((_, pos) => !results[pos]);
    if (!wrong.length) delete state.mistakes[q.id];
    else state.mistakes[q.id] = wrong;

    if (!isFix) {
      const prev = state.scores[q.id];
      if (!prev || score / total >= prev.score / prev.total) state.scores[q.id] = { score, total, date: Date.now() };
    }
    save();

    const remaining = wrong.length;
    const review = rt.order.map((qi, pos) => {
      const item = q.questions[qi];
      const ok = results[pos];
      const pickedText = (rt.picks[pos] || []).map((a) => item.options[a]).join(' · ');
      return `<div class="review-item">
        <div class="r-q">${pos + 1}. ${esc(item.question)}</div>
        ${!ok && pickedText ? `<div class="r-picked">Votre réponse : ${esc(pickedText)}</div>` : ''}
        <div class="r-a ${ok ? 'ok' : 'ko'}">${ok ? '✔ Bonne réponse' : '✘ Réponse attendue : ' + item.answer.map((a) => esc(item.options[a])).join(' · ')}</div>
        ${!ok ? slideLink(item.slide) : ''}
      </div>`;
    }).join('');

    const actions = isFix
      ? `${remaining ? `<button class="btn btn-primary" data-action="retry-quiz">${icon('spark')} Réessayer les erreurs restantes</button>` : ''}
        <a class="btn ${remaining ? 'btn-outline' : 'btn-primary'}" href="#/exercices/${esc(q.id)}">${icon('quiz')} Refaire le QCM</a>
        <a class="btn btn-ghost" href="#/cours/${esc(q.chapterId)}">Revoir le cours</a>`
      : `${remaining ? `<a class="btn btn-primary" href="#/exercices/${esc(q.id)}/erreurs">${icon('spark')} Corriger mes erreurs (${remaining})</a>` : ''}
        <button class="btn ${remaining ? 'btn-outline' : 'btn-primary'}" data-action="retry-quiz">${icon('spark')} Recommencer</button>
        <a class="btn btn-outline" href="#/exercices">Tous les exercices</a>
        <a class="btn btn-ghost" href="#/cours/${esc(q.chapterId)}">Revoir le cours</a>`;

    const msg = isFix
      ? (remaining ? `Il reste ${remaining} erreur${remaining > 1 ? 's' : ''} à corriger.` : 'Toutes vos erreurs sont corrigées !')
      : (pct >= 90 ? 'Excellent ! Vous maîtrisez ce chapitre.' : pct >= 60 ? 'Bien joué ! Quelques notions à revoir.' : 'Continuez à réviser ce chapitre avant de retenter.');

    $('#quizArea').innerHTML = `<div class="card result-card">
      <span class="eyebrow">${isFix ? 'Correction des erreurs' : 'QCM terminé'}</span>
      <div class="result-score">${score}<small> / ${total}</small></div>
      <p class="result-msg">${msg}</p>
      <div class="result-actions">${actions}</div>
      <div class="answer-review">
        <h3 style="margin-bottom:8px">${isFix ? 'Détail de la correction' : 'Corrigé détaillé'}</h3>
        ${review}
      </div>
    </div>`;
    renderFixBanner();
    renderSidebar(q.chapterId);
  }

  function viewVideos() {
    return `<div class="container">
      <div class="page-head">
        <div class="breadcrumb"><a href="#/">Accueil</a><span class="sep">/</span><span>Vidéos</span></div>
        <h1>Bibliothèque vidéo</h1>
        <p class="lead">Les ${C.videos.length} épisodes de la playlist du cours, accessibles chapitre par chapitre.</p>
      </div>
      <div class="filter-bar" id="videoFilters">
        <button class="filter-chip active" data-action="filter-video" data-part="all">Toutes (${C.videos.length})</button>
        ${C.parts.map((p) => `<button class="filter-chip" data-action="filter-video" data-part="${p.id}">Partie ${p.number}</button>`).join('')}
        <span class="filter-sep" aria-hidden="true"></span>
        <button class="filter-chip" data-action="filter-watch" data-watch="todo">À voir</button>
        <button class="filter-chip" data-action="filter-watch" data-watch="done">Vues</button>
      </div>
      <div id="videoGrid" class="video-grid">${C.videos.map((v) => videoCard(v.id, true)).join('')}</div>
    </div>`;
  }

  let videoPartFilter = 'all';
  let videoWatchFilter = 'all';
  function applyVideoFilters() {
    $$('#videoGrid .video-card').forEach((card) => {
      const id = card.dataset.id;
      const partOk = videoPartFilter === 'all' || videoLocation[id]?.part.id === videoPartFilter;
      const watched = inSet('videos', id);
      const watchOk = videoWatchFilter === 'all' || (videoWatchFilter === 'done' ? watched : !watched);
      card.style.display = partOk && watchOk ? '' : 'none';
    });
  }

  let searchQuery = '';
  function viewSearch() {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return `<div class="container"><div class="empty">${icon('search')}<h2>Rechercher</h2><p>Saisissez un mot-clé dans la barre de recherche.</p></div></div>`;
    const results = [];
    for (const c of chapters) {
      if (c.title.toLowerCase().includes(q)) results.push({ type: 'Chapitre', title: c.title, sub: `Partie ${c.part.number} · ${c.hours} h`, href: `#/cours/${c.id}` });
      for (const s of c.sections) {
        if (s.title.toLowerCase().includes(q)) results.push({ type: 'Section', title: s.title, sub: c.title, href: `#/cours/${c.id}` });
        for (const sl of s.slides) {
          if (sl.title.toLowerCase().includes(q)) results.push({ type: 'Diapositive ' + sl.num, title: sl.title, sub: c.title, href: `#/cours/${c.id}`, slide: sl.num });
        }
      }
    }
    for (const v of C.videos) if (v.fullTitle.toLowerCase().includes(q)) results.push({ type: 'Vidéo', title: v.fullTitle, sub: videoLocation[v.id]?.title || '', href: `#/videos`, video: v.id });
    for (const quiz of C.quizzes) if (quiz.title.toLowerCase().includes(q)) results.push({ type: 'QCM', title: quiz.title, sub: `${quiz.questions.length} questions`, href: `#/exercices/${quiz.id}` });

    return `<div class="container">
      <div class="page-head"><div class="breadcrumb"><a href="#/">Accueil</a><span class="sep">/</span><span>Recherche</span></div>
        <h1>Résultats pour « ${esc(searchQuery)} »</h1><p class="lead">${results.length} résultat${results.length > 1 ? 's' : ''}</p></div>
      <div class="search-results">${results.slice(0, 60).map((r) => `
        <a class="card search-item" href="${esc(r.href)}" ${r.slide ? `data-focus-slide="${r.slide}"` : ''} ${r.video ? `data-play-video="${esc(r.video)}"` : ''}>
          <span class="si-icon">${icon(r.type === 'Vidéo' ? 'video' : r.type === 'QCM' ? 'quiz' : 'file')}</span>
          <span><strong>${esc(r.title)}</strong><small>${esc(r.type)} · ${esc(r.sub)}</small></span>
          <span class="arrow">${icon('arrow')}</span>
        </a>`).join('') || '<div class="empty">Aucun résultat.</div>'}</div>
    </div>`;
  }

  function notFound() {
    return `<div class="container"><div class="empty">${icon('search')}<h2>Page introuvable</h2><p><a class="btn btn-primary" href="#/">Retour à l'accueil</a></p></div></div>`;
  }

  /* ---------------- Routeur ---------------- */
  let focusSlide = null;
  function route() {
    const hash = location.hash || '#/';
    const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    if (window.ExamApp) window.ExamApp.unmount();
    closeModal();
    let active = null;

    if (!parts.length) {
      app.innerHTML = viewHome();
    } else if (parts[0] === 'cours') {
      if (parts[1]) { active = parts[1]; app.innerHTML = chapterView(active); }
      else app.innerHTML = viewCourses();
    } else if (parts[0] === 'exercices') {
      if (parts[1]) {
        quizRuntime = null;
        app.innerHTML = quizView(parts[1], parts[2] === 'erreurs' ? 'fix' : 'full');
        renderQuiz();
        active = quizById[parts[1]]?.chapterId || null;
      } else app.innerHTML = viewExercises();
    } else if (parts[0] === 'videos') {
      app.innerHTML = viewVideos();
    } else if (parts[0] === 'recherche') {
      let q = parts.slice(1).join('/');
      try { q = decodeURIComponent(q); } catch { /* requête non encodée */ }
      if (q && q !== searchQuery) {
        searchQuery = q;
        const input = $('#globalSearch');
        if (input) input.value = q;
      }
      app.innerHTML = viewSearch();
    } else if (parts[0] === 'examen' || parts[0] === 'premium' || parts[0] === 'fiches') {
      app.innerHTML = window.ExamApp ? window.ExamApp.render(parts) : notFound();
    } else {
      app.innerHTML = notFound();
    }

    renderSidebar(active);
    $$('#mainNav a').forEach((a) => {
      const key = !parts.length ? 'home' : parts[0];
      const navKey = key === 'recherche' ? 'home' : (key === 'premium' || key === 'fiches') ? 'examen' : key;
      a.classList.toggle('active', a.dataset.nav === navKey);
    });
    $('#sidebar').classList.remove('open');
    $('#mainNav').classList.remove('open');

    if (focusSlide) {
      const target = document.getElementById('slide-' + focusSlide);
      if (target) {
        target.closest('.section-block')?.classList.add('open');
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'center' }), 40);
        target.style.boxShadow = '0 0 0 3px var(--primary)';
        setTimeout(() => { target.style.boxShadow = ''; }, 2200);
      }
      focusSlide = null;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  window.addEventListener('hashchange', route);

  /* ---------------- Événements ---------------- */
  document.addEventListener('click', (e) => {
    const focus = e.target.closest('[data-focus-slide]');
    if (focus) focusSlide = Number(focus.dataset.focusSlide);
    const playSearch = e.target.closest('[data-play-video]');
    if (playSearch) { e.preventDefault(); videoModal(playSearch.dataset.playVideo); return; }

    const el = e.target.closest('[data-action]');
    if (!el) return;
    const a = el.dataset.action;

    if (a === 'play-video' || a === 'toggle-video') {
      if (a === 'play-video') videoModal(el.dataset.id);
      else {
        toggleInSet('videos', el.dataset.id);
        toast(inSet('videos', el.dataset.id) ? 'Vidéo marquée comme vue' : 'Vidéo démarquée');
        const v = el.closest('.video-card');
        if (v) {
          let tag = v.querySelector('.watched-tag');
          if (inSet('videos', el.dataset.id) && !tag) {
            tag = document.createElement('span'); tag.className = 'watched-tag'; tag.textContent = 'VUE';
            v.querySelector('.thumb')?.appendChild(tag);
          } else if (!inSet('videos', el.dataset.id) && tag) tag.remove();
          const btn = v.querySelector('[data-action="toggle-video"]');
          if (btn) btn.innerHTML = `${icon('check')} ${inSet('videos', el.dataset.id) ? 'Démarquer comme vue' : 'Marquer comme vue'}`;
        }
      }
    } else if (a === 'toggle-slide') {
      const num = Number(el.dataset.num);
      toggleInSet('slides', num);
      const card = el.closest('.slide-card');
      const read = inSet('slides', num);
      card?.classList.toggle('read', read);
      el.className = `btn ${read ? 'btn-outline' : 'btn-primary'} btn-sm`;
      el.innerHTML = `${icon('check')} ${read ? 'Démarquer comme lu' : 'Marquer comme lu'}`;
      refreshProgress($('#sidebarNav .side-chapter.active')?.getAttribute('href')?.split('/').pop());
      toast(read ? 'Diapositive marquée comme lue' : 'Diapositive démarquée');
    } else if (a === 'toggle-section') {
      el.closest('.section-block')?.classList.toggle('open');
    } else if (a === 'toggle-all') {
      const blocks = $$('.section-block');
      const allOpen = blocks.every((b) => b.classList.contains('open'));
      blocks.forEach((b) => b.classList.toggle('open', !allOpen));
    } else if (a === 'image') {
      imageModal(el.dataset.src);
    } else if (a === 'pick') {
      const rt = quizRuntime;
      const q = quizById[rt.id];
      const cur = q.questions[rt.order[rt.index]];
      const multi = cur.answer.length > 1 || /deux réponses|plusieurs réponses/i.test(cur.question);
      const idx = Number(el.dataset.index);
      if (multi) {
        const i = rt.picked.indexOf(idx);
        if (i >= 0) rt.picked.splice(i, 1); else rt.picked.push(idx);
      } else rt.picked = [idx];
      renderQuiz();
    } else if (a === 'validate') {
      const rt = quizRuntime;
      const q = quizById[rt.id];
      const item = q.questions[rt.order[rt.index]];
      const ok = rt.picked.length === item.answer.length && item.answer.every((x) => rt.picked.includes(x));
      rt.results[rt.index] = ok;
      rt.picks[rt.index] = rt.picked.slice();
      rt.done = true;
      renderQuiz();
    } else if (a === 'next-question') {
      const rt = quizRuntime;
      const q = quizById[rt.id];
      if (rt.index + 1 >= rt.order.length) showResult();
      else { rt.index++; rt.picked = []; rt.done = false; renderQuiz(); }
    } else if (a === 'retry-quiz') {
      quizRuntime = null;
      route();
    } else if (a === 'quit-quiz') {
      location.hash = '#/exercices';
    } else if (a === 'goto') {
      location.hash = el.dataset.href;
    } else if (a === 'filter-video') {
      videoPartFilter = el.dataset.part;
      $$('#videoFilters [data-action="filter-video"]').forEach((c) => c.classList.toggle('active', c === el));
      applyVideoFilters();
    } else if (a === 'filter-watch') {
      videoWatchFilter = videoWatchFilter === el.dataset.watch ? 'all' : el.dataset.watch;
      $$('#videoFilters [data-action="filter-watch"]').forEach((c) => c.classList.toggle('active', c.dataset.watch === videoWatchFilter));
      applyVideoFilters();
    } else if (a === 'expand-slide') {
      const text = el.closest('.slide-card')?.querySelector('.slide-text');
      if (text) {
        const clamped = text.classList.toggle('clamp');
        el.innerHTML = clamped ? `Lire la suite ${icon('chevron')}` : `Réduire ${icon('chevron')}`;
      }
    } else if (a === 'close-modal') {
      closeModal();
    }
  });

  app.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.matches('.video-card')) videoModal(e.target.dataset.id);
  });

  $('#themeBtn').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = state.theme;
    save();
    toast(state.theme === 'dark' ? 'Thème sombre activé' : 'Thème clair activé');
  });
  $('#menuBtn').addEventListener('click', () => $('#sidebar').classList.toggle('open'));

  let searchTimer;
  $('#globalSearch').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      const q = searchQuery.trim();
      const hash = '#/recherche' + (q ? '/' + encodeURIComponent(q) : '');
      if (location.hash !== hash) location.hash = hash;
      else app.innerHTML = viewSearch();
    }, 180);
  });
  $('#globalSearch').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const first = $('#app .search-item');
    if (first) { e.preventDefault(); first.click(); }
  });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); $('#globalSearch').focus(); }
  });

  /* ---------- Barre de progression de lecture ---------- */
  const scrollBar = $('#scrollBar');
  let scrollTick = false;
  function updateScrollBar() {
    scrollTick = false;
    if (!scrollBar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollBar.style.width = (max > 60 ? Math.min(100, (window.scrollY / max) * 100) : 0) + '%';
  }
  window.addEventListener('scroll', () => {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(updateScrollBar);
  }, { passive: true });
  window.addEventListener('resize', updateScrollBar, { passive: true });

  route();
  updateScrollBar();
})();
