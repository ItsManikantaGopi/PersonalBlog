import type { Lesson } from "./types";

export const theNeuron: Lesson = {
  id: "the-neuron",
  title: "The Neuron",
  summary: "A row of weights, a bias, and a bend — the smallest piece a network is built from.",
  steps: [
    {
      label: "Many in, one out",
      kind: "Concept",
      body: [
        "A <strong>neuron</strong> takes several numbers in and produces exactly one number out. Here four inputs arrive at a single unit.",
        "Only the edges arriving at that unit are drawn. Everything a neuron does is decided along those four edges.",
      ],
      state: {
        kind: "network",
        layers: [4, 1],
        layerLabels: ["inputs", "neuron"],
        focus: [1, 0],
      },
    },
    {
      label: "Each edge carries a weight",
      kind: "Step",
      body: [
        "Every incoming edge has a number attached to it. Multiply each input by the number on its edge, then add the four products.",
        "With the inputs and weights below, the four products are 0.7, -0.6, -1.6 and 0.6. They sum to -0.9.",
      ],
      state: {
        kind: "network",
        layers: [4, 1],
        layerLabels: ["inputs", "neuron"],
        active: [
          [0, 0],
          [0, 1],
          [0, 2],
          [0, 3],
        ],
        focus: [1, 0],
      },
      facts: {
        rows: [
          ["Inputs x", "[0.5, -1.2, 2.0, 0.3]"],
          ["Weights w", "[1.4, 0.5, -0.8, 2.0]"],
          ["Sum of products", "-0.9"],
        ],
      },
    },
    {
      label: "That sum is a dot product",
      kind: "Concept",
      body: [
        "Multiply matching entries and add: that is the dot product from the Linear Algebra track, and it measures how well two vectors line up.",
        "So a neuron holds a weight vector, and its output starts as the dot product of that vector with the input. A large positive value means the input points the way the weights do.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "w, the weights", kind: "basis" },
          { v: [2.8, 1.2], label: "x, aligned: large score", kind: "result" },
          { v: [-1, 2], label: "x, orthogonal: score 0", kind: "ghost" },
        ],
      },
    },
    {
      label: "The bias",
      kind: "Step",
      body: [
        "One more number is added that no input touches: the <strong>bias</strong>. Here it is 1.5, which lifts the sum from -0.9 to 0.6.",
        "The weights decide the direction the neuron cares about. The bias decides how strong the evidence has to be before the neuron responds at all.",
      ],
      state: {
        kind: "network",
        layers: [4, 1],
        layerLabels: ["inputs", "neuron"],
        active: [[1, 0]],
        focus: [1, 0],
      },
      facts: {
        rows: [
          ["Dot product", "-0.9"],
          ["Bias b", "+1.5"],
          ["Pre-activation", "0.6"],
        ],
      },
    },
    {
      label: "Then a bend",
      kind: "Step",
      body: [
        "The number so far is passed through one fixed non-linear function. The common choice is ReLU: negative in gives zero out, positive in passes through unchanged.",
        "0.6 is positive, so it survives as 0.6. Had the bias been 0.5 instead of 1.5, the pre-activation would have been -0.4 and the neuron would have output nothing.",
      ],
      state: {
        kind: "graph",
        f: (x: number) => Math.max(0, x),
        domain: [-3, 3],
        yRange: [-1, 3],
        points: [{ x: 0.6, label: "0.6" }],
        xLabel: "pre-activation",
        yLabel: "output",
      },
    },
    {
      label: "One neuron is one row",
      kind: "Result",
      body: [
        "Write the four weights side by side and you have a row of four numbers. The neuron's output is that row dotted with the input, plus a bias, then bent.",
        "A layer of three neurons is three such rows stacked on top of each other, which is a 3 by 4 matrix. The next lesson is that sentence, worked out.",
      ],
      state: {
        kind: "network",
        layers: [4, 3],
        layerLabels: ["inputs", "three rows"],
        focus: [1, 1],
      },
      facts: {
        rows: [
          ["One neuron", "1 row, 4 weights + 1 bias"],
          ["Three neurons", "3 x 4 matrix + 3 biases"],
          ["Parameters", "15"],
        ],
      },
    },
    {
      label: "What one neuron can decide",
      kind: "Limit",
      body: [
        "The set of inputs where the pre-activation is exactly zero is a straight line, perpendicular to the weight vector and shifted by the bias. On one side the neuron fires; on the other it is silent.",
        "One neuron is one straight cut through the input space. That is the whole of its decision-making power.",
      ],
      state: {
        span: [[-1, 2]],
        vectors: [
          { v: [2, 1], label: "w", kind: "basis" },
          { v: [2.4, 2], label: "fires", kind: "result" },
          { v: [-2, 0.5], label: "silent", kind: "ghost" },
        ],
      },
      note: {
        title: "Why one is never enough",
        text: "Exclusive-or needs two cuts, so no single neuron can compute it however its weights are set. Two layers can.",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Nothing more complicated than this appears anywhere in a network. A 70-billion-parameter model is this operation, repeated.",
        "Everything that follows is about arranging these units: how many, in what shape, with which bend, and how to set the numbers.",
      ],
      state: {
        kind: "network",
        layers: [4, 6, 6, 3],
        layerLabels: ["input", "hidden", "hidden", "output"],
        dimEdges: true,
      },
    },
  ],
};

export const layers: Lesson = {
  id: "layers",
  title: "Layers",
  summary: "Stack the rows and a layer of neurons becomes a single matrix multiply.",
  steps: [
    {
      label: "Three neurons, same inputs",
      kind: "Concept",
      body: [
        "Put three neurons side by side and give all three the same four inputs. Each has its own weights and its own bias, so each produces a different number.",
        "Four numbers in, three numbers out. The three neurons never look at each other.",
      ],
      state: {
        kind: "network",
        layers: [4, 3],
        layerLabels: ["4 inputs", "3 neurons"],
      },
    },
    {
      label: "Stack the rows",
      kind: "Step",
      body: [
        "Each neuron contributed one row of four weights. Stack the three rows and you have a 3 by 4 matrix.",
        "Row 1 of the matrix is the first neuron's weights, row 2 the second's, row 3 the third's. Nothing has been added or lost — only written differently.",
      ],
      state: {
        kind: "network",
        layers: [4, 3],
        layerLabels: ["4 inputs", "3 rows"],
        focus: [1, 1],
      },
      facts: {
        rows: [
          ["Weight matrix W", "3 x 4"],
          ["Bias vector b", "3"],
          ["Parameters", "15"],
        ],
      },
    },
    {
      label: "The layer is Wx + b",
      kind: "Result",
      body: [
        "All three dot products at once is exactly matrix times vector. The layer computes <strong>Wx + b</strong>, then applies the bend to each of the three results.",
        "The Linear Algebra track read matrix times vector as scaling the columns and adding. Reading it by rows gives one dot product per output. Both readings produce the same three numbers.",
      ],
      state: {
        kind: "network",
        layers: [4, 3],
        layerLabels: ["x", "Wx + b"],
        active: [
          [1, 0],
          [1, 1],
          [1, 2],
        ],
      },
    },
    {
      label: "Shape is the design",
      kind: "Step",
      body: [
        "The input width is fixed by the data. The output width is a free choice, and it is almost the only choice a dense layer offers.",
        "Pick 4096 outputs for 1024 inputs and the layer holds 4,194,304 weights plus 4,096 biases. The shape alone determines the parameter count.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "x", label: "x", sub: "1024", x: 0.3, y: 2.4, w: 1.6 },
          { id: "w", label: "W", sub: "4096 x 1024", x: 3.0, y: 2.4, w: 2.6 },
          { id: "y", label: "Wx + b", sub: "4096", x: 6.7, y: 2.4, w: 2.2 },
        ],
        edges: [
          { from: "x", to: "w" },
          { from: "w", to: "y", label: "4.19M weights" },
        ],
      },
      facts: {
        rows: [
          ["Weights", "4,194,304"],
          ["Bytes at fp16", "8.4 MB"],
          ["FLOPs per input", "8.4 M"],
        ],
      },
    },
    {
      label: "Width and depth",
      kind: "Variation",
      body: [
        "Chain layers and the output of one becomes the input of the next. Width is how many neurons sit in a layer; depth is how many layers sit in the chain.",
        "A 4-6-6-3 network has 4 x 6 + 6 x 6 + 6 x 3 weights and 15 biases: 105 parameters. The same two words describe a model a billion times larger.",
      ],
      state: {
        kind: "network",
        layers: [4, 6, 6, 3],
        layerLabels: ["4", "6", "6", "3"],
      },
      facts: {
        rows: [
          ["Layer 1", "24 weights, 6 biases"],
          ["Layer 2", "36 weights, 6 biases"],
          ["Layer 3", "18 weights, 3 biases"],
        ],
      },
    },
    {
      label: "Stacking alone buys nothing",
      kind: "Limit",
      body: [
        "Leave out the bend and two layers compute B(Ax) = (BA)x. The Matrix Multiplication lesson showed that BA is one matrix.",
        "Ten plain linear layers have the expressive power of one. Depth only pays once something non-linear sits between the matrices.",
      ],
      state: {
        matrix: [1.6, 0.4, 0.3, 1.2],
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
        ],
      },
      note: {
        title: "A useful sanity check",
        text: "If a change to an architecture can be folded into a neighbouring matrix, it has added nothing but parameters.",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "A dense layer is one GEMM call. Feed it 32 inputs at once and matrix times vector becomes matrix times matrix, which is where a GPU earns its keep.",
        "Batching does not reduce the arithmetic. It raises the ratio of arithmetic to memory traffic, because the weights are read once and used 32 times.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "batch 1", value: 1 },
          { label: "batch 8", value: 8 },
          { label: "batch 32", value: 32 },
          { label: "batch 128", value: 128 },
        ],
        yLabel: "uses per weight read",
      },
    },
  ],
};

