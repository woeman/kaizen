// Kaizen watch mode, part 2: twenty-four wide prints of Tokyo, one per stop, painted in five layers.
'use strict';
{
  const { T, INK, CREAM, VERM, INDIGO, GOLD, mix, Pen, canvas, texture, rng, hash, GRADES, SKIES, lerp } = KW;
  const W = 2700, H = 1080, G = 800;
  const flower = ['#d5362a', '#2f6a80', '#d9a441', '#3f7d5a'];
  // tod: light. wx: weather. sun: [x, y, r, colour]. walk: how many people. mv: things that move.
  const P = {
    shibuya: { tod: 'dusk', wx: 'none', sun: [980, 420, 120, '#e5402c'], walk: 12, gy: 830,
      far: (p, r, L) => { T.fuji(p, 1380, 800, 1100, 330, '#4a4a86', '#e6a98a'); T.city(p, r, -20, 2720, 830, 170, 360, { valley: 1, lit: .5, cols: ['#6d6690', '#7b6b90', '#5c5f8c'] }); T.mist(p, 640, 200, '#f3b486', .8); },
      mid: (p, r, L) => { T.tower(p, r, 420, 840, 220, 640, { body: '#3a4d78', top: 'curve', pat: 'vert', lit: .5 }); T.tower(p, r, 660, 840, 150, 460, { body: '#4d5e86', lit: .55, top: 'flat' }); T.tower(p, r, 1880, 840, 230, 700, { body: '#33456e', top: 'slant', lit: .5 }); T.tower(p, r, 2130, 840, 200, 500, { body: '#51608a', lit: .5 }); T.tower(p, r, 150, 840, 240, 520, { body: '#475882' }); T.tower(p, r, 2350, 840, 260, 620, { body: '#3f5078' });
        T.sign(p, 455, 260, 150, 300, VERM, '保険', L); T.sign(p, 690, 440, 90, 230, '#2f8a86', '渋谷', L); T.sign(p, 1925, 330, 140, 260, GOLD, '安心', L, INK); T.sign(p, 2160, 420, 110, 250, '#7a3a7a', '相談', L);
        p.shape(c => { c.ellipse(790, 790, 90, 60, 0, Math.PI, 0); }, '#3f7d5a', 4); },
      near: (p, r) => { T.ground(p, r, 830, '#54506e', '#2c3050', { flags: 0 }); for (let i = -9; i <= 9; i++) p.shape(KW.poly([[1350 + i * 62, 850], [1350 + i * 62 + 34, 850], [1350 + i * 210 + 118, 1090], [1350 + i * 210, 1090]]), '#f0dcb8', 0); },
      front: (p, r, L) => T.string(p, -20, 20, 2720, 40, 15, 34, [VERM, '#f0dcb0'], 40, L, ['祭', '保', '険']) },
    harajuku: { tod: 'day', wx: 'leaf', sun: [1650, 250, 80, '#e8553a'], walk: 7, gy: 860,
      far: (p, r) => { T.ridge(p, r, 640, 260, '#2f6a5c', '#a9c9a4', { trees: 1 }); T.mist(p, 560, 240, '#f4ecd0', .9); },
      mid: (p, r, L) => { for (const [x, s] of [[300, 640], [620, 560], [2060, 600], [2420, 660]]) T.tree(p, r, x, 850, s, 'green'); T.torii(p, 1300, 860, 720, 590); T.string(p, 1060, 420, 1540, 420, 5, 24, ['#f0dcb0'], 12, L); },
      near: (p, r, L) => { T.ground(p, r, 850, '#cbb98e', '#8f8262'); T.stairs(p, 1300, 850, 1090, 560, 1300, 6, '#bdb393'); T.stoneLantern(p, 780, 960, 330, L); T.stoneLantern(p, 1850, 960, 330, L); },
      front: (p, r) => { T.tree(p, r, 2640, 1180, 900, 'ginkgo', { lean: -.8 }); T.tree(p, r, 40, 1180, 860, 'ginkgo', { lean: .8 }); } },
    meguro: { tod: 'dawn', wx: 'petals', sun: [1500, 380, 100, '#ec5a3e'], walk: 6, gy: 800,
      far: (p, r) => { T.city(p, r, -20, 2720, 760, 90, 240, { valley: 1, lit: .15, cols: ['#8fa0ac', '#a3a8a8', '#7f94a4'] }); T.mist(p, 560, 220, '#f6d8b6', .9); },
      mid: (p, r, L) => { for (let i = 0; i < 5; i++) { T.house(p, r, 60 + i * 210, 770, 190, 170 + r() * 60, {}); T.house(p, r, 1700 + i * 210, 770, 190, 170 + r() * 60, {}); } p.rect(-10, 768, 2720, 60, '#a89f8a', 4); T.water(p, r, 826, 1090, '#4b8ba0', '#1c4f75'); T.bridge(p, 960, 1760, 800, 120); },
      near: (p, r) => { for (const [x, s, l] of [[250, 720, .9], [640, 560, .7], [2080, 600, -.7], [2470, 740, -.9]]) T.tree(p, r, x, 900, s, 'cherry', { lean: l }); },
      front: (p, r) => T.tree(p, r, 2560, 1230, 1150, 'cherry', { lean: -1 }) },
    ebisu: { tod: 'dusk', wx: 'none', sun: [720, 380, 90, '#e8492f'], walk: 8, gy: 830,
      far: (p, r) => { T.city(p, r, -20, 2720, 800, 160, 400, { valley: 1, lit: .45, cols: ['#6a5f86', '#7d6a88'] }); T.mist(p, 600, 220, '#f0a878', .85); },
      mid: (p, r, L) => { p.rect(860, 430, 800, 410, '#a5472f', 5); for (let y = 450; y < 830; y += 18) { p.c.globalAlpha = .18; p.line(c => { c.moveTo(860, y); c.lineTo(1660, y); }, 2); p.c.globalAlpha = 1; } for (let i = 0; i < 6; i++) { p.shape(c => { const x = 910 + i * 122; c.moveTo(x, 700); c.lineTo(x, 560); c.arc(x + 40, 560, 40, Math.PI, 0); c.lineTo(x + 80, 700); c.closePath(); }, '#ffd07a', 4); L.push([950 + i * 122, 620, 150, '#ffb454']); } p.rect(840, 720, 840, 16, '#e9d8b0', 4); T.roof(p, 1260, 430, 940, 150, '#3f5a56', { k: .3 }); for (const x of [900, 1620]) { p.rect(x - 60, 300, 120, 250, '#b2523a', 4); T.roof(p, x, 300, 190, 110, '#3f5a56', { k: .03, orn: 0 }); } T.house(p, r, 250, 835, 440, 260, { lit: 1, lights: L, sign: '麦' }); T.house(p, r, 1840, 835, 420, 280, { lit: 1, lights: L, sign: '酒' }); },
      near: (p, r, L) => { T.ground(p, r, 830, '#7a6a72', '#3a3654'); T.pine(p, r, 730, 900, 480); T.pine(p, r, 1800, 910, 430); },
      front: (p, r, L) => T.string(p, -20, -10, 2720, 30, 13, 36, ['#f0dcb0', VERM, '#f0dcb0'], 50, L, ['酒', '宴', '福']) },
    shinagawa: { tod: 'dawn', wx: 'gulls', sun: [1240, 470, 120, '#e8492f'], walk: 0, gy: 960, mv: 'train',
      far: (p, r) => { T.fuji(p, 1900, 660, 900, 260, '#5a7a9a', '#f0c8a4'); T.ridge(p, r, 660, 90, '#6d8ea2', '#dcc4a8', { fade: 30 }); },
      mid: (p, r) => { T.water(p, r, 655, 1090, '#79a8b4', '#1d5378'); T.boat(p, 700, 760, 90, { sail: 1 }); T.boat(p, 1540, 730, 66, { sail: 1 }); T.boat(p, 1050, 700, 40, { sail: 1 }); T.city(p, r, 1960, 2720, 720, 160, 470, { lit: .2, cols: ['#4f7488', '#3d6278', '#64879a'] }); T.city(p, r, -20, 520, 720, 160, 430, { lit: .2, cols: ['#4f7488', '#3d6278'] }); },
      near: (p, r) => { for (let i = 0; i < 9; i++) { p.shape(c => { const x = -60 + i * 340; c.moveTo(x, 1090); c.lineTo(x, 900); c.quadraticCurveTo(x + 170, 790, x + 340, 900); c.lineTo(x + 340, 1090); c.lineTo(x + 300, 1090); c.lineTo(x + 300, 950); c.quadraticCurveTo(x + 170, 850, x + 40, 950); c.lineTo(x + 40, 1090); c.closePath(); }, '#9a9484', 4); } p.rect(-10, 850, 2720, 34, '#b3ac98', 4); p.line(c => { c.moveTo(0, 838); c.lineTo(2700, 838); }, 7); },
      front: (p, r) => T.pine(p, r, 2480, 1220, 1000, { dir: -1 }) },
    tamachi: { tod: 'night', wx: 'none', sun: [1690, 250, 96, '#f6e6bb'], walk: 7, gy: 850, stars: 1,
      far: (p, r) => { T.ridge(p, r, 740, 130, '#1c335e', '#5b7596', {}); T.city(p, r, -20, 2720, 800, 120, 330, { valley: 1, lit: .55 }); T.mist(p, 640, 200, '#7f94ac', .7); },
      mid: (p, r, L) => { T.latticeTower(p, 1230, 850, 720, L); T.city(p, r, -20, 760, 850, 200, 460, { lit: .6, top: null }); T.city(p, r, 1780, 2720, 850, 200, 460, { lit: .6 }); for (let i = 0; i < 9; i++) T.tree(p, r, 760 + i * 120, 860, 130 + r() * 60, 'green'); },
      near: (p, r, L) => { T.ground(p, r, 850, '#4a5a7a', '#1d2747'); T.roof(p, 1230, 1000, 10, 4); T.house(p, r, 160, 900, 460, 230, { lit: 1, lights: L }); T.house(p, r, 2060, 900, 480, 230, { lit: 1, lights: L }); },
      front: (p, r) => T.pine(p, r, 120, 1230, 1050, { dir: 1 }) },
    sugamo: { tod: 'autumn', wx: 'maple', sun: [900, 300, 96, '#df3d28'], walk: 10, gy: 860,
      far: (p, r) => { T.ridge(p, r, 720, 260, '#8a4a5a', '#f0b07a', { trees: 1 }); T.mist(p, 560, 260, '#f7cf94', .9); },
      mid: (p, r, L) => { T.house(p, r, 120, 860, 400, 330, { sign: '餅', lights: L, lit: 1 }); T.house(p, r, 560, 860, 330, 280, { sign: '茶', lit: 1, lights: L }); T.house(p, r, 1660, 860, 350, 300, { sign: '薬', lit: 1, lights: L }); T.house(p, r, 2060, 860, 460, 340, { sign: '湯', lit: 1, lights: L }); p.rect(1040, 560, 60, 300, VERM, 4); p.rect(1420, 560, 60, 300, VERM, 4); p.rect(1040, 560, 440, 60, '#9a2c22', 4); T.roof(p, 1260, 550, 760, 190, '#3a4150', { k: .28, orn: GOLD }); T.lantern(p, 1260, 720, 88, VERM, '巣鴨', L); },
      near: (p, r, L) => { T.ground(p, r, 860, '#c99a6a', '#7a4a3a'); for (const x of [600, 1900]) T.stoneLantern(p, x, 1000, 300, L); },
      front: (p, r) => { T.tree(p, r, 2600, 1240, 1080, 'maple', { lean: -.9 }); T.string(p, -20, -20, 1500, 60, 7, 34, [VERM, '#f0dcb0'], 40); } },
    komagome: { tod: 'autumn', wx: 'maple', sun: [1640, 270, 80, '#e2472e'], walk: 0, gy: 880, 
      far: (p, r) => { T.ridge(p, r, 700, 240, '#7a5a5a', '#f2c08a', { trees: 1 }); T.mist(p, 560, 220, '#f8dcae', .95); T.kasumi(p, r, 300, 380, 900, 3, 34, '#f6d58f', 3); },
      mid: (p, r, L) => { for (const [x, s, k] of [[260, 480, 'maple'], [560, 400, 'ginkgo'], [900, 330, 'maple'], [1900, 380, 'maple'], [2240, 460, 'ginkgo'], [2540, 520, 'maple']]) T.tree(p, r, x, 780, s, k); T.house(p, r, 1420, 770, 330, 190, { sign: '庵', door: 0 }); p.shape(KW.blob([[-60, 800], [500, 760], [1300, 780], [2000, 756], [2760, 790], [2760, 860], [1400, 830], [-60, 870]]), '#8a9a5a', 4); T.water(p, r, 836, 1090, '#6f9a9a', '#27566e'); T.bridge(p, 700, 1240, 850, 90, '#8a8a78'); },
      near: (p, r, L) => { p.shape(KW.blob([[1500, 1100], [1700, 960], [2100, 930], [2760, 900], [2760, 1120]]), '#6b8a4e', 4); p.shape(KW.blob([[-60, 920], [300, 950], [620, 1000], [760, 1110], [-60, 1130]]), '#6b8a4e', 4); T.stoneLantern(p, 1880, 1000, 380, L); T.pine(p, r, 2300, 990, 620, { dir: -1 }); },
      front: (p, r) => T.tree(p, r, 60, 1250, 1100, 'maple', { lean: .9 }) },
    ueno: { tod: 'day', wx: 'petals', sun: [1720, 240, 84, '#e34a30'], walk: 8, gy: 860,
      far: (p, r) => { T.ridge(p, r, 690, 200, '#3a7a78', '#cfd8b0', { trees: 1 }); T.mist(p, 560, 220, '#f6eccc', .95); },
      mid: (p, r, L) => { for (const [x, s] of [[200, 430], [520, 470], [1700, 440], [2020, 500], [2400, 460]]) T.tree(p, r, x, 830, s, 'cherry'); T.pagoda(p, 1160, 840, 380, 5); for (const [x, s] of [[860, 330], [1470, 340]]) T.tree(p, r, x, 850, s, 'cherry'); },
      near: (p, r, L) => { T.ground(p, r, 850, '#d8bb8c', '#9a7a58'); T.stoneLantern(p, 700, 960, 300, L); T.stoneLantern(p, 1640, 960, 300, L); for (let i = 0; i < 500; i++) p.circ(r() * W, 865 + r() * 210, 3 + r() * 5, ['#f4b8c4', '#fbdde0'][i & 1], 0); },
      front: (p, r) => { T.tree(p, r, 2580, 1230, 1120, 'cherry', { lean: -1 }); T.tree(p, r, 40, 1290, 1050, 'cherry', { lean: 1 }); } },
    yanaka: { tod: 'dusk', wx: 'crows', sun: [1250, 480, 170, '#e8452c'], walk: 4, gy: 900,
      far: (p, r) => { T.city(p, r, -20, 2720, 760, 60, 200, { valley: 1, lit: .3, cols: ['#8a5a78', '#7a5078'] }); T.mist(p, 560, 240, '#f7a866', .85); },
      mid: (p, r, L) => { T.house(p, r, 60, 900, 380, 330, { lit: 1, lights: L, sign: '猫' }); T.house(p, r, 470, 880, 330, 260, { lit: 1, lights: L, sign: '豆' }); T.house(p, r, 810, 850, 210, 170, { lit: 1, lights: L }); T.house(p, r, 1480, 850, 220, 180, { lit: 1, lights: L }); T.house(p, r, 1720, 880, 340, 280, { lit: 1, lights: L, sign: '紙' }); T.house(p, r, 2090, 900, 440, 340, { lit: 1, lights: L, sign: '花' }); p.line(c => { c.moveTo(0, 420); c.quadraticCurveTo(1300, 640, 2700, 400); c.moveTo(0, 460); c.quadraticCurveTo(1300, 680, 2700, 430); }, 3); },
      near: (p, r, L) => { T.ground(p, r, 890, '#a86a58', '#4a3350', { flags: 0 }); T.stairs(p, 1250, 850, 1100, 420, 1500, 8, '#b58a70'); for (const x of [960, 1540]) T.lantern(p, x, 800, 40, '#f0dcb0', '谷', L); },
      front: (p, r) => T.roof(p, 2500, 1090, 1100, 260, '#2a3048', { k: .3 }) },
    asakusa: { tod: 'festival', wx: 'fireworks', sun: null, walk: 14, gy: 870, stars: 1,
      far: (p, r, L) => { T.ridge(p, r, 760, 150, '#3a1f5a', '#a0406a', {}); T.pagoda(p, 1900, 800, 330, 5, { lit: 1, lights: L }); T.mist(p, 640, 220, '#e8683c', .7); },
      mid: (p, r, L) => { for (const x of [820, 1080, 1420, 1680]) p.rect(x, 470, 60, 410, VERM, 5); p.rect(780, 420, 1000, 90, '#a82c22', 5); T.roof(p, 1280, 420, 1260, 230, '#3a3a50', { k: .26, orn: GOLD, under: '#c8482f' }); T.lantern(p, 1280, 690, 150, VERM, '雷門', L); L.push([1280, 690, 620, '#ff8a3a']); T.lantern(p, 975, 650, 60, '#f0dcb0', '志', L); T.lantern(p, 1585, 650, 60, '#f0dcb0', '志', L); T.house(p, r, 100, 880, 600, 300, { lit: 1, lights: L }); T.house(p, r, 1880, 880, 640, 300, { lit: 1, lights: L }); },
      near: (p, r) => T.ground(p, r, 870, '#8a3a4a', '#2c1a40'),
      front: (p, r, L) => { T.string(p, -20, 10, 1000, 60, 6, 42, [VERM, '#f0dcb0'], 50, L, ['祭']); T.string(p, 1700, 60, 2720, 10, 6, 42, ['#f0dcb0', VERM], 50, L, ['祭']); } },
    nippori: { tod: 'dawn', wx: 'none', sun: [1330, 330, 140, '#e2402a'], walk: 6, gy: 860, mv: 'cloth',
      far: (p, r) => { T.ridge(p, r, 720, 180, '#5f7f96', '#f0c4a0', {}); T.mist(p, 560, 240, '#f8d6b0', .95); },
      mid: (p, r, L) => { for (let i = 0; i < 5; i++) { T.house(p, r, 40 + i * 230, 870, 210, 190 + r() * 90, { sign: '布' }); T.house(p, r, 1560 + i * 230, 870, 210, 190 + r() * 90, { sign: '糸' }); } },
      near: (p, r) => { T.ground(p, r, 865, '#c9b08a', '#7f6a5c'); for (const x of [420, 1010, 1690, 2280]) { p.rect(x - 9, 240, 18, 780, '#7a5a3a', 4); p.circ(x, 236, 14, GOLD, 4); } p.line(c => { c.moveTo(0, 268); c.lineTo(2700, 268); }, 9, '#7a5a3a'); },
      front: null },
    ikebukuro: { tod: 'night', wx: 'owls', sun: [820, 230, 90, '#f6e6bb'], walk: 10, gy: 850, stars: 1,
      far: (p, r) => { T.city(p, r, -20, 2720, 820, 260, 560, { valley: 1, lit: .6 }); T.mist(p, 660, 180, '#5a7898', .7); },
      mid: (p, r, L) => { T.tower(p, r, 1080, 860, 260, 700, { body: '#4a628c', top: 'step', pat: 'vert', lit: .65 }); T.tower(p, r, 520, 860, 260, 420, { body: '#5a4a78', lit: .6 }); T.tower(p, r, 1560, 860, 280, 460, { body: '#3f6a86', lit: .6, top: 'dome' }); T.sign(p, 560, 500, 110, 300, '#c8386a', '池袋', L); T.sign(p, 1620, 540, 200, 110, '#2f9a90', '梟', L); T.sign(p, 1380, 620, 90, 220, GOLD, '薬', L, INK); T.city(p, r, -20, 500, 860, 240, 480, { lit: .6 }); T.city(p, r, 1880, 2720, 860, 240, 500, { lit: .6 }); },
      near: (p, r, L) => { T.ground(p, r, 850, '#4b5a80', '#1c2448'); for (const x of [420, 900, 1420, 1900, 2380]) { p.rect(x - 5, 600, 10, 330, INK, 0); T.lantern(p, x, 580, 40, '#f0dcb0', '', L); } },
      front: (p, r) => T.tree(p, r, 2620, 1220, 1000, 'green', { lean: -.9 }) },
    akihabara: { tod: 'night', wx: 'rain', sun: null, walk: 12, gy: 850, reflect: 1,
      far: (p, r, L) => { T.city(p, r, -20, 2720, 820, 240, 520, { valley: 1, lit: .7, win: '#8fe6d6' }); T.mist(p, 620, 230, '#3d7a90', .75); },
      mid: (p, r, L) => { const C = ['#e0385a', '#22a79a', '#e8a22c', '#7a4ac0', '#2f7ad0', '#e8562c'], S = ['電気', '保険', '修理', '電脳', '安全', '停止', '復旧', '警報', '再起動']; [[60, 280, 470], [350, 260, 580], [620, 240, 420], [870, 200, 330], [1500, 220, 350], [1730, 260, 440], [2000, 280, 600], [2290, 320, 500]].forEach(([x, w, h], i) => { T.tower(p, r, x, 860, w, h, { body: ['#3a4a78', '#2f4066', '#463c70'][i % 3], lit: .6, win: '#a8ecdc', top: 'flat', side: .12 }); for (let k = 0; k < 2; k++) { const v = (i + k) % 2; v ? T.sign(p, x + 16 + k * w * .46, 860 - h + 40 + k * 60, 76, 210 + r() * 60, C[(i * 2 + k) % 6], S[(i * 2 + k) % 9], L) : T.sign(p, x + 20, 860 - h * .42, w - 44, 84, C[(i * 2 + k) % 6], '電', L); } }); T.sign(p, 1070, 560, 300, 90, '#d5362a', '電', L); p.rect(870, 650, 880, 26, '#8aa0a8', 4); },
      near: (p, r) => T.ground(p, r, 850, '#3b5074', '#141d3c'), front: null },
    kanda: { tod: 'snow', wx: 'snow', sun: [1700, 280, 70, '#e0553c'], walk: 7, gy: 860,
      far: (p, r) => { T.ridge(p, r, 700, 220, '#7f93a8', '#dfe0da', { trees: 1 }); T.mist(p, 540, 260, '#efe9da', .95); },
      mid: (p, r, L) => { const S = ['本', '古書', '地図', '辞書', '帳', '版画', '詩']; for (let i = 0; i < 7; i++) { const x = 40 + i * 375, h = 270 + r() * 90; T.house(p, r, x, 865, 340, h, { lit: 1, lights: L, sign: S[i][0], roof: '#6c7c90' }); T.sign(p, x + 268, 865 - h * .98, 58, 160, '#7a4a2e', S[i], null, '#f7dc9a'); p.c.globalAlpha = .95; T.roof(p, x + 170, 865 - h - 14, 400, h * .27, '#f6f3ea', { k: .37, orn: 0, under: '#dfe3e6' }); p.c.globalAlpha = 1; } },
      near: (p, r) => { T.ground(p, r, 860, '#e8e6e0', '#b9c2cc', { flags: 0 }); const C = ['#a83a30', '#2f5a7a', '#c9963a', '#3f7058', '#6a4a70']; for (const [bx, n] of [[640, 7], [900, 4], [1700, 6], [1960, 8]]) for (let i = 0; i < n; i++) p.rrect(bx + (r() - .5) * 26, 960 - i * 25, 150 + r() * 30, 25, 3, C[(i + bx) % 5], 3.5); },
      front: (p, r) => T.tree(p, r, 2580, 1220, 1050, 'snow', { lean: -.9 }) },
    ryogoku: { tod: 'night', wx: 'fireworks', sun: null, walk: 6, gy: 900, stars: 1,
      far: (p, r) => { T.ridge(p, r, 690, 110, '#142a52', '#3d5a80', {}); T.city(p, r, 1500, 2720, 700, 40, 130, { lit: .7 }); },
      mid: (p, r, L) => { T.water(p, r, 690, 1090, '#1f3f6c', '#0d1c40'); T.house(p, r, 60, 720, 260, 120, { lit: 1, lights: L }); T.boat(p, 1500, 800, 110, {}); T.string(p, 1410, 700, 1600, 700, 4, 14, [VERM], 6, L); T.boat(p, 2100, 770, 80, {}); T.string(p, 2040, 700, 2170, 700, 3, 11, ['#f0dcb0'], 6, L); T.roof(p, 960, 620, 900, 230, '#2f8a78', { k: .12, orn: GOLD, under: '#d8c08a' }); p.rect(590, 640, 740, 130, '#d9c394', 4); for (let i = 0; i < 9; i++) { p.rect(618 + i * 80, 660, 44, 80, '#ffd07a', 3); L.push([640 + i * 80, 700, 100, '#ffb454']); } },
      near: (p, r, L) => { p.shape(KW.blob([[-60, 930], [700, 900], [1500, 910], [2760, 890], [2760, 1120], [-60, 1120]]), '#3a4668', 4); },
      front: (p, r) => { for (let i = 0; i < 4; i++) { const x = [130, 330, 2380, 2580][i], c = flower[i]; p.rect(x - 60, 40, 9, 1060, '#6a4a30', 3); p.rect(x - 52, 60, 116, 760, c, 4); p.vtext(['大一番', '保険場', '横綱級', '千秋楽'][i], x + 6, 190, 104, CREAM, 1.5, { w: 800 }); } } },
    tsukiji: { tod: 'rain', wx: 'rain', sun: [900, 330, 74, '#e4603e'], walk: 8, gy: 880, reflect: 1,
      far: (p, r) => { T.ridge(p, r, 660, 150, '#4b6d84', '#a8b8b0', {}); T.mist(p, 520, 240, '#c9d0c2', .8); },
      mid: (p, r, L) => { T.water(p, r, 650, 1000, '#5d8a98', '#1e4a66'); T.boat(p, 600, 760, 150, { sail: 1 }); T.boat(p, 1030, 710, 80, { sail: 1 }); T.house(p, r, 1420, 890, 420, 300, { lit: 1, lights: L, sign: '魚' }); T.house(p, r, 1880, 890, 400, 330, { lit: 1, lights: L, sign: '寿' }); T.house(p, r, 2320, 890, 380, 300, { lit: 1, lights: L, sign: '貝' }); },
      near: (p, r, L) => { T.ground(p, r, 880, '#8a7a66', '#4a4a56'); for (let i = 0; i < 9; i++) { const x = 160 + i * 130; p.rrect(x, 900 + (i % 3) * 14, 110, 60, 5, '#b98a50', 4); for (let k = 0; k < 3; k++) p.ell(x + 26 + k * 30, 900 + (i % 3) * 14, 22, 11, -.5, ['#7fa8b4', '#d8603e', '#a8b8b8'][(i + k) % 3], 3); } for (const x of [1500, 1960, 2400]) T.lantern(p, x, 640, 40, VERM, '市', L); },
      front: (p, r) => T.willow(p, r, 2640, 1130, 1200) },
    toyosu: { tod: 'storm', wx: 'storm', img: 'kite-bay/bay.jpg', sun: null, walk: 0, gy: 960 },
    shinjuku: { tod: 'night', wx: 'rain', sun: [1330, 210, 80, '#f6e6bb'], walk: 14, gy: 860, reflect: 1,
      far: (p, r) => { T.city(p, r, -20, 2720, 820, 360, 720, { valley: 1, lit: .65 }); T.mist(p, 640, 200, '#6a7aa0', .7); },
      mid: (p, r, L) => { [[80, 250, 760], [360, 200, 640], [590, 230, 820], [850, 170, 520], [1560, 190, 560], [1780, 240, 860], [2050, 210, 680], [2290, 280, 780]].forEach(([x, w, h], i) => T.tower(p, r, x, 870, w, h, { body: ['#3b4f80', '#4a4278', '#2f5678'][i % 3], lit: .6, top: ['slant', 'step', 'curve', 'flat', 'flat', 'mast', 'slant', 'step'][i], pat: ['vert', 'grid', 'horiz'][i % 3] })); [[640, 420, '#e0385a', '新宿'], [390, 520, '#22a79a', '歌舞'], [1600, 500, '#e8a22c', '横丁'], [1830, 380, '#d5362a', '保険'], [2090, 540, '#7a4ac0', '占い'], [900, 600, '#2f7ad0', '酒場']].forEach(s => T.sign(p, s[0], s[1], 96, 260, s[2], s[3], L)); },
      near: (p, r, L) => { T.ground(p, r, 860, '#3d4a74', '#121a38'); T.string(p, 640, 660, 2060, 660, 11, 28, [VERM], 26, L); }, front: null },
    roppongi: { tod: 'night', wx: 'none', sun: [1600, 340, 190, '#f3c26a'], walk: 6, gy: 880, stars: 1,
      far: (p, r) => { T.city(p, r, -20, 2720, 800, 150, 380, { valley: 1, lit: .6, win: '#f3c878', cols: ['#4a3f70', '#5a4678', '#3f3a68'] }); T.mist(p, 600, 240, '#a86a80', .6); },
      mid: (p, r, L) => { T.tower(p, r, 1010, 880, 330, 760, { body: '#5a5a94', top: 'curve', pat: 'horiz', lit: .7 }); p.shape(KW.blob([[-60, 900], [400, 780], [900, 800], [1500, 790], [2100, 760], [2760, 860], [2760, 1000], [-60, 1000]]), '#3a4a5c', 4); for (let i = 0; i < 9; i++) T.tree(p, r, 120 + i * 300, 850, 170 + r() * 80, 'plum'); for (let i = 0; i < 10; i++) T.lantern(p, 200 + i * 250, 880, 24, '#f0dcb0', '', L); },
      near: (p, r, L) => { T.ground(p, r, 890, '#5a4a70', '#241c40'); const x = 1980, y = 930; for (let i = 0; i < 8; i++) { const s = i < 4 ? -1 : 1, k = i % 4; p.brush([[x, y - 330], [x + s * (90 + k * 46), y - 460 + k * 34], [x + s * (150 + k * 66), y - 120 - k * 6], [x + s * (170 + k * 78), y + 30 - k * 16]], 22, INK, .8, .25); } p.ell(x, y - 350, 80, 58, 0, '#2a2640', 5); p.ell(x + 10, y - 270, 36, 30, 0, '#2a2640', 5); for (let i = 0; i < 5; i++) p.circ(x - 24 + i * 12, y - 330 + (i % 2) * 16, 7, '#f6e6bb', 2); },
      front: null },
    akasaka: { tod: 'autumn', wx: 'maple', sun: null, walk: 0, gy: 1000,
      far: (p, r) => { T.ridge(p, r, 560, 380, '#6a3a44', '#d8855a', { trees: 1 }); T.ridge(p, r, 760, 300, '#4a5a44', '#c89a5a', { trees: 1 }); T.mist(p, 640, 220, '#f2b06a', .7); },
      mid: (p, r, L) => { for (const [x, s, k] of [[220, 640, 'maple'], [560, 540, 'green'], [1960, 560, 'maple'], [2360, 660, 'green']]) T.tree(p, r, x, 960, s, k); T.stairs(p, 1260, 420, 1100, 120, 760, 15, '#9a9282'); for (let i = 0; i < 9; i++) { const t = i / 8, k = Math.pow(t, 1.8), w = lerp(150, 1060, k), y = lerp(440, 1130, k); T.torii(p, 1260, y, w, w * .84); L.push([1260, y - w * .5, w * .6, '#ff8a4a']); } },
      near: (p, r, L) => { p.shape(KW.blob([[-60, 980], [300, 930], [620, 1000], [760, 1110], [-60, 1130]]), '#5a5a3e', 4); p.shape(KW.blob([[1800, 1110], [2000, 1000], [2400, 940], [2760, 980], [2760, 1130]]), '#5a5a3e', 4); T.stoneLantern(p, 520, 1050, 400, L); T.stoneLantern(p, 2020, 1050, 400, L); },
      front: null },
    toranomon: { tod: 'night', wx: 'fireflies', sun: [1420, 330, 150, '#f6e6bb'], walk: 0, gy: 960, stars: 1,
      far: (p, r) => { T.tower(p, r, 1000, 900, 200, 700, { body: '#3a5a7a', top: 'slant', pat: 'vert', lit: .6 }); T.mist(p, 560, 300, '#5b8a90', .8); for (let i = 0; i < 26; i++) T.bamboo(p, r, r() * W, -40, 1000, 16, '#4a7a78', (r() - .5) * 60); T.mist(p, 640, 260, '#4f8088', .7); },
      mid: (p, r, L) => { for (let i = 0; i < 20; i++) { const x = r() * W; if (Math.abs(x - 1350) < 330) continue; T.bamboo(p, r, x, -40, 1010, 32, '#4f8a62', (r() - .5) * 80); } T.roof(p, 1330, 610, 700, 170, '#2f3f50', { k: .3, orn: GOLD }); for (const x of [1080, 1520]) p.rect(x, 620, 54, 380, '#7a3a2a', 5); p.rect(1134, 660, 386, 340, '#3a2a30', 4); p.rect(1140, 666, 180, 330, '#8a4a34', 4); p.rect(1334, 666, 180, 330, '#8a4a34', 4); p.text('虎', 1232, 830, 130, GOLD, { w: 800 }); p.text('門', 1424, 830, 130, GOLD, { w: 800 }); T.lantern(p, 1050, 760, 44, '#f0dcb0', '虎', L); T.lantern(p, 1604, 760, 44, '#f0dcb0', '門', L); },
      near: (p, r) => { T.ground(p, r, 980, '#4a6a5a', '#1a2f3a', { flags: 0 }); T.stairs(p, 1330, 985, 1100, 460, 760, 4, '#8a9088'); },
      front: (p, r) => { for (const x of [60, 210, 2440, 2600]) T.bamboo(p, r, x, -40, 1120, 62, '#3f7a58', (r() - .5) * 60); } },
    nihonbashi: { tod: 'snow', wx: 'snow', sun: [1900, 300, 86, '#dc4a34'], walk: 9, gy: 760, bridge: 1,
      far: (p, r) => { T.fuji(p, 1160, 720, 1300, 420, '#6b84a0', '#dfdfd8'); T.mist(p, 560, 200, '#ece6d8', .95); T.city(p, r, 1900, 2720, 760, 60, 190, { lit: .4, cols: ['#8fa0b0', '#7d90a4'] }); },
      mid: (p, r, L) => { for (let i = 0; i < 4; i++) { T.house(p, r, 30 + i * 200, 800, 190, 150 + r() * 50, { lit: 1, lights: L, roof: '#e9e9e4' }); T.house(p, r, 1950 + i * 200, 800, 190, 150 + r() * 50, { lit: 1, lights: L, roof: '#e9e9e4' }); } T.water(p, r, 800, 1090, '#6f93a8', '#254a70'); T.boat(p, 620, 960, 120, {}); T.boat(p, 2120, 930, 100, {}); },
      near: (p, r) => { T.bridge(p, 640, 2060, 900, 190, '#a5432e'); },
      front: (p, r) => T.pine(p, r, 90, 1240, 1050, { dir: 1, c: '#3f6a62' }) },
    tokyo: { tod: 'dusk', wx: 'embers', sun: [1350, 330, 210, '#e2331f'], walk: 12, gy: 870,
      far: (p, r) => { T.city(p, r, -20, 2720, 800, 300, 640, { valley: 1, lit: .5, cols: ['#5a4478', '#6a4a7a', '#4a3f70'] }); T.mist(p, 560, 260, '#f08a5a', .75); },
      mid: (p, r, L) => { const wing = (x, w, n) => { p.rect(x, 600, w, 280, '#a8452e', 5); p.rect(x, 736, w, 14, CREAM, 3); p.rect(x, 612, w, 12, CREAM, 3); for (let i = 0; i < n; i++) for (const y of [640, 768]) { const xx = x + 22 + i * (w - 30) / n; p.shape(c => { c.moveTo(xx, y + 74); c.lineTo(xx, y + 16); c.arc(xx + 17, y + 16, 17, Math.PI, 0); c.lineTo(xx + 34, y + 74); c.closePath(); }, '#ffd48a', 3.5); if (i % 2) L.push([xx + 17, y + 40, 90, '#ffae50']); } p.shape(KW.poly([[x - 10, 600], [x + 26, 540], [x + w - 26, 540], [x + w + 10, 600]]), '#3f4a5e', 5); for (let i = 1; i < n; i += 2) p.shape(KW.poly([[x + i * w / n, 584], [x + i * w / n + 24, 540], [x + i * w / n + 48, 584]]), '#a8452e', 3); }; wing(420, 640, 10); wing(1640, 640, 10); wing(1000, 700, 10); for (const [x, s] of [[640, 1], [1350, 1.25], [2060, 1]]) { p.rect(x - 120 * s, 520, 240 * s, 360, '#b04a32', 5); p.rect(x - 120 * s, 620, 240 * s, 12, CREAM, 3); for (let i = 0; i < 3; i++) p.shape(c => { const a = x - 88 * s + i * 66 * s; c.moveTo(a, 740); c.lineTo(a, 670); c.arc(a + 22 * s, 670, 22 * s, Math.PI, 0); c.lineTo(a + 44 * s, 740); c.closePath(); }, '#ffd48a', 4); p.shape(c => { c.moveTo(x - 134 * s, 522); c.bezierCurveTo(x - 130 * s, 400, x - 60 * s, 350, x, 340); c.bezierCurveTo(x + 60 * s, 350, x + 130 * s, 400, x + 134 * s, 522); c.closePath(); }, '#475668', 5); for (let i = -2; i <= 2; i++) p.line(c => { c.moveTo(x + i * 52 * s, 520); c.quadraticCurveTo(x + i * 40 * s, 400, x + i * 8, 344); }, 3); p.circ(x, 450, 26 * s, CREAM, 4); p.line(c => { c.moveTo(x, 450); c.lineTo(x, 434); c.moveTo(x, 450); c.lineTo(x + 12, 456); }, 4); p.rect(x - 14, 306, 28, 38, '#475668', 4); p.line(c => { c.moveTo(x, 306); c.lineTo(x, 262); }, 5); L.push([x, 700, 220 * s, '#ff9a4a']); } },
      near: (p, r, L) => { T.ground(p, r, 870, '#9a5a5a', '#3a2344'); for (const x of [520, 900, 1800, 2180]) { p.rect(x - 6, 640, 12, 330, INK, 0); T.lantern(p, x, 620, 46, '#f0dcb0', '', L); } },
      front: (p, r) => { T.pine(p, r, 2560, 1240, 1000, { dir: -1 }); T.pine(p, r, 100, 1260, 980, { dir: 1 }); } },
    kite: { tod: 'storm', wx: 'storm', img: 'kite-bay/bay.jpg', sun: null, walk: 0, gy: 960, mv: 'turbines' },
    wave: { tod: 'dawn', wx: 'spray', img: 'art/title-wave.jpg', sun: null, walk: 0, gy: 1000, tall: 1 },
  };

  // ---- a painted place: layers are made one at a time so nothing stutters ----
  const cache = new Map(); let tick = 0;
  const imgs = {};
  const image = src => imgs[src] || (imgs[src] = Object.assign(new Image(), { src }));
  const PAR = { sky: .08, far: .3, mid: .62, near: .92, front: 1.3 };
  class Place {
    constructor(id, look, scale) {
      const d = P[id]; Object.assign(this, { id, d, look, scale, layers: {}, lights: {}, sprites: null }); this.grade = GRADES[look || d.tod] || GRADES.plain;
      this.todo = d.img ? [] : ['sky', 'far', 'mid', 'near', 'front', 'walk']; this.used = ++tick; if (d.img) image(d.img);
    }
    get ready() { return !this.todo.length && (!this.d.img || imgs[this.d.img].complete); }
    step() {
      const k = this.todo.shift(); if (!k) return false; const d = this.d, s = this.scale;
      if (k === 'walk') { if (d.walk) this.sprites = KW.walkers(this.grade); return true; }
      if (k !== 'sky' && !d[k]) return true;
      const q = s * ({ sky: .6, far: .8 }[k] || 1), cv = canvas(W * q, H * q), c = cv.getContext('2d'); c.scale(q, q); const p = new Pen(c, this.grade), r = rng(hash(this.id + k)), L = this.lights[k] = [];
      if (k === 'sky') {
        T.sky(p, this.look === 'sumi' ? 'snow' : (this.look === 'night' && ['day', 'dawn', 'dusk', 'autumn', 'snow'].includes(d.tod)) ? 'night' : d.tod, W);
        if (d.stars || this.look === 'night') T.stars(p, r, W);
        const gold = d.tod === 'night' || d.tod === 'storm' ? '#7f93b4' : d.tod === 'snow' ? '#f4efe2' : '#f7e2b0';
        for (let i = 0; i < 6; i++) T.kasumi(p, r, r() * W * .9 - 100, 110 + i * 84 + r() * 40, 420 + r() * 520, 1 + (r() * 3 | 0), 20 + r() * 12, gold, 2.4, mix(gold, INK, .5), .8);
      } else d[k](p, r, L);
      texture(c, cv.width, cv.height, k === 'sky' ? 1 : .85);
      this.layers[k] = cv; return true;
    }
    finish() { while (this.step()); return this; }
    free() { for (const k in this.layers) { this.layers[k].width = this.layers[k].height = 0; } (this.sprites || []).forEach(s => { s.width = s.height = 0; }); this.layers = {}; this.sprites = null; }
  }
  function place(id, look, scale = 1) {
    const key = id + '|' + (look || ''); let q = cache.get(key);
    if (!q) { q = new Place(id, look, scale); cache.set(key, q); }
    q.used = ++tick;
    if (cache.size > (look === 'sumi' ? 4 : 3)) { let old = null; cache.forEach((v, k) => { if (k !== key && (!old || v.used < cache.get(old).used)) old = k; }); if (old) { cache.get(old).free(); cache.delete(old); } }
    return q;
  }
  Object.assign(KW, { PLACES: P, PAR, place, image, WORLD: { W, H, G }, placeCache: cache });
}
