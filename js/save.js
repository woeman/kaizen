// Kaizen save. Old kaizen-v1 runs keep their partner, wins, share and stamps.
'use strict';
(function (root) {
  const KEY = 'kaizen-v1';
  const OLD = 'circle-back-v1';

  const STARTERS = ['crane', 'turtle', 'koi', 'heron', 'tanuki', 'fox'];

  function fresh() {
    return {
      v: 2,
      partner: null,
      won: [],
      share: 0,
      cut: 0,
      stamps: 0,
      seenHint: false,
      watch: false,
      trust: 50,
      cash: 120,
      reserve: 24,
      price: {},
      reinsure: 'quota',
      staff: [],
      team: STARTERS.slice(0, 4),
      unlocked: STARTERS.slice(),
      forms: {},
      saved: {},
      memory: {},
      buzzUsed: 0,
      buzzSeen: [],
      awards: [],
      flags: {},
      closed: [],
      opened: [],
      officeLog: [],
      claimsPaid: 0,
      claimsRefused: 0,
      fairPaid: 0,
      losses: 0,
      chapterSeen: 0,
      memo: null,
      ending: null,
      ng: 0,
      lastStyle: null,
      usedBuzzThisRun: false,
      oddUsed: false,
      conceded: 0,
      pressed: 0,
      asked: 0,
      savedPoints: 0,
      spentPoints: 0,
    };
  }

  function migrate(raw) {
    const G = fresh();
    if (!raw || typeof raw !== 'object') return G;
    if (Array.isArray(raw.won)) G.won = raw.won.slice();
    if (raw.partner === true || raw.partner === false) G.partner = raw.partner;
    ['share', 'cut', 'stamps'].forEach(k => { if (typeof raw[k] === 'number') G[k] = raw[k]; });
    if (G.share > 100) G.share = 100;
    if (raw.seenHint) G.seenHint = true;
    const keep = ['trust', 'cash', 'reserve', 'reinsure', 'chapterSeen', 'memo', 'ending', 'ng', 'lastStyle',
      'buzzUsed', 'claimsPaid', 'claimsRefused', 'fairPaid', 'losses', 'conceded', 'pressed', 'asked',
      'savedPoints', 'spentPoints', 'usedBuzzThisRun', 'oddUsed'];
    keep.forEach(k => { if (raw[k] !== undefined) G[k] = raw[k]; });
    ['price', 'forms', 'saved', 'memory', 'flags'].forEach(k => { if (raw[k] && typeof raw[k] === 'object') G[k] = raw[k]; });
    ['staff', 'team', 'unlocked', 'buzzSeen', 'awards', 'closed', 'opened', 'officeLog'].forEach(k => {
      if (Array.isArray(raw[k])) G[k] = raw[k].slice();
    });
    if (!G.unlocked.length) G.unlocked = STARTERS.slice();
    STARTERS.forEach(id => { if (!G.unlocked.includes(id)) G.unlocked.push(id); });
    G.team = (G.team || []).filter(id => G.unlocked.includes(id)).slice(0, 4);
    while (G.team.length < 4 && G.unlocked[G.team.length]) {
      const id = G.unlocked.find(x => !G.team.includes(x));
      if (!id) break;
      G.team.push(id);
    }
    G.v = 2;
    G.watch = false;
    return G;
  }

  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || localStorage.getItem(OLD) || 'null');
      if (s && Array.isArray(s.won)) return migrate(s);
    } catch (e) {}
    return null;
  }

  function save(G) {
    if (!G || G.watch) return;
    try { localStorage.setItem(KEY, JSON.stringify(G)); } catch (e) {}
  }

  const api = { KEY, STARTERS, fresh, migrate, load, save };
  root.KSave = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