export const activations: Lesson = {
  id: "activation-functions",
  title: "Activation Functions",
  summary: "The bend that stops a deep network collapsing into one layer.",
  steps: [
    {
      label: "Without a bend",
      kind: "Limit",
      body: [
        "Two linear layers in a row are one linear layer. The grid comes out stretched and rotated, and no amount of extra matrices will make it curve.",
        "Something that is not a matrix has to sit between them. That something is the <strong>activation function</strong>.",
      ],
      state: {
        matrix: [1.6, 0.4, 0.3, 1.2],
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
        ],
      },
    },
    {
      label: "ReLU",
      kind: "Step",
      body: [
        "Negative in, zero out. Positive in, unchanged out. One comparison and one select, with no exponentials anywhere.",
        "It is not smooth at zero and it has no upper bound, and neither turns out to matter. ReLU is the default for anything that is not a transformer.",
      ],
      state: {
        kind: "graph",
        f: (x: number) => Math.max(0, x),
        domain: [-4, 4],
        yRange: [-1, 4],
        xLabel: "x",
        yLabel: "ReLU(x)",
      },
    },
    {
      label: "Sigmoid",
      kind: "Variation",
      body: [
        "The sigmoid squashes every real number into the open interval between 0 and 1, crossing 0.5 at the origin.",
        "That range makes it right for a probability at the output of a binary classifier. It was once the default inside networks too, and that turned out to be a mistake.",
      ],
      state: {
        kind: "graph",
        f: (x: number) => 1 / (1 + Math.exp(-x)),
        domain: [-8, 8],
        yRange: [-0.2, 1.2],
        points: [{ x: 0, label: "0.5" }],
        xLabel: "x",
        yLabel: "sigmoid(x)",
      },
    },
    {
      label: "tanh",
      kind: "Variation",
      body: [
        "The same S shape, rescaled to run from -1 to 1 and centred on zero. Centring helps: a layer whose outputs are all positive pushes every weight in the next layer the same way at each step.",
        "tanh is a strictly better sigmoid for hidden layers. It has the same fatal problem.",
      ],
      state: {
        kind: "graph",
        f: (x: number) => Math.tanh(x),
        domain: [-4, 4],
        yRange: [-1.4, 1.4],
        xLabel: "x",
        yLabel: "tanh(x)",
      },
    },
    {
      label: "Saturation",
      kind: "Limit",
      body: [
        "Look at the sigmoid's slope rather than its value. The slope peaks at 0.25 at the origin and falls away fast in both directions.",
        "At x = 6 the slope is 0.0025. The function is still responding, but a hundred times more weakly than at the centre. The curve has <strong>saturated</strong>.",
      ],
      state: {
        kind: "graph",
        f: (x: number) => {
          const s = 1 / (1 + Math.exp(-x));
          return s * (1 - s);
        },
        g: (x: number) => 1 / (1 + Math.exp(-x)),
        domain: [-8, 8],
        yRange: [-0.05, 0.35],
        points: [{ x: 0, label: "0.25" }],
        xLabel: "x",
        yLabel: "slope of sigmoid",
      },
      facts: {
        rows: [
          ["Slope at 0", "0.25"],
          ["Slope at 3", "0.045"],
          ["Slope at 6", "0.0025"],
        ],
      },
    },
    {
      label: "Why that kills gradients",
      kind: "Limit",
      body: [
        "Backpropagation multiplies one slope per layer along the chain. Those slopes are at most 0.25 for a sigmoid, and usually far less.",
        "Ten sigmoid layers, every one of them at its best, give 0.25 to the tenth power: 0.00000095. The gradient reaching the first layer is noise.",
      ],
      state: {
        kind: "graph",
        f: (x: number) => Math.pow(0.25, x),
        domain: [1, 10],
        yRange: [0, 0.26],
        points: [
          { x: 1, label: "0.25" },
          { x: 5, label: "0.001" },
        ],
        xLabel: "layers",
        yLabel: "best-case gradient factor",
      },
    },
    {
      label: "ReLU's own failure",
      kind: "Limit",
      body: [
        "ReLU's slope is 1 above zero and 0 below it, so it never shrinks a gradient. Below zero it deletes it.",
        "A neuron whose pre-activation is negative for every input in the data receives a zero gradient forever and can never recover. In a badly initialised network this can claim a large fraction of the units.",
      ],
      state: {
        kind: "graph",
        f: (x: number) => (x > 0 ? 1 : 0),
        domain: [-4, 4],
        yRange: [-0.3, 1.5],
        xLabel: "x",
        yLabel: "slope of ReLU",
      },
      note: {
        title: "At exactly zero",
        text: "The derivative does not exist there. Frameworks return 0, and the arbitrary choice has never caused a problem in practice.",
      },
    },
    {
      label: "What is actually used",
      kind: "Result",
      body: [
        "Current models use smooth near-ReLUs. SiLU is x times sigmoid(x); GELU is close to it. Both are nearly ReLU for large positive x, have a small negative dip, and are differentiable everywhere.",
        "The gain over ReLU is real but small. The gain over sigmoid is the difference between a network that trains at 50 layers and one that does not.",
      ],
      state: {
        kind: "graph",
        f: (x: number) => x / (1 + Math.exp(-x)),
        g: (x: number) => Math.max(0, x),
        domain: [-4, 4],
        yRange: [-1, 4],
        xLabel: "x",
        yLabel: "SiLU(x), ReLU dashed",
      },
    },
  ],
};

