/* Michi — Japanese learning path. Main application. */
(function () {
  'use strict';
  const JP = window.JP, KN = window.Kana, ST = window.Strokes;

  /* ================= Utilities ================= */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const KRX = /([㐀-鿿々〆ヶ]+)\[([^\]]+)\]/g;
  const ruby = s => esc(s).replace(/\|/g, '').replace(KRX, '<ruby>$1<rt>$2</rt></ruby>');
  const plain = s => String(s).replace(/\|/g, '').replace(KRX, '$1');
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const SPK = '<svg class="ico-spk" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 9.2v5.6h3.8l4.9 4.1V5.1L7.3 9.2z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="M15.6 8.6a4.6 4.6 0 0 1 0 6.8M18.3 5.9a8.4 8.4 0 0 1 0 12.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const sample = (a, n) => shuffle(a).slice(0, Math.max(0, n));
  const uniq = a => [...new Set(a)];
  const dayKey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const pctOf = (a, b) => b ? Math.round(a / b * 100) : 0;

  function relTime(ms) {
    const m = Math.round(ms / 60000);
    if (m < 1) return 'now';
    if (m < 60) return `in ${m} min`;
    const h = Math.round(m / 60);
    if (h < 48) return `in ${h} h`;
    return `in ${Math.round(h / 24)} days`;
  }
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2600);
  }

  /* ================= Data preparation ================= */
  const KANJI = {}, KANJI_BY_LESSON = {};
  (function parseKanji() {
    let lesson = 0;
    JP.kanjiData.trim().split('\n').forEach(line => {
      line = line.trim();
      if (!line) return;
      if (line[0] === '#') { lesson = +line.slice(1); KANJI_BY_LESSON[lesson] = []; return; }
      const [c, m, on, kun, ex] = line.split('|');
      const k = {
        id: 'j:' + c, type: 'kanji', c, m, lesson,
        on: on === '—' ? '' : on, kun: kun === '—' ? '' : kun,
        ex: (ex || '').split(';').filter(Boolean).map(s => { const p = s.split(':'); return { w: p[0], r: p[1], m: p.slice(2).join(':') }; })
      };
      KANJI[c] = k; KANJI_BY_LESSON[lesson].push(k);
    });
  })();

  const LESSONS = JP.lessons.slice().sort((a, b) => a.n - b.n).map(L => {
    const vocab = L.vocab.trim().split('\n').map(l => l.trim()).filter(Boolean).map(l => {
      const [k, r, m] = l.split('|');
      return { id: 'v:' + (k || '') + '|' + r, type: 'vocab', k: k || '', r, m, lesson: L.n };
    });
    return Object.assign({}, L, { vocab, kanji: KANJI_BY_LESSON[L.n] || [] });
  });
  const lessonByN = n => LESSONS.find(L => L.n === +n);

  const ITEMS = {};
  ['hira', 'kata'].forEach(sc => JP.kana[sc].forEach(g => g.chars.forEach(c => {
    const id = (sc === 'hira' ? 'h:' : 'k:') + c[0];
    ITEMS[id] = { id, type: 'kana', script: sc, c: c[0], romaji: c[1], accept: c.slice(1), group: g.id };
  })));
  LESSONS.forEach(L => {
    L.vocab.forEach(v => { if (!ITEMS[v.id]) ITEMS[v.id] = v; });
    L.kanji.forEach(k => { ITEMS[k.id] = k; });
  });
  const speakOf = v => v.r.split('/')[0].replace(/[〜~]/g, '');
  const vocabHtml = v => v.k
    ? `<ruby class="jp">${esc(v.k)}<rt>${esc(v.r)}</rt></ruby>`
    : `<span class="jp">${esc(v.r)}</span>`;

  /* ================= Storage ================= */
  const DEFAULT_SETTINGS = { furigana: true, romajiChart: true, rate: 0.9, voice: '', hideEnglish: false, writing: true };
  const Store = {
    key: 'michi-progress-v1', d: null,
    load() {
      let d = null;
      try { d = JSON.parse(localStorage.getItem(this.key)); } catch (e) { d = null; }
      this.d = Object.assign({ srs: {}, done: {}, days: {}, created: Date.now() }, d || {});
      this.d.settings = Object.assign({}, DEFAULT_SETTINGS, this.d.settings || {});
    },
    save() { try { localStorage.setItem(this.key, JSON.stringify(this.d)); } catch (e) { toast('Could not save progress (storage full?)'); } },
    isDone(id) { return !!this.d.done[id]; },
    markDone(id) { if (!this.d.done[id]) { this.d.done[id] = Date.now(); this.activity(); } },
    activity(n = 1) { const k = dayKey(new Date()); this.d.days[k] = (this.d.days[k] || 0) + n; this.save(); },
    streak() {
      const d = new Date(); let n = 0;
      if (!this.d.days[dayKey(d)]) d.setDate(d.getDate() - 1);
      while (this.d.days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
      return n;
    }
  };
  Store.load();
  const S = () => Store.d.settings;

  /* ================= Spaced repetition ================= */
  const H = 3600e3;
  const SRS = {
    // stage -> hours until next review. Stage 9 = mastered (still reviewed every ~4 months)
    iv: [0, 4, 8, 24, 48, 96, 168, 336, 720, 2880],
    stageName(s) { return s >= 9 ? 'Mastered' : s >= 7 ? 'Strong' : s >= 5 ? 'Familiar' : 'Learning'; },
    stageClass(s) { return s >= 9 ? 'st4' : s >= 7 ? 'st3' : s >= 5 ? 'st2' : 'st1'; },
    get(id) { return Store.d.srs[id]; },
    addMany(ids) {
      let c = 0; const now = Date.now();
      ids.forEach(id => { if (ITEMS[id] && !Store.d.srs[id]) { Store.d.srs[id] = { s: 1, due: now + 4 * H, added: now, ok: 0, bad: 0 }; c++; } });
      Store.save(); updateBadge(); return c;
    },
    answer(id, ok) {
      const it = Store.d.srs[id]; if (!it) return;
      if (ok) { it.s = Math.min(9, it.s + 1); it.ok++; }
      else { it.s = Math.max(1, it.s - (it.s >= 5 ? 2 : 1)); it.bad++; }
      it.due = Date.now() + this.iv[it.s] * H;
      Store.activity();
    },
    dueIds() { const now = Date.now(); return Object.keys(Store.d.srs).filter(id => ITEMS[id] && Store.d.srs[id].due <= now); },
    nextDue() { const ds = Object.values(Store.d.srs).map(x => x.due).filter(Boolean); return ds.length ? Math.min(...ds) : null; },
    learnedIds() { return Object.keys(Store.d.srs).filter(id => ITEMS[id]); }
  };

  /* ================= Speech ================= */
  const Speech = {
    ok: 'speechSynthesis' in window, voices: [],
    init() {
      if (!this.ok) return;
      const load = () => {
        this.voices = speechSynthesis.getVoices().filter(v => /^ja/i.test(v.lang));
        if (location.hash === '#/settings') renderVoiceSelect();
      };
      load(); speechSynthesis.onvoiceschanged = load;
    },
    voice() { return this.voices.find(v => v.name === S().voice) || this.voices[0] || null; },
    say(text, onend) {
      if (!this.ok) { toast('Speech is not supported in this browser.'); return; }
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ja-JP'; u.rate = S().rate;
      const v = this.voice(); if (v) u.voice = v;
      if (onend) { u.onend = onend; u.onerror = onend; }
      speechSynthesis.speak(u);
    },
    sequence(texts, onItem) {
      let i = 0; const token = (this._seq = {});
      const next = () => {
        if (this._seq !== token || i >= texts.length) { onItem && onItem(-1); return; }
        onItem && onItem(i);
        const t = texts[i++];
        this.say(t, () => setTimeout(next, 350));
      };
      next();
    },
    stop() { this._seq = null; if (this.ok) speechSynthesis.cancel(); }
  };

  /* ================= Path model ================= */
  function kanaSteps(sc) {
    const groups = JP.kana[sc];
    return groups.map(g => ({ id: sc + ':' + g.id, title: g.name, jp: g.chars.slice(0, 5).map(c => c[0]).join(' '), href: `#/kana/${sc}/${g.id}` }))
      .concat([
        { id: sc + ':reading', title: 'Reading practice', jp: sc === 'hira' ? 'がっこう' : 'コーヒー', href: `#/kana/${sc}/reading`, meta: 'Small っ, long vowels & real words' },
        { id: sc + ':test', title: 'Final test', jp: sc === 'hira' ? 'ひらがな' : 'カタカナ', href: `#/kana/${sc}/test`, meta: 'Mixed test of every character' }
      ]);
  }
  const LESSON_SECTIONS = ['overview', 'vocab', 'grammar', 'kanji', 'dialogue', 'practice'];
  const SECTION_LABEL = { overview: 'Overview', vocab: 'Vocabulary', grammar: 'Grammar', kanji: 'Kanji', dialogue: 'Dialogue', practice: 'Practice' };
  const sectionsOf = L => LESSON_SECTIONS.filter(s => s !== 'kanji' || L.kanji.length);
  const nextSectionOf = L => sectionsOf(L).find(s => !Store.isDone(`L${L.n}:${s}`)) || 'overview';

  const PATH = [
    { id: 'start', title: 'Start here', sub: 'How Japanese works — read this first', icon: '🧭',
      steps: JP.intro.map(p => ({ id: 'intro:' + p.id, title: p.title, href: '#/intro/' + p.id, meta: p.time + ' read' })) },
    { id: 'hira', title: 'Hiragana', sub: 'The basic phonetic alphabet', icon: 'あ', steps: kanaSteps('hira') },
    { id: 'kata', title: 'Katakana', sub: 'Same sounds — for foreign words', icon: 'ア', steps: kanaSteps('kata') },
    { id: 'b1', title: 'Beginner I', sub: 'JLPT N5 · Lessons 1–12', icon: '🌱', steps: lessonSteps(1, 12) },
    { id: 'b2', title: 'Beginner II', sub: 'JLPT N4 · Lessons 13–23', icon: '🌿', steps: lessonSteps(13, 23) }
  ].concat(JP.futureStages.map(s => Object.assign({}, s, { coming: true, steps: [] })));
  function lessonSteps(from, to) {
    return LESSONS.filter(L => L.n >= from && L.n <= to)
      .map(L => ({ id: `L${L.n}:practice`, title: `Lesson ${L.n} · ${L.title}`, jp: L.jp, href: '#/lesson/' + L.n, meta: L.theme, lesson: L.n }));
  }
  const stageOfLesson = n => n >= 13 ? 'Beginner II' : 'Beginner I';
  const ALL_STEPS = PATH.flatMap(st => st.steps.map(s => Object.assign({ stage: st }, s)));
  function nextStep() {
    const s = ALL_STEPS.find(x => !Store.isDone(x.id));
    if (!s) return null;
    if (s.lesson) { const L = lessonByN(s.lesson); return Object.assign({}, s, { href: `#/lesson/${L.n}/${nextSectionOf(L)}` }); }
    return s;
  }
  function stepAfter(id) {
    const i = ALL_STEPS.findIndex(x => x.id === id);
    return ALL_STEPS.slice(i + 1).find(x => !Store.isDone(x.id)) || null;
  }

  /* ================= Shell / routing ================= */
  const view = () => $('#view');
  let keyHandler = null, modalKey = null;
  document.addEventListener('keydown', e => {
    if (!$('#modal').hidden) {
      if (e.key === 'Escape') { closeModal(); return; }
      if (modalKey) modalKey(e);
      return;
    }
    if (keyHandler) keyHandler(e);
  });
  document.addEventListener('click', e => {
    const say = e.target.closest('[data-say]');
    if (say) {
      e.preventDefault();
      $$('.speaking').forEach(b => b.classList.remove('speaking'));
      say.classList.add('speaking');
      const off = () => say.classList.remove('speaking');
      setTimeout(off, 8000);
      Speech.say(say.dataset.say, off);
      return;
    }
    const ch = e.target.closest('[data-char]');
    if (ch) { e.preventDefault(); openChar(ch.dataset.char); return; }
    const reveal = e.target.closest('.hide-en .en, .hide-meaning .meaning');
    if (reveal) reveal.classList.toggle('revealed');
  });

  function updateBadge() {
    const n = SRS.dueIds().length;
    $$('.due-badge').forEach(b => { b.textContent = n > 99 ? '99+' : n; b.hidden = n === 0; });
  }
  function applySettings() { document.body.classList.toggle('no-furigana', !S().furigana); }

  const routes = [
    [/^#?\/?$/, viewToday], [/^#\/path$/, viewPath], [/^#\/intro\/(\w+)$/, viewIntro],
    [/^#\/kana\/(hira|kata)\/(\w+)$/, viewKana], [/^#\/lesson\/(\d+)(?:\/(\w+))?$/, viewLesson],
    [/^#\/review$/, viewReview], [/^#\/practice$/, viewPractice], [/^#\/write(?:\/(hira|kata|kanji)(?:\/(\w+))?)?$/, viewWrite],
    [/^#\/library(?:\/(\w+))?$/, viewLibrary], [/^#\/settings$/, viewSettings]
  ];
  function route() {
    keyHandler = null; Speech.stop(); closeModal();
    const h = location.hash || '#/';
    let found = false;
    for (const [re, fn] of routes) {
      const m = h.match(re);
      if (m) { found = true; fn(...m.slice(1)); break; }
    }
    if (!found) viewToday();
    const navKey = (h.match(/^#\/(\w+)/) || [, 'today'])[1];
    const map = { intro: 'path', kana: 'path', lesson: 'path', practice: 'review' };
    $$('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === (map[navKey] || navKey)));
    updateBadge();
    window.scrollTo(0, 0);
  }
  const go = href => { if (location.hash === href) route(); else location.hash = href; };

  /* ================= Quiz engine ================= */
  /* Question types:
     mc   {prompt, choices[html], answer}
     type {prompt, check(str)->bool, kana?:bool (live kana preview)}
     order{prompt, tokens[]}
     flip {prompt, back}  (self-graded)
     common: label, answerHtml, say (button on prompt), sayAfter (spoken after answering) */
  function runQuiz(el, questions, opts) {
    opts = opts || {};
    const queue = questions.slice(), wrong = [];
    let total = questions.length;
    let answered = 0, score = 0, pending = null, cur = null, revealed = false;

    function next() {
      pending = null; revealed = false;
      if (!queue.length) { keyHandler = null; opts.onDone && opts.onDone({ score, total, wrong }); return; }
      cur = queue.shift();
      render(cur);
    }
    function commit() {
      if (!pending) return;
      const { q, ok } = pending; pending = null;
      if (!q._seen) { q._seen = true; answered++; if (ok) score++; else wrong.push(q); opts.onAnswer && opts.onAnswer(q, ok); }
      if (!ok && opts.requeue) queue.splice(Math.min(queue.length, 2 + (Math.random() * 3 | 0)), 0, q);
      next();
    }
    function feedback(q, ok) {
      pending = { q, ok };
      const fb = $('.q-feedback', el);
      fb.className = 'q-feedback show ' + (ok ? 'ok' : 'bad');
      fb.innerHTML = `<div class="fb-msg">${ok ? '✓ Correct!' : '✗ Not quite'}</div>
        ${q.answerHtml ? `<div class="fb-answer">${q.answerHtml}</div>` : ''}
        <div class="fb-actions">${!ok && q.type === 'type' ? '<button class="btn small ghost fb-override">I was right (typo)</button>' : ''}
        <button class="btn primary fb-cont">Continue <kbd>Enter</kbd></button></div>`;
      $('.fb-cont', fb).onclick = commit;
      const ov = $('.fb-override', fb);
      if (ov) ov.onclick = () => { pending.ok = true; commit(); };
      if (q.sayAfter) Speech.say(q.sayAfter);
      if (q.type !== 'type' && document.activeElement && document.activeElement.blur) document.activeElement.blur();
      fb.scrollIntoView({ block: 'nearest' });
    }
    function render(q) {
      let inner = '';
      if (q.type === 'mc') inner = `<div class="choices">${q.choices.map((c, i) => `<button class="choice" data-i="${i}"><kbd>${i + 1}</kbd><span>${c}</span></button>`).join('')}</div>`;
      else if (q.type === 'type') inner = `<form class="type-form" autocomplete="off"><input class="type-in" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${esc(q.placeholder || 'Type your answer…')}"><button class="btn primary" type="submit">Check</button></form>${q.kana ? '<div class="kana-preview jp" aria-live="polite"></div>' : ''}`;
      else if (q.type === 'order') inner = `<div class="order-answer" data-empty="Tap the pieces in the right order"></div><div class="order-bank"></div><div class="order-actions"><button class="btn primary order-check">Check</button></div>`;
      else if (q.type === 'draw') inner = `<div class="draw-q"></div>`;
      else if (q.type === 'flip') inner = `<button class="btn primary flip-reveal">Show answer <kbd>Space</kbd></button><div class="flip-back" hidden>${q.back}</div>
        <div class="flip-grade" hidden><button class="btn bad" data-g="0">✗ Didn't know <kbd>1</kbd></button><button class="btn good" data-g="1">✓ Knew it <kbd>2</kbd></button></div>`;
      const pct = pctOf(answered, total);
      el.innerHTML = `<div class="quiz">
        <div class="quiz-top"><div class="bar"><span style="width:${pct}%"></span></div><span class="muted small">${answered} / ${total}</span>
          ${opts.quitHref ? `<a class="btn small ghost" href="${opts.quitHref}">Quit</a>` : ''}</div>
        <div class="quiz-card">
          ${q.label ? `<p class="q-label">${q.label}</p>` : ''}
          <div class="q-prompt">${q.prompt}${q.say ? ` <button class="say" data-say="${esc(q.say)}" title="Listen" aria-label="Listen">${SPK}</button>` : ''}</div>
          <div class="q-body">${inner}</div>
          <div class="q-feedback"></div>
        </div></div>`;

      if (q.type === 'mc') {
        $$('.choice', el).forEach(b => b.onclick = () => {
          if (pending) return;
          const i = +b.dataset.i, ok = i === q.answer;
          $$('.choice', el).forEach(x => { x.disabled = true; if (+x.dataset.i === q.answer) x.classList.add('right'); });
          if (!ok) b.classList.add('wrong');
          feedback(q, ok);
        });
      } else if (q.type === 'type') {
        const inp = $('.type-in', el), prev = $('.kana-preview', el);
        let done = false, frozen = '';
        inp.addEventListener('input', () => {
          if (done) { inp.value = frozen; return; } // answer is locked, but keep the phone keyboard open
          if (prev) prev.textContent = inp.value && /[a-z]/i.test(inp.value) ? '→ ' + KN.toKana(inp.value) : '';
        });
        $('.type-form', el).onsubmit = e => {
          e.preventDefault();
          if (done || pending) return;
          if (!inp.value.trim()) { inp.classList.add('shake'); setTimeout(() => inp.classList.remove('shake'), 400); return; }
          done = true; frozen = inp.value;
          const ok = q.check(inp.value);
          inp.classList.add(ok ? 'right' : 'wrong');
          feedback(q, ok);
        };
        // Focus right away (still inside the tap / Enter that got us here) so the phone keyboard stays open.
        try { inp.focus({ preventScroll: true }); } catch (e) { inp.focus(); }
      } else if (q.type === 'order') {
        const toks = q.tokens.map((t, i) => ({ t, i }));
        let bank = shuffle(toks);
        if (toks.length > 1) for (let tries = 0; tries < 5 && bank.every((x, k) => x.i === k); tries++) bank = shuffle(toks);
        const picked = [];
        const ans = $('.order-answer', el), bk = $('.order-bank', el);
        const draw = () => {
          ans.innerHTML = picked.map((x, k) => `<button class="token jp" data-k="${k}">${ruby(x.t)}</button>`).join('');
          bk.innerHTML = bank.map((x, k) => `<button class="token jp" data-b="${k}" ${picked.includes(x) ? 'disabled' : ''}>${ruby(x.t)}</button>`).join('');
          $$('[data-k]', ans).forEach(b => b.onclick = () => { if (pending) return; picked.splice(+b.dataset.k, 1); draw(); });
          $$('[data-b]', bk).forEach(b => b.onclick = () => { if (pending) return; picked.push(bank[+b.dataset.b]); draw(); });
        };
        draw();
        $('.order-check', el).onclick = () => {
          if (pending) return;
          if (picked.length < toks.length) { toast('Use all the pieces first.'); return; }
          const ok = picked.map(x => x.t).join('') === q.tokens.join('');
          ans.classList.add(ok ? 'right' : 'wrong');
          $('.order-check', el).disabled = true;
          feedback(q, ok);
        };
      } else if (q.type === 'draw') {
        const box = $('.draw-q', el);
        Strokes.quiz(box, q.char, {
          trace: q.trace,
          onDone: r => {
            if (pending) return;
            const allowed = r.strokes <= 3 ? 1 : r.strokes <= 8 ? 2 : 3;
            const ok = !r.gaveUp && r.mistakes <= allowed;
            q.answerHtml = q.baseAnswer + `<div class="muted small">${r.gaveUp ? 'Watch it once more, then try writing it on paper.' : r.mistakes ? `${r.mistakes} mistake${r.mistakes > 1 ? 's' : ''} (${allowed} allowed for ${r.strokes} strokes)` : `All ${r.strokes} strokes right!`}</div>`;
            feedback(q, ok);
          },
          onUnavailable: () => {
            box.innerHTML = `<p class="muted">Writing questions need an internet connection the first time each character is used.</p><button class="btn ghost" id="draw-skip">Skip this question</button>`;
            $('#draw-skip', el).onclick = () => { total--; next(); };
          }
        });
      } else if (q.type === 'flip') {
        const reveal = () => {
          if (revealed) return; revealed = true;
          $('.flip-reveal', el).hidden = true; $('.flip-back', el).hidden = false; $('.flip-grade', el).hidden = false;
          if (q.sayOnReveal) Speech.say(q.sayOnReveal);
        };
        $('.flip-reveal', el).onclick = reveal;
        $$('[data-g]', el).forEach(b => b.onclick = () => { pending = { q, ok: b.dataset.g === '1' }; commit(); });
        q._reveal = reveal;
      }
    }
    keyHandler = e => {
      if (!cur) return;
      if (pending && e.key === 'Enter') { e.preventDefault(); commit(); return; }
      if (pending) return;
      if (cur.type === 'mc' && /^[1-9]$/.test(e.key)) { const b = $$('.choice', el)[+e.key - 1]; if (b) b.click(); }
      else if (cur.type === 'flip') {
        if (!revealed && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); cur._reveal(); }
        else if (revealed && (e.key === '1' || e.key === '2')) { pending = { q: cur, ok: e.key === '2' }; commit(); }
      } else if (cur.type === 'order' && e.key === 'Enter') { e.preventDefault(); $('.order-check', el).click(); }
    };
    next();
  }

  function resultHtml(r, passPct, extra) {
    const pct = pctOf(r.score, r.total), pass = pct >= passPct;
    return `<div class="result ${pass ? 'pass' : 'fail'}">
      <div class="result-ring" style="--p:${pct}"><span>${pct}%</span></div>
      <h2>${pass ? 'よくできました！ Well done!' : 'Almost there — try again!'}</h2>
      <p class="muted">${r.score} of ${r.total} correct · ${passPct}% needed to pass</p>
      ${r.wrong.length ? `<details class="wrong-list"><summary>Review your mistakes (${r.wrong.length})</summary><ul>${r.wrong.map(q => `<li>${q.answerHtml || q.prompt}</li>`).join('')}</ul></details>` : ''}
      ${extra || ''}
    </div>`;
  }

  /* ================= Views: Today ================= */
  function progressCounts() {
    const learned = SRS.learnedIds();
    const count = pre => learned.filter(id => id.startsWith(pre)).length;
    const total = pre => Object.keys(ITEMS).filter(id => id.startsWith(pre)).length;
    return [
      { label: 'Hiragana', jp: 'あ', n: count('h:'), t: total('h:') },
      { label: 'Katakana', jp: 'ア', n: count('k:'), t: total('k:') },
      { label: 'Vocabulary', jp: '語', n: count('v:'), t: total('v:') },
      { label: 'Kanji', jp: '字', n: count('j:'), t: total('j:') }
    ];
  }
  function viewToday() {
    const due = SRS.dueIds().length, nd = SRS.nextDue(), next = nextStep(), streak = Store.streak();
    const hr = new Date().getHours();
    const greet = hr < 11 ? 'おはようございます' : hr < 18 ? 'こんにちは' : 'こんばんは';
    const doneSteps = ALL_STEPS.filter(s => Store.isDone(s.id)).length;
    const fresh = !Object.keys(Store.d.done).length;
    const week = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return { d, n: Store.d.days[dayKey(d)] || 0 }; });
    const wmax = Math.max(10, ...week.map(w => w.n));
    view().innerHTML = `
      <section class="hero">
        <div><p class="greet jp">${greet}</p><h1>${fresh ? 'Welcome! Let\'s start your Japanese journey.' : 'Ready for today\'s Japanese?'}</h1></div>
        <div class="streak ${streak ? 'on' : ''}"><span class="flame">🔥</span><b>${streak}</b><span>day streak</span></div>
      </section>
      <div class="grid2">
        <div class="card cta">
          <p class="eyebrow">Reviews</p>
          ${due ? `<div class="big-num">${due}</div><p>item${due > 1 ? 's are' : ' is'} ready for review. Do these first — they keep what you learned from slipping away.</p>
            <a class="btn primary" href="#/review">Start reviews →</a>`
            : `<div class="big-num zero">0</div><p>${nd ? `Nothing due right now. Next review ${relTime(nd - Date.now())}.` : 'No reviews yet. Finish your first step on the path and its items will show up here.'}</p>
            ${SRS.learnedIds().length ? '<a class="btn ghost" href="#/practice">Extra practice</a>' : ''}`}
        </div>
        <div class="card cta accent">
          <p class="eyebrow">${next ? esc(next.stage.title) : 'Path'}</p>
          ${next ? `<h2 class="next-title">${esc(next.title)}</h2>${next.jp ? `<p class="jp next-jp">${esc(next.jp)}</p>` : ''}${next.meta ? `<p class="muted">${esc(next.meta)}</p>` : ''}
            <a class="btn primary" href="${next.href}">${fresh ? 'Start here →' : 'Continue →'}</a>`
            : '<h2>You finished every available step! 🎉</h2><p>Keep up with your reviews — new stages are on the way.</p>'}
        </div>
      </div>
      <div class="grid2">
        <div class="card">
          <h3>Your progress</h3>
          ${progressCounts().map(p => `<div class="prog-row"><span class="prog-ico jp">${p.jp}</span><div class="prog-main"><div class="prog-label"><span>${p.label}</span><span class="muted">${p.n} / ${p.t}</span></div><div class="bar"><span style="width:${pctOf(p.n, p.t)}%"></span></div></div></div>`).join('')}
          <p class="muted small">${doneSteps} of ${ALL_STEPS.length} path steps completed · <a href="#/path">See the full path</a></p>
        </div>
        <div class="card">
          <h3>This week</h3>
          <div class="week">${week.map(w => `<div class="wk ${dayKey(w.d) === dayKey(new Date()) ? 'today' : ''}"><div class="wk-bar"><span style="height:${Math.round(w.n / wmax * 100)}%"></span></div><small>${w.d.toLocaleDateString('en', { weekday: 'short' })[0]}</small></div>`).join('')}</div>
          <div class="routine-mini">
            <p><b>Daily routine</b> (15–30 min)</p>
            <ol><li>Clear your reviews</li><li>Do one new step on the path</li><li><a href="#/write">Write</a> and say things out loud</li></ol>
          </div>
        </div>
      </div>`;
  }

  /* ================= Views: Path ================= */
  function viewPath() {
    const next = nextStep();
    view().innerHTML = `<header class="page-head"><h1>Your path</h1><p class="muted">From your very first character to reading real Japanese. Follow it in order — but feel free to jump around.</p></header>
      <div class="timeline">${PATH.map(st => {
        if (st.coming) return `<section class="stage coming"><div class="stage-head"><div class="stage-icon">${st.icon}</div><div><h2>${esc(st.title)}</h2><p class="muted">${esc(st.sub)}</p></div><span class="pill">Coming soon</span></div>
          <ul class="topics">${st.topics.map(t => `<li>${esc(t)}</li>`).join('')}</ul></section>`;
        const done = st.steps.filter(s => Store.isDone(s.id)).length;
        return `<section class="stage ${done === st.steps.length ? 'complete' : ''}">
          <div class="stage-head"><div class="stage-icon jp">${st.icon}</div><div><h2>${esc(st.title)}</h2><p class="muted">${esc(st.sub)}</p></div>
            <div class="stage-prog"><div class="ring" style="--p:${pctOf(done, st.steps.length)}"><span>${done}/${st.steps.length}</span></div></div></div>
          <ol class="steps">${st.steps.map(s => {
            const isDone = Store.isDone(s.id), isNext = next && next.id === s.id;
            const href = s.lesson ? `#/lesson/${s.lesson}/${nextSectionOf(lessonByN(s.lesson))}` : s.href;
            let partial = '';
            if (s.lesson && !isDone) { const L = lessonByN(s.lesson); const sd = sectionsOf(L).filter(x => Store.isDone(`L${L.n}:${x}`)).length; if (sd) partial = `<span class="partial">${sd}/${sectionsOf(L).length}</span>`; }
            return `<li class="step ${isDone ? 'done' : ''} ${isNext ? 'next' : ''}"><a href="${href}"><span class="dot">${isDone ? '✓' : ''}</span>
              <span class="step-main"><span class="step-title">${esc(s.title)} ${s.jp ? `<span class="jp step-jp">${esc(s.jp)}</span>` : ''}</span>${s.meta ? `<span class="meta">${esc(s.meta)}</span>` : ''}</span>
              ${partial}${isNext ? '<span class="pill accent">Next</span>' : ''}</a></li>`;
          }).join('')}</ol></section>`;
      }).join('')}</div>
      <section class="card resources"><h3>Free resources for the road ahead</h3><ul>${JP.resources.map(r => `<li><a href="${r[1]}" target="_blank" rel="noopener">${esc(r[0])}</a> — <span class="muted">${esc(r[2])}</span></li>`).join('')}</ul></section>`;
  }

  /* ================= Views: Intro ================= */
  function viewIntro(id) {
    const p = JP.intro.find(x => x.id === id); if (!p) return go('#/path');
    const sid = 'intro:' + id;
    view().innerHTML = `<nav class="crumbs"><a href="#/path">Path</a> › Start here</nav>
      <article class="card article"><p class="eyebrow">Start here · ${esc(p.time)} read</p><h1>${esc(p.title)}</h1>${p.html.replace(/🔊/g, SPK)}</article>
      <div class="footer-actions"><button class="btn primary" id="intro-done">${Store.isDone(sid) ? 'Continue →' : 'Got it — continue →'}</button></div>`;
    $('#intro-done').onclick = () => { Store.markDone(sid); const n = stepAfter(sid) || nextStep(); go(n ? (n.lesson ? `#/lesson/${n.lesson}/${nextSectionOf(lessonByN(n.lesson))}` : n.href) : '#/path'); };
  }

  /* ================= Views: Kana ================= */
  const scriptName = sc => sc === 'hira' ? 'Hiragana' : 'Katakana';
  function acceptKana(c, v) { const n = String(v).trim().toLowerCase().replace(/[^a-z]/g, ''); return c.slice(1).includes(n); }
  function kanaTypeQ(c) {
    return { type: 'type', label: 'Type the romaji', prompt: `<div class="big-char jp">${c[0]}</div>`, placeholder: 'romaji…',
      check: v => acceptKana(c, v), answerHtml: `<span class="jp big">${c[0]}</span> = <b>${c[1]}</b>`, sayAfter: c[0] };
  }
  function kanaDrawQ(c, sc) {
    return { type: 'draw', char: c[0], label: `Write it in ${scriptName(sc).toLowerCase()} — stroke order counts`, prompt: `<div class="q-romaji">${c[1]}</div>`,
      baseAnswer: `<b>${c[1]}</b> = <span class="jp big">${c[0]}</span>`, sayAfter: c[0] };
  }
  function kanjiDrawQ(k) {
    const e = k.ex.find(x => x.w.includes(k.c)) || k.ex[0];
    return { type: 'draw', char: k.c, label: 'Write the kanji — stroke order counts', prompt: `<div class="q-meaning">${esc(k.m)}</div>${e ? `<div class="muted">as in <span class="jp">${esc(e.w.replace(k.c, '＿'))}</span> (${esc(e.r)} · ${esc(e.m)})</div>` : ''}`,
      baseAnswer: `<span class="jp big">${k.c}</span> — ${esc(k.m)}` };
  }
  const drawable = chars => chars.filter(c => [...c[0]].length === 1);
  function kanaChoiceQ(c, pool) {
    const others = sample(pool.filter(x => x[0] !== c[0] && x[1] !== c[1]), 3);
    const ch = shuffle([c].concat(others));
    return { type: 'mc', label: 'Which character is this sound?', prompt: `<div class="q-romaji">${c[1]}</div>`, say: c[0],
      choices: ch.map(x => `<span class="jp kana-choice">${x[0]}</span>`), answer: ch.indexOf(c), answerHtml: `<b>${c[1]}</b> = <span class="jp big">${c[0]}</span>` };
  }
  function viewKana(sc, gid) {
    if (gid === 'reading') return viewKanaReading(sc);
    if (gid === 'test') return viewKanaTest(sc);
    const groups = JP.kana[sc], g = groups.find(x => x.id === gid);
    if (!g) return go('#/path');
    const sid = sc + ':' + gid, gi = groups.indexOf(g);
    const prefix = sc === 'hira' ? 'h:' : 'k:';
    view().innerHTML = `<nav class="crumbs"><a href="#/path">Path</a> › ${scriptName(sc)} › ${esc(g.name)}</nav>
      <header class="page-head row"><div><p class="eyebrow">${scriptName(sc)} · ${gi + 1} of ${groups.length}</p><h1>${esc(g.name)} ${Store.isDone(sid) ? '<span class="pill ok">✓ Done</span>' : ''}</h1></div>
        <div class="head-actions"><a class="btn ghost" href="#/write/${sc}/${gid}">✍️ Writing drill</a><button class="btn ghost" id="listen-all">${SPK} Listen to all</button></div></header>
      <div class="card note">${g.note}</div>
      <p class="muted small">Tap a character to see its stroke order and practice writing it. Say each one out loud!</p>
      <div class="kana-grid ${g.chars.length > 15 ? 'dense' : ''}">${g.chars.map(c => {
        const st = SRS.get(prefix + c[0]);
        return `<button class="kana-card ${st ? SRS.stageClass(st.s) : ''}" data-char="${c[0]}"><span class="jp kc-char">${c[0]}</span><span class="kc-rom">${c[1]}</span></button>`;
      }).join('')}</div>
      <div class="card cta-row"><div><h3>Ready?</h3><p class="muted">A short quiz on this row${gi > 0 ? ', plus a few characters from earlier rows' : ''}. Score 80% to complete it — its characters then go into your reviews.</p></div>
        <button class="btn primary" id="start-quiz">Start quiz →</button></div>`;
    $('#listen-all').onclick = () => {
      const cards = $$('.kana-card');
      Speech.sequence(g.chars.map(c => c[0]), i => { cards.forEach((c, k) => c.classList.toggle('playing', k === i)); });
    };
    $('#start-quiz').onclick = () => {
      const prev = groups.slice(0, gi).flatMap(x => x.chars);
      const chars = g.chars;
      const qs = sample(chars, Math.min(chars.length, 20)).map(kanaTypeQ)
        .concat(sample(chars, Math.min(chars.length, 8)).map(c => kanaChoiceQ(c, chars.length >= 5 ? chars : chars.concat(prev))))
        .concat(sample(prev, Math.min(prev.length, 4)).map(kanaTypeQ))
        .concat(sample(drawable(chars), 3).map(c => kanaDrawQ(c, sc)));
      runQuiz(view(), shuffle(qs), {
        quitHref: location.hash,
        onDone: r => {
          const pass = pctOf(r.score, r.total) >= 80;
          let added = 0;
          if (pass) { Store.markDone(sid); added = SRS.addMany(chars.map(c => prefix + c[0])); }
          const nx = stepAfter(sid);
          view().innerHTML = resultHtml(r, 80, `${pass && added ? `<p>${added} characters added to your reviews.</p>` : ''}
            <div class="footer-actions"><a class="btn ghost" href="#/kana/${sc}/${gid}" id="again">${pass ? 'Back to the row' : 'Study & try again'}</a>
            ${pass && nx ? `<a class="btn primary" href="${nx.lesson ? '#/lesson/' + nx.lesson : nx.href}">Next: ${esc(nx.title)} →</a>` : ''}</div>`);
          $('#again').onclick = e => { e.preventDefault(); route(); };
        }
      });
    };
  }
  function viewKanaReading(sc) {
    const sid = sc + ':reading', words = JP.kanaWords[sc];
    view().innerHTML = `<nav class="crumbs"><a href="#/path">Path</a> › ${scriptName(sc)} › Reading practice</nav>
      <header class="page-head"><p class="eyebrow">${scriptName(sc)}</p><h1>Reading practice ${Store.isDone(sid) ? '<span class="pill ok">✓ Done</span>' : ''}</h1></header>
      <div class="card note">${JP.kanaRules[sc]}</div>
      <h3>Read these words out loud</h3><p class="muted small">Try reading each word before you tap the speaker or reveal the romaji.</p>
      <div class="word-grid hide-meaning">${words.map(w => `<div class="word-card"><button class="say" data-say="${w[0]}" aria-label="Listen">${SPK}</button><span class="jp wc-word">${w[0]}</span><span class="meaning wc-rom">${KN.toRomaji(w[0])} · ${esc(w[1])}</span></div>`).join('')}</div>
      <div class="card cta-row"><div><h3>Reading quiz</h3><p class="muted">Type how each word is read — in romaji. Score 80% to pass.</p></div><button class="btn primary" id="start-quiz">Start quiz →</button></div>`;
    $('#start-quiz').onclick = () => {
      const qs = sample(words, 12).map(w => ({ type: 'type', label: 'How do you read this word? (romaji)', prompt: `<div class="big-word jp">${w[0]}</div>`, placeholder: 'romaji…',
        check: v => KN.matches(v, w[0]), answerHtml: `<span class="jp big">${w[0]}</span> = <b>${KN.toRomaji(w[0])}</b> · ${esc(w[1])}`, sayAfter: w[0] }));
      runQuiz(view(), qs, { quitHref: location.hash, onDone: r => finishSimple(r, sid, `#/kana/${sc}/reading`) });
    };
  }
  function viewKanaTest(sc) {
    const sid = sc + ':test', all = JP.kana[sc].flatMap(g => g.chars);
    view().innerHTML = `<nav class="crumbs"><a href="#/path">Path</a> › ${scriptName(sc)} › Final test</nav>
      <header class="page-head"><p class="eyebrow">${scriptName(sc)}</p><h1>Final test ${Store.isDone(sid) ? '<span class="pill ok">✓ Passed</span>' : ''}</h1></header>
      <div class="card cta-row"><div><h3>30 random characters from the whole ${scriptName(sc).toLowerCase()} set</h3>
        <p class="muted">Type the romaji for each one. Pass with 85% and you're ready for the next stage. Passing also adds any characters you skipped to your reviews.</p></div>
        <button class="btn primary" id="start-quiz">Start test →</button></div>
      <h3>Full chart</h3>${kanaChartHtml(sc)}`;
    $('#start-quiz').onclick = () => {
      const qs = sample(all, 24).map(kanaTypeQ).concat(sample(all, 6).map(c => kanaChoiceQ(c, all))).concat(sample(drawable(all), 3).map(c => kanaDrawQ(c, sc)));
      runQuiz(view(), shuffle(qs), { quitHref: location.hash, onDone: r => {
        const pass = pctOf(r.score, r.total) >= 85;
        if (pass) SRS.addMany(all.map(c => (sc === 'hira' ? 'h:' : 'k:') + c[0]));
        finishSimple(r, sid, `#/kana/${sc}/test`, 85);
      } });
    };
  }
  function finishSimple(r, sid, backHref, passPct) {
    passPct = passPct || 80;
    const pass = pctOf(r.score, r.total) >= passPct;
    if (pass) Store.markDone(sid);
    const nx = stepAfter(sid);
    view().innerHTML = resultHtml(r, passPct, `<div class="footer-actions"><a class="btn ghost" href="${backHref}" id="again">${pass ? 'Back' : 'Try again'}</a>
      ${pass && nx ? `<a class="btn primary" href="${nx.lesson ? '#/lesson/' + nx.lesson : nx.href}">Next: ${esc(nx.title)} →</a>` : ''}</div>`);
    $('#again').onclick = e => { e.preventDefault(); route(); };
  }
  function kanaChartHtml(sc) {
    const prefix = sc === 'hira' ? 'h:' : 'k:';
    return `<div class="chart ${S().romajiChart ? '' : 'no-romaji'}">${JP.kana[sc].map(g => `<div class="chart-row"><span class="chart-label">${esc(g.name)}</span><div class="chart-cells">${g.chars.map(c => {
      const st = SRS.get(prefix + c[0]);
      return `<button class="cell ${st ? SRS.stageClass(st.s) : ''}" data-char="${c[0]}"><span class="jp">${c[0]}</span><small>${c[1]}</small></button>`;
    }).join('')}</div></div>`).join('')}</div>`;
  }

  /* ================= Views: Lessons ================= */
  function viewLesson(n, sec) {
    const L = lessonByN(n); if (!L) return go('#/path');
    const secs = sectionsOf(L);
    if (sec === 'next' || !sec) sec = nextSectionOf(L);
    if (!secs.includes(sec)) sec = 'overview';
    const done = s => Store.isDone(`L${L.n}:${s}`);
    view().innerHTML = `<nav class="crumbs"><a href="#/path">Path</a> › ${stageOfLesson(L.n)} › Lesson ${L.n}</nav>
      <header class="lesson-head"><div><p class="eyebrow">Lesson ${L.n} · ${esc(L.theme)}</p><h1>${esc(L.title)} <span class="jp lesson-jp">${esc(L.jp)}</span></h1></div>
        <div class="lesson-nav">${L.n > 1 ? `<a class="btn small ghost" href="#/lesson/${L.n - 1}">← L${L.n - 1}</a>` : ''}${L.n < LESSONS.length ? `<a class="btn small ghost" href="#/lesson/${L.n + 1}">L${L.n + 1} →</a>` : ''}</div></header>
      <nav class="tabs">${secs.map(s => `<a href="#/lesson/${L.n}/${s}" class="tab ${s === sec ? 'active' : ''} ${done(s) ? 'done' : ''}">${done(s) ? '<span class="tick">✓</span>' : ''}${SECTION_LABEL[s]}</a>`).join('')}</nav>
      <div id="sec"></div>`;
    const el = $('#sec');
    ({ overview: secOverview, vocab: secVocab, grammar: secGrammar, kanji: secKanji, dialogue: secDialogue, practice: secPractice })[sec](L, el);
  }
  function sectionFooter(L, sec, label, onDone) {
    const secs = sectionsOf(L), nxt = secs[secs.indexOf(sec) + 1];
    return { html: `<div class="footer-actions"><button class="btn primary" id="sec-done">${label}${nxt ? ` · next: ${SECTION_LABEL[nxt]} →` : ''}</button></div>`,
      bind() { $('#sec-done').onclick = () => { if (onDone) onDone(); Store.markDone(`L${L.n}:${sec}`); go(nxt ? `#/lesson/${L.n}/${nxt}` : `#/lesson/${L.n}/practice`); }; } };
  }
  function secOverview(L, el) {
    const f = sectionFooter(L, 'overview', 'Let\'s start');
    el.innerHTML = `<div class="grid2">
      <div class="card"><h3>In this lesson you will learn to…</h3><ul class="goals">${L.goals.map(g => `<li>${esc(g)}</li>`).join('')}</ul></div>
      <div class="card"><h3>What's inside</h3><div class="stats">
        <div><b>${L.vocab.length}</b><span>words</span></div><div><b>${L.grammar.length}</b><span>grammar points</span></div>
        <div><b>${L.kanji.length}</b><span>kanji</span></div><div><b>${L.dialogue.lines.length}</b><span>dialogue lines</span></div></div>
        ${L.kanji.length ? `<p class="jp kanji-preview">${L.kanji.map(k => k.c).join(' ')}</p>` : '<p class="muted small">Kanji start in Lesson 3 — for now, focus on words and grammar.</p>'}</div></div>
      ${L.culture ? `<div class="card culture"><h3>🎎 Culture corner</h3><p>${L.culture}</p></div>` : ''}
      <div class="card tip-card"><b>How to work through a lesson:</b> learn the words → read the grammar and say every example out loud → learn the kanji (draw them!) → listen to the dialogue → pass the practice quiz. Spread it over several days.</div>
      ${f.html}`;
    f.bind();
  }
  function secVocab(L, el) {
    const f = sectionFooter(L, 'vocab', 'I\'ve studied these words', () => { const n = SRS.addMany(L.vocab.map(v => v.id)); if (n) toast(`${n} words added to your reviews`); });
    el.innerHTML = `<div class="toolbar"><button class="btn ghost" id="fc">🃏 Flashcards</button><label class="switch"><input type="checkbox" id="hide-m"> Hide meanings (self-test)</label></div>
      <div class="vocab-list" id="vl">${L.vocab.map(v => {
        const st = SRS.get(v.id);
        return `<div class="vocab-row"><button class="say" data-say="${esc(speakOf(v))}" aria-label="Listen">${SPK}</button><span class="v-word">${vocabHtml(v)}</span><span class="meaning v-mean">${esc(v.m)}</span>${st ? `<span class="stage-dot ${SRS.stageClass(st.s)}" title="${SRS.stageName(st.s)}"></span>` : ''}</div>`;
      }).join('')}</div>
      <p class="muted small">💡 Words show kanji with their reading above. You don't need to learn every kanji yet — they come step by step in the Kanji section.</p>
      ${f.html}`;
    $('#hide-m').onchange = e => $('#vl').classList.toggle('hide-meaning', e.target.checked);
    $('#fc').onclick = () => openFlashcards(L.vocab.map(v => ({ front: `<div class="fc-word">${vocabHtml(v)}</div>`, back: `<div class="fc-word">${vocabHtml(v)}</div><div class="fc-mean">${esc(v.m)}</div>`, say: speakOf(v) })), `Lesson ${L.n} vocabulary`);
    f.bind();
  }
  function secGrammar(L, el) {
    const f = sectionFooter(L, 'grammar', 'I\'ve read the grammar');
    el.innerHTML = `<div class="toolbar"><label class="switch"><input type="checkbox" id="hide-en" ${S().hideEnglish ? 'checked' : ''}> Hide English (tap to reveal)</label></div>
      <div id="gram" class="${S().hideEnglish ? 'hide-en' : ''}">${L.grammar.map((g, i) => `<section class="card grammar"><h3><span class="g-num">${i + 1}</span>${ruby(g.t)}</h3>
        <div class="g-exp">${rubyHtml(g.e)}</div>
        <ul class="examples">${g.x.map(x => `<li><button class="say" data-say="${esc(plain(x[0]))}" aria-label="Listen">${SPK}</button><div><p class="jp ex-jp">${ruby(x[0])}</p><p class="en">${esc(x[1])}</p></div></li>`).join('')}</ul></section>`).join('')}</div>
      ${f.html}`;
    $('#hide-en').onchange = e => { S().hideEnglish = e.target.checked; Store.save(); $('#gram').classList.toggle('hide-en', e.target.checked); };
    f.bind();
  }
  // apply furigana markup inside explanation HTML (only within .jp spans is fine: markup only appears there)
  const rubyHtml = html => html.replace(KRX, '<ruby>$1<rt>$2</rt></ruby>');
  function secKanji(L, el) {
    const f = sectionFooter(L, 'kanji', 'I\'ve studied these kanji', () => { const n = SRS.addMany(L.kanji.map(k => k.id)); if (n) toast(`${n} kanji added to your reviews`); });
    el.innerHTML = `<div class="toolbar"><button class="btn ghost" id="fc">🃏 Flashcards</button><a class="btn ghost" href="#/write/kanji/${L.n}">✍️ Writing drill</a><span class="muted small">Tap a kanji for stroke order, writing practice and example words.</span></div>
      <div class="kanji-grid">${L.kanji.map(k => {
        const st = SRS.get(k.id);
        return `<button class="kanji-card ${st ? SRS.stageClass(st.s) : ''}" data-char="${k.c}"><span class="jp kj-char">${k.c}</span><span class="kj-mean">${esc(k.m)}</span>
          <span class="kj-read jp">${esc(k.on)}${k.on && k.kun ? ' · ' : ''}${esc(k.kun)}</span></button>`;
      }).join('')}</div>
      <div class="card tip-card"><b>On & kun readings:</b> most kanji have an <b>on-reading</b> (from Chinese, shown in katakana — used in compound words like 日本 <i>ni-hon</i>) and a <b>kun-reading</b> (native Japanese, shown in hiragana — used when the kanji stands alone, like 日 <i>hi</i>). Learn kanji through words, not as isolated readings.</div>
      ${f.html}`;
    $('#fc').onclick = () => openFlashcards(L.kanji.map(k => ({ front: `<div class="fc-kanji jp">${k.c}</div>`, back: kanjiInfoHtml(k, true), say: k.ex[0] ? k.ex[0].r : '' })), `Lesson ${L.n} kanji`);
    f.bind();
  }
  function secDialogue(L, el) {
    const f = sectionFooter(L, 'dialogue', 'I\'ve read the dialogue');
    el.innerHTML = `<div class="toolbar"><button class="btn ghost" id="play">▶ Play dialogue</button><label class="switch"><input type="checkbox" id="hide-en" ${S().hideEnglish ? 'checked' : ''}> Hide English</label></div>
      <div class="card dialogue ${S().hideEnglish ? 'hide-en' : ''}" id="dlg"><h3>${esc(L.dialogue.title)}</h3>${L.dialogue.lines.map(l => `<div class="line"><span class="speaker">${esc(l[0])}</span><div><p class="jp">${ruby(l[1])} <button class="say small" data-say="${esc(plain(l[1]))}" aria-label="Listen">${SPK}</button></p><p class="en">${esc(l[2])}</p></div></div>`).join('')}</div>
      <div class="card tip-card"><b>Shadowing:</b> play a line, pause, and repeat it out loud copying the rhythm. Then try reading the whole dialogue with the English hidden.</div>
      ${f.html}`;
    $('#play').onclick = () => { const lines = $$('.line', el); Speech.sequence(L.dialogue.lines.map(l => plain(l[1])), i => lines.forEach((x, k) => x.classList.toggle('playing', k === i))); };
    $('#hide-en').onchange = e => { S().hideEnglish = e.target.checked; Store.save(); $('#dlg').classList.toggle('hide-en', e.target.checked); };
    f.bind();
  }
  function lessonQuiz(L) {
    const qs = [], V = L.vocab;
    sample(V, 6).forEach(v => {
      const ch = shuffle(uniq([v.m].concat(sample(V.filter(x => x.m !== v.m), 3).map(x => x.m))));
      qs.push({ type: 'mc', label: 'What does this mean?', prompt: `<div class="big-word">${vocabHtml(v)}</div>`, say: speakOf(v), choices: ch.map(esc), answer: ch.indexOf(v.m), answerHtml: `${vocabHtml(v)} — ${esc(v.m)}` });
    });
    sample(V, 4).forEach(v => {
      const ch = shuffle([v].concat(sample(V.filter(x => x.id !== v.id && x.r !== v.r && x.m !== v.m), 3)));
      qs.push({ type: 'mc', label: 'Which word means…', prompt: `<div class="q-meaning">${esc(v.m)}</div>`, choices: ch.map(vocabHtml), answer: ch.indexOf(v), answerHtml: `${vocabHtml(v)} — ${esc(v.m)}`, sayAfter: speakOf(v) });
    });
    sample(V.filter(v => !/^〜/.test(v.r)), 5).forEach(v => qs.push({ type: 'type', kana: true, label: 'Type it in Japanese (romaji or kana)', prompt: `<div class="q-meaning">${esc(v.m)}</div>`,
      check: x => KN.matches(x, v.r), answerHtml: vocabHtml(v), sayAfter: speakOf(v) }));
    const ex = L.kanji.flatMap(k => k.ex).filter(e => /[㐀-鿿]/.test(e.w));
    sample(ex, 4).forEach(e => {
      const ch = shuffle(uniq([e.r].concat(sample(uniq(ex.map(x => x.r)).filter(r => r !== e.r), 3))));
      qs.push({ type: 'mc', label: 'How is this word read?', prompt: `<div class="big-word jp">${esc(e.w)}</div><div class="muted">${esc(e.m)}</div>`, choices: ch.map(c => `<span class="jp">${esc(c)}</span>`), answer: ch.indexOf(e.r), answerHtml: `<span class="jp">${esc(e.w)}</span> = <span class="jp">${esc(e.r)}</span>`, sayAfter: e.r });
    });
    sample(L.kanji, 2).forEach(k => qs.push(kanjiDrawQ(k)));
    const sents = L.grammar.flatMap(g => g.x).filter(x => x[0].split('|').length >= 3);
    sample(sents, 5).forEach(s => qs.push({ type: 'order', label: 'Build the Japanese sentence', prompt: `<div class="q-meaning">${esc(s[1])}</div>`, tokens: s[0].split('|'), answerHtml: `<span class="jp">${ruby(s[0])}</span><br><span class="muted">${esc(s[1])}</span>`, sayAfter: plain(s[0]) }));
    return shuffle(qs);
  }
  function secPractice(L, el) {
    const sid = `L${L.n}:practice`;
    el.innerHTML = `<div class="card cta-row"><div><h3>Lesson ${L.n} practice ${Store.isDone(sid) ? '<span class="pill ok">✓ Passed</span>' : ''}</h3>
      <p class="muted">About 24 mixed questions: meanings, typing words, ${L.kanji.length ? 'kanji readings, ' : ''}and building sentences. Score 80% to complete the lesson. Passing also adds all of the lesson's words${L.kanji.length ? ' and kanji' : ''} to your reviews.</p></div>
      <button class="btn primary" id="start-quiz">Start practice →</button></div>`;
    $('#start-quiz').onclick = () => runQuiz(el, lessonQuiz(L), {
      quitHref: `#/lesson/${L.n}/overview`,
      onDone: r => {
        const pass = pctOf(r.score, r.total) >= 80;
        if (pass) { Store.markDone(sid); SRS.addMany(L.vocab.map(v => v.id).concat(L.kanji.map(k => k.id))); }
        const nl = lessonByN(L.n + 1);
        el.innerHTML = resultHtml(r, 80, `<div class="footer-actions"><button class="btn ghost" id="again">Try again</button>
          ${pass ? (nl ? `<a class="btn primary" href="#/lesson/${nl.n}">Start Lesson ${nl.n} →</a>` : '<a class="btn primary" href="#/path">Back to the path →</a>') : ''}</div>`);
        $('#again').onclick = () => secPractice(L, el);
        $$('.tab').forEach(t => { if (/practice$/.test(t.getAttribute('href')) && pass) t.classList.add('done'); });
      }
    });
  }

  /* ================= Views: Review ================= */
  function kanjiInfoHtml(k, compact) {
    return `<div class="kinfo"><div class="kinfo-mean">${esc(k.m)}</div>
      <div class="kinfo-read">${k.on ? `<span><small>on</small> <span class="jp">${esc(k.on)}</span></span>` : ''}${k.kun ? `<span><small>kun</small> <span class="jp">${esc(k.kun)}</span></span>` : ''}</div>
      <ul class="kinfo-ex">${k.ex.map(e => `<li>${compact ? '' : `<button class="say small" data-say="${esc(e.r)}" aria-label="Listen">${SPK}</button>`}<ruby class="jp">${esc(e.w)}<rt>${esc(e.r)}</rt></ruby> <span class="muted">${esc(e.m)}</span></li>`).join('')}</ul></div>`;
  }
  function reviewQ(id) {
    const it = ITEMS[id];
    if (it.type === 'kana') {
      const c = [it.c].concat(it.accept);
      if (S().writing !== false && [...it.c].length === 1 && Math.random() < 0.2) return Object.assign(kanaDrawQ(c, it.script), { id });
      return Object.assign(kanaTypeQ(c), { id, label: `${scriptName(it.script)} → romaji` });
    }
    if (it.type === 'kanji' && S().writing !== false && Math.random() < 0.3) return Object.assign(kanjiDrawQ(it), { id });
    if (it.type === 'vocab') {
      if (Math.random() < 0.5 && !/^〜/.test(it.r)) return { id, type: 'type', kana: true, label: 'Type it in Japanese (romaji or kana)', prompt: `<div class="q-meaning">${esc(it.m)}</div>`,
        check: v => KN.matches(v, it.r), answerHtml: `${vocabHtml(it)} — ${esc(it.m)}`, sayAfter: speakOf(it) };
      return { id, type: 'flip', label: 'What does this word mean?', prompt: `<div class="big-word">${vocabHtml(it)}</div>`, back: `<div class="q-meaning">${esc(it.m)}</div>`, sayOnReveal: speakOf(it) };
    }
    return { id, type: 'flip', label: 'Kanji — meaning & readings?', prompt: `<div class="big-char jp">${it.c}</div>`, back: kanjiInfoHtml(it, true) };
  }
  function viewReview() {
    const ids = SRS.dueIds();
    if (!ids.length) {
      const nd = SRS.nextDue();
      view().innerHTML = `<header class="page-head"><h1>Reviews</h1></header>
        <div class="card empty"><div class="empty-ico">🌸</div><h2>All caught up!</h2>
        <p class="muted">${nd ? `Your next review is ${relTime(nd - Date.now())}.` : 'Complete a step on your path and its items will appear here for review.'}</p>
        <div class="footer-actions">${SRS.learnedIds().length ? '<a class="btn ghost" href="#/practice">Extra practice (doesn\'t affect your schedule)</a>' : ''}<a class="btn primary" href="${(nextStep() || { href: '#/path' }).href}">Continue the path →</a></div></div>
        ${srsOverviewHtml()}`;
      return;
    }
    const by = t => ids.filter(id => ITEMS[id].type === t).length;
    view().innerHTML = `<header class="page-head"><h1>Reviews</h1><p class="muted">Answer from memory. Wrong answers come back later in the session. You can stop any time — progress is saved after every answer.</p></header>
      <div class="card cta-row"><div><div class="big-num">${ids.length}</div><p class="muted">${[['kana', 'kana'], ['vocab', 'words'], ['kanji', 'kanji']].filter(t => by(t[0])).map(t => `${by(t[0])} ${t[1]}`).join(' · ')}</p></div>
        <div class="col-actions">${ids.length > 30 ? '<button class="btn ghost" id="start-30">Do 30</button>' : ''}<button class="btn primary" id="start">Start all ${ids.length} →</button></div></div>
      ${srsOverviewHtml()}`;
    const start = n => {
      const qs = shuffle(ids).slice(0, n).map(reviewQ);
      runQuiz(view(), qs, { requeue: true, quitHref: '#/review', onAnswer: (q, ok) => SRS.answer(q.id, ok), onDone: r => {
        updateBadge();
        view().innerHTML = resultHtml(r, 0, `<div class="footer-actions"><a class="btn ghost" href="#/review" id="more">Back to reviews</a><a class="btn primary" href="#/">Home</a></div>`)
          .replace('Almost there — try again!', 'Session complete!').replace('よくできました！ Well done!', 'Session complete! おつかれさま');
        $('#more').onclick = e => { e.preventDefault(); route(); };
      } });
    };
    $('#start').onclick = () => start(ids.length);
    if ($('#start-30')) $('#start-30').onclick = () => start(30);
  }
  /* ================= Views: Writing practice ================= */
  function writeSets(sc) {
    if (sc === 'kanji') return Object.keys(KANJI_BY_LESSON).map(n => ({ id: n, name: `Lesson ${n}`, sample: KANJI_BY_LESSON[n].slice(0, 4).map(k => k.c).join(''),
      items: KANJI_BY_LESSON[n], learned: Store.isDone(`L${n}:practice`) || KANJI_BY_LESSON[n].some(k => SRS.get(k.id)) }));
    return JP.kana[sc].map(g => ({ id: g.id, name: g.name, items: drawable(g.chars) })).filter(g => g.items.length)
      .map(g => Object.assign(g, { sample: g.items.slice(0, 5).map(c => c[0]).join(''), learned: Store.isDone(sc + ':' + g.id) || g.items.some(c => SRS.get((sc === 'hira' ? 'h:' : 'k:') + c[0])) }));
  }
  function viewWrite(scArg, setArg) {
    const s = S();
    const W = s.write || (s.write = { sc: 'hira', sel: {}, count: 20, trace: false });
    if (scArg) W.sc = scArg;
    const sc = W.sc, sets = writeSets(sc);
    if (setArg && sets.some(x => x.id === setArg)) W.sel[sc] = [setArg];
    if (!W.sel[sc] || !W.sel[sc].some(id => sets.some(x => x.id === id))) {
      const learned = sets.filter(x => x.learned).map(x => x.id);
      W.sel[sc] = learned.length ? learned : [sets[0].id];
    }
    Store.save();
    const sel = new Set(W.sel[sc]);
    const pool = () => sets.filter(x => sel.has(x.id)).flatMap(x => x.items);
    const tabs = [['hira', 'Hiragana', 'あ'], ['kata', 'Katakana', 'ア'], ['kanji', 'Kanji', '字']];
    view().innerHTML = `<header class="page-head"><h1>Writing practice</h1>
        <p class="muted">Write each character from memory, stroke by stroke. Stroke order and direction are checked. Writing things out is one of the best ways to remember them. This is extra practice and doesn't change your review schedule.</p></header>
      <div class="card">
        <div class="seg">${tabs.map(t => `<a class="seg-btn ${t[0] === sc ? 'on' : ''}" href="#/write/${t[0]}"><span class="jp">${t[2]}</span> ${t[1]}</a>`).join('')}</div>
        <div class="row-between"><h3>Choose what to practice</h3>
          <div class="mini-actions"><button class="btn small ghost" data-wsel="learned">Learned</button><button class="btn small ghost" data-wsel="all">All</button><button class="btn small ghost" data-wsel="none">None</button></div></div>
        <div class="set-grid">${sets.map(x => `<button class="set-chip ${sel.has(x.id) ? 'on' : ''}" data-set="${x.id}" aria-pressed="${sel.has(x.id)}">
          <span class="jp set-sample">${esc(x.sample)}</span><span class="set-name">${esc(x.name)}${x.learned ? ' <span class="set-learned" title="Learned">✓</span>' : ''}</span></button>`).join('')}</div>
        <div class="write-opts">
          <div class="opt"><span class="muted small">How many</span><div class="seg small">${[10, 20, 40, 0].map(n => `<button class="seg-btn ${W.count === n ? 'on' : ''}" data-count="${n}">${n || 'All'}</button>`).join('')}</div></div>
          <label class="switch"><input type="checkbox" id="w-trace" ${W.trace ? 'checked' : ''}> Tracing mode: show the character faintly (easier)</label>
        </div>
        <div class="footer-actions"><button class="btn primary" id="w-start"></button></div>
      </div>`;
    const upd = () => {
      const n = pool().length, b = $('#w-start');
      b.disabled = !n;
      b.textContent = n ? `Start writing (${W.count && W.count < n ? W.count : n} of ${n} characters) →` : 'Pick at least one set';
    };
    const saveSel = () => { W.sel[sc] = [...sel]; Store.save(); $$('.set-chip').forEach(c => { const on = sel.has(c.dataset.set); c.classList.toggle('on', on); c.setAttribute('aria-pressed', on); }); upd(); };
    $$('.set-chip').forEach(c => c.onclick = () => { sel.has(c.dataset.set) ? sel.delete(c.dataset.set) : sel.add(c.dataset.set); saveSel(); });
    $$('[data-wsel]').forEach(b => b.onclick = () => {
      sel.clear();
      sets.forEach(x => { if (b.dataset.wsel === 'all' || (b.dataset.wsel === 'learned' && x.learned)) sel.add(x.id); });
      saveSel();
    });
    $$('[data-count]').forEach(b => b.onclick = () => { W.count = +b.dataset.count; Store.save(); $$('[data-count]').forEach(x => x.classList.toggle('on', x === b)); upd(); });
    $('#w-trace').onchange = e => { W.trace = e.target.checked; Store.save(); };
    upd();
    $('#w-start').onclick = () => {
      const items = shuffle(pool()), list = W.count ? items.slice(0, W.count) : items;
      const qs = list.map(it => Object.assign(sc === 'kanji' ? kanjiDrawQ(it) : kanaDrawQ(it, sc), { trace: W.trace }));
      runQuiz(view(), qs, { requeue: true, quitHref: '#/write', onDone: r => {
        view().innerHTML = resultHtml(r, 0, `<div class="footer-actions"><a class="btn ghost" href="#/write" id="w-change">Change set</a><button class="btn primary" id="w-again">Again →</button></div>`)
          .replace('Almost there — try again!', 'Practice done! おつかれさま').replace('よくできました！ Well done!', 'よくできました！ Great writing!').replace(/ · 0% needed to pass/, ' on the first try');
        $('#w-again').onclick = () => { route(); setTimeout(() => $('#w-start') && $('#w-start').click(), 0); };
        $('#w-change').onclick = e => { e.preventDefault(); route(); };
      } });
    };
  }
  function srsOverviewHtml() {
    const all = Object.entries(Store.d.srs).filter(([id]) => ITEMS[id]);
    if (!all.length) return '';
    const buckets = [['Learning', 'st1', s => s < 5], ['Familiar', 'st2', s => s >= 5 && s < 7], ['Strong', 'st3', s => s >= 7 && s < 9], ['Mastered', 'st4', s => s >= 9]];
    return `<div class="card"><h3>Your memory</h3><div class="srs-buckets">${buckets.map(b => `<div class="bucket ${b[1]}"><b>${all.filter(([, v]) => b[2](v.s)).length}</b><span>${b[0]}</span></div>`).join('')}</div>
      <p class="muted small">Items move up a level each time you answer correctly, and the gaps between reviews grow from hours to months.</p></div>`;
  }
  function viewPractice() {
    const ids = SRS.learnedIds();
    if (!ids.length) return go('#/review');
    view().innerHTML = `<header class="page-head"><h1>Extra practice</h1><p class="muted">20 random items you've already learned. This does <b>not</b> change your review schedule.</p></header><div id="pq"></div>`;
    runQuiz($('#pq'), sample(ids, 20).map(reviewQ), { requeue: false, quitHref: '#/review', onDone: r => {
      view().innerHTML = resultHtml(r, 0, '<div class="footer-actions"><a class="btn ghost" href="#/practice" id="again">Another round</a><a class="btn primary" href="#/">Home</a></div>').replace('Almost there — try again!', 'Practice done!');
      $('#again').onclick = e => { e.preventDefault(); route(); };
    } });
  }

  /* ================= Views: Library ================= */
  function viewLibrary(tab) {
    tab = tab || 'kana';
    const tabs = [['kana', 'Kana charts'], ['vocab', 'Vocabulary'], ['kanji', 'Kanji'], ['grammar', 'Grammar']];
    view().innerHTML = `<header class="page-head"><h1>Library</h1><p class="muted">Everything in one place — look things up any time. Colored items are already in your reviews.</p></header>
      <nav class="tabs">${tabs.map(t => `<a class="tab ${t[0] === tab ? 'active' : ''}" href="#/library/${t[0]}">${t[1]}</a>`).join('')}</nav><div id="lib"></div>`;
    const el = $('#lib');
    if (tab === 'kana') {
      el.innerHTML = `<div class="toolbar"><label class="switch"><input type="checkbox" id="rom" ${S().romajiChart ? 'checked' : ''}> Show romaji</label></div>
        <h2>Hiragana <span class="jp muted">ひらがな</span></h2>${kanaChartHtml('hira')}<h2>Katakana <span class="jp muted">カタカナ</span></h2>${kanaChartHtml('kata')}${legendHtml()}`;
      $('#rom').onchange = e => { S().romajiChart = e.target.checked; Store.save(); $$('.chart', el).forEach(c => c.classList.toggle('no-romaji', !e.target.checked)); };
    } else if (tab === 'vocab') {
      el.innerHTML = `<div class="toolbar"><input type="search" id="q" class="search" placeholder="Search English, kana, kanji or romaji…">
        <select id="ls"><option value="">All lessons</option>${LESSONS.map(L => `<option value="${L.n}">Lesson ${L.n}</option>`).join('')}</select></div><div id="vres" class="vocab-list"></div>`;
      const all = LESSONS.flatMap(L => L.vocab);
      const draw = () => {
        const q = $('#q').value.trim().toLowerCase(), ls = $('#ls').value;
        const qk = q ? KN.toHira(KN.toKana(q)) : '';
        const res = all.filter(v => (!ls || v.lesson === +ls) && (!q || v.m.toLowerCase().includes(q) || v.k.includes(q) || KN.toHira(v.r).includes(qk) || KN.toRomaji(v.r).includes(q)));
        $('#vres').innerHTML = res.slice(0, 300).map(v => { const st = SRS.get(v.id); return `<div class="vocab-row"><button class="say" data-say="${esc(speakOf(v))}" aria-label="Listen">${SPK}</button><span class="v-word">${vocabHtml(v)}</span><span class="v-mean">${esc(v.m)}</span><a class="v-les muted small" href="#/lesson/${v.lesson}/vocab">L${v.lesson}</a>${st ? `<span class="stage-dot ${SRS.stageClass(st.s)}" title="${SRS.stageName(st.s)}"></span>` : ''}</div>`; }).join('') || '<p class="muted">No matches.</p>';
      };
      $('#q').oninput = draw; $('#ls').onchange = draw; draw();
    } else if (tab === 'kanji') {
      el.innerHTML = Object.keys(KANJI_BY_LESSON).map(n => `<h3>Lesson ${n}</h3><div class="kanji-grid small">${KANJI_BY_LESSON[n].map(k => { const st = SRS.get(k.id); return `<button class="kanji-card ${st ? SRS.stageClass(st.s) : ''}" data-char="${k.c}"><span class="jp kj-char">${k.c}</span><span class="kj-mean">${esc(k.m)}</span></button>`; }).join('')}</div>`).join('') + legendHtml();
    } else {
      el.innerHTML = LESSONS.map(L => `<div class="card"><h3><a href="#/lesson/${L.n}/grammar">Lesson ${L.n} · ${esc(L.title)}</a></h3><ul class="g-index">${L.grammar.map(g => `<li><a href="#/lesson/${L.n}/grammar">${ruby(g.t)}</a></li>`).join('')}</ul></div>`).join('');
    }
  }
  const legendHtml = () => `<div class="legend"><span><i class="st1"></i>Learning</span><span><i class="st2"></i>Familiar</span><span><i class="st3"></i>Strong</span><span><i class="st4"></i>Mastered</span></div>`;

  /* ================= Views: Settings ================= */
  function renderVoiceSelect() {
    const box = $('#voice-box'); if (!box) return;
    if (!Speech.ok) { box.innerHTML = '<p class="warn">Your browser does not support speech synthesis.</p>'; return; }
    if (!Speech.voices.length) {
      box.innerHTML = `<p class="warn">No Japanese voice found on this device.</p>
        <p class="muted small"><b>Windows:</b> Settings → Time &amp; language → Language &amp; region → Add a language → Japanese (tick "Text-to-speech"), then restart the browser.<br>
        <b>Android:</b> Settings → System → Languages → Text-to-speech → install Japanese voice data.<br><b>iPhone:</b> Settings → Accessibility → Spoken Content → Voices → Japanese → download a voice (e.g. Kyoko or Otoya), then reopen the app.<br>Microsoft Edge has high-quality online Japanese voices built in.</p>`;
      return;
    }
    box.innerHTML = `<select id="voice">${Speech.voices.map(v => `<option value="${esc(v.name)}" ${Speech.voice() === v ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select>`;
    $('#voice').onchange = e => { S().voice = e.target.value; Store.save(); Speech.say('こんにちは'); };
  }
  function viewSettings() {
    const s = S();
    view().innerHTML = `<header class="page-head"><h1>Settings</h1></header>
      <div class="card settings">
        <h3>Display</h3>
        <label class="switch"><input type="checkbox" id="s-furi" ${s.furigana ? 'checked' : ''}> Show furigana (reading above kanji)</label>
        <label class="switch"><input type="checkbox" id="s-write" ${s.writing !== false ? 'checked' : ''}> Writing questions in reviews (draw kana &amp; kanji)</label>
        <label class="switch"><input type="checkbox" id="s-rom" ${s.romajiChart ? 'checked' : ''}> Show romaji in kana charts</label>
        <h3>Audio</h3>
        <div id="voice-box"></div>
        <label class="range">Speed <input type="range" id="s-rate" min="0.5" max="1.3" step="0.1" value="${s.rate}"> <span id="rate-v">${s.rate}×</span></label>
        <button class="btn ghost" data-say="はじめまして。よろしくおねがいします。">${SPK} Test voice</button>
      </div>
      <div class="card settings">
        <h3>Your progress</h3>
        <p class="muted small">Progress is stored only in this browser. Export a backup file to keep it safe or to move it to another device (e.g. your phone).</p>
        <div class="row-actions"><button class="btn ghost" id="exp">⬇ Export backup</button><label class="btn ghost file-btn">⬆ Import backup<input type="file" id="imp" accept=".json,application/json" hidden></label><button class="btn bad" id="reset">Reset all progress</button></div>
      </div>
      <div class="card settings about">
        <h3>About</h3>
        <p>Michi (道, "the way") is a free, open learning path for Japanese — kana, vocabulary, grammar and kanji in one place. The course structure is inspired by classic university textbooks; all lesson content here is original.</p>
        <p class="muted small">Stroke-order data: <a href="https://kanjivg.tagaini.net" target="_blank" rel="noopener">KanjiVG</a> by Ulrich Apel, licensed CC BY-SA 3.0 (downloaded on first use and cached). Audio uses your device's built-in text-to-speech.</p>
      </div>`;
    renderVoiceSelect();
    $('#s-furi').onchange = e => { s.furigana = e.target.checked; Store.save(); applySettings(); };
    $('#s-write').onchange = e => { s.writing = e.target.checked; Store.save(); };
    $('#s-rom').onchange = e => { s.romajiChart = e.target.checked; Store.save(); };
    $('#s-rate').oninput = e => { s.rate = +e.target.value; $('#rate-v').textContent = s.rate + '×'; Store.save(); };
    $('#exp').onclick = async () => {
      const name = `michi-backup-${dayKey(new Date())}.json`;
      const blob = new Blob([JSON.stringify(Store.d, null, 1)], { type: 'application/json' });
      // On iPhone/Android, use the share sheet (Save to Files, AirDrop, …)
      try {
        const file = new File([blob], name, { type: 'application/json' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Michi backup' }); return; }
      } catch (err) { if (err && err.name === 'AbortError') return; }
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    };
    $('#imp').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const d = JSON.parse(r.result);
          if (!d || typeof d.srs !== 'object' || typeof d.done !== 'object') throw new Error('bad');
          localStorage.setItem(Store.key, JSON.stringify(d)); Store.load(); applySettings(); toast('Backup imported ✓'); route();
        } catch (err) { toast('That file is not a valid Michi backup.'); }
      };
      r.readAsText(f);
    };
    $('#reset').onclick = () => { if (confirm('Delete ALL progress on this device? This cannot be undone.')) { localStorage.removeItem(Store.key); Store.load(); applySettings(); toast('Progress reset.'); go('#/'); } };
  }

  /* ================= Modals ================= */
  function openModal(html, wide) {
    const m = $('#modal');
    $('.modal-body', m).innerHTML = html;
    $('.modal-card', m).classList.toggle('wide', !!wide);
    m.hidden = false; document.body.classList.add('modal-open');
    return $('.modal-body', m);
  }
  function closeModal() {
    const m = $('#modal'); if (!m || m.hidden) return;
    m.hidden = true; modalKey = null; document.body.classList.remove('modal-open'); $('.modal-body', m).innerHTML = '';
  }
  function openChar(str) {
    const k = KANJI[str], kana = ITEMS['h:' + str] || ITEMS['k:' + str];
    const chars = [...str];
    const head = k
      ? `<div class="cm-head"><span class="cm-char jp">${k.c}</span><div>${kanjiInfoHtml(k)}<p class="muted small">Lesson ${k.lesson}${SRS.get(k.id) ? ' · ' + SRS.stageName(SRS.get(k.id).s) : ''}</p></div></div>`
      : `<div class="cm-head"><span class="cm-char jp">${esc(str)}</span><div><div class="cm-rom">${kana ? esc(kana.romaji) : ''}</div><button class="btn ghost" data-say="${esc(str)}">${SPK} Listen</button>
         ${kana && SRS.get(kana.id) ? `<p class="muted small">${SRS.stageName(SRS.get(kana.id).s)}</p>` : ''}</div></div>`;
    const body = openModal(`${head}
      <div class="cm-cols"><div><h4>Stroke order</h4><div class="cm-viewers">${chars.map((c, i) => `<div class="cm-viewer" id="cv${i}"></div>`).join('')}</div></div>
      <div><h4>Practice writing ${chars.length > 1 ? `<span class="cm-pick">${chars.map((c, i) => `<button class="btn small ${i ? 'ghost' : ''}" data-pick="${i}">${c}</button>`).join('')}</span>` : ''}</h4><div id="cpad"></div></div></div>`, true);
    chars.forEach((c, i) => ST.viewer($('#cv' + i, body), c));
    ST.pad($('#cpad', body), chars[0]);
    $$('[data-pick]', body).forEach(b => b.onclick = () => {
      $$('[data-pick]', body).forEach(x => x.classList.toggle('ghost', x !== b));
      ST.pad($('#cpad', body), chars[+b.dataset.pick]);
    });
    if (!k) Speech.say(str);
  }
  function openFlashcards(cards, title) {
    let order = cards.slice(), i = 0, flipped = false;
    const body = openModal(`<h3 class="fc-title">${esc(title)}</h3><div class="fc" tabindex="0"></div>
      <div class="fc-nav"><button class="btn ghost" data-f="prev">←</button><span class="fc-count muted"></span><button class="btn ghost" data-f="next">→</button></div>
      <div class="fc-nav"><button class="btn small ghost" data-f="shuffle">🔀 Shuffle</button><button class="btn small ghost" data-f="say">${SPK} Listen</button></div>
      <p class="muted small center">Tap the card or press Space to flip · ← → to move</p>`);
    const card = $('.fc', body);
    const draw = () => { card.innerHTML = flipped ? order[i].back : order[i].front; card.classList.toggle('flipped', flipped); $('.fc-count', body).textContent = `${i + 1} / ${order.length}`; };
    const act = a => {
      if (a === 'flip') { flipped = !flipped; if (flipped && order[i].say) Speech.say(order[i].say); }
      if (a === 'next') { i = (i + 1) % order.length; flipped = false; }
      if (a === 'prev') { i = (i - 1 + order.length) % order.length; flipped = false; }
      if (a === 'shuffle') { order = shuffle(order); i = 0; flipped = false; }
      if (a === 'say' && order[i].say) Speech.say(order[i].say);
      draw();
    };
    card.onclick = () => act('flip');
    $$('[data-f]', body).forEach(b => b.onclick = () => act(b.dataset.f));
    modalKey = e => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); act('flip'); }
      else if (e.key === 'ArrowRight') act('next'); else if (e.key === 'ArrowLeft') act('prev');
    };
    draw();
  }

  window.__michi = { runQuiz }; // used by the test pages
  /* ================= Boot ================= */
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal' || e.target.closest('.modal-x')) closeModal(); });
  window.addEventListener('hashchange', route);
  Speech.init();
  applySettings();
  route();
  setInterval(updateBadge, 60000);
})();
