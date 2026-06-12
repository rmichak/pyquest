// Stage 2: Number Cruncher — numbers, math operators, input(), type conversion
window.PYQUEST_STAGES = window.PYQUEST_STAGES || [];
window.PYQUEST_STAGES.push({
  id: "stage02",
  number: 2,
  title: "Number Cruncher",
  topic: "Numbers, Math & Input",
  icon: "🧮",
  tagline: "Turn Python into your personal calculator.",

  lesson: {
    pages: [
      {
        title: "Two kinds of numbers",
        html:
          "<p>Python has two everyday number types: <strong>int</strong> for whole numbers (<code>7</code>, <code>-3</code>, <code>9000</code>) and <strong>float</strong> for decimals (<code>2.5</code>, <code>3.14</code>).</p>" +
          "<p>Numbers never wear quotes. <code>7</code> is a number you can do math with; <code>\"7\"</code> is just a character — a string.</p>" +
          "<p>The basics work like a calculator: <code>+</code>, <code>-</code>, <code>*</code> (multiply), <code>/</code> (divide), and <code>**</code> for powers.</p>",
        code: "print(6 * 7)\nprint(2 ** 10)\nprint(type(7))\nprint(type(2.5))",
      },
      {
        title: "The division trio",
        html:
          "<p>Division has three flavors, and pros use all of them:</p>" +
          "<ul><li><code>/</code> — true division. <strong>Always</strong> gives a float, even <code>10 / 2</code> → <code>5.0</code>.</li>" +
          "<li><code>//</code> — floor division. Chops off the decimal: how many <em>whole</em> times does it fit?</li>" +
          "<li><code>%</code> — modulo. The <em>remainder</em> after floor division.</li></ul>" +
          "<p>Splitting 7 coins between 2 pirates? <code>7 // 2</code> is 3 coins each, <code>7 % 2</code> is 1 coin left over.</p>",
        code: "print(7 / 2)\nprint(7 // 2)\nprint(7 % 2)",
      },
      {
        title: "Talking to your program: input()",
        html:
          "<p><code>input()</code> pauses the program and waits for the user to type a line. Whatever they type comes back as a <strong>string — always</strong>, even if they typed digits.</p>" +
          "<p>To do math with it, convert first: <code>int(\"42\")</code> → the number 42, or <code>float(\"2.5\")</code> for decimals.</p>" +
          "<p>In PyQuest, exercises tell you what input the test will send — here, the demo receives <code>16</code>.</p>",
        code: 'print("How old are you?")\nage = int(input())\nprint(age + 1)',
        stdin: ["16"],
      },
      {
        title: "Shortcuts & pretty numbers",
        html:
          "<p>Updating a variable with its own value is so common there's a shortcut: <code>score += 10</code> means <code>score = score + 10</code>. Same for <code>-=</code> and <code>*=</code>.</p>" +
          "<p>Floats can get ugly (<code>7.5000000001</code>…). Tame them with <code>round(x, 2)</code>, or pin the format inside an f-string: <code>f\"{total:.2f}\"</code> always shows exactly 2 decimals.</p>",
        code: 'score = 100\nscore += 25\nprint(score)\ntotal = 7.5\nprint(f"Total: {total:.2f} gold")',
      },
    ],
  },

  exercises: [
    {
      id: "s2e1",
      type: "predict",
      title: "The Division Trial",
      prompt: "<p>Three flavors of division walk into a program… What does this print? (Watch the decimals!)</p>",
      code: "print(7 + 3)\nprint(10 / 4)\nprint(10 // 4)\nprint(10 % 4)",
      expectedOutput: "10\n2.5\n2\n2",
      hints: [
        "<code>/</code> keeps decimals, <code>//</code> throws them away, <code>%</code> gives the remainder.",
        "10 divided by 4 is 2.5. How many <em>whole</em> 4s fit in 10? And what's left over?",
        "Lines: 10, then 2.5, then 2 (whole fits), then 2 (remainder of 10 ÷ 4).",
      ],
      explain: "<code>/</code> is true division (2.5), <code>//</code> floors it to 2, and <code>%</code> returns what's left: 10 − 2×4 = 2.",
    },
    {
      id: "s2e2",
      type: "predict",
      title: "Order of Operations",
      prompt: "<p>Python follows math class rules: multiplication before addition, parentheses first. What prints?</p>",
      code: "print(2 + 3 * 4)\nprint((2 + 3) * 4)",
      expectedOutput: "14\n20",
      hints: [
        "Remember PEMDAS — multiplication happens before addition.",
        "First line: do <code>3 * 4</code> first, then add 2.",
        "Second line: the parentheses force <code>2 + 3</code> to happen first, then × 4.",
      ],
      explain: "Without parentheses, <code>3 * 4</code> runs first (12 + 2 = 14). Parentheses override precedence: 5 × 4 = 20.",
    },
    {
      id: "s2e3",
      type: "mcq",
      title: "What Comes Out of input()?",
      prompt: "<p>The user runs this and types <code>5</code>. What is the type of <code>answer</code>?</p>",
      code: "answer = input()",
      options: ["int", "float", "str", "It depends on what they typed"],
      answerIndex: 2,
      hints: [
        "It does NOT depend on what they typed — input() is stubborn.",
        "Think of input() as handing you the keystrokes, not the meaning.",
        "input() always returns a string. To get a number you must convert it yourself.",
      ],
      explain: "<code>input()</code> always returns a string — even <code>\"5\"</code>. Convert with <code>int()</code> or <code>float()</code> before doing math.",
    },
    {
      id: "s2e4",
      type: "parsons",
      title: "The Alchemist's Converter",
      prompt: "<p>Build a program that converts 25°C to Fahrenheit and prints <code>77.0</code>. Formula: multiply by 9, divide by 5, add 32. One block is a decoy!</p>",
      solutionLines: [
        "celsius = 25",
        "fahrenheit = celsius * 9 / 5 + 32",
        "print(fahrenheit)",
      ],
      distractors: ["fahrenheit = celsius * 5 / 9 + 32"],
      expectedOutput: "77.0",
      hints: [
        "The variable must exist before you can use it in a formula.",
        "Check the formula carefully: it's ×9 ÷5, not ×5 ÷9.",
        "Order: create <code>celsius</code>, compute <code>fahrenheit</code> with the ×9/5 formula, print it.",
      ],
      explain: "25 × 9 = 225, ÷ 5 = 45.0 (division makes it a float), + 32 = 77.0. The decoy flips the formula and would give 45.9 instead.",
    },
    {
      id: "s2e5",
      type: "fill",
      title: "Dragon Census",
      prompt: "<p>The test will type <code>7</code> when asked. Fill in the blank so the math works and the program prints the dragon count <em>plus 5 hiding in the caves</em>: <code>12</code> on the last line.</p>",
      code: 'print("How many dragons?")\ndragons = {{1}}(input())\nprint(dragons + 5)',
      blanks: [{ id: 1, answer: "int", placeholder: "convert!" }],
      expectedOutput: "How many dragons?\n12",
      stdin: ["7"],
      hints: [
        "Without the blank filled, you'd be doing <code>\"7\" + 5</code> — a string plus a number. Crash!",
        "You need the function that converts text into a whole number.",
        "Wrap the input in <code>int(...)</code> so the + does math, not gluing.",
      ],
      explain: "<code>input()</code> hands you the string <code>\"7\"</code>. <code>int(\"7\")</code> turns it into the number 7, and 7 + 5 = 12.",
    },
    {
      id: "s2e6",
      type: "fix",
      title: "The Scoreboard Glitch",
      prompt: "<p>This crashes with a <code>TypeError</code>. Fix it so it prints <code>Score: 10</code>. (There's more than one valid fix — any that works counts!)</p>",
      code: 'score = 10\nprint("Score: " + score)',
      solution: 'score = 10\nprint(f"Score: {score}")',
      expectedOutput: "Score: 10",
      hints: [
        "You can't glue a string and a number together with <code>+</code>.",
        "Either convert the number to a string, or use the f-string trick from Stage 1.",
        "Two fixes: <code>\"Score: \" + str(score)</code> or <code>f\"Score: {score}\"</code>.",
      ],
      explain: "<code>+</code> between a string and an int is a TypeError. <code>str(score)</code> converts, or an f-string handles the conversion for you — most Pythonistas prefer the f-string.",
    },
    {
      id: "s2e7",
      type: "fix",
      title: "Pirate Payday",
      prompt: "<p>Splitting 7 gold coins between 2 pirates — whole coins only! It should print:</p><pre class=\"code-block\">Each pirate gets 3 coins\n1 coin left over</pre><p>…but something's off with the math.</p>",
      code: 'coins = 7\npirates = 2\neach = coins / pirates\nleft = coins % pirates\nprint(f"Each pirate gets {each} coins")\nprint(f"{left} coin left over")',
      solution: 'coins = 7\npirates = 2\neach = coins // pirates\nleft = coins % pirates\nprint(f"Each pirate gets {each} coins")\nprint(f"{left} coin left over")',
      expectedOutput: "Each pirate gets 3 coins\n1 coin left over",
      hints: [
        "Run it — pirates are getting 3.5 coins. You can't cut a gold coin in half!",
        "Which division operator keeps only the <em>whole</em> part?",
        "Change <code>/</code> to <code>//</code> on the <code>each</code> line.",
      ],
      explain: "<code>/</code> always produces a float (3.5). Floor division <code>//</code> gives the whole-number share, and <code>%</code> was already correctly grabbing the remainder.",
    },
    {
      id: "s2e8",
      type: "code",
      boss: true,
      title: "The Potion Shop Register",
      prompt:
        "<p>Build the shop's checkout program! The test will send <strong>two lines of input</strong>: first <code>3</code> (number of potions, a whole number), then <code>2.5</code> (price of one potion in gold).</p>" +
        "<p>Read both with plain <code>input()</code> (no prompt text inside), convert them, and print <strong>exactly</strong>:</p>" +
        '<pre class="code-block">You bought 3 potions\nTotal: 7.50 gold</pre>' +
        "<p>The total must always show 2 decimals — remember <code>:.2f</code>.</p>",
      starter: "# Read the two inputs (count, then price)\n\n# Compute and print the receipt\n",
      solution: 'count = int(input())\nprice = float(input())\ntotal = count * price\nprint(f"You bought {count} potions")\nprint(f"Total: {total:.2f} gold")',
      expectedOutput: "You bought 3 potions\nTotal: 7.50 gold",
      stdin: ["3", "2.5"],
      hints: [
        "Two inputs, two conversions: the count is an <code>int</code>, the price is a <code>float</code>.",
        "Total = count × price. For the 2-decimal display, use an f-string with <code>{total:.2f}</code>.",
        "Skeleton: <code>count = int(input())</code>, <code>price = float(input())</code>, <code>total = count * price</code>, then two f-string prints.",
      ],
      explain: "This is the full Stage 2 toolkit: input() returns strings, int()/float() convert them, * does the math, and <code>:.2f</code> formats money properly. 3 × 2.5 = 7.5, displayed as 7.50.",
    },
  ],

  quiz: {
    questions: [
      {
        prompt: "What does this print?",
        code: "print(9 // 2)",
        options: ["4.5", "4", "5", "1"],
        answerIndex: 1,
        explain: "// is floor division: how many whole 2s fit in 9? Four.",
      },
      {
        prompt: "What does this print?",
        code: "print(10 % 3)",
        options: ["3", "3.33", "1", "0"],
        answerIndex: 2,
        explain: "% gives the remainder: 10 = 3×3 + 1.",
      },
      {
        prompt: "What is the result of 8 / 2?",
        options: ["4", "4.0", '"4"', "an error"],
        answerIndex: 1,
        explain: "True division / always returns a float, even when it divides evenly.",
      },
      {
        prompt: "The user types 5. What happens?",
        code: "n = input()\nprint(n + 1)",
        options: ["Prints 6", "Prints 51", "TypeError", "Prints 5 1"],
        answerIndex: 2,
        explain: "input() returns the string \"5\"; string + int is a TypeError. Convert with int() first.",
      },
      {
        prompt: "Which shortcut adds 5 to score?",
        options: ["score =+ 5", "score += 5", "score + 5", "score ++ 5"],
        answerIndex: 1,
        explain: "score += 5 means score = score + 5. (score =+ 5 actually assigns positive 5 — sneaky!)",
      },
    ],
  },
});
