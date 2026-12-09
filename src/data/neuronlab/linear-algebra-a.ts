import type { Lesson } from "./types";

export const vectors: Lesson = {
  id: "vectors",
  title: "Vectors",
  summary: "Two numbers that get someone to the right street corner, and everything built on them.",
  video: {
    title: "Vectors, what even are they?",
    href: "https://www.youtube.com/watch?v=fNk_zzaMoSs",
  },
  steps: [
    {
      label: "Three blocks east, two north",
      kind: "Concept",
      body: [
        "You are on a street corner and you need to tell someone where to meet you. Pointing is no use down a phone. <strong>Three blocks east, two blocks north</strong> is, and nothing shorter will do.",
        "Two numbers, in a fixed order: <strong>[3, 2]</strong>. That pair is a <strong>vector</strong>.",
      ],
      state: {
        vectors: [{ v: [3, 2], label: "3 east, 2 north", role: "subject" }],
      },
    },
    {
      label: "The arrow is the instruction",
      kind: "Concept",
      body: [
        "Draw it with its tail on the corner you set off from and its tip where you end up. Nothing is lost going between the arrow and the pair of numbers. You think in pictures and compute in numbers.",
        "A minus sign reverses a direction. East counts as positive, so <strong>-2</strong> in the first slot means two blocks west.",
      ],
      state: {
        vectors: [
          { v: [3, 2], label: "3 east, 2 north", role: "subject" },
          { v: [-2, 3], label: "2 west, 3 north", kind: "secondary" },
          { v: [1, -3], label: "1 east, 3 south", kind: "secondary" },
        ],
      },
      note: {
        title: "Why every tail sits on the same corner",
        text: "That corner is called the origin. Starting every arrow there is what makes its two numbers unique: an arrow left floating would need its starting corner quoted as well.",
      },
    },
    {
      label: "One walk, then the other",
      kind: "Step",
      body: [
        "Walk 3 east and 2 north. From there walk 1 west and 2 north. One walk would have got you to the same corner: <strong>2 east, 4 north</strong>.",
        "In numbers, add the first components and add the second. The dull arithmetic and the two walks are the same act.",
      ],
      state: {
        vectors: [
          { v: [3, 2], label: "first walk", kind: "secondary", role: "compare" },
          { v: [-1, 2], label: "second walk", kind: "secondary", role: "compare" },
          { v: [2, 4], label: "one walk instead", kind: "result", role: "subject" },
        ],
      },
    },
    {
      label: "The same walk twice",
      kind: "Step",
      body: [
        "Add a walk to itself and you get the same direction, twice as far. Write it <strong>2v</strong>.",
        "The 2 is called a <strong>scalar</strong>, because scaling is the whole of what it does.",
      ],
      state: {
        vectors: [
          { v: [1.5, 1], label: "v", kind: "secondary", role: "compare" },
          { v: [3, 2], label: "2v", kind: "result", role: "subject" },
        ],
      },
    },
    {
      label: "Part-way, and backwards",
      kind: "Step",
      body: [
        "Any number is allowed. <strong>0.5v</strong> is half the walk. <strong>-v</strong> is the same walk taken in reverse, which lands you where you would be had you set off the opposite way.",
        "Apart from that flip, the direction is untouched. Only the length changes.",
      ],
      state: {
        vectors: [
          { v: [1.5, 1], label: "v", kind: "secondary", role: "compare" },
          { v: [-1.5, -1], label: "-v", kind: "result", role: "subject" },
        ],
      },
      facts: {
        rows: [
          ["2v", "[3, 2]"],
          ["0.5v", "[0.75, 0.5]"],
          ["-v", "[-1.5, -1]"],
        ],
      },
    },
    {
      label: "How far away you ended up",
      kind: "Result",
      body: [
        "Walk 3 east and 4 north and you have covered 7 blocks of pavement, but you are 5 blocks from where you started. Pythagoras: the square root of 9 + 16.",
        "That 5 is the <strong>length</strong> of the vector, and it is everywhere later on: the size of a gradient, the magnitude of a weight, how far a prediction sits from the truth.",
      ],
      state: {
        vectors: [{ v: [3, 4], label: "|v| = 5", role: "subject" }],
      },
      facts: {
        rows: [
          ["|[3, 4]|", "5"],
          ["|[1, 1]|", "1.414…"],
          ["|[0, 0]|", "0"],
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Everything downstream is built from those two moves. A neural network layer adds and scales. Gradient descent adds a scaled gradient to a weight vector.",
        "An embedding is a destination in a space like this one, with 768 directions instead of 2. You cannot picture 768 and you do not need to: the arithmetic is identical, and the two-dimensional intuition carries further than it has any right to.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "weights", kind: "secondary", role: "compare" },
          { v: [-0.8, 1.6], label: "-gradient", kind: "ghost", role: "muted" },
          { v: [1.2, 2.6], label: "after one step", kind: "result", role: "subject" },
        ],
      },
      note: {
        title: "The whole of gradient descent",
        text: "new weights = old weights + (learning rate) x (-gradient). That is vector addition and scalar multiplication, and nothing else.",
      },
    },
  ],
  practice: [
    {
      concept: "Adding two vectors",
      worked: {
        ask: "Walk <strong>[3, 2]</strong>, then walk <strong>[1, -3]</strong>. Where do you end up?",
        figure: {
          vectors: [
            { v: [3, 2], label: "u", kind: "basis", role: "compare" },
            { v: [1, -3], label: "v", kind: "basis", role: "muted" },
            { v: [4, -1], label: "u + v", kind: "result", role: "subject" },
          ],
          range: 6,
        },
        solution: [
          "Addition is one walk after the other, so count each direction on its own.",
          "East: 3 then 1 more, which is 4.",
          "North: 2, then 3 <em>south</em>, which is 2 - 3 = -1.",
          "So you finish 4 east and 1 south of where you started.",
        ],
        answer: "[4, -1]",
      },
      practice: [
        {
          ask: "Add <strong>[5, 1]</strong> and <strong>[-2, 4]</strong>.",
          hint: "Add the easts together, then the norths together. Nothing else happens.",
          solution: ["East: 5 + (-2) = 3.", "North: 1 + 4 = 5."],
          answer: "[3, 5]",
        },
        {
          ask: "Add <strong>[2, -6]</strong> and <strong>[-2, 6]</strong>. What does the result tell you about the two vectors?",
          hint: "Work out the answer first, then ask what kind of walk returns you to your own front door.",
          solution: [
            "East: 2 + (-2) = 0.",
            "North: -6 + 6 = 0.",
            "You are back at the origin, so the second walk undoes the first exactly.",
            "That makes them opposites: same length, opposite direction.",
          ],
          answer: "[0, 0] — the two vectors are opposites",
        },
        {
          ask: "Add three in a row: <strong>[1, 2] + [3, -1] + [-2, 4]</strong>.",
          hint: "Three walks is still one column at a time. Order does not matter.",
          solution: ["East: 1 + 3 - 2 = 2.", "North: 2 - 1 + 4 = 5."],
          answer: "[2, 5]",
        },
      ],
    },
    {
      concept: "Scaling a vector",
      worked: {
        ask: "What is <strong>2 x [3, -1]</strong>?",
        figure: {
          vectors: [
            { v: [3, -1], label: "v", kind: "basis", role: "compare" },
            { v: [6, -2], label: "2v", kind: "result", role: "subject" },
          ],
          range: 7,
        },
        solution: [
          "Scaling is walking the same instruction more than once, so both numbers grow by the same factor.",
          "East: 2 x 3 = 6.",
          "North: 2 x (-1) = -2.",
          "The arrow points exactly the same way; it is twice as long.",
        ],
        answer: "[6, -2]",
      },
      practice: [
        {
          ask: "What is <strong>3 x [-2, 1]</strong>?",
          solution: ["East: 3 x (-2) = -6.", "North: 3 x 1 = 3."],
          answer: "[-6, 3]",
        },
        {
          ask: "What is <strong>&frac12; x [6, -4]</strong>?",
          hint: "A scale below 1 shortens the arrow without turning it.",
          solution: ["East: 6 / 2 = 3.", "North: -4 / 2 = -2.", "Same direction, half the length."],
          answer: "[3, -2]",
        },
        {
          ask: "What is <strong>-1 x [4, 3]</strong>, and what has the minus sign done to the arrow?",
          hint: "Negate both numbers, then picture where the arrow now points.",
          solution: [
            "East: -1 x 4 = -4.",
            "North: -1 x 3 = -3.",
            "Every step of the walk is reversed, so the arrow turns to point the opposite way.",
            "Its length does not change: a negative scale flips, it does not stretch.",
          ],
          answer: "[-4, -3] — same length, opposite direction",
        },
      ],
    },
    {
      concept: "Scale and add together",
      worked: {
        ask: "Work out <strong>2 x [1, 3] + 4 x [2, -1]</strong>.",
        solution: [
          "Do the scaling first, because it changes what you are adding.",
          "2 x [1, 3] = [2, 6].",
          "4 x [2, -1] = [8, -4].",
          "Then add: east 2 + 8 = 10, north 6 - 4 = 2.",
        ],
        answer: "[10, 2]",
      },
      practice: [
        {
          ask: "Work out <strong>3 x [1, 2] - 2 x [2, 1]</strong>.",
          hint: "Subtracting is adding the negative, so scale the second one by -2.",
          solution: [
            "3 x [1, 2] = [3, 6].",
            "-2 x [2, 1] = [-4, -2].",
            "Add: east 3 - 4 = -1, north 6 - 2 = 4.",
          ],
          answer: "[-1, 4]",
        },
        {
          ask: "Find the number <strong>k</strong> so that <strong>k x [2, 5]</strong> lands on <strong>[6, 15]</strong>.",
          hint: "One scale has to work for both numbers at once. Check the second after you find it from the first.",
          solution: [
            "From the east number: 2k = 6, so k = 3.",
            "Check the north number: 3 x 5 = 15. It agrees.",
            "One value of k fits both, which is why [6, 15] sits on the same line as [2, 5].",
          ],
          answer: "k = 3",
        },
      ],
    },
    {
      concept: "How long is the arrow",
      worked: {
        ask: "How far from the origin is <strong>[3, 4]</strong>?",
        figure: {
          vectors: [{ v: [3, 4], label: "length 5", kind: "result", role: "subject" }],
          range: 6,
        },
        solution: [
          "The walk is 3 east then 4 north, and those two legs meet at a right angle.",
          "So the straight-line distance is the hypotenuse of a 3 by 4 triangle.",
          "Length = &radic;(3&sup2; + 4&sup2;) = &radic;(9 + 16) = &radic;25.",
        ],
        answer: "5",
      },
      practice: [
        {
          ask: "How long is <strong>[6, 8]</strong>?",
          hint: "It is the 3-4-5 triangle again, at twice the size.",
          solution: ["&radic;(36 + 64) = &radic;100.", "Twice [3, 4], so twice the length of 5."],
          answer: "10",
        },
        {
          ask: "How long is <strong>[-5, 12]</strong>?",
          hint: "Squaring removes the minus sign, so direction cannot change a length.",
          solution: ["(-5)&sup2; = 25 and 12&sup2; = 144.", "&radic;(25 + 144) = &radic;169."],
          answer: "13",
        },
        {
          ask: "How long is <strong>[0, -7]</strong>? Do it without the square root if you can see why.",
          hint: "Draw it. Does this walk have two legs, or one?",
          solution: [
            "There is no east leg at all, so the walk is a straight line 7 units south.",
            "The length is just 7. The formula agrees: &radic;(0 + 49) = 7.",
          ],
          answer: "7",
        },
      ],
    },
  ],
};

