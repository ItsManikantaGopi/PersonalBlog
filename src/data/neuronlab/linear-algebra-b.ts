import type { Lesson } from "./types";

export const linearIndependence: Lesson = {
  id: "linear-independence",
  title: "Independence & Basis",
  summary: "When a move earns its place, and what a smallest set of directions buys you.",
  steps: [
    {
      label: "Does every move earn its place?",
      kind: "Concept",
      body: [
        "You are allowed two moves: <strong>v</strong>, two east and one north, and <strong>w</strong>, one west and two north. Any amount of each, added together.",
        "Between them they reach every corner in the city. The question for any set of moves is whether each one is pulling its weight.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "v", kind: "basis" },
          { v: [-1, 2], label: "w", kind: "basis" },
        ],
        span: [
          [2, 1],
          [-1, 2],
        ],
      },
    },
    {
      label: "Take one away and look",
      kind: "Step",
      body: [
        "Withdraw w. What you can reach collapses from the whole city to a single street, so w was doing real work that v cannot do for it.",
        "A set of vectors is <strong>linearly independent</strong> when dropping any one of them shrinks the span like that. Each one points somewhere genuinely new.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "v", kind: "basis", role: "subject" },
          { v: [-1, 2], label: "w, withdrawn", kind: "ghost", role: "muted" },
        ],
        span: [[2, 1]],
      },
    },
    {
      label: "A passenger",
      kind: "Limit",
      body: [
        "Hand back w and add a third move: v followed by w, in one go. It lands on a corner the first two could already reach, so it widens nothing.",
        "Three moves, two directions. The set is <strong>dependent</strong>, and one of them is along for the ride.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "v", kind: "basis", role: "compare" },
          { v: [-1, 2], label: "w", kind: "basis", role: "compare" },
          { v: [1, 3], label: "v + w", kind: "ghost", role: "subject" },
        ],
      },
      note: {
        title: "In two dimensions",
        text: "Any three vectors are dependent, always. There is only room for two independent directions in a plane.",
      },
    },
    {
      label: "A basis",
      kind: "Concept",
      body: [
        "A <strong>basis</strong> is a set of moves that is independent and reaches everywhere. Enough to get to any corner, and not one move more than that.",
        "The payoff: every corner has exactly one set of directions. Reaching everywhere rules out corners you cannot describe; independence rules out a second way of describing the same corner.",
      ],
      state: {
        vectors: [
          { v: [1, 0], label: "i", kind: "basis", role: "compare" },
          { v: [0, 1], label: "j", kind: "basis", role: "compare" },
          { v: [3, 2], label: "3i + 2j, the only way", kind: "result", role: "subject" },
        ],
      },
    },
    {
      label: "Not the only basis",
      kind: "Variation",
      body: [
        "East and north are convenient, not special. A town whose streets run on the diagonal gives directions along those instead, and any two independent moves do the job.",
        "The corner has not moved. Its numbers have, because the numbers were never a property of the corner. They answer the question <em>how much of each of these?</em>",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "b1", kind: "basis", role: "compare" },
          { v: [-1, 1], label: "b2", kind: "basis", role: "compare" },
          { v: [3, 2], label: "same corner", kind: "result", role: "subject" },
        ],
      },
      facts: {
        rows: [
          ["In the i, j basis", "[3, 2]"],
          ["In the b1, b2 basis", "[1.67, 0.33]"],
        ],
      },
    },
    {
      label: "Dimension",
      kind: "Result",
      body: [
        "Whichever pair of moves you pick, naming a corner on flat ground takes exactly two numbers. Every basis of a given space has the same number of vectors, and that count is the <strong>dimension</strong>.",
        "It is not a fact about any one basis; it is a fact about the space. The plane has dimension 2 no matter which pair of arrows you choose to describe it with.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "b1", kind: "basis" },
          { v: [-1, 1], label: "b2", kind: "basis" },
        ],
        span: [
          [2, 1],
          [-1, 1],
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "This is the honest version of what people mean by the capacity of a representation. A 768-dimensional embedding has 768 independent directions available, at most.",
        "If the vectors a model actually produces lie near a 40-dimensional subspace, the other 728 directions are unused, and the useful dimension is 40. Measuring that gap is what PCA does.",
      ],
      state: {
        span: [[2, 1]],
        vectors: [
          { v: [2, 1], label: "the direction used", kind: "basis", role: "subject" },
          { v: [-1, 2], label: "available, unused", kind: "ghost", role: "muted" },
        ],
      },
    },
  ],
  practice: [
    {
      concept: "Does every move earn its place?",
      worked: {
        ask: "You are offered two moves, <strong>v = [2, 1]</strong> and <strong>w = [-1, 2]</strong>. Is the pair independent — does each one reach a street the other cannot?",
        figure: {
          vectors: [
            { v: [2, 1], label: "v", kind: "basis", role: "subject" },
            { v: [-1, 2], label: "w", kind: "basis", role: "compare" },
          ],
          span: [
            [2, 1],
            [-1, 2],
          ],
          range: 4,
        },
        solution: [
          "Two moves are dependent only when they run along one street, which means one of them is a multiple of the other.",
          "So look for a k with k x [2, 1] = [-1, 2]. The east numbers demand 2k = -1, so k = -0.5.",
          "Test that k on the north numbers: -0.5 x 1 = -0.5, and we needed 2.",
          "No single k works, so neither move lies on the other's street and each reaches corners the other cannot.",
          "The determinant says the same in one line. Stand the two moves up as columns, [2 -1; 1 2], and compute ad - bc = 2 x 2 - (-1) x 1 = 4 + 1 = 5. Not zero, so independent.",
        ],
        answer: "Independent",
      },
      practice: [
        {
          ask: "Are <strong>[3, 6]</strong> and <strong>[1, 2]</strong> independent?",
          hint: "Hold one up against the other. Is the longer one just the shorter one walked a few times over?",
          solution: [
            "3 x [1, 2] = [3, 6], so the first move is the second taken three times.",
            "It opens no new street, so the pair is dependent.",
            "The determinant agrees: ad - bc = 3 x 2 - 1 x 6 = 6 - 6 = 0.",
          ],
          answer: "Dependent",
        },
        {
          ask: "Are <strong>[1, 3]</strong> and <strong>[2, 5]</strong> independent? Answer with the determinant, then say what a 0 would have meant.",
          hint: "The first move fills the left column of the matrix, the second fills the right.",
          solution: [
            "As columns the pair is [1 2; 3 5], so a = 1, b = 2, c = 3, d = 5.",
            "ad - bc = 1 x 5 - 2 x 3 = 5 - 6 = -1.",
            "That is not zero, so the two moves do not share a street: the pair is independent.",
            "A 0 would have meant both moves run along one line, and that every corner you could reach lies on that line too.",
          ],
          answer: "Independent, determinant -1",
        },
        {
          ask: "Are <strong>[0, 0]</strong> and <strong>[4, 1]</strong> independent? Say what the first move contributes.",
          hint: "How many corners does any amount of the first move reach?",
          solution: [
            "Any amount of the first move leaves you where you started: 7 x [0, 0] = [0, 0].",
            "So dropping it costs you nothing, and a set you can drop a move from is dependent.",
            "The determinant confirms it: ad - bc = 0 x 1 - 4 x 0 = 0 - 0 = 0.",
            "A set holding the zero move is dependent whatever else is in it.",
          ],
          answer: "Dependent — the zero move contributes nothing",
        },
      ],
    },
    {
      concept: "A passenger",
      worked: {
        ask: "You already hold <strong>v = [2, 1]</strong> and <strong>w = [-1, 2]</strong>. A third move <strong>u = [1, 3]</strong> is offered. Does it widen what you can reach?",
        solution: [
          "u widens nothing exactly when it is already a combination of v and w, so look for amounts a and b with a of v plus b of w landing on u.",
          "East: 2a - b = 1.",
          "North: a + 2b = 3.",
          "From the east equation, b = 2a - 1. Put that into the north one: a + 2(2a - 1) = 3, so a + 4a - 2 = 3, so 5a = 5 and a = 1.",
          "Then b = 2 - 1 = 1.",
          "Check: 1 x [2, 1] + 1 x [-1, 2] = [1, 3].",
          "u is the corner you reach by walking v and then w, so it is a passenger: three moves, two directions.",
        ],
        answer: "No — u = v + w, so the set of three is dependent",
      },
      practice: [
        {
          ask: "You hold <strong>[3, 1]</strong> and <strong>[1, 2]</strong>. Write <strong>[5, 5]</strong> as a combination of them.",
          hint: "Two unknown amounts, two coordinates, two equations. Get one amount on its own first.",
          solution: [
            "East: 3a + b = 5.",
            "North: a + 2b = 5.",
            "From the east equation, b = 5 - 3a. Put that into the north one: a + 2(5 - 3a) = 5, so a + 10 - 6a = 5, so 5a = 5 and a = 1.",
            "Then b = 5 - 3 x 1 = 2.",
            "Check: 1 x [3, 1] + 2 x [1, 2] = [3, 1] + [2, 4] = [5, 5].",
          ],
          answer: "[5, 5] = 1 x [3, 1] + 2 x [1, 2]",
        },
        {
          ask: "Three moves are on the table: <strong>[1, 2]</strong>, <strong>[2, 4]</strong> and <strong>[5, 1]</strong>. Is the set independent? Which move could you hand back without losing a single corner?",
          hint: "Take the three pairs in turn and look for one move that is a multiple of another.",
          solution: [
            "Compare the first two: 2 x [1, 2] = [2, 4], so the second is the first walked twice.",
            "That alone makes the set dependent.",
            "Hand back [2, 4]. What is left is [1, 2] and [5, 1], and those are independent: ad - bc = 1 x 1 - 5 x 2 = 1 - 10 = -9.",
            "Two independent moves already reach every corner, so nothing was lost by handing one back.",
          ],
          answer: "Dependent; [2, 4] can go (or [1, 2]), and you still reach everywhere",
        },
        {
          ask: "Take <strong>[1, 0]</strong>, <strong>[0, 1]</strong> and <strong>[4, -3]</strong>. Show the set is dependent, then say why three moves on flat ground are always dependent.",
          hint: "The first two already reach every corner. What does that force about the third?",
          solution: [
            "The first two reach every corner: a of [1, 0] plus b of [0, 1] lands on [a, b], whatever a and b are.",
            "So the third is reachable too, and its amounts can be read straight off: 4 x [1, 0] + (-3) x [0, 1] = [4, -3].",
            "One of the three is a combination of the others, which is what dependent means.",
            "In general, two of the three either reach everywhere — in which case the third is a passenger, as here — or they do not, in which case they already share a street and the set is dependent for that reason. Either way, flat ground never holds three independent directions.",
          ],
          answer: "Dependent: [4, -3] = 4 x [1, 0] - 3 x [0, 1]",
        },
      ],
    },
    {
      concept: "A basis",
      worked: {
        ask: "Is the pair <strong>[2, 1]</strong>, <strong>[-1, 1]</strong> a basis for the city?",
        solution: [
          "A basis has two jobs: reach every corner, and waste nothing.",
          "Take the wasting first. ad - bc = 2 x 1 - (-1) x 1 = 2 + 1 = 3, which is not zero, so neither move is a multiple of the other and the pair is independent.",
          "Now the reaching. Two moves pointing in genuinely different directions turn two dials that fight over nothing, and between them they land on any corner you name.",
          "Both jobs done, with exactly two moves and no spares.",
        ],
        answer: "Yes, it is a basis",
      },
      practice: [
        {
          ask: "Is <strong>[2, 6]</strong>, <strong>[1, 3]</strong> a basis for the city?",
          hint: "A pair fails the moment one move repeats the other. Which of the two jobs does that break?",
          solution: [
            "2 x [1, 3] = [2, 6], so the first move is the second doubled.",
            "The determinant agrees: ad - bc = 2 x 3 - 1 x 6 = 6 - 6 = 0.",
            "Both dials now move you along one street, so you reach a line and not the city.",
            "It is dependent and it does not span: it fails both jobs at once.",
          ],
          answer: "No — the span is only a line",
        },
        {
          ask: "Is <strong>[1, 0]</strong>, <strong>[1, 1]</strong> a basis?",
          solution: [
            "ad - bc = 1 x 1 - 1 x 0 = 1 - 0 = 1, which is not zero, so the two are independent.",
            "Two independent moves on flat ground reach every corner.",
            "So it is a basis — and it is not the east-north one, which is the point: a city has many bases and prefers none of them.",
          ],
          answer: "Yes",
        },
        {
          ask: "Is <strong>[1, 1]</strong>, <strong>[2, 2]</strong>, <strong>[3, 0]</strong> a basis? It does reach every corner, so what disqualifies it?",
          hint: "Check the two jobs one at a time, and do not let the first one passing settle the question.",
          solution: [
            "Reaching: [1, 1] and [3, 0] are independent, since ad - bc = 1 x 0 - 3 x 1 = 0 - 3 = -3, so those two alone already reach every corner.",
            "Wasting nothing: 2 x [1, 1] = [2, 2], so the second move repeats the first.",
            "The set spans but is dependent, which is a basis with a passenger stapled to it.",
            "Hand back [2, 2] and what remains is a basis.",
          ],
          answer: "No — it spans, but [2, 2] is a passenger",
        },
      ],
    },
    {
      concept: "The same corner, different numbers",
      worked: {
        ask: "In the basis <strong>[2, 1]</strong>, <strong>[-1, 1]</strong>, which amounts land on the corner that east and north call <strong>[3, 3]</strong>?",
        solution: [
          "The question a coordinate answers is always the same one: how much of each move?",
          "So we want a of the first move plus b of the second to land on [3, 3].",
          "East: 2a - b = 3.",
          "North: a + b = 3.",
          "Add the two equations and b cancels: 3a = 6, so a = 2.",
          "Then from the north equation, b = 3 - 2 = 1.",
          "Check: 2 x [2, 1] + 1 x [-1, 1] = [4, 2] + [-1, 1] = [3, 3].",
          "The corner has not moved. East and north call it [3, 3]; this basis calls it [2, 1].",
        ],
        answer: "a = 2, b = 1",
      },
      practice: [
        {
          ask: "In the basis <strong>[1, 1]</strong>, <strong>[1, -1]</strong>, which amounts land on <strong>[6, 2]</strong>?",
          hint: "Write the two equations down. Adding them kills one of the letters outright.",
          solution: [
            "East: a + b = 6.",
            "North: a - b = 2.",
            "Add them: 2a = 8, so a = 4.",
            "Then b = 6 - 4 = 2.",
            "Check: 4 x [1, 1] + 2 x [1, -1] = [4, 4] + [2, -2] = [6, 2].",
          ],
          answer: "a = 4, b = 2",
        },
        {
          ask: "A corner is written <strong>[2, -1]</strong> in the basis <strong>[3, 1]</strong>, <strong>[1, 2]</strong>. What are its east-north numbers?",
          hint: "This is the easy direction. You have been handed the amounts, so just walk them.",
          solution: [
            "The two numbers are amounts of the two moves, so walk 2 of the first and then 1 of the second in reverse.",
            "2 x [3, 1] = [6, 2].",
            "(-1) x [1, 2] = [-1, -2].",
            "Add: [6, 2] + [-1, -2] = [5, 0].",
          ],
          answer: "[5, 0]",
        },
        {
          ask: "In the basis <strong>[2, 0]</strong>, <strong>[0, 5]</strong>, which amounts land on <strong>[6, -10]</strong>? Why is this basis easier to read than most?",
          solution: [
            "East: 2a = 6, so a = 3.",
            "North: 5b = -10, so b = -2.",
            "Check: 3 x [2, 0] + (-2) x [0, 5] = [6, 0] + [0, -10] = [6, -10].",
            "Each move changes one coordinate and leaves the other alone, so the two equations never mix and there is nothing to solve.",
          ],
          answer: "a = 3, b = -2",
        },
      ],
    },
    {
      concept: "Dimension",
      worked: {
        ask: "What is the dimension of the span of <strong>[1, 2]</strong> and <strong>[3, 6]</strong>?",
        figure: {
          span: [[1, 2]],
          vectors: [
            { v: [1, 2], label: "the one direction", kind: "basis", role: "subject" },
            { v: [3, 6], label: "3 x [1, 2]", kind: "ghost", role: "muted" },
          ],
          range: 7,
        },
        solution: [
          "Dimension counts the moves in a basis for what the set reaches, so first throw out anything that is not earning its place.",
          "3 x [1, 2] = [3, 6], so the second move repeats the first. Out it goes.",
          "One move is left, and what it reaches is every multiple of [1, 2]: a single street through the origin.",
          "A basis for that street is one move, so the dimension is 1.",
        ],
        answer: "1",
      },
      practice: [
        {
          ask: "What is the dimension of the span of <strong>[2, 1]</strong> and <strong>[1, 3]</strong>?",
          hint: "Count how many of the two survive the independence test.",
          solution: [
            "ad - bc = 2 x 3 - 1 x 1 = 6 - 1 = 5, which is not zero, so neither move repeats the other.",
            "Both are needed, so a basis for their span holds two moves.",
          ],
          answer: "2 — the whole plane",
        },
        {
          ask: "What is the dimension of the span of <strong>[0, 0]</strong> on its own?",
          hint: "List the corners you can reach, then count the moves a basis would need.",
          solution: [
            "Every amount of the move lands on the same place: 5 x [0, 0] = [0, 0].",
            "So the span is the single corner you started on.",
            "Reaching one corner takes no moves at all, so the dimension is 0.",
          ],
          answer: "0",
        },
        {
          ask: "<strong>[1, 0]</strong>, <strong>[0, 1]</strong> and <strong>[2, 7]</strong> all lie on flat ground. What is the dimension of their span, and how many of the three does a basis keep?",
          hint: "Dimension is a fact about what is reached, not about how many moves you were handed.",
          solution: [
            "The first two reach every corner, so the span is the whole plane and the dimension is 2.",
            "The third adds nothing: 2 x [1, 0] + 7 x [0, 1] = [2, 7].",
            "So a basis keeps two of the three. Which two is a choice — [1, 0] and [2, 7] would do as well — but the count of two is not.",
          ],
          answer: "Dimension 2; a basis keeps two of the three",
        },
      ],
    },
  ],
};