export const forwardPass: Lesson = {
  id: "forward-pass",
  title: "The Forward Pass",
  summary: "Input to prediction, one matrix multiply at a time.",
  steps: [
    {
      label: "The whole computation",
      kind: "Concept",
      body: [
        "Four inputs, two hidden layers of five, three outputs. 73 parameters in total.",
        "The <strong>forward pass</strong> is what happens when numbers enter on the left and leave on the right. It is the same computation whether the model is training or serving.",
      ],
      state: {
        kind: "network",
        layers: [4, 5, 5, 3],
        layerLabels: ["input", "h1", "h2", "output"],
      },
      facts: {
        rows: [
          ["Layer 1", "4 -> 5, 25 parameters"],
          ["Layer 2", "5 -> 5, 30 parameters"],
          ["Layer 3", "5 -> 3, 18 parameters"],
        ],
      },
    },
    {
      label: "First layer",
      kind: "Step",
      body: [
        "Multiply the 4-vector by the 5 by 4 matrix, add the 5 biases, apply ReLU to each of the five results.",
        "Five numbers now stand in for the input. Some are zero, because ReLU set every negative result to zero.",
      ],
      state: {
        kind: "network",
        layers: [4, 5, 5, 3],
        layerLabels: ["input", "h1", "h2", "output"],
        active: [
          [1, 0],
          [1, 2],
          [1, 3],
        ],
      },
    },
    {
      label: "Second layer",
      kind: "Step",
      body: [
        "The same three operations again, with a different matrix. The second layer has no idea it is looking at anything but a 5-vector.",
        "Each layer only sees the layer below it. There is no global view anywhere in the network.",
      ],
      state: {
        kind: "network",
        layers: [4, 5, 5, 3],
        layerLabels: ["input", "h1", "h2", "output"],
        active: [
          [2, 1],
          [2, 2],
          [2, 4],
        ],
      },
    },
    {
      label: "The output layer",
      kind: "Step",
      body: [
        "The last layer produces three numbers and no bend is applied. These raw scores are called <strong>logits</strong>.",
        "Logits are unbounded, can be negative, and have no units. All that is meaningful is the gaps between them: 1.7 between cat and dog, 1.4 between dog and bird.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "cat", value: 3.6 },
          { label: "dog", value: 1.9 },
          { label: "bird", value: 0.5 },
        ],
        yMax: 5,
        yLabel: "logits",
      },
    },
    {
      label: "Softmax",
      kind: "Result",
      body: [
        "Exponentiate each logit and divide by the total. The results are positive and sum to 1, so they can be read as probabilities.",
        "A gap of 1.7 in the logits became 0.81 against 0.15. Softmax turns differences into ratios: adding the same constant to every logit changes nothing.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "cat", value: 0.81 },
          { label: "dog", value: 0.15 },
          { label: "bird", value: 0.04 },
        ],
        yMax: 1,
        yLabel: "probability",
        rule: { at: 0.33, label: "uniform" },
      },
    },
    {
      label: "The loss",
      kind: "Step",
      body: [
        "Take the probability the model gave the correct answer and apply minus log. If the answer was cat, the loss is 0.21. If it was bird, the loss is 3.30.",
        "The curve is steep near zero on purpose: being confidently wrong costs far more than being uncertain.",
      ],
      state: {
        kind: "graph",
        f: (p: number) => -Math.log(p),
        domain: [0.02, 1],
        yRange: [0, 4],
        points: [
          { x: 0.81, label: "0.21" },
          { x: 0.037, label: "3.30" },
        ],
        xLabel: "probability of the true class",
        yLabel: "loss",
      },
    },
    {
      label: "What has to be kept",
      kind: "Cost",
      body: [
        "Serving a model means running only this pass. Each layer's output can be discarded as soon as the next layer has consumed it, so peak memory holds two layers plus the weights.",
        "Training cannot do that. The backward pass needs every layer's output again, so all of them stay resident until it arrives. The same arithmetic, a very different memory profile.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "x", label: "x", x: 0.2, y: 2.4, w: 1.3 },
          { id: "h1", label: "h1", x: 2.4, y: 2.4, w: 1.3 },
          { id: "h2", label: "h2", x: 4.6, y: 2.4, w: 1.3 },
          { id: "lg", label: "logits", x: 6.8, y: 2.4, w: 1.6 },
          { id: "ls", label: "loss", sub: "one number", x: 9.0, y: 2.4, w: 1.8 },
        ],
        edges: [
          { from: "x", to: "h1" },
          { from: "h1", to: "h2" },
          { from: "h2", to: "lg" },
          { from: "lg", to: "ls" },
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Everything up to the loss is a fixed sequence of matrix multiplies and element-wise functions. There are no branches and no loops over the data.",
        "That predictability is why the cost of inference can be computed exactly before a model is ever run, and why the backward pass can be derived mechanically from it.",
      ],
      state: {
        kind: "network",
        layers: [4, 5, 5, 3],
        layerLabels: ["input", "h1", "h2", "output"],
        active: [
          [3, 0],
          [3, 1],
          [3, 2],
        ],
        dimEdges: true,
      },
    },
  ],
};

export const backpropagation: Lesson = {
  id: "backpropagation",
  title: "Backpropagation",
  summary: "The chain rule run backwards, assigning blame to every weight at once.",
  steps: [
    {
      label: "One number, many knobs",
      kind: "Concept",
      body: [
        "The forward pass ended with a single number: the loss. Every weight in the network had some influence on it.",
        "What training needs is the partial derivative of that one number with respect to each weight. For a 7-billion-parameter model that is 7 billion derivatives, wanted at every step.",
      ],
      state: {
        kind: "network",
        layers: [4, 5, 5, 3],
        layerLabels: ["input", "h1", "h2", "loss"],
        dimEdges: true,
      },
    },
    {
      label: "The obvious method is hopeless",
      kind: "Cost",
      body: [
        "Nudge one weight, run the forward pass again, see how the loss moved. Repeat 7 billion times for one training step.",
        "<strong>Backpropagation</strong> produces all 7 billion derivatives in a single backward pass costing roughly twice a forward pass. That ratio, not the idea, is why deep learning works.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "forward", value: 1 },
          { label: "backward", value: 2 },
        ],
        yMax: 4,
        yLabel: "cost in forward passes",
        rule: { at: 3, label: "one training step" },
      },
      facts: {
        rows: [
          ["Nudge one weight at a time", "7,000,000,000 passes"],
          ["Backpropagation", "2 passes"],
          ["Derivatives produced", "all of them"],
        ],
      },
    },
    {
      label: "The chain rule, layer by layer",
      kind: "Concept",
      body: [
        "The Calculus track established that rates multiply along a composition. If the loss responds to h2 at a rate of 0.4, and h2 responds to h1 at a rate of 0.6, the loss responds to h1 at 0.24.",
        "A network is a composition of layers. So the sensitivity of the loss to any layer is a product of per-layer factors, and the factors are gathered by walking the chain from the end.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "h1", label: "h1", x: 0.3, y: 2.4, w: 1.5 },
          { id: "h2", label: "h2", x: 3.0, y: 2.4, w: 1.5 },
          { id: "ls", label: "loss", x: 5.7, y: 2.4, w: 1.5 },
          { id: "p", label: "0.6 x 0.4", sub: "= 0.24", x: 8.4, y: 2.4, w: 2.0, dashed: true },
        ],
        edges: [
          { from: "h1", to: "h2", label: "0.6" },
          { from: "h2", to: "ls", label: "0.4" },
          { from: "ls", to: "p", dashed: true },
        ],
      },
    },
    {
      label: "Blame at the output",
      kind: "Step",
      body: [
        "Start at the end, where the derivative is easiest. For softmax followed by cross-entropy the gradient on the logits is simply the predicted probabilities minus the one-hot truth.",
        "The model said cat with probability 0.81 and the answer was dog. The gradient is 0.81 on cat, -0.85 on dog, 0.04 on bird. The bars show how hard each logit is pushed; the sign says which way.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "cat down", value: 0.81 },
          { label: "dog up", value: 0.85 },
          { label: "bird down", value: 0.04 },
        ],
        yMax: 1,
        yLabel: "size of the push on each logit",
      },
      facts: {
        rows: [
          ["Predicted p", "[0.81, 0.15, 0.04]"],
          ["Truth y", "[0, 1, 0]"],
          ["p - y", "[0.81, -0.85, 0.04]"],
        ],
      },
    },
    {
      label: "One layer back",
      kind: "Step",
      body: [
        "To move the gradient from a layer's output to its input, multiply by the transpose of that layer's weight matrix, then by the activation's slope at the value computed on the way forward.",
        "Forward, the matrix sends 5 numbers to 3. Backward, its transpose sends 3 gradients to 5. The same weights, read the other way round.",
      ],
      state: {
        kind: "network",
        layers: [4, 5, 5, 3],
        layerLabels: ["input", "h1", "h2", "output"],
        active: [
          [2, 0],
          [2, 1],
          [2, 2],
          [2, 3],
          [2, 4],
        ],
        focus: [3, 1],
      },
    },
    {
      label: "The weight gradient",
      kind: "Step",
      body: [
        "The derivative with respect to a single weight is the gradient arriving at the neuron it feeds, multiplied by the activation it carried in.",
        "A weight is blamed in proportion to what it was handling. If its input was zero, it moved nothing, and its gradient is zero.",
      ],
      state: {
        kind: "network",
        layers: [4, 5, 5, 3],
        layerLabels: ["input", "h1", "h2", "output"],
        active: [
          [1, 0],
          [1, 3],
        ],
        focus: [2, 2],
      },
    },
    {
      label: "Which is why memory scales with depth",
      kind: "Cost",
      body: [
        "That last step needs the forward activations. Every layer's output has to survive until the backward pass walks back to it, so activation memory grows linearly with depth.",
        "A 48-layer model at batch 32 and 2048 tokens with width 4096 holds 537 MB per layer at fp16, and a real block stores several tensors, not one. 25.8 GB is a floor, not an estimate.",
      ],
      state: {
        kind: "graph",
        f: (layers: number) => layers * 0.537,
        domain: [0, 48],
        yRange: [0, 28],
        points: [
          { x: 12, label: "6.4 GB" },
          { x: 48, label: "25.8 GB" },
        ],
        xLabel: "layers kept",
        yLabel: "activation memory (GB)",
      },
      note: {
        title: "Trading compute for memory",
        text: "Gradient checkpointing stores activations only at layer boundaries and recomputes the rest during the backward pass: roughly 30% more compute for a large cut in memory.",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "The loop is four stages: run forward, score, run backward, adjust. Backpropagation is only the third of them, and it produces gradients, not updates.",
        "What to do with a gradient once you have it is a separate question, with a separate set of answers. That is the next lesson.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "b", label: "batch", x: 0.2, y: 2.4, w: 1.6 },
          { id: "f", label: "forward", sub: "keep activations", x: 2.4, y: 2.4, w: 2.0 },
          { id: "l", label: "loss", x: 5.0, y: 2.4, w: 1.4 },
          { id: "bw", label: "backward", sub: "gradients", x: 6.8, y: 2.4, w: 1.9 },
          { id: "u", label: "update", x: 9.1, y: 2.4, w: 1.6 },
        ],
        edges: [
          { from: "b", to: "f" },
          { from: "f", to: "l" },
          { from: "l", to: "bw" },
          { from: "bw", to: "u" },
        ],
      },
    },
  ],
};

