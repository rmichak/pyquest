// Stage 10: Class Citadel — classes, __init__, self, methods, __str__, inheritance, composition
window.PYQUEST_STAGES = window.PYQUEST_STAGES || [];
window.PYQUEST_STAGES.push({
  id: "stage10",
  number: 10,
  title: "Class Citadel",
  topic: "Classes & Objects",
  icon: "🏰",
  tagline: "Forge blueprints that build armies of objects.",

  lesson: {
    pages: [
      {
        title: "Blueprints and buildings",
        html:
          "<p>So far your data has lived in loose variables. A <strong>class</strong> bundles data and behavior into one blueprint, and every <strong>object</strong> built from it gets its own copy of the data.</p>" +
          "<p>The special method <code>__init__</code> runs automatically each time you build a new object: <code>Potion(\"Healing\", 50)</code> calls it for you. Inside, <code>self</code> means “this particular object”, and <code>self.name = name</code> stores a value on it — an <strong>instance attribute</strong>.</p>" +
          "<p>Read attributes back with dot notation: <code>heal.name</code>.</p>",
        code: 'class Potion:\n    def __init__(self, name, power):\n        self.name = name\n        self.power = power\n\nheal = Potion("Healing", 50)\nboom = Potion("Explosive", 99)\nprint(heal.name)\nprint(boom.power)',
      },
      {
        title: "Methods: what objects can do",
        html:
          "<p>Functions defined inside a class are called <strong>methods</strong> — they're the things an object can <em>do</em>. Every method's first parameter is <code>self</code>, and Python fills it in automatically when you call <code>zara.battle_cry()</code>.</p>" +
          "<p>Through <code>self</code>, a method can read and change the object's own attributes — that's how objects remember and update their state.</p>",
        code: 'class Hero:\n    def __init__(self, name):\n        self.name = name\n        self.hp = 100\n    def battle_cry(self):\n        print(f"{self.name} charges with {self.hp} HP!")\n\nzara = Hero("Zara")\nzara.battle_cry()',
      },
      {
        title: "Many from one",
        html:
          "<p>One blueprint, many buildings: each object is fully <strong>independent</strong>. Filling <code>mine</code> leaves <code>yours</code> untouched, because <code>__init__</code> gave each backpack its <em>own</em> list.</p>" +
          "<p>That last bit is a power move called <strong>composition</strong> — an object holding another structure (here, a list) and managing it through methods. Most real-world classes are built this way.</p>",
        code: 'class Backpack:\n    def __init__(self):\n        self.items = []\n    def add(self, item):\n        self.items.append(item)\n\nmine = Backpack()\nyours = Backpack()\nmine.add("rope")\nprint(mine.items)\nprint(yours.items)',
      },
      {
        title: "__str__: teach print() some manners",
        html:
          "<p>Print an object and you get gibberish like <code>&lt;Coin object at 0x7f...&gt;</code>. Define the special method <code>__str__</code> and you decide what <code>print(obj)</code> shows instead.</p>" +
          "<p>Rules of the house: <code>__str__</code> takes only <code>self</code> and must <strong>return a string</strong> (not print one!).</p>",
        code: 'class Coin:\n    def __init__(self, metal, value):\n        self.metal = metal\n        self.value = value\n    def __str__(self):\n        return f"{self.metal} coin worth {self.value} gold"\n\nc = Coin("silver", 5)\nprint(c)',
      },
      {
        title: "Family trees: inheritance",
        html:
          "<p><code>class Dog(Animal):</code> means Dog <strong>inherits</strong> from Animal: it gets all of Animal's methods and attributes for free, including <code>__init__</code>.</p>" +
          "<p>Define a method with the same name in the child and you <strong>override</strong> the parent's version — Dog answers <code>speak()</code> its own way, while plain Animals keep the original.</p>",
        code: 'class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return f"{self.name} makes a sound"\n\nclass Dog(Animal):\n    def speak(self):\n        return f"{self.name} says Woof!"\n\nprint(Dog("Rex").speak())\nprint(Animal("Blob").speak())',
      },
    ],
  },

  exercises: [
    {
      id: "s10e1",
      type: "predict",
      title: "The Potion Press",
      prompt: "<p>One blueprint, two potions. Each object keeps its own attributes — what does this print?</p>",
      code: 'class Potion:\n    def __init__(self, name, power):\n        self.name = name\n        self.power = power\n\na = Potion("Healing", 50)\nb = Potion("Fire", 80)\nprint(a.name)\nprint(b.power)\nprint(a.power)',
      expectedOutput: "Healing\n80\n50",
      hints: [
        "<code>Potion(\"Healing\", 50)</code> runs <code>__init__</code> with name=\"Healing\" and power=50.",
        "Each object stores its <em>own</em> name and power — <code>a</code> and <code>b</code> don't share anything.",
        "Lines: <code>a</code>'s name, then <code>b</code>'s power, then <code>a</code>'s power again.",
      ],
      explain: "Each call to <code>Potion(...)</code> builds a fresh object with its own attributes, set by <code>__init__</code>. <code>a.power</code> is still 50 no matter what <code>b</code> holds.",
    },
    {
      id: "s10e2",
      type: "predict",
      title: "Training Montage",
      prompt: "<p>Two heroes, but only one hits the gym. What does this print?</p>",
      code: 'class Hero:\n    def __init__(self):\n        self.level = 1\n    def train(self):\n        self.level += 1\n\nzara = Hero()\nrex = Hero()\nzara.train()\nzara.train()\nprint(zara.level)\nprint(rex.level)',
      expectedOutput: "3\n1",
      hints: [
        "Both heroes start at level 1 — <code>__init__</code> runs once for each.",
        "<code>zara.train()</code> only changes <code>zara</code>'s own <code>self.level</code>. Rex is napping.",
        "Zara trains twice: 1 → 2 → 3. Rex never trains.",
      ],
      explain: "Inside <code>train</code>, <code>self</code> is whichever object the method was called on — so both calls bump only Zara's level. Objects from the same class are completely independent.",
    },
    {
      id: "s10e3",
      type: "mcq",
      title: "Know Thy Self",
      prompt: "<p>Inside a method, what does <code>self</code> refer to?</p>",
      code: 'class Cat:\n    def meow(self):\n        print(self.name + " says meow")',
      options: [
        "The class itself",
        "The specific object the method was called on",
        "A keyword you must pass manually on every call",
        "The first argument you typed inside the parentheses",
      ],
      answerIndex: 1,
      hints: [
        "If <code>felix.meow()</code> and <code>tom.meow()</code> print different names, what must <code>self</code> be each time?",
        "Python fills in <code>self</code> automatically when you call the method with dot notation.",
        "<code>felix.meow()</code> runs <code>meow</code> with <code>self = felix</code> — the object before the dot.",
      ],
      explain: "<code>self</code> is the object the method was called on: in <code>felix.meow()</code>, Python automatically passes <code>felix</code> as <code>self</code>. That's how one method can serve every object of the class.",
    },
    {
      id: "s10e4",
      type: "parsons",
      title: "Hatch the Dragon",
      prompt: "<p>Assemble a <code>Dragon</code> class with a name and a <code>roar</code> method, then hatch one and make it roar: <code>Smaug roars: RAWR!</code>. One block is a decoy!</p>",
      solutionLines: [
        "class Dragon:",
        "    def __init__(self, name):",
        "        self.name = name",
        "    def roar(self):",
        '        print(self.name + " roars: RAWR!")',
        'smaug = Dragon("Smaug")',
        "smaug.roar()",
      ],
      distractors: ["    def roar():"],
      expectedOutput: "Smaug roars: RAWR!",
      hints: [
        "The class definition comes first: header, then <code>__init__</code>, then the method — all indented inside.",
        "Every method needs <code>self</code> as its first parameter, or the call <code>smaug.roar()</code> crashes. Spot the decoy!",
        "Order: <code>class Dragon:</code>, <code>__init__</code> storing the name, <code>def roar(self):</code> with its print, then create the dragon and call <code>roar()</code>.",
      ],
      explain: "The class is defined top-down: <code>__init__</code> stores the name on <code>self</code>, and <code>roar</code> reads it back. The decoy <code>def roar():</code> lacks <code>self</code>, so calling it on an object would raise a TypeError.",
    },
    {
      id: "s10e5",
      type: "fill",
      title: "The Talking Sword",
      prompt: "<p>This sword prints as gibberish. Fill the blanks with the special method that controls <code>print(obj)</code>, so the program prints <code>Frostbite (+12 dmg)</code>.</p>",
      code: 'class Sword:\n    def __init__(self, name, damage):\n        self.name = name\n        self.damage = damage\n    def {{1}}(self):\n        {{2}} f"{self.name} (+{self.damage} dmg)"\n\nblade = Sword("Frostbite", 12)\nprint(blade)',
      blanks: [
        { id: 1, answer: "__str__", placeholder: "special method name" },
        { id: 2, answer: "return", placeholder: "give it back" },
      ],
      expectedOutput: "Frostbite (+12 dmg)",
      hints: [
        "The special method that decides what <code>print(obj)</code> shows has double underscores on both sides.",
        "That method must hand the string back to Python — it doesn't print it itself.",
        "Blank 1: <code>__str__</code>. Blank 2: <code>return</code>.",
      ],
      explain: "When you <code>print(blade)</code>, Python calls <code>blade.__str__()</code> and prints whatever string it <em>returns</em>. Without it you'd see something like <code>&lt;Sword object at 0x...&gt;</code>.",
    },
    {
      id: "s10e6",
      type: "fill",
      title: "Pack Your Bags",
      prompt: "<p>A backpack is an object that carries a list inside. Fill the blanks so each backpack starts empty and <code>add</code> works, printing:</p><pre class=\"code-block\">['rope', 'map']\n2</pre>",
      code: 'class Backpack:\n    def __init__(self):\n        self.items = {{1}}\n    def add(self, item):\n        self.items.{{2}}(item)\n\npack = Backpack()\npack.add("rope")\npack.add("map")\nprint(pack.items)\nprint(len(pack.items))',
      blanks: [
        { id: 1, answer: "[]", placeholder: "start empty" },
        { id: 2, answer: "append", placeholder: "list method" },
      ],
      expectedOutput: "['rope', 'map']\n2",
      hints: [
        "Every new backpack should start with an empty list of its own.",
        "Which list method adds one item to the end?",
        "Blank 1: <code>[]</code>. Blank 2: <code>append</code>.",
      ],
      explain: "This is composition: the object owns a list (<code>self.items</code>) and manages it through methods. Creating the empty list in <code>__init__</code> guarantees every backpack gets its own — they never share contents.",
    },
    {
      id: "s10e7",
      type: "fix",
      title: "The Selfless Wizard",
      prompt: "<p>Merlin crashes with a <code>TypeError</code> when he tries to cast. Fix the class so it prints <code>Merlin casts Lightning!</code></p>",
      code: 'class Wizard:\n    def __init__(self, name):\n        self.name = name\n    def cast(spell):\n        print(f"{self.name} casts {spell}!")\n\nmerlin = Wizard("Merlin")\nmerlin.cast("Lightning")',
      solution: 'class Wizard:\n    def __init__(self, name):\n        self.name = name\n    def cast(self, spell):\n        print(f"{self.name} casts {spell}!")\n\nmerlin = Wizard("Merlin")\nmerlin.cast("Lightning")',
      expectedOutput: "Merlin casts Lightning!",
      hints: [
        "Compare <code>cast</code>'s parameters with <code>__init__</code>'s. What's missing?",
        "When you call <code>merlin.cast(\"Lightning\")</code>, Python secretly passes <code>merlin</code> as the first argument — but <code>cast</code> has no slot for it.",
        "Change the definition to <code>def cast(self, spell):</code>.",
      ],
      explain: "Every method needs <code>self</code> first. <code>merlin.cast(\"Lightning\")</code> actually sends two things — merlin and the spell — so <code>def cast(spell)</code> gets one argument too many, and <code>self.name</code> wouldn't exist either.",
    },
    {
      id: "s10e8",
      type: "code",
      title: "Raise the Kitten",
      prompt:
        "<p>The citadel's <code>Animal</code> class is provided in the starter. Write a class <code>Cat</code> that <strong>inherits</strong> from <code>Animal</code> and <strong>overrides</strong> <code>speak()</code> to return <code>Meow! I am &lt;name&gt;</code>.</p>" +
        "<p>Don't write a new <code>__init__</code> — the inherited one already stores the name. The graders will build cats and call their methods.</p>",
      starter: 'class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return f"{self.name} makes a sound"\n\n# Write class Cat below: inherit from Animal,\n# override speak() to return "Meow! I am <name>"\n',
      solution: 'class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return f"{self.name} makes a sound"\n\nclass Cat(Animal):\n    def speak(self):\n        return f"Meow! I am {self.name}"',
      tests: [
        { expr: 'Cat("Mia").speak()', expected: "'Meow! I am Mia'" },
        { expr: 'Cat("Mia").name', expected: "'Mia'" },
        { expr: 'isinstance(Cat("Mia"), Animal)', expected: "True" },
      ],
      hints: [
        "Inheritance syntax: put the parent class in parentheses — <code>class Cat(Animal):</code>.",
        "You only need to define <code>speak</code>; <code>__init__</code> is inherited from Animal for free.",
        "Inside the class: <code>def speak(self):</code> returning <code>f\"Meow! I am {self.name}\"</code> — note it <em>returns</em>, not prints.",
      ],
      explain: "<code>class Cat(Animal):</code> makes Cat inherit everything from Animal, including <code>__init__</code> — so <code>Cat(\"Mia\")</code> still stores the name. Defining <code>speak</code> again overrides the parent's version with cat-flavored behavior.",
    },
    {
      id: "s10e9",
      type: "code",
      boss: true,
      title: "Forge the Hero Class",
      prompt:
        "<p>Boss fight! Forge the citadel's <code>Hero</code> class from scratch:</p>" +
        "<ul><li><code>__init__(self, name)</code> — store <code>self.name</code> and set <code>self.hp</code> to <code>100</code>.</li>" +
        "<li><code>take_damage(self, amount)</code> — lower <code>hp</code> by <code>amount</code>, but never below <code>0</code>.</li>" +
        "<li><code>is_alive(self)</code> — return <code>True</code> if <code>hp</code> is above 0, else <code>False</code>.</li>" +
        "<li><code>__str__(self)</code> — return the string <code>&lt;name&gt; (&lt;hp&gt; HP)</code>, e.g. <code>Zara (100 HP)</code>.</li></ul>" +
        "<p>The graders will create heroes, deal damage (including a massive 150-point hit!), and check every method.</p>",
      starter: "class Hero:\n    def __init__(self, name):\n        # store the name, start hp at 100\n        pass\n\n    # add take_damage(amount), is_alive(), and __str__\n",
      solution: 'class Hero:\n    def __init__(self, name):\n        self.name = name\n        self.hp = 100\n    def take_damage(self, amount):\n        self.hp = max(0, self.hp - amount)\n    def is_alive(self):\n        return self.hp > 0\n    def __str__(self):\n        return f"{self.name} ({self.hp} HP)"',
      tests: [
        { expr: 'Hero("Zara").hp', expected: "100" },
        { expr: 'str(Hero("Zara"))', expected: "'Zara (100 HP)'" },
        { expr: "h.hp", expected: "70" },
        { expr: "k.hp", expected: "0" },
        { expr: "k.is_alive()", expected: "False" },
      ],
      testSetup: 'h = Hero("Rex")\nh.take_damage(30)\nk = Hero("Mo")\nk.take_damage(150)',
      hints: [
        "Four methods total, and every single one takes <code>self</code> as its first parameter.",
        "For the never-below-zero rule, <code>max(0, self.hp - amount)</code> picks whichever is bigger — 0 or the reduced hp.",
        "Skeleton: <code>__init__</code> sets <code>self.name</code> and <code>self.hp = 100</code>; <code>take_damage</code> uses <code>max(0, ...)</code>; <code>is_alive</code> returns <code>self.hp &gt; 0</code>; <code>__str__</code> returns <code>f\"{self.name} ({self.hp} HP)\"</code>.",
      ],
      explain: "This is the whole stage in one class: <code>__init__</code> sets up state, methods change and inspect it through <code>self</code>, <code>max(0, ...)</code> guards the edge case where damage exceeds hp, and <code>__str__</code> makes heroes print beautifully. You're officially object-oriented!",
    },
  ],

  quiz: {
    questions: [
      {
        prompt: "When does __init__ run?",
        options: [
          "When the class is defined",
          "Automatically, each time a new object is created",
          "Only when you call obj.__init__() yourself",
          "When the program ends",
        ],
        answerIndex: 1,
        explain: "Calling Potion(...) builds the object and runs __init__ on it automatically — it's the setup method.",
      },
      {
        prompt: "What does this print?",
        code: "class Cat:\n    def __init__(self):\n        self.lives = 9\n\nfelix = Cat()\nprint(felix.lives)",
        options: ["9", "self.lives", "an error", "0"],
        answerIndex: 0,
        explain: "Cat() runs __init__, which stores 9 on the new object; felix.lives reads it back.",
      },
      {
        prompt: "Inside a method, self refers to…",
        options: [
          "the class blueprint",
          "the object the method was called on",
          "the previous object created",
          "a global variable",
        ],
        answerIndex: 1,
        explain: "In felix.meow(), Python passes felix as self — each call binds self to the object before the dot.",
      },
      {
        prompt: "Which special method controls what print(obj) shows?",
        options: ["__init__", "__print__", "__str__", "__show__"],
        answerIndex: 2,
        explain: "print(obj) calls obj.__str__() and displays the string it returns.",
      },
      {
        prompt: "What does class Ninja(Hero): mean?",
        options: [
          "Ninja creates a Hero object",
          "Ninja inherits from Hero",
          "Hero inherits from Ninja",
          "Ninja and Hero are merged into one class",
        ],
        answerIndex: 1,
        explain: "The class in parentheses is the parent: Ninja inherits Hero's methods and attributes, and can override them.",
      },
    ],
  },
});
