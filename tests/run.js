// Node tests for battles, growth, claims, saves and endings. No install step.
'use strict';
const assert = require('assert');
const SAVE = require('../js/save.js');
require('../js/data.js');
require('../js/lines.js');
const R = require('../js/rules.js');

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log('ok', name);
}

test('old save carries partner, wins and stamps', () => {
  const G = SAVE.migrate({ partner: true, won: ['shibuya', 'sugamo'], share: 5.9, cut: 2.4, stamps: 0, seenHint: true });
  assert.strictEqual(G.partner, true);
  assert.deepStrictEqual(G.won, ['shibuya', 'sugamo']);
  assert.strictEqual(G.share, 5.9);
  assert.strictEqual(G.seenHint, true);
  assert.ok(G.unlocked.includes('crane'));
  assert.strictEqual(G.trust, 50);
});

test('fresh save starts with the original six', () => {
  const G = SAVE.fresh();
  assert.deepStrictEqual(G.unlocked, SAVE.STARTERS);
  assert.strictEqual(G.team.length, 4);
});

test('waffle and real resolve on the district', () => {
  const waffle = { t: 'Slide two is still a mood.', real: false };
  const real = { t: 'Our app quotes in 30 seconds.', real: true, n: 14 };
  assert.strictEqual(R.resolveCall(waffle, 'waffle', 'shibuya').ok, true);
  assert.strictEqual(R.resolveCall(real, 'waffle', 'shibuya').ok, false);
  const split = { t: 'Clinic forms sit only with us.', realIn: ['shibuya'], shade: 'district' };
  assert.strictEqual(R.lineIsReal(split, 'shibuya'), true);
  assert.strictEqual(R.lineIsReal(split, 'roppongi'), false);
});

test('consider is empty and silence can be real', () => {
  const no = KDATA.LINES.aoki.shade.find(s => s.shade === 'consider');
  const hush = KDATA.LINES.goda.silence[0];
  assert.strictEqual(R.lineIsReal(no, 'shibuya'), false);
  assert.strictEqual(R.lineIsReal(hush, 'tokyo'), true);
});

test('follow-up save and ask change the fight', () => {
  const line = { t: 'Our lapse rate is forty percent.', real: true, shade: 'wrongnum', n: 20, figure: 'under 8%' };
  const res = R.resolveCall(line, 'real', 'shibuya');
  const ask = R.followUp(res, 'ask', line);
  assert.ok(ask.face >= 10);
  const save = R.followUp(res, 'save', line);
  assert.strictEqual(save.save, true);
});

test('growth branches on how the product was used', () => {
  const G = SAVE.fresh();
  G.forms.crane = { wins: 3, heal: 4, guard: 1, form: 1, branch: null };
  R.growAfterWin(G, ['crane']);
  assert.strictEqual(G.forms.crane.form, 2);
  assert.strictEqual(G.forms.crane.branch, 'payer');
  const G2 = SAVE.fresh();
  G2.forms.crane = { wins: 3, heal: 0, guard: 5, form: 1, branch: null };
  R.growAfterWin(G2, ['crane']);
  assert.strictEqual(G2.forms.crane.branch, 'fortress');
});

test('quake event hurts more without earthquake cover', () => {
  const bare = SAVE.fresh();
  bare.reserve = 40; bare.unlocked = ['hare'];
  const covered = SAVE.fresh();
  covered.reserve = 40; covered.unlocked = ['hare', 'namazu'];
  const a = R.bookEvent(bare, 'quake');
  const b = R.bookEvent(covered, 'quake');
  assert.ok(a.kept > b.kept);
  assert.ok(a.sentence.includes('Fire cover') || a.sentence.includes('earthquake') || a.sentence.length > 20);
});

test('paying a fair claim raises trust more than a battle win', () => {
  const G = SAVE.fresh();
  const before = G.trust;
  R.payClaim(G, true);
  assert.ok(G.trust - before >= 8);
});

test('endings: quiet needs no buzzword, book needs trust', () => {
  const quiet = SAVE.fresh();
  quiet.won = Array.from({ length: 12 }, (_, i) => 's' + i);
  quiet.usedBuzzThisRun = false; quiet.buzzUsed = 0;
  assert.strictEqual(R.endingFor(quiet), 'quiet');
  const book = SAVE.fresh();
  book.won = quiet.won; book.usedBuzzThisRun = true; book.buzzUsed = 2; book.trust = 70; book.fairPaid = 1;
  assert.strictEqual(R.endingFor(book), 'book');
  const share = SAVE.fresh();
  share.won = quiet.won; share.usedBuzzThisRun = true; share.buzzUsed = 3; share.trust = 40;
  assert.strictEqual(R.endingFor(share), 'share');
});

test('twenty-four products and twenty-four stops', () => {
  assert.strictEqual(Object.keys(KDATA.PRODUCTS).length, 24);
  assert.strictEqual(KDATA.DISTRICTS.length, 24);
});

test('the full book is 100 share and cannot pass 100', () => {
  const sum = KDATA.DISTRICTS.reduce((n, d) => n + d.share, 0);
  assert.strictEqual(Math.round(sum * 10) / 10, 100);
  const G = SAVE.fresh();
  G.partner = false;
  KDATA.DISTRICTS.forEach(d => { G.won.push(d.id); R.addShare(G, d); });
  assert.ok(G.share <= 100);
  assert.strictEqual(G.share, 100);
  const old = SAVE.migrate({ won: ['shibuya'], share: 116, partner: false });
  assert.strictEqual(old.share, 100);
});

test('rival lines stay under 45 characters and number at least 600', () => {
  let n = 0;
  for (const pack of Object.values(KDATA.LINES)) {
    const all = pack.waffle.concat(pack.real, pack.shade, pack.silence);
    all.forEach(row => {
      const t = typeof row === 'string' ? row : row.t;
      assert.ok(t.length < 45, t);
      n++;
    });
  }
  assert.ok(n >= 600, 'only ' + n);
});

test('careful bot clears chapter one', () => {
  const run = R.runCampaign('careful', { seed: 7 });
  assert.ok(run.stops.filter(s => s.chapter === 1).every(s => s.won && s.tries <= 2), JSON.stringify(run.stops.filter(s => s.chapter === 1)));
});

test('careless play struggles after chapter one', () => {
  const run = R.runCampaign('careless', { seed: 11 });
  const later = run.stops.filter(s => s.chapter > 1);
  const failed = !run.finished || later.some(s => s.tries > 1 || !s.won);
  assert.ok(failed, 'careless cleared later stops too easily');
});

console.log(passed + ' tests passed');
