import type { Lesson } from "./types";

export const vectors: Lesson = {
  id: "vectors",
  title: "Vectors",
  summary: "An arrow from the origin, a list of numbers, and why those are the same thing.",
  video: {
    title: "Vectors, what even are they?",
    href: "https://www.youtube.com/watch?v=fNk_zzaMoSs",
  },
  steps: [
    {
      label: "An arrow from the origin",
      kind: "Concept",
      body: [
        "A vector is an arrow with its tail pinned at the origin. All that matters is where the tip lands, so an arrow is fully described by two numbers: how far right, how far up.",
        "This one goes 3 right and 2 up. Written down, that is <strong>[3, 2]</strong>.",
      ],
      state: { vectors: [{ v: [3, 2], label: "v = [3, 2]" }] },
    },
    {
      label: "The numbers are the arrow",
      kind: "Concept",
      body: [
        "Nothing is lost going between the two views. The picture is easier to reason about; the list of numbers is what a computer stores.",
        "Linear algebra is useful precisely because every geometric statement has an arithmetic twin. You think in pictures and compute in numbers.",
      ],
      state: {
        vectors: [
          { v: [3, 2], label: "[3, 2]" },
          { v: [-2, 3], label: "[-2, 3]", kind: "secondary" },
          { v: [1, -3], label: "[1, -3]", kind: "secondary" },
        ],
      },
      note: {
        title: "Why the origin",
        text: "Pinning every tail at the origin is what makes the list of numbers unique. Free-floating arrows would need a starting point too.",
      },
    },
    {
      label: "Adding, tip to tail",
      kind: "Step",
      body: [
        "To add two vectors, slide the second one so its tail sits on the first one's tip. The sum is the arrow from the origin to where you end up.",
        "In numbers this is as dull as it could be: add the first components, add the second. <strong>[3, 2] + [-1, 2] = [2, 4]</strong>.",
        "The dull arithmetic and the sliding picture are the same operation.",
      ],
      state: {
        vectors: [
          { v: [3, 2], label: "v", kind: "secondary" },
          { v: [-1, 2], label: "w", kind: "secondary" },
          { v: [2, 4], label: "v + w", kind: "result" },
        ],
      },
    },
    {
      label: "Scaling",
      kind: "Step",
      body: [
        "Multiplying a vector by a number stretches it. By 2, it gets twice as long. By 0.5, half. By -1, it flips to point the other way.",
        "The direction is untouched, except for that flip. Only the length changes. That number is called a <strong>scalar</strong>, because scaling is all it does.",
      ],
      state: {
        vectors: [
          { v: [1.5, 1], label: "v", kind: "secondary" },
          { v: [3, 2], label: "2v", kind: "result" },
          { v: [-1.5, -1], label: "-v", kind: "ghost" },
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
      label: "Length",
      kind: "Result",
      body: [
        "The length of a vector is Pythagoras, nothing more. For [3, 4] it is the square root of 9 + 16, which is 5.",
        "This single number is everywhere in machine learning: the size of a gradient, the magnitude of a weight, how far a prediction sits from the truth.",
      ],
      state: { vectors: [{ v: [3, 4], label: "|v| = 5" }] },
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
        "Everything downstream is built on these two operations. A neural network layer adds and scales. Gradient descent adds a scaled gradient to a weight vector. An embedding is a point in a space like this one, only with 768 directions instead of 2.",
        "You cannot picture 768 dimensions. You do not need to: the arithmetic is identical, and the two-dimensional intuition carries further than it has any right to.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "weights", kind: "secondary" },
          { v: [-0.8, 1.6], label: "-gradient", kind: "ghost" },
          { v: [1.2, 2.6], label: "after one step", kind: "result" },
        ],
      },
      note: {
        title: "The whole of gradient descent",
        text: "new weights = old weights + (learning rate) x (-gradient). That is vector addition and scalar multiplication, and nothing else.",
      },
    },
  ],
};

export const linearCombinations: Lesson = {
  id: "linear-combinations",
  title: "Linear Combinations & Span",
  summary: "Scale two vectors, add them, and ask what you can reach.",
  video: {
    title: "Linear combinations, span, and basis vectors",
    href: "https://www.youtube.com/watch?v=k7RM-ot2NWY",
  },
  steps: [
    {
      label: "Two special vectors",
      kind: "Concept",
      body: [
        "Hidden inside the notation [3, 2] are two vectors you never write down: <strong>i</strong>, one step right, and <strong>j</strong>, one step up.",
        "[3, 2] means 3 of i plus 2 of j. The coordinates were always instructions for scaling and adding.",
      ],
      state: {
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
          { v: [3, 2], label: "3i + 2j", kind: "result" },
        ],
      },
    },
    {
      label: "A linear combination",
      kind: "Concept",
      body: [
        "Scale each of two vectors by any number, then add. The result is a <strong>linear combination</strong> of them.",
        "That word covers almost everything in this course. There is no multiplying vectors together, no squaring, no bending — only scaling and adding.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "v", kind: "basis" },
          { v: [-1, 1], label: "w", kind: "basis" },
          { v: [3, 0], label: "2v - w", kind: "result" },
        ],
      },
    },
    {
      label: "Everywhere you can reach",
      kind: "Step",
      body: [
        "Let the two scalars range over every number. The set of points you can hit is the <strong>span</strong> of those vectors.",
        "For two vectors pointing in different directions, the span is the entire plane. Any target at all can be reached, by exactly one pair of scalars.",
      ],
      state: {
        span: [
          [2, 1],
          [-1, 1],
        ],
        vectors: [
          { v: [2, 1], label: "v", kind: "basis" },
          { v: [-1, 1], label: "w", kind: "basis" },
        ],
      },
    },
    {
      label: "Unless they line up",
      kind: "Limit",
      body: [
        "Now take two vectors on the same line. Scaling and adding them can never leave that line.",
        "The span has collapsed from the whole plane to a single line through the origin. The second vector added nothing the first did not already give you — it is <strong>redundant</strong>.",
      ],
      state: {
        span: [[2, 1]],
        vectors: [
          { v: [2, 1], label: "v", kind: "basis" },
          { v: [-3, -1.5], label: "w = -1.5v", kind: "ghost" },
        ],
      },
      note: {
        title: "This is not a corner case",
        text: "Nearly-redundant features are the normal condition of real data, and they are what makes a matrix hard to invert and a model unstable.",
      },
    },
    {
      label: "And the degenerate case",
      kind: "Limit",
      body: [
        "If both vectors are zero, the span is the origin alone. One point.",
        "So the span of two vectors in the plane is one of exactly three things: a plane, a line, or a point. Which one you get is the question the determinant answers later.",
      ],
      state: { grid: "faint", vectors: [{ v: [0, 0], label: "span = {0}" }] },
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
          { v: [2, 1], label: "column 1", kind: "basis" },
          { v: [-1, 1], label: "column 2", kind: "basis" },
        ],
      },
    },
  ],
};
