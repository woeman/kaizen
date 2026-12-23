// Kaizen: every sound is made here in code with Web Audio.
// Koto-style plucks, taiko drums, hyoshigi clappers, a hanko stamp.
'use strict';

const SND = (() => {
  let ac = null, master = null, musicBus = null, on = true, loop = null, step = 0, nextT = 0, tune = null;
  try { on = localStorage.getItem('kaizen-sound') !== 'off'; } catch (e) {}

  function init() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      master = ac.createGain(); master.gain.value = on ? 0.8 : 0; master.connect(ac.destination);
      musicBus = ac.createGain(); musicBus.gain.value = 0.32; musicBus.connect(master);
    } catch (e) { ac = null; }
  }

  function noiseBuf() {
    const b = ac.createBuffer(1, ac.sampleRate * 0.6, ac.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  let nb = null;

  // A koto-like pluck: two detuned triangles with a quick bend and a fast decay.
  function pluck(f, t, vol = 0.22, dest) {
    if (!ac) return;
    t = t || ac.currentTime;
    const g = ac.createGain(); g.connect(dest || master);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.001, t + 1.1);
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(f * 7, t);
    lp.frequency.exponentialRampToValueAtTime(f * 1.6, t + 0.5); lp.connect(g);
    [1, 1.004].forEach((m, i) => {
      const o = ac.createOscillator(); o.type = i ? 'sawtooth' : 'triangle';
      o.frequency.setValueAtTime(f * m * 1.012, t); o.frequency.exponentialRampToValueAtTime(f * m, t + 0.05);
      const og = ac.createGain(); og.gain.value = i ? 0.18 : 1; o.connect(og); og.connect(lp);
      o.start(t); o.stop(t + 1.2);
    });
  }

  // Taiko: a low sine that drops in pitch, with a slap of noise on top.
  function taiko(t, vol = 0.5, f = 90, dest) {
    if (!ac) return;
    t = t || ac.currentTime;
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.setValueAtTime(f * 1.8, t); o.frequency.exponentialRampToValueAtTime(f * 0.55, t + 0.35);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
    o.connect(g); g.connect(dest || master); o.start(t); o.stop(t + 0.55);
    burst(t, 0.05, 900, vol * 0.35, 'lowpass', dest);
  }

  function burst(t, dur, freq, vol, type = 'bandpass', dest) {
    if (!ac) return;
    nb = nb || noiseBuf();
    const s = ac.createBufferSource(); s.buffer = nb;
    const fl = ac.createBiquadFilter(); fl.type = type; fl.frequency.value = freq; fl.Q.value = 1.2;
    const g = ac.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(fl); fl.connect(g); g.connect(dest || master); s.start(t); s.stop(t + dur + 0.02);
  }

  // Hyoshigi: the kabuki wooden clappers, two sharp clacks.
  function clack(t) {
    if (!ac) return;
    t = t || ac.currentTime;
    [0, 0.11].forEach(d => {
      burst(t + d, 0.06, 2600, 0.7, 'bandpass');
      const o = ac.createOscillator(), g = ac.createGain(); o.type = 'square';
      o.frequency.value = 1450; g.gain.setValueAtTime(0.12, t + d); g.gain.exponentialRampToValueAtTime(0.001, t + d + 0.05);
      o.connect(g); g.connect(master); o.start(t + d); o.stop(t + d + 0.06);
    });
  }

  // Miyako-bushi scale on E (E F A B C), the sound people know as "Japanese".
  const SCALE = [164.8, 174.6, 220, 246.9, 261.6, 329.6, 349.2, 440, 493.9, 523.3, 659.3];

  const fx = {
    tap() { init(); pluck(SCALE[5 + (Math.random() * 4 | 0)], 0, 0.12); },
    swipe() { init(); if (!ac) return; const t = ac.currentTime; burst(t, 0.22, 1400, 0.35, 'bandpass'); },
    right() { init(); if (!ac) return; const t = ac.currentTime; pluck(SCALE[7], t, 0.2); pluck(SCALE[9], t + 0.08, 0.2); pluck(SCALE[10], t + 0.16, 0.18); },
    wrong() { init(); if (!ac) return; const t = ac.currentTime; pluck(SCALE[1] / 2, t, 0.3); pluck(SCALE[0] / 2, t + 0.12, 0.3); taiko(t, 0.3, 60); },
    crumple() { init(); if (!ac) return; const t = ac.currentTime; for (let i = 0; i < 6; i++) burst(t + i * 0.03, 0.04, 3000 + Math.random() * 3000, 0.25, 'highpass'); },
    block() { init(); clack(); },
    hit() { init(); taiko(0, 0.55, 80); },
    hurt() { init(); if (!ac) return; taiko(0, 0.5, 55); burst(ac.currentTime, 0.2, 400, 0.3, 'lowpass'); },
    stamp() { init(); if (!ac) return; const t = ac.currentTime; taiko(t, 0.7, 70); burst(t, 0.08, 1800, 0.4, 'bandpass'); },
    bingo() { init(); if (!ac) return; const t = ac.currentTime; [0, 2, 4, 5, 7, 9, 10].forEach((n, i) => pluck(SCALE[n], t + i * 0.06, 0.16)); taiko(t + 0.45, 0.6, 70); },
    coin() { init(); if (!ac) return; const t = ac.currentTime; [10, 9, 10].forEach((n, i) => pluck(SCALE[n] * 2, t + i * 0.09, 0.1)); },
    gong() { init(); if (!ac) return; const t = ac.currentTime;
      [110, 165.2, 220.6, 293].forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18 / (i + 1), t + 0.02); g.gain.exponentialRampToValueAtTime(0.0005, t + 3);
        o.connect(g); g.connect(master); o.start(t); o.stop(t + 3.1); }); },
    tick() { init(); if (!ac) return; burst(ac.currentTime, 0.02, 4000, 0.15, 'highpass'); },
  };

  // Music: a slow koto line over taiko. "calm" for menus and the map, "battle" for fights.
  const TUNES = {
    calm: { bpm: 72, notes: [5, -1, 7, 6, 5, -1, 3, -1, 2, 3, 5, -1, 4, 3, 2, -1], drum: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0] },
    battle: { bpm: 116, notes: [5, 7, 8, 7, 5, -1, 4, 5, 3, -1, 2, 3, 5, 3, 2, 0], drum: [2, 0, 1, 0, 2, 0, 1, 1, 2, 0, 1, 0, 2, 1, 1, 1] },
    boss: { bpm: 128, notes: [0, 1, 0, 5, 4, 1, 0, -1, 5, 6, 5, 10, 9, 6, 5, -1], drum: [2, 1, 1, 0, 2, 1, 1, 0, 2, 1, 1, 1, 2, 2, 1, 1] },
    ch1: { bpm: 104, notes: [5, 6, 7, 6, 5, 3, 2, -1, 3, 5, 7, 5, 3, -1, 2, 0], drum: [2, 0, 1, 0, 2, 0, 1, 0, 2, 0, 1, 1, 2, 0, 1, 0] },
    ch2: { bpm: 88, notes: [2, -1, 3, 5, 3, -1, 2, 0, 2, 3, 5, -1, 6, 5, 3, -1], drum: [1, 0, 0, 0, 2, 0, 0, 0, 1, 0, 0, 0, 2, 0, 1, 0] },
    ch3: { bpm: 120, notes: [0, 5, 1, 5, 0, 6, 1, 6, 5, 7, 6, 5, 1, 0, 1, -1], drum: [2, 1, 2, 1, 2, 1, 2, 1, 2, 2, 1, 1, 2, 1, 2, 2] },
    ch4: { bpm: 76, notes: [0, -1, -1, 5, 4, -1, 1, -1, 0, -1, 5, -1, 6, -1, 5, -1], drum: [2, 0, 0, 0, 1, 0, 0, 0, 2, 0, 0, 0, 1, 0, 0, 1] },
    boss1: { bpm: 112, notes: [5, 5, 3, -1, 5, 7, 6, -1, 3, 3, 2, -1, 5, 3, 2, 0], drum: [2, 0, 1, 0, 2, 0, 1, 1, 2, 0, 1, 0, 2, 1, 1, 0] },
    boss2: { bpm: 96, notes: [2, 3, 5, 3, 2, -1, 0, 2, 5, 6, 5, 3, 2, -1, 3, -1], drum: [2, 0, 0, 1, 2, 0, 0, 1, 2, 1, 0, 1, 2, 0, 1, 1] },
    boss3: { bpm: 132, notes: [0, 1, 5, 1, 0, 6, 5, 1, 7, 6, 5, 1, 0, 1, 5, 7], drum: [2, 1, 1, 1, 2, 1, 1, 1, 2, 2, 1, 1, 2, 1, 2, 2] },
    boss4: { bpm: 68, notes: [0, -1, 1, -1, 0, -1, 5, -1, 4, -1, 1, -1, 0, -1, -1, -1], drum: [2, 0, 0, 0, 0, 0, 1, 0, 2, 0, 0, 0, 1, 0, 0, 0] },
  };

  function schedule() {
    if (!ac || !tune) return;
    const T = TUNES[tune], spb = 60 / T.bpm / 2;
    while (nextT < ac.currentTime + 0.25) {
      const i = step % 16, n = T.notes[i], d = T.drum[i];
      if (n >= 0) pluck(SCALE[n], nextT, 0.16, musicBus);
      if (n >= 0 && step % 4 === 0) pluck(SCALE[n] / 2, nextT, 0.1, musicBus);
      if (d === 2) taiko(nextT, 0.45, 70, musicBus);
      if (d === 1) burst(nextT, 0.04, 2200, 0.12, 'bandpass', musicBus);
      step++; nextT += spb;
    }
  }

  function music(name) {
    init();
    if (!ac || tune === name) return;
    tune = name; step = 0; nextT = ac.currentTime + 0.1;
    if (!loop) loop = setInterval(schedule, 90);
  }

  function setOn(v) {
    on = v; init();
    try { localStorage.setItem('kaizen-sound', v ? 'on' : 'off'); } catch (e) {}
    if (master) master.gain.setTargetAtTime(v ? 0.8 : 0, ac.currentTime, 0.05);
  }

  return { init, fx, music, setOn, get on() { return on; } };
})();
