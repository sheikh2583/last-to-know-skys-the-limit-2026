# Two players: is it fair?

Command: `npm run duel -- --write`. 20,000 duels a row, played by the game's own rules.

The players are simulated. Their skill levels are assumptions set in `sim/player.js`, not measurements of people.

## Two players of the same skill

| Skill | Player 1 wins | Player 2 wins | Draws | Mean score, player 1 | Mean score, player 2 | Usual lead | Settled by distance |
|---|---:|---:|---:|---:|---:|---:|---:|
| beginner | 50.3% | 49.7% | 0.0% | 733 | 731 | 227 | 0.1% |
| average | 50.6% | 49.4% | 0.0% | 998 | 995 | 203 | 0.2% |
| sharp | 50.6% | 49.4% | 0.0% | 1214 | 1213 | 83 | 5.7% |

With 20,000 duels, chance alone moves a share by about 0.35 points either way.

## A better player against a weaker one

| | Better player in seat 1 wins | Better player in seat 2 wins |
|---|---:|---:|
| average against beginner | 84.0% | 83.8% |
| sharp against average | 88.6% | 88.5% |

## Calling first or second in a round

Mean points a call. Each player calls first once and second once in each pair of rounds, so whatever is left here cancels out.

| Skill | Rounds 1 and 2, first | second | Rounds 3 and 4, first | second | Second, if the runner did not show itself again |
|---|---:|---:|---:|---:|---:|
| beginner | 171 | 208 | 140 | 214 | 163 |
| average | 239 | 264 | 225 | 268 | 240 |
| sharp | 300 | 309 | 294 | 311 | 303 |

## Can the first caller spoil it for the second?

The second caller's mean points a call, when the first one plays properly, taps at once, waits until the last moment or never calls.

| Skill | Plays | At once | Last moment | Never |
|---|---:|---:|---:|---:|
| beginner | 211 | 211 | 210 | 210 |
| average | 266 | 267 | 267 | 267 |
| sharp | 310 | 310 | 310 | 310 |

Tapping the end of the lane without looking is worth 0 points a call when going first and 0 when going second.

Passed: at every skill level the seats are within 3 standard errors of an even split (beginner 0.8, average 1.8, sharp 1.8).
