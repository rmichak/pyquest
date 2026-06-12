// Stage 1: First Words — print, strings, variables, f-strings
window.PYQUEST_STAGES = window.PYQUEST_STAGES || [];
window.PYQUEST_STAGES.push({
  id: "stage01",
  number: 1,
  title: "First Words",
  topic: "Output, Strings & Variables",
  icon: "🗣️",
  tagline: "Teach Python to speak.",

  lesson: {
    pages: [
      {
        title: "Welcome, adventurer!",
        html:
          "<p>Every Python program you'll ever write does one thing at its core: it tells the computer <strong>exactly</strong> what to do, one line at a time.</p>" +
          "<p>Your first spell is <code>print()</code> — it makes Python display something on the screen. Whatever you put between the parentheses gets printed.</p>" +
          "<p>Try running the code below — yes, really, press the button! This is real Python running in your browser.</p>",
        code: 'print("Hello, world!")\nprint("I am learning Python!")',
      },
      {
        title: "Strings: text in quotes",
        html:
          "<p>Text in Python is called a <strong>string</strong>, and it always travels inside quotes. Single <code>'hi'</code> or double <code>\"hi\"</code> — both work, just be consistent.</p>" +
          "<p>Forget a quote and Python panics with a <code>SyntaxError</code>. The quotes are how Python knows where your text starts and ends.</p>" +
          "<p>You can glue strings together with <code>+</code> (called <em>concatenation</em>) and a string knows special characters like <code>\\n</code>, which means “start a new line”.</p>",
        code: 'print("Py" + "Quest")\nprint("Line one\\nLine two")',
      },
      {
        title: "Variables: labeled boxes",
        html:
          "<p>A <strong>variable</strong> is a name that holds a value — like a labeled box you can put stuff in.</p>" +
          "<p>You create one with <code>=</code> (the <em>assignment</em> operator): <code>hero = \"Ada\"</code>. From then on, writing <code>hero</code> means the value inside the box.</p>" +
          "<ul><li>Names can use letters, numbers and underscores, but can't start with a number: <code>player_one</code> ✔, <code>1player</code> ✘.</li>" +
          "<li>Capitalization matters! <code>Hero</code> and <code>hero</code> are different boxes.</li>" +
          "<li>Assigning again replaces what's in the box.</li></ul>",
        code: 'hero = "Ada"\nprint(hero)\nhero = "Grace"\nprint(hero)',
      },
      {
        title: "f-strings: the easy way to mix",
        html:
          "<p>The slickest way to mix variables into text is an <strong>f-string</strong>: put an <code>f</code> right before the opening quote, then drop variables inside curly braces <code>{}</code>.</p>" +
          "<p>One more trick: a line starting with <code>#</code> is a <strong>comment</strong> — a note for humans that Python completely ignores.</p>",
        code: '# This is a comment. Python skips it.\nname = "Luna"\nlevel = 3\nprint(f"{name} reached level {level}!")',
      },
    ],
  },

  exercises: [
    {
      id: "s1e1",
      type: "predict",
      title: "Echoes in the Cave",
      prompt: "<p>Read the code, then type <strong>exactly</strong> what it will print. Each <code>print()</code> makes its own line.</p>",
      code: 'print("Welcome to PyQuest!")\nprint("Your adventure begins...")',
      expectedOutput: "Welcome to PyQuest!\nYour adventure begins...",
      hints: [
        "Each <code>print()</code> outputs one line.",
        "Print shows what's between the quotes — but not the quotes themselves.",
        "Two prints means two lines: first <code>Welcome to PyQuest!</code>, then the second message.",
      ],
      explain: "Each <code>print()</code> call writes its text and then moves to a new line. The quotes mark where the string starts and ends — they're never printed.",
    },
    {
      id: "s1e2",
      type: "predict",
      title: "The Shape-Shifting Box",
      prompt: "<p>Variables can be reassigned, and quotes change everything. What does this print?</p>",
      code: 'hero = "Ada"\nhero = "Grace"\nprint(hero)\nprint("hero")',
      expectedOutput: "Grace\nhero",
      hints: [
        "When you assign a variable twice, the second value replaces the first.",
        "<code>print(hero)</code> without quotes prints what's <em>inside</em> the box. <code>print(\"hero\")</code> with quotes prints the literal text.",
        "Line 1: the latest value of the variable. Line 2: the word in quotes, exactly as written.",
      ],
      explain: "Assignment replaces the old value, so <code>hero</code> holds <code>\"Grace\"</code>. With quotes, <code>\"hero\"</code> is just text — Python doesn't look inside any box.",
    },
    {
      id: "s1e3",
      type: "mcq",
      title: "Name That Box",
      prompt: "<p>Which of these is a <strong>legal</strong> variable name in Python?</p>",
      options: ["2fast", "my-score", "player_one", "my score"],
      answerIndex: 2,
      hints: [
        "Variable names can't start with a number.",
        "Hyphens and spaces aren't allowed in names — Python would read them as math or as two separate things.",
        "Underscores are the legal way to separate words in a name.",
      ],
      explain: "Names may contain letters, digits and underscores, and can't start with a digit. <code>player_one</code> follows all the rules — snake_case is the Python way.",
    },
    {
      id: "s1e4",
      type: "parsons",
      title: "Summon the Familiar",
      prompt: "<p>Arrange the blocks into a program that prints <code>Luna the owl</code>. Careful — one block is a decoy!</p>",
      solutionLines: [
        'name = "Luna"',
        'animal = "owl"',
        'print(name + " the " + animal)',
      ],
      distractors: ['print("name + animal")'],
      expectedOutput: "Luna the owl",
      hints: [
        "Variables must be created <em>before</em> they're used.",
        "To print the values inside variables, don't wrap them in quotes.",
        "Create <code>name</code>, then <code>animal</code>, then print them joined with <code>\" the \"</code>.",
      ],
      explain: "Python runs top to bottom, so both variables must exist before the <code>print</code>. The decoy <code>print(\"name + animal\")</code> would print the literal text, quotes make it a plain string.",
    },
    {
      id: "s1e5",
      type: "fill",
      title: "The Incantation",
      prompt: "<p>Fill in the blanks so the spell announces itself: it should print <code>Casting fireball at power 9000!</code></p>",
      code: '{{1}} = "fireball"\npower = 9000\nprint({{2}}"Casting {spell} at power {power}!")',
      blanks: [
        { id: 1, answer: "spell", placeholder: "variable name" },
        { id: 2, answer: "f", placeholder: "one letter" },
      ],
      expectedOutput: "Casting fireball at power 9000!",
      hints: [
        "Look at what's inside the curly braces in the print line — what variable name does it expect?",
        "Curly braces only work their magic when the string is an f-string.",
        "Blank 1 must match the name used in <code>{spell}</code>; blank 2 is the letter that turns a string into an f-string.",
      ],
      explain: "The f-string needs a variable called <code>spell</code> to exist, and the <code>f</code> prefix is what makes Python replace <code>{spell}</code> and <code>{power}</code> with their values.",
    },
    {
      id: "s1e6",
      type: "fix",
      title: "The Broken Seal",
      prompt: "<p>This greeting crashes with a <code>SyntaxError</code>. Fix it so it prints <code>Hello, adventurer!</code></p>",
      code: 'print("Hello, adventurer!)',
      solution: 'print("Hello, adventurer!")',
      expectedOutput: "Hello, adventurer!",
      hints: [
        "Read the error message — Python says the string never ends.",
        "Every opening quote needs a matching closing quote.",
        "Add the missing <code>\"</code> right before the closing parenthesis.",
      ],
      explain: "The string opened with <code>\"</code> but never closed, so Python read the rest of the line as part of the string. Quotes always come in pairs.",
    },
    {
      id: "s1e7",
      type: "fix",
      title: "The Case of the Wrong Case",
      prompt: "<p>This code crashes with a <code>NameError</code>. Fix it so it prints <code>Pixel</code>.</p>",
      code: 'Hero = "Pixel"\nprint(hero)',
      solution: 'hero = "Pixel"\nprint(hero)',
      expectedOutput: "Pixel",
      hints: [
        "Python says <code>hero</code> is not defined… but didn't we just create it?",
        "Capitalization matters: <code>Hero</code> and <code>hero</code> are two different names.",
        "Make both lines use exactly the same spelling — change one of them to match the other.",
      ],
      explain: "Python is case-sensitive: <code>Hero</code> and <code>hero</code> are completely different variables. Pick one spelling (lowercase is the convention) and stick to it.",
    },
    {
      id: "s1e8",
      type: "code",
      boss: true,
      title: "Forge Your Character Card",
      prompt:
        "<p>Time to prove yourself! Write a program that:</p>" +
        "<ul><li>creates three variables: <code>name</code> with <code>\"Zara\"</code>, <code>role</code> with <code>\"Wizard\"</code>, and <code>level</code> with <code>5</code></li>" +
        "<li>prints this card, using f-strings for the last three lines:</li></ul>" +
        '<pre class="code-block">=== CHARACTER CARD ===\nName: Zara\nRole: Wizard\nLevel: 5</pre>',
      starter: "# 1. Create the three variables\n\n# 2. Print the card (4 lines)\n",
      solution: 'name = "Zara"\nrole = "Wizard"\nlevel = 5\nprint("=== CHARACTER CARD ===")\nprint(f"Name: {name}")\nprint(f"Role: {role}")\nprint(f"Level: {level}")',
      expectedOutput: "=== CHARACTER CARD ===\nName: Zara\nRole: Wizard\nLevel: 5",
      hints: [
        "You need four <code>print()</code> calls — one per line of the card.",
        "An f-string mixes text and a variable: <code>print(f\"Name: {name}\")</code>.",
        "Create the variables first, print the title line as a plain string, then three f-string lines: <code>f\"Name: {name}\"</code>, <code>f\"Role: {role}\"</code>, <code>f\"Level: {level}\"</code>.",
      ],
      explain: "This combines everything from Stage 1: variables hold the data, plain strings print fixed text, and f-strings weave the two together. Welcome to programming — you just wrote a real program.",
    },
  ],

  quiz: {
    questions: [
      {
        prompt: "What does this print?",
        code: 'print("2" + "3")',
        options: ["5", "23", "2 + 3", "an error"],
        answerIndex: 1,
        explain: "Both are strings, so + glues them together: “23”.",
      },
      {
        prompt: "Which line creates a variable called score with the value 10?",
        options: ["score == 10", "10 = score", "score = 10", 'score = "ten"'],
        answerIndex: 2,
        explain: "A single = assigns. The name goes on the left, the value on the right.",
      },
      {
        prompt: "What does Python do with a line that starts with # ?",
        options: ["Prints it", "Ignores it", "Runs it twice", "Raises an error"],
        answerIndex: 1,
        explain: "Lines starting with # are comments — notes for humans, invisible to Python.",
      },
      {
        prompt: "What does this print?",
        code: 'name = "Sam"\nprint(f"Hi {name}")',
        options: ["Hi {name}", "Hi name", "Hi Sam", "f“Hi Sam”"],
        answerIndex: 2,
        explain: "The f prefix makes {name} get replaced with the variable's value.",
      },
      {
        prompt: "Which one causes a SyntaxError?",
        options: ['print("hi")', "print('hi')", 'print("hi\')', 'print("h" + "i")'],
        answerIndex: 2,
        explain: "It opens with a double quote but tries to close with a single quote — the pair must match.",
      },
    ],
  },
});
