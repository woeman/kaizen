# Kaizen: art slots

Every picture in the game is drawn in code for now. Each one below can be swapped for a finished image without touching the game's code.

## How to drop a picture in

1. Save the file in `art/` with the exact file name below (WebP or PNG, same size or larger at the same shape).
2. Add the file name to the list in `js/art-ready.js`, for example `window.ART_READY = ['title-wave.webp'];`
3. Reload. The game uses the file instead of the code drawing. Remove the name to go back.

## Style for every picture

Ukiyo-e woodblock print meets the boardroom: flat colours, thick dark ink outlines (#1c1a26), graded "bokashi" skies, long rounded mist bands, a warm paper texture (#f3e6c8). Palette: vermilion #c8373b, indigo #1f3c6e, gold #d4a23c, sea green #3f7d5a. Satire aims at corporate speak, never at Japanese people or culture: consultants are dignified, a little pompous, samurai in suits. No text or letters baked into any picture. No real company names, logos or people.

## Slots

| File | Size (px) | Where it shows | What it shows |
|---|---|---|---|
| `title-wave.webp` | 1080 × 1350 | Title and ending screens, top 60% | A great wave curling right, small Mount Fuji in the trough, red sun, two boats of rowers in navy suits clutching briefcases. Leave the top-left corner calm for the title slip. |
| `bg-shibuya.webp` | 1080 × 1512 | Battle 1 background | Shibuya at dusk: towers with blank big screens, the scramble crossing in the foreground, Fuji and mist bands behind. Keep the upper right open for the consultant and the lower left open for your creature. |
| `bg-sugamo.webp` | 1080 × 1512 | Battle 2 background | Sugamo's old shopping street: low shops with striped awnings, red paper lanterns, a temple gate, warm evening light. |
| `bg-shinagawa.webp` | 1080 × 1512 | Battle 3 background | Glass office towers, a raised railway with a white bullet train, cool teal sky. |
| `bg-tokyo.webp` | 1080 × 1512 | Final battle (Marunouchi) background and intro | A red-brick station with three domes, dark towers behind, a huge red sun low in a purple dusk. |
| `map-yamanote.webp` | 1080 × 2000 | Map screen background | Old paper map of Tokyo: Fuji far to the bottom left, Tokyo Bay bottom right in wave pattern, a river at top right. Leave the middle empty: the code draws the green Yamanote loop and the station stamps on top. |
| `creature-crane.webp` | 800 × 800, transparent | Crane Cover (cancer cover) | A white crane with a red crown, wings raised, facing right. |
| `creature-turtle.webp` | 800 × 800, transparent | Turtle Care (nursing care) | A long-life turtle (minogame) with a flowing seaweed tail, facing right. |
| `creature-koi.webp` | 800 × 800, transparent | Koi Annuity (yen annuity) | A red-and-white koi leaping right out of a small curl of water. |
| `foe-aoki.webp` | 800 × 960, transparent | Ren Aoki, Associate | A young consultant in a navy suit and gold tie, small topknot, holding a laser pointer, standing behind a wooden lectern. Confident, slightly smug. |
| `foe-endo.webp` | 800 × 960, transparent | Haruka Endō, Manager | A composed consultant with a neat bob and hairpin, charcoal suit, holding a folding fan painted with a pie chart, behind a lectern. |
| `foe-kuroda.webp` | 800 × 960, transparent | Daisuke Kuroda, Partner | A stern partner with a samurai topknot, dark suit and red tie, an expensive briefcase on the lectern. |
| `foe-goda.webp` | 800 × 960, transparent | Kenzō Gōda, Senior Executive Advisor (boss) | An elder statesman with a grey topknot, black suit, a laser pointer held like a sword, behind a grand lectern. Calm and immovable. |
| `partner-tanaka.webp` | 800 × 960 | Tanaka-san, your local partner | A kindly retired insurance agent in a cream golf shirt, red cap and round glasses, golf club over his shoulder. |

The firm crests (mon), hanko stamps, card icons and the speech bubbles stay in code: they need to change with the game, and they are small.

## New pictures

Until a file is listed in `js/art-ready.js`, the code drawing is the finished picture. Each slot below is 800 × 800 with a transparent ground unless noted. Creatures face right. No letters in the picture.

| File | Size (px) | Where it shows | What it shows |
|---|---|---|---|
| `creature-swallow.webp` | 800 × 800 | Swallow Clinic | A dark swallow in a low glide, pale throat, short tail. |
| `creature-warbler.webp` | 800 × 800 | Warbler Income | A small olive songbird on thin legs, beak open. |
| `creature-deer.webp` | 800 × 800 | Deer Day | A young deer with short antlers, standing calm. |
| `creature-owl.webp` | 800 × 800 | Owl Night | A brown owl facing forward, pale eye rings, ear tufts. |
| `creature-tai.webp` | 800 × 800 | Sea Bream Bond | A red sea bream leaping from a small wave. |
| `creature-ayu.webp` | 800 × 800 | Sweetfish Deposit | A slender sweetfish, silver-green, mid-leap. |
| `creature-hare.webp` | 800 × 800 | Hare House | A pale hare with long ears, sitting by a low roof line with no letters. |
| `creature-sparrow.webp` | 800 × 800 | Sparrow Nest | A brown sparrow beside a small nest of twigs. |
| `creature-hearth.webp` | 800 × 800 | Hearth Cat | A cream cat with a steady stare, no lucky-coin pose. |
| `creature-namazu.webp` | 800 × 800 | Namazu Quake | A great catfish, whiskers long, body low to the ground. |
| `creature-tatsu.webp` | 800 × 800 | Storm Dragon | A blue storm dragon coiled above a gust, dignified, not comic. |
| `creature-gull.webp` | 800 × 800 | Gull Travel | A white gull with grey wings, one foot lifted. |
| `creature-ox.webp` | 800 × 800 | Ox Liability | A dark ox with pale horns, standing square. |
| `creature-horse.webp` | 800 × 800 | Horse Halt | A bay horse halted, head turned right. |
| `creature-firefly.webp` | 800 × 800 | Firefly Cyber | A firefly with a gold abdomen and clear wings. |
| `creature-kappa.webp` | 800 × 800 | Kappa Flood | A river kappa, dish on the head, treated as a serious water spirit. |
| `creature-baku.webp` | 800 × 800 | Baku Key | A baku, tapir-like, quiet and watchful. |
| `creature-moth.webp` | 800 × 800 | Moon Moth | A pale moth with wide wings, night colours. |
| `bg-tamachi.webp` | 1080 × 1512 | Chapter 1 boss | Low offices by a canal, dusk, room for the consultant and the creature. |
| `bg-nippori.webp` | 1080 × 1512 | Chapter 2 boss | Cloth-town roofs and a station stair, warm evening. |
| `bg-toyosu.webp` | 1080 × 1512 | Chapter 3 boss | Bay warehouses under a storm sky, whitecaps, no logos. |
| `bg-chapter.webp` | 1080 × 1512 | Other new districts | A spare dusk street that code currently paints from the district palette. |
| `office-desk.webp` | 1080 × 900 | Office screen | A Tokyo desk: ledger, hanko, one policy jacket, paper texture. |
| `memo-nebraska.webp` | 800 × 600 | Head-office memo | A cream memo sheet with a red margin, no readable words. |
