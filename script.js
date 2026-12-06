/* ============================================================
   script.js — logica aplicației „Desenează simplu”
   (datele lecțiilor sunt în lessons.js)
   ============================================================ */
(function () {
  'use strict';

  const LESSONS = window.LESSONS;
  const CATS = window.CATEGORIES;
  const SHADOW_STEPS = window.SHADOW_STEPS;

  const $ = (s, r = document) => r.querySelector(s);

  // Construiește elemente DOM fără innerHTML (textul se pune doar ca text)
  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const k in attrs || {}) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    kids.flat().forEach(c => { if (c != null && c !== false) e.append(c); });
    return e;
  }

  /* ---------------- profil și premii (doar local, în browser) ---------------- */
  const STORE = 'desenezaSimplu.profil.v1';
  const STICKERS = [
    ['unicorn', '🦄', 'Unicorn'], ['catel', '🐶', 'Cățeluș'], ['pisica', '🐱', 'Pisicuță'], ['panda', '🐼', 'Panda'],
    ['vulpe', '🦊', 'Vulpiță'], ['broasca', '🐸', 'Broscuță'], ['caracatita', '🐙', 'Caracatiță'], ['fluture', '🦋', 'Fluture'],
    ['curcubeu', '🌈', 'Curcubeu'], ['stea', '⭐', 'Stea'], ['racheta', '🚀', 'Rachetă'], ['broasca-testoasa', '🐢', 'Țestoasă'],
    ['leu', '🦁', 'Leu'], ['pinguin', '🐧', 'Pinguin'], ['inghetata', '🍦', 'Înghețată'], ['floare', '🌻', 'Floarea-soarelui']
  ].map(([id, emoji, name]) => ({ id, emoji, name }));
  const stickerById = id => STICKERS.find(s => s.id === id);

  function loadState() {
    const empty = { name: '', avatar: '', diamonds: 0, gifts: 0, stickers: [], done: [] };
    try {
      const r = JSON.parse(localStorage.getItem(STORE) || 'null');
      if (r && typeof r === 'object') {
        return {
          name: typeof r.name === 'string' ? r.name.slice(0, 20) : '',
          avatar: stickerById(r.avatar) ? r.avatar : '',
          diamonds: Math.max(0, r.diamonds | 0),
          gifts: Math.max(0, r.gifts | 0),
          stickers: Array.isArray(r.stickers) ? r.stickers.filter(stickerById) : [],
          done: Array.isArray(r.done) ? r.done.filter(n => LESSONS.some(l => l.id === n)) : []
        };
      }
    } catch (e) { /* ignorăm */ }
    return empty;
  }
  let state = loadState();
  function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* ignorăm */ } }

  function cleanName(v) {
    return String(v).replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 20);
  }
  function setName(v) { state.name = cleanName(v); save(); updateHeader(); }

  function updateHeader() {
    $('#profileName').textContent = state.name || 'Profil';
    $('#avatarIco').textContent = state.avatar ? stickerById(state.avatar).emoji : '🙂';
    $('#diamondCount').textContent = state.diamonds;
    $('#diamondChip').setAttribute('aria-label', 'Diamante: ' + state.diamonds);
    const g = $('#giftBtn'), b = $('#giftBadge');
    b.hidden = state.gifts < 1;
    b.textContent = state.gifts;
    g.classList.toggle('has-gift', state.gifts > 0);
    g.setAttribute('aria-label', state.gifts > 0 ? `Cadouri: ${state.gifts}. Apasă ca să deschizi.` : 'Cadouri');
  }

  /* ---------------- desenele SVG (straturi cumulative) ---------------- */
  // pași anteriori = gri închis, pasul curent = negru, restul rămâne pe loc
  function stepSVG(steps, upto, label, final) {
    let under = '', main = '';
    for (let k = 0; k <= upto; k++) {
      const cls = final ? 'fin' : (k === upto ? 'cur' : 'old');
      const s = steps[k];
      if (s.under) under += `<g class="${cls}">${s.under.join('')}</g>`;
      if (s.add) main += `<g class="${cls}">${s.add.join('')}</g>`;
    }
    const safe = String(label).replace(/"/g, '&quot;');
    return `<svg class="ds" viewBox="0 0 400 400" role="img" aria-label="${safe}">${under}${main}</svg>`;
  }
  function finalSVG(L) {
    return stepSVG(L.steps, L.steps.length - 1, `Desenul terminat: ${L.title}. ${L.description}`, true);
  }
  function placeholderSVG(L) {
    return `<svg class="ds" viewBox="0 0 400 400" role="img" aria-label="Ilustrația pentru ${L.title} este în pregătire">
      <path class="ph" d="M120 300 L285 135 L320 170 L155 335 Z"/><path class="ph" d="M120 300 L108 345 L155 335"/>
      <path class="ph" d="M285 135 L305 115 Q315 105 325 115 L340 130 Q350 140 340 150 L320 170"/></svg>`;
  }
  const isComplete = L => L.status === 'complet';

  /* ---------------- dialoguri ---------------- */
  const dlg = $('#dlg');
  function openDialog(build) {
    dlg.replaceChildren();
    build(dlg);
    if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); }
  }
  function closeDialog() { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }

  function giveGiftDialog() {
    if (state.gifts < 1) {
      openDialog(d => d.append(
        h('div', { class: 'big-emoji', 'aria-hidden': 'true' }, '🎁'),
        h('h2', null, 'Nu ai cadouri acum'),
        h('p', null, 'Termină un desen și primești un cadou nou!'),
        h('div', { class: 'btnrow' }, h('button', { class: 'btn', type: 'button', onclick: closeDialog }, 'Închide'))
      ));
      return;
    }
    openDialog(d => {
      const btn = h('button', {
        class: 'gift-big', type: 'button', 'aria-label': 'Deschide cadoul',
        onclick: revealGift
      }, '🎁');
      d.append(
        h('h2', null, 'Ai un cadou!'),
        btn,
        h('p', null, 'Apasă pe cadou ca să vezi ce ai primit.'),
        h('div', { class: 'btnrow' }, h('button', { class: 'btn ghost', type: 'button', onclick: closeDialog }, 'Mai târziu'))
      );
      btn.focus();
    });
  }

  function revealGift() {
    if (state.gifts < 1) return;
    const free = STICKERS.filter(s => !state.stickers.includes(s.id));
    const pool = free.length ? free : STICKERS;
    const prize = pool[Math.floor(Math.random() * pool.length)];
    const isNew = !state.stickers.includes(prize.id);
    state.gifts--;
    if (isNew) state.stickers.push(prize.id); else state.diamonds++;
    save(); updateHeader();
    if (location.hash === '#/profil') renderProfile();

    openDialog(d => {
      const wear = h('button', { class: 'btn btn-go', type: 'button' }, '⭐ Pune în profil');
      wear.addEventListener('click', () => {
        state.avatar = prize.id; save(); updateHeader();
        wear.textContent = '✔ Pus în profil'; wear.disabled = true;
        if (location.hash === '#/profil') renderProfile();
      });
      d.append(
        h('h2', null, isNew ? 'Ai primit un abțibild nou!' : 'Îl aveai deja!'),
        h('div', { class: 'big-emoji pop', role: 'img', 'aria-label': prize.name }, prize.emoji),
        h('p', null, isNew ? prize.name : `${prize.name} — primești 1 💎 în plus.`),
        h('div', { class: 'btnrow' },
          wear,
          state.gifts > 0 ? h('button', { class: 'btn', type: 'button', onclick: giveGiftDialog }, '🎁 Următorul cadou') : null,
          h('button', { class: 'btn ghost', type: 'button', onclick: closeDialog }, 'Închide'))
      );
      wear.focus();
    });
  }

  function finishDrawing(L) {
    const first = !state.done.includes(L.id);
    if (first) { state.done.push(L.id); state.diamonds++; state.gifts++; save(); updateHeader(); }
    openDialog(d => {
      const who = state.name ? `, ${state.name}` : '';
      d.append(
        h('div', { class: 'big-emoji pop', 'aria-hidden': 'true' }, first ? '💎' : '🎉'),
        h('h2', null, `Bravo${who}! Ai reușit!`),
        first
          ? h('p', null, 'Ai primit 1 💎 diamant și un 🎁 cadou!')
          : h('p', null, 'Ai desenat din nou acest desen. Alege alt desen ca să primești un premiu nou!'),
        h('div', { class: 'btnrow' },
          first ? h('button', { class: 'btn btn-win', type: 'button', onclick: giveGiftDialog }, '🎁 Deschide cadoul') : null,
          h('a', { class: 'btn', href: '#/', onclick: closeDialog }, 'Desenează altceva'))
      );
    });
  }

  /* ---------------- pași (folosit la lecții și la umbre) ---------------- */
  function mountStepper(box, steps, opt) {
    let i = 0;
    const n = steps.length;
    const fig = h('div', { class: 'step-fig' });
    const count = h('p', { class: 'step-count', 'aria-live': 'polite' });
    const title = h('h3', { class: 'step-title' });
    const text = h('p', { class: 'step-text' });
    const last = h('div', { class: 'step-last', role: 'status' });
    const back = h('button', { class: 'btn ghost', type: 'button', onclick: () => { if (i > 0) { i--; draw(); } } }, '⬅ Înapoi');
    const next = h('button', { class: 'btn btn-go', type: 'button', onclick: () => { if (i < n - 1) { i++; draw(); } } }, 'Înainte ➜');
    const restart = h('button', { class: 'btn', type: 'button', onclick: () => { i = 0; draw(); } }, 'Reia desenul');
    box.replaceChildren(h('div', { class: 'stepper' }, fig, count, title, text, last, h('div', { class: 'btnrow' }, back, next, restart)));

    function draw() {
      const s = steps[i];
      fig.innerHTML = stepSVG(steps, i, `${opt.name}, pasul ${i + 1} din ${n}: ${s.text}`, false);
      count.textContent = `Pasul ${i + 1} din ${n}`;
      title.textContent = s.title || '';
      title.hidden = !s.title;
      text.textContent = s.text;
      back.disabled = i === 0;
      const wasFocused = document.activeElement === next;
      next.disabled = i === n - 1;
      if (wasFocused && next.disabled) back.focus();
      last.replaceChildren();
      if (i === n - 1) {
        last.append(h('p', { class: 'bravo' }, '🎉 Bravo! Ai reușit!'));
        if (opt.onLast) last.append(h('div', { class: 'btnrow center' }, opt.onLast()));
      }
    }
    draw();
  }

  /* ---------------- video YouTube (încărcat doar la cerere) ---------------- */
  let yt = null;       // playerul curent
  let ytToken = 0;     // invalidează încărcările întârziate
  let ytApiPromise = null;

  function loadYouTubeApi() {
    if (window.YT && window.YT.Player) return Promise.resolve();
    if (ytApiPromise) return ytApiPromise;
    ytApiPromise = new Promise((resolve, reject) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (prev) prev(); resolve(); };
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.onerror = () => { ytApiPromise = null; reject(new Error('api')); };
      document.head.appendChild(s);
      setTimeout(() => { if (!(window.YT && window.YT.Player)) { ytApiPromise = null; reject(new Error('timeout')); } }, 15000);
    });
    return ytApiPromise;
  }

  function cleanupVideo() {
    ytToken++;
    if (yt) { try { yt.destroy(); } catch (e) { /* ignorăm */ } yt = null; }
  }

  const SPEEDS = [[0.5, 'Foarte încet'], [0.75, 'Încet'], [1, 'Normal'], [1.5, 'Repede'], [2, 'Foarte repede']];
  const OFFLINE_MSG = 'Nu putem încărca videoclipul acum. Poți continua să desenezi pas cu pas!';
  const NO_EMBED_MSG = 'Acest videoclip nu poate fi redat aici.';

  function mountVideo(L, box) {
    cleanupVideo();
    const token = ytToken;
    const wrap = h('div', { class: 'video-wrap' }, h('div', { id: 'ytHost' }));
    const msg = h('p', { class: 'vmsg', role: 'status' }, 'Se încarcă videoclipul…');
    const fallback = h('p', { hidden: true }, h('a', {
      class: 'btn', target: '_blank', rel: 'noopener noreferrer',
      href: 'https://www.youtube.com/watch?v=' + encodeURIComponent(L.youtubeId)
    }, 'Deschide pe YouTube'));

    const bPlay = h('button', { class: 'btn btn-go', type: 'button', disabled: true }, '▶ Redare');
    const bPause = h('button', { class: 'btn', type: 'button', disabled: true }, '⏸ Pauză');
    const bReplay = h('button', { class: 'btn ghost', type: 'button', disabled: true }, '↺ Reia de la început');
    const speedBtns = SPEEDS.map(([v, name]) => {
      const b = h('button', { class: 'btn ghost', type: 'button', disabled: true, 'aria-pressed': v === 1 ? 'true' : 'false', 'data-rate': v },
        h('span', null, v + '×'), h('small', null, name));
      b.addEventListener('click', () => {
        if (!yt) return;
        yt.setPlaybackRate(v);
        setTimeout(syncSpeed, 300);
      });
      return b;
    });
    const back = h('button', { class: 'btn ghost', type: 'button', onclick: () => box.dispatchEvent(new CustomEvent('leave-video')) }, 'Înapoi la lecție');

    box.replaceChildren(wrap, msg, fallback,
      h('div', { class: 'btnrow vctl' }, bPlay, bPause, bReplay),
      h('p', { class: 'speed-title', id: 'speedLbl' }, 'Viteza videoclipului'),
      h('div', { class: 'speed', role: 'group', 'aria-labelledby': 'speedLbl' }, speedBtns),
      h('div', { class: 'btnrow' }, back));

    function enable(on) {
      [bPlay, bPause, bReplay].forEach(b => { b.disabled = !on; });
      if (!on) speedBtns.forEach(b => { b.disabled = true; });
    }
    function updateAvailableRates() {
      if (!yt || !yt.getAvailablePlaybackRates) return;
      let rates = [];
      try { rates = yt.getAvailablePlaybackRates() || []; } catch (e) { /* ignorăm */ }
      speedBtns.forEach(b => { b.disabled = !rates.includes(Number(b.dataset.rate)); });
    }
    function syncSpeed() {
      if (!yt || !yt.getPlaybackRate) return;
      let r = 1;
      try { r = yt.getPlaybackRate(); } catch (e) { /* ignorăm */ }
      speedBtns.forEach(b => b.setAttribute('aria-pressed', Math.abs(Number(b.dataset.rate) - r) < 0.01 ? 'true' : 'false'));
    }
    function fail(text) {
      enable(false);
      msg.textContent = text;
      fallback.hidden = false;
    }

    bPlay.addEventListener('click', () => yt && yt.playVideo());
    bPause.addEventListener('click', () => yt && yt.pauseVideo());
    bReplay.addEventListener('click', () => { if (yt) { yt.seekTo(0, true); yt.playVideo(); } });

    if (navigator.onLine === false) { fail(OFFLINE_MSG); fallback.hidden = true; return; }

    loadYouTubeApi().then(() => {
      if (token !== ytToken) return;
      const vars = { rel: 0, playsinline: 1, hl: 'ro', enablejsapi: 1 };
      if (/^https?:$/.test(location.protocol)) vars.origin = location.origin;
      yt = new window.YT.Player('ytHost', {
        host: 'https://www.youtube-nocookie.com',
        videoId: L.youtubeId,
        width: '100%', height: '100%',
        playerVars: vars,
        events: {
          onReady: () => {
            if (token !== ytToken) return;
            enable(true); updateAvailableRates(); syncSpeed();
            msg.textContent = 'Apasă ▶ Redare ca să începi.';
          },
          onStateChange: () => { if (token === ytToken) { updateAvailableRates(); syncSpeed(); } },
          onPlaybackRateChange: () => { if (token === ytToken) syncSpeed(); },
          // coduri documentate YouTube: 2, 5, 100, 101, 150 (153 = lipsă referer)
          onError: () => {
            if (token !== ytToken) return;
            fail(location.protocol === 'file:'
              ? NO_EMBED_MSG + ' Aplicația e deschisă direct din fișier; pornește-o printr-un server local sau de pe internet.'
              : NO_EMBED_MSG);
          }
        }
      });
    }).catch(() => {
      if (token !== ytToken) return;
      fail(OFFLINE_MSG);
      fallback.hidden = false;
    });
  }

  /* ---------------- pagina principală ---------------- */
  const views = { home: $('#view-home'), lesson: $('#view-lesson'), shadows: $('#view-shadows'), profile: $('#view-profile') };
  let currentCat = CATS[0].id;
  const thumbCache = {};

  function showView(name) {
    Object.entries(views).forEach(([k, el]) => { el.hidden = k !== name; });
  }

  function renderCats() {
    const box = $('#cats');
    box.replaceChildren(...CATS.map(c => h('button', {
      class: 'cat', type: 'button', 'data-cat': c.id, 'aria-pressed': String(c.id === currentCat),
      onclick: () => { currentCat = c.id; renderCats(); renderGrid(); }
    }, h('span', { class: 'ico', 'aria-hidden': 'true' }, c.icon), h('span', null, c.label))));
  }

  function renderGrid() {
    const grid = $('#grid');
    grid.replaceChildren(...LESSONS.filter(l => l.category === currentCat).map(L => {
      const thumb = h('div', { class: 'thumb' });
      thumb.innerHTML = thumbCache[L.id] || (thumbCache[L.id] = isComplete(L) ? finalSVG(L) : placeholderSVG(L));
      const done = state.done.includes(L.id);
      return h('article', { class: 'card lcard' },
        thumb,
        h('h3', null, L.title),
        h('p', { class: 'meta' }, `${L.difficulty} • ${L.duration} min`),
        isComplete(L) ? null : h('span', { class: 'tag' }, 'Pașii ilustrați în pregătire'),
        done ? h('span', { class: 'tag done' }, '✅ Terminat') : null,
        h('a', { class: 'btn btn-go', href: `#/lectie/${L.id}`, 'aria-label': `Desenează: ${L.title}` }, 'Desenează'));
    }));
  }

  function renderHome() {
    const hasName = !!state.name;
    $('#nameCard').hidden = hasName;
    const g = $('#greet');
    g.hidden = !hasName;
    g.textContent = hasName ? `Salut, ${state.name}! 👋` : '';
    renderCats();
    renderGrid();
  }

  $('#nameCard').addEventListener('submit', e => {
    e.preventDefault();
    const v = cleanName($('#nameInput').value);
    if (!v) { $('#nameInput').focus(); return; }
    setName(v);
    $('#nameInput').value = '';
    renderHome();
  });

  /* ---------------- pagina unei lecții ---------------- */
  function renderLesson(L) {
    cleanupVideo();
    const v = views.lesson;
    const complete = isComplete(L);
    const fig = h('figure', { class: 'final-fig' });
    fig.innerHTML = complete ? finalSVG(L) : placeholderSVG(L);

    const panelVideo = h('section', { class: 'panel', 'aria-label': 'Videoclip', hidden: true });
    const panelSteps = h('section', { class: 'panel', 'aria-label': 'Desenează pas cu pas', hidden: true });
    const bVideo = h('button', { class: 'btn btn-video', type: 'button', 'aria-pressed': 'false' }, '▶ Urmărește videoclipul');
    const bSteps = h('button', { class: 'btn btn-steps', type: 'button', 'aria-pressed': 'false', disabled: !complete },
      complete ? '✏️ Desenează pas cu pas' : '✏️ Pași în pregătire');

    function setMode(mode) {
      cleanupVideo();
      panelVideo.hidden = mode !== 'video';
      panelSteps.hidden = mode !== 'steps';
      bVideo.setAttribute('aria-pressed', String(mode === 'video'));
      bSteps.setAttribute('aria-pressed', String(mode === 'steps'));
      panelVideo.replaceChildren();
      panelSteps.replaceChildren();
      if (mode === 'video') mountVideo(L, panelVideo);
      if (mode === 'steps') {
        mountStepper(panelSteps, L.steps, {
          name: L.title,
          onLast: () => [
            h('button', { class: 'btn btn-win', type: 'button', onclick: () => finishDrawing(L) }, '💎 Am terminat desenul!'),
            h('a', { class: 'btn', href: '#/' }, 'Desenează altceva')
          ]
        });
      }
    }
    panelVideo.addEventListener('leave-video', () => { setMode(null); bVideo.focus(); });
    bVideo.addEventListener('click', () => setMode('video'));
    bSteps.addEventListener('click', () => setMode('steps'));

    v.replaceChildren(
      h('a', { class: 'btn ghost backlink', href: '#/' }, '← Înapoi la desene'),
      h('div', { class: 'lesson-head' },
        h('h2', { tabindex: '-1' }, L.drawTitle),
        h('p', { class: 'meta' }, `${L.duration} minute • ${L.difficulty}`),
        h('p', { class: 'materials' }, L.materials),
        complete ? null : h('p', null, h('span', { class: 'pending-note' }, 'Pașii ilustrați în pregătire — deocamdată poți urmări videoclipul.'))),
      fig,
      h('div', { class: 'method' }, bVideo, bSteps),
      panelVideo, panelSteps,
      h('div', { class: 'card finish' },
        h('p', null, 'Ai terminat de desenat? Apasă și primești un premiu!'),
        h('button', { class: 'btn btn-win', type: 'button', onclick: () => finishDrawing(L) }, '💎 Am terminat desenul!'))
    );
  }

  /* ---------------- învață umbrele ---------------- */
  function renderShadows() {
    cleanupVideo();
    const box = h('div');
    views.shadows.replaceChildren(
      h('a', { class: 'btn ghost backlink', href: '#/' }, '← Înapoi la desene'),
      h('h2', { tabindex: '-1' }, 'Învață umbrele'),
      h('p', null, 'Trei exerciții simple. Ai nevoie de o foaie, un creion și o radieră.'),
      h('section', { class: 'panel', 'aria-label': 'Exerciții despre umbre' }, box));
    mountStepper(box, SHADOW_STEPS, {
      name: 'Exercițiu de umbre',
      onLast: () => [h('a', { class: 'btn', href: '#/' }, 'Înapoi la desene')]
    });
  }

  /* ---------------- profil ---------------- */
  function renderProfile() {
    cleanupVideo();
    const nameInput = h('input', { id: 'pName', type: 'text', maxlength: '20', autocomplete: 'off', placeholder: 'Scrie-ți numele aici', value: state.name });
    const form = h('form', { class: 'card name-card', onsubmit: e => {
      e.preventDefault();
      if (!cleanName(nameInput.value)) { nameInput.focus(); return; }
      setName(nameInput.value); renderProfile();
    } },
      h('label', { for: 'pName' }, 'Cum te cheamă?'),
      h('div', { class: 'name-row' }, nameInput, h('button', { class: 'btn btn-go', type: 'submit' }, 'Salvează')),
      h('p', { class: 'hint' }, 'Numele rămâne doar pe acest dispozitiv. Nu îl trimitem nicăieri.'));

    const av = state.avatar ? stickerById(state.avatar) : null;
    const total = LESSONS.length;
    const doneLessons = LESSONS.filter(l => state.done.includes(l.id));

    const stickerList = h('ul', { class: 'stickers' }, STICKERS.map(s => {
      const owned = state.stickers.includes(s.id);
      const li = h('li');
      if (owned) {
        li.append(h('button', {
          class: 'sticker', type: 'button', 'aria-pressed': String(state.avatar === s.id),
          'aria-label': `${s.name}${state.avatar === s.id ? ' (în profil)' : ' — pune în profil'}`,
          onclick: () => { state.avatar = state.avatar === s.id ? '' : s.id; save(); updateHeader(); renderProfile(); }
        }, s.emoji));
      } else {
        li.append(h('div', { class: 'sticker locked', role: 'img', 'aria-label': 'Abțibild încă nedescoperit' }, '❔'));
      }
      return li;
    }));

    views.profile.replaceChildren(
      h('a', { class: 'btn ghost backlink', href: '#/' }, '← Înapoi la desene'),
      h('h2', { tabindex: '-1' }, 'Profilul meu'),
      h('div', { class: 'profile-top' },
        h('div', { class: 'avatar-big', 'aria-hidden': 'true' }, av ? av.emoji : '🙂'),
        h('div', null, h('h3', null, state.name || 'Prietene drag'),
          h('p', { class: 'meta' }, av ? `Abțibild în profil: ${av.name}` : 'Alege un abțibild din colecție ca să-l pui în profil.'))),
      form,
      h('div', { class: 'stats' },
        h('span', { class: 'stat' }, `💎 Diamante: ${state.diamonds}`),
        h('span', { class: 'stat' }, `✅ Desene terminate: ${doneLessons.length} din ${total}`),
        h('span', { class: 'stat' }, `🎁 Cadouri de deschis: ${state.gifts}`)),
      state.gifts > 0 ? h('p', null, h('button', { class: 'btn btn-win', type: 'button', onclick: giveGiftDialog }, '🎁 Deschide cadoul')) : '',
      h('h3', null, `Colecția mea de abțibilduri (${state.stickers.length} din ${STICKERS.length})`),
      h('p', { class: 'meta' }, 'Apasă pe un abțibild ca să-l pui în profil.'),
      stickerList,
      h('h3', null, 'Desenele mele'),
      doneLessons.length
        ? h('ul', { class: 'donelist' }, doneLessons.map(l => h('li', null, '✅ ' + l.title)))
        : h('p', { class: 'meta' }, 'Încă nu ai terminat niciun desen. Hai să începem!'),
      h('p', null, h('button', { class: 'btn danger', type: 'button', onclick: () => {
        if (window.confirm('Sigur vrei să ștergi tot profilul (nume, diamante, abțibilduri)?')) {
          state = { name: '', avatar: '', diamonds: 0, gifts: 0, stickers: [], done: [] };
          save(); updateHeader(); renderProfile();
        }
      } }, 'Șterge profilul'))
    );
  }

  /* ---------------- navigare (hash) ---------------- */
  let firstRoute = true;
  function route() {
    cleanupVideo();
    if (dlg.open && dlg.close) dlg.close();
    const hash = location.hash;
    let m, focusEl;
    if ((m = hash.match(/^#\/lectie\/(\d+)$/)) && LESSONS.some(l => l.id === +m[1])) {
      const L = LESSONS.find(l => l.id === +m[1]);
      showView('lesson'); renderLesson(L);
      document.title = `${L.drawTitle} — Desenează simplu`;
      focusEl = $('h2', views.lesson);
    } else if (hash === '#/umbre') {
      showView('shadows'); renderShadows();
      document.title = 'Învață umbrele — Desenează simplu';
      focusEl = $('h2', views.shadows);
    } else if (hash === '#/profil') {
      showView('profile'); renderProfile();
      document.title = 'Profilul meu — Desenează simplu';
      focusEl = $('h2', views.profile);
    } else {
      showView('home'); renderHome();
      document.title = '🎨 Desenează simplu';
      focusEl = $('#homeTitle');
    }
    window.scrollTo(0, 0);
    if (!firstRoute && focusEl) focusEl.focus({ preventScroll: true });
    firstRoute = false;
  }

  $('#giftBtn').addEventListener('click', giveGiftDialog);
  window.addEventListener('hashchange', route);
  window.addEventListener('pagehide', cleanupVideo);
  updateHeader();
  route();

  // PWA: funcționare offline (doar pe http/https; pe file:// nu se poate)
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => { /* ignorăm */ }); });
  }
})();
