# 🐍 PyQuest — Learn Python by Playing

An interactive, gamified Python learning game that runs entirely in the browser.
Built to run alongside an intro Python course: 10 stages, one topic each, with real
Python executing in the page (no install, no backend, no accounts).

**🎮 Play it: https://rmichak.github.io/pyquest/**

## Quick start

```bash
python3 serve.py            # serves on http://localhost:8000 and opens your browser
# or: python3 serve.py 9000
```

Requires internet on first load (the Pyodide Python runtime, ~7 MB, loads from a CDN
and is cached by the browser afterwards).

## What's inside

**10 stages, consensus intro-Python ordering:**
1. 🗣️ First Words — print, strings, variables, f-strings
2. 🧮 Number Cruncher — math operators, input(), type conversion
3. 🔀 Fork in the Road — conditionals & booleans
4. 🌀 Loop Lagoon — for/while, range, accumulators
5. 🏝️ List Island — lists, indexing, slicing
6. 🗝️ Dictionary Depths — dicts, tuples, sets
7. ⚒️ Function Forge — def, return, scope
8. ✨ String Sorcery — string methods & parsing
9. 🛡️ Crash Course — exceptions & files
10. 🏰 Class Citadel — classes & objects

**Each stage is a research-backed "fading ladder":**
Field Guide (worked examples you can run) → Predict the Output → Quick Check (MCQ) →
Code Blocks (Parsons problem) → Fill the Blanks → Fix the Bug → **Boss Battle**
(write code from scratch, graded by real execution or function tests) — plus an
optional timed **Quiz Sprint** for bonus XP.

**Gamification that follows the learning science:**
- XP tied to demonstrated skill (hint use reduces XP; no XP for re-grinding)
- ⭐ Stars per exercise (3 = first try, no hints) and an unlockable stage map
- 🏅 Criterion-referenced badges, 🔥 daily streak
- 3-tier hint ladder + full solution reveal — nobody gets hard-blocked
- Timers ONLY on the optional quiz sprint (speed = bonus XP, never failure)
- Friendly plain-English translations of Python error messages
- Infinite-loop protection (runs are killed after 6 s)

Progress is saved in the browser (localStorage). The 🏅 badges panel has a reset button.

## Architecture

Static site, zero build step. Vanilla JS.

```
index.html          app shell
css/style.css       dark arcade theme
js/pyworker.mjs     web worker: Pyodide (real CPython via WebAssembly)
js/pyrunner.js      worker manager + timeout kill/respawn
js/game.js          XP, stars, badges, streak, localStorage persistence
js/exercises.js     renderer + grader for the 6 exercise types
js/app.js           views: map, stage, player, quiz sprint, badges
data/stages/*.js    stage content (pure data)
data/SCHEMA.md      content schema for authoring new stages
tools/validate.mjs  content validator — runs every snippet against real python3
serve.py            local dev server
```

## Authoring / editing content

Stages are plain data files — see `data/SCHEMA.md`. After editing, verify everything
still runs and outputs match:

```bash
node tools/validate.mjs              # all stages
node tools/validate.mjs stage04      # just one
```

The validator executes every lesson demo, predicted output, Parsons solution, fill
answer, bug fix, and boss solution with your system `python3` and fails on any mismatch.

## Deploying for a class

Any static host works (the game is client-side only): copy the folder to Netlify,
GitHub Pages, Vercel, or your LMS-adjacent web space. Students just need a modern
browser.
