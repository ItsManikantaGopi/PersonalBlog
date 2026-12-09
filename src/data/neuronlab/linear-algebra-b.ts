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
};
