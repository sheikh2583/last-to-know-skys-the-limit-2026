# Fairness test

Command: `npm run fairness -- --write`. 5,000 layouts, each played 200 times by a simulated player of fixed skill.

The players are simulated. Their skill levels are assumptions set in `sim/player.js`, not measurements of people.

What differs from one layout to the next is where the runners go and when the clouds part. The first three rows
deal glimpse times afresh for every play, so only the paths differ, and those have to be even. The last three rows
are the real game. Most of the extra spread is a glimpse arriving just before the player would have called,
which is the risk the game asks them to take.

| What differs | Player | Mean score | Spread between layouts (SD) | As a share of the score | Spread between plays of one layout (SD) | Share of all variation due to layout | Middle 90% of layout averages |
|---|---|---:|---:|---:|---:|---:|---:|
| paths only | beginner | 1138 | 22 | 1.9% | 360 | 0.4% | 1082 to 1192 |
| paths only | average | 1657 | 16 | 1.0% | 363 | 0.2% | 1607 to 1708 |
| paths only | sharp | 2269 | 9 | 0.4% | 280 | 0.1% | 2233 to 2304 |
| paths and glimpse times | beginner | 1138 | 98 | 8.6% | 347 | 7.4% | 945 to 1262 |
| paths and glimpse times | average | 1660 | 118 | 7.1% | 343 | 10.6% | 1395 to 1803 |
| paths and glimpse times | sharp | 2274 | 121 | 5.3% | 250 | 18.9% | 1950 to 2374 |

Passed: for every player the paths move the average score by less than 8%.
