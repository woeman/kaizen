// Kaizen: screens, battles, office, story and controls.
'use strict';
{
  const app = document.getElementById('app');
  document.body.insertAdjacentHTML('afterbegin', defs());
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = ms => new Promise(r => setTimeout(r, G.watch ? ms * 0.28 : ms));
  const pick = a => a[Math.random() * a.length | 0];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const DATA = window.KDATA;
  const RULES = window.KRules;
  const SAVE = window.KSave;
  const DISTRICTS = DATA.DISTRICTS;
  const PRODUCTS = DATA.PRODUCTS;
  const MOODS = DATA.MOODS;
  const CARDS = DATA.CARDS;

  let G = SAVE.fresh();
  function save() { SAVE.save(G); }
  function load() { return SAVE.load(); }

  let onKey = null;
  let cam = { x: 0, y: 0 };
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

  const sndBtn = document.getElementById('snd');
  const drawSnd = () => { sndBtn.innerHTML = icon(SND.on ? 'sound' : 'mute', 26); };
  function toggleSound() { SND.setOn(!SND.on); drawSnd(); }
  sndBtn.onclick = e => { e.stopPropagation(); toggleSound(); };
  drawSnd();
  addEventListener('pointerdown', () => SND.init(), { once: true });

  const pill = document.getElementById('watchpill');
  document.getElementById('takeover').onclick = e => { e.stopPropagation(); takeOver(); };
  function takeOver() { G.watch = false; pill.hidden = true; document.body.classList.remove('watching'); title(); }

  function petals(on) {
    const p = document.getElementById('petals');
    if (!on || RM) { p.innerHTML = ''; return; }
    if (p.childElementCount) return;
    p.innerHTML = Array.from({ length: 14 }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${-(i * 1.3).toFixed(1)}s;animation-duration:${9 + (i % 5) * 2}s;--s:${.6 + (i % 4) * .2}"></i>`).join('');
  }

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

  const fmt = n => (Math.round(n * 10) / 10).toString();

  function sceneLines(lines, after) {
    const show = lines.slice(0, 6);
    screen('scenebeat', `
      <div class="sheet scene-sheet">
        <p class="kicker">Tokyo</p>
        <div class="lines">${show.map(l => `<p>${l}</p>`).join('')}</div>
        <div class="col">
          <button class="btn big" id="go">Continue</button>
          <button class="link" id="skip">Skip</button>
        </div>
      </div>`);
    const done = () => { SND.fx.tap(); after(); };
    document.getElementById('go').onclick = done;
    document.getElementById('skip').onclick = done;
    onKey = k => { if (k === 'enter' || k === ' ' || k === 'escape') done(); };
    if (G.watch) setTimeout(() => { ghost(document.getElementById('skip')); setTimeout(done, 350); }, 700);
  }

  function title() {
    petals(true); SND.music('calm');
    const has = load();
    screen('title', `
      <div class="tart"><img class="art" fetchpriority="high" src="art/title-wave.jpg" alt="" draggable="false"></div>
      <div class="cartouche"><span class="jp">改善</span></div>
      <div class="tbody">
        <h1>Kaizen</h1>
        <p class="tag">Win Tokyo. One plain sentence at a time.</p>
        <div class="col">
          <button class="btn big" id="play">${icon('play', 28)}<span>${has && has.won.length ? 'Continue' : 'Play'}</span></button>
          <button class="btn ghostbtn" id="watch">${icon('eye', 26)}<span>Watch me play</span></button>
          <button class="btn ghostbtn" id="daily">Daily pitch</button>
          <button class="btn ghostbtn" id="book">Buzzwords</button>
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
    document.getElementById('play').onclick = () => { SND.fx.tap(); if (has && has.won.length) { G = has; afterLoad(); } else { G = SAVE.fresh(); intro(); } };
    document.getElementById('watch').onclick = () => { SND.fx.tap(); startWatch(); };
    document.getElementById('daily').onclick = () => { SND.fx.tap(); startDaily(); };
    document.getElementById('book').onclick = () => { SND.fx.tap(); collection(has); };
    const rs = document.getElementById('restart'); if (rs) rs.onclick = () => { G = SAVE.fresh(); save(); intro(); };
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

  function afterLoad() {
    if (RULES.campaignDone(G)) return ending();
    map();
  }

  function startWatch() {
    G = SAVE.fresh(); G.watch = true; G.seenHint = true; G.partner = false;
    pill.hidden = false; document.body.classList.add('watching');
    intro();
  }

  function startDaily() {
    const day = new Date().toISOString().slice(0, 10);
    G = SAVE.fresh(); G.watch = false; G.seenHint = true; G.partner = false; G.daily = day;
    const d = DISTRICTS[RULES.dailySeed(day) % DISTRICTS.length];
    G.team = SAVE.STARTERS.slice(0, 4);
    const fit = G.team.find(id => d.mood === 'all' || PRODUCTS[id].type === d.mood);
    if (fit) G.team = [fit].concat(G.team.filter(id => id !== fit));
    battle(d, G.team[0], true);
  }

  function collection(has) {
    const seen = (has && has.buzzSeen) || G.buzzSeen || [];
    const rows = Object.keys(DATA.BUZZ).map(k => `<p><b>${k}</b> ${seen.includes(k) ? DATA.BUZZ[k] : 'Not caught yet.'}</p>`).join('');
    screen('scenebeat', `<div class="sheet scene-sheet"><p class="kicker">Caught phrases</p><div class="lines book">${rows}</div><button class="btn big" id="go">Back</button></div>`);
    document.getElementById('go').onclick = () => title();
    onKey = k => { if (k === 'enter' || k === ' ') title(); };
  }

  function intro() {
    petals(false);
    screen('intro', `
      <div class="introart">${scene(DISTRICTS.find(d => d.boss) || DISTRICTS[DISTRICTS.length - 1])}</div>
      <div class="sheet">
        <p class="kicker">Tokyo · Day one</p>
        <h2>You run <em>Great Plains Mutual</em>.</h2>
        <div class="how">
          <div class="howrow"><div class="minib">"Let's ideate…"</div><div class="mini2"><span class="w">${icon('bin', 26)} Waffle</span><span class="r">Real ${icon('shield', 26)}</span></div></div>
          <div class="howrow"><div class="minicards"><i></i><i></i><i></i></div><p>Then tap a card.</p></div>
        </div>
        <button class="btn big" id="go">Begin</button>
      </div>`);
    const go = () => { SND.fx.tap(); partner(); };
    document.getElementById('go').onclick = go;
    onKey = k => { if (k === 'enter' || k === ' ') go(); };
    if (G.watch) setTimeout(() => { ghost(document.getElementById('go')); setTimeout(go, 300); }, 900);
  }

  function partner() {
    screen('partner', `
      <div class="topart">${scene(DISTRICTS[1])}</div>
      <h2 class="center">Hire a local partner?</h2>
      <div class="choices">
        <button class="choice" id="pyes"><div class="por">${tanaka()}</div><b>Tanaka-san</b><span class="pros">+ Strong moves</span><span class="cons">Takes 30%</span></button>
        <button class="choice" id="pno"><div class="por solo">${hanko('印', 110)}</div><b>Go alone</b><span class="pros">+ Earn licences</span><span class="cons">Slow start</span></button>
      </div>`);
    const choose = v => {
      SND.fx.stamp(); G.partner = v; save();
      sceneLines(v
        ? ['Tanaka-san taps the desk.', 'Thirty percent is not a fee.', 'It pays claims Nebraska closed.', 'He never stopped visiting them.']
        : ['You keep the licence.', 'The old book is still unpaid.', 'Tanaka-san leaves his card.'], map);
    };
    document.getElementById('pyes').onclick = () => choose(true);
    document.getElementById('pno').onclick = () => choose(false);
    onKey = k => { if (k === 'arrowleft' || k === 'a' || k === '1') choose(true); if (k === 'arrowright' || k === 'd' || k === '2') choose(false); };
    if (G.watch) setTimeout(() => { const el = document.getElementById('pno'); ghost(el); setTimeout(() => choose(false), 350); }, 800);
  }

  function map() {
    petals(true); SND.music('calm');
    if (RULES.campaignDone(G)) return ending();
    const open = RULES.nextStops(G);
    const next = open[0];
    if (!next) return ending();
    screen('map', `
      <div class="maphead">
        <div><span class="lab">Share · trust ${G.trust}</span><b class="share">${fmt(G.share)}%</b></div>
        <div class="who">${G.partner ? `<span class="tchip">${icon('golf', 22)} Tanaka-san</span>` : `<span class="tchip">${icon('stamp', 22)} ×${G.stamps}</span>`}</div>
      </div>
      ${mapArt(G)}
      <div class="stoplist">${open.map(d => `<button class="stopbtn ${d.id === next.id ? 'now' : ''}" data-go="${d.id}">${d.name}${d.side ? ' · side' : ''}${d.boss ? ' · boss' : ''}</button>`).join('')}</div>
      <button class="btn big mapgo" id="go">${next.jp} ${next.name}${next.boss ? ' · Boss' : ''}</button>`);
    const goTo = d => { SND.fx.tap(); beforeStop(d); };
    document.getElementById('go').onclick = () => goTo(next);
    app.querySelectorAll('.stop.next, .stopbtn').forEach(s => s.addEventListener('click', () => {
      const d = DISTRICTS.find(x => x.id === s.dataset.go);
      if (d && open.some(x => x.id === d.id)) goTo(d);
    }));
    onKey = k => { if (k === 'enter' || k === ' ') goTo(next); };
    if (G.watch) setTimeout(() => { ghost(document.getElementById('go')); setTimeout(() => goTo(next), 300); }, 800);
  }

  function beforeStop(d) {
    const n = G.won.length;
    if (n === 4 && !G.flags.memo1) {
      G.flags.memo1 = true; save();
      return sceneLines(['Memo from Nebraska.', 'New values. Be bolder.', 'Also be quieter.', 'This stop: no buzzwords pay.'], () => { G.memo = 'nobuzz'; pickTeam(d); });
    }
    if (n === 9 && !G.flags.memo2) {
      G.flags.memo2 = true; save();
      return sceneLines(['Head office rebrand.', 'We are now PlainsForward.', 'The hanko stays. The name does not.', 'Rivals open with a slide.'], () => { G.memo = 'slides'; pickTeam(d); });
    }
    if (n === 14 && !G.flags.tanaka) {
      G.flags.tanaka = true; save();
      return sceneLines(['Tanaka-san waits by the gate.', 'The thirty percent feeds old claims.', 'Nebraska closed that book in a memo.', 'He kept the visits.'], () => pickTeam(d));
    }
    if (n === 16 && !G.flags.memo3) {
      G.flags.memo3 = true; save();
      return sceneLines(['Mandatory fun week.', 'Wear the new lanyard.', 'Smile on the earnings call.', 'Timer runs shorter today.'], () => { G.memo = 'fast'; pickTeam(d); });
    }
    if (n === 20 && !G.flags.memo4) {
      G.flags.memo4 = true; save();
      return sceneLines(['Restructuring, in a haiku.', 'Desks move. Names do not.', 'Head office calls this care.', 'This stop starts with less face to lose.'], () => { G.memo = 'thin'; pickTeam(d); });
    }
    if (G.flags.yukiRival && !G.flags.yukiSeen) {
      G.flags.yukiSeen = true; save();
      return sceneLines(['The clerk you hired is waiting.', 'You refused a claim she had checked.', 'She will not sit this desk again.', 'She has joined the other side.'], () => pickTeam(d));
    }
    pickTeam(d);
  }

  function fitPickRows() {
    const box = document.querySelector('.pick .prods');
    if (!box) return;
    box.style.maxHeight = '';
    const clip = box.getBoundingClientRect();
    let last = 0;
    box.querySelectorAll('.prod').forEach(card => {
      const r = card.getBoundingClientRect();
      if (r.top >= clip.top - 1 && r.bottom <= clip.bottom + 1) last = Math.max(last, r.bottom);
    });
    if (!last) return;
    const next = Math.ceil(last - clip.top + 8);
    if (next + 2 < clip.height) box.style.maxHeight = next + 'px';
  }

  function pickTeam(d) {
    petals(false);
    const ids = G.unlocked.slice();
    if (!G.team.length) G.team = ids.slice(0, 4);
    const fitLead = ids.find(id => d.mood === 'all' || PRODUCTS[id].type === d.mood);
    if (fitLead) G.team = [fitLead].concat(G.team.filter(id => id !== fitLead), ids.filter(id => id !== fitLead && !G.team.includes(id))).slice(0, 4);
    screen('pick', `
      <div class="pickhead">
        <p class="kicker">${d.jp} ${d.name} · carry four</p>
        <h2>${d.mood === 'all' ? 'Everything' : MOODS[d.mood].short}</h2>
      </div>
      <div class="prods many">${ids.map(id => {
        const p = RULES.liveProduct(G, id), on = G.team.includes(id), fit = d.mood === 'all' || d.mood === p.type;
        return `<button class="prod ${on ? 'fit' : ''} ${fit ? 'moodfit' : ''}" data-id="${id}">${creature(id)}<b>${p.name}</b><small>${p.kind}</small></button>`;
      }).join('')}</div>
      <button class="btn big" id="go">To the desk</button>`);
    app.querySelectorAll('.prod').forEach(b => b.onclick = () => {
      const id = b.dataset.id;
      if (G.team.includes(id)) G.team = G.team.filter(x => x !== id);
      else if (G.team.length < 4) G.team.push(id);
      else { G.team.shift(); G.team.push(id); }
      if (PRODUCTS[id] && PRODUCTS[id].family === 'odd') G.oddUsed = true;
      save(); pickTeam(d);
    });
    const go = () => {
      if (G.team.length < 1) G.team = ids.slice(0, 4);
      while (G.team.length < 4 && ids.find(x => !G.team.includes(x))) G.team.push(ids.find(x => !G.team.includes(x)));
      save(); meishi(d, G.team[0]);
    };
    document.getElementById('go').onclick = go;
    onKey = k => { if (k === 'enter' || k === ' ') go(); };
    fitPickRows();
    if (G.watch) setTimeout(() => {
      const fit = ids.find(id => PRODUCTS[id].type === d.mood) || ids[0];
      G.team = [fit].concat(ids.filter(x => x !== fit)).slice(0, 4);
      ghost(document.getElementById('go')); setTimeout(go, 300);
    }, 600);
  }

  function meishi(d, prod) {
    const f = d.foe;
    screen('meishi', `
      <div class="bgfull">${scene(d)}</div>
      <div class="foebig">${consultant(d)}</div>
      <div class="card-meishi">
        <div class="mm">${mon(f.mon, 40)}</div>
        <div><small>${f.firm}</small><b>${f.name}</b><span>${f.title}</span></div>
      </div>
      <p class="wants">${f.hello}</p>
      <button class="btn big" id="go">Accept card</button>`);
    SND.fx.gong();
    const go = () => { SND.fx.tap(); battle(d, prod, false); };
    document.getElementById('go').onclick = go;
    onKey = k => { if (k === 'enter' || k === ' ') go(); };
    if (G.watch) setTimeout(() => { ghost(document.getElementById('go')); setTimeout(go, 300); }, 900);
  }

  function deckFor() {
    const deck = DATA.BASE_DECK.slice();
    if (G.partner) deck.push('golf', 'ties', 'golf');
    else for (let i = 0; i < Math.min(G.stamps, 3); i++) deck.push('licence');
    return deck;
  }
  const stampPower = () => G.partner ? 0 : Math.min(G.stamps, 3);

  function battle(d, prod, daily) {
    const chapterTune = d.boss ? ('boss' + d.chapter) : ('ch' + d.chapter);
    SND.music(SND && chapterTune ? chapterTune : 'battle');
    const f = d.foe, P = RULES.liveProduct(G, prod);
    const mem = G.memory[f.id] || {};
    const B = {
      d, prod, face: RULES.faceStart(G, d), faceMax: 1,
      cred: RULES.credStart(G, d), credMax: RULES.credStart(G, d),
      shield: false, combo: 0, round: 0, mood: d.mood === 'all' ? 'health' : d.mood, deck: deckFor(),
      over: false, foxGuard: prod === 'fox', stall: false, doubleReal: false, soften: false, blocked: false, lastLine: null,
      phaseNote: '',
    };
    B.faceMax = B.face;
    if (G.memo === 'thin') { B.face = Math.round(B.face * 1.12); B.faceMax = B.face; }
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
    app.dataset.stop = d.id;
    const $ = id => document.getElementById(id);
    const foeEl = $('foe'), meEl = $('me');

    function bars() {
      $('facebar').style.width = (100 * clamp(B.face / B.faceMax, 0, 1)) + '%';
      $('credbar').style.width = (100 * clamp(B.cred / B.credMax, 0, 1)) + '%';
      $('credbar').classList.toggle('low', B.cred < B.credMax * 0.3);
      $('fshield').classList.toggle('on', B.shield);
      const moodKey = MOODS[B.mood] ? B.mood : 'health';
      const m = MOODS[moodKey], fit = P.type === B.mood || d.mood === 'all';
      $('mood').innerHTML = `${icon(m.icon, 18)}${fit ? '<b>Good fit</b>' : ''}`;
      $('mood').classList.toggle('fit', fit);
    }
    bars();

    function float(text, cls, where) {
      if (text == null || text === '' || String(text) === 'undefined') return;
      const el = document.createElement('div'); el.className = 'float ' + cls; el.textContent = text;
      el.style.left = where === 'foe' ? '64%' : where === 'me' ? '26%' : '50%';
      el.style.top = where === 'foe' ? '22%' : where === 'me' ? '50%' : '38%';
      $('fx').appendChild(el); setTimeout(() => el.remove(), 1300);
    }
    function anim(el, cls, ms = 500) { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), ms); }
    function shake() {
      if (RM) return;
      anim(app, 'shake', 400);
      app.classList.add('lean');
      setTimeout(() => app.classList.remove('lean'), 280);
    }
    function ink() {
      if (RM) return;
      const s = document.createElement('i'); s.className = 'ink';
      $('fx').appendChild(s); setTimeout(() => s.remove(), 700);
    }
    function fold() {
      if (RM) return;
      const s = document.createElement('i'); s.className = 'fold';
      $('fx').appendChild(s); setTimeout(() => s.remove(), 700);
    }

    const usedLines = new Set();
    function nextLine() {
      const phase = RULES.phaseFor(d, B.face, B.faceMax);
      let L = RULES.drawLine(d, phase, Math.random, G);
      if (G.memo === 'slides' && B.round === 1 && !B.slideOpened) {
        B.slideOpened = true;
        const pack = DATA.LINES[d.foe.id];
        const slide = (pack.waffle || []).find(row => /slide|deck|chart/i.test(typeof row === 'string' ? row : row.t)) || (pack.waffle || [])[0];
        L = RULES.spoken(slide, false);
      }
      const real = RULES.lineIsReal(L, d.id);
      return Object.assign({}, RULES.spoken(L, real), { real });
    }

    function askCall(L, first) {
      return new Promise(resolve => {
        const phase = RULES.phaseFor(d, B.face, B.faceMax);
        let pace = first ? 8000 : (phase.pace || d.pace);
        if (G.memo === 'fast') pace = Math.round(pace * 0.75);
        if (mem.press) pace = Math.round(pace * 0.9);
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
        let sx = null, dx = 0;
        bub.addEventListener('pointerdown', e => { sx = e.clientX; bub.setPointerCapture(e.pointerId); bub.classList.add('drag'); });
        bub.addEventListener('pointermove', e => { if (sx === null) return; dx = e.clientX - sx; bub.style.transform = `translateX(${dx}px) rotate(${dx / 14}deg)`; bub.dataset.lean = dx < -30 ? 'w' : dx > 30 ? 'r' : ''; });
        const up = () => { if (sx === null) return; sx = null; bub.classList.remove('drag'); bub.style.transform = ''; bub.dataset.lean = '';
          if (dx < -70) finish('waffle'); else if (dx > 70) finish('real'); dx = 0; };
        bub.addEventListener('pointerup', up); bub.addEventListener('pointercancel', up);
        if (G.watch) setTimeout(() => {
          const ok = Math.random() < 0.97, v = (L.real === ok) ? 'real' : 'waffle';
          ghost($(v === 'real' ? 'cr' : 'cw')); finish(v);
        }, 700);
      });
    }

    function askFollow() {
      return new Promise(resolve => {
        $('dock').innerHTML = `<div class="follow">
          <button class="btn" data-a="press">Press</button>
          <button class="btn ghostbtn" data-a="concede">Concede</button>
          <button class="btn ghostbtn" data-a="ask">Ask</button>
          <button class="btn ghostbtn" data-a="save">Save</button>
        </div>`;
        let done = false;
        const finish = a => { if (done) return; done = true; onKey = null; resolve(a); };
        app.querySelectorAll('.follow .btn').forEach(b => b.onclick = () => finish(b.dataset.a));
        onKey = k => { if (k === '1') finish('press'); if (k === '2') finish('concede'); if (k === '3') finish('ask'); if (k === '4') finish('save'); };
        if (G.watch) setTimeout(() => {
          const pick = B.cred < B.credMax * 0.45 ? 'concede' : (G.saved[d.foe.id] || []).length ? 'press' : 'save';
          const b = app.querySelector('[data-a="' + pick + '"]'); ghost(b); finish(pick);
        }, 500);
      });
    }

    async function resolveCall(L, v) {
      const n = L.n || 0;
      B.lastLine = L;
      const res = RULES.resolveCall(L, v, d.id);
      if (v === 'waffle' && !L.real) {
        const dmg = RULES.correctFace(false, d); B.face -= dmg;
        stamp('WAFFLE', 'w'); SND.fx.crumple(); SND.fx.right(); anim(foeEl, 'hit'); ink(); fold(); float('-' + dmg, 'dmg', 'foe');
        await afterRight(L, res);
      } else if (v === 'real' && L.real) {
        stamp('REAL', 'r'); SND.fx.block(); anim(meEl, 'guard', 600);
        if (L.fx === 'hit' || L.real) { const t = RULES.blockChip(L, d); B.cred -= t; float('Blocked', 'good', 'me'); }
        else float(L.tag ? L.tag + ' · blocked' : 'Blocked', 'good', 'me');
        B.blocked = true;
        RULES.noteUse(G, prod, 'guard');
        if (prod === 'heron') { B.cred = Math.min(B.credMax, B.cred + 5); float('+5', 'good', 'me'); }
        await afterRight(L, res);
      } else if (v === 'waffle' && L.real) {
        stamp('REAL', 'r miss'); SND.fx.wrong(); shake();
        await hitMe(L, 0, true);
        B.cred -= RULES.missCost(L, 'waffle', d);
        float('-' + RULES.missCost(L, 'waffle', d), 'bad', 'me');
        if (L.why) {
          $('dock').innerHTML = G.watch ? '' : `<button class="btn big" id="whygo">Continue</button>`;
          await wait(400);
          $('bz').innerHTML = `<div class="why"><b>Why was that real?</b><p>${L.why}</p></div>`;
          bars();
          await holdWhy();
          return;
        }
      } else if (v === 'real' && !L.real) {
        stamp('WAFFLE', 'w miss'); SND.fx.wrong(); B.cred -= RULES.missCost(L, 'real', d); float('Nodded along', 'bad', 'me'); anim(meEl, 'hurt');
        if (L.why) {
          $('dock').innerHTML = G.watch ? '' : `<button class="btn big" id="whygo">Continue</button>`;
          $('bz').innerHTML = `<div class="why"><b>Why was that empty?</b><p>${L.why}</p></div>`;
          await holdWhy();
          return;
        }
      } else {
        if (L.real) { await hitMe(L, 0, false); const t = RULES.missCost(L, null, d); B.cred -= t; float('-' + t, 'bad', 'me'); }
        else { B.cred -= RULES.missCost(L, null, d); float('Lost in the jargon', 'bad', 'me'); anim(meEl, 'hurt'); }
      }
      bars();
      await wait(500);
    }

    async function afterRight(L, res) {
      const act = await askFollow();
      const fu = RULES.followUp(res, act, L);
      if (fu.face) { const hit = RULES.followFace(d, fu.face); B.face -= hit; float('-' + hit, 'dmg', 'foe'); }
      if (fu.cred) { B.cred = Math.min(B.credMax, B.cred + fu.cred); RULES.noteUse(G, prod, 'heal'); }
      if (fu.trust) G.trust = clamp(G.trust + fu.trust, 0, 100);
      if (fu.save) {
        G.saved[d.foe.id] = (G.saved[d.foe.id] || []).concat([{ t: L.t }]);
        G.savedPoints++;
      }
      if (act === 'press') G.pressed++;
      if (act === 'concede') G.conceded++;
      if (act === 'ask') G.asked++;
      if (fu.reveal) float(String(fu.reveal), 'warn', 'foe');
      RULES.remember(G, d.foe.id, act);
      if (act === 'concede' && d.id === 'shinagawa') { G.opened = G.opened.concat(['harajuku']); }
      if (act === 'press' && d.id === 'shinagawa') { G.closed = G.closed.concat(['meguro']); G.opened = G.opened.concat(['harajuku']); }
      float(fu.note, 'good', 'me');
      bars();
      await wait(400);
    }

    async function hitMe(L, mult, wrong) {
      anim(foeEl, 'lunge', 500); await wait(180);
      let n = L.n || 12;
      if (L.shade === 'wrongnum') n = Math.round(n * 0.55);
      if (L.fx === 'hit' || L.real) {
        if (B.soften) { mult *= 0.5; B.soften = false; float('Softened', 'good', 'me'); }
        if (prod === 'fox' && B.foxGuard) { mult *= 0.5; B.foxGuard = false; float('Half hit', 'good', 'me'); }
        const t = Math.round(n * mult); B.cred -= t; SND.fx.hurt(); anim(meEl, 'hurt'); float('-' + t, 'bad', 'me'); shake();
      }
      if (L.fx === 'shield') { B.shield = true; SND.fx.block(); float(L.tag || 'Shield', 'warn', 'foe'); if (wrong) { B.cred -= 6; float('-6', 'bad', 'me'); } }
      if (L.fx === 'heal') { let h = Math.round((L.n || 10) * mult); if (prod === 'tanuki') h = Math.round(h / 2); B.face = Math.min(B.faceMax, B.face + h); float((L.tag || 'Recover') + ' +' + h, 'warn', 'foe'); if (wrong) { B.cred -= 6; } }
    }

    function holdWhy() {
      return new Promise(resolve => {
        let done = false;
        const finish = () => { if (done) return; done = true; onKey = null; resolve(); };
        if (G.watch) { setTimeout(finish, 900); return; }
        const btn = document.getElementById('whygo');
        if (btn) btn.onclick = finish;
        onKey = k => { if (k === 'enter' || k === ' ') finish(); };
      });
    }

    function stamp(text, cls) {
      const s = document.createElement('div'); s.className = 'callstamp ' + cls; s.textContent = text;
      $('fx').appendChild(s); setTimeout(() => s.remove(), 900);
    }

    function deal() {
      const hand = [], pool = B.deck.slice();
      while (hand.length < 3 && pool.length) { const i = Math.random() * pool.length | 0; const c = pool.splice(i, 1)[0]; if (!hand.includes(c)) hand.push(c); }
      if (hand.every(c => CARDS[c].buzz)) hand[0] = 'pitch';
      if ((G.saved[d.foe.id] || []).length) hand[2] = 'spend';
      if (B.combo === 2 && !hand.some(c => CARDS[c].buzz)) hand[1] = pick(Object.keys(CARDS).filter(id => CARDS[id].buzz));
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
      const teamFit = RULES.teamFits(G, d, G.team);
      if (id === 'pitch' && (P.type === B.mood || d.mood === 'all')) dmg = Math.round(dmg * 1.45);
      else if (!teamFit) dmg = Math.round(dmg * 0.5);
      if (c.buzz && B.combo === 2) dmg *= 3;
      if (G.memo === 'nobuzz' && c.buzz) dmg = 0;
      if (B.shield && !c.breaks) dmg = Math.round(dmg * 0.4);
      if (c.spend) dmg = 14;
      return Math.max(0, Math.round(dmg * RULES.CARD_SCALE));
    }
    function cardHTML(id, i) {
      const c = CARDS[id];
      const name = id === 'pitch' ? P.move : c.name;
      const ic = id === 'pitch' ? `<div class="cpic">${creature(prod)}</div>` : `<div class="cpic">${icon(c.icon, 54)}</div>`;
      const fit = id === 'pitch' && (P.type === B.mood || d.mood === 'all');
      const bingo = c.buzz && B.combo === 2;
      return `<button class="hcard ${c.buzz ? 'buzz' : ''} ${c.partner ? 'partner' : ''} ${c.solo ? 'solo' : ''} ${fit ? 'fit' : ''} ${bingo ? 'bingo' : ''}" data-i="${i}">
        <span class="key">${i + 1}</span>${ic}<b>${name}</b>
        <span class="seal">${cardDmg(id)}</span>${c.cost ? `<span class="cost">−${c.cost}</span>` : ''}${c.heal ? `<span class="cost heal">+${c.heal}</span>` : ''}
      </button>`;
    }

    function yourTurn() {
      return new Promise(resolve => {
        const hand = deal();
        $('bz').innerHTML = '';
        $('dock').innerHTML = `<div class="hand">${hand.map(cardHTML).join('')}</div>`;
        let done = false;
        const play = i => { if (done) return; done = true; onKey = null; resolve(hand[i]); };
        app.querySelectorAll('.hcard').forEach(b => b.onclick = () => play(+b.dataset.i));
        onKey = k => { const n = +k; if (n >= 1 && n <= 3) play(n - 1); };
        if (G.watch) setTimeout(() => {
          let best = 0, bv = -1;
          hand.forEach((id, i) => { const v = cardDmg(id) + (CARDS[id].heal && B.cred < B.credMax * 0.5 ? 30 : 0); if (v > bv) { bv = v; best = i; } });
          ghost(app.querySelector(`.hcard[data-i="${best}"]`)); setTimeout(() => play(best), 250);
        }, 700);
      });
    }

    async function playCard(id) {
      const c = CARDS[id];
      SND.fx.tap();
      await wait(180);
      $('dock').innerHTML = '';
      let dmg = cardDmg(id);
      const bingo = c.buzz && B.combo === 2;
      if (c.breaks && B.shield) { B.shield = false; float('Shield down', 'good', 'foe'); }
      else if (B.shield && !c.breaks) { B.shield = false; }
      if (c.buzz) {
        G.usedBuzzThisRun = true; G.buzzUsed++;
        if (!G.buzzSeen.includes(c.name)) G.buzzSeen.push(c.name);
        B.combo = bingo ? 0 : B.combo + 1;
      } else B.combo = 0;
      if (c.cost) { B.cred -= c.cost; float('−' + c.cost, 'bad', 'me'); }
      if (c.heal) { B.cred = Math.min(B.credMax, B.cred + c.heal); float('+' + c.heal, 'good', 'me'); RULES.noteUse(G, prod, 'heal'); }
      if (c.stall) B.stall = true;
      if (c.doubleReal) B.doubleReal = true;
      if (c.soften) B.soften = true;
      if (c.spend) { G.saved[d.foe.id] = []; G.spentPoints++; }
      B.blocked = false;
      anim(meEl, 'attack', 600); await wait(200);
      if (bingo) { SND.fx.bingo(); stamp('BINGO', 'bingo'); } else SND.fx.hit();
      ink();
      B.face -= dmg; anim(foeEl, 'hit'); float('-' + dmg, 'dmg big', 'foe'); if (dmg >= 25) shake();
      bars();
      await wait(550);
    }

    async function run() {
      await wait(300);
      let lastPhase = '';
      while (true) {
        B.round++;
        if (d.mood === 'all') { B.mood = ['health', 'age', 'rates'][(B.round - 1) % 3]; bars(); }
        const phase = RULES.phaseFor(d, B.face, B.faceMax);
        if (phase.rule && phase.rule !== lastPhase) {
          lastPhase = phase.rule;
          float(phase.rule === 'silence' ? 'They stop talking' : phase.rule === 'storm' ? 'The wind rises' : 'The rules shift', 'warn', 'foe');
          await wait(400);
        }
        for (let i = 0; i < (phase.flurry || d.flurry); i++) {
          if (B.stall) { B.stall = false; float('No line', 'good', 'foe'); await wait(300); continue; }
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
        if (B.round >= 16) return lose();
      }
    }

    async function win() {
      B.face = 0; bars(); $('bz').innerHTML = ''; $('dock').innerHTML = '';
      await wait(200);
      foeEl.classList.add('bow');
      $('bz').innerHTML = `<div class="bubble bye"><p>${f.bye}</p></div>`;
      await wait(900);
      if (daily) {
        const score = Math.max(0, Math.round(B.cred));
        const text = RULES.dailyShare(score, G.daily);
        screen('result won', `<div class="respanel"><div class="gain"><b>${score}</b><span>daily score</span></div><p class="cut">${text}</p></div><button class="btn big" id="go">Copy score</button>`);
        document.getElementById('go').onclick = async () => { try { await navigator.clipboard.writeText(text); } catch (e) {} title(); };
        return;
      }
      if (!G.won.includes(d.id)) G.won.push(d.id);
      const paid = RULES.addShare(G, d);
      const gain = paid.gain, cut = paid.cut;
      if (!G.partner) G.stamps++;
      G.trust = clamp(G.trust + 1, 0, 100);
      (d.unlocks || []).forEach(id => { if (!G.unlocked.includes(id)) G.unlocked.push(id); });
      RULES.growAfterWin(G, G.team);
      RULES.remember(G, f.id, null); G.memory[f.id].wins++;
      if (d.id === 'sugamo') G.flags.endoMet = true;
      if (G.flags.endoMet && G.saved.endo && G.saved.endo.length) G.flags.endoFriend = true;
      G.memo = null;
      save();
      result(true, d, gain, cut);
    }
    async function lose() {
      B.cred = 0; bars(); $('bz').innerHTML = ''; $('dock').innerHTML = '';
      await wait(200);
      meEl.classList.add('down');
      G.losses++; G.trust = clamp(G.trust - 3, 0, 100); save();
      result(false, d, 0, 0, prod);
    }
    run();
  }

  function result(won, d, gain, cut, prod) {
    SND.music('calm');
    screen('result ' + (won ? 'won' : 'lost'), `
      <div class="bgfull dim">${scene(d)}</div>
      <div class="resstamp">${hanko(won ? '契約' : '保留', 170)}</div>
      <div class="respanel">${won ? `<div class="gain"><b>+${fmt(gain - cut)}%</b><span>market share</span></div>
        <p class="cut">Trust ${G.trust}</p>`
        : `<div class="gain"><b>On hold</b><span>Your credibility ran out</span></div>`}</div>
      <button class="btn big" id="go">${won ? 'Office' : 'Try again'}</button>`);
    SND.fx.stamp(); if (won) setTimeout(() => SND.fx.coin(), 400);
    const go = () => { SND.fx.tap(); won ? office(d) : meishi(d, prod); };
    document.getElementById('go').onclick = go;
    onKey = k => { if (k === 'enter' || k === ' ') go(); };
    if (G.watch) setTimeout(() => { ghost(document.getElementById('go')); setTimeout(go, 300); }, 900);
  }

  function office(d) {
    const prod = G.team[0];
    screen('scenebeat', `
      <div class="sheet scene-sheet office">
        <p class="kicker">Tokyo office · one minute</p>
        <h2>${RULES.liveProduct(G, prod).name}</h2>
        <div class="offgrid">
          <button class="btn ghostbtn" data-p="low">Price low</button>
          <button class="btn" data-p="fair">Price fair</button>
          <button class="btn ghostbtn" data-p="high">Price high</button>
          <button class="btn ghostbtn" data-r="none">Keep risk</button>
          <button class="btn" data-r="quota">Reinsure quota</button>
          <button class="btn ghostbtn" data-r="excess">Cat excess</button>
          <button class="btn ghostbtn" data-v="thin">Thin reserve</button>
          <button class="btn" data-v="ok">Set reserve</button>
          <button class="btn ghostbtn" data-h="clerk">Hire clerk</button>
          <button class="btn ghostbtn" data-h="claims">Hire claims</button>
        </div>
        <p class="hintline" id="offnote">Cash ${G.cash} · reserve ${G.reserve}</p>
        <button class="btn big" id="go">Close the book</button>
      </div>`);
    const choice = { product: prod, price: 'fair', reinsure: 'quota', reserve: 'ok', hire: 'clerk' };
    app.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { choice.price = b.dataset.p; });
    app.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { choice.reinsure = b.dataset.r; });
    app.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { choice.reserve = b.dataset.v; });
    app.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { choice.hire = b.dataset.h; });
    const go = () => {
      RULES.applyOffice(G, choice);
      if (choice.hire === 'clerk' && !G.flags.yuki) G.flags.yuki = true;
      save();
      afterOffice(d);
    };
    document.getElementById('go').onclick = go;
    onKey = k => { if (k === 'enter' || k === ' ') go(); };
    if (G.watch) setTimeout(() => { ghost(document.getElementById('go')); setTimeout(go, 300); }, 600);
  }

  function afterOffice(d) {
    if (G.won.length % 3 === 0) {
      const ev = DATA.EVENTS[(G.won.length / 3 - 1) % DATA.EVENTS.length];
      const r = RULES.bookEvent(G, ev);
      save();
      return sceneLines([r.sentence], () => claimDesk(d));
    }
    claimDesk(d);
  }

  function claimDesk(d) {
    if (G.won.length !== 2 && G.won.length !== 7 && G.won.length !== 12) return map();
    screen('scenebeat', `
      <div class="sheet scene-sheet">
        <p class="kicker">A claim on the desk</p>
        <div class="lines"><p>The clause is thin. The loss is real.</p><p>You could refuse it.</p></div>
        <button class="btn big" id="pay">Pay the claim</button>
        <button class="btn ghostbtn" id="deny">Refuse</button>
      </div>`);
    const finish = fair => {
      const r = RULES.payClaim(G, fair);
      if (fair) { G.flags.fairClaim = true; G.opened = G.opened.concat(['yanaka']); }
      if (!fair && G.flags.yuki) G.flags.yukiRival = true;
      save();
      sceneLines([r.line], map);
    };
    document.getElementById('pay').onclick = () => finish(true);
    document.getElementById('deny').onclick = () => finish(false);
    if (G.watch) setTimeout(() => { ghost(document.getElementById('pay')); finish(true); }, 700);
  }

  function ending() {
    petals(true); SND.fx.gong();
    const kind = RULES.endingFor(G);
    G.ending = kind; RULES.awardCheck(G); save();
    const titleText = kind === 'quiet' ? 'No slogan. The book held.' : kind === 'book' ? 'Tokyo kept the promises.' : 'Head office wants a circle back.';
    screen('ending', `
      <div class="tart">${titleArt()}</div>
      <div class="endsheet">
        <p class="kicker">${kind === 'quiet' ? 'Hidden' : 'Head office'}</p>
        <h2>${titleText}</h2>
        <div class="bigshare"><b>${fmt(G.share)}%</b><span>share · trust ${G.trust}</span></div>
        <div class="col">
          <button class="btn big" id="again">Play again</button>
          <button class="btn ghostbtn" id="hard">Harder run</button>
        </div>
      </div>`);
    document.getElementById('again').onclick = () => { const w = G.watch; G = SAVE.fresh(); G.watch = w; title(); };
    document.getElementById('hard').onclick = () => {
      const mem = G.memory, style = { buzz: G.buzzUsed, trust: G.trust };
      G = SAVE.fresh(); G.ng = 1; G.memory = mem; G.lastStyle = style; G.seenHint = true; G.partner = false; save(); map();
    };
    if (G.watch) setTimeout(() => { if (G.watch) title(); }, 1200);
  }

  const boot = data => { if (data && data.G) { G = SAVE.migrate(data.G); save(); } title(); };
  if (window.KaizenWatch) { /* ?watch=1: js/watch.js runs the page */ } else if (window.claude?.hot?.ready) window.claude.hot.ready(boot); else boot(window.claude?.hot?.data ?? {});
  if (location.hash === '#watch') setTimeout(startWatch, 300);
  addEventListener('hashchange', () => { if (location.hash === '#watch') startWatch(); });
  addEventListener('resize', () => fitPickRows());
}
