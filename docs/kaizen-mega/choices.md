# Choices made while building

Open details were settled here so the work could continue.

## Branch and site

The branch is `grok/kaizen-mega`. The site stays static: HTML, CSS and plain scripts, no build step, no outside font or analytics call. System fonts replace the Google Fonts link, because that link was an outside service.

## Save

Progress still lives in `localStorage` under `kaizen-v1`. An old save keeps partner, won districts, share, cut, stamps and the hint flag. New fields fill in with safe defaults. The original ten district ids stay, so a half-finished old run continues on the new map.

## Battle

A correct call opens four short actions: Press, Concede, Ask, Save. Press hits harder and the rival remembers the pressure. Concede restores a little credibility and Tokyo trust. Ask reveals the figure; a wrong number then does less harm. Save stores the point for a later fight with the same rival.

Shade lines are taught by the result, not by a tutorial. A miss still shows one short why-sentence.

## Products

The original six stay, with their old ids, so old saves and old habits still make sense. Eighteen new products join them. You carry four. Forms follow use: paying and healing leans to the fast claim payer; shielding and holding leans to the fortress.

## Carry four

Opening a stop puts a matching policy at the front of the four. The player can still swap any of the four. A fight ends after sixteen rounds, so a slow defence cannot stall forever. Plain English, Fast claims and One-pager each heal 6, which keeps a heal-only hand under a 70% win rate. A saved point hits for 14 on the phone.

## Unlocks

A product that answers a mood unlocks on the stop before that mood, so the player can carry it in. Moon Moth unlocks at Ueno, before Asakusa. Firefly unlocks at Ikebukuro, before Akihabara. Namazu Quake and Kappa Flood unlock at Kanda, before Ryogoku and the bay.

Tsukiji opens after Kanda or Ryogoku. It is a side stop, not a locked door.

## Memos

The rebrand memo changes only the opening line of that stop. A whole fight of one repeated slide would stop being a fight.

## Late faces

Chapter three face scale is 1.5 and chapter four is 1.22. A greedy caller who presses and leans on buzzwords was stalling on Roppongi when chapter four sat at 1.58. The lower faces keep a correct call able to finish that chapter.

## Screens

The carry-four list scrolls above To the desk, so the button does not cover a product name. The list stops on a whole row, so a card is not sliced above the button. Map stop chips use the English name and wrap, so a stop name is not sliced at the edge of the frame.

## Share

The twenty-four stops add up to 100% of the Tokyo book, and share is capped at 100 so a full run cannot print 116.

## Company

The office is four taps: one price, one reinsurance choice, one reserve, one hire. Book events land about every third stop. The result is one sentence. A battle win moves Tokyo trust by 1. Paying a fair claim moves it by 8, and refusing one moves it by 10. Conceding a point restores credibility and leaves trust alone, so a polite fight cannot wash out a refused claim.

## Story

Twenty-four stops, four chapters. Some stops are side stops. A choice can close one stop and open another. Tanaka-san's 30% pays claims on a book Nebraska closed and he never stopped servicing.

## Endings

Two endings follow Tokyo trust and how the book was run. A third, hidden ending appears only if the player never plays a buzzword card.

## Art and sound

Code-drawn art stays the finished look until a file is listed in `js/art-ready.js`. Every new picture is named in `ART-SLOTS.md`. Reduced motion keeps the game still.

## Tests

Battle, growth, claims, saves and endings run under Node with no install step. Bots use the same rules as the phone game.
