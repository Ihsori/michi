/* Stroke-order animation (KanjiVG data, CC BY-SA 3.0) and a handwriting practice pad. */
window.Strokes = (function () {
  'use strict';
  const mem = {};
  const LS = 'michi-kvg-';
  const hex = ch => ch.codePointAt(0).toString(16).padStart(5, '0');
  const GRID = '<g class="sv-grid"><rect x="1" y="1" width="107" height="107" rx="6"/><line x1="54.5" y1="2" x2="54.5" y2="107"/><line x1="2" y1="54.5" x2="107" y2="54.5"/></g>';

  async function load(ch) {
    const k = hex(ch);
    if (mem[k] !== undefined) return mem[k];
    try { const c = localStorage.getItem(LS + k); if (c) return (mem[k] = JSON.parse(c)); } catch (e) { /* ignore */ }
    const urls = [
      `https://cdn.jsdelivr.net/gh/KanjiVG/kanjivg@master/kanji/${k}.svg`,
      `https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/${k}.svg`
    ];
    for (const u of urls) {
      try {
        const r = await fetch(u);
        if (!r.ok) continue;
        const t = await r.text();
        const paths = [...t.matchAll(/<path[^>]*?\sd="([^"]+)"/g)].map(m => m[1]);
        if (paths.length) {
          mem[k] = paths;
          try { localStorage.setItem(LS + k, JSON.stringify(paths)); } catch (e) { /* storage full */ }
          return paths;
        }
      } catch (e) { /* offline or blocked */ }
    }
    return null; // don't cache failures, so it retries when online
  }

  function startPoint(d) {
    const m = d.match(/^\s*[Mm]\s*([\d.]+)[\s,]+([\d.]+)/);
    return m ? [parseFloat(m[1]), parseFloat(m[2])] : null;
  }

  /** Animated stroke-order viewer. Returns {play}. */
  function viewer(el, ch) {
    el.innerHTML = `<div class="sv-box"><svg viewBox="0 0 109 109" class="sv">${GRID}<text x="54.5" y="58" class="sv-fallback">${ch}</text></svg>
      <div class="sv-bar"><button class="btn small ghost" data-sv="play">▶ Replay</button><span class="sv-info muted">Loading stroke order…</span></div></div>`;
    const svg = el.querySelector('svg'), info = el.querySelector('.sv-info');
    let anims = [];
    const api = { play() {}, count: 0 };
    load(ch).then(paths => {
      if (!paths) { info.textContent = 'Stroke order needs an internet connection the first time.'; return; }
      svg.querySelector('.sv-fallback').remove();
      const ns = 'http://www.w3.org/2000/svg';
      const gGhost = document.createElementNS(ns, 'g'); gGhost.setAttribute('class', 'sv-ghost');
      const gInk = document.createElementNS(ns, 'g'); gInk.setAttribute('class', 'sv-ink');
      const gNum = document.createElementNS(ns, 'g'); gNum.setAttribute('class', 'sv-num');
      svg.append(gGhost, gInk, gNum);
      const inks = paths.map((d, i) => {
        const g = document.createElementNS(ns, 'path'); g.setAttribute('d', d); gGhost.appendChild(g);
        const p = document.createElementNS(ns, 'path'); p.setAttribute('d', d); gInk.appendChild(p);
        const sp = startPoint(d);
        let t = null;
        if (sp) {
          t = document.createElementNS(ns, 'text');
          t.setAttribute('x', Math.max(4, sp[0] - 5)); t.setAttribute('y', Math.max(8, sp[1] - 3));
          t.textContent = i + 1; gNum.appendChild(t);
        }
        return { p, t };
      });
      api.count = paths.length;
      info.textContent = `${paths.length} stroke${paths.length > 1 ? 's' : ''}`;
      api.play = function () {
        const token = (anims = {});
        const lens = inks.map(({ p, t }) => {
          const len = p.getTotalLength();
          p.style.strokeDasharray = `${len}px ${len}px`;
          p.style.strokeDashoffset = `${len}px`;
          if (t) t.style.opacity = 0;
          return len;
        });
        const ease = x => x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
        let i = 0, start = 0;
        const step = () => {
          if (anims !== token || !el.isConnected) return;
          if (i >= inks.length) return;
          const { p, t } = inks[i], len = lens[i], dur = Math.max(280, len * 11);
          const now = performance.now();
          if (!start) { start = now; if (t) t.style.opacity = 1; }
          const k = Math.min(1, (now - start) / dur);
          p.style.strokeDashoffset = `${len * (1 - ease(k))}px`;
          if (k >= 1) { i++; start = 0; setTimeout(step, 180); } else setTimeout(step, 16);
        };
        setTimeout(step, 150);
      };
      api.play();
    });
    el.querySelector('[data-sv="play"]').addEventListener('click', () => api.play());
    return api;
  }

  /** Handwriting pad with a faint guide. */
  function pad(el, ch) {
    el.innerHTML = `<div class="pad"><svg viewBox="0 0 109 109" class="pad-guide">${GRID}<text x="54.5" y="58" class="sv-fallback">${ch}</text></svg><canvas></canvas></div>
      <div class="pad-tools"><button class="btn small ghost" data-p="undo">↶ Undo</button><button class="btn small ghost" data-p="clear">Clear</button><button class="btn small ghost" data-p="guide">Hide guide</button><span class="pad-count muted"></span></div>`;
    const wrap = el.querySelector('.pad'), cv = el.querySelector('canvas'), guide = el.querySelector('.pad-guide');
    const countEl = el.querySelector('.pad-count');
    const ctx = cv.getContext('2d');
    let strokes = [], cur = null, expected = 0;
    load(ch).then(paths => {
      if (!paths) return;
      expected = paths.length;
      guide.querySelector('.sv-fallback').remove();
      const ns = 'http://www.w3.org/2000/svg';
      const g = document.createElementNS(ns, 'g'); g.setAttribute('class', 'pad-paths');
      paths.forEach(d => { const p = document.createElementNS(ns, 'path'); p.setAttribute('d', d); g.appendChild(p); });
      guide.appendChild(g);
      upd();
    });
    function size() {
      const r = wrap.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
      cv.width = r.width * dpr; cv.height = r.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      redraw();
    }
    function redraw() {
      const w = cv.width / (window.devicePixelRatio || 1);
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = getComputedStyle(document.body).getPropertyValue('--ink').trim() || '#222';
      ctx.lineWidth = Math.max(4, w * 0.035);
      strokes.forEach(s => {
        ctx.beginPath();
        s.forEach((pt, i) => i ? ctx.lineTo(pt[0] * w, pt[1] * w) : ctx.moveTo(pt[0] * w, pt[1] * w));
        if (s.length === 1) ctx.lineTo(s[0][0] * w + 0.1, s[0][1] * w);
        ctx.stroke();
      });
    }
    function upd() {
      countEl.textContent = expected ? `Strokes: ${strokes.length} / ${expected}` : `Strokes: ${strokes.length}`;
      countEl.classList.toggle('ok', expected > 0 && strokes.length === expected);
      countEl.classList.toggle('bad', expected > 0 && strokes.length > expected);
    }
    function pos(e) { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.width]; }
    cv.addEventListener('pointerdown', e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); cur = [pos(e)]; strokes.push(cur); redraw(); });
    cv.addEventListener('pointermove', e => { if (!cur) return; cur.push(pos(e)); redraw(); });
    const end = () => { if (cur) { cur = null; upd(); } };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    el.querySelector('[data-p="undo"]').onclick = () => { strokes.pop(); redraw(); upd(); };
    el.querySelector('[data-p="clear"]').onclick = () => { strokes = []; redraw(); upd(); };
    el.querySelector('[data-p="guide"]').onclick = e => {
      const hidden = guide.classList.toggle('hidden-guide');
      e.target.textContent = hidden ? 'Show guide' : 'Hide guide';
    };
    requestAnimationFrame(size);
    window.addEventListener('resize', size);
    upd();
  }

  /* ---------- Writing quiz: draw each stroke in the right order and direction ---------- */
  const N = 32;
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const plen = pts => pts.reduce((s, p, i) => i ? s + dist(p, pts[i - 1]) : 0, 0);
  const centroid = pts => { const c = [0, 0]; pts.forEach(p => { c[0] += p[0]; c[1] += p[1]; }); return [c[0] / pts.length, c[1] / pts.length]; };
  function resample(pts, n) {
    const total = plen(pts);
    if (pts.length < 2 || !total) return Array.from({ length: n }, () => pts[0].slice());
    const out = [pts[0].slice()], step = total / (n - 1);
    let acc = 0, prev = pts[0];
    for (let i = 1; i < pts.length && out.length < n; i++) {
      let cur = pts[i], d = dist(prev, cur);
      while (acc + d >= step && out.length < n) {
        const t = (step - acc) / d, q = [prev[0] + t * (cur[0] - prev[0]), prev[1] + t * (cur[1] - prev[1])];
        out.push(q); prev = q; d = dist(prev, cur); acc = 0;
      }
      acc += d; prev = cur;
    }
    while (out.length < n) out.push(pts[pts.length - 1].slice());
    return out;
  }
  const mean = (a, b) => a.reduce((s, p, i) => s + dist(p, b[i]), 0) / a.length;
  function shapeDist(a, b) { // compare shapes with both centred
    const ca = centroid(a), cb = centroid(b);
    return a.reduce((s, p, i) => s + Math.hypot(p[0] - ca[0] - (b[i][0] - cb[0]), p[1] - ca[1] - (b[i][1] - cb[1])), 0) / a.length;
  }
  /** How well a drawn stroke (in 0–109 units) matches an expected one. */
  function judge(user, exp) {
    const u = resample(user, N), ur = u.slice().reverse();
    const short = exp.len < 18;
    if (short) { // dots and ticks: position and rough direction are enough
      const cd = dist(centroid(u), centroid(exp.pts));
      const fwd = dist(u[0], exp.pts[0]) + dist(u[N - 1], exp.pts[N - 1]), rev = dist(ur[0], exp.pts[0]) + dist(ur[N - 1], exp.pts[N - 1]);
      // only call a dot "backwards" when it clearly is — tiny wobbles shouldn't count
      const backwards = exp.len >= 9 && dist(user[0], user[user.length - 1]) >= 8 && fwd > rev + 12;
      const xs = user.map(p => p[0]), ys = user.map(p => p[1]), span = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
      return { ok: cd < 20 && span < 45 && !backwards, reversed: cd < 20 && backwards, score: cd };
    }
    const fwd = mean(u, exp.pts), rev = mean(ur, exp.pts);
    const fs = shapeDist(u, exp.pts), rs = shapeDist(ur, exp.pts);
    const cd = dist(centroid(u), centroid(exp.pts));
    const ok = fwd < 17 || (fs < 11 && cd < 24);
    const revOk = rev < 17 || (rs < 11 && cd < 24);
    return { ok: ok && fwd <= rev, reversed: revOk && rev < fwd, score: fwd };
  }

  // draw a path in over `ms` (timer-driven: CSS transitions are unreliable on some devices)
  function grow(e, L, ms) {
    const t0 = performance.now();
    const tick = () => { const k = Math.min(1, (performance.now() - t0) / ms); e.style.strokeDashoffset = L * (1 - k); if (k < 1) setTimeout(tick, 16); else e.style.strokeDasharray = 'none'; };
    tick();
  }
  /** Quiz pad. opts.onDone({mistakes, strokes, gaveUp}), opts.onUnavailable() */
  function quiz(el, ch, opts) {
    el.innerHTML = `<div class="wq"><div class="wq-pad"><svg viewBox="0 0 109 109" class="wq-svg">${GRID}<g class="wq-ref"></g><g class="wq-trace"></g><g class="wq-hint"></g><g class="wq-done"></g><g class="wq-live"></g></svg></div>
      <div class="wq-msg muted">Loading strokes…</div>
      <div class="wq-tools"><button class="btn small ghost" data-w="hint">💡 Hint</button><button class="btn small ghost" data-w="show">Show me</button></div></div>`;
    const svg = el.querySelector('svg'), msg = el.querySelector('.wq-msg');
    const gRef = svg.querySelector('.wq-ref'), gHint = svg.querySelector('.wq-hint'), gDone = svg.querySelector('.wq-done'), gLive = svg.querySelector('.wq-live');
    const mk = (tag, attrs, parent) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; };
    let paths = null, exp = [], k = 0, mistakes = 0, miss = 0, hinted = false, finished = false, cur = null, line = null;
    const say = (t, cls) => { msg.textContent = t; msg.className = 'wq-msg ' + (cls || 'muted'); };
    const progress = () => say(`Stroke ${k + 1} of ${exp.length}`);

    load(ch).then(p => {
      if (!el.isConnected) return;
      if (!p) { opts.onUnavailable && opts.onUnavailable(); return; }
      paths = p;
      exp = p.map(d => {
        if (opts.trace) mk('path', { d }, svg.querySelector('.wq-trace'));
        const e = mk('path', { d }, gRef), L = e.getTotalLength();
        const pts = []; for (let i = 0; i < N; i++) { const q = e.getPointAtLength(L * i / (N - 1)); pts.push([q.x, q.y]); }
        return { pts, len: L, d };
      });
      progress();
    });

    function showHint() {
      if (!paths || finished) return;
      gHint.innerHTML = '';
      const e = exp[k];
      mk('path', { d: e.d, class: 'wq-hint-path' }, gHint);
      mk('circle', { cx: e.pts[0][0], cy: e.pts[0][1], r: 3.2, class: 'wq-start' }, gHint);
      if (!hinted) { hinted = true; mistakes++; }
      say(`Stroke ${k + 1}: start at the dot and follow the line.`, 'hint');
    }
    function accept() {
      gHint.innerHTML = '';
      const e = mk('path', { d: exp[k].d, class: 'wq-ok' }, gDone);
      const L = exp[k].len; e.style.strokeDasharray = L; e.style.strokeDashoffset = L;
      grow(e, L, 160);
      k++; miss = 0; hinted = false;
      if (k >= exp.length) finish(false); else progress();
    }
    function finish(gaveUp) {
      finished = true;
      el.querySelector('.wq-tools').hidden = true;
      if (!gaveUp) say(mistakes ? `Done — ${mistakes} mistake${mistakes > 1 ? 's' : ''}.` : 'Perfect!', mistakes ? 'muted' : 'good');
      opts.onDone && opts.onDone({ mistakes, strokes: exp.length, gaveUp });
    }
    function evaluate(pts) {
      const r = judge(pts, exp[k]);
      if (r.ok) { line.remove(); accept(); return; }
      line.classList.add('bad');
      const l = line; setTimeout(() => l.remove(), 450);
      mistakes++; miss++;
      let later = -1;
      for (let j = k + 1; j < exp.length; j++) if (judge(pts, exp[j]).ok) { later = j; break; }
      if (later >= 0) say(`That's stroke ${later + 1} — wrong order. Draw stroke ${k + 1} first.`, 'bad');
      else if (r.reversed) say('Right stroke, wrong direction. Try again.', 'bad');
      else say(`Not quite — try stroke ${k + 1} again.`, 'bad');
      if (miss >= 2) { const m = msg.textContent; showHint(); say(m + ' Follow the hint from the dot.', 'bad'); }
    }
    const pos = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 109, (e.clientY - r.top) / r.height * 109]; };
    svg.addEventListener('pointerdown', e => {
      if (!paths || finished) return;
      e.preventDefault(); try { svg.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      cur = [pos(e)]; line = mk('polyline', { class: 'wq-line', points: cur[0].join(',') }, gLive);
    });
    svg.addEventListener('pointermove', e => {
      if (!cur) return;
      const p = pos(e); if (dist(p, cur[cur.length - 1]) < 0.8) return;
      cur.push(p); line.setAttribute('points', cur.map(q => q.join(',')).join(' '));
    });
    const end = () => { if (!cur) return; const pts = cur; cur = null; evaluate(pts); };
    svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
    el.querySelector('[data-w="hint"]').onclick = showHint;
    el.querySelector('[data-w="show"]').onclick = () => {
      if (!paths || finished) return;
      finished = true; gHint.innerHTML = '';
      const step = () => {
        if (!el.isConnected) return;
        if (k >= exp.length) { finished = false; finish(true); say('Here is how it is written.', 'muted'); return; }
        const e = mk('path', { d: exp[k].d, class: 'wq-ok shown' }, gDone), L = exp[k].len;
        e.style.strokeDasharray = L; e.style.strokeDashoffset = L;
        grow(e, L, Math.max(250, L / 120 * 1000));
        k++; setTimeout(step, Math.max(250, L / 120 * 1000) + 120);
      };
      step();
    };
  }

  return { load, viewer, pad, quiz, _judge: judge, _resample: resample };
})();
