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
  practice: [
    {
      concept: "Reading the rank off the columns",
      worked: {
        ask: "What is the rank of <strong>[2 4; 1 2]</strong>?",
        figure: {
          span: [[2, 1]],
          vectors: [
            { v: [2, 1], label: "column 1", kind: "basis", role: "subject" },
            { v: [4, 2], label: "column 2", kind: "secondary", role: "compare" },
          ],
          range: 6,
        },
        solution: [
          "The columns are where i and j land, so read them off first: column 1 is [2, 1], column 2 is [4, 2].",
          "Column 2 is exactly 2 x column 1, so both landing places sit on one line through the origin.",
          "Everything reachable is built from those two columns, and between them they offer a single direction.",
          "The determinant agrees: 2(2) - 4(1) = 0, so no area survived.",
        ],
        answer: "Rank 1",
      },
      practice: [
        {
          ask: "What is the rank of <strong>[3 1; 1 2]</strong>?",
          hint: "Ask whether one column is a multiple of the other. The determinant answers the same question faster.",
          solution: [
            "Columns: [3, 1] and [1, 2].",
            "Three of the second column would be [3, 6], not [3, 1], so neither is a multiple of the other.",
            "det = 3(2) - 1(1) = 5, which is not zero, so the unit square still has area.",
          ],
          answer: "Rank 2",
        },
        {
          ask: "What is the rank of <strong>[1 -3; -2 6]</strong>?",
          hint: "Try multiplying the first column by -3.",
          solution: [
            "Columns: [1, -2] and [-3, 6].",
            "-3 x [1, -2] = [-3, 6], which is the second column exactly.",
            "Both columns lie on one line, so the sheet is creased flat.",
            "det = 1(6) - (-3)(-2) = 6 - 6 = 0.",
          ],
          answer: "Rank 1",
        },
        {
          ask: "Find the number <strong>k</strong> that makes <strong>[2 6; 3 k]</strong> have rank 1.",
          hint: "Rank 1 means column 2 is a multiple of column 1. The top entries tell you which multiple.",
          solution: [
            "The columns are [2, 3] and [6, k].",
            "From the top entries the multiple has to be 6 / 2 = 3.",
            "So column 2 must be 3 x [2, 3] = [6, 9], which makes k = 9.",
            "Check with the determinant: 2k - 18 = 0 gives k = 9.",
          ],
          answer: "k = 9",
        },
        {
          ask: "A 2 x 2 matrix has rank 0. Write it down, and say why there is only one answer.",
          hint: "Rank 0 means the covered region is a single point.",
          solution: [
            "Rank 0 means the image is the origin alone: every dot on the sheet lands on the pin.",
            "i lands on column 1 and j lands on column 2, so both columns must be [0, 0].",
            "Every entry is therefore 0, and no other matrix will do.",
          ],
          answer: "The zero matrix [0 0; 0 0]",
        },
      ],
    },
    {
      concept: "Finding the null space",
      worked: {
        ask: "Which vectors does <strong>[2 4; 1 2]</strong> send to the origin?",
        figure: {
          span: [[-2, 1]],
          vectors: [
            { v: [-2, 1], label: "[-2, 1] -> the pin", kind: "secondary", role: "subject" },
          ],
          range: 5,
        },
        solution: [
          "You are solving Av = 0, so write one equation per row: 2x + 4y = 0, and x + 2y = 0.",
          "Both rows say the same thing. That repetition is what rank 1 looks like from this side.",
          "x + 2y = 0 gives x = -2y. Take y = 1 and the vector is [-2, 1].",
          "Check: 2(-2) + 4(1) = 0 and 1(-2) + 2(1) = 0.",
          "Any multiple of it is crushed too, so the null space is the whole line through [-2, 1].",
        ],
        answer: "Every multiple of [-2, 1]",
      },
      practice: [
        {
          ask: "What does <strong>[3 -6; 1 -2]</strong> send to the origin?",
          hint: "Set the top row equal to zero and solve for one unknown in terms of the other.",
          solution: [
            "Top row: 3x - 6y = 0, so x = 2y.",
            "Take y = 1 and the vector is [2, 1].",
            "Check the bottom row: 1(2) - 2(1) = 0.",
          ],
          answer: "Every multiple of [2, 1]",
        },
        {
          ask: "What does <strong>[4 2; 2 1]</strong> send to the origin?",
          hint: "The two rows will agree. Use whichever is easier.",
          solution: [
            "Top row: 4x + 2y = 0, so y = -2x.",
            "Take x = 1 and the vector is [1, -2].",
            "Check the bottom row: 2(1) + 1(-2) = 0.",
          ],
          answer: "Every multiple of [1, -2]",
        },
        {
          ask: "Is <strong>[2, 3]</strong> in the null space of <strong>[3 -2; 6 -4]</strong>?",
          hint: "You do not need to solve anything. Apply the matrix and look at what comes out.",
          solution: [
            "Top row: 3(2) - 2(3) = 6 - 6 = 0.",
            "Bottom row: 6(2) - 4(3) = 12 - 12 = 0.",
            "Both coordinates come out zero, so the vector lands on the pin.",
          ],
          answer: "Yes",
        },
        {
          ask: "What is the null space of <strong>[3 1; 1 2]</strong>?",
          hint: "Work out the determinant first. A pull that keeps area cannot crush a line to a point.",
          solution: [
            "det = 3(2) - 1(1) = 5, which is not zero, so no area is lost.",
            "Solve anyway: 3x + y = 0 gives y = -3x, and x + 2y = 0 then reads x - 6x = 0.",
            "That forces x = 0, and so y = 0.",
            "Only the origin goes to the origin.",
          ],
          answer: "Just the zero vector; the nullity is 0",
        },
      ],
    },
    {
      concept: "Rank plus nullity",
      worked: {
        ask: "A matrix has 5 columns and rank 3. How many independent directions does it send to zero?",
        solution: [
          "One column per number going in, so the input has 5 dimensions to spend.",
          "Rank 3 says 3 of those directions survive into the image.",
          "Whatever does not survive is destroyed, so nullity = 5 - 3 = 2.",
          "Rank and nullity always add up to the number of columns. It is strict bookkeeping, not an estimate.",
        ],
        answer: "Nullity 2",
      },
      practice: [
        {
          ask: "A 4 x 4 matrix crushes the whole space onto a single line. What are its rank and its nullity?",
          hint: "A line has one direction. Then use the bookkeeping.",
          solution: [
            "The image is a line, which has one direction, so the rank is 1.",
            "There are 4 columns, so nullity = 4 - 1 = 3.",
          ],
          answer: "Rank 1, nullity 3",
        },
        {
          ask: "A 2 x 2 matrix sends only the origin to the origin. What is its rank?",
          hint: "Start from the nullity.",
          solution: [
            "Nothing but the zero vector is crushed, so the nullity is 0.",
            "Rank = 2 - 0 = 2, which is as high as a 2 x 2 matrix goes.",
          ],
          answer: "Rank 2",
        },
        {
          ask: "A matrix has 6 columns and a null space of dimension 4. What is its rank?",
          hint: "The two numbers have to add to the number of columns.",
          solution: ["Rank = columns - nullity.", "6 - 4 = 2."],
          answer: "Rank 2",
        },
        {
          ask: "A LoRA update inside a 768 x 768 layer is held to rank 8. How many input directions does that update ignore completely?",
          hint: "The update is a matrix like any other. Count its columns, then subtract.",
          solution: [
            "The update has 768 columns, so 768 directions go in.",
            "Only 8 of them survive, because the rank is 8.",
            "Nullity = 768 - 8 = 760: the update cannot see those directions at all.",
          ],
          answer: "760",
        },
      ],
    },
    {
      concept: "Whether a pull can be undone",
      worked: {
        ask: "Which of <strong>[3 1; 6 2]</strong> and <strong>[3 1; 1 2]</strong> can be undone?",
        solution: [
          "An inverse exists only if nothing was crushed, so ask whether any area survived.",
          "det[3 1; 6 2] = 3(2) - 1(6) = 0. Flat. A whole line of inputs arrives at each point of the image.",
          "An inverse would have to pick one of them, and there is no reason to prefer any.",
          "det[3 1; 1 2] = 3(2) - 1(1) = 5. Area survived, so every output has exactly one input behind it.",
        ],
        answer: "Only [3 1; 1 2]",
      },
      practice: [
        {
          ask: "Can <strong>[5 2; 10 4]</strong> be undone?",
          hint: "One determinant settles it.",
          solution: [
            "det = 5(4) - 2(10) = 20 - 20 = 0.",
            "The sheet is creased flat, so the rank is 1 and a line of inputs shares each output.",
          ],
          answer: "No",
        },
        {
          ask: "Find the value of <strong>k</strong> for which <strong>[k 3; 2 1]</strong> cannot be undone.",
          hint: "Set the determinant to zero and solve.",
          solution: ["det = k(1) - 3(2) = k - 6.", "That is zero when k = 6."],
          answer: "k = 6",
        },
        {
          ask: "A pull sends both <strong>[1, 2]</strong> and <strong>[3, 6]</strong> to the same point. Can it be undone? Name the vector that gives the game away.",
          hint: "Subtract one input from the other and ask where the difference lands.",
          solution: [
            "If Au = Av then A(u - v) = 0, because the pull treats a sum as the sum of the parts.",
            "Here u - v = [3, 6] - [1, 2] = [2, 4], which is not the zero vector.",
            "So [2, 4] sits in the null space: the nullity is at least 1 and the rank is at most 1.",
            "Two different inputs share one output, and no rule can hand that output back to both.",
          ],
          answer: "No. [2, 4] is sent to the origin",
        },
        {
          ask: "A 2 x 2 matrix has nullity 1. Can it be undone? Answer without any numbers.",
          hint: "Nullity 1 means a whole line is crushed.",
          solution: [
            "Nullity 1 means a line of vectors, infinitely many of them, all land on the origin.",
            "The origin therefore has a line of inputs behind it, not one.",
            "Undoing it would mean choosing one of those, so there is no inverse.",
          ],
          answer: "No",
        },
      ],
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
  practice: [
    {
      concept: "Reading a matrix's shape",
      worked: {
        ask: "A matrix has 3 rows and 5 columns. How many numbers go in, how many come out, and what is the largest rank it could have?",
        solution: [
          "One column per number going in, so 5 numbers go in.",
          "One row per number coming out, so 3 numbers come out.",
          "Rank counts directions in the output, and the output only has 3 directions to offer.",
          "It is capped by the input as well, so the cap is min(3, 5) = 3.",
        ],
        answer: "5 in, 3 out, rank at most 3",
      },
      practice: [
        {
          ask: "A <strong>1 x 4</strong> matrix: how many numbers in, how many out, and the largest possible rank?",
          hint: "Columns count what goes in, rows count what comes out.",
          solution: [
            "4 columns, so 4 numbers go in.",
            "1 row, so a single number comes out.",
            "Rank is at most min(1, 4) = 1.",
          ],
          answer: "4 in, 1 out, rank at most 1",
        },
        {
          ask: "A <strong>7 x 2</strong> matrix: the same three questions.",
          hint: "The small side of the shape is what caps the rank.",
          solution: [
            "2 columns, so 2 numbers go in.",
            "7 rows, so 7 numbers come out.",
            "Rank is at most min(7, 2) = 2: seven numbers of room, two numbers of content.",
          ],
          answer: "2 in, 7 out, rank at most 2",
        },
        {
          ask: "You need a matrix that turns a 6-number vector into a 2-number vector. What shape is it, and how many entries does it hold?",
          hint: "Write the output size first, then the input size.",
          solution: [
            "6 numbers go in, so there are 6 columns. 2 come out, so there are 2 rows.",
            "The shape is 2 x 6.",
            "Entries: 2 x 6 = 12.",
          ],
          answer: "2 x 6, holding 12 entries",
        },
        {
          ask: "Can a <strong>2 x 5</strong> matrix have rank 3? Say why.",
          hint: "Where do its outputs live?",
          solution: [
            "Every output is a list of 2 numbers, so the image sits inside a plane.",
            "A plane has 2 directions and no more, so no matter what the 10 entries are, the rank cannot exceed 2.",
            "Rank is capped at min(rows, columns) = 2.",
          ],
          answer: "No: the rank is at most 2",
        },
      ],
    },
    {
      concept: "Two numbers in, one out",
      worked: {
        ask: "The price row <strong>[3 2]</strong> charges 3 for an apple and 2 for an orange. What does the basket <strong>[4, 1]</strong> cost?",
        figure: {
          range: 5,
          matrix: [3, 2, 0, 0],
          span: [[1, 0]],
          vectors: [{ v: [4, 1], label: "[4, 1] -> 14", kind: "result", role: "subject" }],
        },
        solution: [
          "The columns still say where the basis vectors land: one apple lands on 3, one orange lands on 2.",
          "Scale those landing places by the basket and add, exactly as with a square matrix.",
          "4 lots of 3, plus 1 lot of 2: 12 + 2 = 14.",
          "The output is a single number, so two dimensions have become one and the second axis is gone.",
        ],
        answer: "14",
      },
      practice: [
        {
          ask: "What does the price row <strong>[5 1]</strong> charge for the basket <strong>[2, 3]</strong>?",
          hint: "Multiply each count by its own price, then add.",
          solution: ["2 apples at 5: 10.", "3 oranges at 1: 3.", "Total: 13."],
          answer: "13",
        },
        {
          ask: "What does <strong>[2 7]</strong> charge for <strong>[3, 2]</strong>?",
          solution: ["3(2) = 6.", "2(7) = 14.", "6 + 14 = 20."],
          answer: "20",
        },
        {
          ask: "Under the price row <strong>[1 2]</strong>, name two different baskets that both ring up 6, then describe all of them.",
          hint: "Write the till total as an equation in x and y and look at what it allows.",
          solution: [
            "The total is x + 2y, so you want x + 2y = 6.",
            "y = 0 gives [6, 0]. y = 2 gives [2, 2]. Both cost 6.",
            "That equation is a line, so a whole line of baskets rings up the same total.",
            "This is the dimension that was lost: no later step can tell those baskets apart.",
          ],
          answer: "[6, 0] and [2, 2], among the whole line x + 2y = 6",
        },
        {
          ask: "Under <strong>[3 2]</strong>, which baskets cost nothing at all?",
          hint: "This is the null space question from the last lesson, in shopping clothes.",
          solution: [
            "You want 3x + 2y = 0, so y = -1.5x.",
            "Take x = 2 and you get [2, -3]. Check: 3(2) + 2(-3) = 0.",
            "Every multiple of [2, -3] costs nothing, so the null space is that line.",
          ],
          answer: "Every multiple of [2, -3]",
        },
      ],
    },
    {
      concept: "One number in, two out",
      worked: {
        ask: "A kit is the column <strong>[2; 1]</strong>: 2 apples and 1 orange. What do 3 kits give you, and can any number of kits give you <strong>[5, 2]</strong>?",
        solution: [
          "One number goes in, how many kits, and a basket of two numbers comes out.",
          "3 kits is 3 x [2, 1] = [6, 3].",
          "For [5, 2] you would need one t with 2t = 5 and t = 2 at the same time.",
          "The first demands t = 2.5, the second demands t = 2. No single t fits both.",
          "The reachable baskets are the line through [2, 1], and [5, 2] is off it.",
        ],
        answer: "[6, 3]; and no, [5, 2] cannot be reached",
      },
      practice: [
        {
          ask: "The kit is <strong>[3; -1]</strong>. What do 4 kits give you?",
          hint: "Scaling a column is scaling both of its numbers.",
          solution: ["4 x [3, -1] = [12, -4]."],
          answer: "[12, -4]",
        },
        {
          ask: "With the kit <strong>[3; -1]</strong>, can you reach <strong>[9, -3]</strong>?",
          hint: "Find t from one coordinate, then test it on the other.",
          solution: [
            "From the first coordinate: 3t = 9, so t = 3.",
            "Check the second: 3 x (-1) = -3. It agrees.",
            "So [9, -3] is 3 kits.",
          ],
          answer: "Yes, with t = 3",
        },
        {
          ask: "With the same kit <strong>[3; -1]</strong>, can you reach <strong>[6, 3]</strong>?",
          hint: "Again, find t from the first coordinate and test it on the second.",
          solution: [
            "From the first coordinate: 3t = 6, so t = 2.",
            "But 2 kits give [6, -2], not [6, 3].",
            "No single t works, so this basket is off the line.",
          ],
          answer: "No",
        },
        {
          ask: "The kit is <strong>[2; 5]</strong>. Which t lands on <strong>[-6, -15]</strong>, and what does a negative t mean here?",
          hint: "Nothing stops t being negative.",
          solution: [
            "2t = -6 gives t = -3, and 5(-3) = -15 agrees.",
            "A negative t is kits handed back rather than bought.",
            "The image is the whole line through [2, 5], both sides of the origin.",
          ],
          answer: "t = -3, three kits returned",
        },
      ],
    },
    {
      concept: "Shapes have to line up",
      worked: {
        ask: "A <strong>2 x 3</strong> matrix is applied after a <strong>3 x 4</strong> matrix. Is that legal, and what shape is the result?",
        solution: [
          "Take it one after the other. The 3 x 4 runs first: 4 numbers in, 3 numbers out.",
          "The 2 x 3 wants 3 numbers in, which is exactly what it is handed. The shapes line up.",
          "The pair takes 4 numbers in and gives 2 out, so the composition is 2 x 4.",
          "In short: the inner numbers must match, and the outer two survive. (2 x <strong>3</strong>)(<strong>3</strong> x 4) = 2 x 4.",
        ],
        answer: "Legal; the result is 2 x 4",
      },
      practice: [
        {
          ask: "A <strong>5 x 2</strong> matrix after a <strong>2 x 7</strong> matrix: legal, and what shape?",
          hint: "Check the inner numbers, then keep the outer two.",
          solution: [
            "The 2 x 7 runs first and hands out 2 numbers; the 5 x 2 wants 2. They match.",
            "7 in, 5 out.",
          ],
          answer: "Legal; 5 x 7",
        },
        {
          ask: "A <strong>3 x 4</strong> matrix after a <strong>2 x 4</strong> matrix: is that legal?",
          hint: "Write down how many numbers the first one hands over.",
          solution: [
            "The 2 x 4 runs first and hands out 2 numbers.",
            "The 3 x 4 wants 4 numbers in and is only given 2.",
            "The inner numbers are 4 and 2, which do not match.",
          ],
          answer: "No",
        },
        {
          ask: "Price a basket with <strong>[3 1]</strong>, then buy that many kits of <strong>[1; 2]</strong>. Write the single 2 x 2 matrix this pair amounts to, and give its rank.",
          hint: "Follow i and j through both steps. Where each lands is a column of the answer.",
          solution: [
            "i = [1, 0] prices at 3, and 3 kits is 3 x [1, 2] = [3, 6]. That is column 1.",
            "j = [0, 1] prices at 1, and 1 kit is [1, 2]. That is column 2.",
            "So the matrix is [3 1; 6 2].",
            "Every output is a multiple of one kit, so the rank is 1. det = 3(2) - 1(6) = 0 agrees.",
          ],
          answer: "[3 1; 6 2], rank 1",
        },
        {
          ask: "Now do the two in the other order: buy kits of <strong>[1; 2]</strong> first, then price with <strong>[3 1]</strong>. What shape is the result, and what is it?",
          hint: "One number goes in and one comes out. That leaves very little room.",
          solution: [
            "The 2 x 1 runs first: 1 number in, 2 out. Then the 1 x 2: 2 in, 1 out.",
            "So the composition is 1 x 1, a single number multiplying a single number.",
            "One kit is [1, 2] and it prices at 3(1) + 1(2) = 5.",
            "The pair is multiplication by 5. Same two matrices, a completely different object.",
          ],
          answer: "1 x 1: multiplication by 5",
        },
      ],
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
