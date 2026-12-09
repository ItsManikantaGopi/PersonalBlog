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
      label: "One pull after another",
      kind: "Concept",
      body: [
        "Take a sheet of rubber with a grid printed on it and pin its centre to the table. Pull it one way. Then, without letting go, pull it another way.",
        "Keep the pulls even, so the printed lines stay straight and evenly spaced, and the end state is itself one pull with one matrix. That matrix is the <strong>product</strong> of the two.",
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
      body: [
        "The first pull is a quarter turn anticlockwise. The pin holds, so i, the arrow one step right, swings up to [0, 1], and j, the arrow one step up, swings left to [-1, 0].",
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
      label: "Then, the shear",
      kind: "Step",
      body: [
        "The second pull acts on the sheet as it now is: hold the horizontal line through the pin and slide everything above it to the right. That slide is a <strong>shear</strong>, [1 1; 0 1].",
        "i had reached [0, 1], and the slide carries it to [1, 1]. j had reached [-1, 0], which is on the held line, so it stays.",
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
        "Where did i finish? [1, 1]. Where did j finish? [-1, 0]. Write those two down as columns and you have the product: <strong>[1 -1; 1 0]</strong>.",
        "Nothing was multiplied out. Two arrows were followed through two pulls, and where they stopped is the answer.",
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
        "Swap the pulls: slide first, then turn. The sheet has just moved, so this is a different matrix, <strong>[0 -1; 1 1]</strong>.",
        "Turning a sheet you have already slid is not the same as sliding a sheet you have already turned. That is the whole of <em>matrix multiplication is not commutative</em>.",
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
        "A deep network is a long chain of these pulls. Stack linear layers with nothing between them and their matrices multiply into a single matrix.",
        "Ten stacked linear layers have exactly the power of one. That is why a non-linearity sits between them: it bends the sheet, and a bent sheet cannot be folded back into one pull.",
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
  summary: "One number for how much a transformation stretches space, and whether it destroys it.",
  video: { title: "The determinant", href: "https://www.youtube.com/watch?v=Ip3X9LOh2dk" },
  steps: [
    {
      label: "Draw one square first",
      kind: "Concept",
      body: [
        "A sheet of rubber with a grid printed on it, pinned at its centre. Before pulling it, mark the square whose corners are the pin, the tip of i, the tip of j, and the far corner. Its area is 1.",
        "Pull, and that square becomes a leaning box with parallel sides. How many times bigger is it now? That number is the <strong>determinant</strong>.",
      ],
      state: {
        range: 3,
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
        "This pull doubles every width and triples every height. The marked square is now 2 across and 3 up, so its area is 6.",
        "The determinant is 6. And it is not only this square: <em>every</em> shape printed on the sheet has had its area multiplied by 6.",
      ],
      state: {
        matrix: [2, 0, 0, 3],
        range: 3,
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
      label: "Leaning changes nothing",
      kind: "Variation",
      body: [
        "Hold the line through the pin and slide the top sideways. The box leans right over, but its base and its height are untouched, so its area is still 1.",
        "The determinant is 1. Lean is not area, and the determinant tracks area alone.",
      ],
      state: {
        matrix: [1, 1, 0, 1],
        range: 3,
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
        "Now pull the sheet flat, until the whole of it lies along one crease. The box loses its height on the way, and a line has no area.",
        "The determinant is <strong>0</strong>. One number, and it is the test for whether a pull has destroyed a direction.",
      ],
      state: {
        matrix: [1, 2, 0.5, 1],
        range: 3,
        unitSquare: true,
        span: [[1, 0.5]],
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
        ],
      },
      note: {
        title: "The one test worth remembering",
        text: "det = 0 means the two columns lie on one line, the sheet has been creased flat, and no later pull can bring it back.",
      },
    },
    {
      label: "Negative means flipped",
      kind: "Variation",
      body: [
        "Swap i and j, and the sheet has been turned over: the printed side now faces down. No area was lost, but what read anticlockwise now reads clockwise.",
        "The determinant is <strong>-1</strong>. Its size is the area factor; its minus sign says the sheet landed face down.",
      ],
      state: {
        matrix: [0, 1, 1, 0],
        range: 3,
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
        "For [a b; c d] the determinant is <strong>ad - bc</strong>. The pull on screen is [2 1; 1 1.5], so 2(1.5) - 1(1) = 2, and every printed shape has doubled in area.",
        "The formula is worth knowing. The picture, area factor and zero means collapse, is worth more.",
      ],
      state: {
        matrix: [2, 1, 1, 1.5],
        range: 3,
        unitSquare: true,
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
        ],
      },
      facts: {
        rows: [
          ["[2 1; 1 1.5] on screen", "3 - 1 = 2"],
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
      label: "Undoing the pull",
      kind: "Concept",
      body: [
        "The pinned rubber sheet has been given a quarter turn. To put every printed dot back where it was, turn it a quarter the other way.",
        "The pull that undoes a pull is its <strong>inverse</strong>, written A inverse. Do A, then its inverse, and the sheet is as it was printed.",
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
        "A followed by its inverse is the pull that does nothing: the <strong>identity</strong>, [1 0; 0 1]. The grid in front of you is the printed one, untouched.",
        "Doing nothing counts as a pull. It is the one where i and j stay exactly where they are.",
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
        "Solving Ax = v is this question about the sheet: here is where a dot ended up, so which printed dot was it?",
        "The pull [2 1; 0 1] sent something to [8, 2]. Run its inverse, [0.5 -0.5; 0 1], on [8, 2] and back comes [3, 2]. Every linear system you have ever solved was asking exactly this.",
      ],
      state: {
        range: 6,
        vectors: [
          { v: [8, 2], label: "v, where it landed", kind: "secondary", role: "compare" },
          { v: [3, 2], label: "x, what started there", kind: "result", role: "subject" },
        ],
      },
      facts: {
        rows: [
          ["The pull", "[2 1; 0 1]"],
          ["Its inverse", "[0.5 -0.5; 0 1]"],
          ["Inverse of [8, 2]", "[3, 2]"],
        ],
      },
    },
    {
      label: "When there is no way back",
      kind: "Limit",
      body: [
        "Crease the sheet flat and no inverse exists. Undoing it would mean taking one point on the crease and saying which of the infinitely many printed dots pressed onto it was yours.",
        "Nothing can do that. A matrix like this is <strong>singular</strong>, and a determinant of zero is how you spot one.",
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
        text: "Ax = v can still have solutions when det is 0, but only if v happens to lie on the surviving crease, and then there are infinitely many of them.",
      },
    },
    {
      label: "Nearly singular is worse",
      kind: "Limit",
      body: [
        "A determinant of exactly zero is at least honest. A determinant close to zero is the trap: the sheet is almost creased, the inverse exists, and it is enormous.",
        "Here the box has been squeezed to 0.04 of its area, so undoing it blows areas up by 25. Nudge the input by a hair and the answer moves a long way. That is <strong>ill-conditioning</strong>, and it is why numerical code avoids building an inverse at all.",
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
        "Training a model rarely inverts anything, but the same near-crease turns up as the shape of the loss surface.",
        "A badly conditioned problem is a long thin valley. Gradient descent bounces off the steep walls instead of running along the floor. Adam and its relatives exist largely to cope with that shape.",
      ],
      state: {
        matrix: [1, 2, 0.52, 1],
        span: [[1, 0.52]],
        vectors: [{ v: [1, 0.52], label: "the easy direction", kind: "basis", role: "subject" }],
      },
    },
  ],
};
