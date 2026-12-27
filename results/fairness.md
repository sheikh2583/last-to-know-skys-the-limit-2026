# Fairness test

Command: `npm run fairness -- --write`. 5,000 layouts, each played 200 times by a simulated player of fixed skill.

The players are simulated. Their skill levels are assumptions set in `sim/player.js`, not measurements of people.

What differs from one layout to the next is where the runners go and when the clouds part. The first three rows
deal glimpse times afresh for every play, so only the paths differ, and those have to be even. The last three rows
are the real game. Most of the extra spread is a glimpse arriving just before the player would have called,
which is the risk the game asks them to take.

| What differs | Player | Mean score | Spread between layouts (SD) | As a share of the score | Spread between plays of one layout (SD) | Share of all variation due to layout | Middle 90% of layout averages |
|---|---|---:|---:|---:|---:|---:|---:|
| paths only | beginner | 1161 | 17 | 1.5% | 359 | 0.2% | 1110 to 1211 |
| paths only | average | 1675 | 16 | 1.0% | 348 | 0.2% | 1626 to 1723 |
| paths only | sharp | 2246 | 14 | 0.6% | 253 | 0.3% | 2208 to 2283 |
| paths and glimpse times | beginner | 1160 | 105 | 9.0% | 344 | 8.5% | 938 to 1301 |
| paths and glimpse times | average | 1678 | 123 | 7.3% | 325 | 12.5% | 1440 to 1830 |
| paths and glimpse times | sharp | 2249 | 126 | 5.6% | 219 | 24.8% | 1992 to 2399 |

Passed: for every player the paths move the average score by less than 8%.
