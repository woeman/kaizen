// Kaizen: screens, battles, watch-me-play and controls.
'use strict';
{
  const app = document.getElementById('app');
  document.body.insertAdjacentHTML('afterbegin', defs());
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = ms => new Promise(r => setTimeout(r, G.watch ? ms * 0.9 : ms));
  const pick = a => a[Math.random() * a.length | 0];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // ---------- Saved progress ----------
  const KEY = 'kaizen-v1';
  const fresh = () => ({ partner: null, won: [], share: 0, cut: 0, stamps: 0, seenHint: false, watch: false });
  let G = fresh();
  function save() { if (G.watch) return; try { localStorage.setItem(KEY, JSON.stringify(G)); } catch (e) {} }
  function load() { try { const s = JSON.parse(localStorage.getItem(KEY) || localStorage.getItem('circle-back-v1')); if (s && Array.isArray(s.won)) return Object.assign(fresh(), s, { watch: false }); } catch (e) {} return null; }
  window.claude?.hot?.snapshot?.(() => ({ G: G.watch ? null : G }));

  // ---------- Input: one place for taps, swipes and keys ----------
  let onKey = null;          // current screen's key handler
  let cam = { x: 0, y: 0 };  // I/J/K/L camera look
  addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    if (k === 'i' || k === 'k' || k === 'j' || k === 'l') {
      cam.x = clamp(cam.x + (k === 'j' ? -1 : k === 'l' ? 1 : 0), -4, 4);
      cam.y = clamp(cam.y + (k === 'i' ? -1 : k === 'k' ? 1 : 0), -3, 3);
      applyCam(); e.preventDefault(); return;
    }
    if (k === 'm') { toggleSound(); return; }
    if (G.watch && k !== 'escape') { takeOver(); return; }
    if (onKey) onKey(k, e);
  });
  function applyCam() {
    document.querySelectorAll('.scene .L0, .scene .L1, .scene .L2, .scene .L3, .mapwrap .art').forEach(el => {
      const f = el.classList.contains('L0') ? 3 : el.classList.contains('L1') ? 6 : el.classList.contains('L2') ? 10 : 14;
      el.style.transform = `translate(${-cam.x * f}px, ${-cam.y * f}px)`;
    });
  }

  // ---------- Sound button and watch pill ----------
  const sndBtn = document.getElementById('snd');
  const drawSnd = () => { sndBtn.innerHTML = icon(SND.on ? 'sound' : 'mute', 26); };
  function toggleSound() { SND.setOn(!SND.on); drawSnd(); }
  sndBtn.onclick = e => { e.stopPropagation(); toggleSound(); };
  drawSnd();
  addEventListener('pointerdown', () => SND.init(), { once: true });

  const pill = document.getElementById('watchpill');
  document.getElementById('takeover').onclick = e => { e.stopPropagation(); takeOver(); };
  function takeOver() { G.watch = false; pill.hidden = true; document.body.classList.remove('watching'); title(); }

  // ---------- Falling petals (title and map) ----------
  function petals(on) {
    const p = document.getElementById('petals');
    if (!on || RM) { p.innerHTML = ''; return; }
    if (p.childElementCount) return;
    p.innerHTML = Array.from({ length: 14 }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${-(i * 1.3).toFixed(1)}s;animation-duration:${9 + (i % 5) * 2}s;--s:${.6 + (i % 4) * .2}"></i>`).join('');
  }

  // A tiny ghost finger shows what the autopilot taps in watch mode.
  function ghost(el) {
    if (!G.watch || !el) return;
    const r = el.getBoundingClientRect(), f = document.getElementById('frame').getBoundingClientRect();
    const g = document.createElement('div'); g.className = 'ghost';
    g.style.left = (r.left - f.left + r.width / 2) + 'px'; g.style.top = (r.top - f.top + r.height / 2) + 'px';
    document.getElementById('frame').appendChild(g); setTimeout(() => g.remove(), 700);
  }

  function screen(cls, html) {
    onKey = null;
    app.className = 'scr ' + cls;
    app.innerHTML = html;
    applyCam();
  }

  // ================= TITLE =================
  function title() {
    petals(true); SND.music('calm');
    const has = load();
    screen('title', `
      <div class="tart"><img class="art" fetchpriority="high" src="art/title-wave.jpg" alt="" draggable="false"></div>
      <div class="cartouche"><span class="jp">改善</span></div>
      <div class="tbody">
        <h1>Kaizen</h1>
        <p class="tag">Win Tokyo. One buzzword at a time.</p>
        <div class="col">
          <button class="btn big" id="play">${icon('play', 28)}<span>${has && has.won.length ? 'Continue' : 'Play'}</span></button>
          <button class="btn ghostbtn" id="watch">${icon('eye', 26)}<span>Watch me play</span></button>
          <a id="kite" href="kite-bay/index.html">
            <span class="postcard" aria-hidden="true">
              <svg viewBox="0 0 64 56" fill="#fff3d6" stroke="#181e2a" stroke-width="1.3">
                <path d="M31 24L29 55H36L33 24Z"/><path d="M30 25L7 34Q15 34 32 28L50 47Q48 41 35 24L38 1Q34 6 31 24Z"/>
                <circle cx="32" cy="25" r="3"/>
              </svg>
            </span>
            <span><small>Wind farm</small>Kite Bay</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h17m-6-6 6 6-6 6"/></svg>
          </a>
          ${has && has.won.length ? '<button class="link" id="restart">New game</button>' : ''}
        </div>
      </div>`);
    document.getElementById('play').onclick = () => { SND.fx.tap(); if (has && has.won.length) { G = has; map(); } else { G = fresh(); intro(); } };
    document.getElementById('watch').onclick = () => { SND.fx.tap(); startWatch(); };
    const rs = document.getElementById('restart'); if (rs) rs.onclick = () => { G = fresh(); save(); intro(); };
    onKey = (k, e) => {
      if (e.altKey || e.metaKey || e.ctrlKey || e.repeat) return;
      if (k === 'enter' || k === ' ') {
        if (e.target.closest('a,button')) return;
        e.preventDefault();
        document.getElementById('play').click();
      }
      if (k === 'w') document.getElementById('watch').click();
    };
  }

  function startWatch() {
    G = fresh(); G.watch = true; G.seenHint = true;
    pill.hidden = false; document.body.classList.add('watching');
    intro();
  }

  // ================= INTRO =================
  function intro() {
    petals(false);
    screen('intro', `
      <div class="introart">${scene(DISTRICTS.find(d => d.boss) || DISTRICTS[DISTRICTS.length - 1])}</div>
      <div class="sheet">
        <p class="kicker">Tokyo · Day one</p>
        <h2>You run <em>Great Plains Mutual</em> Japan.</h2>
        <div class="how">
          <div class="howrow"><div class="minib">"Let's ideate…"</div><div class="mini2"><span class="w">${icon('bin', 26)} Waffle</span><span class="r">Real ${icon('shield', 26)}</span></div></div>
          <div class="howrow"><div class="minicards"><i></i><i></i><i></i></div><p>Then tap a card.</p></div>
        </div>
        <button class="btn big" id="go">Begin</button>
      </div>`);
    const go = () => { SND.fx.tap(); partner(); };
    document.getElementById('go').onclick = go;
    onKey = k => { if (k === 'enter' || k === ' ') go(); };
    if (G.watch) setTimeout(() => { ghost(document.getElementById('go')); setTimeout(go, 400); }, 2600);
  }

  // ================= PARTNER OR ALONE =================
  function partner() {
    screen('partner', `
      <div class="topart">${scene(DISTRICTS[1])}</div>
      <h2 class="center">Hire a local partner?</h2>
      <div class="choices">
        <button class="choice" id="pyes"><div class="por">${tanaka()}</div><b>Tanaka-san</b><span class="pros">+ Strong moves</span><span class="cons">Takes 30%</span></button>
        <button class="choice" id="pno"><div class="por solo">${hanko('印', 110)}</div><b>Go alone</b><span class="pros">+ Earn licences</span><span class="cons">Slow start</span></button>
      </div>`);
    const choose = v => { SND.fx.stamp(); G.partner = v; save(); map(); };
    document.getElementById('pyes').onclick = () => choose(true);
    document.getElementById('pno').onclick = () => choose(false);
    onKey = k => { if (k === 'arrowleft' || k === 'a' || k === '1') choose(true); if (k === 'arrowright' || k === 'd' || k === '2') choose(false); };
    if (G.watch) setTimeout(() => { const v = Math.random() < .6; const el = document.getElementById(v ? 'pyes' : 'pno'); ghost(el); setTimeout(() => choose(v), 450); }, 1700);
  }

  // ================= MAP =================
  function map() {
    petals(true); SND.music('calm');
    const next = DISTRICTS.find(d => !G.won.includes(d.id));
    if (!next) return ending();
    screen('map', `
      <div class="maphead">
        <div><span class="lab">Market share</span><b class="share">${fmt(G.share)}%</b></div>
        <div class="who">${G.partner ? `<span class="tchip">${icon('golf', 22)} Tanaka-san</span>` : `<span class="tchip">${icon('stamp', 22)} ×${G.stamps}</span>`}</div>
      </div>
      ${mapArt(G)}
      <button class="btn big mapgo" id="go">${next.jp} ${next.name}${next.boss ? ' · Boss' : ''}</button>`);
    const go = () => { SND.fx.tap(); pickProduct(next); };
    document.getElementById('go').onclick = go;
    app.querySelectorAll('.stop.next').forEach(s => s.addEventListener('click', go));
    onKey = k => { if (k === 'enter' || k === ' ') go(); };
    if (G.watch) setTimeout(() => { ghost(document.getElementById('go')); setTimeout(go, 400); }, 1900);
  }
  const fmt = n => (Math.round(n * 10) / 10).toString();

  // ================= PICK A PRODUCT =================
  function pickProduct(d) {
    petals(false);
    const mood = d.mood === 'all' ? null : d.mood;
    const ids = Object.keys(PRODUCTS);
    screen('pick', `
      <div class="topart">${scene(d)}</div>
      <div class="pickhead">
        <p class="kicker">${d.jp} ${d.name}</p>
        <h2>${mood ? `${icon(MOODS[mood].icon, 34)} ${MOODS[mood].short}` : `${icon('pulse', 30)}${icon('cane', 30)}${icon('arrow', 30)} Everything`}</h2>
      </div>
      <div class="prods ${ids.length > 3 ? 'many' : ''}">${ids.map((id, i) => {
        const p = PRODUCTS[id], fit = mood === p.type;
        return `<button class="prod ${fit ? 'fit' : ''}" data-id="${id}"><span class="key">${i + 1}</span>${creature(id)}<b>${p.name}</b><small>${p.kind}</small>${p.note ? `<small>${p.note}</small>` : ''}${fit ? `<span class="fitseal">Good fit</span>` : ''}</button>`;
      }).join('')}</div>
      <p class="hintline">${mood ? 'Match the mood for a stronger pitch.' : 'The mood changes every round.'}</p>`);
    const choose = id => { SND.fx.tap(); meishi(d, id); };
    app.querySelectorAll('.prod').forEach(b => b.onclick = () => choose(b.dataset.id));
    onKey = k => { const n = +k; if (n >= 1 && n <= ids.length) choose(ids[n - 1]); };
    if (G.watch) setTimeout(() => {
      const id = mood ? ids.find(i => PRODUCTS[i].type === mood) : pick(ids);
      ghost(app.querySelector(`.prod[data-id=${id}]`)); setTimeout(() => choose(id), 400);
    }, 1500);
  }

  // ================= MEISHI: the business card exchange =================
  function meishi(d, prod) {
    const f = d.foe;
    screen('meishi', `
      <div class="bgfull">${scene(d)}</div>
      <div class="foebig">${consultant(d)}</div>
      <div class="card-meishi">
        <div class="mm">${mon(f.mon, 40)}</div>
        <div><small>${f.firm}</small><b>${f.name}</b><span>${f.title}</span></div>
      </div>
      <p class="wants">${f.name.split(' ')[0]} would like to <em>align</em>.</p>
      <button class="btn big" id="go">Accept card</button>`);
    SND.fx.gong();
    const go = () => { SND.fx.tap(); battle(d, prod); };
    document.getElementById('go').onclick = go;
    onKey = k => { if (k === 'enter' || k === ' ') go(); };
    if (G.watch) setTimeout(() => { ghost(document.getElementById('go')); setTimeout(go, 400); }, 2300);
  }

  // ================= BATTLE =================
  function deckFor() {
    const deck = BASE_DECK.slice();
    if (G.partner) deck.push('golf', 'ties', 'golf');
    else for (let i = 0; i < Math.min(G.stamps, 3); i++) deck.push('licence');
    return deck;
  }
  // Solo stamps still count up, but battle power stops rising after three so later districts stay harder.
  const stampPower = () => G.partner ? 0 : Math.min(G.stamps, 3);

  function battle(d, prod) {
    SND.music(d.boss ? 'boss' : 'battle');
    const f = d.foe, P = PRODUCTS[prod];
    const B = {
      d, prod, face: f.face, faceMax: f.face, cred: 100 + stampPower() * 10, credMax: 100 + stampPower() * 10,
      shield: false, combo: 0, round: 0, mood: d.mood === 'all' ? 'health' : d.mood, deck: deckFor(), used: [], over: false,
      foxGuard: prod === 'fox', stall: false, doubleReal: false, soften: false, blocked: false, lastLine: null,
    };
    screen('battle', `
      <div class="bgfull stage">${scene(d)}</div>
      <div class="foe-wrap" id="foe">${consultant(d)}<div class="shieldfx" id="fshield">${icon('shield', 70)}</div></div>
      <div class="me-wrap" id="me">${creature(prod)}</div>
      <div class="plate foeplate">
        <div class="pname">${mon(f.mon, 22)}<b>${f.name}</b></div>
        <div class="bar"><span class="blab">${icon('face', 18)}</span><div class="track"><i id="facebar"></i></div></div>
      </div>
      <div class="plate meplate">
        <div class="pname"><b>${P.name}</b><span class="moodchip" id="mood"></span></div>
        <div class="bar"><span class="blab">${icon('cred', 18)}</span><div class="track"><i id="credbar"></i></div></div>
      </div>
      <div class="fx" id="fx"></div>
      <div class="bubblezone" id="bz"></div>
      <div class="dock" id="dock"></div>`);
    const $ = id => document.getElementById(id);
    const foeEl = $('foe'), meEl = $('me');

    function bars() {
      $('facebar').style.width = (100 * clamp(B.face / B.faceMax, 0, 1)) + '%';
      $('credbar').style.width = (100 * clamp(B.cred / B.credMax, 0, 1)) + '%';
      $('credbar').classList.toggle('low', B.cred < B.credMax * 0.3);
      $('fshield').classList.toggle('on', B.shield);
      const m = MOODS[B.mood], fit = PRODUCTS[prod].type === B.mood;
      $('mood').innerHTML = `${icon(m.icon, 18)}${fit ? '<b>Good fit</b>' : ''}`;
      $('mood').classList.toggle('fit', fit);
    }
    bars();

    function float(text, cls, where) {
      const el = document.createElement('div'); el.className = 'float ' + cls; el.textContent = text;
      el.style.left = where === 'foe' ? '64%' : where === 'me' ? '26%' : '50%';
      el.style.top = where === 'foe' ? '22%' : where === 'me' ? '50%' : '38%';
      $('fx').appendChild(el); setTimeout(() => el.remove(), 1300);
    }
    function anim(el, cls, ms = 500) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), ms); }
    function shake() { if (!RM) anim(app, 'shake', 400); }

    // --- Their turn: a flurry of jargon. You call each one. ---
    const usedLines = new Set();
    function nextLine() {
      const isReal = Math.random() < (d.boss ? 0.45 : 0.4);
      const pool = isReal ? f.real : f.waffle.map(t => ({ t }));
      let L = pick(pool), tries = 0;
      while (usedLines.has(L.t) && tries++ < 12) L = pick(pool);
      usedLines.add(L.t); if (usedLines.size > f.real.length + f.waffle.length - 4) usedLines.clear();
      return Object.assign({ real: isReal }, L);
    }

    function askCall(L, first) {
      return new Promise(resolve => {
        const pace = first ? 7000 : d.pace;
        $('bz').innerHTML = `<div class="bubble" id="bub"><p>${L.t}</p><div class="timer"><i id="tbar" class="tbar" style="animation-duration:${pace}ms"></i></div></div>`;
        $('dock').innerHTML = `<div class="callbtns ${first ? 'teach' : ''}">
          <button class="call w" id="cw">${icon('bin', 34)}<span>Waffle</span><kbd>←</kbd></button>
          <button class="call r" id="cr">${icon('shield', 34)}<span>Real</span><kbd>→</kbd></button></div>`;
        anim(foeEl, 'talk', 600);
        SND.fx.tick();
        const bub = $('bub');
        let done = false, timer;
        const finish = v => {
          if (done) return; done = true; clearTimeout(timer); onKey = null;
          if (v !== null) { SND.fx.swipe(); bub.classList.add(v === 'real' ? 'goR' : 'goL'); }
          else bub.classList.add('fade');
          resolve(v);
        };
        timer = setTimeout(() => finish(null), pace);
        $('cw').onclick = () => finish('waffle');
        $('cr').onclick = () => finish('real');
        onKey = k => { if (k === 'arrowleft' || k === 'a') finish('waffle'); if (k === 'arrowright' || k === 'd') finish('real'); };
        // Swipe the bubble like a card.
        let sx = null, dx = 0;
        bub.addEventListener('pointerdown', e => { sx = e.clientX; bub.setPointerCapture(e.pointerId); bub.classList.add('drag'); });
        bub.addEventListener('pointermove', e => { if (sx === null) return; dx = e.clientX - sx; bub.style.transform = `translateX(${dx}px) rotate(${dx / 14}deg)`; bub.dataset.lean = dx < -30 ? 'w' : dx > 30 ? 'r' : ''; });
        const up = () => { if (sx === null) return; sx = null; bub.classList.remove('drag'); bub.style.transform = ''; bub.dataset.lean = '';
          if (dx < -70) finish('waffle'); else if (dx > 70) finish('real'); dx = 0; };
        bub.addEventListener('pointerup', up); bub.addEventListener('pointercancel', up);
        // Autopilot: right about nine times in ten.
        if (G.watch) setTimeout(() => {
          const ok = Math.random() < 0.88, v = (L.real === ok) ? 'real' : 'waffle';
          ghost($(v === 'real' ? 'cr' : 'cw')); finish(v);
        }, 900 + Math.random() * 800);
      });
    }

    async function resolveCall(L, v) {
      const n = L.n || 0;
      B.lastLine = L;
      if (B.doubleReal && L.real) {
        B.doubleReal = false;
        if (v === 'real') { B.face -= n; float('-' + n, 'dmg', 'foe'); }
        else L = Object.assign({}, L, { n: n * 2 });
      }
      if (v === 'waffle' && !L.real) {
        const dmg = 9 + stampPower() * 2; B.face -= dmg;
        stamp('WAFFLE', 'w'); SND.fx.crumple(); SND.fx.right(); anim(foeEl, 'hit'); float('-' + dmg, 'dmg', 'foe');
      } else if (v === 'real' && L.real) {
        stamp('REAL', 'r'); SND.fx.block(); anim(meEl, 'guard', 600);
        if (L.fx === 'hit') { const t = Math.round(n * 0.2); B.cred -= t; float('Blocked', 'good', 'me'); }
        else float(L.tag ? L.tag + ' · blocked' : 'Blocked', 'good', 'me');
        B.blocked = true;
        if (prod === 'heron') { B.cred = Math.min(B.credMax, B.cred + 5); float('+5', 'good', 'me'); }
      } else if (v === 'waffle' && L.real) {
        stamp('REAL', 'r miss'); SND.fx.wrong(); shake();
        await hitMe(L, 1.5, true);
        if (L.why) {
          $('dock').innerHTML = G.watch ? '' : `<button class="btn big" id="whygo">Continue</button>`;
          await wait(700);
          $('bz').innerHTML = `<div class="why"><b>Why was that real?</b><p>${L.why}</p></div>`;
          bars();
          await holdWhy();
          return;
        }
      } else if (v === 'real' && !L.real) {
        stamp('WAFFLE', 'w miss'); SND.fx.wrong(); B.cred -= 6; float('Nodded along', 'bad', 'me'); anim(meEl, 'hurt');
      } else {
        // Too slow.
        if (L.real) await hitMe(L, 1, false);
        else { B.cred -= 3; float('Lost in the jargon', 'bad', 'me'); anim(meEl, 'hurt'); }
      }
      bars();
      await wait(950);
    }

    async function hitMe(L, mult, wrong) {
      anim(foeEl, 'lunge', 500); await wait(220);
      if (L.fx === 'hit') {
        if (B.soften) { mult *= 0.5; B.soften = false; float('Softened', 'good', 'me'); }
        if (prod === 'fox' && B.foxGuard) { mult *= 0.5; B.foxGuard = false; float('Half hit', 'good', 'me'); }
        const t = Math.round(L.n * mult); B.cred -= t; SND.fx.hurt(); anim(meEl, 'hurt'); float('-' + t, 'bad', 'me'); shake();
      }
      if (L.fx === 'shield') { B.shield = true; SND.fx.block(); float(L.tag, 'warn', 'foe'); if (wrong) { B.cred -= 6; float('-6', 'bad', 'me'); } }
      if (L.fx === 'heal') { let h = Math.round(L.n * mult); if (prod === 'tanuki') h = Math.round(h / 2); B.face = Math.min(B.faceMax, B.face + h); float(L.tag + ' +' + h, 'warn', 'foe'); if (wrong) { B.cred -= 6; } }
    }

    function holdWhy() {
      return new Promise(resolve => {
        let done = false;
        const finish = () => { if (done) return; done = true; onKey = null; resolve(); };
        if (G.watch) { setTimeout(finish, 5000); return; }
        const btn = document.getElementById('whygo');
        if (btn) btn.onclick = finish;
        const panel = $('bz');
        panel.onclick = finish;
        onKey = k => { if (k === 'enter' || k === ' ') finish(); };
      });
    }

    function stamp(text, cls) {
      const s = document.createElement('div'); s.className = 'callstamp ' + cls; s.textContent = text;
      $('fx').appendChild(s); setTimeout(() => s.remove(), 900);
    }

    // --- Your turn: three cards, tap one. ---
    function deal() {
      const hand = [], pool = B.deck.slice();
      while (hand.length < 3 && pool.length) { const i = Math.random() * pool.length | 0; const c = pool.splice(i, 1)[0]; if (!hand.includes(c)) hand.push(c); }
      if (hand.every(c => CARDS[c].buzz)) hand[0] = 'pitch';
      // A third buzzword in a row would be bingo: offer one if the combo is live.
      if (B.combo === 2 && !hand.some(c => CARDS[c].buzz)) hand[2] = pick(Object.keys(CARDS).filter(id => CARDS[id].buzz));
      return hand;
    }
    function cardDmg(id) {
      const c = CARDS[id];
      let dmg = c.dmg + (c.dmg > 8 ? stampPower() * 3 : 0);
      if (c.highFace && B.face > B.faceMax * 0.5) dmg = c.highFace + stampPower() * 3;
      if (c.lowFace && B.face <= B.faceMax * 0.4) dmg = c.lowFace + stampPower() * 3;
      if (c.comeback) dmg = c.dmg + Math.round((1 - B.cred / B.credMax) * 22);
      if (c.afterBlock && B.blocked) dmg += c.afterBlock;
      if (c.shieldHit && B.shield) dmg = c.shieldHit;
      if (c.copy && B.lastLine && B.lastLine.real) dmg = B.lastLine.n || c.dmg;
      if (c.comboBoost && B.combo === 1) dmg += c.comboBoost;
      if (id === 'pitch' && PRODUCTS[prod].type === B.mood) dmg = Math.round(dmg * 1.6);
      if (c.buzz && B.combo === 2) dmg *= 3;
      if (B.shield && !c.breaks) dmg = Math.round(dmg * 0.4);
      return dmg;
    }
    function cardHTML(id, i) {
      const c = CARDS[id];
      const name = id === 'pitch' ? PRODUCTS[prod].move : c.name;
      const ic = id === 'pitch' ? `<div class="cpic">${creature(prod)}</div>` : `<div class="cpic">${icon(c.icon, 54)}</div>`;
      const fit = id === 'pitch' && PRODUCTS[prod].type === B.mood;
      const bingo = c.buzz && B.combo === 2;
      return `<button class="hcard ${c.buzz ? 'buzz' : ''} ${c.partner ? 'partner' : ''} ${c.solo ? 'solo' : ''} ${fit ? 'fit' : ''} ${bingo ? 'bingo' : ''}" data-i="${i}" style="--d:${i * 70}ms">
        <span class="key">${i + 1}</span>${ic}<b>${name}</b>
        <span class="seal">${cardDmg(id)}</span>${c.cost ? `<span class="cost">−${c.cost}</span>` : ''}${c.heal ? `<span class="cost heal">+${c.heal}</span>` : ''}${c.breaks ? `<span class="breaks">${icon('shield', 16)}✕</span>` : ''}
      </button>`;
    }
    function combo() { return `<div class="combo">${[0, 1, 2].map(i => `<i class="${i < B.combo ? 'on' : ''}">${icon('buzz', 22)}</i>`).join('')}</div>`; }

    function yourTurn() {
      return new Promise(resolve => {
        const hand = deal();
        $('bz').innerHTML = '';
        $('dock').innerHTML = `${combo()}<div class="hand">${hand.map(cardHTML).join('')}</div>`;
        let done = false;
        const play = i => { if (done) return; done = true; onKey = null; const el = app.querySelector(`.hcard[data-i="${i}"]`); el.classList.add('played'); resolve(hand[i]); };
        app.querySelectorAll('.hcard').forEach(b => b.onclick = () => play(+b.dataset.i));
        onKey = k => { const n = +k; if (n >= 1 && n <= 3) play(n - 1); };
        if (G.watch) setTimeout(() => {
          let best = 0, bv = -1;
          hand.forEach((id, i) => {
            const c = CARDS[id];
            let v = cardDmg(id);
            if (c.cost && B.cred < 25) v -= 30;
            if (c.heal && B.cred < 50) v += 20;
            if (c.stall && B.cred < 40) v += 16;
            if (c.soften && B.cred < 45) v += 12;
            if (c.breaks && B.shield) v += 18;
            if (c.doubleReal) v -= 4;
            if (v > bv) { bv = v; best = i; }
          });
          ghost(app.querySelector(`.hcard[data-i="${best}"]`)); setTimeout(() => play(best), 300);
        }, 1100 + Math.random() * 600);
      });
    }

    async function playCard(id) {
      const c = CARDS[id];
      SND.fx.tap();
      await wait(250);
      $('dock').innerHTML = '';
      let dmg = cardDmg(id);
      const bingo = c.buzz && B.combo === 2;
      if (c.breaks && B.shield) { B.shield = false; float('Shield down', 'good', 'foe'); }
      else if (B.shield && !c.breaks) { B.shield = false; float('Shield', 'warn', 'foe'); }
      if (c.buzz) B.combo = bingo ? 0 : B.combo + 1; else B.combo = 0;
      if (c.cost) { B.cred -= c.cost; float('−' + c.cost, 'bad', 'me'); }
      if (c.heal) { B.cred = Math.min(B.credMax, B.cred + c.heal); float('+' + c.heal, 'good', 'me'); }
      if (c.stall) { B.stall = true; float('Stalled', 'good', 'foe'); }
      if (c.doubleReal) { B.doubleReal = true; float('Next real x2', 'warn', 'foe'); }
      if (c.soften) { B.soften = true; float('Next hit halved', 'good', 'me'); }
      B.blocked = false;
      anim(meEl, 'attack', 600); await wait(260);
      if (bingo) { SND.fx.bingo(); stamp('BINGO', 'bingo'); } else SND.fx.hit();
      B.face -= dmg; anim(foeEl, 'hit'); float('-' + dmg, 'dmg big', 'foe'); if (dmg >= 25) shake();
      bars();
      await wait(1000);
    }

    async function run() {
      await wait(500);
      while (true) {
        B.round++;
        if (d.mood === 'all') { B.mood = ['health', 'age', 'rates'][(B.round - 1) % 3]; bars(); anim($('mood'), 'pop', 500); }
        for (let i = 0; i < d.flurry; i++) {
          if (B.stall) { B.stall = false; float('No line', 'good', 'foe'); await wait(500); continue; }
          const L = nextLine(), first = !G.seenHint;
          const v = await askCall(L, first);
          if (first) { G.seenHint = true; save(); }
          await resolveCall(L, v);
          if (B.face <= 0) return win();
          if (B.cred <= 0) return lose();
        }
        const card = await yourTurn();
        await playCard(card);
        if (B.face <= 0) return win();
        if (B.cred <= 0) return lose();
      }
    }

    async function win() {
      B.face = 0; bars(); $('bz').innerHTML = ''; $('dock').innerHTML = '';
      await wait(300);
      foeEl.classList.add('bow');
      $('bz').innerHTML = `<div class="bubble bye"><p>${f.bye}</p></div>`;
      await wait(1500);
      const gain = d.share, cut = G.partner ? gain * PARTNER.cut : 0;
      G.won.push(d.id); G.share += gain - cut; G.cut += cut; if (!G.partner) G.stamps++;
      save();
      result(true, d, gain, cut);
    }
    async function lose() {
      B.cred = 0; bars(); $('bz').innerHTML = ''; $('dock').innerHTML = '';
      await wait(300);
      meEl.classList.add('down');
      $('bz').innerHTML = `<div class="bubble bye"><p>We'll be in touch.</p></div>`;
      await wait(1500);
      result(false, d, 0, 0, prod);
    }
    run();
  }

  // ================= RESULT =================
  function result(won, d, gain, cut, prod) {
    SND.music('calm');
    screen('result ' + (won ? 'won' : 'lost'), `
      <div class="bgfull dim">${scene(d)}</div>
      <div class="resstamp">${hanko(won ? '契約' : '保留', 170)}</div>
      <div class="respanel">${won ? `<div class="gain"><b>+${fmt(gain - cut)}%</b><span>market share</span></div>
        ${G.partner ? `<p class="cut">${icon('golf', 22)} Tanaka-san took ${fmt(cut)}%</p>` : `<p class="cut">${icon('stamp', 22)} Licence stamp ×${G.stamps}</p>`}`
        : `<div class="gain"><b>On hold</b><span>Your credibility ran out</span></div>`}</div>
      <button class="btn big" id="go">${won ? 'Onward' : 'Try again'}</button>`);
    SND.fx.stamp(); if (won) setTimeout(() => SND.fx.coin(), 400);
    const go = () => { SND.fx.tap(); won ? map() : meishi(d, prod); };
    document.getElementById('go').onclick = go;
    onKey = k => { if (k === 'enter' || k === ' ') go(); };
    if (G.watch) setTimeout(() => { ghost(document.getElementById('go')); setTimeout(go, 400); }, 2400);
  }

  // ================= ENDING =================
  function ending() {
    petals(true); SND.fx.gong();
    screen('ending', `
      <div class="tart">${titleArt()}</div>
      <div class="endsheet">
        <p class="kicker">Head office</p>
        <h2>“Great work. Let's circle back.”</h2>
        <div class="bigshare"><b>${fmt(G.share)}%</b><span>of the market</span></div>
        ${G.partner ? `<p class="cut">${icon('golf', 22)} Tanaka-san's cut: ${fmt(G.cut)}%</p>` : `<p class="cut">${icon('stamp', 22)} All yours. ${G.stamps} licences.</p>`}
        <div class="col">
          <button class="btn big" id="again">Play again</button>
          <button class="btn ghostbtn" id="other">${G.partner ? 'Try it alone' : 'Try with Tanaka-san'}</button>
        </div>
      </div>`);
    const again = p => { SND.fx.tap(); const was = G.watch; G = fresh(); G.watch = was; G.seenHint = true; if (p !== undefined) { G.partner = p; save(); map(); } else intro(); };
    document.getElementById('again').onclick = () => again();
    document.getElementById('other').onclick = () => again(!G.partner);
    onKey = k => { if (k === 'enter' || k === ' ') again(); };
    if (G.watch) setTimeout(() => { if (G.watch) { ghost(document.getElementById('again')); setTimeout(() => again(), 400); } }, 5000);
  }

  // ---------- Start ----------
  const boot = data => { if (data && data.G) { G = Object.assign(fresh(), data.G); save(); } title(); };
  if (window.claude?.hot?.ready) window.claude.hot.ready(boot); else boot(window.claude?.hot?.data ?? {});
  if (location.hash === '#watch') setTimeout(startWatch, 300);
  addEventListener('hashchange', () => { if (location.hash === '#watch') startWatch(); });
}
