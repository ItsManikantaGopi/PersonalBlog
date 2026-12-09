import type { Lesson } from "./types";

export const eigenvectors: Lesson = {
  id: "eigenvectors",
  title: "Eigenvectors & Eigenvalues",
  summary: "Most arrows get knocked off their line. A few only stretch.",
  video: {
    title: "Eigenvectors and eigenvalues",
    href: "https://www.youtube.com/watch?v=PFDu9oVAE-g",
  },
  steps: [
    {
      label: "A sheet with lines on it",
      kind: "Concept",
      body: [
        "Draw a square grid on a sheet of stretchy fabric and pin the centre of it to the table. Mark three headings on the sheet: 45 degrees, 63 degrees and straight up at 90.",
        "Nothing has been pulled yet. The grid is still square and each arrow points where you drew it.",
      ],
      state: {
        range: 3,
        vectors: [
          { v: [1, 1], label: "45°", kind: "result", role: "subject" },
          { v: [1, 2], label: "63°", kind: "result", role: "subject" },
          { v: [0, 1], label: "90°", kind: "result", role: "subject" },
        ],
      },
    },
    {
      label: "Pull it, and they swing",
      kind: "Concept",
      body: [
        "Now pull. The matrix [3 1; 0 2] is the pull: the grid skews and every line drawn on the fabric rides along with it.",
        "The 45 degree arrow lands on [4, 2], which is 27 degrees. Not a longer version of itself: knocked off its line, like every heading on this sheet except two.",
      ],
      state: {
        matrix: [3, 1, 0, 2],
        vectors: [
          { v: [1, 1], label: "45° -> 27°", kind: "result", role: "subject" },
          { v: [1, 2], label: "63° -> 39°", kind: "result", role: "subject" },
          { v: [0, 1], label: "90° -> 63°", kind: "result", role: "subject" },
        ],
      },
    },
    {
      label: "Two that stay put",
      kind: "Concept",
      body: [
        "The dashed lines are the two exceptions: the horizontal axis, and the line through [1, -1]. Pull the sheet and an arrow lying on one of them comes out longer, pointing exactly where it started.",
        "A direction the pull leaves pointing the same way is an <strong>eigenvector</strong> of the matrix.",
      ],
      state: {
        matrix: [3, 1, 0, 2],
        eigenLines: [
          [1, 0],
          [1, -1],
        ],
        vectors: [
          { v: [1.5, 0], label: "[1.5, 0] -> [4.5, 0]", kind: "result", role: "subject" },
          { v: [1, -1], label: "[1, -1] -> [2, -2]", kind: "result", role: "subject" },
        ],
      },
    },
    {
      label: "How much each one stretches",
      kind: "Step",
      body: [
        "On the horizontal line, [1, 0] lands on [3, 0]: three times as long, same heading. On the other line, [1, -1] lands on [2, -2]: twice as long.",
        "So each eigenvector comes with one number, the factor the pull stretched it by. That number is its <strong>eigenvalue</strong>. This matrix has eigenvalues 3 and 2.",
      ],
      state: {
        matrix: [3, 1, 0, 2],
        eigenLines: [
          [1, 0],
          [1, -1],
        ],
        vectors: [
          { v: [1, 0], label: "x3", kind: "basis", role: "subject" },
          { v: [1, -1], label: "x2", kind: "basis", role: "subject" },
        ],
      },
      facts: {
        rows: [
          ["Matrix", "[3 1; 0 2]"],
          ["[1, 0] stretches by", "3"],
          ["[1, -1] stretches by", "2"],
        ],
      },
    },
    {
      label: "One equation",
      kind: "Result",
      body: [
        "The whole idea fits in four symbols: Av = λv. The λ is the Greek letter lambda, standing in for that one stretch number.",
        "Applying the matrix to v does the same thing as multiplying v by a single number. A matrix is normally a complicated verb. Along an eigenvector it degenerates into ordinary multiplication.",
      ],
      state: {
        matrix: [3, 1, 0, 2],
        eigenLines: [
          [1, 0],
          [1, -1],
        ],
        vectors: [
          { v: [1, -1], label: "v", kind: "ghost", transform: false, role: "muted" },
          { v: [1, -1], label: "Av = 2v", kind: "result", role: "subject" },
        ],
      },
      facts: {
        rows: [
          ["A[1, 0]", "[3, 0] = 3 x [1, 0]"],
          ["A[1, -1]", "[2, -2] = 2 x [1, -1]"],
          ["A[1, 1]", "[4, 2], not a multiple"],
        ],
      },
    },
    {
      label: "Finding them",
      kind: "Step",
      body: [
        "Av = λv rearranges to (A - λI)v = 0. I is the matrix that leaves every arrow alone, so A - λI is the pull with λ of plain stretching taken out.",
        "A non-zero arrow lands on zero only if A - λI flattens the plane, which is what a determinant of 0 means. Here that determinant is (3 - λ)(2 - λ), zero at λ = 3 and λ = 2. The numbers come first, the headings after.",
      ],
      state: {
        matrix: [0, 1, 0, -1],
        unitSquare: true,
        span: [[1, -1]],
        vectors: [
          { v: [1, 0], label: "i -> [0, 0]", kind: "basis", role: "subject" },
          { v: [0, 1], label: "j -> [1, -1]", kind: "basis", role: "compare" },
        ],
      },
      note: {
        title: "Why the determinant shows up",
        text: "A - 3I is [0 1; 0 -1], shown here squashing the plane onto a line. The vectors it squashes to zero are exactly the eigenvectors for 3.",
      },
    },
    {
      label: "Sometimes there are none",
      kind: "Limit",
      body: [
        "Leave the pin in and turn the whole sheet a quarter turn instead of pulling it. Every heading drawn on it ends up pointing somewhere else. A turn leaves no direction alone.",
        "The determinant of A - λI here is λ² + 1, and no real number makes that zero. A real matrix can have no real eigenvectors at all.",
      ],
      state: {
        matrix: [0, -1, 1, 0],
        vectors: [
          { v: [1, 0], label: "i -> [0, 1]", kind: "basis", role: "subject" },
          { v: [0, 1], label: "j -> [-1, 0]", kind: "basis", role: "subject" },
          { v: [2, 1], label: "turned too", kind: "result", role: "subject" },
        ],
      },
    },
    {
      label: "Sometimes every direction is one",
      kind: "Variation",
      body: [
        "Pull evenly in all directions instead, with [2 0; 0 2]. Every point of the fabric slides straight out from the pin to twice its distance.",
        "No arrow turns, so every non-zero vector is an eigenvector, and the only eigenvalue is 2. The count of eigen-directions is not fixed: it can be none, two, or all of them.",
      ],
      state: {
        matrix: [2, 0, 0, 2],
        vectors: [
          { v: [2, 1], label: "x2", kind: "secondary", role: "subject" },
          { v: [-1, 1.5], label: "x2", kind: "secondary", role: "subject" },
          { v: [0.5, -2], label: "x2", kind: "secondary", role: "subject" },
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Pull with [3 1; 0 2] ten times over. Along the first eigenvector the stretch is 3 multiplied by itself ten times, 59049. Along the second it is 2 ten times over, 1024, roughly 58 times smaller. After thirty rounds the first swamps the second entirely.",
        "Repeat any linear map and its largest eigenvalue takes over. That is exploding and vanishing gradients in one sentence: a recurrent network applies roughly the same matrix at every timestep, and whether signal survives 100 steps is decided by whether the largest eigenvalue sits above or below 1.",
      ],
      state: {
        matrix: [3, 1, 0, 2],
        eigenLines: [
          [1, 0],
          [1, -1],
        ],
        vectors: [
          { v: [1, 0], label: "survives", kind: "basis", role: "subject" },
          { v: [1, -1], label: "fades beside it", kind: "ghost", role: "muted" },
        ],
      },
      facts: {
        rows: [
          ["3^10", "59049"],
          ["2^10", "1024"],
          ["Ratio", "58x"],
        ],
      },
    },
  ],
  practice: [
    {
      concept: "Checking an eigenvector",
      worked: {
        ask: "Pull the sheet with <strong>A = [3 1; 0 2]</strong>. Does the arrow <strong>v = [1, -1]</strong> come out pointing the same way, or is it knocked off its line?",
        figure: {
          matrix: [3, 1, 0, 2],
          eigenLines: [[1, -1]],
          vectors: [
            { v: [1, -1], label: "v", kind: "ghost", transform: false, role: "muted" },
            { v: [1, -1], label: "Av", kind: "result", role: "subject" },
          ],
          range: 4,
        },
        solution: [
          "Apply the matrix and look at what comes out. There is nothing else to check.",
          "The top row of A is [3, 1], so the first number of Av is 3 x 1 + 1 x (-1) = 2.",
          "The bottom row is [0, 2], so the second number is 0 x 1 + 2 x (-1) = -2.",
          "Av = [2, -2]. Ask whether that is a multiple of v = [1, -1]: the first coordinate grew by 2 / 1 = 2 and the second by -2 / -1 = 2.",
          "Both coordinates scaled by the same number, so the arrow kept its heading and only grew. That makes v an eigenvector, and 2 is its eigenvalue.",
        ],
        answer: "Yes — Av = [2, -2], which is 2v. Eigenvalue 2.",
      },
      practice: [
        {
          ask: "Same pull, <strong>A = [3 1; 0 2]</strong>. Is <strong>[1, 0]</strong> an eigenvector? If it is, say by how much it stretches.",
          hint: "One matrix-vector product, then hold the answer up against the arrow you started from.",
          solution: [
            "First number: 3 x 1 + 1 x 0 = 3.",
            "Second number: 0 x 1 + 2 x 0 = 0.",
            "So Av = [3, 0], and v = [1, 0]. The first coordinate grew by 3 / 1 = 3, and the second is zero before and after, which no factor can contradict.",
            "The arrow lies flat along the horizontal axis before and after. It is three times as long and has not turned.",
          ],
          answer: "Yes — eigenvalue 3",
        },
        {
          ask: "Same pull again. Is <strong>[1, 1]</strong>, the 45 degree heading, an eigenvector?",
          hint: "Work out A[1, 1] first. Then ask whether the two coordinates grew by the same factor — an arrow that keeps its heading has to stretch both equally.",
          solution: [
            "First number: 3 x 1 + 1 x 1 = 4.",
            "Second number: 0 x 1 + 2 x 1 = 2.",
            "So Av = [4, 2]. Compare with v = [1, 1]: the first coordinate grew by 4 / 1 = 4, the second by 2 / 1 = 2.",
            "Two different factors, so the arrow cannot have kept its heading. It went in at 45 degrees and came out at [4, 2], which is flatter.",
            "This is the ordinary case. Almost every heading drawn on the sheet is knocked off its line.",
          ],
          answer: "No — A[1, 1] is [4, 2], which is not a multiple of [1, 1]",
        },
        {
          ask: "A friend reasons: '[1, -1] is an eigenvector of [3 1; 0 2] with eigenvalue 2, and <strong>[2, -2]</strong> is twice as long, so its eigenvalue must be 4.' Settle it by computing <strong>A[2, -2]</strong>.",
          hint: "An eigenvalue is a stretch factor, not a length. Compute the product and compare it with the arrow you fed in, not with [1, -1].",
          solution: [
            "First number: 3 x 2 + 1 x (-2) = 4.",
            "Second number: 0 x 2 + 2 x (-2) = -4.",
            "So A[2, -2] is [4, -4], and [4, -4] is 2 x [2, -2]: the first coordinate grew by 4 / 2 = 2 and the second by -4 / -2 = 2.",
            "The eigenvalue is 2 again. Stretching an eigenvector does not stretch its eigenvalue.",
            "The whole line through [1, -1] is one eigen-direction, and every arrow lying on it doubles. Eigenvalues belong to directions, not to particular arrows.",
          ],
          answer: "Eigenvalue 2, not 4 — the friend is wrong",
        },
      ],
    },
    {
      concept: "Finding the eigenvalues",
      worked: {
        ask: "Find both eigenvalues of <strong>A = [3 1; 0 2]</strong> from the matrix alone, without being told the answer first.",
        solution: [
          "An eigenvalue is a λ for which A - λI sends some non-zero arrow to the origin, and a matrix can only do that if it flattens the plane. Flattening means a determinant of zero.",
          "A - λI is [3 - λ, 1; 0, 2 - λ]: subtract λ from each diagonal entry and leave everything else alone.",
          "Its determinant is (3 - λ)(2 - λ) minus the product of the other diagonal, 1 x 0, and that second product is zero because the bottom-left entry is zero.",
          "So the equation to solve is (3 - λ)(2 - λ) = 0, and a product is zero exactly when one of its factors is.",
          "That gives λ = 3 and λ = 2. Notice where they came from: the diagonal of A. With a zero below the diagonal the off-diagonal 1 never enters the arithmetic at all.",
        ],
        answer: "λ = 3 and λ = 2",
      },
      practice: [
        {
          ask: "Find the eigenvalues of <strong>[4 7; 0 1]</strong>.",
          hint: "Look again at where the worked example's two answers actually came from, before you write any arithmetic down.",
          solution: [
            "Subtract λ down the diagonal: [4 - λ, 7; 0, 1 - λ].",
            "The determinant is (4 - λ)(1 - λ) minus 7 x 0, and 7 x 0 = 0.",
            "So (4 - λ)(1 - λ) = 0, giving λ = 4 and λ = 1.",
            "The 7 made no difference whatever. Any matrix with a zero in the bottom-left corner wears its eigenvalues openly on its diagonal.",
          ],
          answer: "λ = 4 and λ = 1",
        },
        {
          ask: "Find the eigenvalues of <strong>[2 2; 1 3]</strong>. This one has no zero to help you.",
          hint: "Write det(A - λI) out in full and multiply the brackets out into a quadratic in λ. Then look for two whole numbers that multiply to the constant term and add to the middle one.",
          solution: [
            "A - λI is [2 - λ, 2; 1, 3 - λ].",
            "Determinant: (2 - λ)(3 - λ) minus 2 x 1.",
            "Multiply the brackets out: 6 - 2λ - 3λ + λ². The part being subtracted is 2 x 1 = 2, and 6 - 2 = 4, so the determinant is λ² - 5λ + 4.",
            "Factor it. Two whole numbers that multiply to 4 and add to 5: 1 x 4 = 4 and 1 + 4 = 5. So the determinant is (λ - 1)(λ - 4).",
            "Set it to zero: λ = 1 and λ = 4.",
          ],
          answer: "λ = 1 and λ = 4",
        },
        {
          ask: "Leave the pin in and turn the sheet a quarter turn instead of pulling it: <strong>[0 -1; 1 0]</strong>. Show that it has no real eigenvalue, and say what that means for the headings drawn on the fabric.",
          hint: "Run the same determinant machinery as before, then ask which real numbers square to something negative.",
          solution: [
            "A - λI is [-λ, -1; 1, -λ].",
            "Determinant: (-λ)(-λ), which is λ², minus (-1)(1), which is -1. Subtracting -1 adds 1, so the determinant is λ² + 1.",
            "Setting λ² + 1 = 0 would need λ² to equal -1, and no real number squares to a negative.",
            "So there is no real eigenvalue, and with no eigenvalue there is no eigenvector either. Every single heading drawn on the sheet is turned to a new heading.",
            "A turn is exactly the map that leaves no direction alone, which is why it is the natural example of a matrix with none.",
          ],
          answer: "None — λ² + 1 = 0 has no real solution, so a quarter turn fixes no direction",
        },
      ],
    },
    {
      concept: "Finding the eigenvector once you have the number",
      worked: {
        ask: "You know <strong>λ = 2</strong> is an eigenvalue of <strong>A = [3 1; 0 2]</strong>. Find an arrow that goes with it.",
        solution: [
          "The defining property is Av = 2v, which rearranges to (A - 2I)v = 0. So v is an arrow that A - 2I sends to the origin.",
          "Build A - 2I by subtracting 2 from each diagonal entry: [3 - 2, 1; 0, 2 - 2], which is [1 1; 0 0].",
          "Write out what (A - 2I)v = 0 says for v = [x, y]. The top row gives 1x + 1y = 0. The bottom row gives 0 = 0, which says nothing at all.",
          "So the only condition is x + y = 0, that is y = -x.",
          "Any x will do, because the whole line is eigen and the question only asks for one arrow on it. Take x = 1 and read off y = -1.",
        ],
        answer: "v = [1, -1], or any multiple of it",
      },
      practice: [
        {
          ask: "Same matrix <strong>[3 1; 0 2]</strong>, the other eigenvalue <strong>λ = 3</strong>. Find an arrow that goes with it.",
          hint: "Subtract 3 down the diagonal, then read the two rows as two equations in x and y. One of them pins down y immediately.",
          solution: [
            "A - 3I is [3 - 3, 1; 0, 2 - 3], which is [0 1; 0 -1].",
            "Top row: 0x + 1y = 0, so y = 0.",
            "Bottom row: 0x - 1y = 0, which says y = 0 again. Nothing new.",
            "x is never mentioned by either row, so it is free. Take x = 1 and y = 0.",
            "Check it: the first coordinate of A[1, 0] is 3 x 1 + 1 x 0 = 3 and the second is 0 x 1 + 2 x 0 = 0, so A[1, 0] is [3, 0], which is three times [1, 0].",
          ],
          answer: "v = [1, 0] — the horizontal axis",
        },
        {
          ask: "You found above that <strong>[2 2; 1 3]</strong> has eigenvalues 1 and 4. Find an eigenvector for <strong>λ = 4</strong>.",
          hint: "Subtract 4 down the diagonal. The two rows should end up saying the same thing twice — that repetition is the sign you have the right λ.",
          solution: [
            "A - 4I is [2 - 4, 2; 1, 3 - 4], which is [-2 2; 1 -1].",
            "Top row: -2x + 2y = 0, so y = x.",
            "Bottom row: 1x - 1y = 0, so y = x again. The rows agree, as they must when λ is a genuine eigenvalue.",
            "Take x = 1 and y = 1.",
            "Check it: 2 x 1 + 2 x 1 = 4 and 1 x 1 + 3 x 1 = 4, so A[1, 1] is [4, 4], which is 4 x [1, 1].",
          ],
          answer: "v = [1, 1]",
        },
        {
          ask: "Same matrix <strong>[2 2; 1 3]</strong>, now <strong>λ = 1</strong>. Find an eigenvector, and say what the pull does to it.",
          hint: "An eigenvalue of 1 is a real answer, not a failure to find one. Ask what multiplying an arrow by 1 does to it.",
          solution: [
            "A - 1I is [2 - 1, 2; 1, 3 - 1], which is [1 2; 1 2].",
            "Both rows say the same thing: x + 2y = 0, so x = -2y.",
            "Take y = -1, which gives x = 2.",
            "Check it: 2 x 2 + 2 x (-1) = 2 and 1 x 2 + 3 x (-1) = -1, so A[2, -1] is [2, -1]. Unchanged.",
            "An eigenvalue of 1 means the pull leaves that entire line exactly where it was, every arrow on it fixed in place.",
          ],
          answer: "v = [2, -1], and the pull leaves it untouched",
        },
      ],
    },
    {
      concept: "Repeating the pull",
      worked: {
        ask: "Pull the sheet five times over with <strong>A = [3 1; 0 2]</strong>. Where does the arrow <strong>[1, -1]</strong> end up?",
        solution: [
          "[1, -1] is an eigenvector with eigenvalue 2, so one pull doubles it and leaves its heading alone.",
          "The result is still on the same line, so the second pull doubles it again, and so on. Nothing ever turns, which is what makes this countable by hand.",
          "Five doublings: 2 x 2 x 2 x 2 x 2 = 32.",
          "So the arrow is 32 times its original length, still pointing along [1, -1]: 32 x 1 = 32 across and 32 x (-1) = -32 up.",
        ],
        answer: "[32, -32]",
      },
      practice: [
        {
          ask: "Four pulls with the same <strong>A = [3 1; 0 2]</strong>, starting from <strong>[1, 0]</strong>. Where does it end up?",
          hint: "You do not need to multiply any matrices together. What is this arrow's eigenvalue, and what does repeating a stretch do to it?",
          solution: [
            "[1, 0] is an eigenvector with eigenvalue 3, so each pull triples it without turning it.",
            "Four triplings: 3 x 3 x 3 x 3 = 81.",
            "The heading never changes, so the finished arrow is 81 x [1, 0]: 81 x 1 = 81 across and nothing up.",
          ],
          answer: "[81, 0]",
        },
        {
          ask: "A recurrent network applies roughly the same matrix at every timestep. Suppose it has eigenvalues <strong>2</strong> and <strong>1/2</strong>, and the starting signal has a piece of length 1 along each of the two eigen-directions. After <strong>6</strong> steps, how long is each piece, and how many times bigger is one than the other?",
          hint: "Each piece only ever gets multiplied by its own eigenvalue, so handle the two separately and apply each factor six times.",
          solution: [
            "The first piece doubles every step: 2 x 2 x 2 x 2 x 2 x 2 = 64.",
            "The second halves every step. Six halvings divide by 64, so that piece is 1 / 64.",
            "Divide one by the other: 64 / (1 / 64) = 4096.",
            "After only six steps one direction carries four thousand times what the other does. Keep going and the smaller piece is effectively gone.",
            "That is exploding and vanishing gradients in one picture: whether a signal survives is decided by whether an eigenvalue sits above or below 1.",
          ],
          answer: "64 and 1/64 — a factor of 4096 apart",
        },
        {
          ask: "Every eigenvalue of some matrix is smaller than 1 in size. You apply that matrix to an arrow again and again, a hundred times over. What happens, and does it matter which arrow you started with?",
          hint: "Split the starting arrow into its pieces along the eigen-directions first, then ask what repeated multiplication by a number below 1 does to each piece.",
          solution: [
            "Write the starting arrow as a combination of the eigen-directions. Each piece is multiplied by its own eigenvalue at every application and never mixes with the others.",
            "A number below 1 in size shrinks whatever it multiplies, and doing that a hundred times shrinks it a hundred times over. Taking 0.9 of something repeatedly drives it towards zero, and so does any factor smaller than 1.",
            "Every piece shrinks towards zero, so the whole arrow collapses towards the origin.",
            "The starting arrow only sets how big the pieces are to begin with, not whether they die. The matrix decides the fate; the input decides only the scale on the way down.",
          ],
          answer: "It collapses towards the origin, whatever you start with",
        },
      ],
    },
  ],
};

export const symmetricMatrices: Lesson = {
  id: "symmetric-matrices",
  title: "Symmetric Matrices & PCA",
  summary: "Symmetric matrices have perpendicular eigenvectors, and that is the whole of PCA.",
  steps: [
    {
      label: "Equal to its own transpose",
      kind: "Concept",
      body: [
        "A road-distance table between towns is <strong>symmetric</strong>: the entry for A to B is the entry for B to A, so flipping it across its diagonal changes nothing.",
        "A matrix can be symmetric in the same sense. [2 1; 1 2] carries a 1 in both off-diagonal slots. As a pull on the sheet, it stretches one diagonal of the grid harder than the other.",
      ],
      state: {
        matrix: [2, 1, 1, 2],
        unitSquare: true,
        vectors: [
          { v: [1, 0], label: "i -> [2, 1]", kind: "basis", role: "subject" },
          { v: [0, 1], label: "j -> [1, 2]", kind: "basis", role: "compare" },
        ],
      },
    },
    {
      label: "The eigen-directions are perpendicular",
      kind: "Result",
      body: [
        "[1, 1] lands on [3, 3]: three times as long, same heading. [1, -1] lands on [1, -1], untouched. Eigenvalues 3 and 1.",
        "The two dashed headings meet at a right angle. That is not luck. Every symmetric matrix with real entries has eigenvectors that are mutually perpendicular.",
      ],
      state: {
        matrix: [2, 1, 1, 2],
        eigenLines: [
          [1, 1],
          [1, -1],
        ],
        vectors: [
          { v: [1, 1], label: "x3", kind: "basis", role: "subject" },
          { v: [1, -1], label: "x1", kind: "basis", role: "subject" },
        ],
      },
      facts: {
        rows: [
          ["Matrix", "[2 1; 1 2]"],
          ["Eigenvalues", "3 and 1"],
          ["Angle between eigenvectors", "90 degrees"],
        ],
      },
    },
    {
      label: "Compare a lopsided one",
      kind: "Variation",
      body: [
        "[3 1; 0 2] from the last lesson is not symmetric: a 1 above the diagonal, a 0 below. Its two surviving headings are the horizontal axis and the line through [1, -1].",
        "They meet at 45 degrees, not 90. Nothing is wrong with that, it is just the ordinary case. Perpendicularity is the privilege symmetry buys.",
      ],
      state: {
        matrix: [3, 1, 0, 2],
        eigenLines: [
          [1, 0],
          [1, -1],
        ],
        vectors: [
          { v: [1, 0], label: "x3", kind: "basis", role: "subject" },
          { v: [1, -1], label: "x2", kind: "basis", role: "subject" },
        ],
      },
    },
    {
      label: "A cloud of points",
      kind: "Concept",
      body: [
        "Put the arrows away and plot four measurements instead, drawn as dots. Their average is already at the origin.",
        "Lay a ruler across them and there is one way it wants to lie: the up-right diagonal, where the dots are spread furthest. Finding that direction from the four pairs of numbers alone, with nobody looking at the picture, is what PCA does.",
      ],
      state: {
        points: [
          { at: [2, 1], label: "[2, 1]" },
          { at: [1, 2], label: "[1, 2]" },
          { at: [-2, -1], label: "[-2, -1]" },
          { at: [-1, -2], label: "[-1, -2]" },
        ],
        range: 3,
      },
    },
    {
      label: "Covariance",
      kind: "Step",
      body: [
        "Build a two by two table from the four dots, the same shape as the distance table. The diagonal slots take the average of x times x and the average of y times y; both off-diagonal slots take the average of x times y.",
        "That table is the <strong>covariance matrix</strong>, [2.5 2; 2 2.5]. It is symmetric with no proof needed: x times y and y times x are the same number.",
      ],
      state: {
        points: [
          { at: [2, 1], label: "[2, 1]" },
          { at: [1, 2], label: "[1, 2]" },
          { at: [-2, -1], label: "[-2, -1]" },
          { at: [-1, -2], label: "[-1, -2]" },
        ],
        range: 3,
      },
      facts: {
        rows: [
          ["Average of x²", "2.5"],
          ["Average of y²", "2.5"],
          ["Average of xy", "2"],
        ],
      },
    },
    {
      label: "Its eigenvectors are the axes of the cloud",
      kind: "Result",
      body: [
        "The covariance matrix is symmetric, so its eigenvectors are perpendicular. They are [1, 1] with eigenvalue 4.5, and [1, -1] with eigenvalue 0.5.",
        "The dashed lines are those two directions laid over the dots. The first is where the ruler wanted to lie; the second cuts across it. An eigenvalue here is how spread out the dots are along its own direction, a quantity called the <strong>variance</strong>.",
      ],
      state: {
        eigenLines: [
          [1, 1],
          [1, -1],
        ],
        points: [{ at: [2, 1] }, { at: [1, 2] }, { at: [-2, -1] }, { at: [-1, -2] }],
        range: 3,
      },
      note: {
        title: "Check the arithmetic",
        text: "The two eigenvalues sum to 5, and so do the diagonal entries 2.5 and 2.5. Total variance is conserved however you rotate the axes.",
      },
    },
    {
      label: "That is PCA",
      kind: "Result",
      body: [
        "Centre the data, form the covariance matrix, take its eigenvectors, sort them by eigenvalue. That list is the <strong>principal components</strong>.",
        "The first carries 4.5 of the 5 total variance, 90 per cent; the second carries 0.5. Drop each dot onto the first line and keep only how far along it sits: two numbers per dot become one, at a cost of 10 per cent of the spread.",
      ],
      state: {
        span: [[1, 1]],
        projection: { of: [1, 2], onto: [1, 1] },
        vectors: [{ v: [1, 2], label: "one point", kind: "secondary", role: "subject" }],
        points: [{ at: [2, 1] }, { at: [-2, -1] }, { at: [-1, -2] }],
        range: 3,
      },
      facts: {
        rows: [
          ["First component", "4.5 of 5 — 90%"],
          ["Second component", "0.5 of 5 — 10%"],
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Run this on 768-dimensional embeddings, the long lists of numbers a model stores for each word it knows, and the eigenvalues come out wildly uneven. A few dozen directions typically hold most of the variance; the remaining several hundred hold almost none.",
        "That is the measurement promised back in the lesson on dimension: how many directions a representation has, against how many it actually uses. Keeping the top 50 components is a compression you can justify with numbers rather than hope.",
      ],
      state: {
        eigenLines: [
          [1, 1],
          [1, -1],
        ],
        vectors: [
          { v: [2.5, 2.5], label: "the direction kept", kind: "basis", role: "subject" },
          { v: [0.6, -0.6], label: "the direction dropped", kind: "ghost", role: "muted" },
        ],
      },
    },
  ],
  practice: [
    {
      concept: "Equal to its own transpose",
      worked: {
        ask: "Is <strong>[2 1; 1 2]</strong> symmetric? Say how you can tell without doing any arithmetic.",
        solution: [
          "Symmetric means that flipping the table across its diagonal changes nothing, the way a road-distance table does not change when you swap which town you read first.",
          "The diagonal entries never move under that flip, so the two 2s are not in question. Only the two off-diagonal slots can possibly disagree.",
          "Top-right is 1. Bottom-left is 1.",
          "They match, so the flip hands back the same table.",
        ],
        answer: "Yes, symmetric",
      },
      practice: [
        {
          ask: "Is <strong>[3 1; 0 2]</strong>, the lopsided pull from the last lesson, symmetric?",
          hint: "Only two of the four entries can ever disagree in a 2 by 2. Find those two and ignore the rest.",
          solution: [
            "Ignore the diagonal: 3 and 2 stay exactly where they are under a flip.",
            "Top-right is 1, bottom-left is 0.",
            "1 and 0 are different, so the flip changes the matrix.",
          ],
          answer: "No — the off-diagonal entries 1 and 0 disagree",
        },
        {
          ask: "Fill in the missing entry so that <strong>[4 -5; ? 7]</strong> is symmetric. Is there more than one answer?",
          hint: "The flip swaps the top-right slot with the bottom-left one. Once you see that, there is nothing left to choose.",
          solution: [
            "Flipping across the diagonal sends the top-right entry into the bottom-left slot and back again.",
            "Top-right is -5, so the bottom-left has to be -5 as well for the flip to change nothing.",
            "No other value works. Any other number would move when flipped, so the answer is forced rather than chosen.",
          ],
          answer: "-5, and it is the only possibility",
        },
        {
          ask: "A 3 by 3 table of road distances is written down as <strong>[0 12 20; 12 0 9; 20 6 0]</strong>. Is it symmetric, and if not, what has gone wrong in the table?",
          hint: "Check the three mirror pairs one at a time: position (1,2) against (2,1), (1,3) against (3,1), and (2,3) against (3,2).",
          solution: [
            "Pair (1,2) and (2,1): 12 and 12 agree.",
            "Pair (1,3) and (3,1): 20 and 20 agree.",
            "Pair (2,3) and (3,2): 9 and 6 do not agree.",
            "So the table is not symmetric. As road distances it cannot be right either: the drive from the second town to the third is the same stretch of road as the drive back, so one of 9 and 6 is a typo.",
          ],
          answer: "No — the entries 9 and 6 should be equal",
        },
      ],
    },
    {
      concept: "The eigen-directions are perpendicular",
      worked: {
        ask: "Show that <strong>[1, 1]</strong> and <strong>[1, -1]</strong> are eigenvectors of <strong>A = [2 1; 1 2]</strong>, and that the two directions meet at a right angle.",
        solution: [
          "Take the first arrow. Top row [2, 1] against [1, 1]: 2 x 1 + 1 x 1 = 3. Bottom row [1, 2] against [1, 1]: 1 x 1 + 2 x 1 = 3.",
          "So A[1, 1] is [3, 3], which is 3 x [1, 1]: same heading, three times as long. Eigenvalue 3.",
          "Now the second arrow. Top row against [1, -1]: 2 x 1 + 1 x (-1) = 1. Bottom row: 1 x 1 + 2 x (-1) = -1.",
          "So A[1, -1] is [1, -1], exactly what went in. Eigenvalue 1.",
          "Two arrows are perpendicular when their dot product is zero. Here it is 1 x 1 + 1 x (-1) = 0, so they are.",
          "That right angle is not luck. Every symmetric matrix with real entries has eigenvectors that meet at right angles.",
        ],
        answer: "Eigenvalues 3 and 1, and the two directions are perpendicular",
      },
      practice: [
        {
          ask: "Find the eigenvalues and eigenvectors of <strong>[1 2; 2 4]</strong>, then check whether the two directions are perpendicular.",
          hint: "Write down det(A - λI) and multiply it out. The constant term falls away, which hands you one of the two roots for free.",
          solution: [
            "A - λI is [1 - λ, 2; 2, 4 - λ]. Its determinant is (1 - λ)(4 - λ) minus 2 x 2.",
            "Multiply the brackets out: 4 - λ - 4λ + λ². The part subtracted is 2 x 2 = 4, and 4 - 4 = 0, so the determinant is λ² - 5λ.",
            "That factors as λ(λ - 5), so λ = 0 and λ = 5.",
            "For λ = 5: A - 5I is [-4 2; 2 -1]. The top row says -4x + 2y = 0, so y = 2x. Take [1, 2].",
            "For λ = 0: the condition is just Av = 0. The top row says x + 2y = 0, so x = -2y. Take [2, -1].",
            "Dot the two directions: 1 x 2 + 2 x (-1) = 0. Perpendicular, as the matrix being symmetric promised.",
            "The eigenvalue of 0 is worth a second look: that whole direction is flattened onto the origin, which is why the determinant came out with no constant term.",
          ],
          answer: "λ = 5 with [1, 2] and λ = 0 with [2, -1]; the two are perpendicular",
        },
        {
          ask: "The lopsided pull <strong>[3 1; 0 2]</strong> has eigenvectors <strong>[1, 0]</strong> and <strong>[1, -1]</strong>. Are they perpendicular? What does your answer tell you about the matrix?",
          hint: "Dot the two together. Zero means a right angle, and anything else means there is not one.",
          solution: [
            "Dot product: 1 x 1 + 0 x (-1) = 1.",
            "It is not zero, so the two directions do not meet at a right angle. They are 45 degrees apart.",
            "That is no surprise: this matrix is not symmetric, carrying a 1 above the diagonal and a 0 below, so it buys none of symmetry's privileges.",
            "Perpendicular eigenvectors are a promise symmetry makes. Two directions at some other angle is the ordinary case.",
          ],
          answer: "No — the dot product is 1, not 0",
        },
        {
          ask: "Without computing a determinant, what can you say in advance about the eigenvectors of <strong>[7 -3; -3 7]</strong>? Then find them and their eigenvalues to check.",
          hint: "Read the matrix for symmetry first. Then try the two diagonals of the grid, [1, 1] and [1, -1], before reaching for anything harder.",
          solution: [
            "Both off-diagonal entries are -3, so the matrix is symmetric and its eigenvectors have to be perpendicular.",
            "Try [1, 1]. Top row: 7 x 1 + (-3) x 1 = 4. Bottom row: (-3) x 1 + 7 x 1 = 4. So A[1, 1] is [4, 4], which is 4 x [1, 1].",
            "Try [1, -1]. Top row: 7 x 1 + (-3) x (-1) = 10. Bottom row: (-3) x 1 + 7 x (-1) = -10. So A[1, -1] is [10, -10], which is 10 x [1, -1].",
            "Dot product: 1 x 1 + 1 x (-1) = 0, so the prediction holds.",
            "The negative off-diagonal entries flipped which diagonal stretches more: here the up-left diagonal is the one pulled hardest.",
          ],
          answer: "Perpendicular — [1, 1] with eigenvalue 4 and [1, -1] with eigenvalue 10",
        },
      ],
    },
    {
      concept: "Covariance",
      worked: {
        ask: "The four dots are <strong>[2, 1]</strong>, <strong>[1, 2]</strong>, <strong>[-2, -1]</strong> and <strong>[-1, -2]</strong>, already centred on the origin. Build their covariance matrix.",
        figure: {
          points: [
            { at: [2, 1], label: "[2, 1]" },
            { at: [1, 2], label: "[1, 2]" },
            { at: [-2, -1], label: "[-2, -1]" },
            { at: [-1, -2], label: "[-1, -2]" },
          ],
          range: 3,
        },
        solution: [
          "Three averages fill the table: x times x in the top-left slot, y times y in the bottom-right, and x times y in both off-diagonal slots.",
          "The x values are 2, 1, -2, -1. Squared they are 4, 1, 4, 1, and the average is (4 + 1 + 4 + 1) / 4 = 2.5.",
          "The y values are 1, 2, -1, -2. Squared they are 1, 4, 1, 4, and the average is (1 + 4 + 1 + 4) / 4 = 2.5.",
          "Now x times y, dot by dot: 2 x 1 = 2, then 1 x 2 = 2, then (-2) x (-1) = 2, then (-1) x (-2) = 2. The average is (2 + 2 + 2 + 2) / 4 = 2.",
          "Both off-diagonal slots take that same 2, which is why a covariance matrix comes out symmetric without anyone arranging it: x times y and y times x are the same number.",
        ],
        answer: "[2.5 2; 2 2.5]",
      },
      practice: [
        {
          ask: "Four centred readings: <strong>[2, 0]</strong>, <strong>[-2, 0]</strong>, <strong>[0, 1]</strong> and <strong>[0, -1]</strong>. Build the covariance matrix, then say what its off-diagonal entry tells you.",
          figure: {
            points: [
              { at: [2, 0], label: "[2, 0]" },
              { at: [-2, 0], label: "[-2, 0]" },
              { at: [0, 1], label: "[0, 1]" },
              { at: [0, -1], label: "[0, -1]" },
            ],
            range: 3,
          },
          hint: "The same three averages as the worked example. Watch what happens to each x times y when one of the two numbers is zero.",
          solution: [
            "Squares of x: 4, 4, 0, 0. Average: (4 + 4 + 0 + 0) / 4 = 2.",
            "Squares of y: 0, 0, 1, 1. Average: (0 + 0 + 1 + 1) / 4 = 0.5.",
            "Products x times y: every dot has a zero in it, so all four products are 0 and their average is 0.",
            "So the covariance matrix is [2 0; 0 0.5].",
            "A zero off the diagonal says knowing x tells you nothing about y. The spread already lies along the axes, so the axes are the principal directions and the eigenvalues are simply the diagonal entries, 2 and 0.5.",
          ],
          answer: "[2 0; 0 0.5] — uncorrelated, so the axes are already the principal directions",
        },
        {
          ask: "Four centred readings that all sit on one line: <strong>[1, 1]</strong>, <strong>[-1, -1]</strong>, <strong>[2, 2]</strong> and <strong>[-2, -2]</strong>. Build the covariance matrix and find its two eigenvalues. What does the smaller one say about the cloud?",
          figure: {
            points: [
              { at: [1, 1], label: "[1, 1]" },
              { at: [-1, -1], label: "[-1, -1]" },
              { at: [2, 2], label: "[2, 2]" },
              { at: [-2, -2], label: "[-2, -2]" },
            ],
            range: 3,
          },
          hint: "Build the table first, exactly as in the worked example. Then notice that all three of its averages come out the same, which makes the quadratic unusually kind.",
          solution: [
            "Squares of x: 1, 1, 4, 4. Average: (1 + 1 + 4 + 4) / 4 = 2.5.",
            "Squares of y: every y equals its own x here, so the numbers are the same and the average is 2.5 again.",
            "Products x times y: 1 x 1 = 1, then (-1) x (-1) = 1, then 2 x 2 = 4, then (-2) x (-2) = 4. Average: (1 + 1 + 4 + 4) / 4 = 2.5.",
            "So the covariance matrix is [2.5 2.5; 2.5 2.5].",
            "Its determinant with λ subtracted down the diagonal is (2.5 - λ)(2.5 - λ) minus 2.5 x 2.5. Multiplying out gives 6.25 - 5λ + λ², and 2.5 x 2.5 = 6.25, so the whole thing is λ² - 5λ.",
            "That factors as λ(λ - 5), so the eigenvalues are 5 and 0.",
            "The zero says there is no spread at all across the line. Every dot sits exactly on the up-right diagonal, so one number per dot describes the cloud with nothing lost.",
          ],
          answer: "[2.5 2.5; 2.5 2.5], with eigenvalues 5 and 0",
        },
        {
          ask: "Four readings that are <em>not</em> centred: <strong>[2, 1]</strong>, <strong>[4, 3]</strong>, <strong>[6, 1]</strong> and <strong>[0, 3]</strong>. Centre them, then build the covariance matrix. Its off-diagonal entry comes out negative — what does that say about these readings?",
          hint: "Averages first: one for all the x values, one for all the y values. Subtract them before anything else, or every number after that is wrong.",
          solution: [
            "Average x: (2 + 4 + 6 + 0) / 4 = 3. Average y: (1 + 3 + 1 + 3) / 4 = 2.",
            "Subtract those from every reading. The centred dots are [-1, -1], [1, 1], [3, -1] and [-3, 1].",
            "Squares of x: 1, 1, 9, 9. Average: (1 + 1 + 9 + 9) / 4 = 5.",
            "Squares of y: 1, 1, 1, 1. Average: (1 + 1 + 1 + 1) / 4 = 1.",
            "Products x times y: (-1) x (-1) = 1, then 1 x 1 = 1, then 3 x (-1) = -3, then (-3) x 1 = -3. Average: (1 + 1 - 3 - 3) / 4 = -1.",
            "So the covariance matrix is [5 -1; -1 1]. A negative off-diagonal entry says the two measurements lean opposite ways: readings above average in x tend to sit below average in y.",
          ],
          answer: "[5 -1; -1 1]",
        },
      ],
    },
    {
      concept: "That is PCA",
      worked: {
        ask: "The four-dot cloud has principal components with eigenvalues <strong>4.5</strong> and <strong>0.5</strong>. Which direction carries more of the spread, and what fraction of the total does it carry?",
        solution: [
          "An eigenvalue of the covariance matrix is the variance along its own direction, so the larger eigenvalue marks the more spread-out direction. That is the one with 4.5.",
          "The total variance is the two added together: 4.5 + 0.5 = 5.",
          "The first component's share is 4.5 / 5 = 0.9.",
          "So the first direction carries 0.9 of the spread, which is 90 per cent, and the second carries the rest: 0.5 / 5 = 0.1.",
          "Keep only the first and every dot becomes a single number instead of two, at a cost of a tenth of the spread.",
        ],
        answer: "The eigenvalue-4.5 direction, carrying 90 per cent",
      },
      practice: [
        {
          ask: "A covariance matrix has eigenvalues <strong>6</strong> and <strong>2</strong>. What fraction of the variation does the first principal component carry?",
          hint: "Add them to get the whole, then divide. The eigenvalues are already the variances.",
          solution: [
            "Total variance: 6 + 2 = 8.",
            "The first component's share: 6 / 8 = 0.75.",
            "Three quarters of the spread lies along one direction and a quarter across it.",
          ],
          answer: "0.75, or 75 per cent",
        },
        {
          ask: "Three-dimensional data gives eigenvalues <strong>10</strong>, <strong>5</strong> and <strong>5</strong>. How much do you keep if you keep the top two components, and how much do you throw away?",
          hint: "The denominator is all three added together, however many of them you decide to keep.",
          solution: [
            "Total variance: 10 + 5 + 5 = 20.",
            "The top two together: 10 + 5 = 15, so the share kept is 15 / 20 = 0.75.",
            "What is dropped is the last one: 5 / 20 = 0.25.",
            "Three numbers per point become two at a cost of a quarter of the variation. Whether that is a good trade is a judgement, but it is a judgement made on a number rather than on hope.",
          ],
          answer: "Keep 0.75, lose 0.25",
        },
        {
          ask: "A 2 by 2 covariance matrix has <strong>3</strong> and <strong>7</strong> down its diagonal, and you are told its larger eigenvalue is <strong>8</strong>. Find the other eigenvalue without touching the matrix, then give the first component's share.",
          hint: "The two eigenvalues always add to the same thing as the two diagonal entries. Total spread does not care which axes you measure it along.",
          solution: [
            "The diagonal entries add to 3 + 7 = 10, and the eigenvalues add to that same total: rotating the axes cannot create or destroy spread.",
            "So the second eigenvalue is 10 - 8 = 2.",
            "The first component's share: 8 / 10 = 0.8.",
          ],
          answer: "2, and the first component carries 80 per cent",
        },
        {
          ask: "A covariance matrix comes out as <strong>[4 0; 0 4]</strong>. What are its eigenvalues, and which direction should PCA keep?",
          hint: "Multiply this matrix by any arrow you like and look at what comes back.",
          solution: [
            "Multiply [4 0; 0 4] by any arrow [x, y]. The first coordinate is 4 times x plus 0 times y, and the second is 0 times x plus 4 times y, so the result is 4 times the arrow you started with.",
            "Every direction is therefore an eigenvector, and the only eigenvalue is 4.",
            "Whichever perpendicular pair you choose, each carries 4 / 8 = 0.5 of the total: exactly half each.",
            "The cloud is a round blob with no preferred direction, so PCA has nothing to recommend. Dropping a component here costs half the spread rather than a tenth of it.",
          ],
          answer:
            "Eigenvalue 4 in every direction — no direction is preferred, and dropping one costs 50 per cent",
        },
      ],
    },
  ],
};

export const networksAsMatrices: Lesson = {
  id: "networks-as-matrices",
  title: "A Layer Is a Matrix",
  summary:
    "One neuron is a row, a layer is the whole matrix, and the stack would collapse without a kink.",
  steps: [
    {
      label: "Three numbers in",
      kind: "Concept",
      body: [
        "A network starts with an input: a fixed-length list of numbers. Three of them here, so the input is a vector in three dimensions. Call it [2, 3, 1].",
        "Read it as a basket: 2 of the first item, 3 of the second, 1 of the third. Everything the earlier lessons said about vectors applies to it unchanged.",
      ],
      state: {
        kind: "network",
        layers: [3, 4],
        layerLabels: ["input", "layer"],
        active: [
          [0, 0],
          [0, 1],
          [0, 2],
        ],
        dimEdges: true,
      },
    },
    {
      label: "One neuron is a row",
      kind: "Step",
      body: [
        "The three edges arriving at the top neuron are lit. Each carries one number, a <strong>weight</strong>: how much that neuron counts that input. Here they are 1.5, 0.4 and 0.9.",
        "Price the basket up and total it: 2(1.5) + 3(0.4) + 1(0.9) = 5.1, plus the neuron's own fixed <strong>bias</strong> of 0.5, giving 5.6. Numbers times numbers, summed into one, is a <strong>dot product</strong>, and that is the entire computation of a neuron.",
      ],
      state: {
        kind: "network",
        layers: [3, 4],
        layerLabels: ["input", "layer"],
        focus: [1, 0],
        active: [[1, 0]],
        weights: [
          [
            [1.5, 0.4, 0.9],
            [0.2, 1.1, 0.6],
            [-1, 0.3, 0.7],
            [0.8, 0.8, -0.2],
          ],
        ],
      },
      facts: {
        rows: [
          ["Input", "[2, 3, 1]"],
          ["Weights on this neuron", "[1.5, 0.4, 0.9]"],
          ["Dot product, then bias", "5.1 + 0.5 = 5.6"],
        ],
      },
    },
    {
      label: "A layer is four rows",
      kind: "Step",
      body: [
        "The other three neurons do the same arithmetic on the same basket with their own weights. Four neurons, four rows of three numbers, four totals out.",
        "Stack the rows and you have a 4 by 3 matrix: twelve weights and four biases, and nothing else. Two of those weights are negative, which is where the basket stops being a fair picture: a negative weight counts its input against the total.",
      ],
      state: {
        kind: "network",
        layers: [3, 4],
        layerLabels: ["input", "layer"],
        active: [
          [1, 0],
          [1, 1],
          [1, 2],
          [1, 3],
        ],
        weights: [
          [
            [1.5, 0.4, 0.9],
            [0.2, 1.1, 0.6],
            [-1, 0.3, 0.7],
            [0.8, 0.8, -0.2],
          ],
        ],
      },
      facts: {
        rows: [
          ["Weight matrix", "4 x 3"],
          ["Weights", "12"],
          ["Biases", "4"],
        ],
      },
    },
    {
      label: "The layer in one line",
      kind: "Result",
      body: [
        "The whole layer is h = Wx + b. W is the table of weights, x the basket, b the four biases, h the four totals.",
        "A 4 by 3 matrix times a 3-vector gives a 4-vector. Rows of W are neurons, columns are inputs. The picture of wires and circles and the matrix are one object drawn two ways.",
      ],
      state: {
        kind: "network",
        layers: [3, 4],
        layerLabels: ["x (3)", "h = Wx + b (4)"],
        weights: [
          [
            [1.5, 0.4, 0.9],
            [0.2, 1.1, 0.6],
            [-1, 0.3, 0.7],
            [0.8, 0.8, -0.2],
          ],
        ],
      },
    },
    {
      label: "A network is a chain of them",
      kind: "Step",
      body: [
        "Add more layers and nothing new appears. Each is a table of weights, sized by the widths either side of it: 4 by 3, then 4 by 4, then 2 by 4.",
        "The width of a layer is how many numbers it hands on, the dimension of the space it outputs into. A network is a path through spaces of different sizes.",
      ],
      state: {
        kind: "network",
        layers: [3, 4, 4, 2],
        layerLabels: ["x", "h1", "h2", "y"],
      },
    },
    {
      label: "Stacked, they collapse",
      kind: "Limit",
      body: [
        "Two layers with no bias and nothing between them: W2(W1x). Totals from the first table, priced up again by the second.",
        "Matrix multiplication is associative, so that equals (W2W1)x. With W1 = [2 1; 0 1] and W2 = [1 0; 1 1], W2W1 is [2 1; 2 2]. The two layers were one layer wearing a disguise, and this single pull is everything they can do.",
      ],
      state: {
        matrix: [2, 1, 2, 2],
        unitSquare: true,
        range: 4,
        vectors: [
          { v: [1, 0], label: "i -> [2, 2]", kind: "basis", role: "subject" },
          { v: [0, 1], label: "j -> [1, 2]", kind: "basis", role: "compare" },
        ],
      },
      facts: {
        rows: [
          ["W1", "[2 1; 0 1]"],
          ["W2", "[1 0; 1 1]"],
          ["W2 x W1", "[2 1; 2 2]"],
        ],
      },
    },
    {
      label: "So a kink goes between",
      kind: "Result",
      body: [
        "A hundred stacked linear layers have exactly the expressive power of one. That is the result from the matrix multiplication lesson, arriving where it was always headed.",
        "Putting a non-linearity between them breaks the chain. ReLU sets every negative total to zero, which no table of weights can do, so W2·ReLU(W1x) cannot be rewritten as a single matrix. The matrices do the work; the kink between them is what makes depth worth having.",
      ],
      state: {
        kind: "network",
        layers: [3, 4, 4, 2],
        layerLabels: ["x", "ReLU", "ReLU", "y"],
        active: [
          [1, 1],
          [1, 3],
          [2, 0],
          [2, 2],
        ],
      },
      note: {
        title: "Why the filled circles",
        text: "ReLU zeroes roughly half the entries of a typical hidden layer. The filled neurons passed signal on; the empty ones output zero for this input.",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "The feed-forward block of a transformer takes a 768-number vector up to 3072 and back down. That first matrix is 3072 by 768: 2,359,296 weights, one matrix multiply.",
        "A forward pass is a few hundred of these. Training is the same multiplies plus their transposes. GPUs are built almost entirely around this one operation, which is why the picture of wires and circles is never what actually runs.",
      ],
      state: {
        kind: "network",
        layers: [4, 8, 4],
        layerLabels: ["768", "3072", "768"],
        dimEdges: true,
      },
      facts: {
        rows: [
          ["Up-projection", "3072 x 768"],
          ["Weights in it", "2,359,296"],
          ["Matrix multiplies in the block", "2"],
        ],
      },
    },
  ],
  practice: [
    {
      concept: "One neuron is a row",
      worked: {
        ask: "The input is <strong>[2, 3, 1]</strong>. The top neuron's weights are <strong>[1.5, 0.4, 0.9]</strong> and its bias is <strong>0.5</strong>. What does it put out?",
        figure: {
          kind: "network",
          layers: [3, 4],
          layerLabels: ["input", "layer"],
          focus: [1, 0],
          active: [[1, 0]],
          weights: [
            [
              [1.5, 0.4, 0.9],
              [0.2, 1.1, 0.6],
              [-1, 0.3, 0.7],
              [0.8, 0.8, -0.2],
            ],
          ],
        },
        solution: [
          "Price the basket up: each input multiplied by the weight on its own wire, in order.",
          "First wire: 2 x 1.5 = 3.",
          "Second wire: 3 x 0.4 = 1.2.",
          "Third wire: 1 x 0.9 = 0.9.",
          "Total them: 3 + 1.2 + 0.9 = 5.1. That total is the dot product of the weight row with the input.",
          "Add the neuron's own bias, which does not depend on the input at all: 5.1 + 0.5 = 5.6.",
        ],
        answer: "5.6",
      },
      practice: [
        {
          ask: "Same input <strong>[2, 3, 1]</strong>. The second neuron's weights are <strong>[0.2, 1.1, 0.6]</strong>. What is its total before any bias is added?",
          hint: "The same three multiplications as the worked example, with this row's numbers. Line the weights up with the inputs in order and nothing can go astray.",
          solution: [
            "2 x 0.2 = 0.4.",
            "3 x 1.1 = 3.3.",
            "1 x 0.6 = 0.6.",
            "Total: 0.4 + 3.3 + 0.6 = 4.3.",
          ],
          answer: "4.3",
        },
        {
          ask: "Same input <strong>[2, 3, 1]</strong>. The third neuron's weights are <strong>[-1, 0.3, 0.7]</strong>. Find its total, and say which weight is responsible for the sign.",
          hint: "The minus sign is not a mistake. Work the three products out and watch what the first one does to the running sum.",
          solution: [
            "2 x (-1) = -2.",
            "3 x 0.3 = 0.9.",
            "1 x 0.7 = 0.7.",
            "Total: -2 + 0.9 + 0.7 = -0.4.",
            "The first weight is negative, so the largest input counts against this neuron rather than for it. The other two wires together only reach 0.9 + 0.7 = 1.6, which is not enough to climb back above zero.",
          ],
          answer: "-0.4, pulled negative by the weight of -1 on the first input",
        },
        {
          ask: "The fourth neuron has weights <strong>[0.8, 0.8, -0.2]</strong> and no bias. For the input <strong>[1, 1, k]</strong> its total comes out as exactly <strong>0</strong>. Find <strong>k</strong>.",
          hint: "Write the total down with k still in it, then solve the single equation you are left with. Only the third term carries k at all.",
          solution: [
            "The total is 1 x 0.8 plus 1 x 0.8 plus k times -0.2.",
            "The first two parts are fixed: 0.8 + 0.8 = 1.6.",
            "So the condition is 1.6 - 0.2k = 0, that is 0.2k = 1.6.",
            "Divide through: k = 1.6 / 0.2, and 1.6 / 0.2 = 8.",
            "A third input of 8 is just large enough for the negative wire to cancel the other two exactly.",
          ],
          answer: "k = 8",
        },
      ],
    },
    {
      concept: "A layer is a matrix: shapes and counts",
      worked: {
        ask: "A layer takes <strong>3</strong> inputs to <strong>4</strong> neurons. What shape is its weight matrix, how many weights does it hold, how many biases, and how long is the vector that comes out?",
        solution: [
          "Each neuron is one row, and that row needs one weight per input. So the matrix has one row per neuron and one column per input.",
          "4 neurons and 3 inputs gives a 4 by 3 matrix.",
          "Weights: 4 x 3 = 12.",
          "Biases: one per neuron, so 4.",
          "One number comes out of each neuron, so h is a 4-vector. A 4 by 3 matrix times a 3-vector gives a 4-vector, which is the same sentence written in shapes.",
        ],
        answer: "4 by 3; 12 weights, 4 biases; a 4-vector out",
      },
      practice: [
        {
          ask: "A layer takes <strong>5</strong> inputs to <strong>3</strong> neurons. Give the shape of W, the number of weights, the number of biases, and the total count of numbers the layer has to learn.",
          hint: "Rows are neurons and columns are inputs, not the other way round. Write the shape down before you count anything.",
          solution: [
            "One row per neuron and one column per input, so W is 3 by 5.",
            "Weights: 3 x 5 = 15.",
            "Biases: one per neuron, so 3.",
            "Total: 15 + 3 = 18.",
          ],
          answer: "3 by 5; 15 weights, 3 biases, 18 numbers in all",
        },
        {
          ask: "A network runs <strong>3 to 4 to 4 to 2</strong>. Count every weight and every bias in the whole thing.",
          hint: "One matrix sits between each neighbouring pair of layers, so there are three of them. Size each one from the widths on either side of it.",
          solution: [
            "First matrix, 3 in and 4 out, is 4 by 3: 4 x 3 = 12 weights.",
            "Second, 4 in and 4 out, is 4 by 4: 4 x 4 = 16 weights.",
            "Third, 4 in and 2 out, is 2 by 4: 2 x 4 = 8 weights.",
            "Weights altogether: 12 + 16 + 8 = 36.",
            "Biases: one for every neuron that has weights arriving at it, so 4 + 4 + 2 = 10.",
            "Total: 36 + 10 = 46.",
          ],
          answer: "36 weights and 10 biases, 46 numbers in all",
        },
        {
          ask: "Can a <strong>2 by 4</strong> weight matrix be applied to the 3-vector <strong>[2, 3, 1]</strong>? If not, what would have to change?",
          hint: "Each row of W has to be priced against the input one entry at a time. Count how many entries each of them has.",
          solution: [
            "A row of a 2 by 4 matrix holds 4 weights, one for each input the layer expects.",
            "The vector offers only 3 numbers, so one weight in every row would have nothing to multiply.",
            "The multiplication is not defined. A matrix needs exactly as many columns as the input has entries.",
            "Either the input needs a fourth number, or the matrix has to be 2 by 3 — and then the output would still be a 2-vector, because that is set by the rows and the rows have not changed.",
          ],
          answer: "No — a 2 by 4 matrix needs a 4-vector; the columns must match the input length",
        },
      ],
    },
    {
      concept: "Stacked, they collapse",
      worked: {
        ask: "Two layers with no bias and nothing between them: <strong>W1 = [2 1; 0 1]</strong> first, then <strong>W2 = [1 0; 1 1]</strong>. Find the single matrix that does the same job.",
        solution: [
          "Applying W1 then W2 means W2(W1x). Matrix multiplication is associative, so that is the same as (W2W1)x, and W2W1 is one matrix.",
          "Multiply in that order, W2 on the left and W1 on the right, because W2 acts second. Each entry is a row of W2 priced against a column of W1.",
          "Top-left: row [1, 0] of W2 against the first column [2, 0] of W1: 1 x 2 + 0 x 0 = 2.",
          "Top-right: row [1, 0] against the second column [1, 1]: 1 x 1 + 0 x 1 = 1.",
          "Bottom-left: row [1, 1] against column [2, 0]: 1 x 2 + 1 x 0 = 2.",
          "Bottom-right: row [1, 1] against column [1, 1]: 1 x 1 + 1 x 1 = 2.",
          "So W2W1 is [2 1; 2 2]. The two layers were one layer wearing a disguise.",
        ],
        answer: "[2 1; 2 2]",
      },
      practice: [
        {
          ask: "Check the worked example a second way. Take <strong>x = [1, 1]</strong>. Push it through <strong>W1 = [2 1; 0 1]</strong> and then <strong>W2 = [1 0; 1 1]</strong>, and separately through the single matrix <strong>[2 1; 2 2]</strong>. Do you get the same vector?",
          hint: "Two short matrix-vector products on the first route and one on the second. Write the intermediate vector down rather than keeping it in your head.",
          solution: [
            "W1 on [1, 1]: first coordinate 2 x 1 + 1 x 1 = 3, second coordinate 0 x 1 + 1 x 1 = 1. The intermediate is [3, 1].",
            "W2 on [3, 1]: first coordinate 1 x 3 + 0 x 1 = 3, second coordinate 1 x 3 + 1 x 1 = 4. The result is [3, 4].",
            "Now the single matrix on [1, 1]: first coordinate 2 x 1 + 1 x 1 = 3, second coordinate 2 x 1 + 2 x 1 = 4. The result is [3, 4].",
            "The same vector both ways, and not by luck for this input: one matrix reproduces the pair for every input there is.",
          ],
          answer: "[3, 4] by either route",
        },
        {
          ask: "Collapse a different pair: <strong>W1 = [1 2; 0 1]</strong> first, then <strong>W2 = [3 0; 0 1]</strong>.",
          hint: "W2 goes on the left, because it acts second. Four entries to find, each one a row against a column.",
          solution: [
            "Top-left: row [3, 0] of W2 against the first column [1, 0] of W1: 3 x 1 + 0 x 0 = 3.",
            "Top-right: row [3, 0] against the second column [2, 1]: 3 x 2 + 0 x 1 = 6.",
            "Bottom-left: row [0, 1] against column [1, 0]: 0 x 1 + 1 x 0 = 0.",
            "Bottom-right: row [0, 1] against column [2, 1]: 0 x 2 + 1 x 1 = 1.",
            "The second layer only triples the first coordinate, and the collapsed matrix shows exactly that: the whole top row of W1 has been multiplied by 3.",
          ],
          answer: "[3 6; 0 1]",
        },
        {
          ask: "A hundred layers are stacked with no bias and nothing between them, each one a matrix. How much more can that stack do than a single layer, and what does it buy you?",
          hint: "Collapse two of them, then collapse the result with the third. Ask yourself when that process has to stop.",
          solution: [
            "Collapsing the first two layers leaves a matrix. Collapsing that matrix with the third leaves a matrix again, and the process never produces anything but a matrix.",
            "After ninety-nine collapses the whole stack is one matrix. So it can do exactly what one layer can do and nothing more.",
            "Nothing at all is gained in what the stack can express. What it buys is cost: a hundred matrix multiplies for every input where one would have done.",
            "That is why a non-linearity goes between them. ReLU sets negative totals to zero, which no table of weights can imitate, so the collapse cannot be carried out.",
          ],
          answer:
            "Nothing — it collapses to a single matrix, and only costs you a hundred multiplies",
        },
      ],
    },
    {
      concept: "So a kink goes between",
      worked: {
        ask: "The layer's four totals are <strong>[5.1, 4.3, -0.4, 3.8]</strong>. Apply <strong>ReLU</strong>, which sends every negative number to zero and leaves everything else alone. What comes out, and how does the picture of circles change?",
        solution: [
          "Take the entries one at a time. ReLU looks at each number on its own and never mixes them, which is what makes it so cheap.",
          "5.1 is positive, so it passes through untouched.",
          "4.3 is positive, so it passes through.",
          "-0.4 is negative, so it becomes 0. That neuron is silenced for this input.",
          "3.8 is positive, so it passes.",
          "Out comes [5.1, 4.3, 0, 3.8]. Three of the four circles stay filled and the third empties.",
        ],
        answer: "[5.1, 4.3, 0, 3.8]",
      },
      practice: [
        {
          ask: "Apply ReLU to <strong>[3, -2, 0, -0.5]</strong>. How many of the four neurons pass anything on?",
          hint: "Decide what to do with the 0 before you start. Is zero negative?",
          solution: [
            "3 is positive, so it stays 3.",
            "-2 is negative, so it becomes 0.",
            "0 is not negative, so ReLU leaves it alone — though a zero passes nothing on either way.",
            "-0.5 is negative, so it becomes 0.",
            "Out comes [3, 0, 0, 0]. Only the first neuron carries anything forward.",
          ],
          answer: "[3, 0, 0, 0] — one neuron",
        },
        {
          ask: "Show that ReLU is not something a matrix could do. Compare <strong>ReLU(-2) added to ReLU(2)</strong> with <strong>ReLU(-2 + 2)</strong>.",
          hint: "Every matrix obeys W(u + v) = Wu + Wv: splitting the input and adding afterwards gives the same answer as adding first. Test ReLU against that rule with these two numbers.",
          solution: [
            "Taking them separately: ReLU(-2) is 0 and ReLU(2) is 2. Adding the two results gives 0 + 2 = 2.",
            "Adding first instead: -2 + 2 = 0, and ReLU(0) is 0.",
            "One route gives 2 and the other gives 0, and 2 is not 0.",
            "A matrix can never tell those two routes apart, because W(u + v) is always Wu + Wv. So no table of weights reproduces ReLU, and a stack with a ReLU in it cannot be collapsed into one matrix.",
          ],
          answer: "2 one way and 0 the other — ReLU breaks the rule every matrix obeys",
        },
        {
          ask: "Take <strong>x = [1, -3]</strong>, <strong>W1 = [1 1; 1 -1]</strong> and <strong>W2 = [1 0; 1 1]</strong>. Work out <strong>W2(ReLU(W1x))</strong>, then work out <strong>W2(W1x)</strong> with no ReLU in between. Do they agree?",
          hint: "Three short steps on the first route: W1 on x, then ReLU on the result, then W2 on that. Write each intermediate vector down.",
          solution: [
            "W1 on x: first coordinate 1 x 1 + 1 x (-3) = -2, second coordinate 1 x 1 + (-1) x (-3) = 4. The totals are [-2, 4].",
            "ReLU on those: -2 becomes 0 and 4 stays as it is, giving [0, 4]. One neuron has been silenced.",
            "W2 on [0, 4]: first coordinate 1 x 0 + 0 x 4 = 0, second coordinate 1 x 0 + 1 x 4 = 4. The answer is [0, 4].",
            "Now without the ReLU, W2 acts on [-2, 4] instead: first coordinate 1 x (-2) + 0 x 4 = -2, second coordinate 1 x (-2) + 1 x 4 = 2. The answer is [-2, 2].",
            "[0, 4] and [-2, 2] are different vectors, so the kink genuinely changed what the pair of layers computes. Without it the two layers would have been one.",
          ],
          answer: "[0, 4] with the ReLU and [-2, 2] without — they disagree",
        },
      ],
    },
  ],
};
