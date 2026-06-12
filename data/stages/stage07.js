// Stage 7: Function Forge — def, parameters, return vs print, defaults, scope, composition
window.PYQUEST_STAGES = window.PYQUEST_STAGES || [];
window.PYQUEST_STAGES.push({
  id: "stage07",
  number: 7,
  title: "Function Forge",
  topic: "Functions",
  icon: "⚒️",
  tagline: "Forge reusable spells you can cast again and again.",

  lesson: {
    pages: [
      {
        title: "Forging your first spell",
        html:
          "<p>So far you've written code that runs once, top to bottom. A <strong>function</strong> is a named, reusable chunk of code — forge it once, cast it as many times as you like.</p>" +
          "<p>You create one with <code>def</code>, a name, parentheses, and a colon. The indented lines below are the function's <strong>body</strong>. Names in the parentheses are <strong>parameters</strong> — slots that get filled each time you call it.</p>" +
          "<p>Two big rules: the body does <em>nothing</em> until you call the function with <code>name(...)</code>, and the value you pass (the <strong>argument</strong>) lands in the parameter.</p>",
        code: 'def greet(name):\n    print(f"Hail, {name} the brave!")\n\ngreet("Ada")\ngreet("Luna")',
      },
      {
        title: "return vs print — the big one",
        html:
          "<p>This trips up <em>every</em> apprentice, so read twice:</p>" +
          "<ul><li><code>print()</code> <strong>shows</strong> a value on the screen, then it's gone.</li>" +
          "<li><code>return</code> <strong>hands a value back</strong> to whoever called the function, so the rest of your program can use it.</li></ul>" +
          "<p>A function with no <code>return</code> secretly returns <code>None</code> — Python's word for \"nothing\". And <code>return</code> immediately ends the function: nothing after it runs.</p>",
        code: 'def double(n):\n    return n * 2\n\nresult = double(5)\nprint(result)\nprint(double(result))',
      },
      {
        title: "Many parameters & default values",
        html:
          "<p>A function can take several parameters — just separate them with commas. Arguments fill the slots in order: first argument goes to the first parameter, and so on.</p>" +
          "<p>You can also give a parameter a <strong>default value</strong> with <code>=</code> in the <code>def</code> line. If the caller skips that argument, the default kicks in; if they provide one, it overrides the default.</p>",
        code: 'def attack(target, power=10):\n    print(f"You strike the {target} for {power} damage!")\n\nattack("goblin")\nattack("dragon", 50)',
      },
      {
        title: "Local scope: what happens in the forge…",
        html:
          "<p>…stays in the forge. Variables created <em>inside</em> a function (including its parameters) are <strong>local</strong> — they exist only while the function runs, then vanish.</p>" +
          "<p>That's a feature! Functions can use any variable names they like without trampling the rest of your program. Try to read a local variable from outside and Python raises a <code>NameError</code>.</p>" +
          "<p>In the demo, the <code>potion</code> inside <code>brew()</code> is a completely different box from the <code>potion</code> outside.</p>",
        code: 'potion = "blue"\n\ndef brew():\n    potion = "red"\n    print("Inside the forge:", potion)\n\nbrew()\nprint("Outside:", potion)',
      },
      {
        title: "Functions calling functions",
        html:
          "<p>Real power: a function can call other functions and build on their returned values. Small, focused functions snap together like enchanted bricks.</p>" +
          "<p>The best bricks are <strong>pure functions</strong>: given the same inputs they always return the same output, and they don't print or touch anything outside themselves. Pure functions are easy to test, reuse, and trust.</p>",
        code: 'def double(n):\n    return n * 2\n\ndef quadruple(n):\n    return double(double(n))\n\nprint(quadruple(5))',
      },
    ],
  },

  exercises: [
    {
      id: "s7e1",
      type: "predict",
      title: "The Sleeping Spell",
      prompt: "<p>Remember: <code>def</code> only <em>forges</em> the spell — nothing runs until it's called. What does this print, in what order?</p>",
      code: 'def cheer(name):\n    print(f"Go {name}, go!")\n\nprint("Crowd ready")\ncheer("Pixel")\ncheer("Rune")',
      expectedOutput: "Crowd ready\nGo Pixel, go!\nGo Rune, go!",
      hints: [
        "Python reads the <code>def</code> block but doesn't run its body yet.",
        "Execution order: the <code>def</code> is skipped over, then the three bottom lines run top to bottom.",
        "First <code>Crowd ready</code>, then the function body runs twice — once with <code>Pixel</code>, once with <code>Rune</code>.",
      ],
      explain: "Defining a function stores it; only a call like <code>cheer(\"Pixel\")</code> runs the body. So the plain <code>print</code> fires first, then each call fills <code>name</code> with a different argument.",
    },
    {
      id: "s7e2",
      type: "predict",
      title: "The Whisper and the Echo",
      prompt: "<p>One function <strong>prints</strong>, the other <strong>returns</strong>. Trace carefully — what are the three lines of output?</p>",
      code: 'def whisper(word):\n    print(word)\n\ndef echo(word):\n    return word\n\nresult = whisper("hi")\nprint(result)\nprint(echo("hi"))',
      expectedOutput: "hi\nNone\nhi",
      hints: [
        "A function with no <code>return</code> still returns something… a very empty something.",
        "<code>whisper(\"hi\")</code> prints <code>hi</code> itself, but hands back <code>None</code> — that's what lands in <code>result</code>.",
        "Line 1: whisper prints <code>hi</code>. Line 2: printing <code>result</code> shows <code>None</code>. Line 3: <code>echo</code> returns <code>\"hi\"</code> and print shows it.",
      ],
      explain: "<code>whisper</code> shows <code>hi</code> on screen but returns <code>None</code>, so <code>result</code> is <code>None</code>. <code>echo</code> returns the value, which <code>print</code> then displays. Printing and returning are different jobs!",
    },
    {
      id: "s7e3",
      type: "mcq",
      title: "Escape from the Forge",
      prompt: "<p>What happens when this code runs?</p>",
      code: "def cast():\n    mana = 50\n\ncast()\nprint(mana)",
      options: ["Prints 50", "Prints None", "NameError: mana is not defined", "Prints 0"],
      answerIndex: 2,
      hints: [
        "Where was <code>mana</code> created — inside or outside the function?",
        "Variables made inside a function are <em>local</em>: they vanish when the function ends.",
        "By the time <code>print(mana)</code> runs, <code>mana</code> no longer exists anywhere — Python can't find the name.",
      ],
      explain: "<code>mana</code> is local to <code>cast()</code>. It's created when the function runs and destroyed when it returns, so the outside <code>print</code> raises a <code>NameError</code>. To get a value out of a function, <code>return</code> it.",
    },
    {
      id: "s7e4",
      type: "parsons",
      title: "Bricks of Power",
      prompt: "<p>Assemble a program where <code>quadruple</code> uses <code>double</code> twice, then prints <code>12</code>. One block is a decoy!</p>",
      solutionLines: [
        "def double(n):",
        "    return n * 2",
        "def quadruple(n):",
        "    return double(double(n))",
        "print(quadruple(3))",
      ],
      distractors: ["    return double(n)"],
      expectedOutput: "12",
      hints: [
        "Each <code>def</code> line needs its indented <code>return</code> right below it.",
        "Quadrupling means doubling the result of a double: feed <code>double(n)</code> back into <code>double</code>.",
        "Define <code>double</code> first, then <code>quadruple</code> with <code>double(double(n))</code>, then print <code>quadruple(3)</code>.",
      ],
      explain: "Functions can call other functions: <code>double(3)</code> returns 6, and <code>double(6)</code> returns 12. The decoy only doubles once — that would print 6, not 12.",
    },
    {
      id: "s7e5",
      type: "fill",
      title: "The Optional Title",
      prompt: "<p>Fill the blanks so the greeter has a <strong>default</strong> title of <code>\"Adventurer\"</code>, and the second call overrides it. It must print:</p><pre class=\"code-block\">Welcome, Adventurer Mira!\nWelcome, Captain Bram!</pre>",
      code: 'def greet(name, title{{1}}"Adventurer"):\n    print(f"Welcome, {title} {name}!")\n\ngreet("Mira")\ngreet("Bram", {{2}})',
      blanks: [
        { id: 1, answer: "=", placeholder: "one symbol" },
        { id: 2, answer: '"Captain"', placeholder: "an argument" },
      ],
      expectedOutput: "Welcome, Adventurer Mira!\nWelcome, Captain Bram!",
      hints: [
        "A default value is attached to a parameter right in the <code>def</code> line.",
        "Blank 1 is the symbol that assigns a default. Blank 2 is the value that should replace it for Bram.",
        "Blank 1: <code>=</code>. Blank 2: the string <code>\"Captain\"</code> — quotes included.",
      ],
      explain: "<code>title=\"Adventurer\"</code> makes the second argument optional. <code>greet(\"Mira\")</code> uses the default; <code>greet(\"Bram\", \"Captain\")</code> overrides it with the passed value.",
    },
    {
      id: "s7e6",
      type: "fix",
      title: "The Hollow Spell",
      prompt: "<p>This crashes with a <code>TypeError</code> — the function <em>shows</em> the doubled gold but never <em>hands it back</em>. Fix it so the program prints <code>25</code>.</p>",
      code: "def double(n):\n    print(n * 2)\n\nresult = double(10)\nprint(result + 5)",
      solution: "def double(n):\n    return n * 2\n\nresult = double(10)\nprint(result + 5)",
      expectedOutput: "25",
      hints: [
        "Run it in your head: what value actually lands in <code>result</code>?",
        "A function that only prints returns <code>None</code> — and <code>None + 5</code> is a TypeError.",
        "Swap the <code>print</code> inside the function for <code>return</code>, so the caller receives 20.",
      ],
      explain: "Printing inside the function sends 20 to the screen, not to the caller — so <code>result</code> was <code>None</code>. With <code>return n * 2</code>, the value flows back, and 20 + 5 = 25. This is THE classic function bug.",
    },
    {
      id: "s7e7",
      type: "code",
      title: "The Quartermaster's Share",
      prompt:
        "<p>Write a <strong>pure function</strong> <code>treasure_split(coins, pirates)</code> that <strong>returns</strong> (not prints!) how many <em>whole</em> coins each pirate gets.</p>" +
        "<p>Your function will be tested by calling it — for example <code>treasure_split(10, 2)</code> must return <code>5</code>, and <code>treasure_split(7, 2)</code> must return <code>3</code>.</p>",
      starter: "def treasure_split(coins, pirates):\n    # return the whole coins each pirate gets\n",
      solution: "def treasure_split(coins, pirates):\n    return coins // pirates",
      tests: [
        { expr: "treasure_split(10, 2)", expected: "5" },
        { expr: "treasure_split(7, 2)", expected: "3" },
        { expr: "treasure_split(9, 4)", expected: "2" },
        { expr: "treasure_split(0, 5)", expected: "0" },
      ],
      hints: [
        "Whole coins only — which division operator from Stage 2 chops off the decimal?",
        "Compute <code>coins // pirates</code> and make sure you <code>return</code> it, don't print it.",
        "The whole body is one line: <code>return coins // pirates</code>.",
      ],
      explain: "Floor division <code>//</code> gives the whole-number share, and <code>return</code> hands it to the caller. Because it's pure — same inputs, same answer, no printing — the tests can call it and check the result directly.",
    },
    {
      id: "s7e8",
      type: "code",
      boss: true,
      title: "The Potion Shop Ledger",
      prompt:
        "<p>The shopkeeper needs a pricing function! Write <code>potion_cost(quantity, price, member=False)</code> that <strong>returns</strong> the total cost in gold:</p>" +
        "<ul><li>Base cost is <code>quantity * price</code>.</li>" +
        "<li>Guild <strong>members</strong> get <code>2</code> gold off <em>each</em> potion.</li>" +
        "<li>The cost can never drop below <code>0</code> — generosity has limits.</li>" +
        "<li><code>member</code> must default to <code>False</code> so regular shoppers can skip it.</li></ul>" +
        "<p>Examples the tests will check: <code>potion_cost(3, 10)</code> → <code>30</code>, <code>potion_cost(3, 10, True)</code> → <code>24</code>.</p>",
      starter: "def potion_cost(quantity, price, member=False):\n    # your code here\n",
      solution: "def potion_cost(quantity, price, member=False):\n    total = quantity * price\n    if member:\n        total = total - 2 * quantity\n    if total < 0:\n        total = 0\n    return total",
      tests: [
        { expr: "potion_cost(3, 10)", expected: "30" },
        { expr: "potion_cost(3, 10, True)", expected: "24" },
        { expr: "potion_cost(2, 6, True)", expected: "8" },
        { expr: "potion_cost(4, 1, True)", expected: "0" },
      ],
      hints: [
        "Start with <code>total = quantity * price</code>, then adjust it only <code>if member:</code> is true.",
        "The member discount is <code>2 * quantity</code> gold off the total. Afterwards, check whether the total went negative.",
        "Skeleton: compute <code>total</code>; <code>if member: total = total - 2 * quantity</code>; <code>if total &lt; 0: total = 0</code>; finally <code>return total</code>.",
      ],
      explain: "This boss forges everything together: multiple parameters do the math, the default lets callers omit <code>member</code>, conditionals apply the discount and the floor, and <code>return</code> delivers the answer. The edge case — 4 cheap potions where the discount exceeds the price — is exactly the kind of trap pure functions make easy to test.",
    },
  ],

  quiz: {
    questions: [
      {
        prompt: "Which keyword forges (defines) a new function?",
        options: ["func", "def", "function", "make"],
        answerIndex: 1,
        explain: "def starts a function definition: def name(parameters):",
      },
      {
        prompt: "A function with no return statement returns…",
        options: ["0", "its last printed value", "None", "an error"],
        answerIndex: 2,
        explain: "No return means the function hands back None — Python's value for “nothing”.",
      },
      {
        prompt: "What does this print?",
        code: "def add(a, b=1):\n    return a + b\n\nprint(add(4))",
        options: ["4", "5", "None", "an error"],
        answerIndex: 1,
        explain: "b falls back to its default of 1, so add(4) returns 4 + 1 = 5.",
      },
      {
        prompt: "What happens here?",
        code: "def boost():\n    power = 99\n\nboost()\nprint(power)",
        options: ["Prints 99", "Prints None", "NameError", "Prints 0"],
        answerIndex: 2,
        explain: "power is local to boost() and vanishes when the function ends — printing it outside is a NameError.",
      },
      {
        prompt: "What does this print?",
        code: "def triple(n):\n    return n * 3\n\nprint(triple(triple(2)))",
        options: ["6", "12", "18", "9"],
        answerIndex: 2,
        explain: "Inside out: triple(2) returns 6, then triple(6) returns 18.",
      },
    ],
  },
});
