# Shingoki

A small, self-contained browser version of the Shingoki loop puzzle.

Draw **one closed loop** through the dots.

- **White circle:** the loop goes straight through it. The number is the length of that straight run.
- **Black circle:** the loop turns there. The number is the sum of the two straight arms leaving it.

The puzzle checks itself the moment the loop is right. A coral number or line means a rule is broken.

## Modes

- **Daily:** three puzzles (Easy 6x6, Medium 8x8, Hard 10x10 dots), the same for everyone on a given date. Past days stay playable from the day strip or the date picker; only a puzzle finished on its own day counts toward the streak.
- **Endless:** Mini, Easy, Medium and Hard, a fresh puzzle every time.

Progress, timers and streaks are saved in your browser (`localStorage`). Nothing is sent anywhere.

## How puzzles are made

Each puzzle starts from a random loop. Every clue it implies is written down, then clues are removed one at a time
while a backtracking solver confirms the answer is still unique. The engine runs in a Web Worker, and daily puzzles
are seeded from the date.

## Run locally

It is one static file with no build step. Open `index.html`, or serve the folder:

```
python -m http.server 8000
```

## Tests

```
node test/core-test.js
node test/hard-test.js
```

These generate puzzles at every size, check each has exactly one solution, and time the generator.
