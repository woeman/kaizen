// Kaizen watch mode. Does nothing unless the address has ?watch=1.
//   ?watch=1            plays by itself, a different style each time
//   &style=marathon|plain|buzz|bosses|stroll     &chapter=1..n
//   &tv=1               inside the TV channel: silent, no controls, keys do nothing
//   &rate=8 &seed=5 &at=60      for testing: speed, same dice, start point in seconds
// The show plays on its own canvas with the game's own rules, words and numbers. It never reads or writes the player's save.
'use strict';
{
  const Q = new URLSearchParams(location.search);
  if (Q.get('watch') === '1') {
    // A pretend storage box, so nothing in the page can reach the real one.
    const box = new Map(), fake = { getItem: k => box.has(String(k)) ? box.get(String(k)) : null, setItem: (k, v) => { box.set(String(k), String(v)); }, removeItem: k => { box.delete(String(k)); }, clear: () => box.clear(), key: i => [...box.keys()][i] ?? null, get length() { return box.size; } };
    for (const k of ['localStorage', 'sessionStorage']) try { Object.defineProperty(window, k, { value: fake, configurable: true }); } catch (e) {}
    const W = window.KaizenWatch = { on: true, state: 'loading', style: null, chapter: null, time: 0, seconds: 0, title: '', rate: Math.max(.05, +Q.get('rate') || 1), tv: Q.get('tv') === '1', errors: [] };
    const HOME = 'https://woeman.github.io', here = location.origin, OK = [HOME, here];
    const post = (event, more) => { if (window.parent === window) return; const m = Object.assign({ app: 'watch', event }, more); let to = HOME; try { const a = location.ancestorOrigins && location.ancestorOrigins[0] || document.referrer && new URL(document.referrer).origin; if (a && OK.includes(a)) to = a; } catch (e) {} try { window.parent.postMessage(m, to); } catch (e) {} };
    const fail = e => { if (W.state === 'failed') return; W.state = 'failed'; const reason = String(e && e.message || e || 'unknown').slice(0, 200); W.errors.push(reason); post('failed', { reason }); if (!W.tv) setTimeout(leave, 1500); };
    let left = false; function leave() { if (left) return; left = true; const u = new URL(location.href); ['watch', 'style', 'tv', 'chapter', 'rate', 'seed', 'at'].forEach(k => u.searchParams.delete(k)); u.hash = ''; location.replace(u.href); }
    addEventListener('message', e => { if (!OK.includes(e.origin) || !e.data || e.data.app !== 'watch') return; if (e.data.do === 'pause') W.paused = true; if (e.data.do === 'play') W.paused = false; });
    const stop = e => { if (e.type === 'keydown' && ['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return; e.stopImmediatePropagation(); e.preventDefault(); if (!W.tv) leave(); };
    addEventListener('keydown', stop, true); addEventListener('pointerdown', stop, true);

    // ---------- the running orders ----------
    const ONE = ['shibuya', 'ebisu', 'meguro', 'shinagawa', 'tamachi'], TWO = ['sugamo', 'komagome', 'ueno', 'yanaka', 'asakusa', 'nippori'], THREE = ['ikebukuro', 'akihabara', 'kanda', 'ryogoku', 'tsukiji', 'toyosu'], FOUR = ['shinjuku', 'roppongi', 'akasaka', 'toranomon', 'nihonbashi'];
    const STYLES = {
      marathon: { name: 'The long campaign', setup(s) { s.film = 'stage'; }, chapters: [
        { title: 'The first pitch', run(s, solo) { if (!solo) { s.title(5.4); s.cut('wave', 1.5); } s.map('一', 'The first pitch', ['shibuya', 'meguro', 'shinagawa', 'tamachi']);
          s.cut('brush').fight('shibuya', { full: 3 }); s.cut('sun').fight('meguro', { full: 2, cards: 2, want: { win: true, lines: 6, miss: 1 } }); s.skip(['ebisu']); s.cut('doors').desk('claim', ['A claim on the desk.', 'The clause is thin. The loss is real.', 'You could refuse it.'], 'PAID', 'You paid a fair claim you could have refused.'); s.cut('gold', 1.2).fight('shinagawa', { full: 2, cards: 2, want: { win: true, lines: 6, miss: 0 } }); s.cut('ink').fight('tamachi', { full: 3, cards: 2, want: { win: true, lines: 8 } }); } },
        { title: 'The old town', before: [ONE], run(s) { s.map('二', 'The old town', ['sugamo', 'ueno', 'asakusa', 'nippori']);
          s.cut('gold', 1.2).fight('sugamo', { full: 2, cards: 2, want: { win: true, lines: 6, miss: 1 } }); s.skip(['komagome']); s.cut('wave', 1.4).fight('ueno', { full: 2, cards: 2, want: { win: true, lines: 6, miss: 1 } }); s.skip(['yanaka']); s.cut('doors').desk('memo', ['New values. Be bolder.', 'Also be quieter.', 'We are now PlainsForward.', 'The hanko stays. The name does not.'], 'NOTED'); s.cut('sun').fight('asakusa', { plan: 'bold', full: 2, cards: 3, want: { win: true, bingo: true, lines: 9 } }); s.cut('brush').fight('nippori', { full: 3, cards: 2, bursts: 5 }); } },
        { title: 'Neon and tremors', before: [ONE, TWO], run(s) { s.map('三', 'Neon and tremors', ['akihabara', 'kanda', 'ryogoku', 'toyosu']); s.skip(['ikebukuro']);
          s.cut('ink').fight('akihabara', { full: 2, cards: 2, bursts: 3, want: { win: true, lines: 9, miss: 1 } }); s.cut('gold', 1.2).fight('kanda', { full: 2, cards: 2, bursts: 3, want: { win: true, lines: 9, miss: 0 } }); s.cut('brush').fight('ryogoku', { full: 2, cards: 2, bursts: 3, want: { win: true, lines: 9, miss: 1 } }); s.skip(['tsukiji']); s.cut('wave', 1.5).vista('kite', 6.2, { plate: 0, text: 'Typhoon claims came in. The reserve held.', at: 1, up: 1 }); s.cut('flash', .5).fight('toyosu', { full: 3, cards: 2, bursts: 5 }); } },
        { title: 'Head office', before: [ONE, TWO, THREE], run(s) { s.map('四', 'Head office', ['shinjuku', 'roppongi', 'akasaka', 'nihonbashi', 'tokyo']);
          s.cut('doors').tale({ id: 'tanaka', name: 'Tanaka-san' }, 'komagome', ['The thirty percent feeds old claims.', 'Nebraska closed that book in a memo.', 'I kept the visits.'], { me: 'deer' }); s.cut('ink').fight('shinjuku', { full: 2, cards: 2, bursts: 3, want: { win: true, lines: 9, miss: 1 } }); s.cut('sun').fight('roppongi', { full: 2, cards: 2, bursts: 3, want: { win: true, lines: 9, miss: 0 } }); s.cut('gold', 1.2).fight('akasaka', { full: 2, cards: 2, bursts: 3, want: { win: true, lines: 9, miss: 1 } }); s.skip(['toranomon']); s.cut('brush').fight('nihonbashi', { full: 2, cards: 2, bursts: 3, want: { win: true, lines: 9, miss: 1 } }); s.cut('ink', 1.2).fight('tokyo', { full: 3, cards: 3, bursts: 4, vista: 3, want: { win: true, lines: 14, prod: 'crane' } }); s.cut('wave', 1.6).finale(s.end(), { fire: 1 }); } },
      ] },
      plain: { name: 'Plain English', setup(s) { s.film = 'scroll'; s.look = 'sumi'; }, chapters: [
        { title: 'Plain English', run(s) { s.skip([...ONE, 'sugamo'], 'quiet'); s.mark('Plain English'); s.vista('komagome', 6, { plate: 0, dir: -1, text: 'No buzzwords today.', big: 74, at: 1 }); s.cut('ink', 1.2).fight('komagome', { plan: 'quiet', full: 3, cards: 2, burst: 0, bursts: 0, want: { win: true, miss: 1, lines: 9 }, hold: .4 }); s.skip([...TWO, ...THREE, ...FOUR.slice(0, 4)], 'quiet'); s.cut('ink', 1.2).fight('nihonbashi', { plan: 'quiet', full: 3, cards: 2, bursts: 0, want: { win: true, lines: 13 } }); s.cut('ink', 1.2).fight('tokyo', { plan: 'quiet', full: 4, cards: 2, bursts: 0, want: { win: true, lines: 15 } }); s.cut('sun', 1.4).finale(s.end(), { place: 'nihonbashi', dur: 7 }); } },
      ] },
      buzz: { name: 'Best-in-class', setup(s) { s.film = 'comic'; s.keepBees = true; s.swarm = 0; }, chapters: [
        { title: 'Synergy, unbound', run(s) { s.skip(ONE); s.mark('Synergy, unbound'); s.vista('harajuku', 4.6, { plate: 0, text: 'Today we lead with synergy.', big: 76, at: .5, z: .1 }); s.G.opened.push('harajuku'); s.cut('flash', .5).fight('harajuku', { plan: 'buzz', full: 2, cards: 3, bursts: 0, vista: .9, want: { win: true, bingo: true, lines: 6, miss: 3 } }); s.skip([...TWO]); s.cut('sun', .7).fight('ikebukuro', { plan: 'buzz', full: 3, cards: 3, bursts: 2, vista: .9, want: { win: false, lines: 8, miss: 5 } }); s.cut('brush', .8).fight('ikebukuro', { plan: 'bold', full: 2, cards: 3, bursts: 3, vista: 0, want: { win: true, bingo: true, lines: 13 } }); s.skip([...THREE, ...FOUR]); s.cut('flash', .5).fight('tokyo', { plan: 'buzz', full: 3, cards: 3, bursts: 2, vista: 1.4, want: { win: false, bingo: true, lines: 9, miss: 5 } }); s.cut('ink', 1).finale('share', { place: 'yanaka', dur: 6.5 }); } },
      ] },
      bosses: { name: 'Four corner offices', setup(s) { s.film = 'giant'; s.look = 'night'; }, chapters: [
        { title: 'Four corner offices', run(s) { s.skip(ONE.slice(0, 4)); const cut = [['tamachi', 'hare', 2], ['nippori', 'owl', 2], ['toyosu', 'tatsu', 2], ['tokyo', 'baku', 3]], gap = [TWO.slice(0, 5), THREE.slice(0, 5), FOUR]; cut.forEach(([id, prod, full], i) => { s.mark(KDATA.DISTRICTS.find(d => d.id === id).name); if (i) s.cut(['ink', 'sun', 'doors', 'brush'][i], 1.1); s.eyes(id); s.fight(id, { full, cards: 2, bursts: 3, vista: 0, want: { win: true, prod } }); if (gap[i]) s.skip(gap[i]); }); s.cut('ink', 1.2).finale(s.end(), { place: 'tamachi', look: 'night', fire: 1, dur: 7 }); } },
      ] },
      stroll: { name: 'A walk round the loop', setup(s) { s.film = 'stage'; }, chapters: [
        { title: 'A walk round the loop', run(s) { s.mark('A walk round the loop'); const W2 = [['shinagawa', 'gull', { wy: .5, ws: .7 }], ['nippori', 'sparrow'], ['meguro', 'crane'], ['ueno', 'tanuki'], ['harajuku', 'deer'], ['kanda', 'hare'], ['nihonbashi', 'heron'], ['tsukiji', 'kappa'], ['komagome', 'fox'], ['akasaka', 'baku', { ws: .8 }], ['sugamo', 'turtle'], ['yanaka', 'hearth'], ['ebisu', 'ox'], ['tokyo', 'horse'], ['shinjuku', 'swallow', { wy: .62, ws: .8 }], ['akihabara', 'firefly', { wy: .7, ws: .8 }], ['ikebukuro', 'owl'], ['toranomon', 'moth', { wy: .7, ws: .8 }], ['tamachi', 'warbler'], ['ryogoku', 'koi', { wy: .95 }], ['asakusa', 'tatsu', { wy: .72, ws: 1.1 }]]; W2.forEach(([id, who, o], i) => { if (i) s.cut('gold', 1.5); s.vista(id, 7, Object.assign({ who, dir: i % 2 ? -1 : 1 }, o)); }); s.cut('wave', 1.6).vista('kite', 8, { plate: 0, up: 1 }); s.cut('wave', 1.6).vista('wave', 9, { plate: 0, up: 1 }); } },
      ] },
    };
    W.styles = Object.fromEntries(Object.entries(STYLES).map(([k, v]) => [k, { name: v.name, chapters: v.chapters.map(c => c.title) }]));

    const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('Could not load ' + src)); document.head.appendChild(s); });
    async function start() {
      for (const f of ['kit', 'places', 'folk', 'play', 'stage', 'show']) await load('js/watch/' + f + '.js?v=1');
      const K = window.KW, ids = Object.keys(STYLES); let style = Q.get('style'); if (!STYLES[style]) style = ids[Math.random() * ids.length | 0]; const S = STYLES[style], ch = Math.min(S.chapters.length, Math.max(0, parseInt(Q.get('chapter'), 10) || 0)); W.style = style; W.chapter = ch || null;
      const st = document.createElement('style'); st.textContent = 'html,body{margin:0;background:#141a33;overflow:hidden}#frame{display:none!important}#kw{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;display:block;cursor:none;touch-action:none}#kwhint{position:fixed;left:0;right:0;bottom:22px;text-align:center;font:700 17px Georgia,serif;color:#fbf3df;text-shadow:0 0 6px #10142e,0 0 6px #10142e;pointer-events:none;transition:opacity 1s}'; document.head.appendChild(st);
      const cv = document.createElement('canvas'); cv.id = 'kw'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Kaizen plays itself: a woodblock-print battle of corporate jargon'); document.body.appendChild(cv); let hint = null; if (!W.tv) { hint = document.createElement('div'); hint.id = 'kwhint'; hint.textContent = matchMedia('(hover:none)').matches ? 'Tap to play' : 'Any key to play'; document.body.appendChild(hint); setTimeout(() => { hint.style.opacity = 0; }, 5000); setTimeout(() => hint.remove(), 6200); }
      const stage = new K.Stage(cv), seed = Q.get('seed') ? parseInt(Q.get('seed'), 10) : (Math.random() * 1e9) | 0; W.seed = seed;
      K.Show.prototype.skip = K.Show.prototype.skip || function (list, plan) { K.skipTo(this.G, list, plan || 'steady', this.ctx); return this; };
      K.Show.prototype.end = K.Show.prototype.end || function () { return window.KRules.endingFor(this.G); };
      const s = new K.Show(stage, seed); S.setup(s); const pick = ch ? [S.chapters[ch - 1]] : S.chapters; if (ch) (pick[0].before || []).forEach(l => s.skip(l)); pick.forEach((c, i) => { if (i) s.cut('brush', 1.3); c.run(s, !!ch); }); s.done();
      Object.assign(W, { show: s, total: s.total, seconds: Math.round(s.total / W.rate * 10) / 10, seek: t => { T = t; } });
      let T = Math.max(0, +Q.get('at') || 0), last = 0, pace = [], first = true, mark = -1, rt = 0, ended = false, sinceStep = 0; const p0 = s.at(T); if (p0.place) { K.place(p0.place, p0.look, stage.scale).finish(); const im = K.PLACES[p0.place].img; if (im) await new Promise(ok => { const x = K.image(im); if (x.complete) ok(); else { x.onload = ok; x.onerror = ok; } }); } ['bin', 'shield', 'yen', 'bank', 'scroll', 'mouth', 'stamp'].forEach(n => stage.icon(n)); stage.icon('cred');
      addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { const w = cv.width, h = cv.height; stage.size(); if ((w !== cv.width || h !== cv.height) && W.state !== 'failed') { try { s.draw(T); } catch (e) { fail(e); } } }, 160); });
      const tick = now => { if (W.state === 'failed' || left) return; try { const dt = last ? Math.min(1.5, (now - last) / 1000) : 0; last = now; if (W.paused) { W.state = 'paused'; requestAnimationFrame(tick); return; } if (!first) T += dt * W.rate; W.state = 'playing'; W.time = T;
          // a slow machine gets a smaller canvas rather than a stutter
          pace.push(dt); if (pace.length >= 45) { const m = pace.sort((a, b) => a - b)[22]; pace = []; W.ms = Math.round(m * 1000); if (m > .042 && (stage.q || 1) > .45) { stage.q = (stage.q || 1) * .8; stage.size(); } } const cur = s.at(T); W.shot = cur.name; W.place = cur.place;
          s.draw(T); W.frames = (W.frames || 0) + 1; if (++sinceStep > (W.rate > 2 ? 0 : 5)) { sinceStep = 0; s.prepare(T); }
          if (first) { first = false; post('ready', { game: 'kaizen', style, seconds: Math.round((s.total - T) / W.rate) }); }
          while (mark + 1 < s.marks.length && s.marks[mark + 1].at <= T) { mark++; W.title = s.marks[mark].title; post('chapter', { title: W.title }); }
          if (T >= s.total) { if (!ended) { ended = true; W.state = 'ended'; W.time = s.total; post('ended'); } return; } } catch (e) { console.error(e); fail(e); return; } requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }
    addEventListener('DOMContentLoaded', () => start().catch(e => { console.error(e); fail(e); }));
  }
}
