// Stage 8: String Sorcery — string methods, slicing, validation, parsing, immutability
window.PYQUEST_STAGES = window.PYQUEST_STAGES || [];
window.PYQUEST_STAGES.push({
  id: "stage08",
  number: 8,
  title: "String Sorcery",
  topic: "String Methods & Slicing",
  icon: "✨",
  tagline: "Bend text to your will with method magic.",

  lesson: {
    pages: [
      {
        title: "Polishing spells",
        html:
          "<p>Every string carries a hidden spellbook of <strong>methods</strong> — you cast them with a dot: <code>text.upper()</code>.</p>" +
          "<ul><li><code>upper()</code> / <code>lower()</code> — SHOUT or whisper.</li>" +
          "<li><code>title()</code> — Capitalizes Each Word.</li>" +
          "<li><code>strip()</code> — trims the messy spaces off both ends.</li></ul>" +
          "<p>Crucial secret: strings are <strong>immutable</strong> — methods never change the original, they conjure a <em>new</em> string. Chain methods or save the result in a variable, or it's lost!</p>",
        code: 'spell = "  fireball  "\nprint(spell.strip())\nprint(spell.strip().upper())\nname = "luna lovegood"\nprint(name.title())',
      },
      {
        title: "Slicing: cut exactly the piece you need",
        html:
          "<p>Square brackets carve up a string. <code>word[0]</code> is the first character (counting starts at 0!), and <code>word[-1]</code> counts from the end — the last character.</p>" +
          "<p>A <strong>slice</strong> grabs a range: <code>word[0:3]</code> takes characters 0, 1, 2 — the stop index is <em>not</em> included. Leave an end open: <code>word[:3]</code> is the first three, <code>word[2:]</code> is everything from index 2 on.</p>" +
          "<p>And the legendary party trick — <code>word[::-1]</code> steps backwards through the whole string, reversing it.</p>",
        code: 'word = "dragonfire"\nprint(word[:3])\nprint(word[-1])\nprint(word[2:])\nprint(word[::-1])',
      },
      {
        title: "Split & join: strings ⇄ lists",
        html:
          "<p><code>split()</code> shatters a string into a <strong>list</strong> of pieces. With no argument it splits on spaces; give it a separator like <code>split(\",\")</code> to cut on commas instead.</p>" +
          "<p><code>join()</code> is the reverse spell, and its grammar surprises everyone: the <em>glue</em> string goes first — <code>\"-\".join(words)</code> welds the list back together with dashes.</p>",
        code: 'quest = "find the lost crown"\nwords = quest.split()\nprint(words)\nprint("-".join(words))\nprint("fire,water,earth".split(","))',
      },
      {
        title: "Detective methods",
        html:
          "<p>Strings can investigate themselves:</p>" +
          "<ul><li><code>replace(old, new)</code> — swaps every occurrence (into a new string, of course).</li>" +
          "<li><code>count(piece)</code> — how many times does it appear?</li>" +
          "<li><code>find(piece)</code> — the index where it first appears (<code>-1</code> if missing).</li>" +
          "<li><code>startswith(piece)</code> / <code>endswith(piece)</code> — <code>True</code> or <code>False</code>, perfect for <code>if</code> checks.</li></ul>",
        code: 'story = "the cat saw the dog"\nprint(story.replace("dog", "wizard"))\nprint(story.count("the"))\nprint(story.find("cat"))\nprint(story.startswith("the"))',
      },
      {
        title: "Validation & parsing",
        html:
          "<p>Before trusting text, interrogate it: <code>isdigit()</code> is <code>True</code> when <em>every</em> character is a digit, and <code>isalpha()</code> when every character is a letter. Great for checking user input before converting it.</p>" +
          "<p>Now combine your powers to <strong>parse</strong> structured text. A line like <code>\"zara,17,emberfall\"</code> splits on commas into a list, and indexing pulls out each field. This is how real programs read data files!</p>",
        code: 'print("17".isdigit())\nprint("seventeen".isalpha())\nline = "zara,17,emberfall"\nparts = line.split(",")\nprint(parts[0].title())\nprint(parts[1])',
      },
    ],
  },

  exercises: [
    {
      id: "s8e1",
      type: "predict",
      title: "The Polishing Stone",
      prompt: "<p>Three polishing spells. What exactly do they print?</p>",
      code: 'spell = "abra kadabra"\nprint(spell.upper())\nprint(spell.title())\nprint("  wand  ".strip())',
      expectedOutput: "ABRA KADABRA\nAbra Kadabra\nwand",
      hints: [
        "<code>upper()</code> shouts every letter; <code>title()</code> only capitalizes the first letter of each word.",
        "<code>strip()</code> removes spaces from the ends — the middle of a string is safe.",
        "Line 1: all caps. Line 2: two capitalized words. Line 3: just <code>wand</code>, no spaces.",
      ],
      explain: "<code>upper()</code> capitalizes everything, <code>title()</code> capitalizes each word's first letter, and <code>strip()</code> trims the whitespace from both ends — none of them touch the original string.",
    },
    {
      id: "s8e2",
      type: "predict",
      title: "The Carving Knife",
      prompt: "<p>Slicing time! Remember: counting starts at 0, the stop index isn't included, and negatives count from the end. What prints?</p>",
      code: 'word = "sorcery"\nprint(word[:3])\nprint(word[-1])\nprint(word[::-1])',
      expectedOutput: "sor\ny\nyrecros",
      hints: [
        "<code>[:3]</code> grabs indexes 0, 1 and 2 — three characters, then stops.",
        "<code>[-1]</code> is the last character; <code>[::-1]</code> walks the whole string backwards.",
        "First three letters of <code>sorcery</code>, then its last letter, then the whole word reversed.",
      ],
      explain: "<code>word[:3]</code> takes characters 0-2 (<code>sor</code>), <code>word[-1]</code> is the final <code>y</code>, and the <code>-1</code> step in <code>[::-1]</code> reads the string back to front.",
    },
    {
      id: "s8e3",
      type: "mcq",
      title: "The Unchangeable Rune",
      prompt: "<p>What does this print?</p>",
      code: 'name = "luna"\nname.upper()\nprint(name)',
      options: ["LUNA", "luna", "Luna", "an error"],
      answerIndex: 1,
      hints: [
        "Does <code>upper()</code> change the string it's called on, or build a new one?",
        "Strings are immutable — the uppercase version was created… and immediately thrown away.",
        "Nothing was saved, so <code>name</code> still holds exactly what it was assigned.",
      ],
      explain: "Strings are immutable: <code>name.upper()</code> returns a brand-new string <code>\"LUNA\"</code>, but nobody saved it. To keep it, write <code>name = name.upper()</code>.",
    },
    {
      id: "s8e4",
      type: "parsons",
      title: "Shatter and Weld",
      prompt: "<p>Build a program that splits the elements apart and welds them back with dashes, printing <code>fire-water-earth</code>. One block is a decoy!</p>",
      solutionLines: [
        'elements = "fire water earth"',
        "parts = elements.split()",
        'print("-".join(parts))',
      ],
      distractors: ['print(parts.join("-"))'],
      expectedOutput: "fire-water-earth",
      hints: [
        "Create the string first, shatter it second, weld it last.",
        "<code>join</code>'s odd grammar: the glue string comes first — <code>\"-\".join(parts)</code>, never <code>parts.join(\"-\")</code>.",
        "Order: assign <code>elements</code>, then <code>parts = elements.split()</code>, then print <code>\"-\".join(parts)</code>.",
      ],
      explain: "<code>split()</code> turns the string into the list <code>['fire', 'water', 'earth']</code>, and <code>\"-\".join(parts)</code> glues it back with dashes. The decoy calls <code>join</code> on the list — lists don't have a join method!",
    },
    {
      id: "s8e5",
      type: "fill",
      title: "Weather Manipulation",
      prompt: "<p>Fill in the two detective methods so the program first swaps every <code>rain</code> for <code>sun</code>, then reports how many times <code>rain</code> appeared. It must print:</p><pre class=\"code-block\">sun sun go away\n2</pre>",
      code: 'forecast = "rain rain go away"\nprint(forecast.{{1}}("rain", "sun"))\nprint(forecast.{{2}}("rain"))',
      blanks: [
        { id: 1, answer: "replace", placeholder: "method name" },
        { id: 2, answer: "count", placeholder: "method name" },
      ],
      expectedOutput: "sun sun go away\n2",
      hints: [
        "Blank 1 takes two arguments: the old text and the new text. Which method swaps text?",
        "Blank 2 answers “how many times?” with a number.",
        "Blank 1: <code>replace</code>. Blank 2: <code>count</code>.",
      ],
      explain: "<code>replace(\"rain\", \"sun\")</code> swaps every occurrence into a new string, and <code>count(\"rain\")</code> still finds 2 in the original — because <code>forecast</code> itself never changed. Immutability strikes again!",
    },
    {
      id: "s8e6",
      type: "fix",
      title: "The Gatekeeper's Blunder",
      prompt: "<p>The gate should open for a numeric password, but the gatekeeper cast the wrong checking spell. Fix it so it prints <code>A true number!</code></p>",
      code: 'answer = "42"\nif answer.isalpha():\n    print("A true number!")\nelse:\n    print("Those are not digits!")',
      solution: 'answer = "42"\nif answer.isdigit():\n    print("A true number!")\nelse:\n    print("Those are not digits!")',
      expectedOutput: "A true number!",
      hints: [
        "Run it in your head: is <code>\"42\"</code> made of letters?",
        "<code>isalpha()</code> checks for letters; there's a sibling method that checks for digits.",
        "Change <code>isalpha()</code> to <code>isdigit()</code> — <code>\"42\".isdigit()</code> is <code>True</code>.",
      ],
      explain: "<code>\"42\".isalpha()</code> is <code>False</code> (no letters there!), so the wrong branch ran. <code>isdigit()</code> returns <code>True</code> when every character is a digit — the right spell for validating numbers.",
    },
    {
      id: "s8e7",
      type: "code",
      title: "The Herald's Megaphone",
      prompt:
        "<p>Write a function <code>shout_name(full_name)</code> that <strong>returns</strong> the name cleaned up for a grand announcement: spaces stripped from the ends, Each Word Capitalized, and an <code>!</code> stuck on the end.</p>" +
        "<p>The tests will call it — for example <code>shout_name(\"  luna lovegood \")</code> must return <code>\"Luna Lovegood!\"</code>.</p>",
      starter: "def shout_name(full_name):\n    # clean, capitalize, add the !\n",
      solution: 'def shout_name(full_name):\n    return full_name.strip().title() + "!"',
      tests: [
        { expr: 'shout_name("  luna lovegood ")', expected: "'Luna Lovegood!'" },
        { expr: 'shout_name("bram")', expected: "'Bram!'" },
        { expr: 'shout_name("ZARA STORM")', expected: "'Zara Storm!'" },
      ],
      hints: [
        "You can chain methods: clean the ends first, then fix the capitals.",
        "<code>full_name.strip().title()</code> does the cleanup — then concatenate the <code>\"!\"</code> with <code>+</code>.",
        "One line: <code>return full_name.strip().title() + \"!\"</code> — and remember to <em>return</em>, not print.",
      ],
      explain: "Each method returns a new string, so they chain beautifully: <code>strip()</code> trims, <code>title()</code> capitalizes (even fixing ALL-CAPS names), and <code>+</code> appends the excitement. The function returns the result so callers can use it.",
    },
    {
      id: "s8e8",
      type: "code",
      boss: true,
      title: "The Census Scroll",
      prompt:
        "<p>A census scroll arrives with one line of data: <strong>the test will send the single input line</strong> <code>zara,17,emberfall</code> (name, age, city — separated by commas).</p>" +
        "<p>Read it with a bare <code>input()</code>, split it apart, and print <strong>exactly</strong>:</p>" +
        '<pre class="code-block">Name: Zara\nAge: 17\nCity: Emberfall</pre>' +
        "<p>Note the capital letters — the name and city must be Title-cased, the age stays as-is.</p>",
      starter: "# Read the scroll line, split on commas, print the three lines\n",
      solution: 'line = input()\nparts = line.split(",")\nprint(f"Name: {parts[0].title()}")\nprint(f"Age: {parts[1]}")\nprint(f"City: {parts[2].title()}")',
      expectedOutput: "Name: Zara\nAge: 17\nCity: Emberfall",
      stdin: ["zara,17,emberfall"],
      hints: [
        "<code>split(\",\")</code> turns the line into a list of three pieces — index them with <code>[0]</code>, <code>[1]</code>, <code>[2]</code>.",
        "The scroll is all lowercase, but the output needs <code>Zara</code> and <code>Emberfall</code> — which method capitalizes?",
        "Skeleton: <code>line = input()</code>, <code>parts = line.split(\",\")</code>, then three f-string prints using <code>parts[0].title()</code>, <code>parts[1]</code>, <code>parts[2].title()</code>.",
      ],
      explain: "This is real-world parsing: <code>split(\",\")</code> breaks structured text into fields, indexing pulls each one out, <code>title()</code> polishes the names, and f-strings format the report. Every data file you'll ever read works like this scroll.",
    },
  ],

  quiz: {
    questions: [
      {
        prompt: "What does this print?",
        code: 'print("wizard".upper())',
        options: ["Wizard", "WIZARD", "wizard", "an error"],
        answerIndex: 1,
        explain: "upper() returns a new string with every letter capitalized.",
      },
      {
        prompt: "What does this print?",
        code: 'print("magic"[-1])',
        options: ["m", "g", "c", "an error"],
        answerIndex: 2,
        explain: "Index -1 counts from the end: the last character of “magic” is c.",
      },
      {
        prompt: "What does \"a,b,c\".split(\",\") return?",
        options: ['"abc"', "['a', 'b', 'c']", "('a', 'b', 'c')", '"a b c"'],
        answerIndex: 1,
        explain: "split cuts the string at each comma and returns a list of the pieces.",
      },
      {
        prompt: "What does this print?",
        code: 'word = "hat"\nword.replace("h", "c")\nprint(word)',
        options: ["cat", "hat", "chat", "an error"],
        answerIndex: 1,
        explain: "Strings are immutable — replace() returned “cat”, but it was never saved, so word is still “hat”.",
      },
      {
        prompt: "What does this print?",
        code: 'print("spell.py".endswith(".py"))',
        options: ["True", "False", ".py", "an error"],
        answerIndex: 0,
        explain: "endswith returns True or False — and “spell.py” really does end with “.py”.",
      },
    ],
  },
});