export const optimizers: Lesson = {
  id: "optimizers",
  title: "Optimizers",
  summary: "What to do with a gradient once you have it, when the loss surface is badly shaped.",
  steps: [
    {
      label: "The simplest rule",
      kind: "Concept",
      body: [
        "Subtract a small multiple of the gradient from each weight and repeat. That is stochastic gradient descent, and it has one knob: the learning rate.",
        "The gradient says which way is uphill right now, for this batch. It says nothing about how far to go, and nothing about the next batch.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "weights", kind: "secondary" },
          { v: [-0.8, 1.6], label: "-gradient", kind: "ghost" },
          { v: [1.2, 2.6], label: "after one step", kind: "result" },
        ],
      },
    },
    {
      label: "The long thin valley",
      kind: "Limit",
      body: [
        "The Inverse lesson described ill-conditioning: one direction far more sensitive than another. On a loss surface that is a valley, steep across and nearly flat along.",
        "Progress has to happen along the floor. That is the direction with almost no gradient.",
      ],
      state: {
        span: [[1, 0.25]],
        vectors: [{ v: [1, 0.25], label: "the flat direction", kind: "basis" }],
      },
    },
    {
      label: "Why that is hard",
      kind: "Limit",
      body: [
        "The gradient points mostly across the valley, because that is where the surface is steep. Follow it and you cross the floor and climb the far wall.",
        "Shrink the learning rate until it stops overshooting and the useful component shrinks with it. Both failures come from using one step size for every direction.",
      ],
      state: {
        span: [[1, 0.25]],
        vectors: [
          { v: [-0.9, 3], label: "-gradient", kind: "primary" },
          { v: [2.4, 0.6], label: "where progress lies", kind: "ghost" },
        ],
      },
    },
    {
      label: "Momentum",
      kind: "Step",
      body: [
        "Keep a running average of recent gradients and step along that instead. The across-valley components alternate in sign and cancel; the along-valley components agree and accumulate.",
        "With <strong>momentum</strong> at 0.9 the running average can reach ten times a single gradient in a consistent direction, while the oscillating part stays small.",
      ],
      state: {
        vectors: [
          { v: [0.4, 2], label: "gradient, step t-1", kind: "secondary" },
          { v: [0.5, -1.8], label: "gradient, step t", kind: "secondary" },
          { v: [0.45, 0.1], label: "their average", kind: "result" },
        ],
      },
      facts: {
        rows: [
          ["Momentum coefficient", "0.9"],
          ["Effective horizon", "~10 steps"],
          ["Extra state", "1 value per parameter"],
        ],
      },
    },
    {
      label: "A step size per parameter",
      kind: "Step",
      body: [
        "Gradients differ in size by orders of magnitude across a network. Keep a running average of each gradient's square and divide that parameter's step by its square root.",
        "Every parameter then moves by roughly the same amount regardless of its gradient's scale. The direction still comes from the gradient; only the length is normalised.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "w1", value: 0.8 },
          { label: "w2", value: 0.05 },
          { label: "w3", value: 0.4 },
          { label: "w4", value: 0.02 },
        ],
        yMax: 1,
        yLabel: "typical |gradient|",
      },
    },
    {
      label: "Adam is both",
      kind: "Result",
      body: [
        "Adam keeps a running mean of the gradient and a running mean of its square, with decay rates 0.9 and 0.999, and divides one by the square root of the other.",
        "The price is two extra numbers per parameter. For 7 billion parameters in fp32 that is 56 GB of optimizer state, on top of 28 GB of weights and 28 GB of gradients.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "weights", value: 28 },
          { label: "gradients", value: 28 },
          { label: "Adam m", value: 28 },
          { label: "Adam v", value: 28 },
        ],
        yMax: 40,
        yLabel: "GB, 7B parameters at fp32",
      },
      note: {
        title: "Why memory estimates surprise people",
        text: "Naive Adam training needs about 16 bytes per parameter before a single activation is stored. The weights are the smallest part of it.",
      },
    },
    {
      label: "The schedule",
      kind: "Variation",
      body: [
        "The learning rate is not held fixed. It is raised from near zero over the first few hundred steps, then decayed, usually on a cosine curve, to near zero again.",
        "Warmup exists because Adam's running averages are unreliable before they have seen enough gradients. Decay exists because a step size that was right at the start is too large near a minimum.",
      ],
      state: {
        kind: "graph",
        f: (t: number) =>
          t < 0.05 ? t / 0.05 : 0.5 * (1 + Math.cos((Math.PI * (t - 0.05)) / 0.95)),
        domain: [0, 1],
        yRange: [0, 1.2],
        xLabel: "fraction of training",
        yLabel: "learning rate",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "No optimizer changes the loss surface. They change how a walker copes with its shape, and the shape is set by the architecture, the initialization and the data.",
        "Most training runs that fail to converge fail on the learning rate or its schedule, not on the architecture. It is the first thing to check and the cheapest thing to change.",
      ],
      state: {
        span: [[1, 0.25]],
        vectors: [
          { v: [-0.9, 3], label: "plain gradient", kind: "ghost" },
          { v: [2.4, 0.6], label: "with momentum", kind: "result" },
        ],
      },
    },
  ],
};

export const normalization: Lesson = {
  id: "initialization-and-normalization",
  title: "Initialization & Normalization",
  summary: "Keeping the scale of a signal under control through fifty layers.",
  steps: [
    {
      label: "Fifty small factors",
      kind: "Limit",
      body: [
        "Suppose each layer multiplies the typical size of its input by 1.1. Harmless once. After 50 layers it is a factor of 117.",
        "A factor of 0.9 per layer instead gives 0.005 after 50. The activations either overflow or vanish, and gradients do the same on the way back.",
      ],
      state: {
        kind: "graph",
        f: (n: number) => Math.pow(1.1, n),
        g: (n: number) => Math.pow(0.9, n),
        domain: [0, 50],
        yRange: [0, 6],
        xLabel: "layers",
        yLabel: "scale factor",
      },
      facts: {
        rows: [
          ["1.1 per layer, 50 layers", "117"],
          ["0.9 per layer, 50 layers", "0.005"],
          ["Ratio between them", "22,800x"],
        ],
      },
    },
    {
      label: "Initialization sets the factor",
      kind: "Step",
      body: [
        "A neuron sums 1024 terms. If the weights are drawn too wide the sum is large; too narrow and it is small. The right width depends on the input count and on the activation.",
        "For ReLU, draw from a normal with standard deviation the square root of 2 divided by the input count. At 1024 inputs that is 0.044, and the layer leaves the scale roughly unchanged.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "n=64", value: 0.177 },
          { label: "n=256", value: 0.088 },
          { label: "n=1024", value: 0.044 },
          { label: "n=4096", value: 0.022 },
        ],
        yMax: 0.22,
        yLabel: "weight std for ReLU",
      },
    },
    {
      label: "Correct only at step zero",
      kind: "Limit",
      body: [
        "Initialization fixes the scale before any training has happened. The optimizer then starts moving the weights, and the careful variance argument stops holding.",
        "A model that is well behaved for the first hundred steps can drift into saturation or overflow by the ten-thousandth. Something has to hold the scale during training, not just at the start.",
      ],
      state: {
        kind: "graph",
        f: (step: number) => 1 + 0.9 * Math.pow(step / 10, 1.6),
        domain: [0, 10],
        yRange: [0, 3],
        xLabel: "thousands of steps",
        yLabel: "activation scale",
      },
    },
    {
      label: "Normalize the activations",
      kind: "Step",
      body: [
        "Take the vector at one position, subtract its mean and divide by its standard deviation. The result has mean 0 and variance 1 whatever arrived.",
        "Then apply a learned scale and a learned shift, two parameters per feature, so the layer can undo the normalization if that is what helps. This is <strong>layer normalization</strong>.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "f1", value: 4.2 },
          { label: "f2", value: 5.8 },
          { label: "f3", value: 3.1 },
          { label: "f4", value: 6.4 },
          { label: "f5", value: 4.9 },
          { label: "f6", value: 5.6 },
        ],
        yMax: 8,
        yLabel: "before, mean 5.0",
        rule: { at: 5, label: "mean" },
      },
    },
    {
      label: "Across what",
      kind: "Variation",
      body: [
        "Batch normalization computes its statistics across the batch for each feature. That couples examples to each other, behaves differently at batch size 2 and 256, and needs running averages kept for inference.",
        "Layer normalization computes them across the features of one example. No coupling, no batch-size dependence, nothing extra at inference. Sequence models use it for exactly those reasons.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "bn", label: "BatchNorm", sub: "across examples", x: 0.6, y: 0.9, w: 2.4 },
          {
            id: "bn2",
            label: "needs the batch",
            sub: "running stats at inference",
            x: 5.0,
            y: 0.9,
            w: 3.4,
          },
          { id: "ln", label: "LayerNorm", sub: "across features", x: 0.6, y: 3.3, w: 2.4 },
          {
            id: "ln2",
            label: "one example at a time",
            sub: "nothing stored",
            x: 5.0,
            y: 3.3,
            w: 3.4,
          },
        ],
        edges: [
          { from: "bn", to: "bn2" },
          { from: "ln", to: "ln2" },
        ],
      },
    },
    {
      label: "RMSNorm",
      kind: "Variation",
      body: [
        "Drop the mean subtraction and divide by the root mean square alone, keeping the learned scale. Llama and most recent open models use this.",
        "It removes a mean, a subtraction and the shift parameters: one learned number per feature instead of two. The quality is indistinguishable, which says the centring was never doing the work.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "LayerNorm", value: 2 },
          { label: "RMSNorm", value: 1 },
        ],
        yMax: 3,
        yLabel: "learned parameters per feature",
      },
    },
    {
      label: "The residual path",
      kind: "Step",
      body: [
        "Add the input of a block to its output: y = x + f(x). On the way back the gradient splits, and one copy reaches x unmultiplied.",
        "That copy cannot vanish however many blocks it passes through. Normalization controls the scale inside a block; the residual gives the gradient a route that bypasses them all.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "x", label: "x", x: 0.3, y: 2.6, w: 1.4 },
          { id: "n", label: "Norm", x: 2.5, y: 1.1, w: 1.6 },
          { id: "f", label: "f", sub: "attention or MLP", x: 4.7, y: 1.1, w: 2.2 },
          { id: "a", label: "+", x: 7.4, y: 2.6, w: 1.2 },
          { id: "y", label: "y", x: 9.2, y: 2.6, w: 1.4 },
        ],
        edges: [
          { from: "x", to: "n" },
          { from: "n", to: "f" },
          { from: "f", to: "a" },
          { from: "x", to: "a", label: "residual", dashed: true },
          { from: "a", to: "y" },
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Before 2015 a 20-layer network was difficult to train at all. ResNet trained 152 layers that year using residual connections and batch normalization, and nothing else new.",
        "Depth was never blocked by a lack of parameters or data. It was blocked by numbers that would not stay the right size, and these are the fixes.",
      ],
      state: {
        kind: "network",
        layers: [4, 6, 6, 6, 4],
        layerLabels: ["in", "", "", "", "out"],
        dimEdges: true,
      },
    },
  ],
};