export const linearTransformations: Lesson = {
  id: "linear-transformations",
  title: "Matrices as Transformations",
  summary: "A matrix is not a table of numbers. It is a verb: it moves the whole plane.",
  video: {
    title: "Linear transformations and matrices",
    href: "https://www.youtube.com/watch?v=kYB8IZa5AuE",
  },
  steps: [
    {
      label: "The map on a rubber sheet",
      kind: "Concept",
      body: [
        "Picture the city map printed on a sheet of rubber, with a pin through the corner you call the origin. Pull the sheet and every corner on it is carried somewhere new.",
        "That is a <strong>transformation</strong>: it takes every point of the plane and sends it somewhere. Here is the sheet before anything is done to it.",
      ],
      state: {
        vectors: [
          { v: [1, 0], label: "i = one east", kind: "basis" },
          { v: [0, 1], label: "j = one north", kind: "basis" },
        ],
      },
    },
    {
      label: "Linear means the streets stay streets",
      kind: "Concept",
      body: [
        "Now pull. A transformation is <strong>linear</strong> when the streets stay straight, stay parallel and stay evenly spaced, and the pin at the origin does not move.",
        "No curving, no tearing, no sliding the whole sheet sideways. It is a strong restriction, and it is what makes the arithmetic simple.",
      ],
      state: {
        matrix: [2, 1, 0, 1],
        vectors: [
          { v: [1, 0], label: "east lands here", kind: "basis" },
          { v: [0, 1], label: "north lands here", kind: "basis" },
        ],
      },
    },
    {
      label: "Only two arrows matter",
      kind: "Step",
      body: [
        "Because the sheet is still a grid, knowing where east and north land tells you where <em>everything</em> lands.",
        "A corner was 3 easts plus 2 norths. After the pull it is 3 of the new east plus 2 of the new north. The recipe survives; only the ingredients moved.",
      ],
      state: {
        matrix: [2, 1, 0, 1],
        vectors: [
          { v: [1, 0], label: "i", kind: "basis", role: "compare" },
          { v: [0, 1], label: "j", kind: "basis", role: "compare" },
          { v: [3, 2], label: "3i + 2j, still", kind: "result", role: "subject" },
        ],
      },
    },
    {
      label: "That is all a matrix is",
      kind: "Concept",
      body: [
        "Write where east lands in the first column, and where north lands in the second. That is the matrix.",
        "Here east lands on [2, 0] and north on [1, 1], so the matrix is <strong>[2 1; 0 1]</strong>. Every number in a matrix is a coordinate of a landing place.",
      ],
      state: {
        matrix: [2, 1, 0, 1],
        vectors: [
          { v: [1, 0], label: "column 1 = [2, 0]", kind: "basis", role: "compare" },
          { v: [0, 1], label: "column 2 = [1, 1]", kind: "basis", role: "compare" },
        ],
      },
      facts: {
        rows: [
          ["i lands on", "[2, 0]"],
          ["j lands on", "[1, 1]"],
          ["So the matrix is", "[2 1; 0 1]"],
        ],
      },
    },
    {
      label: "Matrix times vector",
      kind: "Step",
      body: [
        "To apply the matrix to [x, y]: take x of the first column, y of the second, and add.",
        "For [3, 2]: three of [2, 0] is [6, 0], two of [1, 1] is [2, 2], and the sum is <strong>[8, 2]</strong>. The rule you were taught at school is just <em>scale the columns and add</em>.",
      ],
      state: {
        matrix: [2, 1, 0, 1],
        vectors: [{ v: [3, 2], label: "[3, 2] -> [8, 2]", kind: "result", role: "subject" }],
      },
    },
    {
      label: "A quarter turn",
      kind: "Variation",
      body: [
        "Turn the whole sheet a quarter turn anticlockwise about the pin. East, which pointed right, now points up. North, which pointed up, now points left.",
        "So the matrix is <strong>[0 -1; 1 0]</strong>. Nothing was memorised. It was read off the picture.",
      ],
      state: {
        matrix: [0, -1, 1, 0],
        vectors: [
          { v: [1, 0], label: "i -> [0, 1]", kind: "basis" },
          { v: [0, 1], label: "j -> [-1, 0]", kind: "basis" },
        ],
      },
    },
    {
      label: "A collapse",
      kind: "Limit",
      body: [
        "Not every pull leaves a city behind. This one flattens the sheet onto a single street: east and north land on the same line, and so does every other corner.",
        "Two dimensions in, one out. Corners that were blocks apart now sit on top of each other, and nothing downstream can tell them apart again.",
      ],
      state: {
        matrix: [1, 2, 0.5, 1],
        span: [[1, 0.5]],
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
        ],
      },
      note: {
        title: "Worth sitting with",
        text: "A layer that collapses its input this way cannot be undone by any later layer. The determinant, two lessons on, detects exactly this.",
      },
    },
  ],
  practice: [
    {
      concept: "Where i and j land",
      worked: {
        ask: "A pull holds the pin and carries <strong>i</strong>, the arrow one step east, onto <strong>[2, 0]</strong>, and <strong>j</strong>, the arrow one step north, onto <strong>[1, 1]</strong>. Write down its matrix.",
        figure: {
          matrix: [2, 1, 0, 1],
          vectors: [
            { v: [1, 0], label: "i lands here", kind: "basis", role: "subject" },
            { v: [0, 1], label: "j lands here", kind: "basis", role: "compare" },
          ],
          range: 3,
        },
        solution: [
          "A matrix is nothing but a record of where those two arrows ended up, so there is no computing to do: only reading and writing down.",
          "Where i landed goes in the first column. [2, 0] puts 2 on the top row and 0 underneath it.",
          "Where j landed goes in the second column. [1, 1] puts 1 on the top row and 1 underneath it.",
          "Read it back in order: top row 2 and 1, bottom row 0 and 1.",
        ],
        answer: "[2 1; 0 1]",
      },
      practice: [
        {
          ask: "A pull carries i onto <strong>[0, 3]</strong> and j onto <strong>[-1, 0]</strong>. What is its matrix?",
          hint: "The first column is where i landed and the second is where j landed. Nothing is multiplied.",
          solution: [
            "First column: [0, 3].",
            "Second column: [-1, 0].",
            "Written out, the top row is 0 and -1, and the bottom row is 3 and 0.",
          ],
          answer: "[0 -1; 3 0]",
        },
        {
          ask: "The matrix is <strong>[3 -2; 1 4]</strong>. Where do i and j land?",
          hint: "Read the columns down the page, not the rows across it.",
          solution: [
            "Take the first column downwards: i lands on [3, 1].",
            "Take the second column downwards: j lands on [-2, 4].",
            "The rows are the trap here. [3, -2] is the top row, and it is not where anything landed.",
          ],
          answer: "i lands on [3, 1], j lands on [-2, 4]",
        },
        {
          ask: "A pull leaves i exactly where it is and carries j onto <strong>[2, 1]</strong>. What is its matrix, and what has it done to the sheet?",
          hint: "An arrow that does not move still fills its column.",
          solution: [
            "i has not moved, so the first column is [1, 0].",
            "j landed on [2, 1], so the second column is [2, 1].",
            "That gives the matrix [1 2; 0 1].",
            "Because i is fixed, the whole line through the pin pointing east is held in place, while everything above it has slid sideways. That is a shear.",
          ],
          answer: "[1 2; 0 1] — a shear",
        },
        {
          ask: "The sheet is given a half turn about the pin, so every arrow ends up pointing the opposite way. Read its matrix off the picture.",
          hint: "You do not need a formula for a turn. Draw the two arrows and see where they point afterwards.",
          solution: [
            "i pointed east. After a half turn it points west, one step: [-1, 0].",
            "j pointed north. After a half turn it points south, one step: [0, -1].",
            "Those two are the columns.",
            "Every corner is handled at once: the pull sends [a, b] to [-a, -b].",
          ],
          answer: "[-1 0; 0 -1]",
        },
      ],
    },
    {
      concept: "Matrix times vector",
      worked: {
        ask: "The pull <strong>[2 1; 0 1]</strong> acts on the corner <strong>[3, 2]</strong>. Where does that corner end up?",
        figure: {
          matrix: [2, 1, 0, 1],
          vectors: [{ v: [3, 2], label: "[3, 2] lands here", kind: "result", role: "subject" }],
          range: 9,
        },
        solution: [
          "The corner was 3 easts and 2 norths. The pull does not touch that recipe; it moves the ingredients.",
          "So take 3 of wherever i landed and 2 of wherever j landed.",
          "i landed on the first column, [2, 0], and 3 x [2, 0] = [6, 0].",
          "j landed on the second column, [1, 1], and 2 x [1, 1] = [2, 2].",
          "Add the two: [6, 0] + [2, 2] = [8, 2].",
          "Scale the columns and add. That is the whole of the rule you were taught at school.",
        ],
        answer: "[8, 2]",
      },
      practice: [
        {
          ask: "Apply <strong>[3 0; 0 2]</strong> to <strong>[2, -1]</strong>.",
          hint: "Scale the first column by 2 and the second by -1, then add.",
          solution: [
            "2 x [3, 0] = [6, 0].",
            "(-1) x [0, 2] = [0, -2].",
            "Add: [6, 0] + [0, -2] = [6, -2].",
          ],
          answer: "[6, -2]",
        },
        {
          ask: "Apply the quarter turn <strong>[0 -1; 1 0]</strong> to <strong>[3, 2]</strong>, then check the answer by turning the page a quarter turn and looking.",
          hint: "The columns are [0, 1] and [-1, 0].",
          solution: [
            "3 x [0, 1] = [0, 3].",
            "2 x [-1, 0] = [-2, 0].",
            "Add: [0, 3] + [-2, 0] = [-2, 3].",
            "The arrow pointed up and to the right. A quarter turn anticlockwise should leave it pointing up and to the left, and [-2, 3] does.",
          ],
          answer: "[-2, 3]",
        },
        {
          ask: "Which corner does <strong>[2 0; 0 3]</strong> carry onto <strong>[6, 6]</strong>?",
          hint: "This pull stretches east and north separately, so each coordinate can be chased back on its own.",
          solution: [
            "The columns are [2, 0] and [0, 3], so a corner [a, b] is carried onto [2a, 3b].",
            "East: 2a = 6, so a = 3.",
            "North: 3b = 6, so b = 2.",
            "Check: 3 x [2, 0] + 2 x [0, 3] = [6, 0] + [0, 6] = [6, 6].",
          ],
          answer: "[3, 2]",
        },
      ],
    },
    {
      concept: "Reading a pull off its description",
      worked: {
        ask: "The sheet is given a quarter turn anticlockwise about the pin. Write its matrix without looking anything up.",
        figure: {
          matrix: [0, -1, 1, 0],
          vectors: [
            { v: [1, 0], label: "i swings up", kind: "basis", role: "subject" },
            { v: [0, 1], label: "j swings left", kind: "basis", role: "compare" },
          ],
          range: 3,
        },
        solution: [
          "Draw i, one step east, and turn it a quarter turn anticlockwise. It now points one step north, so it lands on [0, 1].",
          "Draw j, one step north, and do the same to it. It now points one step west, so it lands on [-1, 0].",
          "First column [0, 1], second column [-1, 0].",
          "Top row 0 and -1, bottom row 1 and 0. Nothing was memorised; it was read off the picture.",
        ],
        answer: "[0 -1; 1 0]",
      },
      practice: [
        {
          ask: "The sheet is flipped top to bottom, about the line through the pin running east. What is the matrix?",
          hint: "One of the two arrows lies along the fold. What happens to it?",
          solution: [
            "i lies along the fold, so the flip leaves it alone: it stays at [1, 0].",
            "j pointed north; the flip sends it the same distance south, to [0, -1].",
            "Columns [1, 0] and [0, -1].",
          ],
          answer: "[1 0; 0 -1]",
        },
        {
          ask: "The whole sheet is stretched to three times its size in every direction, about the pin. What is the matrix, and where does the corner <strong>[2, -1]</strong> go?",
          hint: "Stretching in every direction treats the two arrows alike.",
          solution: [
            "i stretches from [1, 0] out to [3, 0].",
            "j stretches from [0, 1] out to [0, 3].",
            "So the matrix is [3 0; 0 3].",
            "The corner: 2 x [3, 0] + (-1) x [0, 3] = [6, 0] + [0, -3] = [6, -3], which is 3 x [2, -1]. A pull that scales everything equally does to each corner what it did to the arrows.",
          ],
          answer: "[3 0; 0 3], and [2, -1] goes to [6, -3]",
        },
        {
          ask: "A pull swaps east and north: every corner's two numbers change places. Write its matrix, and name the fold the sheet has been turned over about.",
          hint: "If [1, 0] has its numbers swapped, where must i land?",
          solution: [
            "i is [1, 0], and swapping its numbers gives [0, 1]. j is [0, 1], and swapping gives [1, 0].",
            "Columns [0, 1] and [1, 0], so the matrix is [0 1; 1 0].",
            "The corners that do not move are the ones whose two numbers already match: 2 x [0, 1] + 2 x [1, 0] = [2, 2], so [2, 2] stays put, and so does every corner on that diagonal.",
            "A pull that holds a line and moves everything else across it is a reflection, and the held line here is the diagonal through the pin.",
          ],
          answer: "[0 1; 1 0] — a reflection in the diagonal",
        },
      ],
    },
    {
      concept: "A collapse",
      worked: {
        ask: "A pull carries i onto <strong>[2, 1]</strong> and j onto <strong>[4, 2]</strong>. Does the sheet survive as a sheet?",
        figure: {
          matrix: [2, 4, 1, 2],
          span: [[2, 1]],
          vectors: [
            { v: [1, 0], label: "i", kind: "basis", role: "subject" },
            { v: [0, 1], label: "j", kind: "basis", role: "compare" },
          ],
          range: 5,
        },
        solution: [
          "Write the matrix down first: columns [2, 1] and [4, 2], so [2 4; 1 2].",
          "Now hold the two landing places up against each other: 2 x [2, 1] = [4, 2]. They are on one line through the pin.",
          "Every corner lands on some amount of the first column plus some amount of the second, and both of those live on that single line.",
          "So the whole sheet has been creased flat onto the street through [2, 1]. Two directions went in and one came out.",
        ],
        answer: "No — it collapses onto the line through [2, 1]",
      },
      practice: [
        {
          ask: "Does <strong>[1 3; 2 6]</strong> flatten the sheet? If so, onto which line?",
          hint: "Compare the two columns before anything else.",
          solution: [
            "i lands on [1, 2] and j lands on [3, 6].",
            "3 x [1, 2] = [3, 6], so the two landing places share a line.",
            "Everything therefore lands on the line through [1, 2].",
          ],
          answer: "Yes — onto the line through [1, 2]",
        },
        {
          ask: "Does <strong>[1 3; 2 5]</strong> flatten the sheet?",
          hint: "Find the scale the east numbers demand, then try that scale on the north numbers.",
          solution: [
            "i lands on [1, 2] and j lands on [3, 5].",
            "To share a line we would need k x [1, 2] = [3, 5]. The east numbers give k = 3.",
            "Then the north number would have to be 3 x 2 = 6, and it is 5.",
            "The landing places point in different directions, so the sheet stays a sheet.",
          ],
          answer: "No",
        },
        {
          ask: "Under <strong>[2 4; 1 2]</strong>, where do <strong>[2, 0]</strong> and <strong>[0, 1]</strong> land? What does that say about undoing this pull?",
          hint: "Work both out before reading anything into them.",
          solution: [
            "[2, 0]: 2 x [2, 1] + 0 x [4, 2] = [4, 2].",
            "[0, 1]: 0 x [2, 1] + 1 x [4, 2] = [4, 2].",
            "Two different printed dots have been pressed onto the same point of the table.",
            "Shown that point afterwards, nothing could say which dot it was. A collapsing pull throws information away for good, and no later pull can fetch it back.",
          ],
          answer: "Both land on [4, 2] — the pull cannot be undone",
        },
      ],
    },
  ],
};
