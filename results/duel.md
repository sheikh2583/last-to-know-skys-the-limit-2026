# Two players: is it fair?

Command: `npm run duel -- --write`. 20,000 duels a row, played by the game's own rules.

The players are simulated. Their skill levels are assumptions set in `sim/player.js`, not measurements of people.

## Two players of the same skill

| Skill | Player 1 wins | Player 2 wins | Draws | Mean score, player 1 | Mean score, player 2 | Usual lead | Settled by distance |
|---|---:|---:|---:|---:|---:|---:|---:|
| beginner | 50.0% | 50.0% | 0.0% | 766 | 764 | 257 | 0.1% |
| average | 50.4% | 49.6% | 0.0% | 1030 | 1028 | 186 | 0.4% |
| sharp | 50.4% | 49.6% | 0.0% | 1225 | 1225 | 78 | 13.5% |

With 20,000 duels, chance alone moves a share by about 0.35 points either way.

## A better player against a weaker one

| | Better player in seat 1 wins | Better player in seat 2 wins |
|---|---:|---:|
| average against beginner | 83.0% | 82.2% |
| sharp against average | 88.6% | 88.2% |

## Calling first or second in a round

Mean points a call. Each player calls first once and second once in each pair of rounds, so whatever is left here cancels out.

| Skill | Rounds 1 and 2, first | second | Rounds 3 and 4, first | second | Second, if the runner did not show itself again |
|---|---:|---:|---:|---:|---:|
| beginner | 189 | 206 | 157 | 213 | 148 |
| average | 249 | 272 | 232 | 275 | 227 |
| sharp | 304 | 312 | 296 | 313 | 298 |

## Can the first caller spoil it for the second?

The second caller's mean points a call, when the first one plays properly, taps at once, waits until the last moment or never calls.

| Skill | Plays | At once | Last moment | Never |
|---|---:|---:|---:|---:|
| beginner | 210 | 211 | 210 | 211 |
| average | 274 | 274 | 274 | 274 |
| sharp | 312 | 312 | 312 | 312 |

Tapping the end of the lane without looking is worth 0 points a call when going first and 0 when going second.

Passed: at every skill level the seats are within 3 standard errors of an even split (beginner 0.1, average 1.1, sharp 1.0).
