// Stage 4: Loop Lagoon — for/range, string loops, accumulators, while, break/continue, nested loops
window.PYQUEST_STAGES = window.PYQUEST_STAGES || [];
window.PYQUEST_STAGES.push({
  id: "stage04",
  number: 4,
  title: "Loop Lagoon",
  topic: "Loops",
  icon: "🌀",
  tagline: "Make Python repeat itself so you don't have to.",

  lesson: {
    pages: [
      {
        title: "The for loop: repeat n times",
        html:
          "<p>Need to do something 100 times? Don't write 100 lines — write a <strong>loop</strong>.</p>" +
          "<p><code>for i in range(3):</code> runs its indented block once for each number in <code>range(3)</code>, with <code>i</code> taking the values <code>0</code>, <code>1</code>, <code>2</code> — one per lap.</p>" +
          "<p>Yes, it starts at <strong>0</strong> and stops <em>before</em> 3. <code>range(n)</code> gives exactly <code>n</code> numbers, but <code>n</code> itself is never one of them. Burn this into memory — it's the source of a thousand off-by-one bugs.</p>",
        code: 'for i in range(3):\n    print(i)\nprint("Loop finished!")',
      },
      {
        title: "range with start, stop, step",
        html:
          "<p><code>range</code> takes up to three values: <code>range(start, stop, step)</code>.</p>" +
          "<ul><li><code>range(2, 6)</code> → 2, 3, 4, 5 — starts at 2, and the <strong>stop is exclusive</strong>: 6 never appears.</li>" +
          "<li><code>range(2, 11, 2)</code> → 2, 4, 6, 8, 10 — the step says “jump by 2”.</li>" +
          "<li>A negative step counts <em>down</em>: <code>range(3, 0, -1)</code> → 3, 2, 1.</li></ul>" +
          "<p>Want the numbers 1 through 5? That's <code>range(1, 6)</code> — always one past where you want to end.</p>",
        code: "for n in range(2, 11, 2):\n    print(n)\nfor n in range(3, 0, -1):\n    print(n)",
      },
      {
        title: "Looping through a string",
        html:
          "<p>Strings are secretly sequences of characters, and a <code>for</code> loop can visit them one by one — no <code>range</code> needed.</p>" +
          "<p><code>for letter in \"gold\":</code> runs the block four times, with <code>letter</code> holding <code>\"g\"</code>, then <code>\"o\"</code>, then <code>\"l\"</code>, then <code>\"d\"</code>.</p>" +
          "<p>This pairs beautifully with Stage 3 skills: put an <code>if</code> inside the loop and you can inspect every character of a word.</p>",
        code: 'for letter in "gold":\n    print(letter)',
      },
      {
        title: "Accumulators & counters",
        html:
          "<p>The most useful loop pattern in all of programming: the <strong>accumulator</strong>. Start a variable at a base value <em>before</em> the loop, then update it a little on every lap.</p>" +
          "<ul><li>Running total: start <code>total = 0</code>, add to it each lap.</li>" +
          "<li>Counter: start <code>count = 0</code>, do <code>count += 1</code> only when something interesting happens.</li>" +
          "<li>String builder: start <code>word = \"\"</code>, glue a piece on each lap.</li></ul>" +
          "<p><strong>Golden rule:</strong> the starting line goes <em>before</em> the loop. Put it inside and the loop wipes your progress on every lap!</p>",
        code: "total = 0\nfor n in range(1, 6):\n    total = total + n\nprint(total)",
      },
      {
        title: "while loops, break & continue",
        html:
          "<p>A <code>for</code> loop runs a known number of times. A <strong>while</strong> loop runs as long as a condition stays True — perfect when you don't know how many laps you'll need.</p>" +
          "<p>The condition is the <em>sentinel</em> standing guard: something inside the loop must eventually change it, or the loop runs <strong>forever</strong>. Forgot the <code>fuel = fuel - 1</code> line below? Infinite loop. Frozen program. Oops.</p>" +
          "<p>Two escape spells work in any loop: <code>break</code> jumps out of the loop instantly, and <code>continue</code> skips the rest of <em>this</em> lap and starts the next one.</p>",
        code: 'fuel = 3\nwhile fuel > 0:\n    print(fuel)\n    fuel = fuel - 1\nprint("Blastoff!")',
      },
    ],
  },

  exercises: [
    {
      id: "s4e1",
      type: "predict",
      title: "Lap Counter",
      prompt: "<p>Your first spin around the lagoon. What does this print — and where does it stop?</p>",
      code: 'for i in range(3):\n    print(i)\nprint("done")',
      expectedOutput: "0\n1\n2\ndone",
      hints: [
        "<code>range(3)</code> produces exactly 3 numbers — but which ones?",
        "Counting starts at 0, and the stop value (3) is never included.",
        "Three laps print 0, 1, 2 — then the un-indented line prints <code>done</code> once, after the loop.",
      ],
      explain: "<code>range(3)</code> yields 0, 1, 2 — three numbers, starting at 0, stopping <em>before</em> 3. The final print isn't indented, so it's outside the loop and runs once.",
    },
    {
      id: "s4e2",
      type: "predict",
      title: "The Banana Counter",
      prompt: "<p>A counter walks through a word, letter by letter. What single number does this print?</p>",
      code: 'count = 0\nfor ch in "banana":\n    if ch == "a":\n        count += 1\nprint(count)',
      expectedOutput: "3",
      hints: [
        "The loop visits every character of <code>\"banana\"</code> one at a time.",
        "<code>count</code> only grows on laps where the character is exactly <code>\"a\"</code>.",
        "b-a-n-a-n-a: count the a's. The print happens once, after the loop ends.",
      ],
      explain: "This is the counter pattern: start at 0 before the loop, bump it only when the condition hits. “banana” contains three a's, and the un-indented <code>print</code> reports the final tally once.",
    },
    {
      id: "s4e3",
      type: "mcq",
      title: "Stop Means Stop (Before)",
      prompt: "<p>Which numbers does <code>range(2, 10, 2)</code> produce?</p>",
      options: ["2 4 6 8 10", "2 4 6 8", "0 2 4 6 8", "2 3 4 5 6 7 8 9"],
      answerIndex: 1,
      hints: [
        "Three values: start at 2, stop at 10, step by 2.",
        "The stop value is <strong>exclusive</strong> — 10 itself never shows up.",
        "Start at 2, jump by 2: 2, 4, 6, 8... and the next jump would be 10, which is off-limits.",
      ],
      explain: "Start 2, step 2, and the exclusive stop means the sequence ends at 8 — the moment a value reaches 10, range slams the door.",
    },
    {
      id: "s4e4",
      type: "parsons",
      title: "Coin Collector",
      prompt: "<p>Arrange the blocks into a program that collects coins worth 1, 2, 3 and 4 into a running total and prints <code>10</code>. One block is a decoy!</p>",
      solutionLines: [
        "total = 0",
        "for coin in range(1, 5):",
        "    total = total + coin",
        "print(total)",
      ],
      distractors: ["total = 1"],
      expectedOutput: "10",
      hints: [
        "The accumulator must start at the right value <em>before</em> the loop begins.",
        "A running total starts at 0 — start at 1 and every answer is off by one.",
        "Order: <code>total = 0</code>, the <code>for</code> line, the indented adding line, then the un-indented print.",
      ],
      explain: "Classic accumulator: initialize to 0 before the loop, add each coin during it, report after it. The decoy <code>total = 1</code> would sneak an extra coin into the sack and print 11.",
    },
    {
      id: "s4e5",
      type: "fill",
      title: "Countdown to Blastoff",
      prompt: "<p>Mission control needs this countdown to print <code>3</code>, <code>2</code>, <code>1</code>, then <code>Blastoff!</code>. Fill in the sentinel condition and the step-down so the loop actually ends!</p>",
      code: 'rockets = 3\nwhile rockets {{1}} 0:\n    print(rockets)\n    rockets = rockets - {{2}}\nprint("Blastoff!")',
      blanks: [
        { id: 1, answer: ">", placeholder: "comparison" },
        { id: 2, answer: "1", placeholder: "a number" },
      ],
      expectedOutput: "3\n2\n1\nBlastoff!",
      hints: [
        "The loop should keep going while <code>rockets</code> is still above zero.",
        "Blank 2 must shrink <code>rockets</code> toward 0 each lap — subtract nothing (or 0) and the loop never ends. Infinite loop!",
        "Blank 1 is <code>&gt;</code>, blank 2 is <code>1</code>: run while rockets &gt; 0, knocking one off per lap.",
      ],
      explain: "A while loop needs a sentinel condition that eventually turns False. Here <code>rockets</code> drops by 1 each lap (3 → 2 → 1 → 0), and at 0 the condition <code>rockets &gt; 0</code> fails — loop over, blastoff printed.",
    },
    {
      id: "s4e6",
      type: "fill",
      title: "Skip the Cursed Number",
      prompt: "<p>Every sailor knows lap 3 is cursed. Fill in the one keyword that <em>skips</em> the cursed lap (but keeps looping!) so this prints <code>1</code>, <code>2</code>, <code>4</code>, <code>5</code> on separate lines.</p>",
      code: "for n in range(1, 6):\n    if n == 3:\n        {{1}}\n    print(n)",
      blanks: [{ id: 1, answer: "continue", placeholder: "keyword" }],
      expectedOutput: "1\n2\n4\n5",
      hints: [
        "Two loop-control keywords exist: one abandons the loop entirely, one skips just the current lap.",
        "<code>break</code> would stop at 2 and never reach 4 or 5 — that's the wrong spell here.",
        "<code>continue</code> jumps straight to the next lap, so the <code>print</code> below it never runs for 3.",
      ],
      explain: "<code>continue</code> says “I'm done with THIS lap” — it skips the rest of the body and moves to the next value. <code>break</code> would have killed the whole loop at 3, printing only 1 and 2.",
    },
    {
      id: "s4e7",
      type: "fix",
      title: "The Missing Fifth Lap",
      prompt: "<p>The race has 5 laps, so this should print the lap numbers <code>1</code> through <code>5</code>... but lap 5 mysteriously never happens. Fix the off-by-one bug!</p>",
      code: "for lap in range(1, 5):\n    print(lap)",
      solution: "for lap in range(1, 6):\n    print(lap)",
      expectedOutput: "1\n2\n3\n4\n5",
      hints: [
        "Run it: the loop stops at 4. Where did lap 5 go?",
        "The stop value in <code>range</code> is exclusive — the loop ends one <em>before</em> it.",
        "To include 5, the stop must be one past it: <code>range(1, 6)</code>.",
      ],
      explain: "The classic off-by-one: <code>range(1, 5)</code> stops before 5, giving 1-4. To reach a number, the stop must be one beyond it — <code>range(1, 6)</code> delivers all five laps.",
    },
    {
      id: "s4e8",
      type: "fix",
      title: "The Leaky Treasure Sack",
      prompt: "<p>Gems worth 2, 4 and 6 gold go into the sack, so the total should be <code>12</code>... but the program prints <code>6</code>. Somewhere, the sack keeps getting emptied. Fix it!</p>",
      code: "for gem in range(2, 8, 2):\n    total = 0\n    total = total + gem\nprint(total)",
      solution: "total = 0\nfor gem in range(2, 8, 2):\n    total = total + gem\nprint(total)",
      expectedOutput: "12",
      hints: [
        "Trace lap by lap: what happens to <code>total</code> at the START of every lap?",
        "<code>total = 0</code> inside the loop wipes the sack clean on every lap — only the last gem (6) survives.",
        "Move <code>total = 0</code> to before the loop (and un-indent it) so it runs only once.",
      ],
      explain: "An accumulator must be initialized ONCE, before the loop. Inside the loop, <code>total = 0</code> ran on every lap, erasing the previous gems — so only the final gem's value remained.",
    },
    {
      id: "s4e9",
      type: "code",
      boss: true,
      title: "The Star Pyramid",
      prompt:
        "<p>The Lagoon Guardian demands a monument! Write a program that prints a 4-row triangle of stars — row 1 has 1 star, row 2 has 2, and so on:</p>" +
        '<pre class="code-block">*\n**\n***\n****</pre>' +
        "<p>Build it the Guardian's way: an <strong>outer loop</strong> for the rows, and for each row an <strong>inner loop</strong> that builds the line one <code>\"*\"</code> at a time in a string accumulator — then print the finished line.</p>",
      starter: "# Outer loop: one lap per row (1 to 4)\n\n    # Inner loop: build the row's stars in a string\n\n    # Print the finished row\n",
      solution: 'for row in range(1, 5):\n    line = ""\n    for star in range(row):\n        line = line + "*"\n    print(line)',
      expectedOutput: "*\n**\n***\n****",
      hints: [
        "Outer loop: <code>for row in range(1, 5):</code> — remember, the stop is exclusive, so this gives rows 1 to 4.",
        "Inside each row-lap: reset <code>line = \"\"</code>, then an inner <code>for star in range(row):</code> glues one star on per lap.",
        "Skeleton: outer loop → <code>line = \"\"</code> → inner loop adding <code>\"*\"</code> to <code>line</code> → <code>print(line)</code> at the outer loop's indent level (inside outer, outside inner).",
      ],
      explain: "Nested loops in action: the inner loop runs <code>row</code> times for each outer lap, so the string accumulator collects 1, then 2, then 3, then 4 stars. Resetting <code>line</code> at the top of each outer lap is correct here — each row starts fresh by design!",
    },
  ],

  quiz: {
    questions: [
      {
        prompt: "What is the LAST number this prints?",
        code: "for i in range(4):\n    print(i)",
        options: ["3", "4", "5", "0"],
        answerIndex: 0,
        explain: "range(4) gives 0, 1, 2, 3 — the stop value 4 is excluded.",
      },
      {
        prompt: "What does this print?",
        code: 'for ch in "hi":\n    print(ch)',
        options: ["hi", "h then i, on separate lines", "h i on one line", "an error"],
        answerIndex: 1,
        explain: "Looping over a string visits one character per lap, and each print makes its own line.",
      },
      {
        prompt: "What happens when this runs?",
        code: "x = 5\nwhile x > 0:\n    print(x)",
        options: ["Prints 5 once", "Prints 5 4 3 2 1", "Prints 5 forever", "an error"],
        answerIndex: 2,
        explain: "Nothing inside the loop changes x, so x > 0 stays True forever — infinite loop!",
      },
      {
        prompt: "Inside a loop, what does break do?",
        options: ["Skips to the next lap", "Exits the loop immediately", "Restarts the loop", "Crashes the program"],
        answerIndex: 1,
        explain: "break exits the whole loop at once; continue is the one that skips to the next lap.",
      },
      {
        prompt: "Which numbers does range(1, 10, 3) produce?",
        options: ["1 4 7 10", "1 4 7", "3 6 9", "1 3 5 7 9"],
        answerIndex: 1,
        explain: "Start at 1, jump by 3: 1, 4, 7 — the next jump (10) hits the exclusive stop.",
      },
    ],
  },
});
