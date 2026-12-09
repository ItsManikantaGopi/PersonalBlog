import type { Lesson } from "./types";

export const matrixMultiplication: Lesson = {
  id: "matrix-multiplication",
  title: "Matrix Multiplication",
  summary: "Doing one transformation and then another. The strange rule falls out.",
  video: {
    title: "Matrix multiplication as composition",
    href: "https://www.youtube.com/watch?v=XkY2DOUCWMU",
  },
  steps: [
    {
      label: "One after the other",
      kind: "Concept",
      body: [
        "Rotate the plane, then shear it. The combined effect is itself a linear transformation — grid lines are still straight, parallel and evenly spaced.",
        "So it has a matrix of its own. That matrix is the <strong>product</strong> of the two.",
      ],
      state: {
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
        ],
      },
    },
    {
      label: "First, the rotation",
      kind: "Step",
      body: ["A quarter turn anticlockwise. i goes to [0, 1], j goes to [-1, 0]."],
      state: {
        matrix: [0, -1, 1, 0],
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
        ],
      },
    },
    {
      label: "Then, the shear",
      kind: "Step",
      body: [
        "Now apply the shear [1 1; 0 1] to the already-rotated plane. Each landing place from the last step gets moved again.",
        "i had reached [0, 1]; the shear sends that to [1, 1]. j had reached [-1, 0]; the shear leaves it at [-1, 0].",
      ],
      state: {
        matrix: [1, -1, 1, 0],
        vectors: [
          { v: [1, 0], label: "i -> [1, 1]", kind: "basis" },
          { v: [0, 1], label: "j -> [-1, 0]", kind: "basis" },
        ],
      },
    },
    {
      label: "Read off the product",
      kind: "Result",
      body: [
        "Where did i finish? [1, 1]. Where did j finish? [-1, 0]. Those are the columns of the product: <strong>[1 -1; 1 0]</strong>.",
        "That is all matrix multiplication is. Track each basis vector through both transformations and write down where it ends up.",
      ],
      state: {
        matrix: [1, -1, 1, 0],
        vectors: [
          { v: [1, 0], label: "column 1", kind: "basis" },
          { v: [0, 1], label: "column 2", kind: "basis" },
        ],
      },
      facts: {
        rows: [
          ["Shear", "[1 1; 0 1]"],
          ["Rotation", "[0 -1; 1 0]"],
          ["Shear x Rotation", "[1 -1; 1 0]"],
        ],
      },
    },
    {
      label: "Order matters",
      kind: "Limit",
      body: [
        "Swap them: shear first, then rotate. The result is <strong>[0 -1; 1 1]</strong>, a different matrix.",
        "Rotating a sheared sheet is not the same as shearing a rotated one. Matrix multiplication is <em>not</em> commutative, and the picture makes that obvious rather than arbitrary.",
      ],
      state: {
        matrix: [0, -1, 1, 1],
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
        ],
      },
      note: {
        title: "Right to left",
        text: "In AB, B happens first. The notation reads backwards because it mirrors f(g(x)), where g runs first.",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "A deep network is a long chain of transformations. Stacking linear layers with nothing between them multiplies their matrices — and the product is a single matrix.",
        "Ten stacked linear layers have exactly the power of one. That is precisely why a non-linearity sits between them: it breaks the chain so the composition cannot collapse.",
      ],
      state: {
        matrix: [1.6, 0.4, 0.3, 1.2],
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
        ],
      },
    },
  ],
};

export const determinant: Lesson = {
  id: "determinant",
  title: "The Determinant",
  summary: "One number for how much a transformation stretches space — and whether it destroys it.",
  video: { title: "The determinant", href: "https://www.youtube.com/watch?v=Ip3X9LOh2dk" },
  steps: [
    {
      label: "Watch one square",
      kind: "Concept",
      body: [
        "Take the unit square, the one spanned by i and j. Its area is 1.",
        "Apply a transformation and it becomes a parallelogram. The factor by which its area changed is the <strong>determinant</strong>.",
      ],
      state: {
        unitSquare: true,
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
        ],
      },
    },
    {
      label: "Stretching",
      kind: "Step",
      body: [
        "This matrix doubles widths and triples heights. The square becomes a 2 by 3 rectangle, area 6.",
        "So the determinant is 6. And it is not just this square: <em>every</em> region in the plane has its area multiplied by 6.",
      ],
      state: {
        matrix: [2, 0, 0, 3],
        unitSquare: true,
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
        ],
      },
      facts: {
        rows: [
          ["Matrix", "[2 0; 0 3]"],
          ["det", "6"],
        ],
      },
    },
    {
      label: "Shearing changes nothing",
      kind: "Variation",
      body: [
        "A shear slides the top of the square sideways. The parallelogram looks quite different from the square — but its base and height are unchanged, so its area is still 1.",
        "The determinant is 1. Shape is not area, and the determinant only ever tracks area.",
      ],
      state: {
        matrix: [1, 1, 0, 1],
        unitSquare: true,
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
        ],
      },
    },
    {
      label: "Zero means collapse",
      kind: "Limit",
      body: [
        "Now the transformation that squashed the plane onto a line. The square becomes a flat segment, and a segment has no area.",
        "The determinant is <strong>0</strong>. That single number is the test for whether a transformation destroys a dimension.",
      ],
      state: {
        matrix: [1, 2, 0.5, 1],
        unitSquare: true,
        span: [[1, 0.5]],
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
        ],
      },
      note: {
        title: "The one test worth remembering",
        text: "det = 0 means the columns are dependent, the span has collapsed, and the transformation cannot be undone.",
      },
    },
    {
      label: "Negative means flipped",
      kind: "Variation",
      body: [
        "Swap i and j. No area is lost, but the plane has been turned over: what was anticlockwise is now clockwise.",
        "The determinant is <strong>-1</strong>. The magnitude is the area factor; the sign says whether orientation survived.",
      ],
      state: {
        matrix: [0, 1, 1, 0],
        unitSquare: true,
        vectors: [
          { v: [1, 0], label: "i -> j", kind: "basis" },
          { v: [0, 1], label: "j -> i", kind: "basis" },
        ],
      },
    },
    {
      label: "The formula, finally",
      kind: "Result",
      body: [
        "For [a b; c d] the determinant is <strong>ad - bc</strong>. Check it against the cases above: [2 0; 0 3] gives 6, the shear gives 1, the collapse gives 1 - 1 = 0.",
        "The formula is worth knowing. The picture — area factor, zero means collapse — is worth more.",
      ],
      state: {
        matrix: [2, 1, 1, 1.5],
        unitSquare: true,
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
        ],
      },
      facts: {
        rows: [
          ["[2 0; 0 3]", "6 - 0 = 6"],
          ["[1 1; 0 1]", "1 - 0 = 1"],
          ["[1 2; 0.5 1]", "1 - 1 = 0"],
        ],
      },
    },
  ],
};

