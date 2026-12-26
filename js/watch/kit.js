// Kaizen watch mode, part 1: the print shop. Brushes, skies, trees, roofs and people on a canvas.
// Only loaded when the page is opened with ?watch=1. Nothing here touches the game itself.
'use strict';
window.KW = window.KW || {};
{
  const INK = '#161a2c', PAPER = '#f4e4c1', CREAM = '#fbf3df', VERM = '#d5362a', INDIGO = '#1c3f73', GOLD = '#d9a441';
  const TAU = Math.PI * 2;
  const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => { t = clamp(t); return t * t * (3 - 2 * t); };
  const out = t => { t = clamp(t); return 1 - Math.pow(1 - t, 3); };
  const inn = t => { t = clamp(t); return t * t * t; };
  const back = t => { t = clamp(t); const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  function rng(seed) {
    let t = seed >>> 0;
    return () => { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; };
  }
  const hash = s => { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const h1 = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

  // ---- colour ----
  const hexCache = new Map();
  function rgb(h) {
    let v = hexCache.get(h);
    if (!v) { let s = h.slice(1); if (s.length === 3) s = [...s].map(c => c + c).join(''); v = [0, 2, 4].map(i => parseInt(s.substr(i, 2), 16)); hexCache.set(h, v); }
    return v;
  }
  const css = c => '#' + c.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return css(A.map((v, i) => lerp(v, B[i], t))); };
  const rgba = (h, a) => { const c = rgb(h); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };
  function tint(to, t, opt = {}) {
    const memo = new Map();
    return c => {
      let v = memo.get(c); if (v) return v;
      let k = rgb(c).slice();
      const lum = k[0] * .3 + k[1] * .59 + k[2] * .11;
      const red = k[0] > 130 && k[0] > k[1] * 1.75 && k[0] > k[2] * 1.75;
      if (opt.sumi && !red) { const w = opt.warm || [1.03, 1, .93]; const L = clamp((lum - 112) * 1.2 + 132, 0, 251); k = w.map(m => L * m); }
      if (opt.sat) k = k.map(x => lum + (x - lum) * opt.sat);
      const B = rgb(to), tt = opt.keep && lum > 190 ? t * .5 : t;
      v = css(k.map((x, i) => lerp(x, B[i], tt)));
      memo.set(c, v); return v;
    };
  }
  const GRADES = {
    day: tint('#f4e4c1', .02), dawn: tint('#f2b48a', .12), dusk: tint('#b8557a', .13), night: tint('#152a58', .33, { keep: 1 }),
    storm: tint('#1b2f55', .3), snow: tint('#aab6c4', .2), autumn: tint('#f0a050', .08), rain: tint('#2c4a68', .24),
    festival: tint('#ff5a3c', .05, { sat: 1.35 }), sumi: tint('#efe6d2', .05, { sumi: 1 }), plain: c => c,
  };
  const SKIES = {
    dawn: ['#22406f', '#6f93ad', '#f3dcb4', '#f1a07a', '#f6d3a4'], day: ['#164a87', '#5f9fbd', '#cfe0d2', '#f5e8c8', '#f5e8c8'],
    dusk: ['#1b2653', '#5c3f70', '#c8566a', '#f28a54', '#f8cd8c'], night: ['#0a1030', '#152250', '#283f78', '#5a5f94', '#b08a9a'],
    storm: ['#0f1733', '#1c2c55', '#2f4a72', '#56728a', '#e08a68'], snow: ['#4b617d', '#8398ab', '#c3ccd0', '#e9e4d6', '#efe7d6'],
    autumn: ['#3a2c5a', '#a34a55', '#ea8a4e', '#f7c680', '#f9e2ad'], rain: ['#1c3352', '#3b5c78', '#7d99a4', '#c8cdbf', '#dcd3bb'],
    festival: ['#1a0f3c', '#4a1d5e', '#a02a5a', '#e8543c', '#f7a14a'],
  };

  // ---- the pen ----
  class Pen {
    constructor(ctx, grade) { this.c = ctx; this.g = grade || GRADES.plain; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; }
    col(c) { return typeof c === 'string' && c[0] === '#' ? this.g(c) : c; }
    grad(x0, y0, x1, y1, stops) { const g = this.c.createLinearGradient(x0, y0, x1, y1); stops.forEach((s, i) => { const [o, c, a] = Array.isArray(s) ? s : [i / (stops.length - 1), s]; g.addColorStop(o, a == null ? this.col(c) : rgba(this.g(c), a)); }); return g; }
    glow(x, y, r, c, a = 1) { const g = this.c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(c, a)); g.addColorStop(.35, rgba(c, a * .42)); g.addColorStop(1, rgba(c, 0)); this.c.fillStyle = g; this.c.fillRect(x - r, y - r, r * 2, r * 2); }
    shape(fn, fill, lw = 4, ink = INK) {
      const c = this.c; c.beginPath(); fn(c);
      if (fill) { c.fillStyle = this.col(fill); c.fill(); }
      if (lw) { c.strokeStyle = this.col(ink); c.lineWidth = lw; c.stroke(); }
    }
    line(fn, lw = 3, ink = INK) { this.shape(fn, null, lw, ink); }
    rect(x, y, w, h, fill, lw = 4, ink) { this.shape(c => c.rect(x, y, w, h), fill, lw, ink); }
    rrect(x, y, w, h, r, fill, lw = 4, ink) { this.shape(c => rr(c, x, y, w, h, r), fill, lw, ink); }
    circ(x, y, r, fill, lw = 4, ink) { this.shape(c => c.arc(x, y, Math.max(0, r), 0, TAU), fill, lw, ink); }
    ell(x, y, a, b, rot, fill, lw = 4, ink) { this.shape(c => c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU), fill, lw, ink); }
    // several shapes drawn as one, with a single outline
    union(list, fill, lw = 4, ink = INK) {
      const c = this.c;
      if (lw) { c.strokeStyle = this.col(ink); c.lineWidth = lw * 2; list.forEach(f => { c.beginPath(); f(c); c.stroke(); }); }
      c.fillStyle = this.col(fill); list.forEach(f => { c.beginPath(); f(c); c.fill(); });
    }
    // a tapered brush stroke through the points
    brush(pts, w, ink = INK, a = .15, b = .1) {
      const s = smooth(pts, 7), n = s.length; this.shape(c => ribbon(c, s.map((p, i) => { const t = i / (n - 1); const k = Math.min(1, a + t * 4) * Math.min(1, b + (1 - t) * 2.2); return [p[0], p[1], w * .5 * k]; })), ink, 0);
    }
    tube(pts, fill, lw = 4, ink) { this.shape(tube(pts), fill, lw, ink); }
    clip(fn, inner) { const c = this.c; c.save(); c.beginPath(); fn(c); c.clip(); inner(this); c.restore(); }
    at(x, y, s, r, inner, sy) { const c = this.c; c.save(); c.translate(x, y); if (r) c.rotate(r); c.scale(s, sy == null ? s : sy); inner(this); c.restore(); }
    text(t, x, y, size, col = INK, opt = {}) {
      const c = this.c; c.font = `${opt.w || 700} ${size}px ${opt.font || KW.FONT}`; c.textAlign = opt.align || 'center'; c.textBaseline = opt.base || 'middle';
      if (opt.stroke) { c.strokeStyle = this.col(opt.stroke); c.lineWidth = opt.sw || size * .16; c.strokeText(t, x, y); }
      c.fillStyle = this.col(col); c.fillText(t, x, y);
    }
    vtext(t, x, y, size, col, gap = 1.06, opt = {}) { [...t].forEach((ch, i) => this.text(ch, x, y + i * size * gap, size, col, opt)); }
  }
  KW.FONT = '"Hiragino Mincho ProN","Yu Mincho","Iowan Old Style","Palatino Linotype",Georgia,serif';
  function rr(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  // Catmull-Rom through points with any number of channels
  function smooth(p, step = 6) {
    if (p.length < 3) step = Math.max(step, 4);
    const o = [];
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c;
      for (let k = 0; k < step; k++) { const t = k / step, t2 = t * t, t3 = t2 * t; o.push(b.map((_, j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3))); }
    }
    o.push(p[p.length - 1].slice()); return o;
  }
  function ribbon(c, s, caps) {
    const L = [], R = [], n = s.length;
    for (let i = 0; i < n; i++) {
      const a = s[Math.max(0, i - 1)], b = s[Math.min(n - 1, i + 1)]; let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
      const r = Math.max(0, s[i][2]); L.push([s[i][0] - dy * r, s[i][1] + dx * r]); R.push([s[i][0] + dy * r, s[i][1] - dx * r]);
    }
c.moveTo(L[0][0], L[0][1]); for (let i = 1; i < n; i++) c.lineTo(L[i][0], L[i][1]);
    if (caps) { const e = s[n - 1], d = s[n - 2], a = Math.atan2(e[1] - d[1], e[0] - d[0]); c.arc(e[0], e[1], Math.max(0, e[2]), a + Math.PI / 2, a - Math.PI / 2, true); }
    for (let i = n - 1; i >= 0; i--) c.lineTo(R[i][0], R[i][1]);
    if (caps) { const e = s[0], d = s[1], a = Math.atan2(d[1] - e[1], d[0] - e[0]); c.arc(e[0], e[1], Math.max(0, e[2]), a - Math.PI / 2, a + Math.PI / 2, true); }
    c.closePath();
  }
  // an organic body: [x, y, radius] points, round ends
  function tube(pts) {
    const s = smooth(pts, 6);
    return c => ribbon(c, s, true);
  }
  const poly = pts => c => { pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); };
  const blob = pts => { const s = smooth([...pts, pts[0], pts[1], pts[2]], 7).slice(0); const n = pts.length * 7; const q = smooth([pts[pts.length - 1], ...pts, pts[0], pts[1]], 7).slice(7, 7 + n + 1); return c => { q.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); }; };

  function canvas(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }

  // ---- paper and wood grain, one tile each ----
  let grainTile = null, washi = null;
  function grain() {
    if (grainTile) return grainTile;
    const S = 512, cv = canvas(S, S), c = cv.getContext('2d'), r = rng(9);
    for (let i = 0; i < 900; i++) {
      const y = r() * S, x = r() * S, w = 60 + r() * 380, a = .02 + r() * .045; c.strokeStyle = r() < .5 ? `rgba(20,14,30,${a})` : `rgba(255,244,214,${a * 1.2})`; c.lineWidth = .6 + r() * 1.6;
      for (const o of [0, -S]) { c.beginPath(); c.moveTo(x + o, y); c.bezierCurveTo(x + o + w * .3, y + r() * 5 - 2, x + o + w * .6, y + r() * 5 - 2, x + o + w, y); c.stroke(); }
    }
    for (let i = 0; i < 5200; i++) { c.fillStyle = r() < .55 ? `rgba(255,246,220,${.05 + r() * .22})` : `rgba(20,16,36,${.04 + r() * .13})`; const q = .6 + r() * 1.5; c.fillRect(r() * S, r() * S, q, q); }
    return grainTile = cv;
  }
  function paperTile() {
    if (washi) return washi;
    const S = 512, cv = canvas(S, S), c = cv.getContext('2d'), r = rng(21);
    c.fillStyle = '#fff'; c.fillRect(0, 0, S, S);
    for (let i = 0; i < 260; i++) { const x = r() * S, y = r() * S, q = 20 + r() * 70; for (const [ox, oy] of [[0, 0], [S, 0], [0, S], [-S, 0], [0, -S]]) { const g = c.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, q); const a = .02 + r() * .035; g.addColorStop(0, `rgba(150,110,60,${a})`); g.addColorStop(1, 'rgba(150,110,60,0)'); c.fillStyle = g; c.fillRect(x + ox - q, y + oy - q, q * 2, q * 2); } }
    for (let i = 0; i < 420; i++) { c.strokeStyle = `rgba(110,80,50,${.05 + r() * .1})`; c.lineWidth = .5 + r() * .7; const x = r() * S, y = r() * S, a = r() * TAU, l = 8 + r() * 30; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l * .5 + r() * 8, y + Math.sin(a) * l * .5, x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); }
    return washi = cv;
  }
  function texture(ctx, w, h, a = .8) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-atop'; ctx.globalAlpha = a; ctx.fillStyle = ctx.createPattern(grain(), 'repeat'); ctx.fillRect(0, 0, w, h); ctx.restore(); }

  // ================= things to draw =================
  const T = {};
  T.sky = (p, tod, W, H = 1080) => {
    const s = SKIES[tod] || SKIES.day, g = p.c.createLinearGradient(0, 0, 0, H);
    [0, .2, .46, .68, .8].forEach((o, i) => g.addColorStop(o, p.g === GRADES.sumi ? GRADES.sumi(s[i]) : s[i]));
    p.c.fillStyle = g; p.c.fillRect(0, 0, W, H);
    const b = p.c.createLinearGradient(0, 0, 0, 170); b.addColorStop(0, 'rgba(8,12,34,.75)'); b.addColorStop(1, 'rgba(8,12,34,0)'); p.c.fillStyle = b; p.c.fillRect(0, 0, W, 170);
  };
  T.stars = (p, r, W, n = 160) => { for (let i = 0; i < n; i++) { p.c.fillStyle = `rgba(255,240,205,${.3 + r() * .6})`; const q = 1 + r() * r() * 4; p.c.beginPath(); p.c.arc(r() * W, r() * 520, q, 0, TAU); p.c.fill(); } };
  T.kasumi = (p, r, x, y, w, rows, h, fill = CREAM, lw = 3, ink = INK, alpha = 1) => {
    const L = []; let cx = x;
    for (let i = 0; i < rows; i++) { const ww = w * (.55 + r() * .45), xx = cx + (r() - .5) * w * .5; L.push(c => rr(c, xx, y + i * h * .82, ww, h, h / 2)); }
    p.c.save(); p.c.globalAlpha *= alpha; p.union(L, fill, lw, ink); p.c.restore();
  };
  T.mist = (p, y, h, c, a = .9, W = 2700) => { const g = p.c.createLinearGradient(0, y, 0, y + h); const k = p.col(c); g.addColorStop(0, rgba(k, 0)); g.addColorStop(.7, rgba(k, a)); g.addColorStop(1, rgba(k, a)); p.c.fillStyle = g; p.c.fillRect(0, y, W, h); };
  // a scalloped storm cloud with combed rings
  T.cloud = (p, r, x, y, s, fill = '#27406e', edge = '#f0dcb0', n = 9) => {
    const C = []; for (let i = 0; i < n; i++) { const t = i / (n - 1), a = Math.PI * t; C.push([x - Math.cos(a) * s * (1.1 + r() * .2), y - Math.sin(a) * s * .32 * (.8 + r() * .5), s * (.2 + r() * .13 + Math.sin(a) * .16)]); }
    C.push([x, y, s * .4]);
    p.union(C.map(q => c => c.arc(q[0], q[1], q[2], 0, TAU)), edge, 5); C.forEach(q => { const g = p.grad(0, q[1] - q[2], 0, q[1] + q[2], [mix(fill, '#0b1230', .35), fill]); p.shape(c => c.arc(q[0], q[1], Math.max(1, q[2] - 8), 0, TAU), g, 0); });
    C.slice(0, -1).forEach(q => { for (let k = 1; k < 7; k++) { const rad = q[2] - 8 - k * q[2] * .13; if (rad > 6) p.shape(c => c.arc(q[0], q[1], rad, Math.PI * .1 + k * .1, Math.PI * 1.02 - k * .05), null, 2, edge === '#f0dcb0' ? '#6f8bb0' : edge); } });
  };
  T.ridge = (p, r, y, amp, c1, c2, o = {}) => {
    const W = o.W || 2700, P = [], ph = [r() * 9, r() * 9, r() * 9, r() * 9]; let top = 1e9;
    for (let x = -20; x <= W + 20; x += 18) { const n = Math.sin(x * .0021 + ph[0]) * .5 + Math.sin(x * .0053 + ph[1]) * .28 + Math.abs(Math.sin(x * .0119 + ph[2])) * .2 + Math.sin(x * .031 + ph[3]) * .05 + (r() - .5) * .05; const yy = y - (n * .5 + .5) * amp; P.push([x, yy]); top = Math.min(top, yy); }
    p.shape(c => { c.moveTo(-20, y + 400); P.forEach(q => c.lineTo(q[0], q[1])); c.lineTo(W + 20, y + 400); c.closePath(); }, p.grad(0, top, 0, y + (o.fade || 60), [c1, [.6, mix(c1, c2, .55)], [1, c2]]), 0);
    p.line(c => P.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])), o.lw == null ? 3 : o.lw);
    if (o.hatch !== 0) for (let i = 2; i < P.length - 2; i += 2) { const q = P[i], l = 20 + r() * amp * .28; p.c.globalAlpha = .28; p.line(c => { c.moveTo(q[0], q[1] + 8); c.quadraticCurveTo(q[0] + (r() - .5) * 18, q[1] + l * .5, q[0] + (r() - .5) * 26, q[1] + l); }, 2); p.c.globalAlpha = 1; }
    if (o.trees) for (let i = 0; i < P.length; i++) { const q = P[i]; for (let k = 0; k < 2; k++) { const h = 12 + r() * 22, xx = q[0] + r() * 16; p.shape(poly([[xx - h * .32, q[1] + 6], [xx, q[1] - h], [xx + h * .32, q[1] + 6]]), mix(c1, INK, .3), 0); } }
    return P;
  };
  T.fuji = (p, cx, base, w, h, c1 = '#23487f', c2 = '#b9c4c0', snow = CREAM) => {
    const t = base - h, k = w * .035;
    const sil = c => { c.moveTo(cx - w / 2, base); c.bezierCurveTo(cx - w * .28, base - h * .16, cx - w * .13, base - h * .62, cx - k, t + 2); c.lineTo(cx - k * .3, t - 5); c.lineTo(cx + k * .3, t + 3); c.lineTo(cx + k, t - 2); c.bezierCurveTo(cx + w * .13, base - h * .62, cx + w * .28, base - h * .16, cx + w / 2, base); c.closePath(); };
    p.shape(sil, p.grad(0, t, 0, base, [c1, [.55, mix(c1, c2, .3)], [1, c2]]), 0);
    p.clip(sil, () => {
      const r = rng(5), L = [[cx - w, t - 20], [cx + w, t - 20]], n = 15, lim = h * .3;
      for (let i = n; i >= 0; i--) { const a = i / n, x = cx - w * .16 + a * w * .32; L.push([x, t + lim * (i % 2 ? .62 : 1.12) * (.8 + r() * .5)]); }
      p.shape(poly(L), snow, 3);
      p.c.globalAlpha = .4; for (let i = 0; i < 26; i++) { const a = i / 25 * 2 - 1, y0 = t + h * (.34 + r() * .2); p.line(c => { c.moveTo(cx + a * w * .14, y0); c.quadraticCurveTo(cx + a * w * .22, y0 + h * .2, cx + a * w * (.3 + r() * .1), y0 + h * (.3 + r() * .2)); }, 2, c1); } p.c.globalAlpha = 1;
    });
    p.line(c => { c.moveTo(cx - w / 2, base); c.bezierCurveTo(cx - w * .28, base - h * .16, cx - w * .13, base - h * .62, cx - k, t + 2); c.lineTo(cx - k * .3, t - 5); c.lineTo(cx + k * .3, t + 3); c.lineTo(cx + k, t - 2); c.bezierCurveTo(cx + w * .13, base - h * .62, cx + w * .28, base - h * .16, cx + w / 2, base); }, 4);
  };
  T.tower = (p, r, x, base, w, h, o = {}) => {
    const body = o.body || '#4d6487', side = mix(body, INK, .38), sw = w * (o.side == null ? .24 : o.side), y = base - h, top = o.top || ['flat', 'step', 'slant', 'curve', 'mast'][r() * 5 | 0], lit = o.lit == null ? .35 : o.lit, wc = o.win || '#f7d988';
    const f = c => { c.moveTo(x, base); c.lineTo(x, y); if (top === 'slant') { c.lineTo(x + w * .7, y - w * .4); c.lineTo(x + w, y - w * .15); } else if (top === 'curve') c.quadraticCurveTo(x + w * .5, y - w * .55, x + w, y); else if (top === 'dome') { c.lineTo(x + w * .1, y); c.bezierCurveTo(x + w * .1, y - w * .7, x + w * .9, y - w * .7, x + w * .9, y); c.lineTo(x + w, y); } else c.lineTo(x + w, y); c.lineTo(x + w, base); c.closePath(); };
    if (top === 'step') { p.rect(x + w * .2, y - 26, w * .5, 28, body); p.rect(x + w * .32, y - 44, w * .2, 20, side); }
    if (top === 'mast') { p.rect(x + w * .3, y - 16, w * .36, 18, side); p.line(c => { c.moveTo(x + w * .48, y - 16); c.lineTo(x + w * .48, y - 90 - r() * 60); }, 4); p.circ(x + w * .48, y - 92, 5, VERM, 0); }
    p.shape(f, p.grad(0, y, 0, base, [body, [.75, body], [1, o.foot || mix(body, '#d9c8a8', .5)]]), 0);
    p.clip(f, () => {
      p.rect(x + w - sw, y - w, sw, h + w, rgba(p.g(side), .8), 0);
      const pat = o.pat || ['grid', 'vert', 'horiz'][r() * 3 | 0], gx = pat === 'vert' ? 13 : 20, gy = pat === 'horiz' ? 21 : 26;
      if (pat === 'horiz') for (let yy = y + 14; yy < base; yy += gy) p.rect(x + 7, yy, w - 14, 10, mix(body, INK, .3), 0);
      if (pat === 'vert') for (let xx = x + 8; xx < x + w; xx += gx) p.rect(xx, y + 10, 4, h, mix(body, INK, .25), 0);
      for (let yy = y + 14; yy < base - 20; yy += gy) for (let xx = x + 9; xx < x + w - 12; xx += gx) { const q = r(); if (q < lit) p.rect(xx, yy, 9, 13, xx > x + w - sw ? mix(wc, '#c06a3a', .3) : wc, 0); else if (pat === 'grid' && q < .85) p.rect(xx, yy, 9, 13, mix(body, INK, .36), 0); }
    });
    p.shape(f, null, 4);
    p.line(c => { c.moveTo(x + w - sw, y); c.lineTo(x + w - sw, base); }, 2.5);
  };
  // a run of towers, taller at the edges so the middle stays open
  T.city = (p, r, x0, x1, base, hMin, hMax, o = {}) => { let x = x0; while (x < x1) { const w = 70 + r() * 90, m = o.valley ? .45 + .55 * Math.pow(Math.abs((x - (x0 + x1) / 2) / ((x1 - x0) / 2)), .8) : 1; T.tower(p, r, x, base, w, (hMin + r() * (hMax - hMin)) * m, Object.assign({}, o, { body: (o.cols || ['#4d6487', '#3f5578', '#5d6f8a', '#6f7f92'])[r() * (o.cols ? o.cols.length : 4) | 0] })); x += w * (.8 + r() * .5); } };
  T.roof = (p, cx, y, w, h, c = '#33445e', o = {}) => {
    const k = o.k == null ? .24 : o.k, up = h * .16;
    p.shape(q => { q.moveTo(cx - w / 2, y - up + 4); q.quadraticCurveTo(cx - w * .3, y + 14, cx, y + 14); q.quadraticCurveTo(cx + w * .3, y + 14, cx + w / 2, y - up + 4); q.lineTo(cx + w / 2 - 14, y + 20); q.quadraticCurveTo(cx, y + 34, cx - w / 2 + 14, y + 20); q.closePath(); }, o.under || '#8a4a34', 3);
    const f = q => { q.moveTo(cx - w / 2, y - up); q.bezierCurveTo(cx - w * .36, y - h * .08, cx - w * (k + .04), y - h * .5, cx - w * k, y - h); q.lineTo(cx + w * k, y - h); q.bezierCurveTo(cx + w * (k + .04), y - h * .5, cx + w * .36, y - h * .08, cx + w / 2, y - up); q.quadraticCurveTo(cx + w * .3, y + 12, cx, y + 12); q.quadraticCurveTo(cx - w * .3, y + 12, cx - w / 2, y - up); };
    p.shape(f, p.grad(0, y - h, 0, y + 12, [mix(c, INK, .3), c]), 4);
    p.clip(f, () => { const n = Math.max(6, Math.round(w / 26)); p.c.globalAlpha = .5; for (let i = -n; i <= n; i++) { const a = i / n; p.line(q => { q.moveTo(cx + a * w * k, y - h); q.quadraticCurveTo(cx + a * w * (k + .06), y - h * .35, cx + a * w * .52, y + 14); }, 2.4); } for (let j = 1; j < 4; j++) p.line(q => { const yy = y - h + h * j / 4; q.moveTo(cx - w / 2, yy - 6); q.quadraticCurveTo(cx, yy + 12, cx + w / 2, yy - 6); }, 1.4, mix(c, CREAM, .4)); p.c.globalAlpha = 1; });
    p.rrect(cx - w * k - 10, y - h - 13, w * k * 2 + 20, 17, 7, mix(c, INK, .2), 4);
    if (o.orn !== 0) for (const s of [-1, 1]) p.shape(q => { const x = cx + s * (w * k + 6); q.moveTo(x, y - h + 4); q.quadraticCurveTo(x + s * 26, y - h - 8, x + s * 10, y - h - 38); q.quadraticCurveTo(x - s * 2, y - h - 20, x - s * 10, y - h - 12); q.closePath(); }, o.orn || mix(c, INK, .2), 3);
  };
  T.lantern = (p, x, y, s, c = VERM, ch = '', lights) => {
    p.line(q => { q.moveTo(x, y - s * 1.35); q.lineTo(x, y - s * .9); }, 3);
    p.shape(q => { q.moveTo(x - s * .42, y - s * .84); q.bezierCurveTo(x - s * .95, y - s * .5, x - s * .95, y + s * .5, x - s * .42, y + s * .84); q.lineTo(x + s * .42, y + s * .84); q.bezierCurveTo(x + s * .95, y + s * .5, x + s * .95, y - s * .5, x + s * .42, y - s * .84); q.closePath(); }, p.grad(x - s, 0, x + s, 0, [mix(c, INK, .25), [.4, mix(c, '#ffd48a', .35)], [1, mix(c, INK, .2)]]), Math.max(2, s * .07));
    p.c.globalAlpha = .45; for (let i = -3; i <= 3; i++) p.line(q => { const yy = y + i * s * .22, ww = s * .8 * Math.sqrt(1 - Math.pow(i / 5, 2)); q.moveTo(x - ww, yy); q.quadraticCurveTo(x, yy + s * .07, x + ww, yy); }, 1.6); p.c.globalAlpha = 1;
    p.rect(x - s * .45, y - s * .98, s * .9, s * .16, INK, 0); p.rect(x - s * .45, y + s * .82, s * .9, s * .16, INK, 0);
    if (ch) p.vtext(ch, x, y - (ch.length - 1) * s * .32, s * (ch.length > 1 ? .6 : .8), c === VERM ? INK : INK, 1.05, { w: 800 });
    if (lights) lights.push([x, y, s * 3.2, '#ffb056']);
  };
  T.string = (p, x0, y0, x1, y1, n, s, cols, sag = 60, lights, ch) => {
    p.line(c => { c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag * 2, x1, y1); }, 3);
    for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = lerp(x0, x1, t), y = (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * ((y0 + y1) / 2 + sag * 2) + t * t * y1; T.lantern(p, x, y + s * 1.3, s, cols[i % cols.length], ch ? ch[i % ch.length] : '', lights); }
  };
  T.house = (p, r, x, base, w, h, o = {}) => {
    const wall = o.wall || ['#b98f62', '#8c6a4c', '#d8bd8c', '#a87b55'][r() * 4 | 0], wood = '#4a3228', lit = o.lit;
    p.rect(x, base - h, w, h, p.grad(0, base - h, 0, base, [mix(wall, INK, .22), wall]), 4);
    const n = Math.max(2, Math.round(w / 90)), bw = w / n, two = h > 170;
    const win = (wx, wy, ww, wh) => { p.rect(wx, wy, ww, wh, lit ? '#ffd27a' : mix('#e9d9b2', wall, .3), 3, wood); if (lit && o.lights && r() < .5) o.lights.push([wx + ww / 2, wy + wh / 2, 120, '#ffb45a']); for (let i = 1; i < 5; i++) p.line(c => { c.moveTo(wx + ww * i / 5, wy); c.lineTo(wx + ww * i / 5, wy + wh); }, 2, wood); p.line(c => { c.moveTo(wx, wy + wh / 2); c.lineTo(wx + ww, wy + wh / 2); }, 2, wood); };
    for (let i = 0; i < n; i++) { if (two) win(x + i * bw + bw * .14, base - h + h * .1, bw * .72, h * .22); if (i === (o.door == null ? n >> 1 : o.door)) { p.rect(x + i * bw + bw * .1, base - h * .5, bw * .8, h * .5, lit ? '#f3b45e' : '#3a2a2a', 3); T.noren(p, x + i * bw + bw * .06, base - h * .5, bw * .88, h * .19, o.noren || [INDIGO, VERM, '#3f7d5a', '#7a3a5a'][r() * 4 | 0], o.sign || ['茶', '本', '酒', '米', '花', '湯'][r() * 6 | 0]); } else win(x + i * bw + bw * .12, base - h * .46, bw * .76, h * .32); }
    if (two) T.roof(p, x + w / 2, base - h * .55, w * 1.1, h * .09, o.roof || '#3b4a60', { k: .46, orn: 0 });
    T.roof(p, x + w / 2, base - h, w * 1.2, h * (o.rh || .3), o.roof || '#3b4a60', { k: .36, orn: o.orn || 0 });
  };
  T.noren = (p, x, y, w, h, c, ch) => { const n = 3; for (let i = 0; i < n; i++) p.shape(q => { const a = x + i * w / n; q.moveTo(a, y); q.lineTo(a + w / n - 2, y); q.lineTo(a + w / n - 2, y + h); q.quadraticCurveTo(a + w / n / 2, y + h * 1.12, a, y + h); q.closePath(); }, c, 2.5); if (ch) p.text(ch, x + w / 2, y + h * .54, h * .72, CREAM, { w: 800 }); };
  T.pagoda = (p, cx, base, w, n = 5, o = {}) => {
    const c = o.c || '#b8392c', rc = o.roof || '#33505a'; let y = base; const lh = w * .3;
    p.rect(cx - w * .5, base - 16, w, 18, '#b9b19c', 4);
    for (let i = 0; i < n; i++) { const ww = w * (1 - i * .1), bw = ww * .56, H = lh * (1 - i * .06); p.rect(cx - bw / 2, y - H, bw, H, '#efe0bd', 4); for (let k = 0; k < 4; k++) p.rect(cx - bw / 2 + k * (bw - 12) / 3, y - H, 12, H, c, 2.5); p.rect(cx - bw * .17, y - H * .7, bw * .34, H * .7, o.lit ? '#ffc96a' : mix(c, INK, .4), 2.5); if (o.lit && o.lights) o.lights.push([cx, y - H * .4, 130, '#ffb050']); p.rect(cx - bw * .56, y - H * .24, bw * 1.12, 7, c, 2); T.roof(p, cx, y - H, ww, H * .52, rc, { k: .2, orn: 0, under: c }); y -= H + H * .42; }
    p.line(q => { q.moveTo(cx, y + lh * .2); q.lineTo(cx, y - w * .42); }, 6); for (let i = 0; i < 7; i++) p.ell(cx, y - i * w * .046, w * .05 * (1 - i * .07), 5, 0, GOLD, 2.5); p.circ(cx, y - w * .42, 8, GOLD, 3);
    return y;
  };
  T.castle = (p, cx, base, w) => { p.shape(q => { q.moveTo(cx - w * .62, base); q.quadraticCurveTo(cx - w * .5, base - w * .12, cx - w * .47, base - w * .3); q.lineTo(cx + w * .47, base - w * .3); q.quadraticCurveTo(cx + w * .5, base - w * .12, cx + w * .62, base); q.closePath(); }, '#a7a294', 5); const r = rng(3); for (let i = 0; i < 46; i++) { const y = base - r() * w * .27, x = cx + (r() - .5) * w * .94; p.rrect(x - 13, y - 9, 20 + r() * 16, 13 + r() * 6, 5, '#b9b4a4', 2, '#6f6a60'); } let y = base - w * .3; [[.86, .2], [.66, .17], [.46, .15]].forEach(([k, h], i) => { p.rect(cx - w * k / 2, y - w * h, w * k, w * h, '#fbf3df', 5); for (let j = 0; j < 6 - i; j++) p.rect(cx - w * k * .4 + j * w * k * .8 / (5 - i || 1) - 7, y - w * h * .62, 14, w * h * .34, '#2c3448', 0); T.roof(p, cx, y - w * h, w * k * 1.32, w * .13, '#3d5a63', { k: .3, orn: i === 2 ? GOLD : 0, under: '#e9dcc0' }); if (i < 2) T.roof(p, cx, y - w * h - w * .005, w * k * .5, w * .15, '#3d5a63', { k: .02, orn: 0, under: '#e9dcc0' }); y -= w * h + w * .1; }); };
  T.torii = (p, cx, base, w, h, c = VERM) => {
    for (const s of [-1, 1]) { p.shape(poly([[cx + s * w * .36 - 17, base], [cx + s * w * .33 - 14, base - h], [cx + s * w * .33 + 14, base - h], [cx + s * w * .36 + 17, base]]), p.grad(cx + s * w * .34 - 16, 0, cx + s * w * .34 + 16, 0, [mix(c, '#ffb08a', .25), [.5, c], [1, mix(c, INK, .35)]]), 4); p.rect(cx + s * w * .36 - 21, base - 28, 42, 30, INK, 3); }
    p.rect(cx - w * .43, base - h * .76, w * .86, h * .07, c, 4); p.rect(cx - 16, base - h * .93, 32, h * .19, c, 4);
    p.shape(q => { q.moveTo(cx - w * .56, base - h * 1.09); q.quadraticCurveTo(cx, base - h * .97, cx + w * .56, base - h * 1.09); q.lineTo(cx + w * .53, base - h * .95); q.quadraticCurveTo(cx, base - h * .88, cx - w * .53, base - h * .95); q.closePath(); }, c, 4);
    p.shape(q => { q.moveTo(cx - w * .6, base - h * 1.15); q.quadraticCurveTo(cx, base - h * 1.01, cx + w * .6, base - h * 1.15); q.lineTo(cx + w * .57, base - h * 1.07); q.quadraticCurveTo(cx, base - h * .95, cx - w * .57, base - h * 1.07); q.closePath(); }, '#232a3e', 4);
  };
  T.pine = (p, r, x, y, s, o = {}) => {
    const d = o.dir || (r() < .5 ? -1 : 1), g = o.c || '#1f5a4c', H = s;
    const tr = [[x, y], [x + d * s * .08, y - H * .25], [x - d * s * .06, y - H * .5], [x + d * s * .12, y - H * .75], [x + d * s * .02, y - H]];
    const br = [[1, -.34, .38], [2, .5, .3], [2, -.55, .34], [3, .6, .3], [3, -.42, .26], [4, .05, .3]];
    p.brush(tr, s * .1, '#4a3230', 1, .35); br.forEach(b => { const q = tr[b[0]]; p.brush([q, [q[0] + d * b[1] * s * .5, q[1] - s * .06], [q[0] + d * b[1] * s, q[1] - s * .02]], s * .04, '#4a3230', 1, .3); });
    br.forEach(b => { const q = tr[b[0]], cx = q[0] + d * b[1] * s, cy = q[1] - s * .06, w = b[2] * s, L = [], n = 7; for (let i = 0; i < n; i++) { const t = i / (n - 1) * 2 - 1; L.push([cx + t * w * .72, cy - Math.cos(t * 1.4) * w * .16, w * (.24 - Math.abs(t) * .09)]); } p.union(L.map(k => c => c.arc(k[0], k[1], k[2], 0, TAU)), g, 3.4); L.forEach(k => { p.c.globalAlpha = .75; for (let a = -2.7; a < -.4; a += .3) p.line(c => { c.moveTo(k[0] + Math.cos(a) * k[2] * .25, k[1] + Math.sin(a) * k[2] * .25); c.lineTo(k[0] + Math.cos(a) * k[2] * .86, k[1] + Math.sin(a) * k[2] * .86); }, 1.8, mix(g, '#b9d8a0', .5)); p.c.globalAlpha = 1; }); });
  };
  const LEAF = { cherry: ['#e58fa6', '#f4b8c4', '#fbdde0'], maple: ['#a82c22', '#dc4a2a', '#f08a3a'], plum: ['#b8335a', '#e0607a', '#f6a8b4'], green: ['#2b6a4c', '#4a8f5c', '#8cba72'], snow: ['#9fb0c0', '#e6e6e0', '#fdfbf4'], ginkgo: ['#c08a1c', '#e6b43a', '#f8da78'] };
  const dotCache = new Map();
  function dot(col) { let s = dotCache.get(col); if (!s) { s = canvas(64, 64); const c = s.getContext('2d'); c.fillStyle = col; c.beginPath(); c.arc(32, 32, 30, 0, TAU); c.fill(); if (dotCache.size > 200) dotCache.clear(); dotCache.set(col, s); } return s; }
  T.tree = (p, r, x, y, s, kind = 'cherry', o = {}) => {
    const tips = [], bark = '#3e2b33', C = LEAF[kind];
    const go = (x0, y0, a, l, w, d) => { const x1 = x0 + Math.cos(a) * l, y1 = y0 + Math.sin(a) * l, mx = (x0 + x1) / 2 + (r() - .5) * l * .4, my = (y0 + y1) / 2 + (r() - .5) * l * .25; p.brush([[x0, y0], [mx, my], [x1, y1]], w, bark, 1, .55); if (d < 3) tips.push([x1, y1, d]); if (!d) return; const n = d > 2 ? 3 : 2; for (let i = 0; i < n; i++) go(x1, y1, a + (i - (n - 1) / 2) * (.75 + r() * .25) + (r() - .5) * .35 + (o.lean || 0) * .12, l * (.66 + r() * .16), w * .6, d - 1); };
    go(x, y, -Math.PI / 2 + (o.lean || 0) * .3, s * .34, s * .11, 4);
    // blossom: many small petals, clumped, bigger trees get more of them rather than bigger ones
    const D = [], q0 = clamp(s * .017, 5, 9.5), per = Math.round(clamp(s / 24, 9, 40)); tips.forEach(t => { const sp = s * (.1 + r() * .06); for (let i = 0; i < per; i++) { const a = r() * TAU, q = Math.pow(r(), .6) * sp; D.push([t[0] + Math.cos(a) * q * 1.25, t[1] + Math.sin(a) * q * .7, q0 * (.7 + r() * .8), (Math.sin(a) + 1) / 2 * q / sp]); } });
    const c = p.c, dots = (list, k, dx, dy, col) => { const sp = dot(p.col(col)); list.forEach(d => { const q = d[2] * k * 1.0667; c.drawImage(sp, d[0] + dx - q, d[1] + dy - q, q * 2, q * 2); }); };
    dots(D, 1.32, 0, 0, mix(C[0], INK, .55)); dots(D, 1.12, 0, 0, C[0]); dots(D.filter(d => d[3] < .72), .8, -q0 * .2, -q0 * .3, C[1]); dots(D.filter((d, i) => d[3] < .4 && i % 2), .5, -q0 * .3, -q0 * .5, C[2]);
    if (kind === 'cherry' || kind === 'plum') dots(D.filter((d, i) => i % 5 === 0), .2, 0, 0, '#b8335a');
  };
  T.willow = (p, r, x, y, s) => { p.brush([[x, y], [x + s * .05, y - s * .4], [x - s * .04, y - s * .75]], s * .1, '#4a3a34', 1, .5); for (let i = 0; i < 46; i++) { const a = -Math.PI * (.06 + r() * .88), l = s * (.2 + r() * .34), x0 = x + Math.cos(a) * l, y0 = y - s * .72 + Math.sin(a) * l * .55, h = s * (.35 + r() * .45); p.brush([[x - s * .03, y - s * .74], [x0, y0 - 10], [x0 + Math.cos(a) * s * .12, y0 + h * .5], [x0 + Math.cos(a) * s * .1, y0 + h]], 7, i % 3 ? '#4f8a58' : '#86b06a', .6, .3); } };
  T.bamboo = (p, r, x, y0, y1, w, c = '#5f9a62', lean = 0) => {
    const n = Math.round((y1 - y0) / (w * 4.4)); for (let i = 0; i < n; i++) { const a = y1 - (y1 - y0) * i / n, b = y1 - (y1 - y0) * (i + 1) / n, xa = x + lean * (1 - i / n) * -1 + lean, xb = x + lean * (i + 1) / n; const xx = x + lean * i / n; p.shape(poly([[xx - w / 2, a], [xb - w * .46, b + 3], [xb + w * .46, b + 3], [xx + w / 2, a]]), p.grad(xx - w / 2, 0, xx + w / 2, 0, [mix(c, CREAM, .35), [.4, c], [1, mix(c, INK, .4)]]), 3); p.line(q => { q.moveTo(xb - w * .56, b + 2); q.lineTo(xb + w * .56, b + 2); }, 4); if (r() < .45) T.leaves(p, r, xb + (r() < .5 ? -1 : 1) * w * .5, b, 70 + r() * 40, c); }
  };
  T.leaves = (p, r, x, y, s, c = '#5f9a62') => { const d = r() < .5 ? -1 : 1; for (let i = 0; i < 5; i++) { const a = (d > 0 ? 0 : Math.PI) + (i - 2) * .38 * d + .35 * d; p.brush([[x, y], [x + Math.cos(a) * s * .5, y + Math.sin(a) * s * .5 + 4], [x + Math.cos(a) * s, y + Math.sin(a) * s + 14]], s * .19, i % 2 ? mix(c, INK, .3) : c, .25, .02); } };
  T.water = (p, r, y0, y1, c1, c2, o = {}) => {
    const W = o.W || 2700; p.rect(-10, y0, W + 20, y1 - y0, p.grad(0, y0, 0, y1, [c1, c2]), 0); p.line(c => { c.moveTo(0, y0); c.lineTo(W, y0); }, 3);
    let y = y0 + 12, st = 12; while (y < y1) { const k = (y - y0) / (y1 - y0), n = 26 - k * 14; for (let i = 0; i < n; i++) { const x = r() * W, l = 40 + k * 190 * (.5 + r()), h = 4 + k * 20; p.shape(c => { c.moveTo(x, y); c.quadraticCurveTo(x + l * .3, y - h, x + l * .52, y - h * .25); c.quadraticCurveTo(x + l * .76, y - h * .95, x + l, y); c.quadraticCurveTo(x + l * .76, y - h * .55, x + l * .52, y + h * .1); c.quadraticCurveTo(x + l * .3, y - h * .6, x, y); }, r() < .4 ? CREAM : mix(c1, CREAM, .5), 0); } y += st; st *= 1.16; }
  };
  T.wave = (p, x, y, s, c = '#1c4f86', foam = CREAM) => { // one curling wave
    p.shape(q => { q.moveTo(x - s * 1.4, y); q.bezierCurveTo(x - s * .8, y - s * .1, x - s * .55, y - s * .9, x + s * .1, y - s); q.bezierCurveTo(x + s * .5, y - s * 1.02, x + s * .62, y - s * .7, x + s * .42, y - s * .5); q.bezierCurveTo(x + s * .4, y - s * .7, x + s * .16, y - s * .72, x + s * .06, y - s * .5); q.bezierCurveTo(x - s * .04, y - s * .2, x + s * .5, y - s * .02, x + s * 1.3, y); q.closePath(); }, p.grad(0, y - s, 0, y, [mix(c, '#7fc0c8', .35), c]), 4);
    for (let i = 0; i < 5; i++) p.line(q => { q.moveTo(x - s * (1.05 - i * .16), y - s * .04); q.bezierCurveTo(x - s * (.62 - i * .1), y - s * .16, x - s * (.42 - i * .1), y - s * (.74 - i * .05), x + s * (.06 + i * .03), y - s * (.86 - i * .07)); }, 3.5, mix(c, '#cfe6dc', .55));
    const F = []; for (let i = 0; i <= 12; i++) { const t = i / 12, a = -2.5 + t * 3.3; F.push([x + s * .12 + Math.cos(a) * s * .42, y - s * .66 + Math.sin(a) * s * .36, s * (.05 + .035 * Math.sin(i * 2.1) + t * .03)]); } p.union(F.map(f => q => q.arc(f[0], f[1], f[2], 0, TAU)), foam, 3);
    for (let i = 5; i <= 12; i += 1) { const f = F[i]; p.shape(q => { q.moveTo(f[0] - 6, f[1]); q.quadraticCurveTo(f[0] + s * .1, f[1] + s * .06, f[0] + s * .05, f[1] + s * .17); q.quadraticCurveTo(f[0] + s * .02, f[1] + s * .08, f[0] - 8, f[1] + s * .07); q.closePath(); }, foam, 2.5); }
  };
  T.bridge = (p, x0, x1, y, arch, c = '#a8482f') => {
    const yy = t => y - Math.sin(Math.PI * t) * arch, N = 40, top = [], bot = []; for (let i = 0; i <= N; i++) { const t = i / N, x = lerp(x0, x1, t); top.push([x, yy(t)]); bot.unshift([x, yy(t) + 30]); }
    for (let i = 1; i < 7; i++) { const t = i / 7, x = lerp(x0, x1, t); for (const d of [-14, 14]) p.rect(x + d - 7, yy(t) + 20, 14, y + 190 - yy(t), mix(c, INK, .45), 3); p.rect(x - 34, yy(t) + 70, 68, 12, mix(c, INK, .3), 3); }
    p.shape(poly([...top, ...bot]), c, 4);
    for (let i = 0; i <= 12; i++) { const t = i / 12, x = lerp(x0, x1, t), Y = yy(t); p.rect(x - 7, Y - 76, 14, 80, c, 3); p.shape(q => { q.moveTo(x - 9, Y - 76); q.quadraticCurveTo(x, Y - 104, x + 9, Y - 76); q.closePath(); }, GOLD, 3); }
    for (const d of [62, 34]) p.shape(q => { for (let i = 0; i <= N; i++) { const t = i / N; q[i ? 'lineTo' : 'moveTo'](lerp(x0, x1, t), yy(t) - d); } }, null, 12); for (const d of [62, 34]) p.line(q => { for (let i = 0; i <= N; i++) { const t = i / N; q[i ? 'lineTo' : 'moveTo'](lerp(x0, x1, t), yy(t) - d); } }, 6, c);
  };
  T.ground = (p, r, y, c1, c2, o = {}) => { const W = o.W || 2700; p.rect(-10, y, W + 20, 1100 - y, p.grad(0, y, 0, 1080, [c1, c2]), 0); if (o.line !== 0) p.line(c => { c.moveTo(0, y); c.lineTo(W, y); }, 4); if (o.flags !== 0) { let yy = y + 14, st = 16; p.c.globalAlpha = .22; while (yy < 1080) { p.line(c => { c.moveTo(0, yy); c.lineTo(W, yy + (r() - .5) * 4); }, 2); const n = 60 - (yy - y) * .15; for (let i = 0; i < n; i++) { const x = 1350 + (i - n / 2 + r() * .5) * (50 + (yy - y) * .5); p.line(c => { c.moveTo(x, yy); c.lineTo(x + (x - 1350) * .05, yy + st); }, 2); } yy += st; st *= 1.28; } p.c.globalAlpha = 1; } };
  T.sign = (p, x, y, w, h, c, ch, lights, tc = CREAM) => { p.rrect(x, y, w, h, 6, c, 4); p.rrect(x + 6, y + 6, w - 12, h - 12, 4, null, 2, mix(c, CREAM, .6)); const n = ch.length, s = Math.min(w * .74, (h - 18) / n / 1.02); p.vtext(ch, x + w / 2, y + h / 2 - (n - 1) * s * .52, s, tc, 1.04, { w: 800 }); if (lights) lights.push([x + w / 2, y + h / 2, Math.max(w, h) * 1.15, c]); };
  T.stoneLantern = (p, x, y, s, lights) => { const c = '#9a9a8e'; p.rect(x - s * .2, y - s * .12, s * .4, s * .12, c, 3); p.shape(poly([[x - s * .07, y - s * .12], [x - s * .05, y - s * .5], [x + s * .05, y - s * .5], [x + s * .07, y - s * .12]]), c, 3); p.rect(x - s * .16, y - s * .58, s * .32, s * .09, c, 3); p.rect(x - s * .12, y - s * .78, s * .24, s * .2, '#ffc56a', 3); T.roof(p, x, y - s * .78, s * .54, s * .16, '#7d8078', { k: .14, orn: 0, under: c }); p.circ(x, y - s * .99, s * .05, c, 3); if (lights) lights.push([x, y - s * .68, s * 1.1, '#ffb45a']); };
  T.stairs = (p, x, y0, y1, w0, w1, n, c = '#a7a294') => { for (let i = 0; i < n; i++) { const t = i / n, u = (i + 1) / n, y = lerp(y0, y1, t * t * .5 + t * .5), yn = lerp(y0, y1, u * u * .5 + u * .5), w = lerp(w0, w1, t), wn = lerp(w0, w1, u); p.shape(poly([[x - w / 2, y], [x + w / 2, y], [x + wn / 2, yn], [x - wn / 2, yn]]), p.grad(0, y, 0, yn, [mix(c, CREAM, .35), [.45, c], [1, mix(c, INK, .4)]]), 3); } };
  T.boat = (p, x, y, s, o = {}) => { if (o.sail) { p.line(q => { q.moveTo(x, y - s * .1); q.lineTo(x, y - s * 1.4); }, 5); p.shape(q => { q.moveTo(x - s * .42, y - s * 1.35); q.lineTo(x + s * .42, y - s * 1.35); q.quadraticCurveTo(x + s * .56, y - s * .7, x + s * .42, y - s * .22); q.lineTo(x - s * .42, y - s * .22); q.quadraticCurveTo(x - s * .3, y - s * .7, x - s * .42, y - s * 1.35); }, CREAM, 4); for (let i = 1; i < 5; i++) p.line(q => { q.moveTo(x - s * .4 + i * s * .17, y - s * 1.34); q.quadraticCurveTo(x - s * .3 + i * s * .18, y - s * .7, x - s * .4 + i * s * .17, y - s * .23); }, 2); } p.shape(q => { q.moveTo(x - s, y - s * .22); q.quadraticCurveTo(x - s * .5, y - s * .02, x, y - s * .02); q.quadraticCurveTo(x + s * .6, y - s * .02, x + s * 1.1, y - s * .36); q.quadraticCurveTo(x + s * .8, y + s * .16, x + s * .3, y + s * .18); q.lineTo(x - s * .7, y + s * .16); q.closePath(); }, '#b98a50', 4); p.line(q => { q.moveTo(x - s * .9, y - s * .1); q.quadraticCurveTo(x, y + s * .1, x + s * .95, y - s * .2); }, 3); };
  T.latticeTower = (p, cx, base, h, lights, c = '#d9432c') => {
    const w = t => h * (.17 * Math.pow(1 - t, 2.1) + .012), Y = t => base - h * t, N = 26, W2 = '#f6ead0';
    for (const s of [-1, 1]) p.shape(q => { for (let i = 0; i <= N; i++) q[i ? 'lineTo' : 'moveTo'](cx + s * w(i / N), Y(i / N)); }, null, 15); for (const s of [-1, 1]) p.shape(q => { for (let i = 0; i <= N; i++) q[i ? 'lineTo' : 'moveTo'](cx + s * w(i / N), Y(i / N)); }, null, 9, c);
    for (let i = 0; i < N; i++) { const a = i / N, b = (i + 1) / N, k = Math.floor(i / 4) % 2 ? W2 : c; if (i < 3) continue; p.line(q => { q.moveTo(cx - w(a), Y(a)); q.lineTo(cx + w(b), Y(b)); q.moveTo(cx + w(a), Y(a)); q.lineTo(cx - w(b), Y(b)); q.moveTo(cx - w(b), Y(b)); q.lineTo(cx + w(b), Y(b)); }, 6); p.line(q => { q.moveTo(cx - w(a), Y(a)); q.lineTo(cx + w(b), Y(b)); q.moveTo(cx + w(a), Y(a)); q.lineTo(cx - w(b), Y(b)); q.moveTo(cx - w(b), Y(b)); q.lineTo(cx + w(b), Y(b)); }, 3, k); }
    p.shape(q => { q.moveTo(cx - w(0) * .8, base); q.quadraticCurveTo(cx, base - h * .2, cx + w(0) * .8, base); }, null, 9, c);
    for (const [t, ww, hh] of [[.44, 1.75, .055], [.72, 2.2, .035]]) { p.rrect(cx - w(t) * ww, Y(t) - h * hh, w(t) * ww * 2, h * hh, 5, W2, 4); for (let i = 0; i < 8; i++) p.rect(cx - w(t) * ww * .9 + i * w(t) * ww * .225, Y(t) - h * hh * .7, w(t) * ww * .15, h * hh * .4, '#ffcf6a', 0); lights && lights.push([cx, Y(t), h * .16, '#ffb24a']); }
    p.line(q => { q.moveTo(cx, Y(1)); q.lineTo(cx, Y(1.13)); }, 6); p.circ(cx, Y(1.13), 7, VERM, 3); lights && lights.push([cx, Y(1.13), 90, '#ff5a3a'], [cx, Y(.2), h * .32, '#ff7a3a']);
  };
  // people hurrying to meetings
  function walker(k, g) {
    const cv = canvas(150, 210), p = new Pen(cv.getContext('2d'), g), x = 72, y = 196, suit = ['#26324e', '#3a3348', '#24434a', '#4a2a34', '#2c2c36', '#5a4a3a'][k % 6];
    const legs = k % 2 ? 13 : -9; p.tube([[x - 6, y - 62, 9], [x - 8 - legs, y - 30, 7], [x - 12 - legs, y - 4, 6]], mix(suit, INK, .3), 3); p.tube([[x + 5, y - 62, 9], [x + 10 + legs, y - 30, 7], [x + 14 + legs, y - 4, 6]], suit, 3);
    p.shape(poly([[x - 26, y - 116], [x + 22, y - 116], [x + 20, y - 52], [x - 24, y - 52]]), suit, 3); p.shape(poly([[x + 4, y - 117], [x + 19, y - 117], [x + 14, y - 88]]), CREAM, 2); p.line(c => { c.moveTo(x + 13, y - 114); c.lineTo(x + 14, y - 88); }, 5, VERM);
    p.circ(x + 7, y - 132, 17, '#efcfa8', 3); p.shape(c => { c.arc(x + 4, y - 135, 18, Math.PI * .75, Math.PI * 1.85); c.closePath(); }, INK, 0); if (k % 3 !== 1) p.tube([[x - 5, y - 150, 5], [x + 6, y - 157, 5]], INK, 0); else p.circ(x - 6, y - 150, 9, INK, 0);
    if (k % 4 === 3) { p.shape(c => { c.moveTo(x - 60, y - 142); c.quadraticCurveTo(x - 4, y - 206, x + 58, y - 142); c.quadraticCurveTo(x, y - 156, x - 60, y - 142); }, [VERM, '#2f6a80', GOLD][k % 3], 3.5); for (let i = -2; i <= 2; i++) p.line(c => { c.moveTo(x - 1, y - 176); c.lineTo(x + i * 25, y - 148); }, 1.6); p.line(c => { c.moveTo(x, y - 176); c.lineTo(x + 24, y - 84); }, 3); }
    p.tube([[x - 8, y - 106, 8], [x - 16, y - 80, 7], [x - 20 + (k % 2) * 34, y - 58, 6]], mix(suit, CREAM, .1), 3);
    p.rrect(x - 40 + (k % 2) * 34, y - 56, 36, 25, 3, ['#6b3f24', '#8a5631', INK][k % 3], 3); return cv;
  }
  KW.walkers = g => Array.from({ length: 12 }, (_, i) => walker(i, g));

  Object.assign(KW, { INK, PAPER, CREAM, VERM, INDIGO, GOLD, TAU, clamp, lerp, ease, out, inn, back, seg, rng, hash, h1, mix, rgba, rgb, css, GRADES, SKIES, Pen, rr, smooth, ribbon, tube, poly, blob, canvas, grain, paperTile, texture, T, LEAF });
}
