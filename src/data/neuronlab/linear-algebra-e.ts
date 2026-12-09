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
};
