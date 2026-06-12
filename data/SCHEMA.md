# PyQuest Stage Content Schema

Each stage lives in `data/stages/stageNN.js` and pushes one object onto the global array:

```js
window.PYQUEST_STAGES = window.PYQUEST_STAGES || [];
window.PYQUEST_STAGES.push({ /* stage object */ });
```

## Stage object

```js
{
  id: "stage04",            // "stage" + zero-padded number
  number: 4,
  title: "Loop Lagoon",     // fun realm name
  topic: "Loops",           // plain topic label
  icon: "🌀",               // one emoji
  tagline: "Make Python repeat itself so you don't have to.",
  lesson: { pages: [ /* 3-5 lesson pages */ ] },
  exercises: [ /* 7-9 exercises, see ladder below */ ],
  quiz: { questions: [ /* exactly 5 mcq questions */ ] }
}
```

## Lesson pages

```js
{ title: "The for loop", html: "<p>…HTML, can use <code>…</code>…</p>", code: "for i in range(3):\n    print(i)" }
```
- `html`: 2-6 short paragraphs/lists. Friendly, second person, concrete. May use `<p> <ul> <li> <code> <strong> <em>`.
- `code` (optional but include on most pages): a runnable demo snippet the student can execute. Must run standalone in Python 3 with no input() unless `stdin: ["line", …]` is also given.

## Exercise ladder (order matters — easiest first)

Required mix per stage (7-9 total):
1. 1-2 × `predict` (trace code, type its exact output)
2. 1 × `mcq` (concept check)
3. 1-2 × `parsons` (reorder shuffled lines)
4. 1-2 × `fill` (fill blanks in code)
5. 1-2 × `fix` (debug broken code)
6. 1 × `code` with `boss: true` LAST (write from scratch)

Common fields for every exercise:
- `id`: globally unique, `"s4e1"`, `"s4e2"`, …
- `type`, `title` (short & fun), `prompt` (HTML, states the task clearly)
- `hints`: array of exactly 3 strings (HTML ok). Ladder: ① nudge ② concept reminder ③ near-solution.
- `explain`: HTML shown after solving — *why* it works (1-3 sentences).

### predict
```js
{ id, type: "predict", title, prompt, code: "x = 5\nprint(x + 2)", expectedOutput: "7", hints, explain }
```
`expectedOutput` must be EXACTLY what the code prints (verify mentally + the validator runs it).

### mcq
```js
{ id, type: "mcq", title, prompt, code /* optional */, options: ["a","b","c","d"], answerIndex: 1, hints, explain }
```

### parsons
```js
{ id, type: "parsons", title, prompt,
  solutionLines: ["total = 0", "for n in [1, 2, 3]:", "    total = total + n", "print(total)"],
  distractors: ["total = 1"],          // 0-2 plausible wrong lines
  expectedOutput: "6", hints, explain }
```
- `solutionLines`: the correct program, in order, WITH leading-space indentation (4 spaces per level).
- Joined with "\n" it must run and print `expectedOutput`.
- Every line must be unique text (no duplicate lines — order check needs uniqueness).
- No input() in parsons.

### fill
```js
{ id, type: "fill", title, prompt,
  code: "name = {{1}}\nprint(f\"Hi {{{name}}}\")",   // template with {{1}}, {{2}} markers
  blanks: [ { id: 1, answer: "\"Sam\"", placeholder: "a string" } ],
  expectedOutput: "Hi Sam",
  stdin: [],            // optional input() lines
  hints, explain }
```
- Markers are `{{1}}`, `{{2}}`… Each appears exactly once in `code`.
- `answer` is the canonical correct fill (used for validation + solution reveal). Grading runs the
  student's filled-in code and compares stdout, so any working variant passes.
- CAREFUL: if the code itself needs literal `{` `}` (f-strings), that's fine — only `{{N}}` where N matches a blank id is replaced.
  To be safe, avoid f-string braces directly adjacent to markers.

### fix
```js
{ id, type: "fix", title, prompt,
  code: "for i in range(3)\n    print(i)",        // buggy code (1 bug, occasionally 2)
  solution: "for i in range(3):\n    print(i)",    // corrected full program
  expectedOutput: "0\n1\n2",
  stdin: [],   // optional
  hints, explain }
```
- The buggy `code` must NOT produce `expectedOutput` (it should error or print wrong output).
- `solution` must produce exactly `expectedOutput`.

### code (incl. boss)
Two grading flavors:

**stdout flavor** (stages 1-6 mostly):
```js
{ id, type: "code", boss: true, title, prompt,
  starter: "# Write your code below\n",
  solution: "for i in range(1, 6):\n    print(i * 2)",
  expectedOutput: "2\n4\n6\n8\n10",
  stdin: [],          // if the task uses input(), give the test input lines here AND say so in prompt
  hints, explain }
```

**function-test flavor** (stage 7+ preferred):
```js
{ id, type: "code", boss: true, title, prompt,
  starter: "def area(width, height):\n    # your code here\n",
  solution: "def area(width, height):\n    return width * height",
  tests: [
    { expr: "area(3, 4)", expected: "12" },
    { expr: "area(0, 5)", expected: "0" }
  ],
  testSetup: "",      // optional python run before tests (fixtures)
  hints, explain }
```
- `expr` and `expected` are Python expressions; harness checks `expr == expected`.
- `solution` must pass all tests (validator runs it).
- 3-5 tests; include an edge case.

## Quiz questions (exactly 5)

```js
{ prompt: "What does len(\"hello\") return?", code /* optional */, options: ["4","5","6","an error"], answerIndex: 1,
  explain: "len counts characters; \"hello\" has 5." }
```
Timed sprint (20s/question) — keep them answerable in under 15s. Recognition-level review of the
stage's micro-skills. No trick questions requiring writing code.

## Content quality rules

- All Python must be valid Python 3.12+. Programs must be deterministic (no random, no time, no dict-order tricks).
- input() ONLY where `stdin` is provided; never in lesson demos without `stdin`; never in parsons.
- ALWAYS call `input()` with NO prompt argument (prompt text breaks output grading in the browser).
  Print the question on its own line first: `print("How many?")` then `n = int(input())`.
  When an exercise uses input(), the prompt MUST tell the student what input lines the test will send.
- Keep snippets ≤ 12 lines; beginner-friendly variable names; 4-space indents; no tabs.
- Exact-output grading: avoid outputs with trailing spaces; floats only when formatting is pinned (e.g. f"{x:.2f}").
- Tone: playful adventurer energy, never condescending. Hints encourage; failure feedback is in the engine, don't write it.
- Each exercise teaches ONE micro-skill from the stage topic; the boss combines 2-3 of them.
- HTML strings: single-quoted JS strings or escape carefully; no backticks/template literals in the file (keep plain ES5-style strings, use \n in code strings).
