# Soak

Command: `npm run soak -- --plays 600 --windows 10 --write soak`

A robot (`tools/robot.js`) plays with real pointer events while a crowd window follows, on 10 separate
browsers at 8 times normal speed. After every play
it checks that nothing is left of the last person.

- **600 plays in 10.9 minutes, 0 faults.** 178 save, 35 skip, 49 hammer, 43 leave in practice, 34 leave in play, 44 leave at the name, 91 two finish, 37 both leave, 41 one leaves, 47 two hammer.
- In 1 more, the computer was too busy for the robot to call in time, and the game reset itself as it does for a walk-off.
- 216 of them were games for two; the boards were the same after each as before it.
- Scores on the boards at the end: 19, 19, 24, 26, 21, 25, 21, 22, 24, 26, as many as were saved.
- Frames drawn: 606,703. Middle 10.0 ms, 99th percentile 20.1 ms, longest 999.9 ms; 331 over 50 ms.

Memory after a forced clean-up, first browser:

| After play | Player window, MB | page elements | listeners | Crowd window, MB | page elements | listeners |
|---|---|---|---|---|---|---|
| 1 | 2.1 | 1567 | 64 | 1.3 | 642 | 5 |
| 7 | 2.2 | 2187 | 64 | 1.4 | 791 | 5 |
| 13 | 2.2 | 2276 | 64 | 1.4 | 826 | 5 |
| 19 | 2.4 | 2301 | 64 | 1.4 | 852 | 5 |
| 25 | 2.3 | 2228 | 64 | 1.4 | 835 | 5 |
| 31 | 2.4 | 2255 | 64 | 1.4 | 870 | 5 |
| 37 | 2.4 | 2315 | 64 | 1.4 | 876 | 5 |
| 43 | 2.4 | 2267 | 64 | 1.4 | 885 | 5 |
| 49 | 2.5 | 2337 | 64 | 1.5 | 882 | 5 |
| 55 | 2.5 | 2260 | 64 | 1.4 | 856 | 5 |
| 60 | 2.5 | 2313 | 64 | 1.5 | 855 | 5 |
