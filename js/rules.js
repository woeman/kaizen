// Kaizen rules: battles, growth, claims, endings. No DOM. Shared by the game, tests and bots.
'use strict';
(function (root) {
  const DATA = root.KDATA;
  const SAVE = root.KSave;

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function pick(a, rng) { return a[(rng() * a.length) | 0]; }
  function mulberry(seed) {
    let t = seed >>> 0;
    return function () {
      t += 0x6D2B79F5;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  function product(id) { return DATA.PRODUCTS[id]; }
  function district(id) { return DATA.DISTRICTS.find(d => d.id === id); }

  function formOf(G, id) {
    const f = G.forms[id] || { wins: 0, heal: 0, guard: 0, form: 0, branch: null };
    return f;
  }

  function liveProduct(G, id) {
    const p = product(id);
    const f = formOf(G, id);
    const form = f.form || 0;
    const branch = f.branch;
    let name = p.name, move = p.moves[0], only = p.only, note = p.note || '';
    if (form >= 1) { name = p.grown; move = p.moves[1]; }
    if (form >= 2 && branch && p.final[branch]) {
      name = p.final[branch].name;
      move = p.final[branch].move;
      only = p.final[branch].only;
      note = p.final[branch].note;
    }
    return Object.assign({}, p, { name, move, only, note, form, branch, id });
  }

  function noteUse(G, id, kind) {
    const f = Object.assign({ wins: 0, heal: 0, guard: 0, form: 0, branch: null }, G.forms[id] || {});
    if (kind === 'heal') f.heal++;
    if (kind === 'guard') f.guard++;
    G.forms[id] = f;
  }

  function growAfterWin(G, team) {
    const notes = [];
    team.forEach(id => {
      const f = Object.assign({ wins: 0, heal: 0, guard: 0, form: 0, branch: null }, G.forms[id] || {});
      f.wins++;
      if (f.form === 0 && f.wins >= 2) { f.form = 1; notes.push(liveProduct(Object.assign({}, G, { forms: Object.assign({}, G.forms, { [id]: f }) }), id).name); }
      if (f.form === 1 && f.wins >= 4) {
        f.form = 2;
        f.branch = f.heal >= f.guard ? 'payer' : 'fortress';
      }
      G.forms[id] = f;
    });
    return notes;
  }

  function spoken(row, realHint) {
    if (!row) return { t: 'The page is blank.', real: false };
    if (typeof row === 'string') return { t: row, real: !!realHint };
    return row;
  }

  function lineIsReal(line, districtId) {
    line = spoken(line, false);
    if (line.realIn) return line.realIn.includes(districtId);
    if (line.waffleIn) return !line.waffleIn.includes(districtId);
    return !!line.real;
  }

  const CARD_SCALE = 0.72;

  function teamFits(G, d, team) {
    if (d.mood === 'all') return true;
    const ids = team || G.team || [];
    if (ids.some(id => product(id) && product(id).type === d.mood)) return true;
    const ownsMatch = (G.unlocked || []).some(id => product(id) && product(id).type === d.mood);
    return d.chapter === 1 && !ownsMatch;
  }

  function faceStart(G, d) {
    const mem = (G.memory && G.memory[d.foe.id]) || {};
    const scale = d.chapter === 1 ? 1.02 : d.chapter === 2 ? 1.55 : d.chapter === 3 ? 1.5 : 1.22;
    return Math.round(d.foe.face * scale * (d.boss ? 0.94 : 1)) + (G.ng ? 16 : 0) + (mem.wins ? 8 : 0);
  }

  function credStart(G, d) {
    const base = d.chapter >= 4 ? 88 : d.chapter === 3 ? 90 : d.chapter === 2 ? 94 : 100;
    const stamps = G.partner ? 0 : Math.min(G.stamps || 0, 3);
    return base + stamps * 6;
  }

  function correctFace(real, d) {
    if (d && d.chapter >= 2) return real ? 2 : 3;
    return real ? 6 : 9;
  }

  function followFace(d, face) {
    if (!face) return 0;
    return d && d.chapter >= 2 ? Math.max(1, Math.round(face * 0.35)) : face;
  }

  function blockChip(line, d) {
    const n = line.n || 0;
    if (!(line.fx === 'hit' || lineIsReal(line, d.id))) return 0;
    return Math.round(n * (d.chapter >= 2 ? 0.80 : 0.22));
  }

  function missCost(line, call, d) {
    const real = lineIsReal(line, d.id);
    if (call === 'real' && !real) return d.chapter >= 2 ? 10 : 8;
    if (call === 'waffle' && real) {
      let n = line.n || 12;
      if (line.shade === 'wrongnum') n = Math.round(n * 0.55);
      return Math.round(n * (d.chapter === 1 ? 1.15 : 1.35));
    }
    if (call == null) return real ? Math.round((line.n || 12) * 0.8) : 3;
    return 0;
  }

  function shadeOf(line) { return line.shade || null; }

  function resolveCall(line, call, districtId) {
    const real = lineIsReal(line, districtId);
    if (call !== 'waffle' && call !== 'real') return { ok: false, real, timeout: true, shade: shadeOf(line) };
    const saidReal = call === 'real';
    return { ok: saidReal === real, real, timeout: false, shade: shadeOf(line), call };
  }

  function followUp(result, action, line) {
    const out = { face: 0, cred: 0, trust: 0, save: false, reveal: null, note: '' };
    if (!result.ok) return out;
    if (action === 'press') { out.face = result.real ? 8 : 6; out.note = 'Pressed'; }
    else if (action === 'concede') { out.cred = 5; out.trust = 0; out.note = 'Conceded'; }
    else if (action === 'ask') {
      out.reveal = line.figure || line.n || null;
      if (line.shade === 'wrongnum') { out.face = 10; out.note = 'The number was wrong'; }
      else { out.face = 3; out.note = 'Figure noted'; }
    } else if (action === 'save') { out.save = true; out.note = 'Point saved'; }
    return out;
  }

  function remember(G, rivalId, how) {
    const m = G.memory[rivalId] || { press: 0, concede: 0, ask: 0, save: 0, wins: 0, losses: 0 };
    if (how) m[how] = (m[how] || 0) + 1;
    G.memory[rivalId] = m;
    return m;
  }

  function phaseFor(d, face, faceMax) {
    if (!d.phases || !d.phases.length) return { flurry: d.flurry, rule: null, pace: d.pace };
    const ratio = face / faceMax;
    let chosen = d.phases[0];
    d.phases.forEach(p => { if (ratio <= p.above) chosen = p; });
    return chosen;
  }

  function bookShare(G) {
    const won = G.won || [];
    const gross = DATA.DISTRICTS.filter(d => won.includes(d.id)).reduce((n, d) => n + d.share, 0);
    const cut = G.partner ? gross * DATA.PARTNER.cut : 0;
    return { share: clamp(Math.round((gross - cut) * 10) / 10, 0, 100), cut: Math.round(cut * 10) / 10 };
  }

  function addShare(G, district) {
    const gain = district.share;
    const cut = G.partner ? gain * DATA.PARTNER.cut : 0;
    G.cut = Math.round(((G.cut || 0) + cut) * 10) / 10;
    G.share = clamp(Math.round(((G.share || 0) + gain - cut) * 10) / 10, 0, 100);
    return { gain, cut };
  }

  function priceFactor(G, id) {
    const p = G.price[id] || 'fair';
    if (p === 'low') return { sales: 1.15, claims: 1.2, trust: -1 };
    if (p === 'high') return { sales: 0.85, claims: 0.9, trust: -1 };
    return { sales: 1, claims: 1, trust: 1 };
  }

  function reserveNeed(event) {
    return { typhoon: 28, quake: 26, flu: 18, rates: 16, clause: 14 }[event] || 12;
  }

  function bookEvent(G, event) {
    const sold = G.unlocked || [];
    const has = id => sold.includes(id) || (G.team || []).includes(id);
    const reserved = G.reserve || 0;
    const need = reserveNeed(event);
    const reins = G.reinsure || 'none';
    const passed = reins === 'quota' ? 0.4 : reins === 'excess' ? 0.55 : reins === 'none' ? 0 : 0.25;
    let gross = need;
    let why = '';
    if (event === 'typhoon') {
      const covered = has('tatsu') || has('hare') || has('kappa');
      gross = covered ? need * 0.7 : need * 1.25;
      why = covered
        ? 'Typhoon claims hit the wind and flood book, and the covers you sold answered them.'
        : 'Typhoon claims arrived on homes you never really covered, so the book paid in reputation.';
    } else if (event === 'quake') {
      const covered = has('namazu');
      const muddled = has('hare') && !has('namazu');
      gross = covered ? need * 0.65 : muddled ? need * 1.4 : need;
      why = covered
        ? 'The small quake sat on the earthquake policy, which is a separate contract from fire.'
        : muddled
          ? 'Buyers thought the home policy covered the quake. Fire cover in Japan does not, so the claims came back angry.'
          : 'A small quake shook uninsured homes, and Tokyo noticed who had no earthquake cover.';
    } else if (event === 'flu') {
      const covered = has('heron') || has('swallow') || has('warbler') || has('crane');
      gross = covered ? need * 0.75 : need * 1.2;
      why = covered
        ? 'A bad flu winter raised hospital cash and income claims, which those policies are built to pay.'
        : 'Flu filled clinics while your health book was thin, so unpaid worry became lost trust.';
    } else if (event === 'rates') {
      const covered = has('koi') || has('fox') || has('tai') || has('ayu');
      const guaranteed = (G.price.koi === 'low') || (G.price.fox === 'low');
      gross = guaranteed ? need * 1.35 : covered ? need * 0.8 : need;
      why = guaranteed
        ? 'Rates jumped, and the cheap guarantees you sold now cost more to honour than the premium you took.'
        : 'Rates jumped. Savings buyers compared yields, and a fair price held better than a boast.';
    } else {
      const loose = Object.values(G.price || {}).includes('low');
      gross = loose ? need * 1.4 : need;
      why = loose
        ? 'A loose clause you sold as a kindness came back as a claim the wording could not refuse.'
        : 'A wrong clause was caught early. The claim was real, and the wording still had to answer it.';
    }
    const kept = Math.round(gross * (1 - passed));
    const short = Math.max(0, kept - reserved);
    G.reserve = Math.max(0, reserved - kept);
    G.cash = Math.max(0, (G.cash || 0) - short);
    const trustDelta = short > 8 ? -6 : short > 0 ? -3 : 2;
    G.trust = clamp((G.trust || 50) + trustDelta, 0, 100);
    const sentence = why + (short > 0
      ? ' Reserves were short by ' + short + '.'
      : ' The reserve covered what reinsurance left.');
    G.officeLog = (G.officeLog || []).concat([{ event, sentence, short }]);
    return { event, gross: Math.round(gross), kept, short, trustDelta, sentence };
  }

  function applyOffice(G, choice) {
    if (choice.product && choice.price) G.price[choice.product] = choice.price;
    if (choice.reinsure) G.reinsure = choice.reinsure;
    if (choice.reserve) {
      const add = choice.reserve === 'heavy' ? 16 : choice.reserve === 'ok' ? 10 : 4;
      const cost = add;
      if ((G.cash || 0) >= cost) { G.cash -= cost; G.reserve = (G.reserve || 0) + add; }
    }
    if (choice.hire && !(G.staff || []).includes(choice.hire)) {
      G.staff = (G.staff || []).concat([choice.hire]).slice(-3);
      G.cash = Math.max(0, (G.cash || 0) - 8);
    }
    const pf = choice.product ? priceFactor(G, choice.product) : { trust: 0 };
    G.trust = clamp((G.trust || 50) + (pf.trust || 0), 0, 100);
    return G;
  }

  function payClaim(G, fair) {
    if (fair) {
      G.claimsPaid++;
      G.fairPaid++;
      G.cash = Math.max(0, (G.cash || 0) - 6);
      G.trust = clamp((G.trust || 50) + 8, 0, 100);
      return { trust: 8, line: 'You paid a fair claim you could have refused.' };
    }
    G.claimsRefused++;
    G.trust = clamp((G.trust || 50) - 10, 0, 100);
    G.cash = (G.cash || 0) + 4;
    return { trust: -10, line: 'You refused a fair claim. The cash stayed. Tokyo noticed.' };
  }

  function endingFor(G) {
    if (!G.usedBuzzThisRun && (G.buzzUsed || 0) === 0 && (G.won || []).length >= 12) return 'quiet';
    if ((G.trust || 0) >= 62 && (G.fairPaid || 0) >= 1) return 'book';
    return 'share';
  }

  function awardCheck(G) {
    const a = new Set(G.awards || []);
    if (!G.usedBuzzThisRun && (G.won || []).length >= 4) a.add('plain');
    if ((G.fairPaid || 0) >= 2) a.add('fair');
    if ((G.conceded || 0) >= 3) a.add('concede');
    if ((G.spentPoints || 0) >= 2) a.add('ledger');
    if (G.oddUsed) a.add('odd');
    if (G.partner === false && (G.won || []).length >= 8) a.add('alone');
    if ((G.asked || 0) >= 4) a.add('figure');
    G.awards = [...a];
    return G.awards;
  }

  function nextStops(G) {
    return DATA.DISTRICTS.filter(d => {
      if ((G.won || []).includes(d.id)) return false;
      if ((G.closed || []).includes(d.id)) return false;
      if (d.side && !(G.opened || []).includes(d.id) && !d.openAtStart) {
        if (d.id === 'tsukiji' && ((G.won || []).includes('kanda') || (G.won || []).includes('ryogoku'))) return true;
        return false;
      }
      if (d.needFlag && !(G.flags || {})[d.needFlag]) return false;
      if (d.chapter > currentChapter(G)) return false;
      return true;
    });
  }

  function currentChapter(G) {
    const won = G.won || [];
    const ch = n => DATA.DISTRICTS.filter(d => d.chapter === n && !d.side);
    const done = n => ch(n).every(d => won.includes(d.id) || (G.closed || []).includes(d.id));
    if (!done(1)) return 1;
    if (!done(2)) return 2;
    if (!done(3)) return 3;
    return 4;
  }

  function campaignDone(G) {
    return currentChapter(G) === 4 && DATA.DISTRICTS.filter(d => d.chapter === 4 && !d.side)
      .every(d => (G.won || []).includes(d.id) || (G.closed || []).includes(d.id));
  }

  function dailySeed(dateStr) {
    const s = dateStr || new Date().toISOString().slice(0, 10);
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  function dailyShare(score, dateStr) {
    return 'Kaizen daily ' + (dateStr || new Date().toISOString().slice(0, 10)) + ' · ' + score;
  }

  // Headless fight used by bots and tests.
  function fight(G, districtId, team, bot, rng) {
    rng = rng || Math.random;
    const d = district(districtId);
    const rival = d.foe;
    const mem = (G.memory && G.memory[rival.id]) || {};
    let face = faceStart(G, d);
    const faceMax = face;
    let cred = credStart(G, d);
    const credMax = cred;
    let savedReady = ((G.saved && G.saved[rival.id]) || []).length > 0;
    const lead = team[0];
    const P = liveProduct(G, lead);
    const fit = teamFits(G, d, team);
    let rounds = 0;
    const log = [];
    while (face > 0 && cred > 0 && rounds < 16) {
      rounds++;
      const phase = phaseFor(d, face, faceMax);
      const flurry = phase.flurry || d.flurry;
      for (let i = 0; i < flurry; i++) {
        const line = drawLine(d, phase, rng, G);
        const call = bot.call(line, d, G);
        const res = resolveCall(line, call, d.id);
        log.push({ line: line.t, call, ok: res.ok });
        if (res.ok) {
          const act = bot.follow(line, d, G, { savedReady });
          const fu = followUp(res, act, line);
          face -= correctFace(res.real, d) + followFace(d, Math.round(fu.face * 0.7));
          cred = Math.min(credMax, cred + fu.cred);
          if (res.real) cred -= blockChip(line, d);
          if (fu.save) {
            G.saved = G.saved || {};
            G.saved[rival.id] = (G.saved[rival.id] || []).concat([{ t: line.t }]);
            savedReady = true;
          }
          if (act === 'press') G.pressed = (G.pressed || 0) + 1;
          if (act === 'concede') G.conceded = (G.conceded || 0) + 1;
          if (act === 'ask') G.asked = (G.asked || 0) + 1;
          if (act === 'save') G.savedPoints = (G.savedPoints || 0) + 1;
          remember(G, rival.id, act === 'press' ? 'press' : act === 'concede' ? 'concede' : act === 'ask' ? 'ask' : 'save');
          if (P.only === 'guard' && res.real) cred = Math.min(credMax, cred + 3);
        } else {
          cred -= missCost(line, call, d);
          if (phase.rule === 'silence' && line.shade === 'silence' && !res.ok) cred -= 4;
        }
        if (face <= 0 || cred <= 0) break;
      }
      if (face <= 0 || cred <= 0) break;
      const card = bot.card(d, G, { face, cred, credMax, team });
      let dmg = Math.round((card.dmg || 12) * CARD_SCALE);
      if (card.buzz) { G.usedBuzzThisRun = true; G.buzzUsed = (G.buzzUsed || 0) + 1; cred -= card.cost || 5; }
      if (card.heal) cred = Math.min(credMax, cred + card.heal);
      if (card.spend && savedReady) { dmg += 6; savedReady = false; G.spentPoints = (G.spentPoints || 0) + 1; G.saved[rival.id] = []; }
      dmg = Math.round(dmg * (fit ? 1.05 : 0.42));
      if (!fit) cred -= 6;
      if (P.form >= 2 && P.branch === 'payer' && card.heal) dmg += 4;
      if (P.form >= 2 && P.branch === 'fortress') cred = Math.min(credMax, cred + 2);
      face -= dmg;
      if (card.heal) noteUse(G, lead, 'heal');
      else noteUse(G, lead, 'guard');
    }
    const win = face <= 0 && cred > 0;
    remember(G, rival.id, null);
    G.memory[rival.id].wins += win ? 1 : 0;
    G.memory[rival.id].losses += win ? 0 : 1;
    return { win, face, cred, rounds, log, rival: rival.id };
  }

  function drawLine(d, phase, rng, G) {
    const pack = DATA.LINES[d.foe.id];
    const roll = rng();
    if (phase && phase.rule === 'silence' && pack.silence && pack.silence.length && roll < 0.45) {
      return Object.assign({ real: true, shade: 'silence', fx: 'hit', n: 12 }, spoken(pick(pack.silence, rng), true));
    }
    if (pack.shade && pack.shade.length && roll < 0.28) return spoken(pick(pack.shade, rng), false);
    const realRate = d.boss ? 0.46 : 0.4;
    if (rng() < realRate) return Object.assign({ real: true }, spoken(pick(pack.real, rng), true));
    return Object.assign({ real: false }, spoken(pick(pack.waffle, rng), false));
  }

  const BOTS = {
    careful: {
      call(line, d) { return lineIsReal(line, d.id) ? 'real' : 'waffle'; },
      follow(line, d, G, ctx) {
        if (line.shade === 'wrongnum') return 'ask';
        if (ctx.savedReady) return 'press';
        if ((G.trust || 50) < 42) return 'concede';
        return 'save';
      },
      card(d, G, s) {
        if (s.cred < s.credMax * 0.38) return { dmg: 6, heal: 10 };
        if (((G.saved && G.saved[d.foe.id]) || []).length) return { dmg: 16, spend: true };
        const P = liveProduct(G, (G.team || s.team)[0]);
        const fit = P.type === d.mood || d.mood === 'all';
        return { dmg: fit ? 22 : 16, heal: P.form >= 2 && P.branch === 'payer' ? 4 : 0 };
      },
    },
    careless: {
      call(line, d, G, rng) { return Math.random() < 0.5 ? 'real' : 'waffle'; },
      follow() { return 'press'; },
      card() { return { dmg: 10, buzz: Math.random() < 0.5, cost: 5 }; },
    },
    waffle: {
      call() { return 'waffle'; },
      follow() { return 'press'; },
      card() { return { dmg: 14 }; },
    },
    real: {
      call() { return 'real'; },
      follow() { return 'concede'; },
      card() { return { dmg: 12, heal: 6 }; },
    },
    one: {
      call(line, d) { return lineIsReal(line, d.id) ? 'real' : 'waffle'; },
      follow() { return 'press'; },
      card() { return { dmg: 15 }; },
    },
  };

  function runCampaign(botName, opts) {
    opts = opts || {};
    const G = SAVE.fresh();
    G.partner = !!opts.partner;
    if (opts.team) G.team = opts.team.slice();
    if (opts.unlocked) G.unlocked = opts.unlocked.slice();
    const bot = BOTS[botName] || BOTS.careful;
    const rng = mulberry(opts.seed || 1);
    const stops = [];
    let guard = 0;
    while (!campaignDone(G) && guard++ < 40) {
      const open = nextStops(G);
      if (!open.length) break;
      const d = open[0];
      const fitId = (G.unlocked || []).find(id => product(id) && (d.mood === 'all' || product(id).type === d.mood));
      if (fitId) G.team = [fitId].concat((G.unlocked || []).filter(id => id !== fitId)).slice(0, 4);
      let tries = 0, won = false, first = false;
      while (!won && tries < 8) {
        tries++;
        const r = fight(G, d.id, G.team, bot, rng);
        if (r.win) { won = true; first = tries === 1; }
        else G.losses++;
      }
      stops.push({ id: d.id, chapter: d.chapter, tries, first, won });
      if (!won) break;
      G.won.push(d.id);
      addShare(G, d);
      growAfterWin(G, G.team);
      unlockFor(G, d);
      if (G.won.length % 3 === 0) {
        applyOffice(G, { product: G.team[0], price: botName === 'careless' ? 'low' : 'fair', reinsure: botName === 'careless' ? 'none' : 'quota', reserve: botName === 'careless' ? 'thin' : 'ok', hire: 'clerk' });
        const ev = DATA.EVENTS[(G.won.length / 3 - 1) % DATA.EVENTS.length];
        bookEvent(G, ev);
      }
      if (botName === 'careful' && G.won.length === 5) payClaim(G, true);
      if (botName === 'careless' && G.won.length === 5) payClaim(G, false);
    }
    const ch1 = stops.filter(s => s.chapter === 1);
    const later = stops.filter(s => s.chapter > 1);
    return {
      G, stops,
      finished: campaignDone(G),
      ch1Tries: ch1.reduce((n, s) => n + s.tries, 0),
      ch1Cleared: ch1.length && ch1.every(s => s.won) && ch1.every(s => s.tries <= 2),
      laterFirst: later.length ? later.filter(s => s.first).length / later.length : 0,
      ending: campaignDone(G) ? endingFor(G) : null,
    };
  }

  function unlockFor(G, d) {
    (d.unlocks || []).forEach(id => { if (!G.unlocked.includes(id)) G.unlocked.push(id); });
  }

  const api = {
    clamp, mulberry, liveProduct, formOf, growAfterWin, noteUse, spoken, lineIsReal, resolveCall, followUp,
    faceStart, credStart, correctFace, followFace, blockChip, missCost, CARD_SCALE, teamFits, bookShare, addShare,
    remember, phaseFor, bookEvent, applyOffice, payClaim, endingFor, awardCheck, nextStops,
    currentChapter, campaignDone, dailySeed, dailyShare, fight, drawLine, BOTS, runCampaign, priceFactor,
  };
  root.KRules = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
