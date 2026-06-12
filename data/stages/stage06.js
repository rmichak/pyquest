// Stage 6: Dictionary Depths — dicts, KeyError, .get, looping, frequency counts, tuples, sets
window.PYQUEST_STAGES = window.PYQUEST_STAGES || [];
window.PYQUEST_STAGES.push({
  id: "stage06",
  number: 6,
  title: "Dictionary Depths",
  topic: "Dictionaries, Tuples & Sets",
  icon: "🗝️",
  tagline: "Every treasure down here has a key.",

  lesson: {
    pages: [
      {
        title: "Dive into dictionaries",
        html:
          "<p>Lists find things by <em>position</em>. A <strong>dictionary</strong> finds things by <strong>name</strong>: each entry is a <code>key: value</code> pair, wrapped in curly braces.</p>" +
          "<p><code>prices = {\"pearl\": 9, \"kelp\": 2}</code> maps each treasure to its price. Look one up with square brackets: <code>prices[\"pearl\"]</code> → <code>9</code>.</p>" +
          "<p>One warning before you dive: ask for a key that isn't there, like <code>prices[\"gold\"]</code>, and Python raises a <strong>KeyError</strong>. The depths punish wrong keys.</p>",
        code: 'prices = {"pearl": 9, "kelp": 2, "coral": 5}\nprint(prices["pearl"])\nprint(prices["kelp"] + prices["coral"])\nprint(len(prices))',
      },
      {
        title: "Adding, updating, deleting",
        html:
          "<p>Dictionaries are mutable, and one syntax does double duty:</p>" +
          "<ul><li><code>stock[\"torch\"] = 3</code> — if the key is <strong>new</strong>, this adds the entry.</li>" +
          "<li><code>stock[\"rope\"] = 4</code> — if the key already <strong>exists</strong>, this replaces its value.</li>" +
          "<li><code>del stock[\"torch\"]</code> — removes the key and its value entirely.</li></ul>" +
          "<p>Since Python 3.7, dictionaries remember the order entries were added — handy for printing.</p>",
        code: 'stock = {"rope": 5}\nstock["torch"] = 3\nstock["rope"] = 4\nprint(stock)\ndel stock["torch"]\nprint(stock)',
      },
      {
        title: "Safe lookups: get() and in",
        html:
          "<p>Two tools keep you out of KeyError trouble:</p>" +
          "<ul><li><code>stock.get(\"anchor\", 0)</code> — returns the value if the key exists, otherwise the <strong>default</strong> you provide. No crash, ever.</li>" +
          "<li><code>\"torch\" in stock</code> — a quick <code>True</code>/<code>False</code> check. Note: <code>in</code> looks at the <em>keys</em>, not the values.</li></ul>" +
          "<p>That <code>.get()</code> default is the secret behind the famous counting pattern you'll meet in two pages: <code>counts[letter] = counts.get(letter, 0) + 1</code>.</p>",
        code: 'stock = {"rope": 5, "torch": 3}\nprint(stock.get("rope", 0))\nprint(stock.get("anchor", 0))\nprint("torch" in stock)\nprint("anchor" in stock)',
      },
      {
        title: "Looping the depths",
        html:
          "<p>Three ways to swim through a dictionary:</p>" +
          "<ul><li><code>for dish in menu:</code> — loops over the <strong>keys</strong>.</li>" +
          "<li><code>for price in menu.values():</code> — loops over the <strong>values</strong>.</li>" +
          "<li><code>for dish, price in menu.items():</code> — both at once, as pairs. The crowd favorite.</li></ul>" +
          "<p>Combine looping with <code>.get()</code> and you can <em>count things</em>: loop over letters, and for each one do <code>counts[letter] = counts.get(letter, 0) + 1</code> — first sighting starts at 0 + 1, repeats keep adding.</p>",
        code: 'menu = {"kelp soup": 3, "crab cake": 7}\nfor dish in menu:\n    print(dish)\nfor price in menu.values():\n    print(price)\nfor dish, price in menu.items():\n    print(f"{dish}: {price} gold")',
      },
      {
        title: "Tuples & sets: the side caves",
        html:
          "<p>A <strong>tuple</strong> is like a list locked in glass: ordered, but <strong>immutable</strong> — once made with <code>(\"reef gate\", 3)</code>, it can never change. Perfect for records that belong together, like a place and a depth. <strong>Unpacking</strong> splits one into variables in a single line: <code>place, depth = pos</code>.</p>" +
          "<p>A <strong>set</strong> is a bag with a strict bouncer: <strong>no duplicates allowed</strong>. Feed a list to <code>set()</code> and the copies vanish. Sets have no reliable order, so when printing one, use <code>sorted()</code> or just <code>len()</code>.</p>",
        code: 'pos = ("reef gate", 3)\nplace, depth = pos\nprint(f"{place} at depth {depth}")\nfish = ["eel", "crab", "eel"]\nunique = set(fish)\nprint(len(unique))\nprint(sorted(unique))',
      },
    ],
  },

  exercises: [
    {
      id: "s6e1",
      type: "predict",
      title: "The Shop Ledger",
      prompt: "<p>Watch the ledger change: one assignment <em>updates</em> an existing key, another <em>adds</em> a brand-new one. What does this print?</p>",
      code: 'prices = {"pearl": 9, "kelp": 2}\nprint(prices["pearl"])\nprices["kelp"] = 3\nprices["shell"] = 1\nprint(prices["kelp"])\nprint(len(prices))',
      expectedOutput: "9\n3\n3",
      hints: [
        "Square brackets with a key look up that key's value.",
        "Assigning to an <em>existing</em> key replaces its value; assigning to a <em>new</em> key adds an entry — so how many entries are there at the end?",
        "Line 1: pearl's price. Line 2: kelp's <em>new</em> price. Line 3: pearl + kelp + shell = how many keys?",
      ],
      explain: "<code>prices[\"kelp\"] = 3</code> overwrites the old 2, while <code>prices[\"shell\"] = 1</code> creates a third entry. Same syntax, two behaviors — it depends on whether the key already exists.",
    },
    {
      id: "s6e2",
      type: "predict",
      title: "The Polite Lookup",
      prompt: "<p><code>.get()</code> never panics. What does this print?</p>",
      code: 'stock = {"rope": 5}\nprint(stock.get("rope", 0))\nprint(stock.get("torch", 0))',
      expectedOutput: "5\n0",
      hints: [
        "<code>.get(key, default)</code> has two possible answers: the real value, or the fallback.",
        "Is <code>\"rope\"</code> a key in the dict? Is <code>\"torch\"</code>?",
        "<code>\"rope\"</code> exists, so you get its value 5. <code>\"torch\"</code> doesn't, so you get the default 0 — no crash.",
      ],
      explain: "<code>.get()</code> returns the key's value when it exists (5 for rope) and the default when it doesn't (0 for torch). It's the crash-proof cousin of square brackets.",
    },
    {
      id: "s6e3",
      type: "mcq",
      title: "The Forbidden Key",
      prompt: "<p>What happens when this runs?</p>",
      code: 'depths = {"reef": 3}\nprint(depths["abyss"])',
      options: ["It prints None", "It prints 0", "It raises a KeyError", "It prints an empty string"],
      answerIndex: 2,
      hints: [
        "Is <code>\"abyss\"</code> one of the keys in <code>depths</code>?",
        "Square-bracket lookup is strict: it does <em>not</em> return a polite default for missing keys.",
        "Asking <code>d[key]</code> for a key that isn't there crashes the program with a specific error named after the problem.",
      ],
      explain: "Square brackets demand the key exist — a missing key raises a <code>KeyError</code> and stops the program. If you want a soft landing, use <code>depths.get(\"abyss\", 0)</code> instead.",
    },
    {
      id: "s6e4",
      type: "parsons",
      title: "The Undersea Menu",
      prompt: "<p>Arrange the blocks into a program that prints the menu:</p><pre class=\"code-block\">kelp soup costs 3 gold\ncrab cake costs 7 gold</pre><p>One block is a decoy!</p>",
      solutionLines: [
        'menu = {"kelp soup": 3, "crab cake": 7}',
        "for dish, price in menu.items():",
        '    print(f"{dish} costs {price} gold")',
      ],
      distractors: ["for dish, price in menu.values():"],
      expectedOutput: "kelp soup costs 3 gold\ncrab cake costs 7 gold",
      hints: [
        "The dictionary must exist before the loop can visit it.",
        "You need both the key <em>and</em> the value in each lap — which method hands out pairs?",
        "Build the dict, then <code>for dish, price in menu.items():</code>, then the f-string print. The decoy uses <code>.values()</code>, which only gives prices — nothing to unpack into two names.",
      ],
      explain: "<code>.items()</code> yields <code>(key, value)</code> pairs, which unpack neatly into <code>dish, price</code>. The decoy's <code>.values()</code> gives lone numbers, so unpacking two variables from it would crash.",
    },
    {
      id: "s6e5",
      type: "parsons",
      title: "The Moonstone Tally",
      prompt: "<p>Build the famous <strong>frequency-count</strong> pattern: count each letter of <code>\"moonstone\"</code> into a dictionary, then print how many <code>o</code>s (3) and <code>n</code>s (2) there are. One block is a decoy!</p>",
      solutionLines: [
        "counts = {}",
        'for letter in "moonstone":',
        "    counts[letter] = counts.get(letter, 0) + 1",
        'print(counts["o"])',
        'print(counts["n"])',
      ],
      distractors: ["    counts[letter] = counts[letter] + 1"],
      expectedOutput: "3\n2",
      hints: [
        "Start with an <em>empty</em> dictionary — the counts grow as the loop runs.",
        "The first time a letter appears, it has no entry yet — square brackets would crash. Which line survives a missing key?",
        "Empty dict, loop over the string, then <code>counts.get(letter, 0) + 1</code> — the <code>.get</code> turns “not seen yet” into 0. The decoy uses <code>counts[letter]</code> on the right side and KeyErrors on the very first letter.",
      ],
      explain: "This is the counting pattern every Pythonista knows: <code>.get(letter, 0)</code> returns 0 for a never-seen letter, so + 1 starts its count, and repeats keep adding. The decoy crashes with a KeyError the first time any letter appears.",
    },
    {
      id: "s6e6",
      type: "fill",
      title: "Crack the Coordinates",
      prompt: "<p>The spawn point is locked in a tuple. Fill in the two blanks to <strong>unpack</strong> it into the variables the f-string expects, so it prints <code>x=4 y=9</code>.</p>",
      code: 'spawn = (4, 9)\n{{1}}, {{2}} = spawn\nprint(f"x={x} y={y}")',
      blanks: [
        { id: 1, answer: "x", placeholder: "first" },
        { id: 2, answer: "y", placeholder: "second" },
      ],
      expectedOutput: "x=4 y=9",
      hints: [
        "Look at the print line — which variable names does it use?",
        "Tuple unpacking matches by position: the first name gets the first value, the second name gets the second.",
        "The f-string needs <code>x</code> and <code>y</code> to exist, so unpack with <code>x, y = spawn</code> — blank 1 is <code>x</code>, blank 2 is <code>y</code>.",
      ],
      explain: "Unpacking splits a tuple into variables in one line: <code>x, y = spawn</code> gives <code>x</code> the 4 and <code>y</code> the 9, matched purely by position. The tuple itself stays sealed — tuples never change.",
    },
    {
      id: "s6e7",
      type: "fill",
      title: "The Duplicate Detector",
      prompt: "<p>The lookout logged every creature she saw — with repeats. Fill in the blank with the type that <strong>deletes duplicates</strong>, so the program prints <code>3</code> and then the sorted unique creatures.</p>",
      code: 'sightings = ["eel", "crab", "eel", "squid", "crab"]\nunique = {{1}}(sightings)\nprint(len(unique))\nprint(sorted(unique))',
      blanks: [{ id: 1, answer: "set", placeholder: "no duplicates!" }],
      expectedOutput: "3\n['crab', 'eel', 'squid']",
      hints: [
        "Five sightings, but only three different creatures — which collection refuses to hold the same thing twice?",
        "It's a built-in type with a strict no-duplicates rule, and you convert a list into one the same way you'd call <code>int()</code> or <code>list()</code>.",
        "Wrap the list in <code>set(...)</code> — the duplicate eels and crabs vanish, leaving 3 unique creatures.",
      ],
      explain: "<code>set()</code> keeps exactly one of each value, so 5 sightings collapse to 3 creatures. Sets have no reliable order, which is why the code prints <code>sorted(unique)</code> instead of the raw set.",
    },
    {
      id: "s6e8",
      type: "fix",
      title: "The Crash at the Counter",
      prompt: "<p>A customer asks the price of <code>coral</code> — which the shop doesn't stock — and the register crashes with a <code>KeyError</code>. Fix it so it prints <code>0</code> for items that aren't in stock (and would still print the real price for ones that are).</p>",
      code: 'prices = {"pearl": 9, "kelp": 2}\nitem = "coral"\nprint(prices[item])',
      solution: 'prices = {"pearl": 9, "kelp": 2}\nitem = "coral"\nprint(prices.get(item, 0))',
      expectedOutput: "0",
      hints: [
        "<code>\"coral\"</code> isn't a key in <code>prices</code>, and square brackets won't forgive that.",
        "You need the lookup that takes a <em>default</em> value for missing keys.",
        "Swap <code>prices[item]</code> for <code>prices.get(item, 0)</code> — real price if the key exists, 0 if it doesn't.",
      ],
      explain: "Square-bracket lookup raises a <code>KeyError</code> on missing keys, but <code>.get(item, 0)</code> returns the default instead. Same dict, same key — just a forgiving way to ask.",
    },
    {
      id: "s6e9",
      type: "code",
      boss: true,
      title: "The Echo Counter of the Abyss",
      prompt:
        "<p>Boss fight! The abyss echoes every letter you speak. Write a <strong>letter-frequency counter</strong>. The test will send <strong>one line of input</strong>: the word <code>banana</code>.</p>" +
        "<ul><li>print <code>Speak a word:</code>, then read the word with a bare <code>input()</code></li>" +
        "<li>count each letter into a dictionary using the <code>.get(letter, 0) + 1</code> pattern</li>" +
        "<li>loop over <code>sorted(counts)</code> (alphabetical order!) and print each letter and its count:</li></ul>" +
        '<pre class="code-block">Speak a word:\na: 3\nb: 1\nn: 2</pre>',
      starter: "# 1. Ask for the word and read it\n\n# 2. Count letters into a dict\n\n# 3. Print each letter in sorted order\n",
      solution: 'print("Speak a word:")\nword = input()\ncounts = {}\nfor letter in word:\n    counts[letter] = counts.get(letter, 0) + 1\nfor letter in sorted(counts):\n    print(f"{letter}: {counts[letter]}")',
      expectedOutput: "Speak a word:\na: 3\nb: 1\nn: 2",
      stdin: ["banana"],
      hints: [
        "Two loops: one over the letters of the word to count, one over <code>sorted(counts)</code> to print.",
        "The counting line is the pattern from the Moonstone Tally: <code>counts[letter] = counts.get(letter, 0) + 1</code>. Looping over <code>sorted(counts)</code> gives you the keys in alphabetical order.",
        "Skeleton: print the question, <code>word = input()</code>, <code>counts = {}</code>, the counting loop, then <code>for letter in sorted(counts):</code> printing <code>f\"{letter}: {counts[letter]}\"</code>.",
      ],
      explain: "You combined the whole stage: a dict built on the fly, <code>.get()</code> with a default to dodge KeyErrors, and looping over keys — sorted for a predictable order. Frequency counting like this powers everything from word games to search engines.",
    },
  ],

  quiz: {
    questions: [
      {
        prompt: "What happens when this runs?",
        code: 'd = {"a": 1}\nprint(d["b"])',
        options: ["Prints None", "Prints 0", "KeyError", "Prints 1"],
        answerIndex: 2,
        explain: "Square brackets crash with a KeyError when the key is missing — use d.get(\"b\", 0) for a safe default.",
      },
      {
        prompt: "What does this print?",
        code: 'd = {"sword": 1}\nprint("sword" in d)',
        options: ["True", "False", "1", "an error"],
        answerIndex: 0,
        explain: "The in operator checks the keys — \"sword\" is a key, so True.",
      },
      {
        prompt: "Which line removes the key \"x\" (and its value) from dictionary d?",
        options: ['d.remove("x")', 'del d["x"]', 'd.drop("x")', 'remove d["x"]'],
        answerIndex: 1,
        explain: "del d[\"x\"] deletes the entry. Dicts have no .remove() or .drop() method.",
      },
      {
        prompt: "What happens when this runs?",
        code: "point = (3, 4)\npoint[0] = 5",
        options: ["point becomes (5, 4)", "point becomes (5, 5)", "TypeError", "Nothing"],
        answerIndex: 2,
        explain: "Tuples are immutable — trying to change an item raises a TypeError.",
      },
      {
        prompt: "What does this print?",
        code: "print(len(set([1, 2, 2, 3])))",
        options: ["4", "3", "2", "an error"],
        answerIndex: 1,
        explain: "set() removes duplicates: {1, 2, 3} has 3 items.",
      },
    ],
  },
});
