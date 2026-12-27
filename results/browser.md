# Browser check

Command: `npm run browser -- --write`

A robot (`tools/robot.js`) plays the finished game in Chrome with real mouse, touch and key events. It reads the answers
out of the game, so its scores mean nothing; what is checked is what the screens show and what passes between them.

172 of 172 passed in 355 s.

| | Check | Detail |
|---|---|---|
| pass | A whole play at booth speed takes less than three minutes | 80 s from the first tap to the score |
| pass | Before the call is locked, no message to the crowd window holds the answer | 125 messages |
| pass | While the clouds are shut, no message to the crowd window says where any runner is | 39 messages |
| pass | While the clouds are shut, no runner is drawn on the crowd screen | 474 frames sampled, most runner-coloured pixels in one: 0 |
| pass | The same test does see the runners once the crowd is told | up to 755 pixels |
| pass | A glimpse opens a small hole and leaves the rest of the cloud alone, on both screens | at most 2% and 2% of the court in view |
| pass | The crowd is told as soon as the call is locked | slowest 10 ms |
| pass | The player is not shown the answer during that wait | 286 frames sampled |
| pass | A mouse score goes on the mouse board |  |
| pass | Next player starts clean |  |
| pass | Neither window reported an error |  |
| pass | A palm resting on the screen does not block the call |  |
| pass | Nor does it block the keys for the name | SKY |
| pass | A name on the blocklist is refused and can be replaced |  |
| pass | A touch score goes on the touch board |  |
| pass | Every key on a 1180 x 820 tablet is at least 44 px | smallest 57 px |
| pass | Next player starts clean after touch |  |
| pass | The touch window reported no error |  |
| pass | Walking off in the middle of a play warns, then resets |  |
| pass | Walking off with a name half typed resets and saves nothing |  |
| pass | The next result has no letters left from the last player |  |
| pass | Save pressed before it has lit up still counts, and two letters are not enough | two letters kept back: true, three saved: true |
| pass | Tapping Skip twice does not start a game for nobody |  |
| pass | Removing a score takes a second, separate press | 6 scores after a double-click, 5 after one more press |
| pass | Starting a new day clears the board |  |
| pass | The staff run reported no error |  |
| pass | With 30 scores on each board, nothing spills out of either screen | 0, 0 and 0 parts outside |
| pass | Someone far down the board still sees their own score | 31ONE362 |
| pass | With the disk full, scores are kept in memory | ONE,TWO |
| pass | With two games open, the crowd window follows the one being played |  |
| pass | The published files keep one offline copy | last-to-know-e974c49e7c |
| pass | With the server off, the game loads, plays to the end and saves |  |
| pass | With the server off, the crowd window opens and follows |  |
| pass | Two players: a whole game at booth speed takes under a minute and a half | 73 s from the first tap to the winner |
| pass | Two players: until the last call is locked, no message to the crowd window says where a runner is or where anyone called | 70 messages |
| pass | Two players: until then, no runner is drawn on the crowd screen, not even while the players get their look | 839 frames sampled, most runner-coloured pixels in one: 0 |
| pass | Two players: the crowd is told as soon as the last call is locked | slowest 9 ms |
| pass | Two players: they are not shown the answer during that wait, nor a runner while they call | 977 frames sampled |
| pass | Two players: once the first call of a round is in, no verdict is shown before the second |  |
| pass | Two players: the look between the calls shows the runner through a small hole | 50 frames, at most 2% of the court in view |
| pass | Two players: all eight calls land, both screens name the winner, and the points add up | Player 1 wins, 1013 to 553 |
| pass | Two players: nothing is written on the boards of the game for one |  |
| pass | Two players: the next people start clean |  |
| pass | Two players: neither window reported an error |  |
| pass | Two players: both walking off warns, then resets |  |
| pass | Two players: one walking off lets the other finish, win and leave a clean machine | 1019 to 0 |
| pass | Two players: a double tap is not the other player's call |  |
| pass | Two players: a palm resting on the screen does not block a call |  |
| pass | Two players: a tap just outside the button still counts as the button | duel, duel, duel |
| pass | The start screen still begins a game for one, and the new button works from the keyboard | duel |
| pass | Two players: the walk-off run reported no error |  |
| pass | small phone, 360 x 640: a whole play, saved on the right board, and clean for the next | 1362 points |
| pass | small phone, 360 x 640: turned in the middle of a round, it is the same round and a call lands where it was aimed | round 3, the call 0.0 units from where it was aimed |
| pass | small phone, 360 x 640: nothing cut off, nothing scrolls, every button at least 44 px | smallest 46 px |
| pass | small phone, 360 x 640: no button is covered while the score lands |  |
| pass | small phone, 360 x 640: a tap before the clouds close is answered | Wait for the clouds |
| pass | small phone with the browser's bars, 360 x 560: a whole play, saved on the right board, and clean for the next | 1259 points |
| pass | small phone with the browser's bars, 360 x 560: turned in the middle of a round, it is the same round and a call lands where it was aimed | round 3, the call 0.0 units from where it was aimed |
| pass | small phone with the browser's bars, 360 x 560: nothing cut off, nothing scrolls, every button at least 44 px | smallest 46 px |
| pass | small phone with the browser's bars, 360 x 560: no button is covered while the score lands |  |
| pass | small phone with the browser's bars, 360 x 560: a tap before the clouds close is answered | Wait for the clouds |
| pass | phone, 375 x 812: a whole play, saved on the right board, and clean for the next | 1292 points |
| pass | phone, 375 x 812: turned in the middle of a round, it is the same round and a call lands where it was aimed | round 3, the call 0.0 units from where it was aimed |
| pass | phone, 375 x 812: nothing cut off, nothing scrolls, every button at least 44 px | smallest 48 px |
| pass | phone, 375 x 812: no button is covered while the score lands |  |
| pass | phone, 375 x 812: a tap before the clouds close is answered | Wait for the clouds |
| pass | large phone, 412 x 915: a whole play, saved on the right board, and clean for the next | 1373 points |
| pass | large phone, 412 x 915: turned in the middle of a round, it is the same round and a call lands where it was aimed | round 3, the call 0.0 units from where it was aimed |
| pass | large phone, 412 x 915: nothing cut off, nothing scrolls, every button at least 44 px | smallest 52 px |
| pass | large phone, 412 x 915: no button is covered while the score lands |  |
| pass | large phone, 412 x 915: a tap before the clouds close is answered | Wait for the clouds |
| pass | phone on its side, 812 x 375: a whole play, saved on the right board, and clean for the next | 1433 points |
| pass | phone on its side, 812 x 375: turned in the middle of a round, it is the same round and a call lands where it was aimed | round 3, the call 0.0 units from where it was aimed |
| pass | phone on its side, 812 x 375: nothing cut off, nothing scrolls, every button at least 44 px | smallest 47 px |
| pass | phone on its side, 812 x 375: no button is covered while the score lands |  |
| pass | phone on its side, 812 x 375: a tap before the clouds close is answered | Wait for the clouds |
| pass | small phone on its side, 640 x 360: a whole play, saved on the right board, and clean for the next | 1375 points |
| pass | small phone on its side, 640 x 360: turned in the middle of a round, it is the same round and a call lands where it was aimed | round 3, the call 0.0 units from where it was aimed |
| pass | small phone on its side, 640 x 360: nothing cut off, nothing scrolls, every button at least 44 px | smallest 45 px |
| pass | small phone on its side, 640 x 360: no button is covered while the score lands |  |
| pass | small phone on its side, 640 x 360: a tap before the clouds close is answered | Wait for the clouds |
| pass | upright tablet, 768 x 1024: a whole play, saved on the right board, and clean for the next | 1191 points |
| pass | upright tablet, 768 x 1024: turned in the middle of a round, it is the same round and a call lands where it was aimed | round 3, the call 0.0 units from where it was aimed |
| pass | upright tablet, 768 x 1024: nothing cut off, nothing scrolls, every button at least 44 px | smallest 87 px |
| pass | upright tablet, 768 x 1024: no button is covered while the score lands |  |
| pass | upright tablet, 768 x 1024: a tap before the clouds close is answered | Wait for the clouds |
| pass | upright tablet with the browser's bars, 768 x 954: a whole play, saved on the right board, and clean for the next | 1384 points |
| pass | upright tablet with the browser's bars, 768 x 954: turned in the middle of a round, it is the same round and a call lands where it was aimed | round 3, the call 0.0 units from where it was aimed |
| pass | upright tablet with the browser's bars, 768 x 954: nothing cut off, nothing scrolls, every button at least 44 px | smallest 87 px |
| pass | upright tablet with the browser's bars, 768 x 954: no button is covered while the score lands |  |
| pass | upright tablet with the browser's bars, 768 x 954: a tap before the clouds close is answered | Wait for the clouds |
| pass | tablet, 1180 x 820: a whole play, saved on the right board, and clean for the next | 1277 points |
| pass | tablet, 1180 x 820: turned in the middle of a round, it is the same round and a call lands where it was aimed | round 3, the call 0.0 units from where it was aimed |
| pass | tablet, 1180 x 820: nothing cut off, nothing scrolls, every button at least 44 px | smallest 57 px |
| pass | tablet, 1180 x 820: no button is covered while the score lands |  |
| pass | tablet, 1180 x 820: a tap before the clouds close is answered | Wait for the clouds |
| pass | laptop, 1366 x 768: a whole play, saved on the right board, and clean for the next | 1380 points |
| pass | laptop, 1366 x 768: turned in the middle of a round, it is the same round and a call lands where it was aimed | round 3, the call 0.0 units from where it was aimed |
| pass | laptop, 1366 x 768: nothing cut off, nothing scrolls, every button at least 44 px | smallest 65 px |
| pass | laptop, 1366 x 768: no button is covered while the score lands |  |
| pass | laptop, 1366 x 768: a tap before the clouds close is answered | Wait for the clouds |
| pass | booth screen, 1920 x 1080: a whole play, saved on the right board, and clean for the next | 1291 points |
| pass | booth screen, 1920 x 1080: turned in the middle of a round, it is the same round and a call lands where it was aimed | round 3, the call 0.0 units from where it was aimed |
| pass | booth screen, 1920 x 1080: nothing cut off, nothing scrolls, every button at least 44 px | smallest 92 px |
| pass | booth screen, 1920 x 1080: no button is covered while the score lands |  |
| pass | booth screen, 1920 x 1080: a tap before the clouds close is answered | Wait for the clouds |
| pass | Practice, small phone, 360 x 640: it explains itself step by step, waits as long as it takes, and can be tried again | Hi, I'm Pip! / Follow the blue circle / Try right here / You got it! |
| pass | Practice, small phone, 360 x 640: it scores nothing and leads to a whole play that opens each round with what is new |  |
| pass | Practice, small phone, 360 x 640: nothing cut off, the runner and the words stay clear of the signs, every button at least 44 px | smallest 50 px |
| pass | Practice, small phone with the browser's bars, 360 x 560: it explains itself step by step, waits as long as it takes, and can be tried again | Hi, I'm Pip! / Follow the blue circle / Try right here / You got it! |
| pass | Practice, small phone with the browser's bars, 360 x 560: it scores nothing and leads to a whole play that opens each round with what is new |  |
| pass | Practice, small phone with the browser's bars, 360 x 560: nothing cut off, the runner and the words stay clear of the signs, every button at least 44 px | smallest 50 px |
| pass | Practice, phone, 375 x 812: it explains itself step by step, waits as long as it takes, and can be tried again | Hi, I'm Pip! / Follow the blue circle / Try right here / You got it! |
| pass | Practice, phone, 375 x 812: it scores nothing and leads to a whole play that opens each round with what is new |  |
| pass | Practice, phone, 375 x 812: nothing cut off, the runner and the words stay clear of the signs, every button at least 44 px | smallest 52 px |
| pass | Practice, large phone, 412 x 915: it explains itself step by step, waits as long as it takes, and can be tried again | Hi, I'm Pip! / Follow the blue circle / Try right here / You got it! |
| pass | Practice, large phone, 412 x 915: it scores nothing and leads to a whole play that opens each round with what is new |  |
| pass | Practice, large phone, 412 x 915: nothing cut off, the runner and the words stay clear of the signs, every button at least 44 px | smallest 57 px |
| pass | Practice, phone on its side, 812 x 375: it explains itself step by step, waits as long as it takes, and can be tried again | Hi, I'm Pip! / Follow the blue circle / Try right here / You got it! |
| pass | Practice, phone on its side, 812 x 375: it scores nothing and leads to a whole play that opens each round with what is new |  |
| pass | Practice, phone on its side, 812 x 375: nothing cut off, the runner and the words stay clear of the signs, every button at least 44 px | smallest 52 px |
| pass | Practice, small phone on its side, 640 x 360: it explains itself step by step, waits as long as it takes, and can be tried again | Hi, I'm Pip! / Follow the blue circle / Try right here / You got it! |
| pass | Practice, small phone on its side, 640 x 360: it scores nothing and leads to a whole play that opens each round with what is new |  |
| pass | Practice, small phone on its side, 640 x 360: nothing cut off, the runner and the words stay clear of the signs, every button at least 44 px | smallest 50 px |
| pass | Practice, upright tablet, 768 x 1024: it explains itself step by step, waits as long as it takes, and can be tried again | Hi, I'm Pip! / Follow the blue circle / Try right here / You got it! |
| pass | Practice, upright tablet, 768 x 1024: it scores nothing and leads to a whole play that opens each round with what is new |  |
| pass | Practice, upright tablet, 768 x 1024: nothing cut off, the runner and the words stay clear of the signs, every button at least 44 px | smallest 107 px |
| pass | Practice, upright tablet with the browser's bars, 768 x 954: it explains itself step by step, waits as long as it takes, and can be tried again | Hi, I'm Pip! / Follow the blue circle / Try right here / You got it! |
| pass | Practice, upright tablet with the browser's bars, 768 x 954: it scores nothing and leads to a whole play that opens each round with what is new |  |
| pass | Practice, upright tablet with the browser's bars, 768 x 954: nothing cut off, the runner and the words stay clear of the signs, every button at least 44 px | smallest 107 px |
| pass | Practice, tablet, 1180 x 820: it explains itself step by step, waits as long as it takes, and can be tried again | Hi, I'm Pip! / Follow the blue circle / Try right here / You got it! |
| pass | Practice, tablet, 1180 x 820: it scores nothing and leads to a whole play that opens each round with what is new |  |
| pass | Practice, tablet, 1180 x 820: nothing cut off, the runner and the words stay clear of the signs, every button at least 44 px | smallest 86 px |
| pass | Practice, laptop, 1366 x 768: it explains itself step by step, waits as long as it takes, and can be tried again | Hi, I'm Pip! / Follow the blue circle / Try right here / You got it! |
| pass | Practice, laptop, 1366 x 768: it scores nothing and leads to a whole play that opens each round with what is new |  |
| pass | Practice, laptop, 1366 x 768: nothing cut off, the runner and the words stay clear of the signs, every button at least 44 px | smallest 100 px |
| pass | Practice, booth screen, 1920 x 1080: it explains itself step by step, waits as long as it takes, and can be tried again | Hi, I'm Pip! / Follow the blue circle / Try right here / You got it! |
| pass | Practice, booth screen, 1920 x 1080: it scores nothing and leads to a whole play that opens each round with what is new |  |
| pass | Practice, booth screen, 1920 x 1080: nothing cut off, the runner and the words stay clear of the signs, every button at least 44 px | smallest 140 px |
| pass | Two players, small phone, 360 x 640: all eight calls land, somebody wins, and it is clean for the next | 640 to 774 |
| pass | Two players, small phone, 360 x 640: turned while they change places, it is the same round and the next call lands where it was aimed | the call 0.0 units from where it was aimed |
| pass | Two players, small phone, 360 x 640: nothing cut off, nothing scrolls, no two texts collide, every button at least 44 px | smallest 73 px |
| pass | Two players, small phone with the browser's bars, 360 x 560: all eight calls land, somebody wins, and it is clean for the next | 640 to 746 |
| pass | Two players, small phone with the browser's bars, 360 x 560: turned while they change places, it is the same round and the next call lands where it was aimed | the call 0.0 units from where it was aimed |
| pass | Two players, small phone with the browser's bars, 360 x 560: nothing cut off, nothing scrolls, no two texts collide, every button at least 44 px | smallest 73 px |
| pass | Two players, phone, 375 x 812: all eight calls land, somebody wins, and it is clean for the next | 642 to 753 |
| pass | Two players, phone, 375 x 812: turned while they change places, it is the same round and the next call lands where it was aimed | the call 0.0 units from where it was aimed |
| pass | Two players, phone, 375 x 812: nothing cut off, nothing scrolls, no two texts collide, every button at least 44 px; the crowd screen too | smallest 76 px |
| pass | Two players, large phone, 412 x 915: all eight calls land, somebody wins, and it is clean for the next | 636 to 750 |
| pass | Two players, large phone, 412 x 915: turned while they change places, it is the same round and the next call lands where it was aimed | the call 0.0 units from where it was aimed |
| pass | Two players, large phone, 412 x 915: nothing cut off, nothing scrolls, no two texts collide, every button at least 44 px | smallest 83 px |
| pass | Two players, phone on its side, 812 x 375: all eight calls land, somebody wins, and it is clean for the next | 637 to 777 |
| pass | Two players, phone on its side, 812 x 375: turned while they change places, it is the same round and the next call lands where it was aimed | the call 0.0 units from where it was aimed |
| pass | Two players, phone on its side, 812 x 375: nothing cut off, nothing scrolls, no two texts collide, every button at least 44 px | smallest 66 px |
| pass | Two players, small phone on its side, 640 x 360: all eight calls land, somebody wins, and it is clean for the next | 639 to 778 |
| pass | Two players, small phone on its side, 640 x 360: turned while they change places, it is the same round and the next call lands where it was aimed | the call 0.0 units from where it was aimed |
| pass | Two players, small phone on its side, 640 x 360: nothing cut off, nothing scrolls, no two texts collide, every button at least 44 px | smallest 63 px |
| pass | Two players, upright tablet, 768 x 1024: all eight calls land, somebody wins, and it is clean for the next | 636 to 779 |
| pass | Two players, upright tablet, 768 x 1024: turned while they change places, it is the same round and the next call lands where it was aimed | the call 0.0 units from where it was aimed |
| pass | Two players, upright tablet, 768 x 1024: nothing cut off, nothing scrolls, no two texts collide, every button at least 44 px | smallest 115 px |
| pass | Two players, upright tablet with the browser's bars, 768 x 954: all eight calls land, somebody wins, and it is clean for the next | 641 to 768 |
| pass | Two players, upright tablet with the browser's bars, 768 x 954: turned while they change places, it is the same round and the next call lands where it was aimed | the call 0.0 units from where it was aimed |
| pass | Two players, upright tablet with the browser's bars, 768 x 954: nothing cut off, nothing scrolls, no two texts collide, every button at least 44 px | smallest 115 px |
| pass | Two players, tablet, 1180 x 820: all eight calls land, somebody wins, and it is clean for the next | 635 to 747 |
| pass | Two players, tablet, 1180 x 820: turned while they change places, it is the same round and the next call lands where it was aimed | the call 0.0 units from where it was aimed |
| pass | Two players, tablet, 1180 x 820: nothing cut off, nothing scrolls, no two texts collide, every button at least 44 px | smallest 102 px |
| pass | Two players, laptop, 1366 x 768: all eight calls land, somebody wins, and it is clean for the next | 641 to 770 |
| pass | Two players, laptop, 1366 x 768: turned while they change places, it is the same round and the next call lands where it was aimed | the call 0.0 units from where it was aimed |
| pass | Two players, laptop, 1366 x 768: nothing cut off, nothing scrolls, no two texts collide, every button at least 44 px; the crowd screen too | smallest 118 px |
| pass | Two players, booth screen, 1920 x 1080: all eight calls land, somebody wins, and it is clean for the next | 641 to 780 |
| pass | Two players, booth screen, 1920 x 1080: turned while they change places, it is the same round and the next call lands where it was aimed | the call 0.0 units from where it was aimed |
| pass | Two players, booth screen, 1920 x 1080: nothing cut off, nothing scrolls, no two texts collide, every button at least 44 px; the crowd screen too | smallest 166 px |
