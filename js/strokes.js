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

  return { load, viewer, pad };
})();
