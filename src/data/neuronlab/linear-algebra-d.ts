import type { Lesson } from "./types";

export const rankAndNullSpace: Lesson = {
  id: "rank-and-null-space",
  title: "Rank & Null Space",
  summary: "How many directions survive a transformation, and which ones are sent to zero.",
  video: {
    title: "Inverse matrices, column space and null space",
    href: "https://www.youtube.com/watch?v=uQhTuRlWMxw",
  },
  steps: [
    {
      label: "Where everything can land",
      kind: "Concept",
      body: [
        "Apply a matrix to every point of the plane and collect the results. That set of reachable places is the span of its columns, called the <strong>column space</strong>.",
        "Here the two columns point in different directions. Their span is the whole plane, so nothing is out of reach.",
      ],
      state: {
        matrix: [2, 1, 1, 1.5],
        span: [
          [2, 1],
          [1, 1.5],
        ],
        vectors: [
          { v: [1, 0], label: "column 1", kind: "basis" },
          { v: [0, 1], label: "column 2", kind: "basis" },
        ],
      },
    },
    {
      label: "Rank counts the survivors",
      kind: "Concept",
      body: [
        "<strong>Rank</strong> is the dimension of the column space. Not how many columns there are — how many independent directions they actually produce.",
        "Two independent columns in the plane give rank 2. The transformation is full rank, and the determinant of 2 confirms that no area was crushed.",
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
          ["Matrix", "[2 1; 1 1.5]"],
          ["det", "2"],
          ["Rank", "2"],
        ],
      },
    },
    {
      label: "One direction left",
      kind: "Limit",
      body: [
        "Now the columns are [1, 0.5] and [2, 1]. The second is exactly twice the first, so they share a line.",
        "Every output lands on that line. The column space has dropped from the plane to one dimension, and the rank is 1.",
      ],
      state: {
        matrix: [1, 2, 0.5, 1],
        span: [[1, 0.5]],
        vectors: [
          { v: [1, 0], label: "column 1", kind: "basis" },
          { v: [0, 1], label: "column 2 = 2 x column 1", kind: "basis" },
        ],
      },
    },
    {
      label: "What goes to zero",
      kind: "Step",
      body: [
        "Turn the question round. Which inputs does this matrix send to the origin? That set is the <strong>null space</strong>.",
        "Try [2, -1]: the first output is 1(2) + 2(-1) = 0, the second is 0.5(2) + 1(-1) = 0. Every multiple of [2, -1] does the same.",
        "The null space here is a whole line of inputs, drawn dashed below before anything has been applied.",
      ],
      state: {
        span: [[2, -1]],
        vectors: [{ v: [2, -1], label: "[2, -1]", kind: "secondary" }],
      },
    },
    {
      label: "A line crushed to a point",
      kind: "Result",
      body: [
        "Apply the matrix and that entire line arrives at the origin. Infinitely many distinct inputs, one output.",
        "Every line parallel to it collapses the same way, each onto a single point of the surviving line. That is what the rank-1 picture means in full.",
      ],
      state: {
        matrix: [1, 2, 0.5, 1],
        span: [[1, 0.5]],
        vectors: [{ v: [2, -1], label: "lands on the origin", kind: "ghost" }],
      },
      note: {
        title: "Why nothing can be undone",
        text: "Each point of the column space has a whole line of inputs behind it. An inverse would have to pick one, and there is no reason to prefer any of them.",
      },
    },
    {
      label: "The two numbers add up",
      kind: "Result",
      body: [
        "Rank plus nullity equals the number of input dimensions. Here 1 + 1 = 2.",
        "It is bookkeeping, and it is strict: whatever a transformation does not carry through, it destroys. A full-rank 2 x 2 matrix has nullity 0, and only the zero vector goes to zero.",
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
      facts: {
        rows: [
          ["Input dimensions", "2"],
          ["Rank", "1"],
          ["Nullity", "1"],
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "A weight matrix in a transformer is 768 x 768 or larger, and its shape permits rank 768.",
        "The finding behind LoRA is that the <em>update</em> learned during fine-tuning does not need that rank. Constrain it to rank 8 and the model still adapts.",
        "The null space is the mirror image of the same fact: directions in the input that a layer cannot see at all, no matter what comes after it.",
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
        title: "LoRA in one line",
        text: "Instead of a full 768 x 768 update, train a rank-8 one as 768 x 8 times 8 x 768: 12,288 numbers instead of 589,824.",
      },
    },
  ],
};

export const nonsquareMatrices: Lesson = {
  id: "nonsquare-matrices",
  title: "Changing Dimension",
  summary: "Non-square matrices, and what it costs to move between spaces of different sizes.",
  video: {
    title: "Nonsquare matrices as transformations between dimensions",
    href: "https://www.youtube.com/watch?v=v8VSDg_WQlA",
  },
  steps: [
    {
      label: "Shape says where you land",
      kind: "Concept",
      body: [
        "A matrix has one column per input dimension and one row per output dimension. Every picture so far used a 2 x 2 matrix, which is why the plane stayed a plane.",
        "Change the shape and the destination changes with it. A <strong>1 x 2</strong> matrix takes the plane to a line; a 2 x 1 matrix takes a line to the plane.",
      ],
      state: {
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
        ],
      },
    },
    {
      label: "Two in, one out",
      kind: "Step",
      body: [
        "The matrix [1 2] has one row and two columns. It takes [x, y] to the single number x + 2y.",
        "The figure is a stand-in. The real output is a number line with no second axis at all, drawn here as the horizontal axis so the collapse is visible.",
      ],
      state: {
        matrix: [1, 2, 0, 0],
        span: [[1, 0]],
        vectors: [
          { v: [1, 0], label: "i -> 1", kind: "basis" },
          { v: [0, 1], label: "j -> 2", kind: "basis" },
        ],
      },
    },
    {
      label: "The columns still say where",
      kind: "Step",
      body: [
        "Nothing about the rule has changed. Each column records where a basis vector lands, and here each landing place is a single number: i lands on 1, j lands on 2.",
        "So [2, 1] goes to two of 1 plus one of 2, which is 4. Scale the columns and add, exactly as before.",
      ],
      state: {
        matrix: [1, 2, 0, 0],
        span: [[1, 0]],
        vectors: [{ v: [2, 1], label: "[2, 1] -> 4", kind: "result" }],
      },
      facts: {
        rows: [
          ["i lands on", "1"],
          ["j lands on", "2"],
          ["[2, 1] lands on", "4"],
        ],
      },
    },
    {
      label: "One in, two out",
      kind: "Variation",
      body: [
        "Turn it round: a 2 x 1 matrix is a single column, say [2, 1]. Its input is one number t, and its output is t times that column.",
        "Every possible output lies on one line through the origin. Two dimensions of room, one dimension of content.",
        "Here too the picture is partial. The input number line is not drawn, only its image inside the plane.",
      ],
      state: {
        span: [[2, 1]],
        vectors: [
          { v: [2, 1], label: "t = 1", kind: "basis" },
          { v: [4, 2], label: "t = 2", kind: "result" },
          { v: [-2, -1], label: "t = -1", kind: "ghost" },
        ],
      },
    },
    {
      label: "Going up never fills",
      kind: "Limit",
      body: [
        "Embedding a line in the plane cannot cover the plane. The image is a line whatever the column happens to be, and almost every point is unreachable.",
        "Going the other way always loses something: a whole line of inputs arrives at the same number, and no later step can separate them again.",
      ],
      state: {
        span: [[2, 1]],
        vectors: [
          { v: [2, 1], label: "the image", kind: "basis" },
          { v: [-1, 2], label: "never reached", kind: "ghost" },
        ],
      },
      facts: {
        rows: [
          ["1 x 2: plane -> line", "a dimension is lost"],
          ["2 x 1: line -> plane", "image is a line"],
          ["2 x 2: plane -> plane", "both can survive"],
        ],
      },
      note: {
        title: "Rank caps at the smaller side",
        text: "A matrix with m rows and n columns has rank at most min(m, n). An 8-column matrix can never produce more than 8 independent directions, however many rows it has.",
      },
    },
    {
      label: "Shapes have to line up",
      kind: "Step",
      body: [
        "Composition is still one transformation after another, and it only makes sense when the first one's output is the second one's input.",
        "Do [1 2] first, then the column [2; 1], and you get a 2 x 2 matrix: <strong>[2 4; 1 2]</strong>. It is square, but both columns lie on one line, so its rank is 1.",
      ],
      state: {
        matrix: [2, 4, 1, 2],
        span: [[2, 1]],
        vectors: [
          { v: [1, 0], label: "i -> [2, 1]", kind: "basis" },
          { v: [0, 1], label: "j -> [4, 2]", kind: "basis" },
        ],
      },
      facts: {
        rows: [
          ["[1 2] then [2; 1]", "2 x 2, rank 1"],
          ["[2; 1] then [1 2]", "1 x 1: the number 4"],
          ["Either way, rank", "1"],
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Every layer in a network is non-square. A transformer's feed-forward block goes 768 to 3072, then 3072 back to 768.",
        "The up-projection cannot invent 3072 independent directions from a 768-dimensional input; its image is a 768-dimensional slice of a much larger room.",
        "The extra room only pays off because a non-linearity sits in the middle. Without it, the two projections would multiply into one 768 x 768 matrix and the width would buy nothing.",
      ],
      state: {
        matrix: [2, 4, 1, 2],
        span: [[2, 1]],
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
        ],
      },
    },
  ],
};

