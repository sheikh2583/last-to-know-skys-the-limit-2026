# Policy test

Command: `npm run policy -- --write`. 20,000 simulated plays a cell: mean score, with the standard error in brackets.

The players are simulated. Their skill levels are assumptions set in `sim/player.js`, not measurements of people.
Delays and doubt limits were chosen on different layouts from the ones measured here.

| Rule | beginner | average | sharp |
|---|---:|---:|---:|
| at once | 918 (1.4) | 1201 (1.3) | 1441 (0.7) |
| always wait to the end | 1119 (2.3) | 1559 (2.1) | 2063 (1.7) |
| only call on a glimpse | 829 (1.6) | 769 (2.0) | 555 (1.0) |
| best fixed delay | 1106 (2.0) | 1551 (2.2) | 2098 (2.0) |
| tap where it vanished, at once | 885 (0.1) | 956 (0.1) | 1209 (1.0) |
| tap the middle, at the end | 23 (0.6) | 23 (0.6) | 23 (0.6) |
| tap the end of the lane, at the end | 815 (2.9) | 815 (2.9) | 815 (2.9) |
| judge each call | 1140 (2.6) | 1662 (2.6) | 2273 (2.0) |

- beginner: judging beats calling at once by 24%, always waiting by 2% and the best fixed delay (2.2 s) by 3%.
- average: judging beats calling at once by 38%, always waiting by 7% and the best fixed delay (3.4 s) by 7%.
- sharp: judging beats calling at once by 58%, always waiting by 10% and the best fixed delay (4 s) by 8%.

Passed: judging each call beats every other rule at every skill level by more than three standard errors.
