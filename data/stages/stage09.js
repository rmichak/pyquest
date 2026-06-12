// Stage 9: Crash Course — try/except, specific exceptions, retry loops, raise, files
window.PYQUEST_STAGES = window.PYQUEST_STAGES || [];
window.PYQUEST_STAGES.push({
  id: "stage09",
  number: 9,
  title: "Crash Course",
  topic: "Errors & Files",
  icon: "🛡️",
  tagline: "Crash-proof your code and leave a paper trail.",

  lesson: {
    pages: [
      {
        title: "When code crashes",
        html:
          "<p>Sooner or later, every program meets something it can't handle — bad input, a missing file, division by zero. Python responds by raising an <strong>exception</strong>, and if nobody deals with it, the program dies on the spot.</p>" +
          "<p>Your shield is <code>try</code>/<code>except</code>. Put the risky code inside the <code>try</code> block; if an exception fires, Python jumps straight to the <code>except</code> block instead of crashing.</p>" +
          "<p>Notice in the demo: the line <code>print(\"Converted!\")</code> never runs, because the explosion happens on the line above it. After the <code>except</code> block, the program carries on as if nothing happened.</p>",
        code: 'try:\n    number = int("dragon")\n    print("Converted!")\nexcept ValueError:\n    print("That was not a number.")\nprint("The program survives!")',
      },
      {
        title: "Name your enemy",
        html:
          "<p>Exceptions have names, and you should catch them <strong>by name</strong>:</p>" +
          "<ul><li><code>ValueError</code> — a conversion went wrong, like <code>int(\"abc\")</code>.</li>" +
          "<li><code>ZeroDivisionError</code> — you divided by zero.</li>" +
          "<li><code>KeyError</code> — a dictionary doesn't have that key.</li>" +
          "<li><code>IndexError</code> — a list doesn't have that position.</li></ul>" +
          "<p>A bare <code>except:</code> with no name catches <em>everything</em> — including typos and real bugs you'd want to know about. Naming the exception means you only catch the failure you planned for.</p>",
        code: 'loot = {"sword": 1}\ntry:\n    print(loot["shield"])\nexcept KeyError:\n    print("No shield in the loot!")\ntry:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print("The universe says no.")',
      },
      {
        title: "The retry loop",
        html:
          "<p>Users type nonsense. The classic defense is the <strong>retry loop</strong>: <code>while True</code> keeps asking, <code>try</code> attempts the conversion, <code>break</code> escapes once it works, and <code>except ValueError</code> scolds gently and loops again.</p>" +
          "<p>This pattern shows up in real programs constantly — memorize its shape. In the demo, the test sends <code>abc</code> first (rejected) and then <code>42</code> (accepted).</p>",
        code: 'print("Pick a number:")\nwhile True:\n    try:\n        n = int(input())\n        break\n    except ValueError:\n        print("Try again with digits!")\nprint(f"You picked {n}.")',
        stdin: ["abc", "42"],
      },
      {
        title: "Raising your own alarms",
        html:
          "<p>You can throw exceptions yourself with <code>raise</code>. It's how your code says “stop — this value makes no sense” instead of quietly doing something wrong.</p>" +
          "<p>Give it a message so future-you knows what went wrong: <code>raise ValueError(\"hp cannot be negative\")</code>.</p>" +
          "<p>And here's a neat trick: <code>except ValueError as e</code> captures the exception in a variable, so you can print its message.</p>",
        code: 'def open_chest(key):\n    if key != "gold":\n        raise ValueError("wrong key: " + key)\n    return "Treasure!"\n\ntry:\n    print(open_chest("gold"))\n    print(open_chest("rusty"))\nexcept ValueError as e:\n    print(f"Trap! {e}")',
      },
      {
        title: "Files: write it down",
        html:
          "<p>Programs can leave a paper trail with files. The safe way to open one is <code>with open(...) as f:</code> — the <code>with</code> block closes the file for you automatically, even if something crashes inside.</p>" +
          "<ul><li><code>open(\"log.txt\", \"w\")</code> — open for <strong>w</strong>riting (creates the file, or wipes it if it exists). Use <code>f.write(\"text\\n\")</code> — note that <em>you</em> add the <code>\\n</code>.</li>" +
          "<li><code>open(\"log.txt\")</code> — open for reading. Loop <code>for line in f:</code> to read line by line.</li></ul>" +
          "<p>Each line you read still carries its invisible <code>\\n</code> at the end — clean it off with <code>line.strip()</code>.</p>",
        code: 'with open("journal.txt", "w") as f:\n    f.write("Day 1: found a map\\n")\n    f.write("Day 2: lost the map\\n")\nwith open("journal.txt") as f:\n    for line in f:\n        print(line.strip())',
      },
    ],
  },

  exercises: [
    {
      id: "s9e1",
      type: "predict",
      title: "The Shopkeeper's Shield",
      prompt: "<p>The shopkeeper guards against greedy customers. Trace the code: what prints? (Remember — once an exception fires, the rest of the <code>try</code> block is skipped.)</p>",
      code: 'items = ["sword", "shield"]\ntry:\n    print(items[0])\n    print(items[5])\n    print("done")\nexcept IndexError:\n    print("No such item!")\nprint("Shop closed.")',
      expectedOutput: "sword\nNo such item!\nShop closed.",
      hints: [
        "The list has positions 0 and 1. What happens when you ask for position 5?",
        "When <code>items[5]</code> raises <code>IndexError</code>, Python abandons the rest of the <code>try</code> block and jumps to <code>except</code>.",
        "Three lines print: <code>items[0]</code> succeeds, the except message fires, and the final print always runs.",
      ],
      explain: "<code>items[0]</code> prints fine, but <code>items[5]</code> raises <code>IndexError</code> — so <code>print(\"done\")</code> is skipped, the <code>except</code> block runs, and the program continues normally afterwards.",
    },
    {
      id: "s9e2",
      type: "predict",
      title: "The Alarm Bell",
      prompt: "<p>This healer refuses nonsense. Trace carefully — what does it print?</p>",
      code: 'def set_hp(hp):\n    if hp < 0:\n        raise ValueError("hp cannot be negative")\n    print(f"HP set to {hp}")\n\ntry:\n    set_hp(50)\n    set_hp(-10)\nexcept ValueError as e:\n    print(f"Error: {e}")',
      expectedOutput: "HP set to 50\nError: hp cannot be negative",
      hints: [
        "The first call <code>set_hp(50)</code> is perfectly legal — what does it print?",
        "<code>raise</code> throws a <code>ValueError</code> that travels up and lands in the <code>except</code> block.",
        "<code>as e</code> captures the exception, and printing it shows the message that was passed to <code>raise</code>.",
      ],
      explain: "<code>set_hp(50)</code> prints normally. <code>set_hp(-10)</code> hits the <code>raise</code>, which jumps control to the <code>except</code> block, where <code>e</code> holds the message <code>hp cannot be negative</code>.",
    },
    {
      id: "s9e3",
      type: "mcq",
      title: "The Overeager Shield",
      prompt: "<p>A teammate guards a conversion like this. Why do experienced Pythonistas avoid the bare <code>except:</code>?</p>",
      code: 'try:\n    coins = int(text)\nexcept:\n    print("Bad input!")',
      options: [
        "It is a SyntaxError — Python requires a name after except",
        "It runs slower than naming the exception",
        "It catches every error — even typos and real bugs you'd want to see",
        "It only works inside functions",
      ],
      answerIndex: 2,
      hints: [
        "The code is legal Python and speed isn't the issue. Think about <em>what</em> it catches.",
        "Imagine you misspelled <code>text</code> as <code>txet</code> — a <code>NameError</code>. What would this code print?",
        "A bare except swallows <em>everything</em>, so genuine bugs get disguised as 'Bad input!'.",
      ],
      explain: "A bare <code>except:</code> catches <em>every</em> exception, including <code>NameError</code> from a typo or a real bug — and silently mislabels it. Catch only the exception you expect, like <code>except ValueError:</code>.",
    },
    {
      id: "s9e4",
      type: "parsons",
      title: "The Quest Board",
      prompt: "<p>Arrange the blocks into a program that writes two quests to a file, then reads them back and prints:</p><pre class=\"code-block\">Find the gem\nReturn home</pre><p>One block is a decoy!</p>",
      solutionLines: [
        'with open("quest.txt", "w") as f:',
        '    f.write("Find the gem\\n")',
        '    f.write("Return home\\n")',
        'with open("quest.txt") as f:',
        "    for line in f:",
        "        print(line.strip())",
      ],
      distractors: ["        print(line)"],
      expectedOutput: "Find the gem\nReturn home",
      hints: [
        "The file must be <em>written</em> before it can be <em>read</em> — the \"w\" open comes first.",
        "Each line read from a file still ends in an invisible <code>\\n</code>. Which decoy would print blank lines between quests?",
        "Order: open with \"w\", two writes, open for reading, loop the lines, print each one <code>.strip()</code>-ed.",
      ],
      explain: "<code>\"w\"</code> mode creates the file and <code>f.write</code> fills it. Reading with <code>for line in f</code> hands you each line with its <code>\\n</code> still attached — <code>strip()</code> removes it. The decoy <code>print(line)</code> would add an empty line after each quest.",
    },
    {
      id: "s9e5",
      type: "fill",
      title: "The Stubborn Gatekeeper",
      prompt: "<p>The gatekeeper keeps asking until it gets a real number. The test will type <code>abc</code> first, then <code>12</code>. Fill the blanks so bad input is rejected and the program prints:</p><pre class=\"code-block\">How many potions?\nNumbers only! Try again.\nBrewing 12 potions.</pre>",
      code: 'print("How many potions?")\nwhile True:\n    try:\n        count = {{1}}(input())\n        {{2}}\n    except {{3}}:\n        print("Numbers only! Try again.")\nprint(f"Brewing {count} potions.")',
      blanks: [
        { id: 1, answer: "int", placeholder: "convert!" },
        { id: 2, answer: "break", placeholder: "escape the loop" },
        { id: 3, answer: "ValueError", placeholder: "which exception?" },
      ],
      expectedOutput: "How many potions?\nNumbers only! Try again.\nBrewing 12 potions.",
      stdin: ["abc", "12"],
      hints: [
        "The input must become a whole number before you can brew with it.",
        "Once the conversion <em>succeeds</em>, you need a keyword that escapes the <code>while True</code> loop.",
        "Blank 1: <code>int</code>. Blank 2: <code>break</code>. Blank 3: the exception <code>int(\"abc\")</code> raises — <code>ValueError</code>.",
      ],
      explain: "This is the classic retry loop: <code>int(\"abc\")</code> raises <code>ValueError</code>, the except block scolds and loops again; <code>int(\"12\")</code> succeeds, so <code>break</code> escapes and the program moves on with a valid <code>count</code>.",
    },
    {
      id: "s9e6",
      type: "fix",
      title: "Wrong Shield, Wrong Monster",
      prompt: "<p>This code still crashes even though it has a <code>try</code>/<code>except</code>! Fix it so it prints <code>That is not a number!</code></p>",
      code: 'gold = "lots"\ntry:\n    coins = int(gold)\n    print(coins)\nexcept ZeroDivisionError:\n    print("That is not a number!")',
      solution: 'gold = "lots"\ntry:\n    coins = int(gold)\n    print(coins)\nexcept ValueError:\n    print("That is not a number!")',
      expectedOutput: "That is not a number!",
      hints: [
        "Run it in your head: <code>int(\"lots\")</code> definitely fails — but is anything dividing by zero here?",
        "An <code>except</code> only catches the exception it names. The shield must match the monster.",
        "<code>int()</code> on a non-numeric string raises <code>ValueError</code> — change the exception name in the <code>except</code> line.",
      ],
      explain: "<code>int(\"lots\")</code> raises <code>ValueError</code>, but the code only catches <code>ZeroDivisionError</code> — so the exception sails right past the shield. Naming the right exception is the whole game.",
    },
    {
      id: "s9e7",
      type: "fix",
      title: "The Double-Spaced Diary",
      prompt: "<p>This to-do printer works… but every task comes out with a blank line after it. Fix it so it prints exactly:</p><pre class=\"code-block\">TODO: buy rope\nTODO: feed dragon</pre>",
      code: 'with open("notes.txt", "w") as f:\n    f.write("buy rope\\n")\n    f.write("feed dragon\\n")\nwith open("notes.txt") as f:\n    for line in f:\n        print("TODO: " + line)',
      solution: 'with open("notes.txt", "w") as f:\n    f.write("buy rope\\n")\n    f.write("feed dragon\\n")\nwith open("notes.txt") as f:\n    for line in f:\n        print("TODO: " + line.strip())',
      expectedOutput: "TODO: buy rope\nTODO: feed dragon",
      hints: [
        "Each <code>line</code> from the file ends with an invisible character — and then <code>print</code> adds its own newline too.",
        "You need to clean the <code>\\n</code> off the end of each line before printing.",
        "Call <code>.strip()</code> on <code>line</code> in the print statement.",
      ],
      explain: "Lines read from a file keep their trailing <code>\\n</code>, and <code>print</code> adds another — hence the double spacing. <code>line.strip()</code> trims the whitespace off both ends, so each task prints on exactly one line.",
    },
    {
      id: "s9e8",
      type: "code",
      boss: true,
      title: "The Crash-Proof Divider",
      prompt:
        "<p>Boss fight! Build a divider that simply <em>cannot</em> be crashed. The test will send <strong>four lines of input</strong>: <code>8</code>, then <code>abc</code>, then <code>0</code>, then <code>2</code>.</p>" +
        "<ul><li>Read the first number with <code>int(input())</code> — it's always valid.</li>" +
        "<li>Then loop: read a second number and divide first / second.</li>" +
        "<li>If the input isn't a number, print <code>Not a number!</code> and ask again.</li>" +
        "<li>If it's zero, print <code>Cannot divide by zero!</code> and ask again.</li>" +
        "<li>On success, print <code>Result: 4.0</code> (an f-string with the division) and stop.</li></ul>" +
        "<p>Expected output:</p><pre class=\"code-block\">Not a number!\nCannot divide by zero!\nResult: 4.0</pre>",
      starter: "# Read the first number (always valid)\n\n# Loop: read the second number, divide, handle both failures\n",
      solution: 'a = int(input())\nwhile True:\n    try:\n        b = int(input())\n        print(f"Result: {a / b}")\n        break\n    except ValueError:\n        print("Not a number!")\n    except ZeroDivisionError:\n        print("Cannot divide by zero!")',
      expectedOutput: "Not a number!\nCannot divide by zero!\nResult: 4.0",
      stdin: ["8", "abc", "0", "2"],
      hints: [
        "It's the retry loop pattern: <code>while True</code>, <code>try</code>, <code>break</code> on success — but with <em>two</em> except blocks.",
        "Put both <code>int(input())</code> and the division inside the <code>try</code>: bad text raises <code>ValueError</code>, zero raises <code>ZeroDivisionError</code>. One try block can have several excepts.",
        "Skeleton: <code>a = int(input())</code>, then <code>while True:</code> / <code>try:</code> read <code>b</code>, <code>print(f\"Result: {a / b}\")</code>, <code>break</code> — then <code>except ValueError:</code> and <code>except ZeroDivisionError:</code> each printing their message.",
      ],
      explain: "One <code>try</code> can wear two shields: <code>int(\"abc\")</code> raises <code>ValueError</code>, <code>8 / 0</code> raises <code>ZeroDivisionError</code>, and each is caught by its own except block while the loop keeps retrying. Only a clean division reaches <code>break</code>. That's production-grade input handling!",
    },
  ],

  quiz: {
    questions: [
      {
        prompt: "Which exception does this raise?",
        code: 'int("ten")',
        options: ["TypeError", "ValueError", "KeyError", "ZeroDivisionError"],
        answerIndex: 1,
        explain: "int() on a string that isn't numeric raises ValueError — the value is wrong, not the type.",
      },
      {
        prompt: "Which exception does this raise?",
        code: 'loot = {"sword": 1}\nprint(loot["shield"])',
        options: ["IndexError", "NameError", "KeyError", "ValueError"],
        answerIndex: 2,
        explain: "Asking a dictionary for a key it doesn't have raises KeyError.",
      },
      {
        prompt: "Why is a bare except: discouraged?",
        options: [
          "It is a SyntaxError",
          "It catches every error, hiding real bugs",
          "It can only be used once per file",
          "It makes the try block slower",
        ],
        answerIndex: 1,
        explain: "A bare except swallows everything — including typos and genuine bugs — so failures get silently mislabeled.",
      },
      {
        prompt: 'What does open("log.txt", "w") do?',
        options: [
          "Opens the file for reading only",
          "Appends to the end of the file",
          "Creates the file (or wipes it) for writing",
          "Raises an error if the file doesn't exist",
        ],
        answerIndex: 2,
        explain: '"w" mode opens for writing: it creates the file if missing, and erases it if it already exists.',
      },
      {
        prompt: "What does this print?",
        code: 'print("  hello\\n".strip())',
        options: ["  hello", "hello", "  hello (then a blank line)", "an error"],
        answerIndex: 1,
        explain: "strip() removes whitespace — spaces and newlines — from both ends of the string.",
      },
    ],
  },
});
