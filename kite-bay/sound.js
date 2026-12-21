// Kite Bay. All sound is local and starts on a gesture.
'use strict';
window.BaySound = (() => {
  let ctx, master, noise, breeze;
  let muted = false, strength = 0, lastTap = -1;

  function unlock() {
    if (muted || document.hidden) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      if (!ctx) {
        ctx = new Audio();
        master = ctx.createGain();
        master.gain.value = 0.54;
        master.connect(ctx.destination);
        noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
        const data = noise.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = 2 * Math.random() - 1;
        if (strength) storm(strength);
      }
      if (ctx.state !== 'running') ctx.resume().catch(() => {});
    } catch {
      dispose();
    }
  }

  function setMuted(value) {
    muted = !!value;
    if (master) master.gain.setTargetAtTime(muted || document.hidden ? 0 : 0.54, ctx.currentTime, 0.009);
  }

  // A single loop splits into low surf and higher rain, with slow moving gusts.
  function sea() {
    const source = ctx.createBufferSource(), gust = ctx.createOscillator();
    const depth = ctx.createGain(), bus = ctx.createGain();
    source.buffer = noise;
    source.loop = true;
    bus.gain.value = 0;
    bus.connect(master);
    const filter = (hz, volume) => {
      const f = ctx.createBiquadFilter(), g = ctx.createGain();
      f.type = 'bandpass';
      f.frequency.value = hz;
      f.Q.value = 0.75;
      g.gain.value = volume;
      source.connect(f).connect(g).connect(bus);
      return f;
    };
    const surf = filter(320, 0.64);
    filter(3300, 0.085);
    gust.frequency.value = 0.32;
    depth.gain.value = 115;
    gust.connect(depth).connect(surf.frequency);
    gust.start();
    source.start();
    return { source, gust, bus, surf };
  }

  function storm(value) {
    strength = Math.min(1, Math.max(0, Number(value) || 0));
    if (!ctx || (!breeze && !strength)) return;
    if (!breeze) breeze = sea();
    const t = ctx.currentTime;
    breeze.surf.frequency.setTargetAtTime(270 + 325 * strength, t, 0.24);
    breeze.bus.gain.setTargetAtTime(0.84 * strength, t, strength ? 0.16 : 0.085);
    if (!strength) {
      breeze.source.stop(t + 0.6);
      breeze.gust.stop(t + 0.6);
      breeze = null;
    }
  }

  function tone(t, hz, volume, duration, endHz = hz, type = 'sine') {
    const voice = ctx.createOscillator(), g = ctx.createGain();
    voice.type = type;
    voice.frequency.setValueAtTime(hz, t);
    voice.frequency.exponentialRampToValueAtTime(endHz, t + duration * 0.52);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(volume, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    voice.connect(g).connect(master);
    voice.start(t);
    voice.stop(t + duration + 0.01);
  }

  function pluck(t, hz) {
    tone(t, hz * 1.009, 0.19, 0.74, hz, 'triangle');
    tone(t, hz * 2.01, 0.065, 0.24);
  }

  function cue(name) {
    if (name === 'reset') storm(0);
    if (muted || !ctx || document.hidden) return;
    const t = ctx.currentTime;
    if (name === 'inspect' || name === 'select') {
      if (t - lastTap < 0.065) return;
      lastTap = t;
    }
    switch (name) {
      case 'inspect': pluck(t, 440); break;
      case 'select':
        pluck(t, 329.63);
        pluck(t + 0.062, 493.88);
        break;
      case 'go':
        tone(t, 175, 0.39, 0.62, 65);
        tone(t + 0.17, 137, 0.3, 0.85, 55);
        break;
      case 'isolate':
        tone(t, 1340, 0.15, 0.088, 860, 'triangle');
        tone(t + 0.08, 990, 0.2, 0.115, 675, 'triangle');
        break;
      case 'trip':
        tone(t, 1770, 0.17, 0.085, 430, 'triangle');
        tone(t + 0.012, 207, 0.37, 0.77, 50, 'triangle');
        tone(t + 0.14, 104, 0.27, 1.1, 43);
        break;
      case 'pay':
        [987.77, 1318.51].forEach((f, i) => {
          tone(t + i * 0.096, f, 0.105, 0.59);
          tone(t + i * 0.096, f * 2.68, 0.022, 0.17);
        });
        break;
      case 'end':
        pluck(t, 246.94);
        pluck(t + 0.124, 164.81);
        break;
      case 'reset':
        pluck(t, 329.63);
        break;
    }
  }

  function dispose() {
    if (ctx && ctx.state !== 'closed') ctx.close().catch(() => {});
    ctx = master = noise = breeze = null;
    strength = 0;
    lastTap = -1;
  }

  window.addEventListener('pagehide', dispose);
  document.addEventListener('visibilitychange', () => setMuted(muted));
  return { unlock, setMuted, cue, storm };
})();
