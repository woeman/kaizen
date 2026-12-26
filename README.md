# Kaizen

Kaizen (改善, "continuous improvement") is a phone-first battle game in a Japanese woodblock-print style. You run Great Plains Mutual, an American insurer that has just opened in Tokyo, and you win the market one district at a time by out-pitching the consultants of a big Japanese conglomerate.

Everything in it is made up: the companies, the people and every number.

## How it plays

- **Map:** twenty-four stops in four chapters, with side stops. The current chapter sits on the loop. Open stops are also listed as buttons.
- **Partner or alone:** hire Tanaka-san (two strong extra cards, but he takes 30% of every win) or go alone (weaker at first, but each win earns a licence stamp that makes every card stronger).
- **Pick a product:** your products are your creatures. Crane Cover and Heron Medical suit health worries, Turtle Care and Tanuki Pension suit an ageing town, Koi Annuity and Fox Endowment suit rising rates. A good fit hits harder. The boss changes mood every round.
- **Their turn:** the consultant throws jargon. Swipe the bubble left for **Waffle** or right for **Real**, or tap the buttons. Call waffle right and they lose face. Wave away a real threat and you take a big hit, then a short note explains why the line was real.
- **Your turn:** tap one of three cards. Buzzword cards (the bees) are cheap shots that cost you credibility, but three in a row is buzzword bingo for triple damage. Plain English and One-pager heal you. Fast claims also restore a little credibility.
- **Watch me play:** the game plays itself, with a red dot showing each tap. Tap Play to take over.

## Kite Bay Wind Farm

Open **Wind farm · Kite Bay** on the title screen or go directly to [Kite Bay](kite-bay/index.html). Inspect A, B and C, choose a response and run the gale. After the first run, select any row and replay the same storm. Every run starts at 3 MW and ¥100k. Disconnecting B protects the other two turbines. Insurance only changes cash.

Kite Bay runs in its own page and keeps no progress. It respects the card game's mute preference on entry. Its own sound switch lasts for the visit. On a keyboard use A/B/C to inspect, 1/2/3 to choose, Enter on the run button to play and M for sound. The controls below apply to the card game.

## Controls on a computer

- Left arrow or A: Waffle. Right arrow or D: Real.
- 1, 2, 3: play a card or pick a product.
- Enter or Space: continue.
- I, J, K, L: look around (moves the camera across the scene).
- M: sound on or off.

## Files

| Path | What it holds |
|---|---|
| `index.html` | The card game and title menu. |
| `kite-bay/` | The independent wind farm game, storm artwork and audio. |
| `css/style.css` | All styling, animation and the phone layout. |
| `js/data.js` | Districts, products, cards and office events. |
| `js/lines.js` | Rival lines. Keep every spoken line under 45 characters. |
| `js/rules.js` | Battle, growth, claims and endings. Tests and bots use this file. |
| `js/save.js` | Save and load. Old `kaizen-v1` runs still open. |
| `js/art.js` | Card game pictures, drawn in code as SVG. Each one is a slot that a finished image can replace. |
| `js/art-ready.js` | The list of finished images that have been dropped into `art/`. |
| `js/sound.js` | All sound, made in code: koto plucks, taiko, wooden clappers, the hanko stamp, and two music loops. |
| `js/game.js` | Screens, battles, the office, watch-me-play and controls. |
| `js/watch.js`, `js/watch/` | The wide-screen show for `?watch=1` (`&style=marathon`, `plain`, `buzz`, `bosses` or `stroll`; `&chapter=1` to `4` for the marathon; `&tv=1` inside a TV page). Loaded only then. It fights real battles with `js/rules.js` and never touches a save. |
| `tests/watch.mjs` | Browser check of the show: replays its fights in the real battle screen. |
| `tests/run.js` | `node tests/run.js` checks battles, growth, claims, saves and endings. |
| `ART-SLOTS.md` | Every image ChatGPT can make, with file name, size and brief. |

No build step: open `index.html` through any static server (for example `npx serve .`), or turn on GitHub Pages for the `main` branch, root folder.

## Writing jargon lines

In `js/lines.js`, each consultant has waffle lines, real lines, and a few shade lines. A waffle line is corporate speech with no point. A real line is a genuine threat. Some lines are true in one district and waffle in another. A wrong call shows one short why sentence. Keep every spoken line under 45 characters.

## Saving

Progress is kept in the browser's local storage under `kaizen-v1`. Nothing is sent anywhere.
