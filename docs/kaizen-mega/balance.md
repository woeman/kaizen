# Balance

Bots use `js/rules.js`, the same battle numbers as the phone game. Thirty seeds each, seed `n * 17 + 3`.

## Campaign bots

| Bot | Chapter 1 in one or two tries | Finished | Later stops won first try |
|---|---|---|---|
| Careful | 30/30 | 25/30 | 0.60 |
| Careless | 13/30 | 0/30 | 0.00 |
| Always waffle | 23/30 | 0/30 | 0.00 |
| Always real | 30/30 | 0/30 | 0.07 |
| One product only | 30/30 | 0/30 | 0.40 |

Careful clears chapter one on a first or second try and wins later stops first try 60% of the time. Careless play does not finish, and does not win later stops first try.

## Teams, products and cards

A fixed team of four, carried through every main stop, with a careful caller.

| Team | Battle win rate |
|---|---|
| Clinic four | 32% |
| Long years | 40% |
| Yen desk | 29% |
| House and weather | 28% |
| Earth and water | 29% |
| The firm | 34% |
| Odd book | 38% |
| Plain desk | 51% |

No team clears 70%. The strongest single product is Turtle Care, at 40%. The strongest card, played alone, is Own licence, at 60%.

## Share

The twenty-four stops add up to 100. A solo run that wins every stop ends at 100. A partner run keeps 70 and Tanaka-san's cut is 30, apart from a tenth lost to rounding.

## Choices behind the numbers

From chapter two, blocking a real line costs 80% of its number. That keeps later first tries near 60% without making chapter one a retry loop.
