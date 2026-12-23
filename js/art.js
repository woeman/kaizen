// Kaizen: the art, drawn in code as SVG in a woodblock-print style.
// Flat colours, thick ink outlines, bokashi (graded) skies, kasumi mist bands.
// Any picture can be replaced by a file later: see ART-SLOTS.md and js/art-ready.js.
'use strict';

const INK = '#1c1a26', PAPER = '#f3e6c8', VERM = '#c8373b', INDIGO = '#1f3c6e';
const S = `stroke="${INK}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"`;
const S2 = `stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;

// Picture slots that ChatGPT's art can fill. If a file is listed in ART_READY it is used instead.
const ART = {
  title: { file: 'title-wave.webp', w: 1080, h: 1350 },
  'bg-shibuya': { file: 'bg-shibuya.webp', w: 1080, h: 1512 },
  'bg-sugamo': { file: 'bg-sugamo.webp', w: 1080, h: 1512 },
  'bg-shinagawa': { file: 'bg-shinagawa.webp', w: 1080, h: 1512 },
  'bg-tokyo': { file: 'bg-tokyo.webp', w: 1080, h: 1512 },
  map: { file: 'map-yamanote.webp', w: 1080, h: 2000 },
  crane: { file: 'creature-crane.webp', w: 800, h: 800 },
  turtle: { file: 'creature-turtle.webp', w: 800, h: 800 },
  koi: { file: 'creature-koi.webp', w: 800, h: 800 },
  'foe-shibuya': { file: 'foe-aoki.webp', w: 800, h: 960 },
  'foe-sugamo': { file: 'foe-endo.webp', w: 800, h: 960 },
  'foe-shinagawa': { file: 'foe-kuroda.webp', w: 800, h: 960 },
  'foe-tokyo': { file: 'foe-goda.webp', w: 800, h: 960 },
  tanaka: { file: 'partner-tanaka.webp', w: 800, h: 960 },
};
function slot(id, fallback) {
  const a = ART[id];
  if (a && (window.ART_READY || []).includes(a.file)) return `<img class="art" src="art/${a.file}" alt="" draggable="false">`;
  return fallback();
}

// Shared SVG pieces: paper grain, rough edges, wave pattern.
function defs() {
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <filter id="grain" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="4"/>
    <feColorMatrix values="0 0 0 0 .35  0 0 0 0 .27  0 0 0 0 .18  0 0 0 .55 0"/>
  </filter>
  <filter id="fibre" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency=".012 .2" numOctaves="2" seed="9"/>
    <feColorMatrix values="0 0 0 0 .4  0 0 0 0 .3  0 0 0 0 .2  0 0 0 .22 0"/>
  </filter>
  <filter id="rough"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="2"/><feDisplacementMap in="SourceGraphic" scale="2.2"/></filter>
  <filter id="inkbleed"><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6"/></filter>
  <pattern id="seigaiha" width="40" height="20" patternUnits="userSpaceOnUse">
    ${[[20, 0], [0, 10], [40, 10], [20, 20]].map(([x, y]) => [20, 15, 10, 5].map((r, i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i ? 'none' : '#2a4f86'}" stroke="#fff" stroke-opacity=".38" stroke-width="1.5"/>`).join('')).join('')}
  </pattern>
  <pattern id="stones" width="36" height="20" patternUnits="userSpaceOnUse"><path d="M0 0H36M0 10H36M0 20H36M9 0V10M27 10V20" stroke="#000" stroke-opacity=".18" stroke-width="1.4"/></pattern>
  <pattern id="asanoha" width="24" height="42" patternUnits="userSpaceOnUse">
    <path d="M12 0V42M0 7L24 35M24 7L0 35M0 21H24" stroke="#000" stroke-opacity=".08" stroke-width="1"/>
  </pattern>
  <linearGradient id="topband" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${INK}" stop-opacity=".9"/><stop offset="1" stop-color="${INK}" stop-opacity="0"/></linearGradient>
  </defs></svg>`;
}

// Cubic bezier point.
function bz(a, b, c, d, t) {
  const u = 1 - t;
  return [u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
    u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]];
}

// Kasumi: the long rounded mist bands of woodblock prints.
function mist(x, y, w, h, col = PAPER, op = 0.92) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${col}" opacity="${op}"/>`;
}

function fuji(x, base, w, h, col) {
  const p = x + w / 2, top = base - h;
  return `<path d="M${x} ${base} L${p - 10} ${top + 4} Q${p} ${top - 4} ${p + 10} ${top + 4} L${x + w} ${base} Z" fill="${col}" ${S2}/>
  <path d="M${p - 26} ${top + 30} L${p - 10} ${top + 4} Q${p} ${top - 4} ${p + 10} ${top + 4} L${p + 26} ${top + 30} L${p + 18} ${top + 24} L${p + 11} ${top + 34} L${p + 3} ${top + 24} L${p - 5} ${top + 35} L${p - 12} ${top + 25} L${p - 19} ${top + 33} Z" fill="#fbf6ea" ${S2}/>`;
}