export const dotProduct: Lesson = {
  id: "dot-product",
  title: "The Dot Product",
  summary:
    "One number for how much two vectors agree, and the number behind every attention score.",
  video: {
    title: "Dot products and duality",
    href: "https://www.youtube.com/watch?v=LyGKycYT2v0",
  },
  steps: [
    {
      label: "A shadow",
      kind: "Concept",
      body: [
        "Take two vectors. Shine a light straight down onto the line through w, and v casts a shadow on it.",
        "The dashed line is the drop; the dot where it meets w is the foot of the shadow. Everything about the dot product is in this one picture.",
      ],
      state: {
        projection: { of: [4, 2], onto: [3, 4] },
        vectors: [
          { v: [4, 2], label: "v", kind: "primary" },
          { v: [3, 4], label: "w", kind: "secondary" },
        ],
      },
    },
    {
      label: "Two lengths, multiplied",
      kind: "Step",
      body: [
        "The shadow of v on w has length 4. The vector w itself has length 5.",
        "Multiply them and you get 20. That number is the <strong>dot product</strong> of v and w.",
      ],
      state: {
        projection: { of: [4, 2], onto: [3, 4] },
        vectors: [
          { v: [4, 2], label: "v", kind: "primary" },
          { v: [3, 4], label: "w, length 5", kind: "secondary" },
        ],
      },
      facts: {
        rows: [
          ["Shadow of v on w", "4"],
          ["Length of w", "5"],
          ["v · w", "20"],
        ],
      },
    },
    {
      label: "The arithmetic agrees",
      kind: "Result",
      body: [
        "There is a second way to get that number, and it looks nothing like a shadow: multiply matching components and add them.",
        "4 x 3 + 2 x 4 = 12 + 8 = 20. The same 20, with no projection drawn and no lengths measured.",
      ],
      state: {
        projection: { of: [3, 4], onto: [4, 2] },
        vectors: [
          { v: [4, 2], label: "v", kind: "secondary" },
          { v: [3, 4], label: "w", kind: "primary" },
        ],
      },
      facts: {
        rows: [
          ["v", "[4, 2]"],
          ["w", "[3, 4]"],
          ["4(3) + 2(4)", "20"],
        ],
      },
      note: {
        title: "It does not matter which casts the shadow",
        text: "Project w onto v instead, as above, and the answer is still 20. The formula is obviously symmetric; the picture is not, which is the small surprise worth noticing.",
      },
    },
    {
      label: "Negative means pointing away",
      kind: "Variation",
      body: [
        "Swing v past a right angle and the shadow lands on the far side of the origin.",
        "With v = [-4, 1] against the same w: -12 + 4 = -8. The magnitude still measures agreement; the sign says which side of perpendicular you are on.",
      ],
      state: {
        projection: { of: [-4, 1], onto: [3, 4] },
        vectors: [
          { v: [-4, 1], label: "v · w = -8", kind: "primary" },
          { v: [3, 4], label: "w", kind: "secondary" },
        ],
      },
    },
    {
      label: "Zero means perpendicular",
      kind: "Result",
      body: [
        "At exactly a right angle the shadow collapses onto the origin and has no length left to measure.",
        "[-4, 3] · [3, 4] = -12 + 12 = 0. This is the cheapest perpendicularity test there is: one multiply and one add per dimension, no angles, no square roots.",
      ],
      state: {
        projection: { of: [-4, 3], onto: [3, 4] },
        vectors: [
          { v: [-4, 3], label: "v · w = 0", kind: "primary" },
          { v: [3, 4], label: "w", kind: "secondary" },
        ],
      },
    },
    {
      label: "Take the lengths out",
      kind: "Step",
      body: [
        "The dot product mixes two things: how aligned the vectors are, and how long they happen to be. A long vector scores highly even when it points somewhere mediocre.",
        "Divide by both lengths and only alignment is left. 20 / (4.47 x 5) = 0.894, which is <strong>cosine similarity</strong> — 1 for the same direction, 0 for perpendicular, -1 for opposite.",
      ],
      state: {
        projection: { of: [4, 2], onto: [3, 4] },
        vectors: [
          { v: [4, 2], label: "v, length 4.47", kind: "primary" },
          { v: [3, 4], label: "w, length 5", kind: "secondary" },
        ],
      },
      facts: {
        rows: [
          ["v · w", "20"],
          ["|v| x |w|", "22.36"],
          ["cos of the angle", "0.894"],
          ["The angle", "26.6 degrees"],
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Vector search ranks documents by cosine similarity against the query embedding. The ranking is this shadow and nothing more.",
        "An attention score is a dot product too: the query vector for one token against the key vector for another. A large score means the two point the same way, and that token gets attended to.",
        "A single neuron is also a dot product, its weights against its inputs. Alignment is the only thing any of them measure.",
      ],
      state: {
        projection: { of: [4, 2], onto: [3, 4] },
        vectors: [
          { v: [4, 2], label: "query", kind: "primary" },
          { v: [3, 4], label: "key", kind: "secondary" },
        ],
      },
      note: {
        title: "The division by root d",
        text: "Attention divides each score by the square root of the key dimension. Dot products of random vectors grow with that square root — 8 in 64 dimensions — and the division keeps softmax out of its flat region.",
      },
    },
  ],
};

export const changeOfBasis: Lesson = {
  id: "change-of-basis",
  title: "Change of Basis",
  summary: "The same point, described in someone else's language, and the matrix that translates.",
  video: {
    title: "Change of basis",
    href: "https://www.youtube.com/watch?v=P2LTAUO1TdA",
  },
  steps: [
    {
      label: "The numbers answer a question",
      kind: "Concept",
      body: [
        "The point sits where it sits on the page. Calling it [3, 2] is an answer to a question: how many steps along i, how many along j.",
        "Change the question and the answer changes. The point does not move.",
      ],
      state: {
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
          { v: [3, 2], label: "[3, 2]", kind: "result" },
        ],
      },
    },
    {
      label: "Another pair of arrows",
      kind: "Variation",
      body: [
        "Here is someone else's basis: b1 = [2, 1] and b2 = [-1, 1], written out in our coordinates because that is the only way we can describe them.",
        "To them, b1 and b2 are what i and j are to us — one step each, nothing special about either.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "b1", kind: "basis" },
          { v: [-1, 1], label: "b2", kind: "basis" },
          { v: [3, 2], label: "the same point", kind: "result" },
        ],
      },
      note: {
        title: "Independence is what makes it work",
        text: "If b1 and b2 lay on one line, some points would have no coordinates at all and others would have infinitely many. Independence is what makes the answer unique.",
      },
    },
    {
      label: "Their answer",
      kind: "Step",
      body: [
        "Which combination of b1 and b2 reaches our [3, 2]? Solve 2a - b = 3 and a + b = 2.",
        "That gives a = 5/3 and b = 1/3. In their language the point is <strong>[1.67, 0.33]</strong> — different numbers, same spot on the page.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "b1", kind: "basis" },
          { v: [-1, 1], label: "b2", kind: "basis" },
          { v: [3, 2], label: "1.67 b1 + 0.33 b2", kind: "result" },
        ],
      },
      facts: {
        rows: [
          ["Our coordinates", "[3, 2]"],
          ["Their coordinates", "[1.67, 0.33]"],
          ["The point", "unmoved"],
        ],
      },
    },
    {
      label: "The translator",
      kind: "Step",
      body: [
        "Put b1 and b2 in the columns of a matrix: [2 -1; 1 1]. Feed it their coordinates and it returns ours.",
        "That direction reads backwards at first. It works because the matrix sends i to b1 and j to b2, so applying it to 1.67 and 0.33 scales their arrows by their numbers — which is what their coordinates meant all along.",
      ],
      state: {
        matrix: [2, -1, 1, 1],
        vectors: [
          { v: [1, 0], label: "i -> b1", kind: "basis" },
          { v: [0, 1], label: "j -> b2", kind: "basis" },
        ],
      },
    },
    {
      label: "And back again",
      kind: "Step",
      body: [
        "To go from our coordinates to theirs, use the inverse: [0.33 0.33; -0.33 0.67].",
        "Applied to [3, 2] it returns [1.67, 0.33]. The two matrices are a pair of dictionaries, one for each direction of translation.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "b1", kind: "basis" },
          { v: [-1, 1], label: "b2", kind: "basis" },
          { v: [3, 2], label: "[3, 2] in ours", kind: "result" },
        ],
      },
      facts: {
        rows: [
          ["B", "[2 -1; 1 1]"],
          ["B inverse", "[0.33 0.33; -0.33 0.67]"],
          ["B inverse applied to [3, 2]", "[1.67, 0.33]"],
        ],
      },
    },
    {
      label: "Translating a verb",
      kind: "Result",
      body: [
        "Transformations have coordinates too. A quarter turn anticlockwise is [0 -1; 1 0] in our basis. The same physical rotation, described in theirs, is a different matrix.",
        "To find it: translate their coordinates to ours with B, rotate, then translate back with B inverse. That sandwich, <strong>B inverse A B</strong>, is how a change of basis is applied to a matrix.",
      ],
      state: {
        matrix: [0, -1, 1, 0],
        vectors: [
          { v: [2, 1], label: "b1 turns", kind: "basis" },
          { v: [-1, 1], label: "b2 turns", kind: "basis" },
        ],
      },
      facts: {
        rows: [
          ["Rotation in our basis", "[0 -1; 1 0]"],
          ["In their basis", "[0.33 -0.67; 1.67 -0.33]"],
          ["Same physical move", "yes"],
        ],
      },
      note: {
        title: "Read it right to left",
        text: "In B inverse A B, the rightmost B runs first: their coordinates in, ours out. Then the rotation. Then B inverse, to hand the answer back in their language.",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Diagonalising a matrix is choosing a basis in which it is as simple as it can be. PCA does exactly that to a covariance matrix: find the basis where it is diagonal, then keep the largest few directions and drop the rest.",
        "It also sets expectations about embeddings. Dimension 412 of a 768-dimensional vector is a coordinate in an arbitrary basis, not a feature. Directions through the space carry meaning; individual coordinates usually do not.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "b1", kind: "basis" },
          { v: [-1, 1], label: "b2", kind: "basis" },
          { v: [3, 2], label: "the point, still", kind: "result" },
        ],
      },
    },
  ],
};
