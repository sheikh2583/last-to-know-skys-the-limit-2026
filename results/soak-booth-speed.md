# Soak at booth speed

Command: `npm run soak -- --speed 1 --windows 1 --minutes 30 --write soak-booth-speed`

A robot (`tools/robot.js`) plays with real pointer events while a crowd window follows, on 1 separate
browser at the speed a person would play. After every play
it checks that nothing is left of the last person.

- **23 plays in 31.1 minutes, 0 faults.** 8 save, 0 skip, 3 hammer, 0 leave in practice, 1 leave in play, 3 leave at the name, 1 two finish, 4 both leave, 1 one leaves, 2 two hammer.
- 8 of them were games for two; the boards were the same after each as before it.
- Scores on the boards at the end: 11, as many as were saved.
- Frames drawn: 174,584. Middle 10.0 ms, 99th percentile 14.4 ms, longest 384.9 ms; 13 over 50 ms.

Memory after a forced clean-up, first browser:

| After play | Player window, MB | page elements | listeners | Crowd window, MB | page elements | listeners |
|---|---|---|---|---|---|---|
| 1 | 1.8 | 1567 | 64 | 1.3 | 642 | 5 |
| 21 | 2.5 | 2321 | 64 | 1.4 | 867 | 5 |
| 23 | 2.5 | 2286 | 64 | 1.4 | 825 | 5 |