export const inverse: Lesson = {
  id: "inverse",
  title: "The Inverse",
  summary: "Running a transformation backwards, and when that is impossible.",
  video: {
    title: "Inverse matrices, column space and null space",
    href: "https://www.youtube.com/watch?v=uQhTuRlWMxw",
  },
  steps: [
    {
      label: "Undoing the move",
      kind: "Concept",
      body: [
        "If a transformation rotated the plane a quarter turn, there is an obvious way to undo it: turn it back.",
        "The matrix that does the undoing is the <strong>inverse</strong>, written A inverse. Apply A, then its inverse, and every point is back where it started.",
      ],
      state: {
        matrix: [0, -1, 1, 0],
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
        ],
      },
    },
    {
      label: "Back to the start",
      kind: "Step",
      body: [
        "A followed by its inverse is the transformation that does nothing: the <strong>identity</strong>, [1 0; 0 1].",
        "Doing nothing is a perfectly good linear transformation. It is the one where i and j stay exactly where they are.",
      ],
      state: {
        vectors: [
          { v: [1, 0], label: "i, home again", kind: "basis" },
          { v: [0, 1], label: "j, home again", kind: "basis" },
        ],
      },
      facts: {
        rows: [
          ["A", "[0 -1; 1 0]"],
          ["A inverse", "[0 1; -1 0]"],
          ["A x A inverse", "[1 0; 0 1]"],
        ],
      },
    },
    {
      label: "Solving equations",
      kind: "Step",
      body: [
        "This is what solving Ax = v means geometrically. You are given where a vector <em>landed</em>, and asked which vector was sent there.",
        "Apply the inverse to v and you have your answer. Every linear system you ever solved was this question.",
      ],
      state: {
        vectors: [
          { v: [8, 2], label: "v, where it landed", kind: "secondary" },
          { v: [3, 2], label: "x, what started there", kind: "result" },
        ],
      },
    },
    {
      label: "When there is no way back",
      kind: "Limit",
      body: [
        "If the transformation squashed the plane onto a line, no inverse exists. Undoing it would mean taking a point on that line and recovering which of infinitely many starting points it came from.",
        "No function can do that. The matrix is <strong>singular</strong>, and the determinant being zero is how you detect it.",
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
        title: "Still solvable, sometimes",
        text: "Ax = v can still have solutions when det is 0 — but only if v happens to lie on the surviving line, and then there are infinitely many.",
      },
    },
    {
      label: "Nearly singular is worse",
      kind: "Limit",
      body: [
        "A determinant of exactly zero is at least honest. A determinant very close to zero is the dangerous case: the inverse exists, but it is enormous.",
        "A tiny change in the input produces a huge change in the answer. This is <strong>ill-conditioning</strong>, and it is why numerical code avoids forming an inverse explicitly.",
      ],
      state: {
        matrix: [1, 2, 0.52, 1],
        unitSquare: true,
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
        ],
      },
      facts: {
        rows: [
          ["det", "-0.04"],
          ["Area factor", "0.04x"],
          ["Inverse scales by", "25x"],
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Training a model is not usually a matter of inverting anything — but the same conditioning shows up as the shape of the loss surface.",
        "A badly conditioned problem is a long thin valley: gradient descent bounces across it instead of running down it. Adam and its relatives exist largely to cope with that geometry.",
      ],
      state: {
        matrix: [1, 2, 0.52, 1],
        span: [[1, 0.52]],
        vectors: [{ v: [1, 0.52], label: "the easy direction", kind: "basis" }],
      },
    },
  ],
};
