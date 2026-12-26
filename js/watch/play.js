// Kaizen watch mode, part 4: the player. It fights real battles with the game's own rules (js/rules.js)
// and writes down what happened, so the show can film it. Same order of dice as battle() in js/game.js;
// tests/watch.mjs replays a fight in the real screen to check that.
'use strict';
{
  const D = window.KDATA, R = window.KRules, S = window.KSave, { rng } = KW;
  const clone = o => JSON.parse(JSON.stringify(o));
  const DIS = id => D.DISTRICTS.find(d => d.id === id);

  function deckFor(G) { const k = D.BASE_DECK.slice(); if (G.partner) k.push('golf', 'ties', 'golf'); else for (let i = 0; i < Math.min(G.stamps, 3); i++) k.push('licence'); return k; }

  // Real battle. dice = the game's Math.random. mind = the player's own judgement.
  function battle(G, d, prod, plan, dice, mind) {
    const C = D.CARDS, f = d.foe, P = R.liveProduct(G, prod), power = G.partner ? 0 : Math.min(G.stamps, 3), log = [];
    const mem = G.memory[f.id] || {};
    const B = { face: R.faceStart(G, d), cred: R.credStart(G, d), credMax: R.credStart(G, d), shield: false, combo: 0, round: 0, mood: d.mood === 'all' ? 'health' : d.mood, deck: deckFor(G), stall: false, soften: false, blocked: false, lastLine: null };
    B.faceMax = B.face; if (G.memo === 'thin') { B.face = Math.round(B.face * 1.12); B.faceMax = B.face; }
    const start = { face: B.face, faceMax: B.faceMax, cred: B.cred, credMax: B.credMax };
    const snap = () => ({ face: Math.max(0, B.face) / B.faceMax, cred: Math.max(0, B.cred) / B.credMax, shield: B.shield });
    function nextLine() {
      const phase = R.phaseFor(d, B.face, B.faceMax); let L = R.drawLine(d, phase, dice, G);
      if (G.memo === 'slides' && B.round === 1 && !B.slideOpened) { B.slideOpened = true; const pack = D.LINES[f.id]; L = R.spoken((pack.waffle || []).find(row => /slide|deck|chart/i.test(typeof row === 'string' ? row : row.t)) || (pack.waffle || [])[0], false); }
      const real = R.lineIsReal(L, d.id); return Object.assign({}, R.spoken(L, real), { real });
    }
    function cardDmg(id) {
      const c = C[id]; let dmg = c.dmg + (c.dmg > 8 ? power * 3 : 0);
      if (c.highFace && B.face > B.faceMax * .5) dmg = c.highFace + power * 3;
      if (c.lowFace && B.face <= B.faceMax * .4) dmg = c.lowFace + power * 3;
      if (c.comeback) dmg = c.dmg + Math.round((1 - B.cred / B.credMax) * 22);
      if (c.afterBlock && B.blocked) dmg += c.afterBlock;
      if (c.shieldHit && B.shield) dmg = c.shieldHit;
      if (c.copy && B.lastLine && B.lastLine.real) dmg = B.lastLine.n || c.dmg;
      if (c.comboBoost && B.combo === 1) dmg += c.comboBoost;
      if (id === 'pitch' && (P.type === B.mood || d.mood === 'all')) dmg = Math.round(dmg * 1.45); else if (!R.teamFits(G, d, G.team)) dmg = Math.round(dmg * .5);
      if (c.buzz && B.combo === 2) dmg *= 3;
      if (G.memo === 'nobuzz' && c.buzz) dmg = 0;
      if (B.shield && !c.breaks) dmg = Math.round(dmg * .4);
      if (c.spend) dmg = 14;
      return Math.max(0, Math.round(dmg * R.CARD_SCALE));
    }
    function deal() {
      const hand = [], pool = B.deck.slice();
      while (hand.length < 3 && pool.length) { const i = dice() * pool.length | 0, c = pool.splice(i, 1)[0]; if (!hand.includes(c)) hand.push(c); }
      if (hand.every(c => C[c].buzz)) hand[0] = 'pitch';
      if ((G.saved[f.id] || []).length) hand[2] = 'spend';
      if (B.combo === 2 && !hand.some(c => C[c].buzz)) { const z = Object.keys(C).filter(id => C[id].buzz); hand[1] = z[dice() * z.length | 0]; }
      return hand;
    }
    function line() {
      const L = nextLine(), call = plan.call(L, d, mind, B), before = snap(), res = R.resolveCall(L, call, d.id), ok = res.ok, e = { k: 'line', L, call, ok, before }; let act = null;
      B.lastLine = L;
      if (ok) {
        if (!L.real) B.face -= R.correctFace(false, d);
        else { B.cred -= R.blockChip(L, d); B.blocked = true; R.noteUse(G, prod, 'guard'); if (prod === 'heron') B.cred = Math.min(B.credMax, B.cred + 5); }
        act = plan.follow(L, d, G, B, mind); const fu = R.followUp(res, act, L);
        if (fu.face) B.face -= R.followFace(d, fu.face);
        if (fu.cred) { B.cred = Math.min(B.credMax, B.cred + fu.cred); R.noteUse(G, prod, 'heal'); }
        if (fu.save) { G.saved[f.id] = (G.saved[f.id] || []).concat([{ t: L.t }]); G.savedPoints++; }
        if (act === 'press') G.pressed++; if (act === 'concede') G.conceded++; if (act === 'ask') G.asked++;
        e.reveal = fu.reveal; e.note = fu.note; R.remember(G, f.id, act);
        if (act === 'concede' && d.id === 'shinagawa') G.opened = G.opened.concat(['harajuku']);
        if (act === 'press' && d.id === 'shinagawa') { G.closed = G.closed.concat(['meguro']); G.opened = G.opened.concat(['harajuku']); }
      } else {
        if (L.real) { if (B.soften && (L.fx === 'hit' || L.real)) B.soften = false; if (L.fx === 'shield') { B.shield = true; B.cred -= 6; } if (L.fx === 'heal') B.cred -= 6; }
        B.cred -= R.missCost(L, call, d);
      }
      e.act = act; e.after = snap(); log.push(e);
    }
    function play() {
      const hand = deal(), dmg = hand.map(cardDmg), i = plan.card(hand, dmg, B, G, mind), id = hand[i], c = C[id], before = snap(), bingo = !!(c.buzz && B.combo === 2), broke = !!(c.breaks && B.shield);
      const hit = (() => cardDmg(id))();
      B.shield = false;
      if (c.buzz) { G.usedBuzzThisRun = true; G.buzzUsed++; if (!G.buzzSeen.includes(c.name)) G.buzzSeen.push(c.name); B.combo = bingo ? 0 : B.combo + 1; } else B.combo = 0;
      if (c.cost) B.cred -= c.cost;
      if (c.heal) { B.cred = Math.min(B.credMax, B.cred + c.heal); R.noteUse(G, prod, 'heal'); }
      if (c.stall) B.stall = true; if (c.soften) B.soften = true; if (c.spend) { G.saved[f.id] = []; G.spentPoints++; }
      B.blocked = false; B.face -= hit;
      log.push({ k: 'card', hand, dmg, i, id, hit, bingo, broke, combo: B.combo, before, after: snap() });
    }
    let last = '', win = null;
    outer: while (true) {
      B.round++; if (d.mood === 'all') B.mood = ['health', 'age', 'rates'][(B.round - 1) % 3];
      const phase = R.phaseFor(d, B.face, B.faceMax);
      if (phase.rule && phase.rule !== last) { last = phase.rule; log.push({ k: 'phase', rule: phase.rule, before: snap(), after: snap() }); }
      for (let i = 0; i < (phase.flurry || d.flurry); i++) {
        if (B.stall) { B.stall = false; continue; }
        line(); if (B.face <= 0) { win = true; break outer; } if (B.cred <= 0) { win = false; break outer; }
      }
      play(); if (B.face <= 0) { win = true; break; } if (B.cred <= 0) { win = false; break; } if (B.round >= 16) { win = false; break; }
    }
    return { d, prod, P, log, win, start, face: B.face, cred: B.cred, rounds: B.round };
  }
  function settle(G, b) { // what the game does after a fight
    const d = b.d, f = d.foe; if (!b.win) { G.losses++; G.trust = R.clamp(G.trust - 3, 0, 100); return G; }
    if (!G.won.includes(d.id)) G.won.push(d.id); const p = R.addShare(G, d); b.gain = p.gain - p.cut; if (!G.partner) G.stamps++; G.trust = R.clamp(G.trust + 1, 0, 100);
    (d.unlocks || []).forEach(id => { if (!G.unlocked.includes(id)) G.unlocked.push(id); }); R.growAfterWin(G, G.team); R.remember(G, f.id, null); G.memory[f.id].wins++;
    if (d.id === 'sugamo') G.flags.endoMet = true; G.memo = null; return G;
  }
  function office(G) { // one minute at the desk: the plain choices, by the game's own rules
    R.applyOffice(G, { product: G.team[0], price: 'fair', reinsure: 'quota', reserve: 'ok', hire: 'clerk' }); G.flags.yuki = true; const out = {}, n = G.won.length;
    if (n % 3 === 0) out.event = R.bookEvent(G, D.EVENTS[(n / 3 - 1) % D.EVENTS.length]);
    if (n === 2 || n === 7 || n === 12) { out.claim = R.payClaim(G, true); G.flags.fairClaim = true; G.opened = G.opened.concat(['yanaka']); }
    return out;
  }

  // ---- how each kind of player thinks ----
  const PLANS = {
    steady: { call(L, d, m) { const k = m() < (L.shade ? .8 : .93); return L.real === k ? 'real' : 'waffle'; },
      follow(L, d, G, B, m) { if (L.shade === 'wrongnum') return 'ask'; if (B.cred < B.credMax * .42) return 'concede'; if (!(G.saved[d.foe.id] || []).length && m() < .4) return 'save'; return 'press'; },
      card(h, dm, B, G) { let b = 0, v = -1e9; h.forEach((id, i) => { const c = D.CARDS[id]; let s = dm[i] - (c.cost || 0) * (B.cred < B.credMax * .35 ? 2 : .5) + (c.heal && B.cred < B.credMax * .5 ? 22 : 0) + (dm[i] >= B.face ? 60 : 0) + (c.buzz && B.combo ? 7 : 0); if (s > v) { v = s; b = i; } }); return b; } },
    quiet: { call(L, d, m) { const k = m() < (L.shade ? .86 : .96); return L.real === k ? 'real' : 'waffle'; },
      follow(L, d, G, B, m) { if (L.shade === 'wrongnum') return 'ask'; if (B.cred < B.credMax * .6) return 'concede'; return (G.saved[d.foe.id] || []).length ? 'press' : 'save'; },
      card(h, dm, B) { let b = 0, v = -1e9; h.forEach((id, i) => { const c = D.CARDS[id]; const s = (c.buzz ? -500 : 0) + dm[i] + (c.heal ? 6 : 0) + (c.heal && B.cred < B.credMax * .6 ? 22 : 0) + (dm[i] >= B.face ? 60 : 0); if (s > v) { v = s; b = i; } }); return b; } },
    buzz: { call(L, d, m) { const k = m() < (L.real ? .45 : .8); return L.real === k ? 'real' : 'waffle'; },
      follow() { return 'press'; },
      card(h, dm, B) { let b = 0, v = -1e9; h.forEach((id, i) => { const c = D.CARDS[id]; const s = (c.buzz ? 100 : 0) + dm[i]; if (s > v) { v = s; b = i; } }); return b; } },
    bold: { call(L, d, m) { const k = m() < (L.shade ? .82 : .94); return L.real === k ? 'real' : 'waffle'; },
      follow(L, d, G) { return L.shade === 'wrongnum' ? 'ask' : 'press'; },
      card(h, dm, B) { let b = 0, v = -1e9; h.forEach((id, i) => { const c = D.CARDS[id]; const s = dm[i] + (c.buzz && B.combo ? 9 : 0) + (c.heal && B.cred < B.credMax * .35 ? 25 : 0) + (dm[i] >= B.face ? 60 : 0); if (s > v) { v = s; b = i; } }); return b; } },
  };

  // Lead product: one that suits the stop and hasn't been on screen yet.
  function lead(G, d, shown, want) {
    const ids = G.unlocked.filter(id => D.PRODUCTS[id]), fit = ids.filter(id => d.mood === 'all' || D.PRODUCTS[id].type === d.mood), pool = (fit.length ? fit : ids).slice().sort((a, b) => (shown[a] || 0) - (shown[b] || 0));
    const id = want && ids.includes(want) ? want : pool[0]; G.team = [id].concat(ids.filter(x => x !== id && !G.team.includes(x)).slice(-1), G.team.filter(x => x !== id), ids.filter(x => x !== id)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 4); return id;
  }
  // Play the same stop many times with different dice and keep the fight that films best.
  function film(G0, id, planName, want, ctx) {
    const d = DIS(id), plan = PLANS[planName]; let best = null, bs = -1e9;
    for (let n = 0; n < (want.tries || 500); n++) {
      const seed = (ctx.r() * 2 ** 31) | 0, G = clone(G0), prod = lead(G, d, ctx.shown, want.prod), G1 = clone(G), b = battle(G, d, prod, plan, rng(seed), rng(seed ^ 0x5bd1e995));
      if (want.win != null && b.win !== want.win) continue;
      const lines = b.log.filter(e => e.k === 'line'), miss = lines.filter(e => !e.ok).length, rep = lines.filter(e => ctx.said.has(e.L.t)).length + (lines.length - new Set(lines.map(e => e.L.t)).size), bingo = b.log.some(e => e.bingo), ask = lines.some(e => e.L.shade === 'wrongnum' && e.ok), low = Math.min(...b.log.map(e => e.after.cred)), cards = new Set(b.log.filter(e => e.k === 'card').map(e => e.id)).size;
      let s = -Math.abs(lines.length - (want.lines || 6)) * 5 - rep * 14 + cards * 2 + (miss >= 1 && miss <= (want.miss || 2) ? 12 : 0) - Math.max(0, miss - (want.miss || 2)) * 8 + (ask ? 7 : 0) + (want.bingo ? (bingo ? 60 : -60) : bingo ? -9 : 0) - b.log.filter(e => e.k === 'card').reduce((n, e) => n + (ctx.cards[e.id] || 0) * 2.2, 0) + (b.win ? (low < .45 ? 7 : 0) : 0) + (b.log.filter(e => e.k === 'phase').length * 2);
      if (want.miss === 0) s -= miss * 40;
      if (s > bs) { bs = s; best = { b, G, G1, seed, plan: planName }; }
    }
    if (!best && want.win != null) return film(G0, id, planName, Object.assign({}, want, { win: null }), ctx);
    best.b.log.forEach(e => { if (e.L) ctx.said.add(e.L.t); if (e.k === 'card') ctx.cards[e.id] = (ctx.cards[e.id] || 0) + 1; }); ctx.shown[best.b.prod] = (ctx.shown[best.b.prod] || 0) + 1; ctx.fights.push({ id, prod: best.b.prod, seed: best.seed, plan: planName, G: best.G1, win: best.b.win, face: best.b.face, cred: best.b.cred, calls: best.b.log.filter(e => e.k === 'line').map(e => [e.L.t, e.call, e.act]), cards: best.b.log.filter(e => e.k === 'card').map(e => e.i) });
    settle(best.G, best.b); return best;
  }
  // Win a stop off camera, retrying as a player would.
  function skipTo(G, ids, planName, ctx) { ids.forEach(id => { if (G.won.includes(id)) return; const d = DIS(id); for (let i = 0; i < 300; i++) { const T = clone(G), prod = lead(T, d, {}), b = battle(T, d, prod, PLANS[planName], ctx.r, ctx.r); settle(T, b); Object.assign(G, T); if (b.win) { office(G); return; } } }); return G; }
  Object.assign(KW, { battle, settle, office, film, skipTo, PLANS, DIS, clone, leadProduct: lead });
}