export const linearCombinations: Lesson = {
  id: "linear-combinations",
  title: "Linear Combinations & Span",
  summary: "Two moves, any amount of each, and the question of which corners you can reach.",
  video: {
    title: "Linear combinations, span, and basis vectors",
    href: "https://www.youtube.com/watch?v=k7RM-ot2NWY",
  },
  steps: [
    {
      label: "The two moves hiding in [3, 2]",
      kind: "Concept",
      body: [
        "The instruction <strong>[3, 2]</strong> already names two moves you never write down: one block east, and one block north. Three of the first, two of the second.",
        "Those two have names, <strong>i</strong> and <strong>j</strong>. Coordinates were always instructions for scaling and adding.",
      ],
      state: {
        vectors: [
          { v: [1, 0], label: "i = one east", kind: "basis", role: "compare" },
          { v: [0, 1], label: "j = one north", kind: "basis", role: "compare" },
          { v: [3, 2], label: "3i + 2j", kind: "result", role: "subject" },
        ],
      },
    },
    {
      label: "Any two moves will do",
      kind: "Concept",
      body: [
        "The two moves need not be east and north. Take <strong>v</strong>, two east and one north, and <strong>w</strong>, one west and one north.",
        "Two of v, minus one of w, lands three blocks due east. Scaling each and adding is called a <strong>linear combination</strong>.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "v", kind: "basis", role: "compare" },
          { v: [-1, 1], label: "w", kind: "basis", role: "compare" },
          { v: [3, 0], label: "2v - w", kind: "result", role: "subject" },
        ],
      },
      note: {
        title: "What is not allowed",
        text: "Scaling and adding, and nothing else. No multiplying two vectors together, no squaring, no bending. That restriction is what the word linear is doing, and almost everything in this course obeys it.",
      },
    },
    {
      label: "Turn the two dials",
      kind: "Step",
      body: [
        "Change the two amounts and the tip moves. Half of v plus one and a half of w lands on <strong>[-0.5, 2]</strong>.",
        "Fractions are allowed and so are negatives: half a block west, two blocks north.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "v", kind: "basis", role: "compare" },
          { v: [-1, 1], label: "w", kind: "basis", role: "compare" },
          { v: [-0.5, 2], label: "0.5v + 1.5w", kind: "result", role: "subject" },
        ],
      },
    },
    {
      label: "Everywhere you can reach",
      kind: "Step",
      body: [
        "Now let both amounts run over every number. The shaded region is every corner those two moves can reach, and it is called the <strong>span</strong> of v and w.",
        "Because v and w point in different directions, the span is the whole plane. Any target at all, reached by exactly one pair of amounts.",
      ],
      state: {
        span: [
          [2, 1],
          [-1, 1],
        ],
        vectors: [
          { v: [2, 1], label: "v", kind: "basis", role: "compare" },
          { v: [-1, 1], label: "w", kind: "basis", role: "compare" },
          { v: [-0.5, 2], label: "one of them", kind: "ghost", role: "muted" },
        ],
      },
      note: {
        title: "Where the city stops and the plane does not",
        text: "A real city has a block size and an edge. The span has neither: the two amounts can be any numbers at all. Everything else about the walking picture is exact.",
      },
    },
    {
      label: "Unless both run along one street",
      kind: "Limit",
      body: [
        "Let the second move be the first one reversed and half as long again. Scaling and adding those two can never leave that one street.",
        "The span has shrunk from the whole plane to a single line through the origin. The second move is <strong>redundant</strong>: it offers nothing the first did not already give you.",
      ],
      state: {
        span: [[2, 1]],
        vectors: [
          { v: [2, 1], label: "v", kind: "basis", role: "subject" },
          { v: [-3, -1.5], label: "w = -1.5v", kind: "ghost", role: "muted" },
        ],
      },
      note: {
        title: "This is not a corner case",
        text: "Nearly-redundant features are the normal condition of real data, and they are what makes a matrix hard to invert and a model unstable.",
      },
    },
    {
      label: "And if you cannot move at all",
      kind: "Limit",
      body: [
        "If both moves are zero, you never leave the corner you started on. The span is that single point.",
        "So the span of two vectors in the plane is one of exactly three things: a plane, a line, or a point. Which one you get is the question the determinant answers later.",
      ],
      state: {
        grid: "faint",
        vectors: [{ v: [0, 0], label: "span = {0}", role: "subject" }],
      },
      facts: {
        rows: [
          ["Different directions", "the plane"],
          ["Same line", "a line"],
          ["Both zero", "a point"],
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "The columns of a weight matrix are vectors. Their span is the set of outputs that layer can possibly produce.",
        "If the columns are redundant, the layer has fewer genuinely distinct outputs than its shape suggests. The parameter count says one thing; the span says what the layer can actually do.",
      ],
      state: {
        span: [
          [2, 1],
          [-1, 1],
        ],
        vectors: [
          { v: [2, 1], label: "column 1", kind: "basis", role: "compare" },
          { v: [-1, 1], label: "column 2", kind: "basis", role: "compare" },
        ],
      },
    },
  ],
};
