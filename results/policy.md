# Policy test

Command: `npm run policy -- --write`. 20,000 simulated plays a cell: mean score, with the standard error in brackets.

The players are simulated. Their skill levels are assumptions set in `sim/player.js`, not measurements of people.
Delays and doubt limits were chosen on different layouts from the ones measured here.

| Rule | beginner | average | sharp |
|---|---:|---:|---:|
| at once | 951 (1.5) | 1235 (1.4) | 1476 (0.7) |
| always wait to the end | 1142 (2.3) | 1571 (2.1) | 2055 (1.6) |
| only call on a glimpse | 861 (1.7) | 813 (2.0) | 586 (0.9) |
| best fixed delay | 1085 (1.9) | 1536 (2.3) | 2040 (1.8) |
| tap where it vanished, at once | 634 (0.2) | 767 (0.2) | 902 (0.1) |
| tap the middle, at the end | 23 (0.6) | 23 (0.6) | 23 (0.6) |
| tap the end of the lane, at the end | 752 (2.8) | 752 (2.8) | 752 (2.8) |
| judge each call | 1157 (2.4) | 1681 (2.5) | 2246 (1.8) |

- beginner: judging beats calling at once by 22%, always waiting by 1% and the best fixed delay (1.6 s) by 7%.
- average: judging beats calling at once by 36%, always waiting by 7% and the best fixed delay (3.2 s) by 9%.
- sharp: judging beats calling at once by 52%, always waiting by 9% and the best fixed delay (3.2 s) by 10%.

Passed: judging each call beats every other rule at every skill level by more than three standard errors.
