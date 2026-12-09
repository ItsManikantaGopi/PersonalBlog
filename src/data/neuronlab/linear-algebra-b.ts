import type { Lesson } from "./types";

export const linearIndependence: Lesson = {
  id: "linear-independence",
  title: "Independence & Basis",
  summary: "When a vector earns its place, and what a minimal set of directions buys you.",
  steps: [
    {
      label: "Does it add anything?",
      kind: "Concept",
      body: [
        "A set of vectors is <strong>linearly independent</strong> when none of them lies in the span of the others. Each one points somewhere genuinely new.",
        "Drop any one of them and the span shrinks. That is the test, and it is the whole definition.",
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
      label: "A passenger",
      kind: "Limit",
      body: [
        "Here the third vector is just v + w. It was reachable before it was added, so adding it changes nothing about what can be reached.",
        "Three vectors, two directions. The set is <strong>dependent</strong>, and one of them is along for the ride.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "v", kind: "basis" },
          { v: [-1, 2], label: "w", kind: "basis" },
          { v: [1, 3], label: "v + w", kind: "ghost" },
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
        "A <strong>basis</strong> is an independent set whose span is the whole space. Enough vectors to reach everywhere, and not one more than needed.",
        "The payoff: every point has exactly one set of coordinates. Independence rules out a second way of writing the same point; spanning rules out points you cannot write at all.",
      ],
      state: {
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
          { v: [3, 2], label: "3i + 2j — the only way", kind: "result" },
        ],
      },
    },
    {
      label: "Not the only basis",
      kind: "Variation",
      body: [
        "i and j are convenient, not special. Any two independent vectors will do the job just as well.",
        "The same point now reads as different numbers, because the numbers were never properties of the point. They were always answers to the question <em>how much of each of these?</em>",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "b1", kind: "basis" },
          { v: [-1, 1], label: "b2", kind: "basis" },
          { v: [3, 2], label: "same point", kind: "result" },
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
        "Every basis of a given space has the same number of vectors. That count is the <strong>dimension</strong>.",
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
        "This is the honest version of what people mean by the capacity of a representation. A 768-dimensional embedding has 768 independent directions available — at most.",
        "If the vectors a model actually produces lie near a 40-dimensional subspace, the other 728 directions are unused, and the useful dimension is 40. Measuring that gap is what PCA does.",
      ],
      state: {
        span: [[2, 1]],
        vectors: [
          { v: [2, 1], label: "the direction used", kind: "basis" },
          { v: [-1, 2], label: "available, unused", kind: "ghost" },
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
      label: "Move every point at once",
      kind: "Concept",
      body: [
        "A <strong>transformation</strong> takes every point of the plane and sends it somewhere. Picture the whole grid as a sheet that stretches and rotates, carrying every point with it.",
        "Here is the plane before anything happens: the grid square, i and j in their usual places.",
      ],
      state: {
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
        ],
      },
    },
    {
      label: "Linear means the grid stays a grid",
      kind: "Concept",
      body: [
        "A transformation is <strong>linear</strong> when lines stay lines and the origin stays put. No curving, no tearing, no sliding the whole sheet sideways.",
        "Visually: the grid lines stay straight, stay parallel, and stay evenly spaced. That is a strong restriction, and it is what makes the arithmetic so simple.",
      ],
      state: {
        matrix: [2, 1, 0, 1],
        vectors: [
          { v: [1, 0], label: "i lands here", kind: "basis" },
          { v: [0, 1], label: "j lands here", kind: "basis" },
        ],
      },
    },
    {
      label: "Only two arrows matter",
      kind: "Step",
      body: [
        "Because the transformation is linear, knowing where i and j land tells you where <em>everything</em> lands.",
        "Any point was 3 of i plus 2 of j. After the move it is 3 of the new i plus 2 of the new j. The recipe survives; only the ingredients changed.",
      ],
      state: {
        matrix: [2, 1, 0, 1],
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
          { v: [3, 2], label: "3i + 2j, still", kind: "result" },
        ],
      },
    },
    {
      label: "That is all a matrix is",
      kind: "Concept",
      body: [
        "Write where i lands in the first column, where j lands in the second. That is the matrix.",
        "Here i lands on [2, 0] and j lands on [1, 1], so the matrix is <strong>[2 1; 0 1]</strong>. Every number in a matrix is a coordinate of a landing place.",
      ],
      state: {
        matrix: [2, 1, 0, 1],
        vectors: [
          { v: [1, 0], label: "column 1 = [2, 0]", kind: "basis" },
          { v: [0, 1], label: "column 2 = [1, 1]", kind: "basis" },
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
        vectors: [{ v: [3, 2], label: "[3, 2] -> [8, 2]", kind: "result" }],
      },
    },
    {
      label: "A rotation",
      kind: "Variation",
      body: [
        "Turn the plane a quarter turn anticlockwise. i, which pointed right, now points up. j, which pointed up, now points left.",
        "So the matrix is <strong>[0 -1; 1 0]</strong>. Nothing was memorised — it was read straight off the picture.",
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
        "Not every transformation preserves the plane. This one sends both basis vectors onto the same line, and the entire plane is squashed onto it.",
        "Two dimensions in, one dimension out. Information has been destroyed: many different starting points now sit on top of each other, and nothing can tell them apart again.",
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
