// Stage 5: List Island — lists, indexing, methods, slicing, sorting, search patterns
window.PYQUEST_STAGES = window.PYQUEST_STAGES || [];
window.PYQUEST_STAGES.push({
  id: "stage05",
  number: 5,
  title: "List Island",
  topic: "Lists",
  icon: "🏝️",
  tagline: "Stash, sort, and slice your treasure.",

  lesson: {
    pages: [
      {
        title: "Welcome to List Island",
        html:
          "<p>So far every variable held <strong>one</strong> value. A <strong>list</strong> is a treasure chest that holds many, in order: <code>loot = [\"map\", \"rope\", \"torch\"]</code>.</p>" +
          "<p>Each item has a numbered slot called an <strong>index</strong> — and here's the island's first law: <strong>counting starts at 0</strong>. <code>loot[0]</code> is the first item, <code>loot[1]</code> the second.</p>" +
          "<p>Negative indexes count from the back: <code>loot[-1]</code> is the last item, <code>loot[-2]</code> the one before it. No need to know how long the list is!</p>",
        code: 'loot = ["map", "rope", "torch"]\nprint(loot[0])\nprint(loot[2])\nprint(loot[-1])',
      },
      {
        title: "Growing and shrinking the chest",
        html:
          "<p>Lists are <em>mutable</em> — you can change them after creation:</p>" +
          "<ul><li><code>bag.append(x)</code> — add <code>x</code> to the <strong>end</strong>.</li>" +
          "<li><code>bag.insert(0, x)</code> — squeeze <code>x</code> in at index 0 (everything shifts right).</li>" +
          "<li><code>bag.remove(x)</code> — delete the first <code>x</code> it finds, by <em>value</em>.</li>" +
          "<li><code>bag.pop()</code> — remove the <strong>last</strong> item and hand it back to you.</li></ul>",
        code: 'bag = ["sword"]\nbag.append("potion")\nbag.insert(0, "map")\nprint(bag)\ngone = bag.pop()\nprint(gone)\nbag.remove("map")\nprint(bag)',
      },
      {
        title: "List superpowers",
        html:
          "<p>Python ships with built-in functions that work on any list of numbers:</p>" +
          "<ul><li><code>len(nums)</code> — how many items?</li>" +
          "<li><code>sum(nums)</code> — add them all up.</li>" +
          "<li><code>min(nums)</code> / <code>max(nums)</code> — smallest and biggest.</li></ul>" +
          "<p>And to ask “is this thing in the chest?”, use the <code>in</code> keyword — it answers <code>True</code> or <code>False</code>.</p>",
        code: "scores = [12, 7, 19, 3]\nprint(len(scores))\nprint(sum(scores))\nprint(min(scores), max(scores))\nprint(7 in scores)\nprint(100 in scores)",
      },
      {
        title: "Marching through a list",
        html:
          "<p>A <code>for</code> loop visits every item, one per lap: <code>for item in quests:</code> — no indexes needed.</p>" +
          "<p>Want the position <em>and</em> the item? That's what <code>enumerate()</code> is for. It hands you pairs, and you can tell it where to start counting — <code>enumerate(quests, 1)</code> starts at 1, perfect for numbered to-do lists.</p>",
        code: 'quests = ["find the pearl", "cross the reef", "light the beacon"]\nfor quest in quests:\n    print(quest)\nfor i, quest in enumerate(quests, 1):\n    print(i, quest)',
      },
      {
        title: "Slices and sorting",
        html:
          "<p><strong>Slicing</strong> carves out a copy of part of a list: <code>nums[1:4]</code> takes indexes 1, 2, 3 — the start is included, the stop is <em>not</em>. Leave out a number and Python fills it in: <code>nums[:3]</code> means “from the start”, and the party trick <code>nums[::-1]</code> walks backwards — a reversed copy.</p>" +
          "<p>Two ways to sort, and the difference matters:</p>" +
          "<ul><li><code>sorted(nums)</code> — returns a <strong>new</strong> sorted list, original untouched.</li>" +
          "<li><code>nums.sort()</code> — sorts the list <strong>in place</strong> and returns <code>None</code>. Never write <code>nums = nums.sort()</code>!</li></ul>",
        code: "nums = [5, 2, 9, 1]\nprint(nums[1:3])\nprint(nums[:2])\nprint(nums[::-1])\nprint(sorted(nums))\nprint(nums)\nnums.sort()\nprint(nums)",
      },
    ],
  },

  exercises: [
    {
      id: "s5e1",
      type: "predict",
      title: "The Crew Roster",
      prompt: "<p>The island's first law: indexes start at <strong>0</strong>, and negative numbers count from the back. What does this print?</p>",
      code: 'crew = ["Ada", "Bo", "Cy", "Dee"]\nprint(crew[0])\nprint(crew[2])\nprint(crew[-1])',
      expectedOutput: "Ada\nCy\nDee",
      hints: [
        "Index 0 is the <em>first</em> item, not the second.",
        "<code>crew[2]</code> is the <em>third</em> name — count 0, 1, 2.",
        "Line 1: the first name. Line 2: the third name. Line 3: <code>[-1]</code> grabs the last one.",
      ],
      explain: "Zero-based counting means <code>crew[2]</code> is the third crew member, <code>Cy</code>. Negative indexes wrap around from the end, so <code>crew[-1]</code> is always the last item — <code>Dee</code>.",
    },
    {
      id: "s5e2",
      type: "predict",
      title: "Pack, Pop, Peek",
      prompt: "<p>Watch the bag change as the methods run. What does this print?</p>",
      code: 'bag = ["map", "rope"]\nbag.append("torch")\nprint(len(bag))\nlast = bag.pop()\nprint(last)\nprint(bag[0])',
      expectedOutput: "3\ntorch\nmap",
      hints: [
        "Track the bag line by line: it starts with 2 items, then <code>append</code> adds one.",
        "<code>pop()</code> removes the <em>last</em> item — and hands it back, so <code>last</code> catches it.",
        "After the append there are 3 items; pop returns <code>torch</code>; the first item is still <code>map</code>.",
      ],
      explain: "<code>append</code> grows the list to 3, <code>pop()</code> removes and <em>returns</em> the last item (<code>torch</code>), and the front of the bag never changed — <code>bag[0]</code> is still <code>map</code>.",
    },
    {
      id: "s5e3",
      type: "mcq",
      title: "Is It in the Bag?",
      prompt: "<p>What does this print?</p>",
      code: 'bag = ["map", "rope", "torch"]\nprint("rope" in bag)',
      options: ["True", "False", "rope", "an error"],
      answerIndex: 0,
      hints: [
        "<code>in</code> asks a yes/no question about the list.",
        "Membership checks answer with a boolean: <code>True</code> or <code>False</code>.",
        "Is the string <code>\"rope\"</code> one of the items in <code>bag</code>? It is — so the answer is the yes boolean.",
      ],
      explain: "The <code>in</code> operator checks membership and evaluates to a boolean. <code>\"rope\"</code> is in the list, so the expression is <code>True</code> — and that's what gets printed.",
    },
    {
      id: "s5e4",
      type: "parsons",
      title: "The Numbered Quest Board",
      prompt: "<p>Arrange the blocks into a program that prints a numbered quest list starting at 1:</p><pre class=\"code-block\">1. find the pearl\n2. tame the crab</pre><p>One block is a decoy!</p>",
      solutionLines: [
        'quests = ["find the pearl", "tame the crab"]',
        "for i, quest in enumerate(quests, 1):",
        '    print(f"{i}. {quest}")',
      ],
      distractors: ["for quest in enumerate(quests, 1):"],
      expectedOutput: "1. find the pearl\n2. tame the crab",
      hints: [
        "The list must exist before you can loop over it.",
        "<code>enumerate()</code> hands out <em>pairs</em> — you need two loop variables to catch them both.",
        "Build the list, then <code>for i, quest in enumerate(quests, 1):</code>, then print <code>f\"{i}. {quest}\"</code>. The decoy only catches one variable.",
      ],
      explain: "<code>enumerate(quests, 1)</code> produces pairs like <code>(1, \"find the pearl\")</code>, and <code>for i, quest in ...</code> unpacks each pair. The decoy with a single loop variable would print whole tuples instead of nice numbered lines.",
    },
    {
      id: "s5e5",
      type: "parsons",
      title: "The Biggest Wave",
      prompt: "<p>The surf report is in! Build a program that finds the biggest wave <strong>by hand</strong> — no <code>max()</code> allowed — and prints <code>9</code>. One block is a decoy!</p>",
      solutionLines: [
        "waves = [3, 9, 4, 7]",
        "biggest = waves[0]",
        "for w in waves:",
        "    if w > biggest:",
        "        biggest = w",
        "print(biggest)",
      ],
      distractors: ["    if w < biggest:"],
      expectedOutput: "9",
      hints: [
        "Classic pattern: start by assuming the <em>first</em> item is the biggest, then challenge it with every other item.",
        "Inside the loop, you only update <code>biggest</code> when the current wave <em>beats</em> it.",
        "Order: make the list, set <code>biggest = waves[0]</code>, loop, <code>if w &gt; biggest:</code> then update, and print after the loop. The <code>&lt;</code> decoy would hunt for the smallest wave.",
      ],
      explain: "This is the find-max pattern: keep a champion (<code>biggest</code>), let every item challenge it, and update only when the challenger wins with <code>&gt;</code>. The decoy flips the comparison and would track the minimum instead.",
    },
    {
      id: "s5e6",
      type: "fill",
      title: "The Treasure Slicer",
      prompt: "<p>Fill in the three slices so the program prints:</p><pre class=\"code-block\">[20, 30, 40]\n[10, 20, 30]\n[50, 40, 30, 20, 10]</pre><p>Line 1: the middle three. Line 2: the first three. Line 3: the whole list reversed.</p>",
      code: "nums = [10, 20, 30, 40, 50]\nprint(nums{{1}})\nprint(nums{{2}})\nprint(nums{{3}})",
      blanks: [
        { id: 1, answer: "[1:4]", placeholder: "[start:stop]" },
        { id: 2, answer: "[:3]", placeholder: "[:stop]" },
        { id: 3, answer: "[::-1]", placeholder: "reverse it" },
      ],
      expectedOutput: "[20, 30, 40]\n[10, 20, 30]\n[50, 40, 30, 20, 10]",
      hints: [
        "A slice includes the start index but <em>stops before</em> the stop index.",
        "20 lives at index 1 and 40 at index 3, so the first slice must run from 1 up to (but not including) 4. Leaving the start empty means “from the beginning”.",
        "Blank 1: <code>[1:4]</code>. Blank 2: <code>[:3]</code>. Blank 3: the backwards-step trick <code>[::-1]</code>.",
      ],
      explain: "<code>[1:4]</code> grabs indexes 1–3 (stop is excluded), <code>[:3]</code> defaults the start to 0, and <code>[::-1]</code> uses a step of −1 to walk the whole list backwards — each slice is a fresh copy.",
    },
    {
      id: "s5e7",
      type: "fill",
      title: "The Gold Auditor",
      prompt: "<p>The accountant needs three reports on the gold piles: <strong>how many</strong> piles there are, the <strong>total</strong> gold, and the <strong>biggest</strong> single pile. Fill in the three built-in functions so it prints <code>4</code>, then <code>41</code>, then <code>19</code>.</p>",
      code: "gold = [12, 7, 19, 3]\nprint({{1}}(gold))\nprint({{2}}(gold))\nprint({{3}}(gold))",
      blanks: [
        { id: 1, answer: "len", placeholder: "how many?" },
        { id: 2, answer: "sum", placeholder: "total" },
        { id: 3, answer: "max", placeholder: "biggest" },
      ],
      expectedOutput: "4\n41\n19",
      hints: [
        "All three are built-in functions that take the whole list as their argument.",
        "Counting items, adding them up, finding the largest — Python has a one-word function for each.",
        "Blank 1: <code>len</code> (4 piles). Blank 2: <code>sum</code> (12+7+19+3 = 41). Blank 3: <code>max</code> (19).",
      ],
      explain: "<code>len</code> counts items, <code>sum</code> adds them, and <code>max</code> finds the largest — three of Python's most-used built-ins, and they all take the list straight in.",
    },
    {
      id: "s5e8",
      type: "fix",
      title: "One Step Off the Plank",
      prompt: "<p>This program should print the <strong>last</strong> item in the loot list — <code>torch</code> — but it crashes with an <code>IndexError</code>. Fix it!</p>",
      code: 'loot = ["map", "rope", "torch"]\nprint(loot[3])',
      solution: 'loot = ["map", "rope", "torch"]\nprint(loot[-1])',
      expectedOutput: "torch",
      hints: [
        "The list has 3 items… but is index 3 actually one of them?",
        "With zero-based counting, a 3-item list has indexes 0, 1 and 2 — the last index is always <code>len - 1</code>.",
        "Change <code>loot[3]</code> to <code>loot[2]</code> — or better, <code>loot[-1]</code>, which means “last item” no matter how long the list is.",
      ],
      explain: "A 3-item list ends at index 2, so <code>loot[3]</code> falls off the edge — the classic off-by-one. <code>loot[-1]</code> is the bulletproof way to grab the last item.",
    },
    {
      id: "s5e9",
      type: "code",
      boss: true,
      title: "The Castaway's Inventory",
      prompt:
        "<p>Boss fight! Write the island's inventory program:</p>" +
        "<ul><li>create a list <code>items</code> containing <code>\"sword\"</code>, <code>\"shield\"</code>, <code>\"potion\"</code> (in that order)</li>" +
        "<li><code>append</code> a <code>\"map\"</code> you found on the beach</li>" +
        "<li>sort the list alphabetically</li>" +
        "<li>print a header showing the count using <code>len()</code>, then loop to print each item with a <code>- </code> in front:</li></ul>" +
        '<pre class="code-block">INVENTORY (4 items)\n- map\n- potion\n- shield\n- sword</pre>',
      starter: "# 1. Build the list and append the map\n\n# 2. Sort it\n\n# 3. Print the header, then loop over the items\n",
      solution: 'items = ["sword", "shield", "potion"]\nitems.append("map")\nitems.sort()\nprint(f"INVENTORY ({len(items)} items)")\nfor item in items:\n    print(f"- {item}")',
      expectedOutput: "INVENTORY (4 items)\n- map\n- potion\n- shield\n- sword",
      hints: [
        "Four steps: build the list, <code>append</code>, <code>sort()</code>, then one print plus a loop.",
        "<code>items.sort()</code> sorts in place — call it on its own line, don't assign the result. The header mixes text and <code>len(items)</code>, so an f-string is perfect.",
        "Skeleton: <code>items = [\"sword\", \"shield\", \"potion\"]</code>, <code>items.append(\"map\")</code>, <code>items.sort()</code>, <code>print(f\"INVENTORY ({len(items)} items)\")</code>, then <code>for item in items:</code> printing <code>f\"- {item}\"</code>.",
      ],
      explain: "You just combined the whole stage: building a list, growing it with <code>append</code>, sorting in place with <code>sort()</code>, measuring with <code>len()</code>, and looping to print each item. That's a real program pattern you'll use forever.",
    },
  ],

  quiz: {
    questions: [
      {
        prompt: "What does this print?",
        code: "nums = [10, 20, 30]\nprint(nums[1])",
        options: ["10", "20", "30", "an error"],
        answerIndex: 1,
        explain: "Indexes start at 0, so nums[1] is the second item: 20.",
      },
      {
        prompt: "What does nums[-1] give you?",
        code: "nums = [10, 20, 30]",
        options: ["an error", "10", "30", "-10"],
        answerIndex: 2,
        explain: "Negative indexes count from the end: -1 is always the last item.",
      },
      {
        prompt: "What does this print?",
        code: "print([1, 2, 3, 4][1:3])",
        options: ["[1, 2, 3]", "[2, 3]", "[2, 3, 4]", "[1, 2]"],
        answerIndex: 1,
        explain: "Slices include the start index (1) but stop before the stop index (3) — so items 2 and 3.",
      },
      {
        prompt: "What does this print?",
        code: "print(3 in [1, 2, 3])",
        options: ["True", "False", "3", "an error"],
        answerIndex: 0,
        explain: "The in operator checks membership and returns a boolean — 3 is in the list, so True.",
      },
      {
        prompt: "What does this print?",
        code: "nums = [3, 1, 2]\nprint(nums.sort())",
        options: ["[1, 2, 3]", "[3, 1, 2]", "None", "an error"],
        answerIndex: 2,
        explain: "sort() sorts the list in place and returns None — use sorted(nums) if you want the sorted list back.",
      },
    ],
  },
});
