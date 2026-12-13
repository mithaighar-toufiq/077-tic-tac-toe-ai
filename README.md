# #077 — Tic Tac Toe AI (Intermediate)

Play tic tac toe against a real minimax AI — offline, in one HTML file.

## Features
- You play **X**, the AI plays **O**; click a cell to move, win line highlights, draw detection.
- **Difficulty levels**:
  - *Easy* — random empty cell.
  - *Medium* — minimax, but deliberately blunders about a third of the time.
  - *Hard* — full **minimax with alpha-beta pruning** and depth-aware scoring (wins fast, loses slowly). It is mathematically unbeatable; a draw is the best possible result.
- "AI starts" mode, new round, persistent scoreboard (you / draws / AI) and difficulty in `localStorage`.
- Last-move readout and an in-page explanation of how minimax works.

## How to run
Open `index.html` in any modern browser (`file://` works). No server, build step or internet needed.

## Tech
Single self-contained HTML file, inline CSS + vanilla JavaScript. No CDN, external assets or APIs.

## Honest limits
- Tic tac toe is a solved game — Hard mode demonstrates minimax, it is not a learning system and does not improve over time.
- No two-player mode; the opponent is always the AI.

Built by MITHAIGHAR TOUFIQ
