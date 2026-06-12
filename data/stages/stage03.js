// Stage 3: Fork in the Road — comparisons, if/elif/else, booleans, and/or/not, membership
window.PYQUEST_STAGES = window.PYQUEST_STAGES || [];
window.PYQUEST_STAGES.push({
  id: "stage03",
  number: 3,
  title: "Fork in the Road",
  topic: "Conditionals & Booleans",
  icon: "🔀",
  tagline: "Teach Python to make decisions.",

  lesson: {
    pages: [
      {
        title: "Questions with yes/no answers",
        html:
          "<p>So far your programs march straight ahead. Real adventures have <strong>forks in the road</strong> — and Python picks a path by asking questions.</p>" +
          "<p>A <strong>comparison</strong> is a question with a yes/no answer: <code>5 &gt; 3</code> asks “is 5 greater than 3?” and the answer is <code>True</code> or <code>False</code>.</p>" +
          "<ul><li><code>==</code> equal, <code>!=</code> not equal</li>" +
          "<li><code>&lt;</code> less than, <code>&lt;=</code> less than or equal</li>" +
          "<li><code>&gt;</code> greater than, <code>&gt;=</code> greater than or equal</li></ul>" +
          "<p><strong>Beware the classic trap:</strong> one <code>=</code> <em>assigns</em> a value into a box; two <code>==</code> <em>asks</em> if two things are equal.</p>",
        code: "print(5 > 3)\nprint(5 == 5)\nprint(5 != 5)\nprint(2 * 3 >= 7)",
      },
      {
        title: "if / elif / else: the fork itself",
        html:
          "<p><code>if</code> runs a block of code only when its condition is <code>True</code>. Add <code>elif</code> (“else if”) for more forks and <code>else</code> as the catch-all path.</p>" +
          "<p><strong>Indentation is not decoration</strong> — the indented lines (4 spaces) under an <code>if</code> are exactly the lines it controls. Un-indented lines run no matter what.</p>" +
          "<p>Python checks conditions <strong>top to bottom and runs only the first one that's true</strong> — so put the most specific condition first, or it never gets a turn!</p>",
        code: 'hp = 40\nif hp > 75:\n    print("Feeling great!")\nelif hp > 25:\n    print("A bit bruised.")\nelse:\n    print("Find a healer, fast!")\nprint("The journey continues.")',
      },
      {
        title: "True, False & truthiness",
        html:
          "<p><code>True</code> and <code>False</code> are real values with their own type: <strong>bool</strong>. You can store them in variables just like numbers: <code>has_key = True</code>.</p>" +
          "<p>Here's the twist: <em>every</em> value can act as a bool when an <code>if</code> looks at it. That's called <strong>truthiness</strong>.</p>" +
          "<ul><li><strong>Falsy</strong>: <code>0</code>, <code>0.0</code>, the empty string <code>\"\"</code>, and <code>False</code> itself.</li>" +
          "<li><strong>Truthy</strong>: pretty much everything else — any non-zero number, any non-empty string.</li></ul>",
        code: 'print(bool(0))\nprint(bool(42))\nprint(bool(""))\nprint(bool("dragon"))',
      },
      {
        title: "Combining questions: and, or, not",
        html:
          "<p>Some doors need two keys. Combine conditions with the three logic words:</p>" +
          "<ul><li><code>and</code> — True only if <strong>both</strong> sides are True.</li>" +
          "<li><code>or</code> — True if <strong>at least one</strong> side is True.</li>" +
          "<li><code>not</code> — flips True to False and back.</li></ul>" +
          "<p>Read them out loud and they usually mean what they say: <code>level &gt;= 5 and has_torch</code> — “level is at least 5 <em>and</em> you have a torch”.</p>",
        code: "level = 8\nhas_torch = True\nprint(level >= 5 and has_torch)\nprint(level >= 50 or has_torch)\nprint(not has_torch)",
      },
      {
        title: "Is it in there? in / not in",
        html:
          "<p>Python has a beautifully readable way to ask “does this contain that?”: the <code>in</code> operator.</p>" +
          "<p><code>\"a\" in \"dragon\"</code> is <code>True</code> because the letter <code>a</code> appears in the word. <code>not in</code> asks the opposite.</p>" +
          "<p>It even finds whole chunks: <code>\"go\" in \"dragon\"</code> is <code>True</code>. You'll use <code>in</code> constantly once lists arrive in a later stage — learn it now and future-you says thanks.</p>",
        code: 'word = "adventure"\nprint("a" in word)\nprint("z" in word)\nprint("z" not in word)',
      },
    ],
  },

  exercises: [
    {
      id: "s3e1",
      type: "predict",
      title: "The Truth Teller",
      prompt: "<p>The oracle answers only <code>True</code> or <code>False</code>. Type <strong>exactly</strong> what these four questions print.</p>",
      code: "print(7 > 3)\nprint(7 == 10)\nprint(7 != 10)\nprint(7 <= 7)",
      expectedOutput: "True\nFalse\nTrue\nTrue",
      hints: [
        "Each comparison prints either <code>True</code> or <code>False</code> — capital first letter!",
        "<code>!=</code> means <em>not equal</em>, and <code>&lt;=</code> means <em>less than or equal</em> — equal counts.",
        "Is 7 &gt; 3? yes. Is 7 equal to 10? no. Is 7 not equal to 10? yes. Is 7 ≤ 7? yes (equal counts!).",
      ],
      explain: "Comparisons evaluate to the bool values <code>True</code> or <code>False</code>. The sneaky one is <code>7 &lt;= 7</code>: “less than <em>or equal</em>” is satisfied by equality.",
    },
    {
      id: "s3e2",
      type: "predict",
      title: "Choose Your Path",
      prompt: "<p>You stand at the market with 50 gold. Trace the forks carefully — what does this print?</p>",
      code: 'gold = 50\nif gold >= 100:\n    print("Buy the sword!")\nelif gold >= 25:\n    print("Buy the shield!")\nelse:\n    print("Keep saving...")\nprint("Onward!")',
      expectedOutput: "Buy the shield!\nOnward!",
      hints: [
        "Only ONE branch of an if/elif/else chain ever runs — the first true one.",
        "Is 50 &gt;= 100? No, so skip the sword. Is 50 &gt;= 25? Check that next.",
        "The shield branch runs, the else is skipped, and the un-indented last line runs no matter what.",
      ],
      explain: "Python checks top to bottom: 50 isn't ≥ 100, but it is ≥ 25, so the shield wins and the rest of the chain is skipped. The final <code>print</code> isn't indented, so it's outside the fork entirely.",
    },
    {
      id: "s3e3",
      type: "mcq",
      title: "The Empty Bottle",
      prompt: "<p>An <code>if</code> treats every value as True-ish or False-ish. Which of these values is <strong>falsy</strong> (acts like <code>False</code>)?</p>",
      options: ['"0"', "1", '""', '"False"'],
      answerIndex: 2,
      hints: [
        "Careful — some of these wear quotes, which makes them strings.",
        "Any <em>non-empty</em> string is truthy, even <code>\"0\"</code> and <code>\"False\"</code>. Non-zero numbers are truthy too.",
        "The falsy crew is small: <code>0</code>, <code>0.0</code>, <code>False</code>, and the empty string <code>\"\"</code>.",
      ],
      explain: "An empty string <code>\"\"</code> is falsy. The strings <code>\"0\"</code> and <code>\"False\"</code> look negative but they contain characters, so they're truthy — and <code>1</code> is a non-zero number, also truthy.",
    },
    {
      id: "s3e4",
      type: "parsons",
      title: "The Weather Oracle",
      prompt: "<p>Arrange the blocks into a forecast program that prints <code>Scorching!</code> when the temperature is 35. Mind the indentation — and watch out, one block is a decoy!</p>",
      solutionLines: [
        "temp = 35",
        "if temp > 30:",
        '    print("Scorching!")',
        "else:",
        '    print("Pleasant enough.")',
      ],
      distractors: ['    print("Freezing cold!")'],
      expectedOutput: "Scorching!",
      hints: [
        "The variable must exist before the <code>if</code> can ask about it.",
        "Structure: <code>if condition:</code>, then its indented action, then <code>else:</code>, then <em>its</em> indented action.",
        "Order: set <code>temp</code>, the <code>if temp &gt; 30:</code> line, the Scorching print under it, <code>else:</code>, the Pleasant print under that. The freezing block belongs to no one.",
      ],
      explain: "Indented lines belong to the header right above them: Scorching belongs to the <code>if</code>, Pleasant belongs to the <code>else</code>. Since 35 &gt; 30 is True, only the if-block runs.",
    },
    {
      id: "s3e5",
      type: "fill",
      title: "The Double Lock",
      prompt: "<p>The dark door needs <strong>both</strong> a high level <strong>and</strong> a torch. Fill in the two logic words so the program prints:</p><pre class=\"code-block\">The dark door opens!\nStill room to grow.</pre>",
      code: 'level = 12\nhas_torch = True\nif level >= 10 {{1}} has_torch:\n    print("The dark door opens!")\nif {{2}} (level >= 99):\n    print("Still room to grow.")',
      blanks: [
        { id: 1, answer: "and", placeholder: "logic word" },
        { id: 2, answer: "not", placeholder: "logic word" },
      ],
      expectedOutput: "The dark door opens!\nStill room to grow.",
      hints: [
        "Blank 1: the door needs <em>both</em> conditions true at once.",
        "Blank 2: the message should print when the level is <em>not</em> 99 or more — you need the flipper.",
        "Blank 1 is <code>and</code> (both keys required); blank 2 is <code>not</code> (True because 12 ≥ 99 is False, and not-False is True).",
      ],
      explain: "<code>and</code> demands both sides be True — 12 ≥ 10 and the torch check both pass. <code>not</code> flips the result: 12 ≥ 99 is False, so <code>not</code> makes it True and the message prints.",
    },
    {
      id: "s3e6",
      type: "fill",
      title: "Letter Lookout",
      prompt: "<p>The scribe checks letters against the vowel scroll. Fill in the two membership operators so it prints:</p><pre class=\"code-block\">Vowel spotted!\nNo x here.</pre>",
      code: 'vowels = "aeiou"\nletter = "e"\nif letter {{1}} vowels:\n    print("Vowel spotted!")\nif "x" {{2}} vowels:\n    print("No x here.")',
      blanks: [
        { id: 1, answer: "in", placeholder: "operator" },
        { id: 2, answer: "not in", placeholder: "two words" },
      ],
      expectedOutput: "Vowel spotted!\nNo x here.",
      hints: [
        "Blank 1 asks: does the scroll <em>contain</em> this letter?",
        "Blank 2 should be True when <code>\"x\"</code> is <em>absent</em> from the vowels — it's a two-word operator.",
        "Blank 1 is <code>in</code> (e appears in aeiou); blank 2 is <code>not in</code> (x doesn't).",
      ],
      explain: "<code>in</code> asks “is this inside that?” — <code>\"e\" in \"aeiou\"</code> is True. <code>not in</code> asks the opposite, and since x is no vowel, that check is True too.",
    },
    {
      id: "s3e7",
      type: "fix",
      title: "The Imposter Equals",
      prompt: "<p>This stock check crashes with a <code>SyntaxError</code>. Fix it so it prints <code>Fully stocked!</code></p>",
      code: 'potion = 3\nif potion = 3:\n    print("Fully stocked!")',
      solution: 'potion = 3\nif potion == 3:\n    print("Fully stocked!")',
      expectedOutput: "Fully stocked!",
      hints: [
        "Python even suggests the fix in the error message — read it closely.",
        "One <code>=</code> puts a value in a box; an <code>if</code> needs to <em>ask</em> a question instead.",
        "Change <code>=</code> to <code>==</code> in the <code>if</code> line — assignment on line 1 is fine, the comparison is what's broken.",
      ],
      explain: "Inside an <code>if</code>, you're asking a question, and the question-asking operator is <code>==</code>. A single <code>=</code> is assignment, which isn't allowed in a plain condition — Python stops you with a SyntaxError.",
    },
    {
      id: "s3e8",
      type: "fix",
      title: "Backwards Bouncer",
      prompt: "<p>The guild grades quests: 90+ earns <code>Gold star</code>, 60+ earns <code>Pass</code>. A heroic 95 should print <code>Gold star</code>... but this code awards a measly <code>Pass</code>. Fix the logic!</p>",
      code: 'score = 95\nif score >= 60:\n    print("Pass")\nelif score >= 90:\n    print("Gold star")\nelse:\n    print("Try again")',
      solution: 'score = 95\nif score >= 90:\n    print("Gold star")\nelif score >= 60:\n    print("Pass")\nelse:\n    print("Try again")',
      expectedOutput: "Gold star",
      hints: [
        "The code doesn't crash — trace it. Which condition does 95 hit <em>first</em>?",
        "An if/elif chain runs the FIRST true branch. 95 ≥ 60 is true, so the Gold star check never even gets asked.",
        "Swap the branches: check <code>score &gt;= 90</code> first, then <code>elif score &gt;= 60</code>.",
      ],
      explain: "Order matters in an elif chain: Python takes the first true branch and skips the rest. Since every Gold-star score is also ≥ 60, the broad check must come <em>after</em> the specific one — most specific first!",
    },
    {
      id: "s3e9",
      type: "code",
      boss: true,
      title: "The Gatekeeper's Verdict",
      prompt:
        "<p>The great gate only admits adventurers of level 10 to 99. Write the gatekeeper's program! The test will send <strong>one line of input</strong>: <code>12</code>.</p>" +
        "<ul><li>Print the question <code>State your level!</code>, then read the level with a bare <code>input()</code> and convert it to an int.</li>" +
        "<li>If the level is at least 10 <strong>and</strong> at most 99, print <code>The gate swings open!</code></li>" +
        "<li>Otherwise, if the level is at least 1, print <code>Come back when you are stronger.</code></li>" +
        "<li>Otherwise print <code>That is not a real level!</code></li></ul>" +
        '<p>For input <code>12</code> the full output is:</p><pre class="code-block">State your level!\nThe gate swings open!</pre>',
      starter: "# 1. Ask the question, then read and convert the level\n\n# 2. The three-way verdict (if / elif / else)\n",
      solution: 'print("State your level!")\nlevel = int(input())\nif level >= 10 and level <= 99:\n    print("The gate swings open!")\nelif level >= 1:\n    print("Come back when you are stronger.")\nelse:\n    print("That is not a real level!")',
      expectedOutput: "State your level!\nThe gate swings open!",
      stdin: ["12"],
      hints: [
        "Print the question first, then <code>level = int(input())</code> — remember input() gives you a string.",
        "“At least 10 and at most 99” is one condition glued with <code>and</code>: <code>level &gt;= 10 and level &lt;= 99</code>.",
        "Skeleton: print the question, read+convert, then <code>if level &gt;= 10 and level &lt;= 99:</code> ... <code>elif level &gt;= 1:</code> ... <code>else:</code> ... with one print in each branch.",
      ],
      explain: "You combined the whole stage: comparisons form the questions, <code>and</code> welds two of them into one gate check, and the if/elif/else chain picks exactly one verdict — most specific branch first.",
    },
  ],

  quiz: {
    questions: [
      {
        prompt: "What does this print?",
        code: "print(3 == 5)",
        options: ["True", "False", "3 == 5", "an error"],
        answerIndex: 1,
        explain: "== asks “are these equal?” — 3 and 5 are not, so it prints False.",
      },
      {
        prompt: "Which line correctly CHECKS whether x equals 5?",
        options: ["if x = 5:", "if x == 5:", "if x === 5:", "if x equals 5:"],
        answerIndex: 1,
        explain: "Two equals signs compare. One = assigns (and is a SyntaxError in an if).",
      },
      {
        prompt: "What does this print?",
        code: "level = 8\nprint(level >= 5 and level <= 7)",
        options: ["True", "False", "8", "an error"],
        answerIndex: 1,
        explain: "and needs BOTH sides true: 8 ≥ 5 is True but 8 ≤ 7 is False, so the result is False.",
      },
      {
        prompt: "What does this print?",
        code: 'x = 7\nif x > 10:\n    print("A")\nelif x > 5:\n    print("B")\nelse:\n    print("C")',
        options: ["A", "B", "C", "B and C"],
        answerIndex: 1,
        explain: "7 isn't > 10, but it is > 5 — the first true branch (B) runs and the rest are skipped.",
      },
      {
        prompt: "What does this print?",
        code: 'print("cat" in "concatenate")',
        options: ["True", "False", "cat", "an error"],
        answerIndex: 0,
        explain: "in finds substrings anywhere inside: con-CAT-enate. True!",
      },
    ],
  },
});