// ------- Title: a great wave, with salarymen rowing boats ---------
function titleArt() {
  return slot('title', () => {
    const crest = [[10, 380], [40, 250], [120, 120], [220, 110], [300, 104], [350, 160], [318, 196]];
    // Foam claws along the lip of the wave.
    let claws = '';
    for (let i = 0; i <= 26; i++) {
      const t = i / 26, seg = t < 0.5 ? 0 : 1, tt = seg ? (t - 0.5) * 2 : t * 2;
      const P = seg ? bz(crest[3], crest[4], crest[5], crest[6], tt) : bz(crest[0], crest[1], crest[2], crest[3], tt);
      const r = 4 + Math.sin(i * 1.7) * 1.5 + t * 4;
      claws += `<circle cx="${P[0].toFixed(1)}" cy="${P[1].toFixed(1)}" r="${r.toFixed(1)}" fill="#fbf6ea" ${S2}/>`;
      if (t > 0.45 && i % 2 === 0) {
        const x = P[0], y = P[1];
        claws += `<path d="M${x} ${y} q${8 + t * 6} ${4} ${10 + t * 8} ${16 + t * 6} q-6 -4 -9 -2 q2 -6 -1 -10" fill="#fbf6ea" ${S2}/>`;
      }
    }
    const boat = (x, y, s, rot) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
      <path d="M-60 0 Q0 22 60 -6 L54 6 Q0 30 -56 10 Z" fill="#e9d6a6" ${S}/>
      ${[-36, -18, 0, 18, 36].map((bx, i) => `<g transform="translate(${bx} -4)"><path d="M-6 0 L-6 -14 L6 -14 L6 0" fill="#2b3a55" ${S2}/><circle cy="-20" r="5.5" fill="#f1d3b3" ${S2}/><path d="M-5 -24 q5 -5 10 0" fill="${INK}"/>${i % 2 ? `<rect x="6" y="-10" width="9" height="7" fill="#7a4b2a" ${S2}/>` : ''}</g>`).join('')}
    </g>`;
    return `<svg class="art" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="500" fill="#efe0bd"/>
      <rect width="400" height="60" fill="url(#topband)"/>
      <circle cx="318" cy="98" r="34" fill="${VERM}" opacity=".9"/>
      ${mist(-40, 150, 230, 18, '#f7ecd2', .9)}${mist(220, 196, 220, 14, '#f7ecd2', .8)}
      ${fuji(212, 372, 104, 58, '#3d5b88')}
      <g class="sway">
      <path d="M0 500 L0 380 C40 250 120 120 220 110 C300 104 350 160 318 196 C296 220 268 196 280 178 C250 170 220 210 214 260 C206 330 260 400 400 400 L400 500 Z" fill="${INDIGO}" ${S}/>
      <path d="M0 500 L0 380 C40 250 120 120 220 110 C300 104 350 160 318 196 C296 220 268 196 280 178 C250 170 220 210 214 260 C206 330 260 400 400 400 L400 500 Z" fill="url(#seigaiha)" opacity=".55"/>
      ${[0, 1, 2, 3].map(i => `<path d="M${10 + i * 22} 470 C${50 + i * 18} ${320 - i * 30} ${130 + i * 10} ${180 + i * 6} ${226 - i * 4} ${150 + i * 18}" fill="none" stroke="#5f8cc0" stroke-width="7" opacity=".55"/>`).join('')}
      ${claws}
      <path d="M150 500 C190 420 260 380 330 390 C360 394 380 410 400 420 L400 500Z" fill="#2a5590" ${S}/>
      <path d="M150 500 C190 420 260 380 330 390 C360 394 380 410 400 420 L400 500Z" fill="url(#seigaiha)" opacity=".6"/>
      </g>
      ${boat(250, 352, .95, -14)}${boat(110, 404, 1.05, 10)}
      <rect width="400" height="500" filter="url(#fibre)"/>
    </svg>`;
  });
}

// ------- District scenes ---------
function scene(d) {
  return slot('bg-' + d.id, () => {
    const p = d.palette;
    const sky = `<linearGradient id="sky-${d.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky1}"/><stop offset=".75" stop-color="${p.sky2}"/></linearGradient>`;
    return `<svg class="art scene" viewBox="0 0 400 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>${sky}</defs>
      <g class="L0"><rect x="-40" y="-40" width="480" height="640" fill="url(#sky-${d.id})"/>
      <rect x="-40" y="-40" width="480" height="90" fill="url(#topband)" opacity=".7"/>
      <circle cx="${d.boss ? 200 : 300}" cy="${d.boss ? 150 : 118}" r="${d.boss ? 60 : 42}" fill="${VERM}" opacity=".92"/>
      ${fuji(40, 330, 220, 120, '#56688f')}</g>
      <g class="L1">${mist(-60, 210, 230, 20)}${mist(230, 246, 240, 16, PAPER, .8)}${mist(30, 296, 300, 14, PAPER, .7)}</g>
      <g class="L2">${skyline(d)}</g>
      <g class="L3">${ground(d)}</g>
      <rect width="400" height="560" filter="url(#fibre)"/>
    </svg>`;
  });
}

function bldg(x, w, h, col, base = 400, win = true, wc = '#f6d98a') {
  let s = `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${col}" ${S2}/>`;
  if (win) for (let yy = base - h + 10; yy < base - 10; yy += 14) for (let xx = x + 6; xx < x + w - 6; xx += 10)
    s += `<rect x="${xx}" y="${yy}" width="4" height="6" fill="${wc}" opacity="${(xx * 7 + yy) % 3 ? .85 : .25}"/>`;
  return s;
}

function lantern(x, y, c = VERM) {
  return `<line x1="${x}" y1="${y - 10}" x2="${x}" y2="${y - 4}" stroke="${INK}" stroke-width="2"/><ellipse cx="${x}" cy="${y + 6}" rx="7" ry="10" fill="${c}" ${S2}/><path d="M${x - 6} ${y + 2}h12M${x - 6} ${y + 10}h12" stroke="${INK}" stroke-width="1"/>`;
}

function skyline(d) {
  const p = d.palette;
  if (d.id === 'shibuya') return `
    ${bldg(-10, 60, 150, '#3b4a6b')}${bldg(50, 46, 210, '#2e3d5c')}${bldg(300, 50, 190, '#34446a')}${bldg(350, 70, 140, '#3b4a6b')}
    <rect x="58" y="210" width="30" height="40" fill="#e0a43a" ${S2}/><path d="M64 232 l6 -10 l6 10 l6 -14" fill="none" stroke="${INK}" stroke-width="2"/>
    <rect x="306" y="230" width="38" height="26" fill="#d6463e" ${S2}/><circle cx="325" cy="243" r="7" fill="#fbf6ea"/>
    ${bldg(110, 70, 120, '#4a5a7c')}${bldg(240, 56, 130, '#45567a')}
    <rect x="96" y="276" width="96" height="44" fill="#7fb2a8" ${S}/><text x="144" y="304" text-anchor="middle" font-family="Shippori Mincho B1, serif" font-weight="800" font-size="20" fill="${INK}">保険</text>`;
  if (d.id === 'sugamo') return `
    ${bldg(-10, 80, 90, '#7a5a48', 400, false)}${bldg(300, 110, 100, '#6e4f40', 400, false)}
    <path d="M120 300 Q200 268 280 300 L262 300 L262 400 L138 400 L138 300 Z" fill="#5b3d33" ${S}/>
    <path d="M104 304 Q200 250 296 304 Q290 292 300 286 Q200 236 100 286 Q110 292 104 304Z" fill="#2f2a33" ${S}/>
    <rect x="176" y="336" width="48" height="64" fill="${VERM}" ${S2}/>
    ${[-6, 40, 316, 360].map((x, i) => `<path d="M${x} 330 h${i < 2 ? 70 : 60} l-8 18 h-${i < 2 ? 54 : 44}z" fill="${i % 2 ? '#d6463e' : '#f3e6c8'}" ${S2}/>`).join('')}
    ${lantern(150, 318)}${lantern(250, 318)}${lantern(34, 352, '#e0a43a')}${lantern(344, 352, '#e0a43a')}`;
  if (d.id === 'shinagawa') return `
    ${bldg(-6, 50, 230, '#2f5260', 400, true, '#cfe5e8')}${bldg(44, 60, 270, '#24434f', 400, true, '#cfe5e8')}${bldg(290, 64, 250, '#2b4c59', 400, true, '#cfe5e8')}${bldg(352, 60, 200, '#335865', 400, true, '#cfe5e8')}
    ${bldg(120, 52, 160, '#3d6270', 400, true, '#cfe5e8')}${bldg(230, 56, 180, '#36596a', 400, true, '#cfe5e8')}
    <rect x="-10" y="356" width="420" height="14" fill="#8a8d86" ${S2}/>${[20, 110, 200, 290, 380].map(x => `<rect x="${x}" y="370" width="12" height="30" fill="#8a8d86" ${S2}/>`).join('')}
    <g class="train"><path d="M60 340 h220 q50 0 70 14 h-290 z" fill="#f4f1e6" ${S2}/><path d="M60 350 h290" stroke="#2a5590" stroke-width="4"/>${[80, 110, 140, 170, 200, 230, 260].map(x => `<rect x="${x}" y="342" width="16" height="6" fill="#2a3b4a"/>`).join('')}</g>`;
  if (d.id === 'ueno') return `
    ${bldg(-8, 70, 80, '#5a4a3c', 400, false)}${bldg(338, 72, 90, '#534538', 400, false)}
    <path d="M90 310 Q200 250 310 310 L292 310 L292 400 L108 400 L108 310 Z" fill="#6a5340" ${S}/>
    <path d="M78 314 Q200 248 322 314 Q314 300 326 292 Q200 228 74 292 Q86 300 78 314Z" fill="#2f3a32" ${S}/>
    <rect x="176" y="338" width="48" height="62" fill="${VERM}" ${S2}/>
    ${lantern(140, 322)}${lantern(260, 322)}${lantern(40, 350, '#e0a43a')}${lantern(360, 350, '#e0a43a')}
    <path d="M20 400 Q70 340 120 400" fill="#3f6a45" ${S2}/><path d="M280 400 Q330 330 390 400" fill="#3a6240" ${S2}/>`;
  if (d.id === 'ikebukuro') return `
    ${bldg(-8, 58, 200, '#3a4a68')}${bldg(50, 50, 250, '#31405c')}${bldg(300, 54, 230, '#364664')}${bldg(354, 56, 180, '#3d4e6c')}
    ${bldg(112, 64, 150, '#455676')}${bldg(228, 60, 170, '#3e5070')}
    <rect x="150" y="300" width="100" height="100" fill="#c9b48a" ${S}/>
    <rect x="168" y="330" width="64" height="70" fill="#2c3f58" ${S2}/>
    <rect x="40" y="348" width="70" height="52" fill="#7fb2a8" ${S2}/><rect x="292" y="340" width="68" height="60" fill="#d6463e" ${S2}/>`;
  if (d.id === 'akihabara') return `
    ${bldg(-6, 48, 170, '#2a3d58', 400, true, '#9fe0d0')}${bldg(42, 44, 220, '#243650', 400, true, '#9fe0d0')}${bldg(314, 46, 200, '#2c4060', 400, true, '#9fe0d0')}${bldg(360, 50, 160, '#314868', 400, true, '#9fe0d0')}
    ${[90, 150, 210, 270].map((x, i) => `<rect x="${x}" y="${250 + (i % 2) * 20}" width="52" height="${150 - (i % 2) * 20}" fill="${i % 2 ? '#3f8f7a' : '#d6463e'}" ${S2}/>`).join('')}
    <rect x="120" y="330" width="160" height="18" fill="#e0a43a" ${S2}/>`;
  if (d.id === 'ebisu') return `
    ${bldg(-8, 70, 120, '#3a4a52', 400, true, '#f0d9a0')}${bldg(338, 72, 130, '#34444c', 400, true, '#f0d9a0')}
    ${bldg(80, 56, 160, '#41545c')}${bldg(264, 58, 150, '#3c4e56')}
    <rect x="150" y="318" width="100" height="82" fill="#d8c49a" ${S}/>
    <path d="M150 318 L200 286 L250 318 Z" fill="#6a4a38" ${S}/>
    <rect x="186" y="348" width="28" height="52" fill="#2c3a40" ${S2}/>
    <path d="M20 400 Q80 350 140 400" fill="#4a6a48" ${S2}/><path d="M260 400 Q330 346 400 400" fill="#456444" ${S2}/>`;
  if (d.id === 'shinjuku') return `
    ${bldg(-10, 54, 280, '#2c3858', 400, true, '#f6d98a')}${bldg(44, 48, 310, '#243050', 400, true, '#f6d98a')}${bldg(308, 50, 300, '#2a3656', 400, true, '#f6d98a')}${bldg(358, 52, 250, '#314060', 400, true, '#f6d98a')}
    ${bldg(104, 70, 220, '#3a4868')}${bldg(226, 68, 240, '#354464')}
    <rect x="170" y="300" width="60" height="100" fill="#1f2a44" ${S}/>
    <rect x="20" y="352" width="90" height="48" fill="#d6463e" ${S2}/><rect x="292" y="348" width="88" height="52" fill="#e0a43a" ${S2}/>`;
  if (d.id === 'roppongi') return `
    ${bldg(-6, 62, 210, '#3a2e4a', 400, true, '#f0c878')}${bldg(56, 50, 250, '#322844', 400, true, '#f0c878')}${bldg(294, 54, 240, '#362c48', 400, true, '#f0c878')}${bldg(348, 60, 190, '#3e3450', 400, true, '#f0c878')}
    ${bldg(118, 72, 160, '#453858')}${bldg(214, 70, 180, '#403454')}
    <rect x="40" y="348" width="80" height="52" fill="#d4a23c" ${S2}/><rect x="280" y="344" width="84" height="56" fill="#c8373b" ${S2}/>
    <circle cx="200" cy="352" r="22" fill="#1b1b24" ${S2}/><circle cx="200" cy="352" r="10" fill="#d4a23c"/>`;
  if (d.id !== 'tokyo') return `
    ${bldg(-8, 56, 140, p.sky1)}${bldg(48, 48, 190, '#2e3d5c')}${bldg(300, 52, 170, '#34446a')}${bldg(348, 60, 130, p.ground)}
    ${bldg(110, 64, 110, '#4a5a7c')}${bldg(230, 58, 128, '#45567a')}
    <rect x="150" y="318" width="100" height="82" fill="#d8c49a" ${S}/>
    <path d="M150 318 L200 286 L250 318 Z" fill="#6a4a38" ${S}/>
    <rect x="186" y="348" width="28" height="52" fill="#2c3a40" ${S2}/>`;
  // Marunouchi: the red-brick station with its domes, and glass towers behind.
  return `
    ${bldg(-6, 70, 260, '#3a2f45', 400, true, '#f6d98a')}${bldg(330, 80, 280, '#342a40', 400, true, '#f6d98a')}${bldg(70, 50, 200, '#43354f')}${bldg(282, 52, 210, '#43354f')}
    <rect x="20" y="320" width="360" height="80" fill="#a8462f" ${S}/>
    ${[40, 80, 120, 160, 200, 240, 280, 320, 352].map(x => `<rect x="${x}" y="334" width="12" height="20" fill="#f3e6c8" ${S2}/><rect x="${x}" y="364" width="12" height="20" fill="#f3e6c8" ${S2}/>`).join('')}
    <rect x="20" y="356" width="360" height="5" fill="#f3e6c8"/>
    ${[60, 200, 340].map((x, i) => `<path d="M${x - 30} 320 Q${x} ${i === 1 ? 268 : 280} ${x + 30} 320 Z" fill="#3f4a3e" ${S}/><path d="M${x} ${i === 1 ? 276 : 288} v-16" stroke="${INK}" stroke-width="3"/>`).join('')}`;
}

function ground(d) {
  const p = d.palette;
  let s = `<rect x="-40" y="398" width="480" height="200" fill="${p.ground}" ${S2}/>`;
  if (d.id === 'shibuya') {
    for (let i = -6; i <= 6; i++) s += `<path d="M${200 + i * 24} 412 L${200 + i * 60} 600 L${200 + i * 60 + 30} 600 L${200 + i * 24 + 12} 412 Z" fill="#f3e6c8" opacity=".55"/>`;
  } else if (d.id === 'sugamo') {
    for (let y = 410; y < 600; y += 22) for (let x = (y / 22 % 2) * 20 - 20; x < 420; x += 40) s += `<rect x="${x}" y="${y}" width="38" height="20" rx="3" fill="#fff" opacity=".07"/>`;
  } else {
    s += `<rect x="-40" y="398" width="480" height="200" fill="url(#stones)"/>`;
  }
  // A few hurrying commuters, flat silhouettes with briefcases.
  for (let i = 0; i < 7; i++) {
    const x = 20 + i * 57 + (i % 2) * 14, y = 420 + (i % 3) * 8;
    s += `<g opacity=".55"><circle cx="${x}" cy="${y - 22}" r="4.5" fill="${INK}"/><path d="M${x - 5} ${y - 16} h10 l2 16 h-14z" fill="${INK}"/><rect x="${x + 6}" y="${y - 8}" width="6" height="5" fill="${INK}"/></g>`;
  }
  return s;
}

function rootForm(id) {
  try {
    const raw = JSON.parse(localStorage.getItem('kaizen-v1') || 'null');
    return raw && raw.forms && raw.forms[id] ? raw.forms[id].form : 0;
  } catch (e) { return 0; }
}

// Extra creatures for the grown book. Same ink, same paper.
function beast(id) {
  const ink = INK;
  if (id === 'swallow' || id === 'gull') return `
    <path d="M28 118 C70 70 130 62 176 88 C140 92 118 108 108 128 C96 108 70 112 28 118Z" fill="${id === 'gull' ? '#dfe7ee' : '#2a3348'}" ${S}/>
    <path d="M108 128 L168 150 L112 142" fill="${id === 'gull' ? '#fbf6ea' : '#3a4660'}" ${S2}/>
    <circle cx="150" cy="96" r="3" fill="${ink}"/><path d="M168 98 L188 104 L168 106" fill="#e0a43a" ${S2}/>`;
  if (id === 'warbler') return `
    <ellipse cx="96" cy="120" rx="48" ry="28" fill="#c4b06a" ${S}/>
    <path d="M70 108 C60 70 110 58 128 92" fill="#d8c888" ${S2}/>
    <circle cx="132" cy="108" r="3" fill="${ink}"/><path d="M146 114 L170 120 L146 122" fill="#7a6a3a" ${S2}/>
    <path d="M60 140 L48 176 M112 142 L120 176" stroke="${ink}" stroke-width="3"/>`;
  if (id === 'deer') return `
    <ellipse cx="100" cy="128" rx="50" ry="26" fill="#c4a06a" ${S}/>
    <path d="M140 116 C168 100 176 78 168 64" fill="none" stroke="${ink}" stroke-width="6"/>
    <circle cx="168" cy="70" r="8" fill="#c4a06a" ${S}/>
    <path d="M162 58 L154 36 M170 56 L182 34" stroke="${ink}" stroke-width="2.4"/>
    <circle cx="172" cy="68" r="2" fill="${ink}"/>
    <path d="M70 148 L64 184 M118 148 L126 184" stroke="${ink}" stroke-width="3"/>`;
  if (id === 'owl') return `
    <ellipse cx="100" cy="118" rx="42" ry="50" fill="#5a5348" ${S}/>
    <circle cx="84" cy="108" r="12" fill="#f3e6c8" ${S2}/><circle cx="116" cy="108" r="12" fill="#f3e6c8" ${S2}/>
    <circle cx="84" cy="108" r="4" fill="${ink}"/><circle cx="116" cy="108" r="4" fill="${ink}"/>
    <path d="M100 120 L94 132 L106 132 Z" fill="#e0a43a" ${S2}/>
    <path d="M62 86 L54 62 L78 80 M138 86 L146 62 L122 80" fill="#5a5348" ${S}/>`;
  if (id === 'hare') return `
    <ellipse cx="100" cy="130" rx="40" ry="28" fill="#e6d3b0" ${S}/>
    <path d="M78 108 C70 60 86 48 92 78 M118 108 C128 58 112 46 108 78" fill="#e6d3b0" ${S}/>
    <circle cx="118" cy="124" r="3" fill="${ink}"/><path d="M128 132 h16" stroke="${ink}" stroke-width="2"/>
    <path d="M70 150 L62 182 M120 150 L128 182" stroke="${ink}" stroke-width="3"/>`;
  if (id === 'sparrow' || id === 'moth') return id === 'moth' ? `
    <ellipse cx="100" cy="120" rx="16" ry="28" fill="#6a5080" ${S}/>
    <path d="M86 110 C40 70 36 130 86 128 M114 110 C160 70 164 130 114 128" fill="#c8b0d8" ${S}/>
    <circle cx="100" cy="96" r="3" fill="${ink}"/>` : `
    <ellipse cx="100" cy="124" rx="36" ry="24" fill="#8a7058" ${S}/>
    <path d="M78 116 C70 88 110 80 124 108" fill="#a88868" ${S2}/>
    <circle cx="124" cy="116" r="2.5" fill="${ink}"/><path d="M136 120 L156 124 L136 126" fill="#7a6a3a" ${S2}/>
    <path d="M78 144 L70 176 M112 146 L120 176" stroke="${ink}" stroke-width="3"/>`;
  if (id === 'hearth') return `
    <ellipse cx="100" cy="128" rx="44" ry="28" fill="#d8c4a0" ${S}/>
    <path d="M70 112 L62 78 L88 104 M130 112 L140 78 L112 104" fill="#d8c4a0" ${S}/>
    <circle cx="88" cy="124" r="3" fill="${ink}"/><circle cx="112" cy="124" r="3" fill="${ink}"/>
    <path d="M96 136 h8" stroke="${ink}" stroke-width="2"/>
    <path d="M148 132 C176 120 180 150 156 156" fill="#d8c4a0" ${S}/>`;
  if (id === 'namazu' || id === 'kappa') return `
    <ellipse cx="104" cy="124" rx="58" ry="26" fill="${id === 'kappa' ? '#3f7d5a' : '#4a5a48'}" ${S}/>
    <path d="M48 124 C20 100 18 140 48 136" fill="${id === 'kappa' ? '#7fb2a8' : '#3f7d5a'}" ${S}/>
    <circle cx="146" cy="118" r="3" fill="${ink}"/>
    <path d="M160 124 h18" stroke="${ink}" stroke-width="2"/>
    ${id === 'kappa' ? `<ellipse cx="104" cy="96" rx="16" ry="8" fill="#d8c48a" ${S2}/>` : `<path d="M120 108 q10 -16 22 -4" fill="none" stroke="${ink}" stroke-width="2"/>`}`;
  if (id === 'tatsu') return `
    <path d="M30 140 C50 80 90 70 120 96 C140 70 170 78 176 110 C150 104 140 120 128 140 C110 118 80 128 60 150 Z" fill="#2a5590" ${S}/>
    <circle cx="150" cy="100" r="3" fill="#fbf6ea"/><path d="M168 108 L190 100" stroke="${ink}" stroke-width="2"/>
    <path d="M70 150 q20 16 40 0" fill="none" stroke="#7fb2a8" stroke-width="4"/>`;
  if (id === 'ox') return `
    <ellipse cx="104" cy="128" rx="52" ry="28" fill="#6b5344" ${S}/>
    <path d="M70 112 C60 88 78 84 84 104 M138 112 C150 86 132 82 126 104" fill="#e6d3b0" ${S}/>
    <circle cx="128" cy="122" r="3" fill="${ink}"/>
    <path d="M72 150 L66 184 M124 150 L132 184" stroke="${ink}" stroke-width="3"/>`;
  if (id === 'horse') return `
    <ellipse cx="96" cy="124" rx="48" ry="26" fill="#8a5a3a" ${S}/>
    <path d="M132 112 C160 96 168 78 156 68" fill="none" stroke="${ink}" stroke-width="8"/>
    <circle cx="158" cy="74" r="3" fill="${ink}"/>
    <path d="M60 144 L52 182 M110 146 L118 182" stroke="${ink}" stroke-width="3"/>
    <path d="M70 108 C78 84 96 88 92 110" fill="#6b3f24" ${S2}/>`;
  if (id === 'firefly') return `
    <ellipse cx="100" cy="120" rx="22" ry="30" fill="#3a3f28" ${S}/>
    <ellipse cx="100" cy="138" rx="14" ry="12" fill="#d4a23c" ${S2}/>
    <path d="M78 108 C40 80 48 130 80 124 M122 108 C160 80 152 130 120 124" fill="#f3e6c8" ${S2}/>
    <circle cx="100" cy="100" r="3" fill="${ink}"/>`;
  if (id === 'baku') return `
    <ellipse cx="100" cy="128" rx="50" ry="30" fill="#5a5348" ${S}/>
    <path d="M140 120 C168 112 176 128 160 140" fill="#5a5348" ${S}/>
    <circle cx="128" cy="120" r="3" fill="${ink}"/>
    <path d="M70 150 L64 182 M120 152 L128 182" stroke="${ink}" stroke-width="3"/>
    <path d="M78 108 C70 84 96 80 100 104" fill="#3a3450" ${S2}/>`;
  if (id === 'kodama') return `
    <circle cx="100" cy="108" r="36" fill="#f3e6c8" ${S}/>
    <circle cx="88" cy="104" r="4" fill="${ink}"/><circle cx="112" cy="104" r="4" fill="${ink}"/>
    <path d="M92 122 q8 6 16 0" fill="none" stroke="${ink}" stroke-width="2"/>
    <path d="M100 144 V184" stroke="${ink}" stroke-width="4"/>
    <path d="M70 168 Q100 150 130 168" fill="#3f7d5a" ${S2}/>`;
  return `<circle cx="100" cy="120" r="36" fill="#f3e6c8" ${S}/>`;
}

// ------- Your products, drawn as the lucky creatures of old prints ---------
function creature(id) {
  return slot(id, () => {
    let body = '';
    if (id === 'crane') body = `
      <path d="M48 150 L40 186 M62 150 L66 188" stroke="${INK}" stroke-width="3"/>
      <path d="M20 118 L2 128 L18 132 L4 144 L26 140 Z" fill="${INK}" ${S2}/>
      <ellipse cx="62" cy="126" rx="46" ry="26" fill="#fbf6ea" ${S}/>
      <path class="wing" d="M44 116 C40 70 70 30 118 18 C108 40 112 52 100 64 C112 66 104 84 96 90 C100 100 88 110 80 116 Z" fill="#fbf6ea" ${S}/>
      <path class="wing" d="M100 64 C112 66 104 84 96 90 C100 100 88 110 80 116 L74 108 C86 96 92 82 100 64Z" fill="${INK}"/>
      <path d="M100 122 C128 112 130 76 146 58 C152 50 164 50 168 58" fill="none" stroke="${INK}" stroke-width="9"/>
      <path d="M100 122 C128 112 130 76 146 58 C152 50 164 50 168 58" fill="none" stroke="#fbf6ea" stroke-width="4"/>
      <circle cx="166" cy="58" r="10" fill="#fbf6ea" ${S}/><path d="M159 51 a7 6 0 0 1 12 0z" fill="${VERM}"/>
      <path d="M174 58 L198 64 L174 64 Z" fill="#7a6a3a" ${S2}/><circle cx="168" cy="57" r="2" fill="${INK}"/>`;
    if (id === 'turtle') body = `
      ${[0, 1, 2, 3].map(i => `<path d="M58 ${132 + i * 6} C${30 - i * 6} ${130 + i * 10} ${20 - i * 4} ${150 + i * 12} ${2} ${140 + i * 16}" fill="none" stroke="${['#3f7d5a', '#7fb2a8', '#2f5e45', '#9fc8a0'][i]}" stroke-width="${7 - i}" stroke-linecap="round"/>`).join('')}
      <ellipse cx="60" cy="160" rx="14" ry="9" fill="#9fae7a" ${S}/><ellipse cx="140" cy="162" rx="14" ry="9" fill="#9fae7a" ${S}/>
      <path d="M150 128 C168 112 190 116 192 132 C194 146 176 150 162 144 Z" fill="#9fae7a" ${S}/><circle cx="182" cy="128" r="3" fill="${INK}"/><path d="M186 140 q-6 3 -10 0" fill="none" stroke="${INK}" stroke-width="2"/>
      <path d="M40 150 C40 90 160 86 164 150 Z" fill="#3f7d5a" ${S}/>
      <path d="M66 148 L74 118 L102 108 L128 118 L138 148 M74 118 L102 128 L128 118 M102 128 L102 148 M52 136 L74 118 M150 136 L128 118" fill="none" stroke="${INK}" stroke-width="2.4"/>
      <path d="M38 150 H166" stroke="${INK}" stroke-width="3"/><path d="M42 150 Q102 164 162 150" fill="#d8c48a" ${S2}/>`;
    if (id === 'heron') body = `
      <path d="M70 150 L62 188 M88 150 L96 188" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="86" cy="128" rx="40" ry="24" fill="#dfe7ee" ${S}/>
      <path class="wing" d="M70 118 C62 78 96 42 140 36 C128 58 132 70 118 82 C132 86 122 102 112 108 C116 118 102 124 92 128 Z" fill="#c5d4e0" ${S}/>
      <path d="M118 82 C128 86 120 100 110 108" fill="none" stroke="${INK}" stroke-width="2"/>
      <path d="M118 118 C150 108 158 78 168 62" fill="none" stroke="${INK}" stroke-width="8"/>
      <path d="M118 118 C150 108 158 78 168 62" fill="none" stroke="#dfe7ee" stroke-width="3.4"/>
      <circle cx="172" cy="58" r="9" fill="#dfe7ee" ${S}/>
      <path d="M164 50 L178 46 L176 56 Z" fill="#e0a43a" ${S2}/>
      <path d="M180 58 L204 62 L180 64 Z" fill="#7a6a3a" ${S2}/><circle cx="174" cy="57" r="2" fill="${INK}"/>
      <path d="M168 48 Q176 28 188 40" fill="none" stroke="${INK}" stroke-width="2.4"/>`;
    if (id === 'tanuki') body = `
      <ellipse cx="96" cy="168" rx="18" ry="10" fill="#8a6a52" ${S}/><ellipse cx="138" cy="168" rx="16" ry="10" fill="#8a6a52" ${S}/>
      <ellipse cx="112" cy="128" rx="52" ry="38" fill="#8a6a52" ${S}/>
      <ellipse cx="112" cy="138" rx="28" ry="20" fill="#e8d3b0" ${S2}/>
      <path d="M70 108 L58 78 L86 96 Z" fill="#8a6a52" ${S}/><path d="M154 108 L168 78 L140 96 Z" fill="#8a6a52" ${S}/>
      <path d="M64 86 L58 78 L72 90 Z" fill="#c8373b"/><path d="M162 86 L168 78 L154 90 Z" fill="#c8373b"/>
      <ellipse cx="96" cy="118" rx="10" ry="8" fill="#2a221c"/><ellipse cx="128" cy="118" rx="10" ry="8" fill="#2a221c"/>
      <circle cx="98" cy="118" r="2.4" fill="#fbf6ea"/><circle cx="130" cy="118" r="2.4" fill="#fbf6ea"/>
      <ellipse cx="112" cy="136" rx="7" ry="5" fill="#2a221c" ${S2}/>
      <path d="M104 146 q8 6 16 0" fill="none" stroke="${INK}" stroke-width="2"/>
      <path d="M160 140 C188 132 196 156 176 164 C168 150 164 146 160 140Z" fill="#6b5344" ${S}/>`;
    if (id === 'fox') body = `
      <path d="M58 150 L50 186 M78 152 L86 188" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="78" cy="132" rx="36" ry="22" fill="#e0782f" ${S}/>
      <path d="M48 128 C20 120 8 148 28 160 C40 146 46 138 52 132Z" fill="#e0782f" ${S}/>
      <path d="M28 160 C18 168 22 176 34 170" fill="#fbf6ea" ${S2}/>
      <path d="M96 118 L88 78 L118 104 Z" fill="#e0782f" ${S}/><path d="M128 116 L150 74 L138 112 Z" fill="#e0782f" ${S}/>
      <path d="M94 86 L90 80 L104 98 Z" fill="#fbf6ea"/><path d="M142 84 L148 76 L136 98 Z" fill="#fbf6ea"/>
      <circle cx="108" cy="124" r="3" fill="${INK}"/><circle cx="128" cy="122" r="3" fill="${INK}"/>
      <path d="M118 132 L112 142 L128 140 Z" fill="#2a221c" ${S2}/>
      <path d="M112 148 q10 6 20 0" fill="none" stroke="${INK}" stroke-width="2"/>
      <path d="M70 140 Q78 150 70 156" fill="#fbf6ea"/>`;
    if (id === 'koi' || id === 'tai' || id === 'ayu') body = `
      <path d="M10 178 q20 -14 40 0 q20 14 40 0 q20 -14 40 0 q20 14 40 0" fill="none" stroke="#5f8cc0" stroke-width="5"/>
      ${[30, 60, 150].map(x => `<circle cx="${x}" cy="164" r="5" fill="#fbf6ea" ${S2}/>`).join('')}
      <path d="M30 130 C20 110 14 96 2 92 C18 82 34 92 40 108 C40 88 50 80 60 76 C52 96 54 112 48 124 Z" fill="#fbf6ea" ${S}/>
      <path d="M44 126 C60 70 120 40 170 52 C184 56 190 70 182 80 C160 104 100 120 44 126 Z" fill="#fbf6ea" ${S}/>
      <path d="M92 66 C110 56 136 52 150 58 C144 72 120 80 98 82 Z M140 84 C156 80 168 74 176 66 C178 76 170 86 156 92 Z" fill="#e0782f"/>
      <path d="M150 52 C150 30 120 20 106 30 C116 36 126 44 128 52 Z" fill="#e0782f" ${S2}/>
      <path d="M112 112 C116 132 104 142 92 142 C96 130 100 122 98 114 Z" fill="#fbf6ea" ${S2}/>
      ${[0, 1, 2, 3, 4].map(i => [0, 1].map(j => `<path d="M${72 + i * 16} ${96 - i * 5 + j * 12} q6 -6 12 0" fill="none" stroke="${INK}" stroke-width="1.4" opacity=".6"/>`).join('')).join('')}
      <circle cx="170" cy="64" r="3" fill="${INK}"/><path d="M184 76 q10 8 8 22 M180 80 q4 10 -2 18" fill="none" stroke="${INK}" stroke-width="2"/>`;
    if (!body) body = beast(id);
    const form = (rootForm(id) || 0);
    if (form >= 1) body += `<circle cx="168" cy="168" r="16" fill="#d4a23c" ${S2}/><path d="M160 168 l6 6 l12 -12" fill="none" stroke="${INK}" stroke-width="2.4"/>`;
    if (form >= 2) body += `<path d="M18 36 h28 l-6 18 h-16z" fill="#c8373b" ${S2}/>`;
    return `<svg class="art creature c-${id} form${form}" viewBox="0 0 200 200" aria-hidden="true">${body}</svg>`;
  });
}

// ------- Firm crests (mon) ---------
function mon(kind, size = 34, col = '#fbf6ea') {
  const inner = {
    wave: `<path d="M-10 4 q4 -12 12 -8 q-6 2 -4 8 q4 -6 12 -2" fill="none" stroke="${INK}" stroke-width="2.6"/>`,
    diamond: `<path d="M0 -11 L11 0 L0 11 L-11 0Z M0 -5 L5 0 L0 5 L-5 0Z" fill="${INK}" fill-rule="evenodd"/>`,
    three: [[-6, -4], [6, -4], [0, 6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${INK}"/>`).join(''),
    crown: `<path d="M-11 6 L-11 -6 L-5 0 L0 -9 L5 0 L11 -6 L11 6 Z" fill="${INK}"/>`,
  }[kind] || '';
  return `<svg viewBox="-16 -16 32 32" width="${size}" height="${size}" aria-hidden="true"><circle r="14.5" fill="${col}" stroke="${INK}" stroke-width="2.4"/>${inner}</svg>`;
}

// ------- The consultants: samurai in suits ---------
function consultant(d) {
  return slot('foe-' + d.id, () => {
    const f = d.foe, sk = f.skin;
    const hairCol = f.hair === 'grey' ? '#b9b6b2' : '#22202a';
    let hairBack = '', hairFront = '';
    if (f.hair === 'bob') {
      hairBack = `<path d="M58 96 C54 40 146 40 142 96 L146 130 C130 136 122 128 120 118 L80 118 C78 128 70 136 54 130 Z" fill="${hairCol}" ${S}/>`;
      hairFront = `<path d="M66 76 C70 50 130 46 136 76 C120 66 104 74 96 64 C90 72 78 72 66 76Z" fill="${hairCol}" ${S2}/>
        <path d="M128 60 l14 -14" stroke="#d4a23c" stroke-width="3"/><circle cx="144" cy="44" r="5" fill="${VERM}" ${S2}/>`;
    } else if (f.hair === 'bun') {
      hairFront = `<path d="M66 82 C64 52 136 50 134 82 C122 70 80 70 66 82Z" fill="${hairCol}" ${S2}/><circle cx="100" cy="46" r="11" fill="${hairCol}" ${S2}/><path d="M92 50 h16" stroke="#e0a43a" stroke-width="3"/>`;
    } else {
      // Chonmage: shaved crown, folded topknot, in the old style. Very smart with a suit.
      hairFront = `<path d="M66 90 C64 64 72 58 78 56 L80 80 Z M134 90 C136 64 128 58 122 56 L120 80 Z" fill="${hairCol}" ${S2}/>
        <path d="M78 58 C88 48 112 48 122 58 C112 54 88 54 78 58Z" fill="#c9cdd6" opacity=".8"/>
        <path d="M90 52 C92 36 112 34 118 40 L114 46 C108 42 100 44 100 52 Z" fill="${hairCol}" ${S2}/>`;
    }
    const brows = f.hair === 'bob'
      ? `<path d="M76 84 q10 -6 18 -1 M106 83 q8 -5 18 1" fill="none" stroke="${INK}" stroke-width="3"/>`
      : `<path d="M74 80 L94 86 M126 80 L106 86" stroke="${INK}" stroke-width="4.5"/>`;
    const eyes = `<path d="M78 94 q8 -6 16 0 q-8 4 -16 0Z M106 94 q8 -6 16 0 q-8 4 -16 0Z" fill="#fbf6ea" ${S2}/><circle cx="88" cy="93.5" r="2.4" fill="${INK}"/><circle cx="112" cy="93.5" r="2.4" fill="${INK}"/>`;
    const age = f.hair === 'grey' ? `<path d="M76 102 q6 4 12 2 M112 104 q6 2 12 -2 M90 126 q10 4 20 0" fill="none" stroke="${INK}" stroke-width="1.2" opacity=".6"/>` : '';
    const props = {
      pointer: `<path class="beam" d="M150 128 L300 20" stroke="#ff3b3b" stroke-width="2.4" opacity=".9"/><circle class="beam" cx="300" cy="20" r="5" fill="#ff3b3b"/>
        <path d="M150 240 C150 200 152 170 156 150 L172 156 C170 180 170 210 172 240Z" fill="${f.suit}" ${S}/><circle cx="156" cy="138" r="10" fill="${sk}" ${S}/><rect x="146" y="124" width="22" height="6" rx="3" transform="rotate(-35 156 128)" fill="#9a9aa6" ${S2}/>`,
      fan: `<g transform="translate(170 168) rotate(22) scale(.82)"><path d="M0 0 L-46 -64 A80 80 0 0 1 46 -64 Z" fill="#fbf6ea" ${S}/>
        <path d="M0 -50 L0 -78 A28 28 0 0 1 24 -64 Z" fill="${VERM}"/><path d="M0 -50 L24 -64 A28 28 0 0 1 4 -78" fill="#7fb2a8" opacity="0"/>
        <circle cx="0" cy="-64" r="14" fill="none" stroke="${INK}" stroke-width="2"/><path d="M0 -64 L0 -78 M0 -64 L13 -60" stroke="${INK}" stroke-width="2"/>
        ${[-36, -18, 0, 18, 36].map(a => `<path d="M0 0 L${Math.sin(a * Math.PI / 180) * 80} ${-Math.cos(a * Math.PI / 180) * 80}" stroke="${INK}" stroke-width="1" opacity=".4"/>`).join('')}</g>
        <circle cx="170" cy="168" r="10" fill="${sk}" ${S}/>`,
      case: `<rect x="122" y="146" width="66" height="46" rx="6" fill="#3a2a22" ${S}/><path d="M144 146 v-9 h22 v9" fill="none" stroke="${INK}" stroke-width="3.2"/><path d="M122 164 h66" stroke="#d4a23c" stroke-width="2"/><rect x="150" y="160" width="10" height="8" fill="#d4a23c" ${S2}/>
        <circle cx="128" cy="168" r="10" fill="${sk}" ${S}/>`,
      katana: `<path class="beam" d="M168 150 L330 -10" stroke="#ff3b3b" stroke-width="7" stroke-linecap="round" opacity=".85"/><path class="beam" d="M168 150 L330 -10" stroke="#ffd0c8" stroke-width="2.4" stroke-linecap="round"/>
        <rect x="150" y="142" width="34" height="10" rx="4" transform="rotate(-45 167 147)" fill="#2b2b33" ${S2}/><circle cx="160" cy="156" r="11" fill="${sk}" ${S}/>
        <rect x="30" y="196" width="40" height="7" rx="3" transform="rotate(20 50 200)" fill="#2b2b33" ${S2}/>`,
    }[f.prop];
    return `<svg class="art foe" viewBox="0 0 220 240" aria-hidden="true">
      ${hairBack}
      <path d="M22 240 C24 190 38 160 70 146 L100 170 L130 146 C164 160 178 190 180 240 Z" fill="${f.suit}" ${S}/>
      <path d="M78 144 L100 196 L122 144 Z" fill="#fbf6ea" ${S2}/>
      <path d="M94 152 L106 152 L111 202 L100 216 L89 202 Z" fill="${f.tie}" ${S2}/><path d="M92 146 h16 l-3 8 h-10z" fill="${f.tie}" ${S2}/>
      <path d="M70 146 L96 206 L82 214 L60 156 M130 146 L104 206 L118 214 L140 156" fill="${f.suit}" ${S2}/>
      <g transform="translate(140 178)">${mon(f.mon, 18).replace('<svg', '<svg x="-9" y="-9"')}</g>
      <rect x="88" y="118" width="24" height="30" fill="${sk}" ${S2}/>
      <ellipse cx="66" cy="96" rx="6" ry="10" fill="${sk}" ${S2}/><ellipse cx="134" cy="96" rx="6" ry="10" fill="${sk}" ${S2}/>
      <path d="M66 90 C64 50 136 50 134 90 C134 122 120 136 100 136 C80 136 66 122 66 90Z" fill="${sk}" ${S}/>
      ${brows}${eyes}${age}
      <path d="M100 98 q-2 10 -6 14 q4 2 8 0" fill="none" stroke="${INK}" stroke-width="2"/>
      <path class="mouth" d="M90 122 q10 ${f.hair === 'bob' ? 4 : -2} 20 0" fill="none" stroke="${INK}" stroke-width="2.6"/>
      ${hairFront}
      <path d="M34 200 H186 L176 240 H44 Z" fill="#6b3f24" ${S}/><rect x="26" y="192" width="168" height="12" rx="3" fill="#8a5631" ${S}/>
      <path d="M52 214 H168 M56 226 H164" stroke="${INK}" stroke-width="1" opacity=".35"/>
      <g transform="translate(110 222)">${mon(f.mon, 26).replace('<svg', '<svg x="-13" y="-13"')}</g>
      ${props}
    </svg>`;
  });
}

// ------- Tanaka-san, your local partner: retired agent, golf bag, knows everyone ---------
function tanaka() {
  return slot('tanaka', () => `<svg class="art" viewBox="0 0 220 240" aria-hidden="true">
    <path d="M150 240 L188 60" stroke="#9a9aa6" stroke-width="5"/><path d="M180 60 l18 -4 l-4 12z" fill="#c9cdd6" ${S2}/>
    <path d="M24 240 C26 192 40 164 72 152 L100 168 L128 152 C160 164 174 192 176 240 Z" fill="#e9d6a6" ${S}/>
    <path d="M84 150 L100 172 L116 150" fill="#fbf6ea" ${S2}/><circle cx="100" cy="184" r="3" fill="${INK}"/><circle cx="100" cy="198" r="3" fill="${INK}"/>
    <rect x="88" y="124" width="24" height="28" fill="#efc9a4" ${S2}/>
    <ellipse cx="66" cy="98" rx="6" ry="10" fill="#efc9a4" ${S2}/><ellipse cx="134" cy="98" rx="6" ry="10" fill="#efc9a4" ${S2}/>
    <path d="M66 92 C64 54 136 54 134 92 C134 124 120 138 100 138 C80 138 66 124 66 92Z" fill="#efc9a4" ${S}/>
    <path d="M66 80 C68 58 132 56 134 80 C120 70 82 70 66 80Z" fill="#d9d6d0" ${S2}/>
    <path d="M58 70 C70 40 130 40 142 70 L150 74 L56 76 Z" fill="${VERM}" ${S}/><path d="M56 74 h100 q-10 8 -40 6" fill="${VERM}" ${S2}/>
    <circle cx="86" cy="98" r="10" fill="none" stroke="${INK}" stroke-width="2.6"/><circle cx="114" cy="98" r="10" fill="none" stroke="${INK}" stroke-width="2.6"/><path d="M96 98 h8" stroke="${INK}" stroke-width="2.6"/>
    <path d="M80 99 q6 -4 12 0 M108 99 q6 -4 12 0" fill="none" stroke="${INK}" stroke-width="2.2"/>
    <path d="M86 122 q14 10 28 0" fill="none" stroke="${INK}" stroke-width="2.6"/>
    <path d="M142 168 C150 150 160 130 172 118 L180 126 C170 138 164 156 160 176 Z" fill="#e9d6a6" ${S}/><circle cx="176" cy="118" r="10" fill="#efc9a4" ${S}/>
  </svg>`);
}

// ------- Small icons (cards, moods, swipe) ---------
function icon(name, size = 40) {
  const g = {
    pulse: `<path d="M24 40 C8 30 4 20 8 13 C12 6 21 7 24 14 C27 7 36 6 40 13 C44 20 40 30 24 40Z" fill="${VERM}" ${S}/><path d="M8 24 h9 l3 -6 l4 12 l3 -6 h13" fill="none" stroke="#fbf6ea" stroke-width="2.6"/>`,
    cane: `<path d="M28 44 V16 C28 6 16 6 16 14" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M28 44 V16 C28 6 16 6 16 14" fill="none" stroke="#c9a46a" stroke-width="3.4" stroke-linecap="round"/>`,
    arrow: `<path d="M6 38 L18 26 L26 32 L40 14" fill="none" stroke="${INK}" stroke-width="7"/><path d="M6 38 L18 26 L26 32 L40 14" fill="none" stroke="#e0782f" stroke-width="3.4"/><path d="M30 12 h12 v12" fill="none" stroke="${INK}" stroke-width="4"/>`,
    yen: `<circle cx="24" cy="24" r="17" fill="#e0a43a" ${S}/><path d="M16 13 L24 24 L32 13 M24 24 V36 M17 25 h14 M17 31 h14" fill="none" stroke="${INK}" stroke-width="3"/>`,
    bank: `<path d="M6 18 L24 7 L42 18 Z" fill="#fbf6ea" ${S}/><path d="M11 20 v14 M19 20 v14 M29 20 v14 M37 20 v14" stroke="${INK}" stroke-width="3.4"/><rect x="6" y="35" width="36" height="6" fill="#fbf6ea" ${S}/>`,
    scroll: `<rect x="10" y="9" width="28" height="30" fill="#fbf6ea" ${S}/><rect x="6" y="6" width="36" height="6" rx="3" fill="#7a4b2a" ${S2}/><rect x="6" y="36" width="36" height="6" rx="3" fill="#7a4b2a" ${S2}/><rect x="17" y="17" width="14" height="14" fill="${VERM}"/>`,
    mouth: `<path d="M6 10 h36 v22 h-18 l-9 8 v-8 h-9 z" fill="#fbf6ea" ${S}/><path d="M13 18 h22 M13 25 h14" stroke="${INK}" stroke-width="3"/>`,
    buzz: `<ellipse cx="25" cy="27" rx="13" ry="9" fill="#e0a43a" ${S}/><path d="M21 19 v16 M28 19 v16" stroke="${INK}" stroke-width="3"/><circle cx="38" cy="25" r="5" fill="${INK}"/><path d="M18 18 C10 6 4 12 12 20 M26 18 C26 4 34 6 30 18" fill="#dfeef2" ${S2}/><path d="M12 27 l-7 0" stroke="${INK}" stroke-width="3"/>`,
    golf: `<path d="M30 6 L18 38" stroke="${INK}" stroke-width="3.4"/><path d="M18 38 l-10 2 l2 -6z" fill="#9a9aa6" ${S2}/><circle cx="34" cy="38" r="5" fill="#fbf6ea" ${S2}/><path d="M30 6 l10 4 l-10 4z" fill="${VERM}" ${S2}/>`,
    ties: `<path d="M20 8 h8 l3 6 l-3 4 l5 20 l-9 6 l-9 -6 l5 -20 l-3 -4z" fill="${INDIGO}" ${S}/><path d="M18 26 l12 -6 M17 33 l14 -6" stroke="#e0a43a" stroke-width="3"/>`,
    stamp: `<rect x="8" y="8" width="32" height="32" rx="5" fill="${VERM}" ${S}/><text x="24" y="31" text-anchor="middle" font-family="Shippori Mincho B1, serif" font-weight="800" font-size="18" fill="#fbf6ea">印</text>`,
    shield: `<path d="M24 5 L40 11 V24 C40 34 32 40 24 44 C16 40 8 34 8 24 V11 Z" fill="${INDIGO}" ${S}/><path d="M17 24 l5 5 l10 -11" fill="none" stroke="#fbf6ea" stroke-width="3.6"/>`,
    bin: `<path d="M12 16 h24 l-3 26 h-18 z" fill="#c9a46a" ${S}/><path d="M9 16 h30 M19 10 h10 v6" fill="none" stroke="${INK}" stroke-width="3.2"/><path d="M19 22 l1 15 M28 22 l-1 15" stroke="${INK}" stroke-width="2"/>`,
    face: `<path d="M10 10 C10 30 16 42 24 42 C32 42 38 30 38 10 C30 14 18 14 10 10Z" fill="#fbf6ea" ${S}/><path d="M15 22 q4 -3 8 0 M25 22 q4 -3 8 0 M19 33 q5 3 10 0" fill="none" stroke="${INK}" stroke-width="2.4"/>`,
    cred: `<path d="M24 4 l6 12 l13 2 l-10 9 l3 13 l-12 -7 l-12 7 l3 -13 l-10 -9 l13 -2z" fill="#e0a43a" ${S}/>`,
    sound: `<path d="M8 18 h8 l10 -8 v28 l-10 -8 h-8 z" fill="#fbf6ea" ${S}/><path d="M32 16 q6 8 0 16 M36 11 q11 13 0 26" fill="none" stroke="${INK}" stroke-width="3"/>`,
    mute: `<path d="M8 18 h8 l10 -8 v28 l-10 -8 h-8 z" fill="#fbf6ea" ${S}/><path d="M32 18 l10 12 M42 18 l-10 12" stroke="${INK}" stroke-width="3.4"/>`,
    eye: `<path d="M4 24 C12 12 36 12 44 24 C36 36 12 36 4 24Z" fill="#fbf6ea" ${S}/><circle cx="24" cy="24" r="7" fill="${INK}"/>`,
    play: `<path d="M14 8 L40 24 L14 40 Z" fill="${VERM}" ${S}/>`,
    back: `<path d="M30 8 L14 24 L30 40" fill="none" stroke="${INK}" stroke-width="5"/>`,
  }[name] || '';
  return `<svg class="ico" viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true">${g}</svg>`;
}

// ------- Hanko: a red seal stamp ---------
function hanko(text, size = 120, col = VERM) {
  const ch = [...text];
  const two = ch.length === 2;
  return `<svg class="hanko" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true"><g filter="url(#inkbleed)">
    <rect x="6" y="6" width="88" height="88" rx="10" fill="none" stroke="${col}" stroke-width="7"/>
    ${two ? ch.map((c, i) => `<text x="50" y="${46 + i * 36}" text-anchor="middle" font-family="Shippori Mincho B1, serif" font-weight="800" font-size="36" fill="${col}">${c}</text>`).join('')
      : `<text x="50" y="66" text-anchor="middle" font-family="Shippori Mincho B1, serif" font-weight="800" font-size="52" fill="${col}">${text}</text>`}
  </g></svg>`;
}

// ------- The map: the Yamanote line loop over Tokyo (Fuji to the south-west, the bay to the south-east) ---------
const MAP_POS = {
  shibuya: 156, harajuku: 172, meguro: 140, ebisu: 128, shinagawa: 96, tamachi: 78,
  sugamo: -108, komagome: -90, ueno: -64, yanaka: -48, asakusa: -36, nippori: -20,
  ikebukuro: -142, akihabara: -24, kanda: 2, ryogoku: -8, tsukiji: 28, toyosu: 42,
  shinjuku: 188, roppongi: 50, akasaka: 62, toranomon: 36, nihonbashi: 18, tokyo: 14,
};
const MC = [200, 360], MR = [125, 225];
function mapXY(deg) { const a = deg * Math.PI / 180; return [MC[0] + Math.cos(a) * MR[0], MC[1] + Math.sin(a) * MR[1]]; }

function mapArt(state) {
  const base = slot('map', () => `<svg class="art" viewBox="0 0 400 740" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect width="400" height="740" fill="#efe0bd"/><rect width="400" height="740" fill="url(#asanoha)" opacity=".6"/>
      <rect width="400" height="70" fill="url(#topband)" opacity=".5"/>
      <path d="M260 0 C250 60 300 120 290 200 C284 250 330 300 400 320" fill="none" stroke="#5f8cc0" stroke-width="9" opacity=".45"/>
      <path d="M400 520 C340 560 330 610 346 650 C300 670 280 720 300 740 L400 740 Z" fill="${INDIGO}" ${S}/>
      <path d="M400 520 C340 560 330 610 346 650 C300 670 280 720 300 740 L400 740 Z" fill="url(#seigaiha)" opacity=".6"/>
      ${fuji(-30, 742, 150, 80, '#56688f')}${mist(-40, 700, 170, 14)}
      ${mist(250, 120, 180, 14, '#f7ecd2', .8)}${mist(-30, 300, 120, 12, '#f7ecd2', .7)}
      <rect width="400" height="740" filter="url(#fibre)"/></svg>`);
  let loop = '';
  for (let i = 0; i < 30; i++) { const [x, y] = mapXY(i * 12); loop += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2" fill="#fbf6ea" stroke="${INK}" stroke-width="1.6"/>`; }
  const open = (window.KRules && KRules.nextStops) ? KRules.nextStops(state).map(d => d.id) : [];
  const nextId = open[0] || (DISTRICTS.find(d => !state.won.includes(d.id)) || {}).id;
  const chapter = (window.KRules && KRules.currentChapter) ? KRules.currentChapter(state) : 1;
  const shown = DISTRICTS.filter(d => d.chapter === chapter);
  const stops = shown.map((d, idx) => {
    const ang = -140 + idx * (280 / Math.max(1, shown.length - 1));
    const [x, y] = mapXY(ang);
    const won = state.won.includes(d.id), next = open.includes(d.id), locked = !won && !next;
    const closed = (state.closed || []).includes(d.id);
    return `<g class="stop ${won ? 'won' : ''} ${next ? 'next' : ''} ${locked || closed ? 'locked' : ''}" data-go="${d.id}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" role="button" aria-label="${d.name}">
      ${next ? `<circle class="ring" r="26" fill="none" stroke="${VERM}" stroke-width="3.4"/>` : ''}
      <circle r="20" fill="${won ? VERM : locked || closed ? '#d8cfb8' : '#fbf6ea'}" ${S}/>
      <text y="5" text-anchor="middle" font-family="Hiragino Mincho ProN, serif" font-weight="800" font-size="13" fill="${won ? '#fbf6ea' : locked ? '#8a826e' : INK}">${d.jp}</text>
    </g>`;
  }).join('');
  return `<div class="mapwrap">${base}<svg class="art mapover" viewBox="0 0 400 740" preserveAspectRatio="xMidYMid meet">
    <ellipse cx="${MC[0]}" cy="${MC[1]}" rx="${MR[0]}" ry="${MR[1]}" fill="none" stroke="${INK}" stroke-width="14"/>
    <ellipse cx="${MC[0]}" cy="${MC[1]}" rx="${MR[0]}" ry="${MR[1]}" fill="none" stroke="#9acd32" stroke-width="8.5"/>
    ${loop}
    <g transform="translate(${MC[0]} ${MC[1]})"><rect x="-36" y="-17" width="72" height="34" rx="4" fill="#fbf6ea" ${S2}/><text y="7" text-anchor="middle" font-family="Shippori Mincho B1, serif" font-weight="800" font-size="18" fill="${INK}">山手線</text></g>
    ${stops}</svg></div>`;
}