export const convolutions: Lesson = {
  id: "convolutional-networks",
  title: "Convolutions",
  summary: "Weight sharing, and the assumption that a pattern means the same thing anywhere.",
  steps: [
    {
      label: "A dense layer on an image",
      kind: "Cost",
      body: [
        "A 224 by 224 colour image flattens to 150,528 numbers. One dense layer to 1,000 units needs 150.5 million weights, for one layer.",
        "Worse than the count: flattening throws away which pixels were adjacent. The layer must learn a cat in the top-left corner separately from the same cat in the middle.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "im", label: "image", sub: "224 x 224 x 3", x: 0.4, y: 2.4, w: 2.4 },
          { id: "fl", label: "flatten", sub: "150,528", x: 3.8, y: 2.4, w: 2.2 },
          { id: "d", label: "dense", sub: "1,000 units", x: 7.0, y: 2.4, w: 2.2 },
        ],
        edges: [
          { from: "im", to: "fl" },
          { from: "fl", to: "d", label: "150.5M weights" },
        ],
      },
    },
    {
      label: "A small window instead",
      kind: "Concept",
      body: [
        "Look at a 3 by 3 patch across all 3 colour channels: 27 numbers. Dot them with 27 weights, add a bias, apply the bend. That is one output.",
        "Then slide the window one step and do it again with <em>the same</em> 27 weights. Sliding one small weighted sum over every position is a <strong>convolution</strong>.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "p1", value: 0.2, muted: true },
          { label: "p2", value: 0.6, muted: true },
          { label: "p3", value: 0.9 },
          { label: "p4", value: 1.4 },
          { label: "p5", value: 0.5 },
          { label: "p6", value: 0.3, muted: true },
          { label: "p7", value: 0.8, muted: true },
          { label: "p8", value: 0.4, muted: true },
        ],
        yMax: 1.8,
        yLabel: "window at position 4",
      },
    },
    {
      label: "The same weights, everywhere",
      kind: "Step",
      body: [
        "Slide the window along and the weights do not change. 64 different filters over a 3-channel input cost 64 x 27 weights plus 64 biases: 1,792 parameters.",
        "That is 84,000 times fewer than the dense layer, and every one of the 64 filters is applied at all 50,176 positions.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "p1", value: 0.2, muted: true },
          { label: "p2", value: 0.6, muted: true },
          { label: "p3", value: 0.9, muted: true },
          { label: "p4", value: 1.4, muted: true },
          { label: "p5", value: 0.5 },
          { label: "p6", value: 0.3 },
          { label: "p7", value: 0.8 },
          { label: "p8", value: 0.4, muted: true },
        ],
        yMax: 1.8,
        yLabel: "same 27 weights, position 6",
      },
      facts: {
        rows: [
          ["Dense layer", "150,528,000 weights"],
          ["64 conv filters", "1,792 parameters"],
          ["Positions applied", "50,176"],
        ],
      },
    },
    {
      label: "What it assumes",
      kind: "Limit",
      body: [
        "Sharing weights across positions encodes a claim: a pattern means the same thing wherever it appears. An edge detector that works in the corner works in the centre.",
        "For photographs that claim is close to true. For a table where column 3 is a timestamp and column 40 is a country code it is nonsense, and a convolution there will do worse than a dense layer.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "1", value: 0.1 },
          { label: "2", value: 0.9 },
          { label: "3", value: 0.2 },
          { label: "4", value: 0.1 },
          { label: "5", value: 0.1 },
          { label: "6", value: 0.9 },
          { label: "7", value: 0.2 },
          { label: "8", value: 0.1 },
        ],
        yMax: 1.2,
        yLabel: "same filter, same response",
      },
      note: {
        title: "The general point",
        text: "An architecture is an assumption about the data, written as a constraint on the weights. It pays when the assumption holds and costs when it does not.",
      },
    },
    {
      label: "Depth widens the window",
      kind: "Step",
      body: [
        "One 3 by 3 layer sees 3 pixels across. Stack two and the second sees 5, because each of its inputs already summarised 3. Each stride-1 layer adds 2.",
        "Ten layers reach 21 pixels. Downsampling between layers grows it much faster, which is how a network that only ever looks at 3 by 3 patches ends up responding to a whole object.",
      ],
      state: {
        kind: "graph",
        f: (n: number) => 2 * n + 1,
        domain: [0, 12],
        yRange: [0, 28],
        points: [
          { x: 1, label: "3" },
          { x: 10, label: "21" },
        ],
        xLabel: "stacked 3x3 layers",
        yLabel: "receptive field (pixels)",
      },
    },
    {
      label: "Space traded for channels",
      kind: "Variation",
      body: [
        "A typical network halves the height and width at each stage and doubles the channel count. 224 by 224 by 3 becomes 7 by 7 by 512.",
        "Early layers hold many positions and few features per position. Late layers hold few positions and many features.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "a", label: "224/3ch", x: 0.2, y: 2.4, w: 1.6 },
          { id: "b", label: "56/64ch", x: 2.4, y: 2.4, w: 1.6 },
          { id: "c", label: "28/128ch", x: 4.6, y: 2.4, w: 1.7 },
          { id: "d", label: "14/256ch", x: 6.9, y: 2.4, w: 1.7 },
          { id: "e", label: "7/512ch", x: 9.2, y: 2.4, w: 1.6 },
        ],
        edges: [
          { from: "a", to: "b" },
          { from: "b", to: "c" },
          { from: "c", to: "d" },
          { from: "d", to: "e" },
        ],
      },
    },
    {
      label: "Cheap in parameters, not in compute",
      kind: "Cost",
      body: [
        "A 3 by 3 layer with 64 channels in and out, at 56 by 56, holds 36,928 parameters and performs about 0.23 GFLOP per image, counting a multiply-add as two operations.",
        "The weights are tiny and the arithmetic is not, because every filter runs at every position. Convolutional networks are compute-bound in a way dense layers of the same parameter count are not.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "ResNet-18", value: 1.8 },
          { label: "ResNet-34", value: 3.6 },
          { label: "ResNet-50", value: 3.8 },
          { label: "ResNet-101", value: 7.6 },
          { label: "ResNet-152", value: 11.3 },
        ],
        yMax: 14,
        yLabel: "GFLOPs per 224x224 image",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "The convolution is the clearest case of buying generalisation with a constraint. Fewer parameters, far less data needed, and a built-in answer to where in the image the object is.",
        "Attention makes the opposite trade: no locality assumption at all, every position free to consult every other, paid for in compute. Both are answers to the same question.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "c", label: "convolution", sub: "local, weights shared", x: 0.5, y: 0.9, w: 2.8 },
          { id: "c2", label: "cheap, assumes locality", x: 5.2, y: 0.9, w: 3.4 },
          { id: "a", label: "attention", sub: "global, weights from data", x: 0.5, y: 3.3, w: 2.8 },
          { id: "a2", label: "costly, assumes nothing", x: 5.2, y: 3.3, w: 3.4 },
        ],
        edges: [
          { from: "c", to: "c2" },
          { from: "a", to: "a2" },
        ],
      },
    },
  ],
};

