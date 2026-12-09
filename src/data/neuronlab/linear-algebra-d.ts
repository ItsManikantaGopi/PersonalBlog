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
      label: "Where the sheet ends up",
      kind: "Concept",
      body: [
        "Pull the pinned rubber sheet and ask where its material now lies. Every printed dot is somewhere inside that region, and no point outside it can be reached.",
        "It is called the <strong>column space</strong>, because the columns of the matrix are where i and j land, and everything reachable is built from those two. Here they point different ways, so the sheet still covers the whole table.",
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
        "<strong>Rank</strong> is how many directions that covered region has: 2 for a sheet, 1 for a crease, 0 for a single point.",
        "Here it is 2. The marked square is still a box with area, and a determinant of 2 says no area was crushed.",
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
        "Now the columns are [1, 0.5] and [2, 1], and the second is exactly twice the first. Both landing places sit on one line.",
        "So this pull creases the sheet flat. Its material covers that line and nothing else, and the rank has dropped to 1.",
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
        "Turn the question round. Which printed dots end up on the pin itself? That set is the <strong>null space</strong>.",
        "Try the dot at [2, -1]. Across: 1(2) + 2(-1) = 0. Up: 0.5(2) + 1(-1) = 0. So does every dot on the line through it, drawn here as the sheet was printed, before the pull.",
      ],
      state: {
        span: [[2, -1]],
        vectors: [{ v: [2, -1], label: "[2, -1]", kind: "secondary", role: "subject" }],
      },
    },
    {
      label: "A line crushed to a point",
      kind: "Result",
      body: [
        "Pull, and that whole line arrives at the pin. Infinitely many distinct dots, one place.",
        "Every line parallel to it is crushed the same way, each onto a single point of the crease. That is what rank 1 means in full.",
      ],
      state: {
        matrix: [1, 2, 0.5, 1],
        span: [[1, 0.5]],
        vectors: [{ v: [2, -1], label: "lands on the pin", kind: "ghost" }],
      },
      note: {
        title: "Why nothing can be undone",
        text: "Each point of the crease has a whole line of printed dots behind it. An inverse would have to pick one, and there is no reason to prefer any of them.",
      },
    },
    {
      label: "The two numbers add up",
      kind: "Result",
      body: [
        "Two directions went into the pull. One survived as the crease, the other was crushed to the pin. Rank 1 plus nullity 1 makes 2.",
        "It is bookkeeping, and it is strict: whatever a pull does not carry through, it destroys. A full-rank 2 x 2 matrix has nullity 0, and only the pin goes to the pin.",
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
        "A weight matrix in a transformer is 768 x 768 or larger, and its shape permits rank 768. There is no sheet to picture at that size, but the counting is unchanged.",
        "The finding behind LoRA is that the <em>update</em> learned during fine-tuning does not need that rank. Hold it to rank 8 and the model still adapts.",
        "The null space is the same fact from the other side: directions in the input that a layer cannot see at all, no matter what comes after it.",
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
        "A matrix has one column per number going in and one row per number coming out. Every figure so far used a 2 x 2 matrix, which is why a plane stayed a plane.",
        "Change the shape and the destination changes with it. A <strong>1 x 2</strong> matrix turns two numbers into one; a 2 x 1 matrix turns one number into two.",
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
        "A shopping basket is two numbers: apples and oranges. The price row [1 2] charges 1 for an apple and 2 for an orange, so the basket [x, y] becomes the single number x + 2y.",
        "A till total has no second axis, so the figure cannot draw its real home. The horizontal line stands in for it, which at least makes the collapse visible.",
      ],
      state: {
        range: 3,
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
        "The rule has not changed. Each column records where a basis vector lands, and here a landing place is a single number: one apple costs 1, one orange costs 2.",
        "So the basket [2, 1] costs two 1s plus one 2, which is 4. Scale the columns and add, exactly as before.",
      ],
      state: {
        range: 3,
        matrix: [1, 2, 0, 0],
        span: [[1, 0]],
        vectors: [{ v: [2, 1], label: "[2, 1] -> 4", kind: "result", role: "subject" }],
      },
      facts: {
        rows: [
          ["One apple costs", "1"],
          ["One orange costs", "2"],
          ["[2, 1] costs", "4"],
        ],
      },
    },
    {
      label: "One in, two out",
      kind: "Variation",
      body: [
        "Turn it round. A 2 x 1 matrix is a single column, say [2, 1]: a kit holding 2 apples and 1 orange. Its input is one number, how many kits, and its output is a basket.",
        "Buy t kits and you get t of that column. Every basket you can reach lies on one line through the origin: two numbers of room, one number of content.",
      ],
      state: {
        span: [[2, 1]],
        vectors: [
          { v: [2, 1], label: "t = 1", kind: "basis" },
          { v: [4, 2], label: "t = 2", kind: "result" },
          { v: [-2, -1], label: "t = -1, a kit returned", kind: "ghost" },
        ],
      },
    },
    {
      label: "Going up never fills",
      kind: "Limit",
      body: [
        "No number of kits gives you 1 apple and 2 oranges. The reachable baskets are a line whatever the kit holds, and almost every basket is off it.",
        "Going the other way always loses something: a whole line of baskets rings up the same total, and no later step can separate them again.",
      ],
      state: {
        span: [[2, 1]],
        vectors: [
          { v: [2, 1], label: "the image", kind: "basis" },
          { v: [1, 2], label: "never reached", kind: "ghost" },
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
        "Composition is still one thing after another, and it only makes sense when the first one's output is the second one's input.",
        "Price a basket with [1 2], then buy that many kits of [2; 1]. Two numbers in, two numbers out: the matrix <strong>[2 4; 1 2]</strong>. Square, yet every output is a multiple of one kit, so its rank is 1.",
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
        "Every layer in a network is non-square. A transformer's feed-forward block goes 768 numbers to 3072, then 3072 back to 768.",
        "The first step cannot invent 3072 independent directions out of 768. Its output is a 768-dimensional slice of a much larger room.",
        "The extra room pays off only because a non-linearity sits in the middle. Without it the two projections would multiply into one 768 x 768 matrix and the width would buy nothing.",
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
        "Two sticks lie on the table from the same point, v and w. Shine a light so it falls at a right angle to w, and v throws a shadow along w.",
        "The dashed line is where v's tip drops. The dot where it meets w is the far end of the shadow. Everything about the dot product is in that one picture.",
      ],
      state: {
        projection: { of: [4, 2], onto: [3, 4] },
        vectors: [
          { v: [4, 2], label: "v", kind: "primary", role: "subject" },
          { v: [3, 4], label: "w", kind: "secondary", role: "compare" },
        ],
      },
    },
    {
      label: "Two lengths, multiplied",
      kind: "Step",
      body: [
        "The shadow reaches 4 along w. The stick w is itself 5 long.",
        "Multiply them and you get 20. That number is the <strong>dot product</strong> of v and w.",
      ],
      state: {
        projection: { of: [4, 2], onto: [3, 4] },
        vectors: [
          { v: [4, 2], label: "v", kind: "primary", role: "subject" },
          { v: [3, 4], label: "w, length 5", kind: "secondary", role: "compare" },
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
        "There is a second route to that number with no shadow in it: multiply matching components and add them.",
        "4 x 3 + 2 x 4 = 12 + 8 = 20. The same 20, with nothing measured and no light involved.",
      ],
      state: {
        projection: { of: [3, 4], onto: [4, 2] },
        vectors: [
          { v: [4, 2], label: "v", kind: "secondary", role: "compare" },
          { v: [3, 4], label: "w", kind: "primary", role: "subject" },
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
        text: "Move the light and project w onto v instead, as above, and the answer is still 20. The formula is obviously symmetric; the picture is not, which is the small surprise worth noticing.",
      },
    },
    {
      label: "Negative means pointing away",
      kind: "Variation",
      body: [
        "Swing v past a right angle to w and the shadow falls on the far side of the shared starting point.",
        "With v = [-4, 1] against the same w: -12 + 4 = -8. The size still measures agreement; the minus sign says you are past perpendicular.",
      ],
      state: {
        projection: { of: [-4, 1], onto: [3, 4] },
        vectors: [
          { v: [-4, 1], label: "v · w = -8", kind: "primary", role: "subject" },
          { v: [3, 4], label: "w", kind: "secondary", role: "compare" },
        ],
      },
    },
    {
      label: "Zero means perpendicular",
      kind: "Result",
      body: [
        "At exactly a right angle the shadow has shrunk back to the starting point, and there is no length left to measure.",
        "[-4, 3] · [3, 4] = -12 + 12 = 0. This is the cheapest perpendicularity test there is: one multiply and one add per dimension, no angles, no square roots.",
      ],
      state: {
        projection: { of: [-4, 3], onto: [3, 4] },
        vectors: [
          { v: [-4, 3], label: "v · w = 0", kind: "primary", role: "subject" },
          { v: [3, 4], label: "w", kind: "secondary", role: "compare" },
        ],
      },
    },
    {
      label: "Take the lengths out",
      kind: "Step",
      body: [
        "The dot product mixes two things: how aligned the sticks are, and how long they happen to be. A long stick scores highly even when it points somewhere mediocre.",
        "Divide by both lengths and only alignment is left. 20 / (4.47 x 5) = 0.894, which is <strong>cosine similarity</strong>: 1 for the same direction, 0 for perpendicular, -1 for opposite.",
      ],
      state: {
        projection: { of: [4, 2], onto: [3, 4] },
        vectors: [
          { v: [4, 2], label: "v, length 4.47", kind: "primary", role: "subject" },
          { v: [3, 4], label: "w, length 5", kind: "secondary", role: "compare" },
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
        "An attention score is a dot product too: the query vector for one token against the key vector for another. A large score means the two point the same way, so that token gets attended to.",
        "A single neuron is also a dot product, its weights against its inputs. Alignment is the only thing any of them measure.",
      ],
      state: {
        projection: { of: [4, 2], onto: [3, 4] },
        vectors: [
          { v: [4, 2], label: "query", kind: "primary", role: "subject" },
          { v: [3, 4], label: "key", kind: "secondary", role: "compare" },
        ],
      },
      note: {
        title: "The division by root d",
        text: "Attention divides each score by the square root of the key dimension. Dot products of random vectors grow with that square root, 8 in 64 dimensions, and the division keeps softmax out of its flat region.",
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
        "Two people stand at the same corner and describe the same library. One counts streets: 3 east, 2 north. For them the library is [3, 2].",
        "That is an answer to one particular question. Ask a different question and the answer changes. The library does not move.",
      ],
      state: {
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
          { v: [3, 2], label: "[3, 2]", kind: "result", role: "subject" },
        ],
      },
    },
    {
      label: "Another pair of arrows",
      kind: "Variation",
      body: [
        "The second person does not use streets. They count paces along two diagonal lanes that cross at the same corner: b1 runs 2 east and 1 north per pace, b2 runs 1 west and 1 north.",
        "Those numbers are in our streets, because that is the only way we can describe their lanes. To them, b1 and b2 are one plain pace each.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "b1", kind: "basis" },
          { v: [-1, 1], label: "b2", kind: "basis" },
          { v: [3, 2], label: "the same library", kind: "result", role: "subject" },
        ],
      },
      note: {
        title: "Independence is what makes it work",
        text: "If b1 and b2 lay along one lane, some places would have no coordinates at all and others would have infinitely many. Independence is what makes the answer unique.",
      },
    },
    {
      label: "Their answer",
      kind: "Step",
      body: [
        "How many paces of each reaches the library? Solve 2a - b = 3 and a + b = 2.",
        "That gives a = 5/3 and b = 1/3. In their counting the library is at <strong>[1.67, 0.33]</strong>: different numbers, same spot.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "b1", kind: "basis" },
          { v: [-1, 1], label: "b2", kind: "basis" },
          { v: [3, 2], label: "1.67 b1 + 0.33 b2", kind: "result", role: "subject" },
        ],
      },
      facts: {
        rows: [
          ["Our coordinates", "[3, 2]"],
          ["Their coordinates", "[1.67, 0.33]"],
          ["The library", "unmoved"],
        ],
      },
    },
    {
      label: "The translator",
      kind: "Step",
      body: [
        "Put b1 and b2 in the columns of a matrix: [2 -1; 1 1]. Hand it their numbers and it hands back ours.",
        "That direction reads backwards until you see why. The matrix sends i to b1 and j to b2, so feeding it 1.67 and 0.33 scales their two lanes by their own counts, which is what their numbers meant all along.",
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
        "To go from our numbers to theirs, use the inverse: [0.33 0.33; -0.33 0.67].",
        "Applied to [3, 2] it returns [1.67, 0.33]. The two matrices are a pair of dictionaries, one for each direction of translation.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "b1", kind: "basis" },
          { v: [-1, 1], label: "b2", kind: "basis" },
          { v: [3, 2], label: "[3, 2] in ours", kind: "result", role: "subject" },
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
        "Moves need translating too. A quarter turn anticlockwise is [0 -1; 1 0] in our streets. The same physical turn, described in their paces, is a different matrix.",
        "To find it: take their numbers to ours with B, turn, then hand the answer back with B inverse. That sandwich, <strong>B inverse A B</strong>, is how a change of basis is applied to a matrix.",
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
        "Diagonalising a matrix is choosing the basis in which it is as simple as it can be. PCA does exactly that to a covariance matrix: find the basis where it is diagonal, keep the largest few directions, drop the rest.",
        "It also sets expectations about embeddings. Dimension 412 of a 768-dimensional vector is a count along one arbitrary lane, not a feature. Directions through the space carry meaning; single coordinates usually do not.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "b1", kind: "basis" },
          { v: [-1, 1], label: "b2", kind: "basis" },
          { v: [3, 2], label: "the library, still", kind: "result", role: "subject" },
        ],
      },
    },
  ],
};
