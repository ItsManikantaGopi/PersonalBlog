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
  practice: [
    {
      concept: "Follow the two arrows through both pulls",
      worked: {
        ask: "Give the sheet a quarter turn anticlockwise, <strong>[0 -1; 1 0]</strong>, and then shear it with <strong>[1 1; 0 1]</strong>. What single matrix do the two pulls amount to?",
        figure: {
          matrix: [1, -1, 1, 0],
          vectors: [
            { v: [1, 0], label: "i ends here", kind: "basis", role: "subject" },
            { v: [0, 1], label: "j ends here", kind: "basis", role: "compare" },
          ],
          range: 3,
        },
        solution: [
          "The product is only a record of where i and j finish, so follow each arrow through both pulls and write down where it stops.",
          "i starts at [1, 0]. The quarter turn swings it up to [0, 1].",
          "Now the shear, whose columns are [1, 0] and [1, 1], acts on [0, 1]: 0 x [1, 0] + 1 x [1, 1] = [1, 1].",
          "j starts at [0, 1]. The quarter turn swings it round to [-1, 0].",
          "The shear acts on [-1, 0]: (-1) x [1, 0] + 0 x [1, 1] = [-1, 0]. It lies on the line the shear holds, so it does not budge.",
          "i finished at [1, 1] and j at [-1, 0]. Those are the columns of the product.",
          "Nothing was multiplied out. Two arrows were followed through two pulls.",
        ],
        answer: "[1 -1; 1 0]",
      },
      practice: [
        {
          ask: "Shear the sheet with <strong>[1 1; 0 1]</strong>, then stretch its widths with <strong>[2 0; 0 1]</strong>. What single matrix is that?",
          hint: "Follow i through both pulls, then j through both pulls. There is nothing else to do.",
          solution: [
            "i: [1, 0] lies on the line the shear holds, so it stays at [1, 0]. The stretch then gives 1 x [2, 0] + 0 x [0, 1] = [2, 0].",
            "j: [0, 1] is one step up, so the shear carries it to 0 x [1, 0] + 1 x [1, 1] = [1, 1]. The stretch then gives 1 x [2, 0] + 1 x [0, 1] = [2, 1].",
            "Columns [2, 0] and [2, 1].",
          ],
          answer: "[2 2; 0 1]",
        },
        {
          ask: "Turn the sheet a half turn, <strong>[-1 0; 0 -1]</strong>, and then a quarter turn anticlockwise, <strong>[0 -1; 1 0]</strong>. What single pull is that?",
          hint: "Follow the arrows, then step back and ask which plain turn ends with them pointing that way.",
          solution: [
            "i: the half turn sends [1, 0] to [-1, 0]. The quarter turn has columns [0, 1] and [-1, 0], so it sends [-1, 0] to (-1) x [0, 1] + 0 x [-1, 0] = [0, -1].",
            "j: the half turn sends [0, 1] to [0, -1]. The quarter turn then gives 0 x [0, 1] + (-1) x [-1, 0] = [1, 0].",
            "Columns [0, -1] and [1, 0], so the product is [0 1; -1 0].",
            "i now points south and j points east: half a turn plus a quarter is three quarters anticlockwise, which is the same thing as a quarter turn clockwise.",
          ],
          answer: "[0 1; -1 0] — a quarter turn clockwise",
        },
        {
          ask: "Give the sheet a quarter turn anticlockwise, <strong>[0 -1; 1 0]</strong>, and then another one. What single pull results, and does it agree with the sheet in front of you?",
          hint: "You know what two quarter turns of a pinned sheet do. The arithmetic has to agree with it.",
          solution: [
            "i: [1, 0] turns to [0, 1], and turning again gives 0 x [0, 1] + 1 x [-1, 0] = [-1, 0].",
            "j: [0, 1] turns to [-1, 0], and turning again gives (-1) x [0, 1] + 0 x [-1, 0] = [0, -1].",
            "Columns [-1, 0] and [0, -1], so the product is [-1 0; 0 -1].",
            "That is the half turn, which is exactly what two quarter turns ought to be. The arithmetic and the sheet say the same thing.",
          ],
          answer: "[-1 0; 0 -1], the half turn",
        },
      ],
    },
    {
      concept: "Order matters",
      worked: {
        ask: "Take the quarter turn <strong>R = [0 -1; 1 0]</strong> and the shear <strong>S = [1 1; 0 1]</strong>, and apply them to the corner <strong>[1, 1]</strong> in both orders.",
        solution: [
          "Turn first. R has columns [0, 1] and [-1, 0], so it sends [1, 1] to 1 x [0, 1] + 1 x [-1, 0] = [-1, 1].",
          "Then shear. S has columns [1, 0] and [1, 1], so it sends [-1, 1] to (-1) x [1, 0] + 1 x [1, 1] = [-1, 0] + [1, 1] = [0, 1].",
          "Now the other way round. Shear first: S sends [1, 1] to 1 x [1, 0] + 1 x [1, 1] = [2, 1].",
          "Then turn: R sends [2, 1] to 2 x [0, 1] + 1 x [-1, 0] = [-1, 2].",
          "One order finishes on [0, 1], the other on [-1, 2]. Same two pulls, same starting corner, two different places.",
          "Turning a sheet you have already slid is simply not the same act as sliding a sheet you have already turned.",
        ],
        answer: "Turn then shear: [0, 1]. Shear then turn: [-1, 2].",
      },
      practice: [
        {
          ask: "With <strong>A = [2 0; 0 1]</strong>, which doubles widths, and <strong>R = [0 -1; 1 0]</strong>, a quarter turn, apply both orders to <strong>[1, 1]</strong>.",
          hint: "Doubling the width of a sheet you have already turned is not doubling the width of the sheet you started with.",
          solution: [
            "Turn first: R sends [1, 1] to 1 x [0, 1] + 1 x [-1, 0] = [-1, 1]. Then A gives (-1) x [2, 0] + 1 x [0, 1] = [-2, 1].",
            "Double first: A sends [1, 1] to 1 x [2, 0] + 1 x [0, 1] = [2, 1]. Then R gives 2 x [0, 1] + 1 x [-1, 0] = [-1, 2].",
            "[-2, 1] and [-1, 2] are different corners, so the order of the two pulls changed the answer.",
          ],
          answer: "Turn then double: [-2, 1]. Double then turn: [-1, 2].",
        },
        {
          ask: "Work out both products of <strong>A = [1 1; 0 1]</strong> and <strong>B = [1 0; 1 1]</strong> by following i and j.",
          hint: "A holds the line through the pin running east; B holds the one running north. Do them in each order.",
          solution: [
            "B first, then A. i: B sends [1, 0] to 1 x [1, 1] + 0 x [0, 1] = [1, 1], and A sends [1, 1] to 1 x [1, 0] + 1 x [1, 1] = [2, 1].",
            "j: B sends [0, 1] to 0 x [1, 1] + 1 x [0, 1] = [0, 1], and A sends [0, 1] to 0 x [1, 0] + 1 x [1, 1] = [1, 1].",
            "So B then A gives columns [2, 1] and [1, 1].",
            "A first, then B. i: A leaves [1, 0] alone, and B sends [1, 0] to [1, 1].",
            "j: A sends [0, 1] to 0 x [1, 0] + 1 x [1, 1] = [1, 1], and B sends [1, 1] to 1 x [1, 1] + 1 x [0, 1] = [1, 2].",
            "So A then B gives columns [1, 1] and [1, 2]. The two results are not the same matrix.",
          ],
          answer: "B then A is [2 1; 1 1]; A then B is [1 1; 1 2]",
        },
        {
          ask: "Find two pulls whose order genuinely does not matter, and say what lets them off.",
          hint: "Try one pull that only touches widths and one that only touches heights.",
          solution: [
            "Take A = [2 0; 0 1], which doubles widths, and B = [1 0; 0 3], which triples heights.",
            "A then B. i: [1, 0] goes to [2, 0], then to 2 x [1, 0] + 0 x [0, 3] = [2, 0]. j: [0, 1] stays at [0, 1], then goes to [0, 3].",
            "B then A. i: [1, 0] stays at [1, 0], then goes to [2, 0]. j: [0, 1] goes to [0, 3], then to 0 x [2, 0] + 3 x [0, 1] = [0, 3].",
            "Both orders give columns [2, 0] and [0, 3], so both orders are the matrix [2 0; 0 3].",
            "Each pull leaves the other's direction untouched, so neither can spoil the other's work. Order matters when two pulls interfere, and these two never meet.",
          ],
          answer: "[2 0; 0 1] and [1 0; 0 3] — both orders give [2 0; 0 3]",
        },
      ],
    },
    {
      concept: "A chain of layers is one pull",
      worked: {
        ask: "A layer multiplies its input by <strong>W1 = [2 0; 0 1]</strong>, and the next layer multiplies by <strong>W2 = [1 1; 0 1]</strong>, with nothing in between. Which single matrix does the pair compute, and what does it do to the input <strong>[1, 1]</strong>?",
        solution: [
          "The input meets W1 first, so in the written product W1 goes on the right: the pair is W2 W1. In AB it is always B that happens first.",
          "Follow i. W1 sends [1, 0] to [2, 0]. W2 has columns [1, 0] and [1, 1], so it sends [2, 0] to 2 x [1, 0] + 0 x [1, 1] = [2, 0].",
          "Follow j. W1 leaves [0, 1] alone. W2 sends [0, 1] to 0 x [1, 0] + 1 x [1, 1] = [1, 1].",
          "Columns [2, 0] and [1, 1], so the pair of layers is the single matrix [2 1; 0 1].",
          "On the input: 1 x [2, 0] + 1 x [1, 1] = [3, 1].",
          "Check it the long way. W1 sends [1, 1] to 1 x [2, 0] + 1 x [0, 1] = [2, 1], and W2 sends [2, 1] to 2 x [1, 0] + 1 x [1, 1] = [3, 1]. The same corner, so the single matrix is doing both layers' work.",
        ],
        answer: "[2 1; 0 1], and [1, 1] comes out as [3, 1]",
      },
      practice: [
        {
          ask: "Three layers in a row multiply by <strong>[2 0; 0 1]</strong>, then <strong>[1 0; 0 2]</strong>, then <strong>[3 0; 0 1]</strong>. What single matrix do the three amount to?",
          hint: "All three only stretch along the two axes, so each direction can be tracked on its own.",
          solution: [
            "Follow i: [1, 0] goes to [2, 0], stays at [2, 0], then goes to 2 x [3, 0] + 0 x [0, 1] = [6, 0].",
            "Follow j: [0, 1] stays at [0, 1], goes to [0, 2], then to 0 x [3, 0] + 2 x [0, 1] = [0, 2].",
            "Columns [6, 0] and [0, 2].",
            "Read it as a sanity check: widths were multiplied by 2, then 1, then 3, and 2 x 1 x 3 = 6. Heights by 1, then 2, then 1, and 1 x 2 x 1 = 2.",
          ],
          answer: "[6 0; 0 2]",
        },
        {
          ask: "Four layers in a row each multiply by the quarter turn <strong>[0 -1; 1 0]</strong>. What do the four amount to, and what does that say about stacking linear layers?",
          hint: "You already know what two of them do. Do that twice.",
          solution: [
            "Two quarter turns make the half turn [-1 0; 0 -1]: i goes [1, 0] to [0, 1] to [-1, 0], and j goes [0, 1] to [-1, 0] to [0, -1].",
            "So the four layers are the half turn done twice. i: [1, 0] goes to [-1, 0] and back to [1, 0].",
            "j: [0, 1] goes to [0, -1] and back to [0, 1].",
            "Columns [1, 0] and [0, 1]: the identity, the pull that does nothing.",
            "Four layers, four matrices, and the stack computes nothing at all. Stacked linear layers always fold into one matrix, which is why depth on its own buys no power and why a non-linearity has to sit between them.",
          ],
          answer: "[1 0; 0 1], the identity",
        },
        {
          ask: "The sheet is flipped top to bottom with <strong>F = [1 0; 0 -1]</strong>, and then sheared with <strong>S = [1 1; 0 1]</strong>. Write the product in the correct order and work it out.",
          hint: "The pull that happens first is written on the right.",
          solution: [
            "F happens first, so the product is written S F, with F on the right.",
            "Follow i. F leaves [1, 0] alone, and S leaves it alone too, since it lies on the line the shear holds. i finishes at [1, 0].",
            "Follow j. F sends [0, 1] to [0, -1]. Then S sends [0, -1] to 0 x [1, 0] + (-1) x [1, 1] = [-1, -1].",
            "Columns [1, 0] and [-1, -1].",
          ],
          answer: "S F = [1 -1; 0 -1]",
        },
      ],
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
  practice: [
    {
      concept: "ad - bc by hand",
      worked: {
        ask: "Work out the determinant of <strong>[3 1; 2 4]</strong>.",
        solution: [
          "Name the entries in reading order: a = 3 and b = 1 across the top, c = 2 and d = 4 underneath.",
          "The formula is ad - bc, so start with the two on the leading diagonal, top left and bottom right: 3 x 4 = 12.",
          "Then the other diagonal, top right and bottom left: 1 x 2 = 2.",
          "Subtract the second from the first: 12 - 2 = 10.",
          "So every shape printed on the sheet comes out ten times its old area, and nothing was flattened.",
        ],
        answer: "10",
      },
      practice: [
        {
          ask: "Work out the determinant of the shear <strong>[1 1; 0 1]</strong>, and say what it means for the marked square.",
          hint: "One of the two products is zero, which makes this a one-line job.",
          solution: [
            "ad - bc = 1 x 1 - 1 x 0 = 1 - 0 = 1.",
            "An area factor of 1 means the marked square leans over into a slanted box of exactly the same area: same base, same height.",
          ],
          answer: "1",
        },
        {
          ask: "Work out the determinant of <strong>[2 -3; 1 1]</strong>.",
          hint: "The formula subtracts bc, and here bc is itself negative. Two minus signs are about to meet.",
          solution: [
            "ad - bc = 2 x 1 - (-3) x 1 = 2 + 3 = 5.",
            "Taking away a negative product adds, so the answer is larger than either diagonal on its own.",
          ],
          answer: "5",
        },
        {
          ask: "Work out the determinant of <strong>[4 6; 2 3]</strong>, then say in one sentence what has happened to the sheet.",
          hint: "Stand the two columns side by side before you trust the number.",
          solution: [
            "ad - bc = 4 x 3 - 6 x 2 = 12 - 12 = 0.",
            "Look at why. The columns are [4, 2] and [6, 3], and 3 x [4, 2] = [12, 6] = 2 x [6, 3], so the two landing places lie on one line through the pin.",
            "The sheet has been creased flat onto that line, and a line has no area left to measure.",
          ],
          answer: "0 — the sheet is creased flat",
        },
      ],
    },
    {
      concept: "The determinant is an area factor",
      worked: {
        ask: "The pull <strong>[2 0; 0 3]</strong> is applied to the sheet. What becomes of the marked unit square, and of a printed shape of area 5?",
        figure: {
          matrix: [2, 0, 0, 3],
          unitSquare: true,
          vectors: [
            { v: [1, 0], label: "i", kind: "basis", role: "subject" },
            { v: [0, 1], label: "j", kind: "basis", role: "compare" },
          ],
          range: 4,
        },
        solution: [
          "Where does i land? On [2, 0]: twice as far east.",
          "Where does j land? On [0, 3]: three times as far north.",
          "So the marked square becomes an upright rectangle 2 across and 3 up, of area 2 x 3 = 6.",
          "The formula agrees: ad - bc = 2 x 3 - 0 x 0 = 6 - 0 = 6.",
          "And the factor is the same everywhere on the sheet, not just at the marked square, so the printed shape goes from 5 to 5 x 6 = 30.",
        ],
        answer: "The square becomes a rectangle of area 6, and the shape becomes 30",
      },
      practice: [
        {
          ask: "A pull has determinant 4. A triangle printed on the sheet has area 3. What is its area afterwards?",
          hint: "The determinant multiplies areas. It does not add to them.",
          solution: ["Every area on the sheet is multiplied by the same 4.", "3 x 4 = 12."],
          answer: "12",
        },
        {
          ask: "Must a pull with determinant 1 be the pull that does nothing?",
          hint: "You have already met a pull that moves nearly every corner and still keeps every area.",
          solution: [
            "No. Take the shear [1 1; 0 1]: ad - bc = 1 x 1 - 1 x 0 = 1 - 0 = 1.",
            "It moves nearly everything — j alone travels from [0, 1] to [1, 1] — and yet the marked square only leans, keeping its base and its height.",
            "A determinant of 1 says areas survive. It says nothing whatever about corners staying still.",
          ],
          answer: "No — a shear is the counterexample",
        },
        {
          ask: "For which value of <strong>a</strong> does <strong>[a 2; 1 3]</strong> multiply every printed area by 10?",
          hint: "Write the determinant out with a still in it, then set it against the 10 you want.",
          solution: [
            "ad - bc = 3a - 2, taking the leading diagonal first and then subtracting 2 x 1 = 2.",
            "We want that to be 10, so 3a - 2 = 10, giving 3a = 12 and a = 4.",
            "Check with a = 4: 4 x 3 - 2 x 1 = 12 - 2 = 10.",
          ],
          answer: "a = 4",
        },
      ],
    },
    {
      concept: "Zero means collapse",
      worked: {
        ask: "Work out the determinant of <strong>[2 4; 1 2]</strong>, and say what it means for undoing the pull.",
        figure: {
          matrix: [2, 4, 1, 2],
          unitSquare: true,
          span: [[2, 1]],
          vectors: [
            { v: [1, 0], label: "i", kind: "basis", role: "subject" },
            { v: [0, 1], label: "j", kind: "basis", role: "compare" },
          ],
          range: 5,
        },
        solution: [
          "ad - bc = 2 x 2 - 4 x 1 = 4 - 4 = 0.",
          "Look at why rather than stopping at the number. The columns are [2, 1] and [4, 2], and 2 x [2, 1] = [4, 2]: both arrows land on one line.",
          "The marked square is pulled flat onto that line, losing its height on the way, and a line has no area. That is what the 0 is reporting.",
          "Undoing the pull would mean looking at one point on the line and naming which of the infinitely many printed dots was pressed onto it. No rule can do that, so the pull has no inverse.",
        ],
        answer: "0 — the sheet is creased flat, and the pull cannot be undone",
      },
      practice: [
        {
          ask: "Does <strong>[3 6; 1 2]</strong> crease the sheet flat? Where does the sheet end up?",
          hint: "Determinant first, then look at the columns to see the shape of the damage.",
          solution: [
            "ad - bc = 3 x 2 - 6 x 1 = 6 - 6 = 0, so yes.",
            "The columns are [3, 1] and [6, 2], and 2 x [3, 1] = [6, 2].",
            "Every corner of the sheet lands somewhere on the line through [3, 1].",
          ],
          answer: "Yes — the whole sheet lands on the line through [3, 1]",
        },
        {
          ask: "For which <strong>k</strong> is <strong>[k 3; 2 1]</strong> creased flat?",
          hint: "Creased flat has a number attached to it. Write the determinant out and set it to that number.",
          solution: [
            "ad - bc = k - 6, taking the leading diagonal k x 1 and subtracting 3 x 2 = 6.",
            "Creased flat means the determinant is 0, so k - 6 = 0 and k = 6.",
            "Check: with k = 6 the columns are [6, 2] and [3, 1], and 2 x [3, 1] = [6, 2], so the two really do lie on one line.",
          ],
          answer: "k = 6",
        },
        {
          ask: "A pull presses two different printed dots onto the same point of the table. What must its determinant be, and why?",
          hint: "Think about the arrow that joins the two dots, and where that arrow ends up.",
          solution: [
            "Join the two dots with an arrow. Both ends land on the same point, so the arrow itself lands on an arrow of no length at all.",
            "A whole direction has been squashed to nothing, so the marked square loses its height and comes out with no area.",
            "The determinant is the area factor, so it has to be 0.",
          ],
          answer: "0",
        },
      ],
    },
    {
      concept: "Negative means flipped",
      worked: {
        ask: "Work out the determinant of <strong>[0 1; 1 0]</strong>, and say what its sign is telling you.",
        figure: {
          matrix: [0, 1, 1, 0],
          unitSquare: true,
          vectors: [
            { v: [1, 0], label: "i lands where j was", kind: "basis", role: "subject" },
            { v: [0, 1], label: "j lands where i was", kind: "basis", role: "compare" },
          ],
          range: 3,
        },
        solution: [
          "ad - bc = 0 x 0 - 1 x 1 = 0 - 1 = -1.",
          "Take the size and the sign separately. The size is 1, so no area was gained or lost.",
          "The columns say what did happen: i landed where j used to be, and j landed where i used to be.",
          "Going anticlockwise round the marked square used to take you from i to j. Now the same journey takes you from j to i.",
          "The sheet has been turned over: printed side down. That turning over is the whole content of the minus sign.",
        ],
        answer: "-1 — area kept, sheet face down",
      },
      practice: [
        {
          ask: "Work out the determinant of <strong>[1 0; 0 -1]</strong> and describe the pull in words.",
          hint: "Where does each of the two arrows land?",
          solution: [
            "ad - bc = 1 x (-1) - 0 x 0 = -1 - 0 = -1.",
            "i stays at [1, 0] and j goes to [0, -1], so the sheet has been flipped top to bottom about the line through the pin running east.",
            "Areas are untouched, and the sign is reporting the flip.",
          ],
          answer: "-1 — a flip, with areas unchanged",
        },
        {
          ask: "Work out the determinant of <strong>[2 3; 1 1]</strong>. Has this pull turned the sheet over, and has it kept areas?",
          hint: "Do not judge by eye. One number settles both questions at once.",
          solution: [
            "ad - bc = 2 x 1 - 3 x 1 = 2 - 3 = -1.",
            "The sign is negative, so the sheet has landed face down.",
            "The size is 1, so every printed area came through unchanged — even though not one corner stayed where it was.",
          ],
          answer: "-1 — turned over, areas unchanged",
        },
        {
          ask: "Let <strong>A = [0 2; 1 0]</strong>. Work out its determinant, then work out the matrix for doing A twice and its determinant. What do the two numbers say about turning a sheet over twice?",
          hint: "Follow i and j through A twice to get the second matrix, then use the formula again.",
          solution: [
            "ad - bc = 0 x 0 - 2 x 1 = 0 - 2 = -2, so A doubles areas and turns the sheet over.",
            "Doing A twice, follow i: [1, 0] goes to [0, 1], and A sends [0, 1] to 0 x [0, 1] + 1 x [2, 0] = [2, 0].",
            "Follow j: [0, 1] goes to [2, 0], and A sends [2, 0] to 2 x [0, 1] + 0 x [2, 0] = [0, 2].",
            "So doing A twice is [2 0; 0 2], whose determinant is 2 x 2 - 0 x 0 = 4 - 0 = 4.",
            "Two turnings-over leave the sheet printed side up again, which is why the second number came out positive; and the areas doubled twice over, which is why its size is 2 x 2 = 4.",
          ],
          answer: "det A = -2, and A done twice has determinant 4",
        },
      ],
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
  practice: [
    {
      concept: "Undoing a pull by picture",
      worked: {
        ask: "The sheet has been given a quarter turn anticlockwise, <strong>[0 -1; 1 0]</strong>. Write down the pull that puts every printed dot back, and check that the two together do nothing.",
        solution: [
          "To undo a quarter turn anticlockwise, turn a quarter turn the other way. There is no arithmetic in that step, only the sheet.",
          "Read the clockwise turn off the picture. i, pointing east, swings down to [0, -1]. j, pointing north, swings round to [1, 0].",
          "Columns [0, -1] and [1, 0], so the inverse is [0 1; -1 0].",
          "Check by following i through both pulls. The turn anticlockwise takes [1, 0] to [0, 1]. The turn back takes [0, 1] to 0 x [0, -1] + 1 x [1, 0] = [1, 0].",
          "And j: the turn takes [0, 1] to [-1, 0], and the turn back takes [-1, 0] to (-1) x [0, -1] + 0 x [1, 0] = [0, 1].",
          "Both arrows are home, so the pair of pulls is the identity [1 0; 0 1].",
        ],
        answer: "[0 1; -1 0]",
      },
      practice: [
        {
          ask: "A pull doubles every width and leaves heights alone: <strong>[2 0; 0 1]</strong>. What undoes it?",
          hint: "Undo a stretch with a squeeze in the same direction, and leave the untouched direction untouched.",
          solution: [
            "i was carried from [1, 0] out to [2, 0], so the undoing has to bring [2, 0] back to [1, 0]: it must halve widths.",
            "So the inverse sends i to [0.5, 0] and leaves j at [0, 1].",
            "Check on i: the pull takes [1, 0] to [2, 0], and the inverse takes [2, 0] to 2 x [0.5, 0] + 0 x [0, 1] = [1, 0].",
          ],
          answer: "[0.5 0; 0 1]",
        },
        {
          ask: "The sheet is flipped top to bottom with <strong>[1 0; 0 -1]</strong>. What undoes it?",
          hint: "Try doing it a second time and see where you have got to.",
          solution: [
            "Flip, then flip again. i never moves at all.",
            "j goes from [0, 1] to [0, -1], and the second flip takes [0, -1] to 0 x [1, 0] + (-1) x [0, -1] = [0, 1].",
            "Both arrows are home after two flips, so the flip undoes itself.",
          ],
          answer: "[1 0; 0 -1] — it is its own inverse",
        },
        {
          ask: "What undoes the shear <strong>[1 1; 0 1]</strong>?",
          hint: "The shear held one line and slid everything above it one way. Slide it back.",
          solution: [
            "The shear holds the line through the pin running east and slides everything above it to the right by its height, so the undoing slides it back to the left by its height: [1 -1; 0 1].",
            "Check on j: the shear takes [0, 1] to 0 x [1, 0] + 1 x [1, 1] = [1, 1]. The undoing takes [1, 1] to 1 x [1, 0] + 1 x [-1, 1] = [0, 1].",
            "i lies on the held line and neither pull moves it, so both arrows are home.",
          ],
          answer: "[1 -1; 0 1]",
        },
      ],
    },
    {
      concept: "The formula for a 2x2 inverse",
      worked: {
        ask: "The lesson found one inverse by asking where the arrows came from. There is a formula that does it in one line: for <strong>[a b; c d]</strong> the inverse is <strong>[d -b; -c a]</strong>, every entry divided by the determinant ad - bc. Use it on <strong>A = [2 1; 1 1]</strong>, and check it on both arrows.",
        solution: [
          "In words the formula is: swap the two on the leading diagonal, change the sign of the other two, and divide by ad - bc.",
          "The determinant comes first, because if it is 0 there is nothing to find: ad - bc = 2 x 1 - 1 x 1 = 2 - 1 = 1.",
          "Swap the leading diagonal: the 2 and the 1 change places, giving 1 at the top left and 2 at the bottom right.",
          "Change the signs of the other two: both 1 become -1.",
          "That is [1 -1; -1 2], and dividing by a determinant of 1 leaves it alone.",
          "Check on i: A sends [1, 0] to [2, 1], and the inverse sends [2, 1] to 2 x [1, -1] + 1 x [-1, 2] = [2, -2] + [-1, 2] = [1, 0].",
          "Check on j: A sends [0, 1] to [1, 1], and the inverse sends [1, 1] to 1 x [1, -1] + 1 x [-1, 2] = [0, 1].",
        ],
        answer: "[1 -1; -1 2]",
      },
      practice: [
        {
          ask: "Find the inverse of <strong>[3 1; 2 1]</strong>.",
          hint: "Determinant first. It decides how much arithmetic is left.",
          solution: [
            "ad - bc = 3 x 1 - 1 x 2 = 3 - 2 = 1.",
            "Swap the leading diagonal: 1 at the top left, 3 at the bottom right. Change the signs of the other two: -1 and -2.",
            "The determinant is 1, so there is nothing to divide by: the inverse is [1 -1; -2 3].",
            "Check on i: the pull sends [1, 0] to [3, 2], and the inverse sends [3, 2] to 3 x [1, -2] + 2 x [-1, 3] = [3, -6] + [-2, 6] = [1, 0].",
          ],
          answer: "[1 -1; -2 3]",
        },
        {
          ask: "Find the inverse of <strong>[2 0; 0 4]</strong>.",
          hint: "A pull that only stretches the two directions is undone by squeezing each of them back.",
          solution: [
            "ad - bc = 2 x 4 - 0 x 0 = 8 - 0 = 8.",
            "Swap the leading diagonal: 4 at the top left, 2 at the bottom right. The other two are already 0, so their signs do not matter.",
            "Divide every entry by 8: 4 / 8 = 0.5 and 2 / 8 = 0.25.",
            "So the inverse is [0.5 0; 0 0.25]: it halves widths and quarters heights, exactly undoing a doubling and a quadrupling.",
          ],
          answer: "[0.5 0; 0 0.25]",
        },
        {
          ask: "Find the inverse of <strong>[2 6; 1 3]</strong>, or explain how you can see at a glance that there is none.",
          hint: "Stand the second column next to the first before you reach for the formula.",
          solution: [
            "The second column is three times the first: 3 x [2, 1] = [6, 3].",
            "So i and j land on one line, the sheet is creased flat, and no pull can lift it back out.",
            "The formula agrees and then fails: ad - bc = 2 x 3 - 6 x 1 = 6 - 6 = 0, and its very first instruction is to divide by that.",
            "A matrix whose determinant is 0 is called singular, and the one-line test is the one you have just done by eye.",
          ],
          answer: "No inverse — the matrix is singular",
        },
      ],
    },
    {
      concept: "Which dot landed there",
      worked: {
        ask: "The pull <strong>[2 1; 0 1]</strong> carried some printed dot onto <strong>[8, 2]</strong>. Which dot was it?",
        figure: {
          range: 9,
          vectors: [
            { v: [8, 2], label: "where it landed", kind: "secondary", role: "compare" },
            { v: [3, 2], label: "the dot we want", kind: "result", role: "subject" },
          ],
        },
        solution: [
          "Call the dot [a, b]. The pull takes a of the first column plus b of the second, so it lands on [2a + b, b].",
          "That gives two equations at once. East: 2a + b = 8. North: b = 2.",
          "The north one is already solved, which is the gift of the 0 in the bottom left corner.",
          "Put b = 2 into the east equation: 2a + 2 = 8, so 2a = 6 and a = 3.",
          "Check: 3 x [2, 0] + 2 x [1, 1] = [6, 0] + [2, 2] = [8, 2].",
          "Every linear system you have ever solved was asking exactly this question about some sheet.",
        ],
        answer: "[3, 2]",
      },
      practice: [
        {
          ask: "The pull <strong>[1 2; 0 1]</strong> carried a dot onto <strong>[7, 3]</strong>. Which dot?",
          hint: "There is a zero in the bottom row, so one of the two unknowns is handed to you.",
          solution: [
            "Call the dot [a, b]. The pull sends it to [a + 2b, b].",
            "North: b = 3.",
            "East: a + 2 x 3 = 7, so a + 6 = 7 and a = 1.",
            "Check: 1 x [1, 0] + 3 x [2, 1] = [1, 0] + [6, 3] = [7, 3].",
          ],
          answer: "[1, 3]",
        },
        {
          ask: "The pull <strong>[2 1; 1 1]</strong> carried a dot onto <strong>[5, 3]</strong>. Which dot?",
          hint: "Neither equation comes free this time, but subtracting one from the other removes a letter.",
          solution: [
            "Call the dot [a, b]. The pull sends it to [2a + b, a + b].",
            "So 2a + b = 5 and a + b = 3.",
            "Subtract the second equation from the first: a = 2.",
            "Then from a + b = 3, b = 3 - 2 = 1.",
            "Check: 2 x [2, 1] + 1 x [1, 1] = [4, 2] + [1, 1] = [5, 3].",
          ],
          answer: "[2, 1]",
        },
        {
          ask: "The creased pull <strong>[2 4; 1 2]</strong> is said to have carried a dot onto <strong>[3, 1]</strong>. Which dot was it?",
          hint: "Before solving anything, ask whether anything at all can land on [3, 1].",
          solution: [
            "This pull presses the whole sheet onto the line through [2, 1], since 2 x [2, 1] = [4, 2] puts both columns on that line.",
            "So the only points that get hit are multiples of [2, 1]. Is [3, 1] one of them? The east numbers would need 2k = 3, so k = 1.5, and the north number would then be 1.5 x 1 = 1.5, not 1.",
            "[3, 1] is off the crease, so no printed dot ever lands there and the question has no answer.",
            "Had the point been on the crease, the trouble would have been the opposite one: infinitely many dots to choose between.",
          ],
          answer: "No such dot — [3, 1] is not on the crease",
        },
      ],
    },
    {
      concept: "Nearly singular",
      worked: {
        ask: "<strong>A = [5 3; 3 2]</strong> is built from numbers as big as 5, yet its determinant is 1. Find its inverse, then find the dots that landed on <strong>[1, 0]</strong> and on <strong>[1, 1]</strong>, and compare.",
        solution: [
          "ad - bc = 5 x 2 - 3 x 3 = 10 - 9 = 1. The marked square survived with its area, but only just: the entries are large and the area factor is 1.",
          "Swap the leading diagonal and change the signs of the other two: [2 -3; -3 5]. The determinant is 1, so nothing is divided.",
          "The dot that landed on [1, 0]: run the inverse on it. 1 x [2, -3] + 0 x [-3, 5] = [2, -3].",
          "The dot that landed on [1, 1]: 1 x [2, -3] + 1 x [-3, 5] = [-1, 2].",
          "Now compare. The two landing points are one step apart, since [1, 1] - [1, 0] = [0, 1].",
          "The two dots are nowhere near each other: from [2, -3] to [-1, 2] is a move of [-3, 5], three west and five north.",
          "A determinant that is tiny next to the entries means the sheet is nearly creased, and undoing a near-crease magnifies everything — including any error in where you thought the dot landed. That is ill-conditioning.",
        ],
        answer: "Inverse [2 -3; -3 5]; the dots are [2, -3] and [-1, 2]",
      },
      practice: [
        {
          ask: "Find the inverse of <strong>[3 2; 4 3]</strong>.",
          hint: "Work out the determinant before anything else; it decides whether there is any dividing to do.",
          solution: [
            "ad - bc = 3 x 3 - 2 x 4 = 9 - 8 = 1.",
            "Swap the leading diagonal: 3 and 3, which happen to be equal. Change the signs of the other two: -2 and -4.",
            "The determinant is 1, so the inverse is [3 -2; -4 3].",
            "Check on i: the pull sends [1, 0] to [3, 4], and the inverse sends [3, 4] to 3 x [3, -4] + 4 x [-2, 3] = [9, -12] + [-8, 12] = [1, 0].",
          ],
          answer: "[3 -2; -4 3]",
        },
        {
          ask: "For which <strong>k</strong> does <strong>[k 2; 2 1]</strong> have no inverse? What is already going wrong just before that value?",
          hint: "No inverse has a number attached to it, and you know which number.",
          solution: [
            "ad - bc = k - 4, taking the leading diagonal k x 1 and subtracting 2 x 2 = 4.",
            "No inverse means that is 0, so k = 4.",
            "At k = 4 the columns are [4, 2] and [2, 1], and 2 x [2, 1] = [4, 2]: one line, creased flat.",
            "Just before it, at k = 5, the determinant is 5 - 4 = 1 while the entries run up to 5. The inverse exists, and it is large: the sheet is nearly creased, so undoing it drags a small error in the landing point a long way.",
          ],
          answer: "k = 4, and near it the inverse exists but magnifies errors",
        },
        {
          ask: "Both <strong>[2 0; 0 2]</strong> and <strong>[5 3; 3 2]</strong> can be undone. If the landing point you were given might be slightly wrong, which would you rather undo, and why?",
          hint: "Work out both inverses and look at the size of their entries next to the size of the originals.",
          solution: [
            "The first has determinant 2 x 2 - 0 x 0 = 4 - 0 = 4, and its inverse is [0.5 0; 0 0.5]: it simply halves everything.",
            "The second has determinant 5 x 2 - 3 x 3 = 10 - 9 = 1, with entries far bigger than that, and its inverse is [2 -3; -3 5].",
            "Undoing the first halves any error in the landing point: an error of [0, 1] becomes an error of [0, 0.5].",
            "Undoing the second blows it up: the same error of [0, 1] becomes 0 x [2, -3] + 1 x [-3, 5] = [-3, 5].",
            "Both are invertible on paper. Only the first can be undone with any confidence in the numbers you fed it, and that difference — not invertibility — is what decides whether a computation is trustworthy.",
          ],
          answer: "The first — its inverse shrinks errors, while the second's magnifies them",
        },
      ],
    },
  ],
};
