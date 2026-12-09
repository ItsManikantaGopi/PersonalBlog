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
      label: "Most arrows get knocked off",
      kind: "Concept",
      body: [
        "Apply the matrix [3 1; 0 2] to the plane. Take the arrow [1, 1], pointing at 45 degrees. It lands on [4, 2].",
        "That is not a longer version of the original. It points somewhere else — about 27 degrees instead of 45. The transformation knocked it off its line.",
      ],
      state: {
        matrix: [3, 1, 0, 2],
        vectors: [
          { v: [1, 1], label: "before", kind: "ghost", transform: false },
          { v: [1, 1], label: "[1, 1] -> [4, 2]", kind: "result" },
        ],
      },
    },
    {
      label: "Two that stay put",
      kind: "Concept",
      body: [
        "Two directions survive this transformation. The dashed lines mark them: the horizontal axis, and the line through [1, -1].",
        "An arrow on one of those lines lands back on the same line. It may get longer or shorter, but it does not turn. A vector like that is an <strong>eigenvector</strong> of the matrix.",
      ],
      state: {
        matrix: [3, 1, 0, 2],
        eigenLines: [
          [1, 0],
          [1, -1],
        ],
        vectors: [
          { v: [1.5, 0], label: "[1.5, 0] -> [4.5, 0]", kind: "result" },
          { v: [1, -1], label: "[1, -1] -> [2, -2]", kind: "result" },
        ],
      },
    },
    {
      label: "How much each one stretches",
      kind: "Step",
      body: [
        "On the horizontal line, [1, 0] lands on [3, 0]. Three times as long, same direction. On the other line, [1, -1] lands on [2, -2]. Twice as long.",
        "Each eigenvector comes with one number: the factor it is stretched by. That number is its <strong>eigenvalue</strong>. This matrix has eigenvalues 3 and 2.",
      ],
      state: {
        matrix: [3, 1, 0, 2],
        eigenLines: [
          [1, 0],
          [1, -1],
        ],
        vectors: [
          { v: [1, 0], label: "x3", kind: "basis" },
          { v: [1, -1], label: "x2", kind: "basis" },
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
        "The whole idea fits in four symbols: Av = λv. Applying the matrix to v does the same thing as multiplying v by a single number.",
        "A matrix is normally a complicated verb. Along an eigenvector it degenerates into ordinary scalar multiplication.",
      ],
      state: {
        matrix: [3, 1, 0, 2],
        eigenLines: [
          [1, 0],
          [1, -1],
        ],
        vectors: [
          { v: [1, -1], label: "v", kind: "ghost", transform: false },
          { v: [1, -1], label: "Av = 2v", kind: "result" },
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
        "Av = λv rearranges to (A - λI)v = 0. A non-zero v gets sent to zero only if the matrix A - λI collapses the plane, and that means its determinant is 0.",
        "For [3 1; 0 2] the determinant of A - λI is (3 - λ)(2 - λ), which is zero at λ = 3 and λ = 2. The eigenvalues come first; the directions follow.",
      ],
      state: {
        matrix: [0, 1, 0, -1],
        unitSquare: true,
        span: [[1, -1]],
        vectors: [
          { v: [1, 0], label: "i -> [0, 0]", kind: "basis" },
          { v: [0, 1], label: "j -> [1, -1]", kind: "basis" },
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
        "Rotate the plane a quarter turn. Every arrow moves to a new line — there is no direction a rotation leaves alone.",
        "The determinant of A - λI here is λ² + 1, which no real number makes zero. A real matrix can have no real eigenvectors at all.",
      ],
      state: {
        matrix: [0, -1, 1, 0],
        vectors: [
          { v: [1, 0], label: "i -> [0, 1]", kind: "basis" },
          { v: [0, 1], label: "j -> [-1, 0]", kind: "basis" },
          { v: [2, 1], label: "turned too", kind: "result" },
        ],
      },
    },
    {
      label: "Sometimes every direction is one",
      kind: "Variation",
      body: [
        "The matrix [2 0; 0 2] doubles everything. Pick any arrow at all and it lands twice as far out along its own line.",
        "Every non-zero vector is an eigenvector, and the only eigenvalue is 2. The count of eigen-directions is not fixed: it can be none, two, or all of them.",
      ],
      state: {
        matrix: [2, 0, 0, 2],
        vectors: [
          { v: [2, 1], label: "x2", kind: "secondary" },
          { v: [-1, 1.5], label: "x2", kind: "secondary" },
          { v: [0.5, -2], label: "x2", kind: "secondary" },
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Apply [3 1; 0 2] ten times. Along the first eigenvector the stretch is 3 to the tenth, which is 59049. Along the second it is 2 to the tenth, 1024.",
        "After ten rounds the first direction is roughly 58 times larger than the second, and after thirty it swamps it entirely. Repeat any linear map and the largest eigenvalue takes over.",
        "That is exploding and vanishing gradients in one sentence. A recurrent network applies roughly the same matrix at every timestep, and whether signal survives 100 steps is decided by whether the largest eigenvalue sits above or below 1.",
      ],
      state: {
        matrix: [3, 1, 0, 2],
        eigenLines: [
          [1, 0],
          [1, -1],
        ],
        vectors: [
          { v: [1, 0], label: "survives", kind: "basis" },
          { v: [1, -1], label: "fades beside it", kind: "ghost" },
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
        "A matrix is <strong>symmetric</strong> when the entry in row 1, column 2 equals the entry in row 2, column 1. Flip it across the diagonal and nothing moves.",
        "Here is [2 1; 1 2]. It stretches the plane, more along one diagonal than the other.",
      ],
      state: {
        matrix: [2, 1, 1, 2],
        unitSquare: true,
        vectors: [
          { v: [1, 0], label: "i -> [2, 1]", kind: "basis" },
          { v: [0, 1], label: "j -> [1, 2]", kind: "basis" },
        ],
      },
    },
    {
      label: "The eigen-directions are perpendicular",
      kind: "Result",
      body: [
        "[1, 1] lands on [3, 3] — three times as long, same direction. [1, -1] lands on [1, -1], untouched. Eigenvalues 3 and 1.",
        "Those two directions meet at a right angle. That is not luck. Every symmetric matrix with real entries has eigenvectors that are mutually perpendicular.",
      ],
      state: {
        matrix: [2, 1, 1, 2],
        eigenLines: [
          [1, 1],
          [1, -1],
        ],
        vectors: [
          { v: [1, 1], label: "x3", kind: "basis" },
          { v: [1, -1], label: "x1", kind: "basis" },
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
        "The matrix from the last lesson, [3 1; 0 2], is not symmetric. Its eigen-directions are the horizontal axis and the line through [1, -1].",
        "They meet at 45 degrees, not 90. Nothing is wrong with that — it is just the ordinary case. Perpendicularity is the privilege symmetry buys.",
      ],
      state: {
        matrix: [3, 1, 0, 2],
        eigenLines: [
          [1, 0],
          [1, -1],
        ],
        vectors: [
          { v: [1, 0], label: "x3", kind: "basis" },
          { v: [1, -1], label: "x2", kind: "basis" },
        ],
      },
    },
    {
      label: "A cloud of points",
      kind: "Concept",
      body: [
        "Switch to data. Four points, drawn from the origin: [2, 1], [1, 2], [-2, -1] and [-1, -2]. Their mean is already at the origin.",
        "The cloud is clearly longer along the up-right diagonal than across it. The question PCA answers is how to find that direction from the numbers alone.",
      ],
      state: {
        vectors: [
          { v: [2, 1], kind: "ghost" },
          { v: [1, 2], kind: "ghost" },
          { v: [-2, -1], kind: "ghost" },
          { v: [-1, -2], kind: "ghost" },
        ],
      },
    },
    {
      label: "Covariance",
      kind: "Step",
      body: [
        "Build a 2 by 2 table from the four points. Top left: the average of x squared, which is 2.5. Bottom right: the average of y squared, also 2.5. Off-diagonal: the average of x times y, which is 2.",
        "That table is the <strong>covariance matrix</strong>, [2.5 2; 2 2.5]. It is symmetric for a reason that needs no proof: the average of x times y and the average of y times x are the same sum.",
      ],
      state: {
        vectors: [
          { v: [2, 1], kind: "ghost" },
          { v: [1, 2], kind: "ghost" },
          { v: [-2, -1], kind: "ghost" },
          { v: [-1, -2], kind: "ghost" },
        ],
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
        "Look at the dashed lines against the points. The first runs down the long axis of the cloud; the second cuts across it. The eigenvalue is the variance of the data measured along that direction.",
      ],
      state: {
        eigenLines: [
          [1, 1],
          [1, -1],
        ],
        vectors: [
          { v: [2, 1], kind: "ghost" },
          { v: [1, 2], kind: "ghost" },
          { v: [-2, -1], kind: "ghost" },
          { v: [-1, -2], kind: "ghost" },
        ],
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
        "Centre the data, form the covariance matrix, take its eigenvectors, sort them by eigenvalue. The list you get is the principal components.",
        "Here the first component carries 4.5 of the 5 total variance — 90 per cent. The second carries 0.5. Describe each point by its position along [1, 1] alone and you have thrown away one of two dimensions and 10 per cent of the spread.",
      ],
      state: {
        span: [[1, 1]],
        projection: { of: [1, 2], onto: [1, 1] },
        vectors: [
          { v: [1, 2], label: "one point", kind: "secondary" },
          { v: [2, 1], kind: "ghost" },
          { v: [-2, -1], kind: "ghost" },
          { v: [-1, -2], kind: "ghost" },
        ],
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
        "Run this on 768-dimensional embeddings and the eigenvalues come out wildly uneven. A few dozen directions typically hold most of the variance and the remaining several hundred hold almost none.",
        "That is the measurement promised back in the lesson on dimension: the number of directions a representation has, versus the number it actually uses. Keeping the top 50 components is a compression you can justify with numbers rather than hope.",
      ],
      state: {
        eigenLines: [
          [1, 1],
          [1, -1],
        ],
        vectors: [
          { v: [2.5, 2.5], label: "the direction kept", kind: "basis" },
          { v: [0.6, -0.6], label: "the direction dropped", kind: "ghost" },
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
        "A network starts with an input: a fixed-length list of numbers. Three of them here, so the input is a vector in three dimensions.",
        "Everything in the previous lessons applies to it unchanged. It is an arrow, in a space too big to draw.",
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
        "Light up the edges arriving at the top neuron of the next layer. Three edges arrive, each carrying a weight.",
        "The neuron multiplies each input by its weight, adds the three products, adds a bias. Three numbers times three numbers, summed into one: that is a <strong>dot product</strong>, and it is the entire computation of a neuron.",
      ],
      state: {
        kind: "network",
        layers: [3, 4],
        layerLabels: ["input", "layer"],
        focus: [1, 0],
        active: [[1, 0]],
      },
      facts: {
        rows: [
          ["Inputs", "3"],
          ["Weights on this neuron", "3"],
          ["Numbers out", "1"],
        ],
      },
    },
    {
      label: "A layer is four rows",
      kind: "Step",
      body: [
        "The other three neurons do exactly the same thing with their own three weights. Four neurons, four rows of three numbers.",
        "Stack those rows and you have a 4 by 3 matrix. Twelve weights, plus four biases — the layer has nothing else in it.",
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
        "The whole layer is h = Wx + b. A 4 by 3 matrix times a 3-vector gives a 4-vector; add the bias and that is the output.",
        "Rows of W are neurons. Columns of W are inputs. The picture of wires and circles and the matrix are the same object drawn two ways.",
      ],
      state: {
        kind: "network",
        layers: [3, 4],
        layerLabels: ["x (3)", "h = Wx + b (4)"],
      },
    },
    {
      label: "A network is a chain of them",
      kind: "Step",
      body: [
        "Add more layers and nothing new appears. Each one is a matrix, sized by the widths on either side of it: 4 by 3, then 4 by 4, then 2 by 4.",
        "The width of a layer is the dimension of the space it outputs into. A network is a path through spaces of different sizes.",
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
        "Take two layers with no bias and nothing between them: W2(W1x). Matrix multiplication is associative, so that equals (W2W1)x.",
        "With W1 = [2 1; 0 1] and W2 = [1 0; 1 1], the product W2W1 is [2 1; 2 2]. The two layers were one layer wearing a disguise, and the plane shown here is the only transformation they can perform.",
      ],
      state: {
        matrix: [2, 1, 2, 2],
        unitSquare: true,
        vectors: [
          { v: [1, 0], label: "i -> [2, 2]", kind: "basis" },
          { v: [0, 1], label: "j -> [1, 2]", kind: "basis" },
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
        "This is the result from the matrix multiplication lesson, arriving where it was always headed: a hundred stacked linear layers have exactly the expressive power of one.",
        "Putting a non-linearity between them breaks the chain. ReLU sets every negative entry to zero, which no matrix can do, so W2·ReLU(W1x) cannot be rewritten as a single matrix.",
        "Depth buys nothing without it. The matrices do the work; the kink between them is what makes stacking worth doing.",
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
        "The feed-forward block of a transformer takes a 768-dimensional vector up to 3072 and back down. That first matrix is 3072 by 768: 2,359,296 weights, one matrix multiply.",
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