export const sequences: Lesson = {
  id: "sequence-models",
  title: "Sequence Models",
  summary: "Carrying a state forward through time, and the three ways that breaks.",
  steps: [
    {
      label: "Length is not fixed",
      kind: "Concept",
      body: [
        "A dense layer needs a fixed-size input. Sentences, log streams and audio do not have one, and padding every input to the longest wastes most of the compute.",
        "There is also an ordering to respect. The same tokens in a different order usually mean something different.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "t1", label: "the", x: 0.2, y: 2.4, w: 1.3 },
          { id: "t2", label: "cat", x: 2.1, y: 2.4, w: 1.3 },
          { id: "t3", label: "sat", x: 4.0, y: 2.4, w: 1.3 },
          { id: "t4", label: "on", x: 5.9, y: 2.4, w: 1.3 },
          { id: "t5", label: "the", x: 7.8, y: 2.4, w: 1.3 },
          { id: "t6", label: "mat", x: 9.7, y: 2.4, w: 1.3 },
        ],
        edges: [
          { from: "t1", to: "t2" },
          { from: "t2", to: "t3" },
          { from: "t3", to: "t4" },
          { from: "t4", to: "t5" },
          { from: "t5", to: "t6" },
        ],
      },
    },
    {
      label: "One state, carried forward",
      kind: "Step",
      body: [
        "Keep a vector h. At each step combine it with the next token and produce a new h. The same two weight matrices are used at every step, whatever the length.",
        "This is weight sharing again, over time instead of over position. A <strong>recurrent network</strong> is one small layer applied repeatedly to its own output.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "h0", label: "h0", x: 0.3, y: 2.4, w: 1.3 },
          { id: "s1", label: "step", sub: "x1", x: 2.3, y: 2.4, w: 1.6 },
          { id: "s2", label: "step", sub: "x2", x: 4.6, y: 2.4, w: 1.6 },
          { id: "s3", label: "step", sub: "x3", x: 6.9, y: 2.4, w: 1.6 },
          { id: "h3", label: "h3", x: 9.2, y: 2.4, w: 1.3 },
        ],
        edges: [
          { from: "h0", to: "s1", label: "h" },
          { from: "s1", to: "s2", label: "h" },
          { from: "s2", to: "s3", label: "h" },
          { from: "s3", to: "h3" },
        ],
      },
    },
    {
      label: "Unrolled, it is a deep network",
      kind: "Step",
      body: [
        "Draw one copy of the step per time step and the recurrence becomes an ordinary feed-forward network, 4 layers deep for 4 tokens.",
        "Backpropagation then works unchanged. For a 2,048-token sequence it is a 2,048-layer network, and every layer holds the same matrix.",
      ],
      state: {
        kind: "network",
        layers: [3, 3, 3, 3],
        layerLabels: ["t=1", "t=2", "t=3", "t=4"],
      },
    },
    {
      label: "The gradient travels the whole way",
      kind: "Limit",
      body: [
        "To learn that token 1 mattered to token 50, the gradient must pass through 49 copies of the same matrix. The Eigenvectors lesson says what repeated multiplication does: the largest eigenvalue takes over.",
        "Below 1 the signal decays to nothing; above 1 it explodes. 0.9 to the fiftieth power is 0.005. There is no setting that is stable in both directions.",
      ],
      state: {
        kind: "graph",
        f: (n: number) => Math.pow(0.9, n),
        domain: [0, 50],
        yRange: [0, 1.1],
        points: [
          { x: 10, label: "0.35" },
          { x: 50, label: "0.005" },
        ],
        xLabel: "steps back",
        yLabel: "gradient surviving",
      },
    },
    {
      label: "Gates push the limit back",
      kind: "Variation",
      body: [
        "An LSTM adds a cell state that is updated by addition rather than by a matrix multiply, with learned sigmoid gates deciding what to add, keep and emit.",
        "The additive path behaves like the residual connection: the gradient has a route that is not repeatedly multiplied. Useful range goes from tens of steps to hundreds.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "c", label: "cell state", x: 0.3, y: 1.0, w: 2.0 },
          { id: "g", label: "gates", sub: "forget, input, output", x: 3.2, y: 2.9, w: 2.8 },
          { id: "a", label: "+", x: 6.8, y: 1.0, w: 1.2 },
          { id: "c2", label: "cell state", sub: "next step", x: 8.6, y: 1.0, w: 2.0 },
        ],
        edges: [
          { from: "c", to: "a", label: "unmultiplied" },
          { from: "g", to: "a" },
          { from: "a", to: "c2" },
        ],
      },
      note: {
        title: "Pushed, not removed",
        text: "LSTMs were published in 1997 and were state of the art for sequences until 2017. The horizon moved; the sequential structure did not.",
      },
    },
    {
      label: "Everything through one vector",
      kind: "Limit",
      body: [
        "Whatever the model needs to remember has to fit in h. That vector has the same width for a 10-token input and a 10,000-token one.",
        "At width 512 the model is compressing the entire past into 512 numbers at every step. What falls out is chosen by the weights, and there is no way to go back for it.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "10 tokens", value: 512 },
          { label: "100", value: 512 },
          { label: "1,000", value: 512 },
          { label: "10,000", value: 512 },
        ],
        yMax: 700,
        yLabel: "numbers of memory",
      },
    },
    {
      label: "The limit that actually ended it",
      kind: "Cost",
      body: [
        "Step t cannot begin until step t-1 has finished. A 2,048-token sequence is 2,048 dependent matrix multiplies, each too small to fill a GPU.",
        "The arithmetic is linear in length and therefore cheap. It just cannot be done in parallel, so a device capable of thousands of simultaneous operations runs one at a time.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "recurrent", value: 2048 },
          { label: "attention", value: 1 },
        ],
        yMax: 2600,
        yLabel: "sequential steps, 2048 tokens",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Attention gives up the running state entirely. Every position reads every other position directly, in one step that is a single large matrix multiply.",
        "The cost is quadratic in length where recurrence was linear. That trade was worth making because the quadratic work is parallel and the linear work was not.",
      ],
      state: {
        kind: "graph",
        f: (n: number) => (n * n) / 4,
        g: (n: number) => n,
        domain: [0, 8],
        yRange: [0, 18],
        xLabel: "sequence length",
        yLabel: "work: quadratic vs linear",
      },
    },
  ],
};

