# PyQuest — Browser-Based Python Learning Game

**Date:** 2026-06-12
**Status:** Approved design (built from three research reports: coding-game landscape, learning science, curriculum + Pyodide)

## Goal

An interactive, gamified browser game that runs alongside an intro Python course. Students
progress through 10 themed stages (one Python topic each), earning XP, stars, and badges by
completing varied exercise types. Runs fully client-side; deployed locally with a tiny
Python static server.

## Research-Driven Design Rules

1. **Typed real Python is the core verb.** Multiple choice appears only as light concept
   checks and the optional timed quiz sprint.
2. **Every stage is a fading ladder:** lesson (worked example) → predict-the-output →
   Parsons problem (reorder code lines) → fill-in-the-blank → fix-the-bug →
   write-from-scratch **boss level** graded by real execution.
3. **Stuck-student protocol (futurecoder model):** 3-tier hint ladder per exercise
   (nudge → concept reminder → near-solution), then full solution reveal with explanation.
   No one is ever hard-blocked.
4. **Timers never gate code-writing.** The only timer is the optional end-of-stage Quiz
   Sprint: speed earns *bonus* XP; running out of time never causes failure.
5. **No lives/hearts. Unlimited retries.** Stage gating = complete all core exercises
   (mastery through doing), with stars rewarding quality (first-try, no hints).
6. **XP tied to demonstrated skill:** more XP for harder rungs and hint-free solves;
   no XP for re-grinding completed exercises.
7. **Badges are criterion-referenced competence signals** ("fixed 5 bugs without hints"),
   not participation trophies.
8. **Friendly error translation:** common Python errors (SyntaxError, NameError,
   IndentationError, TypeError…) re-explained in beginner language next to the raw message.
9. **First five minutes = guaranteed win:** Stage 1 opens with run-real-code success.

## Curriculum (10 stages, functions-late ordering)

| # | Stage | Topic |
|---|-------|-------|
| 1 | First Words | print, strings, variables, f-strings |
| 2 | Number Cruncher | numbers, math operators, input(), type conversion |
| 3 | Fork in the Road | conditionals, booleans, and/or/not |
| 4 | Loop Lagoon | for/range, while, accumulator, break/continue, nesting |
| 5 | List Island | lists, indexing, methods, slicing, iteration patterns |
| 6 | Dictionary Depths | dicts, .get, .items, frequency counts, tuples, sets (light) |
| 7 | Function Forge | def, return vs print, params, scope (unlocks function-test grading) |
| 8 | String Sorcery | string methods, split/join, slicing patterns, validation |
| 9 | Crash Course | try/except, specific exceptions, raise, files (Pyodide virtual FS) |
| 10 | Class Citadel | classes, __init__, methods, __str__, inheritance |

Each stage: lesson pages with runnable examples, 7–9 exercises across the ladder,
ending in a boss, plus an optional 5-question timed Quiz Sprint for bonus XP.

## Architecture

Static site, no build step. Vanilla JS modules.

- `index.html` — single page app shell
- `css/style.css` — dark arcade theme
- `js/pyrunner.js` — main-thread manager for the Pyodide **module web worker**;
  5s timeout via `worker.terminate()` + respawn (no COOP/COEP dependency)
- `js/pyworker.mjs` — loads Pyodide v314 from jsDelivr CDN, runs code in a fresh
  namespace per run, batched stdout/stderr capture, pre-scripted stdin queue for `input()`
- `js/game.js` — game state, XP/stars/badges, localStorage persistence
- `js/exercises.js` — renderer + grader per exercise type
- `js/app.js` — views: world map, stage screen, exercise player, quiz sprint, profile
- `data/stages/stage01.js … stage10.js` — content (plain JS data pushed onto a global)
- `tools/validate.mjs` — Node validator: schema check + executes every snippet with
  system `python3` to verify expected outputs/solutions are actually correct
- `serve.py` — local static server

## Grading modes

- **stdout comparison** (stages 1–6, predict/fill/fix/code): run with fixed stdin queue,
  normalize trailing whitespace, diff lines.
- **function tests** (stage 7+): append hidden Python harness, run assertions in-sandbox,
  report structured pass/fail per test with expected-vs-got.
- **Parsons**: order + indentation check in JS (content also carries expectedOutput so the
  validator can execute the solution).

## Exercise content schema (machine-verifiable)

Every executable exercise carries `expectedOutput` and (for fix/code) a `solution`, so
`tools/validate.mjs` can run all content against real CPython before shipping.

## Out of scope (YAGNI)

Accounts/backend, teacher dashboard, leaderboards (research: risky for course cohorts),
SharedArrayBuffer interrupt (terminate+respawn is sufficient), mobile-first layout.
