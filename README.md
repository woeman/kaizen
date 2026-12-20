# Kaizen

Kaizen (改善, "continuous improvement") is a phone-first battle game in a Japanese woodblock-print style. You run Great Plains Mutual, an American insurer that has just opened in Tokyo, and you win the market one district at a time by out-pitching the consultants of a big Japanese conglomerate.

Everything in it is made up: the companies, the people and every number.

## How it plays

- **Map:** four stops on the Yamanote line: Shibuya, Sugamo, Shinagawa and Marunouchi (the boss).
- **Partner or alone:** hire Tanaka-san (two strong extra cards, but he takes 30% of every win) or go alone (weaker at first, but each win earns a licence stamp that makes every card stronger).
- **Pick a product:** your products are your creatures. Crane Cover (cancer cover) suits worried young workers, Turtle Care (nursing care) suits an ageing town, Koi Annuity (yen annuity) suits rising rates. A good fit hits harder. The boss changes mood every round.
- **Their turn:** the consultant throws jargon. Swipe the bubble left for **Waffle** or right for **Real**, or tap the buttons. Call waffle right and they lose face. Wave away a real threat and you take a big hit.
- **Your turn:** tap one of three cards. Buzzword cards (the bees) are cheap shots that cost you credibility, but three in a row is buzzword bingo for triple damage. Plain English heals you.
- **Watch me play:** the game plays itself, with a red dot showing each tap. Tap Play to take over.

## Controls on a computer

- Left arrow or A: Waffle. Right arrow or D: Real.
- 1, 2, 3: play a card or pick a product.
- Enter or Space: continue.
- I, J, K, L: look around (moves the camera across the scene).
- M: sound on or off.

## Files

| Path | What it holds |
|---|---|
| `index.html` | The page. |
| `css/style.css` | All styling, animation and the phone layout. |
| `js/data.js` | All the writing and numbers: districts, consultants, their jargon lines, products, cards. Edit lines here. |
| `js/art.js` | Every picture, drawn in code as SVG. Each one is a slot that a finished image can replace. |
| `js/art-ready.js` | The list of finished images that have been dropped into `art/`. |
| `js/sound.js` | All sound, made in code: koto plucks, taiko, wooden clappers, the hanko stamp, and two music loops. |
| `js/game.js` | Screens, battles, watch-me-play and controls. |
| `ART-SLOTS.md` | Every image ChatGPT can make, with file name, size and brief. |

No build step: open `index.html` through any static server (for example `npx serve .`), or turn on GitHub Pages for the `main` branch, root folder.

## Writing jargon lines

In `js/data.js`, each consultant has `waffle` lines (pure buzzwords, no point) and `real` lines (a genuine threat dressed up in business talk). A real line has an effect: `hit` (costs you credibility), `shield` (halves your next card) or `heal` (they win back face). Keep every line under about seven words: the player has three seconds to read it.

## Saving

Progress is kept in the browser's local storage under `kaizen-v1`. Nothing is sent anywhere.