export const embeddings: Lesson = {
  id: "embeddings",
  title: "Embeddings",
  summary: "Turning a discrete symbol into a direction that gradient descent can move.",
  steps: [
    {
      label: "A token is an index",
      kind: "Concept",
      body: [
        "A tokenizer turns text into integers. With a 50,257-token vocabulary, every piece of text becomes a list of numbers between 0 and 50,256.",
        "Those integers carry no usable structure. Token 4,000 is not twice token 2,000, and nothing can be differentiated with respect to an index.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "t", label: "cat", x: 0.4, y: 2.4, w: 1.8 },
          { id: "i", label: "index", sub: "one of 50,257", x: 3.2, y: 2.4, w: 2.4 },
          { id: "v", label: "vector", sub: "768 numbers", x: 6.8, y: 2.4, w: 2.4 },
        ],
        edges: [
          { from: "t", to: "i", label: "tokenizer" },
          { from: "i", to: "v", label: "lookup" },
        ],
      },
    },
    {
      label: "A table of rows",
      kind: "Step",
      body: [
        "Keep a 50,257 by 768 matrix and use the index to select a row. That row is the token's <strong>embedding</strong>, and the table alone is 38.6 million parameters.",
        "Multiplying a one-hot vector by this matrix picks out exactly that row, so the lookup is a matrix multiply that someone noticed could be skipped. It is an ordinary linear layer with a shortcut.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "o", label: "one-hot", sub: "50,257 long", x: 0.4, y: 2.4, w: 2.4 },
          { id: "e", label: "E", sub: "50,257 x 768", x: 3.8, y: 2.4, w: 2.4 },
          { id: "r", label: "row", sub: "768", x: 7.2, y: 2.4, w: 1.8 },
        ],
        edges: [
          { from: "o", to: "e" },
          { from: "e", to: "r", label: "38.6M parameters" },
        ],
      },
    },
    {
      label: "Direction carries meaning",
      kind: "Concept",
      body: [
        "Because the rows are trained by gradient descent, tokens that are used the same way end up near each other. Nobody arranged that; it falls out of the loss.",
        "Direction matters more than length. Two vectors pointing the same way behave alike in every layer above, whatever their magnitudes.",
      ],
      state: {
        vectors: [
          { v: [3, 1.2], label: "cat", kind: "primary" },
          { v: [2.7, 1.6], label: "dog", kind: "primary" },
          { v: [-1.5, 2.6], label: "database", kind: "secondary" },
          { v: [-1.9, 2.3], label: "schema", kind: "secondary" },
        ],
      },
    },
    {
      label: "Similarity is a dot product",
      kind: "Step",
      body: [
        "To ask how alike two embeddings are, take their dot product. Divide by both lengths and you get the cosine of the angle between them, between -1 and 1.",
        "This is the Dot Product lesson applied unchanged. Every vector database in production is computing exactly this, several million times a second.",
      ],
      state: {
        projection: { of: [3, 1], onto: [2, 2.4] },
        vectors: [
          { v: [3, 1], label: "query", kind: "primary" },
          { v: [2, 2.4], label: "document", kind: "secondary" },
        ],
      },
    },
    {
      label: "Nobody assigns the axes",
      kind: "Limit",
      body: [
        "The 768 coordinates are whatever the optimizer found convenient. Coordinate 412 does not mean plurality or formality or anything else nameable.",
        "Turn the axes and every coordinate changes while the angle between cat and dog does not. Reading an embedding means asking about directions and neighbours, never about individual numbers.",
      ],
      state: {
        vectors: [
          { v: [1, 0], label: "coordinate 1", kind: "basis" },
          { v: [0, 1], label: "coordinate 2", kind: "basis" },
          { v: [2.6, 1.5], label: "cat", kind: "primary" },
          { v: [2.2, 1.9], label: "dog", kind: "primary" },
        ],
      },
    },
    {
      label: "The famous arithmetic, honestly",
      kind: "Limit",
      body: [
        "king minus man plus woman lands near queen. The demonstration is real, and it is weaker than it is usually presented.",
        "The standard evaluation excludes the three input words from the candidate answers. Without that exclusion the nearest vector is very often king itself, because the result stays close to where it started.",
      ],
      state: {
        vectors: [
          { v: [3, 2], label: "king", kind: "secondary" },
          { v: [1.2, 2.8], label: "queen", kind: "secondary" },
          { v: [2.6, 1.3], label: "king - man + woman", kind: "result" },
        ],
      },
      note: {
        title: "Worth the caution",
        text: "Analogy results held up on curated word sets and much less well on arbitrary pairs. The geometry is suggestive, not a reasoning engine.",
      },
    },
    {
      label: "Static and contextual",
      kind: "Variation",
      body: [
        "The embedding table gives one vector per token, so bank in a river sentence and bank in a finance sentence start identical.",
        "The vectors leaving each transformer block are different: by then attention has mixed in the surrounding tokens. The table is static; everything above it is contextual.",
      ],
      state: {
        vectors: [
          { v: [2, 2], label: "bank, from the table", kind: "basis" },
          { v: [3, 0.8], label: "after context: finance", kind: "result" },
          { v: [0.6, 2.9], label: "after context: river", kind: "result" },
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Embeddings are the interface between discrete data and continuous optimization. Users, products, log templates and repositories all get the same treatment.",
        "The operational cost is a number you can compute: one million documents at 768 dimensions in fp32 is 3.1 GB of index, and every query is a dot product against all of it unless something smarter is built.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "doc A", value: 0.82 },
          { label: "doc B", value: 0.61 },
          { label: "doc C", value: 0.44, muted: true },
          { label: "doc D", value: 0.21, muted: true },
          { label: "doc E", value: 0.09, muted: true },
        ],
        yMax: 1,
        yLabel: "cosine similarity to the query",
        rule: { at: 0.5, label: "cutoff" },
      },
    },
  ],
};

export const attention: Lesson = {
  id: "attention",
  title: "Attention",
  summary: "A query, a set of keys, and a weighted average of values.",
  steps: [
    {
      label: "Which token should I read",
      kind: "Concept",
      body: [
        "In the cat sat on the mat, the representation of sat should draw heavily on cat and barely at all on the. In a different sentence the useful token sits somewhere else.",
        "A fixed weight cannot express that, because it has to be chosen before the sentence is seen. The mixing weights have to be computed from the data at run time.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "the", value: 0.17 },
          { label: "cat", value: 0.17 },
          { label: "sat", value: 0.17 },
          { label: "on", value: 0.17 },
          { label: "the.", value: 0.17 },
          { label: "mat", value: 0.17 },
        ],
        yMax: 0.6,
        yLabel: "fixed weights know nothing",
      },
    },
    {
      label: "Three projections of one vector",
      kind: "Step",
      body: [
        "Each token arrives as one vector x. Three learned matrices turn it into three others: a <strong>query</strong>, a key and a value.",
        "The query is what this token is looking for. The key is what this token offers to others looking. The value is what gets handed over if it is chosen. All three come from the same x; only the matrices differ.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "x", label: "x", x: 0.3, y: 2.4, w: 1.2 },
          { id: "q", label: "query", sub: "W_Q x", x: 2.3, y: 0.6, w: 1.7 },
          { id: "k", label: "key", sub: "W_K x", x: 2.3, y: 2.4, w: 1.7 },
          { id: "v", label: "value", sub: "W_V x", x: 2.3, y: 4.2, w: 1.7 },
          { id: "s", label: "score", sub: "q dot k", x: 5.0, y: 1.5, w: 1.7 },
          { id: "w", label: "softmax", x: 7.1, y: 1.5, w: 1.7 },
          { id: "o", label: "output", sub: "mix of values", x: 9.1, y: 3.0, w: 2.2 },
        ],
        edges: [
          { from: "x", to: "q" },
          { from: "x", to: "k" },
          { from: "x", to: "v" },
          { from: "q", to: "s" },
          { from: "k", to: "s" },
          { from: "s", to: "w" },
          { from: "w", to: "o" },
          { from: "v", to: "o" },
        ],
      },
    },
    {
      label: "Score is a dot product",
      kind: "Step",
      body: [
        "Take the query from sat and dot it with the key of every token in the sequence, including sat itself. One number per token.",
        "A dot product is large when two vectors point the same way, so a high score means this key answers that query. The six raw scores below came from 64-dimensional vectors.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "the", value: 3.2 },
          { label: "cat", value: 20.8 },
          { label: "sat", value: 15.2 },
          { label: "on", value: 5.6 },
          { label: "the.", value: 2.4 },
          { label: "mat", value: 8.8 },
        ],
        yMax: 26,
        yLabel: "raw scores for the query from sat",
      },
    },
    {
      label: "Scale, then softmax",
      kind: "Step",
      body: [
        "Divide every score by the square root of the key dimension, 8 for 64 dimensions, then apply softmax. The results are positive and sum to 1.",
        "The division is not cosmetic. The spread of a dot product grows with the dimension, and without the scaling the softmax saturates and its gradients disappear.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "the", value: 0.4 },
          { label: "cat", value: 2.6 },
          { label: "sat", value: 1.9 },
          { label: "on", value: 0.7 },
          { label: "the.", value: 0.3 },
          { label: "mat", value: 1.1 },
        ],
        yMax: 3.4,
        yLabel: "scores after dividing by 8",
      },
      facts: {
        rows: [
          ["Key dimension", "64"],
          ["Scale factor", "1 / 8"],
          ["After softmax", "sums to 1"],
        ],
      },
    },
    {
      label: "The weights, and what they do",
      kind: "Result",
      body: [
        "These six numbers are the attention weights for sat. 48% on cat, 24% on itself, 11% on mat, and very little on either instance of the.",
        "The output for sat is the value vectors added together in exactly these proportions. That weighted average is the entire operation.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "the", value: 0.05 },
          { label: "cat", value: 0.48 },
          { label: "sat", value: 0.24 },
          { label: "on", value: 0.07 },
          { label: "the.", value: 0.05 },
          { label: "mat", value: 0.11 },
        ],
        yMax: 0.6,
        yLabel: "attention weights, sum 1.00",
      },
      note: {
        title: "Nothing else happens",
        text: "No gate, no state, no recurrence. Scores from dot products, weights from softmax, output a weighted sum of values.",
      },
    },
    {
      label: "Masking",
      kind: "Variation",
      body: [
        "A model trained to predict the next token must not read tokens that come after the one it is predicting. Scores for later positions are set to negative infinity before the softmax.",
        "Softmax sends those to zero and renormalises the rest. The query from sat, at position 3, now puts 62% on cat and 31% on itself, and nothing at all on what follows.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "the", value: 0.07 },
          { label: "cat", value: 0.62 },
          { label: "sat", value: 0.31 },
          { label: "on", value: 0, muted: true },
          { label: "the.", value: 0, muted: true },
          { label: "mat", value: 0, muted: true },
        ],
        yMax: 0.8,
        yLabel: "causal weights, sum 1.00",
      },
    },
    {
      label: "Several at once",
      kind: "Variation",
      body: [
        "One set of weights can express one kind of relation. Run 12 independent copies, each with its own query, key and value matrices projecting down to 64 dimensions.",
        "12 heads times 64 dimensions is 768, the model width. The 12 outputs are concatenated back to 768 and passed through one more matrix. Each head can specialise, and some clearly do.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "h1", value: 0.48 },
          { label: "h2", value: 0.12 },
          { label: "h3", value: 0.71 },
          { label: "h4", value: 0.09 },
          { label: "h5", value: 0.33 },
          { label: "h6", value: 0.55 },
        ],
        yMax: 1,
        yLabel: "weight on cat, by head",
      },
    },
    {
      label: "What it costs",
      kind: "Cost",
      body: [
        "Every token scores against every token, so the score matrix is n by n. At 2,048 tokens and 12 heads that is 50.3 million scores per layer, 101 MB at fp16, and 1.2 GB across 12 layers.",
        "Doubling the context quadruples it. That is the price of the thing that makes attention work: the mixing weights are read off the data rather than stored in the parameters.",
      ],
      state: {
        kind: "graph",
        f: (n: number) => (n * n) / 1000,
        domain: [0, 100],
        yRange: [0, 12],
        points: [
          { x: 50, label: "2.5" },
          { x: 100, label: "10" },
        ],
        xLabel: "sequence length",
        yLabel: "score matrix size",
      },
    },
  ],
};

export const transformers: Lesson = {
  id: "transformers",
  title: "Transformers",
  summary: "Attention, an MLP and two residual connections, repeated twelve times.",
  steps: [
    {
      label: "The block",
      kind: "Concept",
      body: [
        "A transformer block has two sub-layers. The first is attention, which moves information between tokens. The second is an MLP, which works on each token on its own.",
        "Each sub-layer is wrapped the same way: normalize, apply, add the input back. Here is the first half.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "x", label: "x", x: 0.3, y: 2.6, w: 1.4 },
          { id: "n", label: "Norm", x: 2.5, y: 1.1, w: 1.7 },
          { id: "a", label: "Attention", sub: "across tokens", x: 4.8, y: 1.1, w: 2.2 },
          { id: "p", label: "+", x: 7.5, y: 2.6, w: 1.2 },
          { id: "y", label: "to MLP", x: 9.2, y: 2.6, w: 1.8 },
        ],
        edges: [
          { from: "x", to: "n" },
          { from: "n", to: "a" },
          { from: "a", to: "p" },
          { from: "x", to: "p", label: "residual", dashed: true },
          { from: "p", to: "y" },
        ],
      },
    },
    {
      label: "The second half",
      kind: "Step",
      body: [
        "The MLP is two dense layers with a bend between them, applied to every position separately with the same weights. For width 768 the hidden layer is 3,072, four times wider.",
        "Attention decides what each position should know. The MLP decides what to do with it. Neither can do the other's job.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "x", label: "from attn", x: 0.2, y: 2.6, w: 1.8 },
          { id: "n", label: "Norm", x: 2.6, y: 1.1, w: 1.6 },
          { id: "m", label: "MLP", sub: "768 - 3072 - 768", x: 4.8, y: 1.1, w: 2.6 },
          { id: "p", label: "+", x: 7.9, y: 2.6, w: 1.2 },
          { id: "y", label: "out", x: 9.5, y: 2.6, w: 1.4 },
        ],
        edges: [
          { from: "x", to: "n" },
          { from: "n", to: "m" },
          { from: "m", to: "p" },
          { from: "x", to: "p", label: "residual", dashed: true },
          { from: "p", to: "y" },
        ],
      },
    },
    {
      label: "The residual stream",
      kind: "Concept",
      body: [
        "Because every sub-layer adds to its input rather than replacing it, there is one vector per token running the full height of the model, 768 wide from the first block to the last.",
        "Each sub-layer reads that vector, computes something and adds the result back. The <strong>residual stream</strong> is the only channel through which anything travels.",
      ],
      state: {
        kind: "network",
        layers: [6, 6, 6, 6],
        layerLabels: ["embed", "block 1", "block 2", "block 3"],
        dimEdges: true,
      },
    },
    {
      label: "Position has to be added",
      kind: "Step",
      body: [
        "Attention computes a dot product between every pair of tokens. Shuffle the input and the outputs shuffle with it: the operation has no notion of order.",
        "Position is supplied separately. The original paper used fixed sinusoids, GPT-2 learned a position embedding per slot, and Llama rotates the query and key vectors by an angle that depends on position.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "t", label: "token", sub: "embedding", x: 0.5, y: 1.0, w: 2.2 },
          { id: "p", label: "position", sub: "sinusoid, learned or RoPE", x: 0.5, y: 3.4, w: 3.4 },
          { id: "a", label: "+", x: 5.4, y: 2.2, w: 1.2 },
          { id: "b", label: "block 1", x: 7.4, y: 2.2, w: 2.0 },
        ],
        edges: [
          { from: "t", to: "a" },
          { from: "p", to: "a" },
          { from: "a", to: "b" },
        ],
      },
    },
    {
      label: "Stack it",
      kind: "Step",
      body: [
        "Twelve identical blocks, each with its own weights. Tokens in at the bottom, a vector per position out at the top, one more matrix to turn each into logits over the vocabulary.",
        "GPT-2 small is exactly this: 12 blocks, width 768, 12 heads, context 1,024, 124 million parameters. The largest models today differ in those four numbers and very little else.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "t", label: "tokens", x: 0.2, y: 2.4, w: 1.5 },
          { id: "b1", label: "block 1", x: 2.0, y: 2.4, w: 1.5 },
          { id: "b2", label: "block 2", x: 3.8, y: 2.4, w: 1.5 },
          { id: "d", label: "...", x: 5.6, y: 2.4, w: 1.1, dashed: true },
          { id: "b12", label: "block 12", x: 7.0, y: 2.4, w: 1.7 },
          { id: "lg", label: "logits", x: 9.0, y: 2.4, w: 1.6 },
        ],
        edges: [
          { from: "t", to: "b1" },
          { from: "b1", to: "b2" },
          { from: "b2", to: "d" },
          { from: "d", to: "b12" },
          { from: "b12", to: "lg" },
        ],
      },
    },
    {
      label: "Where the parameters go",
      kind: "Cost",
      body: [
        "Per block, attention holds four 768 by 768 matrices, 2.36 million parameters. The MLP holds two 768 by 3,072 matrices, 4.72 million. The MLP is two thirds of every block.",
        "Across 12 blocks that is 28.3 million for attention and 56.6 million for the MLPs, with 38.6 million more in the embedding table. Attention gets the attention; the MLPs hold the parameters.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "embeddings", value: 38.6 },
          { label: "attention", value: 28.3 },
          { label: "MLPs", value: 56.6 },
        ],
        yMax: 70,
        yLabel: "millions of parameters",
      },
      facts: {
        rows: [
          ["Forward FLOPs", "~2 per parameter per token"],
          ["Training FLOPs", "~6 per parameter per token"],
          ["KV cache at fp16", "36.9 KB per token"],
        ],
      },
    },
    {
      label: "What this leaves out",
      kind: "Limit",
      body: [
        "Dropout, weight tying between the embedding table and the output head, the encoder-decoder form from the original paper, mixture-of-experts MLPs, grouped-query attention and every long-context scheme.",
        "Also that whether the norm sits before or after a sub-layer changes how trainable a deep stack is, and that nothing here touches the training data, which is where most of the quality comes from.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "a", label: "covered", sub: "attention, MLP, norm", x: 0.5, y: 1.0, w: 3.2 },
          {
            id: "b",
            label: "left out",
            sub: "MoE, GQA, long context",
            x: 0.5,
            y: 3.2,
            w: 3.2,
            dashed: true,
          },
          { id: "c", label: "the architecture", x: 5.4, y: 1.0, w: 2.8 },
          {
            id: "d",
            label: "the data",
            sub: "most of the quality",
            x: 5.4,
            y: 3.2,
            w: 2.8,
            dashed: true,
          },
        ],
        edges: [
          { from: "a", to: "c" },
          { from: "b", to: "d", dashed: true },
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Nothing in this block is new. It is dot products, matrix multiplies, a softmax, a bend and an addition, all of it from the earlier lessons.",
        "What the architecture contributes is that every one of those parts is differentiable and parallel over the sequence, so the whole thing scales by adding hardware. That property, not any single idea, is what the last decade bought.",
      ],
      state: {
        kind: "network",
        layers: [6, 6, 6, 6, 6],
        layerLabels: ["tokens", "block", "block", "block", "logits"],
        dimEdges: true,
      },
    },
  ],
};
