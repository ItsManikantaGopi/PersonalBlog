import type { Lesson } from "./types";

export const theNeuron: Lesson = {
  id: "the-neuron",
  title: "The Neuron",
  summary: "A weighted vote: a row of weights, a bias, and a bend.",
  steps: [
    {
      label: "Many in, one out",
      kind: "Concept",
      body: [
        "Deciding whether to take a flat, you weigh the rent, the commute, the light and the noise, and come out with one answer. Some of them count more than others.",
        "A <strong>neuron</strong> is that decision written down: several numbers in, exactly one number out. Only the edges arriving at this unit are drawn, and everything it does happens along them.",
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
        "Every edge carries a number saying how much that input counts, and which way. A negative number counts against.",
        "Multiply each input by the number on its edge, then add. The four products are 0.7, -0.6, -1.6 and 0.6, so the total is -0.9. Two came out negative, one from a negative input and one from a negative weight.",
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
        weights: [[[1.4, 0.5, -0.8, 2.0]]],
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
        "Multiply matching entries and add: that is the dot product from the Linear Algebra track, and it is largest when two lists of numbers rise and fall together.",
        "So the weights are a direction the neuron cares about, and the total says how closely the input points that way. At right angles the total is zero.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "w, the weights", kind: "basis", role: "compare" },
          { v: [2.8, 1.2], label: "x, aligned: large score", kind: "result", role: "subject" },
          { v: [-1, 2], label: "x, orthogonal: score 0", kind: "ghost", role: "muted" },
        ],
      },
    },
    {
      label: "The bias",
      kind: "Step",
      body: [
        "One more number is added that no input touches: the <strong>bias</strong>. Here it is 1.5, which lifts the total from -0.9 to 0.6.",
        "The weights set which direction counts. The bias sets how much evidence is needed before the neuron responds at all.",
      ],
      state: {
        kind: "network",
        layers: [4, 1],
        layerLabels: ["inputs", "neuron"],
        active: [[1, 0]],
        focus: [1, 0],
        weights: [[[1.4, 0.5, -0.8, 2.0]]],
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
        "The total so far passes through one fixed rule that is not a straight line. The common choice is ReLU: negative in gives zero out, positive in passes through unchanged.",
        "0.6 is positive, so it survives as 0.6. Had the bias been 0.5 instead of 1.5, the total would have been -0.4 and the neuron would have said nothing.",
      ],
      state: {
        kind: "graph",
        f: (x: number) => Math.max(0, x),
        domain: [-3, 3],
        yRange: [-1, 3],
        points: [{ x: 0.6, label: "0.6", role: "subject" }],
        xLabel: "pre-activation",
        yLabel: "output",
      },
    },
    {
      label: "One neuron is one row",
      kind: "Result",
      body: [
        "Write the four weights side by side and you have a row of four numbers. The neuron's output is that row dotted with the input, plus a bias, then bent.",
        "Three neurons are three such rows stacked, which is a 3 by 4 matrix: three rows of four numbers. The next lesson is that sentence, worked out.",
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
        "The inputs where the total comes out exactly zero form a straight line, square on to the weight vector and slid along by the bias. On one side the neuron fires, on the other it is silent.",
        "One neuron is one straight cut through the possibilities. That is the whole of its decision-making power.",
      ],
      state: {
        span: [[-1, 2]],
        vectors: [
          { v: [2, 1], label: "w", kind: "basis", role: "compare" },
          { v: [2.4, 2], label: "fires", kind: "result", role: "subject" },
          { v: [-2, 0.5], label: "silent", kind: "ghost", role: "muted" },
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
  practice: [
    {
      concept: "The weighted sum",
      worked: {
        ask: "Inputs <strong>[2, -1, 3]</strong> arrive on edges with weights <strong>[0.5, 2, -1]</strong>. What total reaches the neuron, before any bias?",
        figure: {
          kind: "network",
          layers: [3, 1],
          layerLabels: ["inputs", "neuron"],
          focus: [1, 0],
          weights: [[[0.5, 2, -1]]],
        },
        solution: [
          "Each edge multiplies its own input, so take them one pair at a time.",
          "0.5 x 2 = 1.",
          "2 x (-1) = -2.",
          "(-1) x 3 = -3.",
          "Add the three products: 1 - 2 - 3 = -4.",
        ],
        answer: "-4",
      },
      practice: [
        {
          ask: "Inputs <strong>[1, 4]</strong>, weights <strong>[2, -0.5]</strong>. What is the total?",
          hint: "Two products, then one addition. Watch the sign on the second weight.",
          solution: ["2 x 1 = 2.", "(-0.5) x 4 = -2.", "2 - 2 = 0."],
          answer: "0",
        },
        {
          ask: "Inputs <strong>[-2, 0, 5]</strong>, weights <strong>[1, 3, 0.5]</strong>. What is the total?",
          hint: "One of the inputs is zero, so one of the products takes no work at all.",
          solution: [
            "1 x (-2) = -2.",
            "3 x 0 = 0. A zero input contributes nothing whatever its weight.",
            "0.5 x 5 = 2.5.",
            "-2 + 0 + 2.5 = 0.5.",
          ],
          answer: "0.5",
        },
        {
          ask: "A neuron has weights <strong>[0.5, -1]</strong> and the total comes out as <strong>1</strong>. The first input was <strong>4</strong>. What was the second?",
          hint: "Work out what the first edge contributed, then ask what is left for the second.",
          solution: [
            "The first edge contributed 0.5 x 4 = 2.",
            "The two products must add to 1, so the second product is 1 - 2 = -1.",
            "That product is -1 times the input, so the input is 1.",
          ],
          answer: "1",
        },
        {
          ask: "True or false: an edge with weight <strong>10</strong> always matters more than an edge with weight <strong>0.1</strong>.",
          hint: "A weight never acts alone. What is it multiplied by?",
          solution: [
            "The edge contributes weight times input, not weight on its own.",
            "An input of 0 on the heavy edge contributes 0, while an input of 100 on the light edge contributes 10.",
            "So the weight says how much an input counts, not how much it contributes.",
          ],
          answer: "False",
        },
      ],
    },
    {
      concept: "Adding the bias",
      worked: {
        ask: "Inputs <strong>[1, 2]</strong>, weights <strong>[1.5, -0.5]</strong>, bias <strong>0.5</strong>. What is the pre-activation?",
        solution: [
          "Do the weighted sum first, because the bias is added once at the end and no input touches it.",
          "1.5 x 1 = 1.5 and (-0.5) x 2 = -1, so the sum is 0.5.",
          "Add the bias: 0.5 + 0.5 = 1.0.",
        ],
        answer: "1.0",
      },
      practice: [
        {
          ask: "Inputs <strong>[3, -1]</strong>, weights <strong>[0.5, 2]</strong>, bias <strong>1</strong>. What is the pre-activation?",
          hint: "Sum first, bias last.",
          solution: ["0.5 x 3 = 1.5 and 2 x (-1) = -2, so the sum is -0.5.", "-0.5 + 1 = 0.5."],
          answer: "0.5",
        },
        {
          ask: "The weighted sum for an input is <strong>-2.4</strong>. What bias puts the pre-activation exactly at zero?",
          hint: "You need a number that cancels -2.4.",
          solution: [
            "The pre-activation is sum + bias, so you want -2.4 + b = 0.",
            "b = 2.4. This is the input sitting exactly on the neuron's cut.",
          ],
          answer: "b = 2.4",
        },
        {
          ask: "The weighted sum is <strong>-3.2</strong>. What is the smallest <em>whole number</em> bias that makes the pre-activation positive?",
          hint: "Find the bias that reaches zero first, then step up to the next whole number.",
          solution: [
            "The pre-activation is -3.2 + b, and you want it above zero.",
            "b must be greater than 3.2.",
            "The smallest whole number above 3.2 is 4.",
          ],
          answer: "b = 4",
        },
        {
          ask: "True or false: raising the bias makes a neuron easier to fire.",
          hint: "The bias is added to every total, whatever the input was.",
          solution: [
            "The bias shifts every pre-activation by the same amount, for every input.",
            "A larger bias means less has to come from the weighted sum before the total clears zero.",
            "So the weights set which direction counts and the bias sets how much evidence is needed.",
          ],
          answer: "True",
        },
      ],
    },
    {
      concept: "Through the bend",
      worked: {
        ask: "Inputs <strong>[1, 3]</strong>, weights <strong>[2, -1]</strong>, bias <strong>0.5</strong>, then ReLU. What does the neuron output?",
        solution: [
          "Weighted sum: 2 x 1 = 2 and (-1) x 3 = -3, so the sum is -1.",
          "Add the bias: -1 + 0.5 = -0.5.",
          "ReLU passes positives through and sends everything negative to zero.",
          "-0.5 is negative, so the neuron says nothing.",
        ],
        answer: "0",
      },
      practice: [
        {
          ask: "Inputs <strong>[2, 2, -1]</strong>, weights <strong>[0.5, 0.5, 0.5]</strong>, bias <strong>-1</strong>, then ReLU.",
          hint: "Get the pre-activation first. Only then ask what ReLU does to it.",
          solution: [
            "Sum: 1 + 1 - 0.5 = 1.5.",
            "Add the bias: 1.5 - 1 = 0.5.",
            "0.5 is positive, so ReLU passes it through unchanged.",
          ],
          answer: "0.5",
        },
        {
          ask: "Inputs <strong>[3, 1]</strong>, weights <strong>[-1, 2]</strong>, bias <strong>0</strong>, then ReLU.",
          hint: "A bias of zero still has to be added. It just adds nothing.",
          solution: ["Sum: -3 + 2 = -1.", "Bias 0 leaves it at -1.", "ReLU of a negative is 0."],
          answer: "0",
        },
        {
          ask: "A ReLU neuron outputs <strong>0</strong>. What can you say about its pre-activation, and what can you not say?",
          hint: "How many different inputs to ReLU give an output of zero?",
          solution: [
            "ReLU outputs zero for every pre-activation at or below zero.",
            "So you know the pre-activation was not positive.",
            "You cannot recover its value: -0.01 and -500 both come out as 0. The bend has thrown that away.",
          ],
          answer: "Pre-activation was 0 or negative; its exact value is unrecoverable",
        },
      ],
    },
    {
      concept: "Counting a neuron's parameters",
      worked: {
        ask: "A neuron takes <strong>6</strong> inputs. How many numbers have to be learned for it? And for a row of <strong>4</strong> such neurons?",
        solution: [
          "One weight per incoming edge: 6.",
          "One bias for the neuron itself: 1. That is 7 for one neuron.",
          "Four neurons each have their own weights and their own bias, so nothing is shared.",
          "4 x 6 = 24 weights, plus 4 biases.",
        ],
        answer: "7 for one neuron; 28 for four",
      },
      practice: [
        {
          ask: "Ten inputs feed <strong>3</strong> neurons. How many parameters?",
          hint: "Weights are one per edge, and every neuron sees every input.",
          solution: ["Weights: 3 x 10 = 30.", "Biases: one each, so 3.", "30 + 3 = 33."],
          answer: "33",
        },
        {
          ask: "A row of <strong>7</strong> neurons holds <strong>63</strong> parameters in total. How many inputs does it take?",
          hint: "Write the count as an expression in the unknown input width, then solve.",
          solution: [
            "With n inputs the row holds 7n weights and 7 biases.",
            "7n + 7 = 63, so 7n = 56.",
            "n = 8.",
          ],
          answer: "8 inputs",
        },
        {
          ask: "Which holds more parameters: <strong>100</strong> inputs into <strong>2</strong> neurons, or <strong>2</strong> inputs into <strong>100</strong> neurons?",
          hint: "The weight counts match. The thing that breaks the tie is the biases.",
          solution: [
            "First: 2 x 100 = 200 weights, 2 biases, 202 in total.",
            "Second: 100 x 2 = 200 weights, 100 biases, 300 in total.",
            "The weight matrices are the same size either way. Only the output side gets a bias, so the wide output wins.",
          ],
          answer: "The second, 300 against 202",
        },
      ],
    },
    {
      concept: "One straight cut",
      worked: {
        ask: "Set weights and a bias for a two-input neuron that fires only when <strong>both</strong> inputs are 1. Inputs are 0 or 1, and the neuron fires when the pre-activation is above zero.",
        solution: [
          "Try w = [1, 1] and b = -1.5, then check all four cases.",
          "[0, 0]: 0 - 1.5 = -1.5, silent.",
          "[1, 0]: 1 - 1.5 = -0.5, silent. [0, 1] is the same by symmetry.",
          "[1, 1]: 2 - 1.5 = 0.5, fires.",
          "The bias is the threshold: it demands more than one input's worth of evidence.",
        ],
        answer: "w = [1, 1], b = -1.5",
      },
      practice: [
        {
          ask: "Now set weights and a bias that fire when <strong>at least one</strong> input is 1.",
          hint: "The weights can stay. Only the amount of evidence you demand has to change.",
          solution: [
            "Keep w = [1, 1] and raise the bias to -0.5.",
            "[0, 0]: -0.5, silent.",
            "[1, 0] and [0, 1]: 0.5, fires.",
            "[1, 1]: 1.5, fires.",
          ],
          answer: "w = [1, 1], b = -0.5",
        },
        {
          ask: "Set a weight and a bias for a one-input neuron that fires when the input is <strong>0</strong> and stays silent when it is <strong>1</strong>.",
          hint: "You want the input to count against the neuron, so give it a negative weight.",
          solution: [
            "Try w = -1 and b = 0.5.",
            "Input 0: 0 + 0.5 = 0.5, fires.",
            "Input 1: -1 + 0.5 = -0.5, silent.",
          ],
          answer: "w = -1, b = 0.5",
        },
        {
          ask: "Show that no two-input neuron fires on <strong>[1, 0]</strong> and <strong>[0, 1]</strong> while staying silent on <strong>[0, 0]</strong> and <strong>[1, 1]</strong>.",
          hint: "Write the four conditions as inequalities in w1, w2 and b, then add two of them together.",
          solution: [
            "Silent on [0, 0] means b &le; 0.",
            "Fires on [1, 0] and [0, 1] means w1 + b &gt; 0 and w2 + b &gt; 0.",
            "Add those two: w1 + w2 + 2b &gt; 0.",
            "Silent on [1, 1] means w1 + w2 + b &le; 0, so w1 + w2 &le; -b.",
            "Substitute: w1 + w2 + 2b &le; -b + 2b = b &le; 0. That contradicts the line above.",
            "No choice of weights works, because one neuron draws one straight cut and this pattern needs two.",
          ],
          answer: "Impossible: the four points cannot be split by one straight line",
        },
      ],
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
        "Hand the same four numbers to three neurons at once. Each has its own weights and its own bias, the way three people scoring the same form can each use a different points system.",
        "Four numbers in, three numbers out. The three never look at each other.",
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
        "Each neuron contributed one row of four weights. Stack the three rows and you have a 3 by 4 matrix: three rows, four columns, one number in every cell.",
        "Row 1 is the first neuron's weights, row 2 the second's, row 3 the third's. Nothing has been added or lost, only written differently.",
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
        "Doing all three dot products at once is exactly what matrix times vector means. The layer computes <strong>Wx + b</strong>, then bends each of the three results.",
        "The Linear Algebra track read matrix times vector as scaling the columns and adding them up. Reading it row by row gives one dot product per output. Same three numbers.",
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
        "Pick 4096 outputs for 1024 inputs and the layer holds 4,194,304 weights plus 4,096 biases. The shape alone fixes the parameter count.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "x", label: "x", sub: "1024", x: 0.3, y: 2.4, w: 1.6, role: "muted" },
          { id: "w", label: "W", sub: "4096 x 1024", x: 3.0, y: 2.4, w: 2.6, role: "subject" },
          { id: "y", label: "Wx + b", sub: "4096", x: 6.7, y: 2.4, w: 2.2, role: "muted" },
        ],
        edges: [
          { from: "x", to: "w" },
          { from: "w", to: "y", label: "4.19M weights", role: "subject" },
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
        "Chain layers: the output of one is the input of the next. Width is how many neurons a layer holds; depth is how many layers the chain holds.",
        "A 4-6-6-3 network has 4 x 6 + 6 x 6 + 6 x 3 weights and 15 biases: 93 parameters. The same two words describe a model a billion times larger.",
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
        "Leave out the bend and two layers compute B(Ax), which is the same as (BA)x. The Matrix Multiplication lesson showed that BA is itself one matrix.",
        "Ten plain linear layers have the power of one. Depth pays only once something that is not a straight line sits between the matrices.",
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
        "A dense layer is one call to a matrix-multiply routine. Feed it 32 inputs at once and matrix times vector becomes matrix times matrix, which is where a GPU earns its keep.",
        "Batching does not reduce the arithmetic. It raises the ratio of arithmetic to memory traffic, because the weights are read once and used 32 times.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "batch 1", value: 1, role: "compare" },
          { label: "batch 8", value: 8 },
          { label: "batch 32", value: 32, role: "subject" },
          { label: "batch 128", value: 128 },
        ],
        yLabel: "uses per weight read",
      },
    },
  ],
  practice: [
    {
      concept: "Stack the rows",
      worked: {
        ask: "A layer takes <strong>4</strong> inputs and holds <strong>3</strong> neurons. What shape is its weight matrix W, how long is the bias vector b, and how many numbers have to be learned?",
        figure: {
          kind: "network",
          layers: [4, 3],
          layerLabels: ["4 inputs", "3 rows"],
          focus: [1, 1],
        },
        solution: [
          "Each neuron contributes one row, and a row carries one weight per input, so start by counting rows and columns separately.",
          "Three neurons give three rows. Four inputs give four columns. W is 3 by 4.",
          "Weights: 3 x 4 = 12.",
          "One bias per neuron and none per input, so b holds 3 numbers.",
          "12 + 3 = 15.",
        ],
        answer: "W is 3 x 4, b has 3 entries, 15 parameters",
      },
      practice: [
        {
          ask: "A layer takes <strong>5</strong> inputs and holds <strong>2</strong> neurons. Shape of W, length of b, parameters in total?",
          hint: "Rows count the neurons, columns count the inputs. Never the other way round.",
          solution: [
            "Two rows, five columns: W is 2 by 5.",
            "2 x 5 = 10 weights.",
            "One bias each: 2.",
            "10 + 2 = 12.",
          ],
          answer: "W is 2 x 5, b has 2 entries, 12 parameters",
        },
        {
          ask: "A layer's weight matrix is <strong>6 rows by 10 columns</strong>. How many numbers does it take in, how many does it put out, and how many parameters does it hold?",
          hint: "Read the shape backwards: you are given W and asked for the layer.",
          solution: [
            "Ten columns means ten weights per row, one for each incoming number: 10 inputs.",
            "Six rows means six neurons: 6 outputs.",
            "Weights: 6 x 10 = 60. Biases: 6.",
            "60 + 6 = 66.",
          ],
          answer: "10 in, 6 out, 66 parameters",
        },
        {
          ask: "A layer has a <strong>4 by 7</strong> weight matrix. Which of its numbers decide the <em>third</em> output, and which have no say in it at all?",
          hint: "Ask which row produced that output, and what the other rows were doing.",
          solution: [
            "Output three is row three dotted with the input, plus the third bias.",
            "So it uses 7 weights and 1 bias: 8 of the layer's numbers.",
            "The other three rows and their biases take no part. The outputs never look at each other.",
          ],
          answer: "Row 3 (7 weights) and bias 3; the other 21 weights and 3 biases play no part",
        },
      ],
    },
    {
      concept: "Width and depth",
      worked: {
        ask: "Count the parameters of a <strong>3 - 4 - 4 - 2</strong> network: how many weights, how many biases, how many numbers in all?",
        figure: {
          kind: "network",
          layers: [3, 4, 4, 2],
          layerLabels: ["3", "4", "4", "2"],
        },
        solution: [
          "Three arrows means three layers, so take them one at a time and add up at the end.",
          "Layer 1 goes 3 to 4: 4 x 3 = 12 weights, and 4 biases.",
          "Layer 2 goes 4 to 4: 4 x 4 = 16 weights, and 4 biases.",
          "Layer 3 goes 4 to 2: 2 x 4 = 8 weights, and 2 biases.",
          "Weights: 12 + 16 + 8 = 36.",
          "Biases: 4 + 4 + 2 = 10.",
          "36 + 10 = 46.",
        ],
        answer: "36 weights, 10 biases, 46 parameters",
      },
      practice: [
        {
          ask: "Count the parameters of a <strong>4 - 6 - 6 - 3</strong> network.",
          hint: "One layer per arrow. The biases belong to the layer an arrow lands on.",
          solution: [
            "Layer 1: 6 x 4 = 24 weights, 6 biases.",
            "Layer 2: 6 x 6 = 36 weights, 6 biases.",
            "Layer 3: 3 x 6 = 18 weights, 3 biases.",
            "Weights: 24 + 36 + 18 = 78. Biases: 6 + 6 + 3 = 15.",
            "78 + 15 = 93.",
          ],
          answer: "78 weights, 15 biases, 93 parameters",
        },
        {
          ask: "A network <strong>10 - h - 1</strong> holds <strong>49</strong> parameters. What is h?",
          hint: "Write the count as an expression in h first. Both layers contribute, and so do both sets of biases.",
          solution: [
            "First layer: h x 10 = 10h weights, and h biases.",
            "Second layer: 1 x h = h weights, and 1 bias.",
            "Total: 10h + h + h + 1 = 12h + 1.",
            "12h + 1 = 49, so 12h = 48.",
            "h = 4.",
          ],
          answer: "h = 4",
        },
        {
          ask: "Widen the hidden layer of a <strong>3 - 4 - 2</strong> network to <strong>3 - 8 - 2</strong>. How many parameters does that add?",
          hint: "Count both networks in full, then subtract. The input and output widths have not moved.",
          solution: [
            "Before: 4 x 3 = 12 and 2 x 4 = 8, so 20 weights; biases 4 + 2 = 6; total 26.",
            "After: 8 x 3 = 24 and 2 x 8 = 16, so 40 weights; biases 8 + 2 = 10; total 50.",
            "50 - 26 = 24.",
            "Doubling the width did not double the count, because the input and output widths are fixed by the data.",
          ],
          answer: "24 more parameters, 26 becoming 50",
        },
      ],
    },
    {
      concept: "Shape is the design",
      worked: {
        ask: "A layer takes <strong>1,024</strong> numbers and produces <strong>4,096</strong>. How many weights is that, and how many bytes do they occupy at fp16, two bytes each?",
        solution: [
          "The output width sets the rows and the input width sets the columns, so W is 4096 by 1024.",
          "4096 x 1024 = 4194304 weights.",
          "At two bytes each: 4194304 x 2 = 8388608 bytes.",
          "A megabyte here is a million bytes, so that is about 8.4 MB for one layer.",
        ],
        answer: "4,194,304 weights, about 8.4 MB at fp16",
      },
      practice: [
        {
          ask: "A layer takes <strong>200</strong> inputs to <strong>50</strong> outputs. How many weights, and how many parameters in total?",
          hint: "Weights are one per edge, and every input reaches every output.",
          solution: [
            "50 x 200 = 10000 weights.",
            "One bias per output: 50.",
            "10000 + 50 = 10050.",
          ],
          answer: "10,000 weights, 10,050 parameters",
        },
        {
          ask: "A layer's W is <strong>7 by 3</strong>, and a vector of <strong>7</strong> numbers arrives. What goes wrong, and what width of input did this layer want?",
          hint: "Which of the two numbers in the shape counts the inputs?",
          solution: [
            "Each row has 3 entries, so each dot product needs 3 numbers to pair with.",
            "Seven numbers arrived and there is nothing to multiply four of them by, so the layer cannot run.",
            "This W maps 3 numbers to 7, not 7 to 3. The shape is read rows-by-columns, outputs by inputs.",
          ],
          answer: "Mismatch: W expects 3 inputs and produces 7",
        },
        {
          ask: "An input of <strong>4</strong> numbers passes through W1 of shape <strong>6 by 4</strong>, then W2 of shape <strong>2 by 6</strong>. What comes out, and how many parameters do the two layers hold?",
          hint: "Follow the widths along the chain: each layer's output width has to match the next one's column count.",
          solution: [
            "W1 turns 4 numbers into 6. W2 takes those 6 and turns them into 2, so the chain fits.",
            "Layer 1: 6 x 4 = 24 weights and 6 biases.",
            "Layer 2: 2 x 6 = 12 weights and 2 biases.",
            "24 + 6 + 12 + 2 = 44.",
          ],
          answer: "2 numbers out, 44 parameters",
        },
      ],
    },
    {
      concept: "Stacking alone buys nothing",
      worked: {
        ask: "Two layers with no bend between them, <strong>4 - 3 - 2</strong>. How many parameters does the pair hold, and what single layer computes the same function?",
        solution: [
          "Layer 1 is A of shape 3 by 4 with bias a: 3 x 4 = 12 weights and 3 biases.",
          "Layer 2 is B of shape 2 by 3 with bias b: 2 x 3 = 6 weights and 2 biases.",
          "12 + 3 + 6 + 2 = 23 parameters.",
          "Write what the pair computes: y = B(Ax + a) + b, which expands to (BA)x + (Ba + b).",
          "BA is 2 by 3 times 3 by 4, so it is 2 by 4, and Ba + b is a vector of 2.",
          "That is exactly one layer from 4 to 2: 2 x 4 = 8 weights and 2 biases, 10 parameters.",
        ],
        answer: "23 parameters, and a single 4 to 2 layer (10 parameters) does the same job",
      },
      practice: [
        {
          ask: "A stack <strong>10 - 10 - 10 - 10</strong> with no bends anywhere. How many parameters, and how many does the single layer that replaces it hold?",
          hint: "Count the stack first. Then ask what shape the product of three 10 by 10 matrices is.",
          solution: [
            "Each layer: 10 x 10 = 100 weights and 10 biases.",
            "Three layers: 3 x 100 = 300 weights and 3 x 10 = 30 biases, so 330 parameters.",
            "The three matrices multiply into one 10 by 10 matrix, and the three biases fold into one bias of 10.",
            "That replacement holds 100 + 10 = 110 parameters.",
            "220 parameters bought nothing at all.",
          ],
          answer: "330, against 110 for the single layer that matches it",
        },
        {
          ask: "A linear <strong>3 - 5 - 1</strong> stack, no bend. What shape is the single matrix that replaces it, and how many parameters does each version hold?",
          hint: "The replacement has to take 3 numbers in and give 1 out, whatever happened in the middle.",
          solution: [
            "Stack: 5 x 3 = 15 weights and 5 biases, then 1 x 5 = 5 weights and 1 bias.",
            "15 + 5 + 5 + 1 = 26 parameters.",
            "The product is 1 by 5 times 5 by 3, which is 1 by 3.",
            "That single layer holds 1 x 3 = 3 weights and 1 bias: 4 parameters.",
          ],
          answer: "A 1 by 3 matrix: 26 parameters collapse to 4",
        },
        {
          ask: "A colleague adds a fifth linear layer to a four-layer stack with no activations and reports that the model can now fit more. In one line, say what is wrong.",
          hint: "What does the product of five matrices look like?",
          solution: [
            "Five matrices multiply into one matrix, and five biases fold into one bias.",
            "Whatever the five layers can compute, some single layer of the same input and output width can compute too.",
            "The change added parameters and training time, and not one new function.",
          ],
          answer: "Nothing was gained: the five layers fold into one",
        },
      ],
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
        "Set one tap to pass half the flow and the next to halve it again: one tap passing a quarter. A chain of taps is still one tap.",
        "Two linear layers are the same. The grid comes out stretched and turned, never curved. Something that is not a matrix has to go between them, and that is the <strong>activation function</strong>.",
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
        "ReLU is a one-way valve. Negative in, nothing out. Positive in, through unchanged. One comparison and one select, with no exponentials anywhere.",
        "It has a corner at zero and no upper limit, and neither turns out to matter. ReLU is the default for anything that is not a transformer.",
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
        "The sigmoid squeezes every number, however large, into the gap between 0 and 1 without ever quite reaching either end. It crosses 0.5 at zero.",
        "That range makes it right for a probability at the output of a yes-or-no classifier. It was once the default inside networks too, and that turned out to be a mistake.",
      ],
      state: {
        kind: "graph",
        f: (x: number) => 1 / (1 + Math.exp(-x)),
        domain: [-8, 8],
        yRange: [-0.2, 1.2],
        points: [{ x: 0, label: "0.5", role: "subject" }],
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
        "Turn a tap that is already nearly full open and almost nothing changes. The sigmoid does that at both ends.",
        "The curve here is the sigmoid's slope, not its value. It peaks at 0.25 and falls away fast. At x = 6 it is 0.0025: still responding, a hundred times more weakly than at the centre. The curve has <strong>saturated</strong>.",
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
        points: [{ x: 0, label: "0.25", role: "subject" }],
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
        "Backpropagation multiplies one slope per layer along the chain. For a sigmoid those slopes are at most 0.25, and usually far less.",
        "Ten sigmoid layers, every one of them at its best, give 0.25 to the tenth power: 0.00000095. The gradient reaching the first layer is noise.",
      ],
      state: {
        kind: "graph",
        f: (x: number) => Math.pow(0.25, x),
        domain: [1, 10],
        yRange: [0, 0.26],
        points: [
          { x: 1, label: "0.25", role: "compare" },
          { x: 5, label: "0.001", role: "bad" },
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
        "A neuron whose total is negative for every input in the data receives a zero gradient forever and can never recover. In a badly initialised network this can claim a large fraction of the units.",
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
        "Current models use smooth near-ReLUs. SiLU is x times sigmoid(x); GELU is close to it. Both are nearly ReLU for large positive x, dip a little below zero, and have no corner anywhere.",
        "The gain over ReLU is real but small. Over sigmoid it is the difference between a network that trains at 50 layers and one that does not.",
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
  practice: [
    {
      concept: "Without a bend",
      worked: {
        ask: "Layer one multiplies by <strong>A = [1 2; 0 1]</strong>, layer two by <strong>B = [3 0; 1 1]</strong>, with no bend between them. Send <strong>x = [2, 1]</strong> through both, then find the single matrix that does the same job.",
        solution: [
          "Do it the slow way first, one layer at a time, so there is something to check against.",
          "Ax: first row 1 x 2 + 2 x 1 = 4, second row 0 x 2 + 1 x 1 = 1. So Ax = [4, 1].",
          "B(Ax): first row 3 x 4 + 0 x 1 = 12, second row 1 x 4 + 1 x 1 = 5. So the output is [12, 5].",
          "Now multiply the matrices instead. Row 1 of BA: 3 x 1 + 0 x 0 = 3 and 3 x 2 + 0 x 1 = 6.",
          "Row 2 of BA: 1 x 1 + 1 x 0 = 1 and 1 x 2 + 1 x 1 = 3. So BA = [3 6; 1 3].",
          "Check it on the same input: 3 x 2 + 6 x 1 = 12 and 1 x 2 + 3 x 1 = 5. The same [12, 5].",
          "Two layers, one matrix. The second layer added no power, only parameters.",
        ],
        answer: "[12, 5] either way; the pair is the single matrix BA = [3 6; 1 3]",
      },
      practice: [
        {
          ask: "Now <strong>A = [1 1; 2 0]</strong> and <strong>B = [0 1; 1 2]</strong>, with <strong>x = [1, 2]</strong>. Compute B(Ax), then compute BA and check it gives the same answer.",
          hint: "Row of the left matrix against column of the right one. Do the two-step version first so you have something to check.",
          solution: [
            "Ax: 1 x 1 + 1 x 2 = 3 and 2 x 1 + 0 x 2 = 2. So Ax = [3, 2].",
            "B(Ax): 0 x 3 + 1 x 2 = 2 and 1 x 3 + 2 x 2 = 7. So the output is [2, 7].",
            "Row 1 of BA: 0 x 1 + 1 x 2 = 2 and 0 x 1 + 1 x 0 = 0.",
            "Row 2 of BA: 1 x 1 + 2 x 2 = 5 and 1 x 1 + 2 x 0 = 1. So BA = [2 0; 5 1].",
            "Check: 2 x 1 + 0 x 2 = 2 and 5 x 1 + 1 x 2 = 7. The same [2, 7].",
          ],
          answer: "[2, 7] both ways; BA = [2 0; 5 1]",
        },
        {
          ask: "Keep the same <strong>A = [1 1; 2 0]</strong> and <strong>B = [0 1; 1 2]</strong>, but put <strong>ReLU</strong> between them, and send <strong>x = [1, -2]</strong> through. Compare with what the single matrix BA gives.",
          hint: "Work out Ax first and look hard at its signs before you go on.",
          solution: [
            "Ax: 1 x 1 + 1 x (-2) = -1 and 2 x 1 + 0 x (-2) = 2. So Ax = [-1, 2].",
            "ReLU sends the negative entry to zero: [0, 2].",
            "Then B: 0 x 0 + 1 x 2 = 2 and 1 x 0 + 2 x 2 = 4. The output is [2, 4].",
            "Without the bend, BA = [2 0; 5 1] gives 2 x 1 + 0 x (-2) = 2 and 5 x 1 + 1 x (-2) = 3, so [2, 3].",
            "The second entry differs: 4 against 3. No single matrix can produce both answers, so the bend has bought a function the pair could not reach before.",
          ],
          answer: "[2, 4] with ReLU against [2, 3] without: the kink is the whole gain",
        },
        {
          ask: "Two linear layers with biases compute <strong>y = B(Ax + a) + b</strong>. Show this is still one layer, and name its matrix and its bias for <strong>B = [0 1; 1 2]</strong>, <strong>A = [1 1; 2 0]</strong>, <strong>a = [1, 0]</strong>, <strong>b = [0, 1]</strong>.",
          hint: "Multiply out the bracket before you put any numbers in.",
          solution: [
            "Expand: B(Ax + a) + b = BAx + Ba + b.",
            "x is multiplied by BA, and everything else is a constant vector added once, which is what a bias is.",
            "BA = [2 0; 5 1], from the earlier problem.",
            "Ba: 0 x 1 + 1 x 0 = 0 and 1 x 1 + 2 x 0 = 1, so Ba = [0, 1].",
            "Ba + b = [0, 1] + [0, 1] = [0, 2].",
            "So the pair is the single layer with matrix [2 0; 5 1] and bias [0, 2]. Biases fold too.",
          ],
          answer: "Matrix BA = [2 0; 5 1], bias Ba + b = [0, 2]",
        },
      ],
    },
    {
      concept: "ReLU",
      worked: {
        ask: "Apply ReLU to <strong>[-2, 0, 0.5, 3]</strong>.",
        solution: [
          "ReLU looks at each number on its own: there is no mixing and no sum.",
          "-2 is negative, so it leaves as 0.",
          "0 is not positive, so it leaves as 0.",
          "0.5 is positive and passes through unchanged.",
          "3 is positive and passes through unchanged.",
        ],
        answer: "[0, 0, 0.5, 3]",
      },
      practice: [
        {
          ask: "Apply ReLU to <strong>[-0.4, 1.2, -7, 5]</strong>.",
          hint: "One comparison per number. Size does not matter, only sign.",
          solution: [
            "-0.4 and -7 are both negative, so both come out as 0. A big negative is treated no differently from a small one.",
            "1.2 and 5 are positive and pass through untouched.",
          ],
          answer: "[0, 1.2, 0, 5]",
        },
        {
          ask: "A layer's four pre-activations are <strong>[2, -1, 4, -3]</strong>. How many of the four numbers leaving are zero, and what has been thrown away?",
          hint: "Count the signs first, then ask what you could recover from the output alone.",
          solution: [
            "Two of the four are negative, so two outputs are zero: [2, 0, 4, 0].",
            "From the output you can still read 2 and 4 exactly.",
            "You cannot tell that the second was -1 and the fourth -3. Both appear as 0, and that difference is gone for good.",
          ],
          answer: "Two zeros; the sizes of the negative pre-activations are lost",
        },
        {
          ask: "<strong>ReLU(x) = 3.</strong> What was x? And if <strong>ReLU(x) = 0</strong>, what was x?",
          hint: "Run the rule backwards. One of these two questions has a single answer and the other does not.",
          solution: [
            "A positive output can only come from the positive branch, which passes the number through unchanged, so x = 3.",
            "An output of 0 comes from every input at or below zero.",
            "So the second question has no single answer: x is 0 or anything negative.",
          ],
          answer: "x = 3; and for 0, any x &le; 0",
        },
      ],
    },
    {
      concept: "The slope, and what reaches back",
      worked: {
        ask: "What is <strong>ReLU'(x)</strong> at x = 2 and at x = -2? A blame of <strong>0.6</strong> arrives at the output of each unit: how much of it reaches the input?",
        solution: [
          "Above zero ReLU is the line y = x, whose slope is 1, so the slope at 2 is 1.",
          "Below zero ReLU is the flat line y = 0, whose slope is 0, so the slope at -2 is 0.",
          "Blame passing a unit is multiplied by that slope.",
          "At x = 2: 0.6 x 1 = 0.6, the whole of it gets through.",
          "At x = -2: 0.6 x 0 = 0, none of it does.",
        ],
        answer: "Slope 1 and 0; 0.6 passes at x = 2, nothing at x = -2",
      },
      practice: [
        {
          ask: "A unit's pre-activation was <strong>-0.3</strong> and a blame of <strong>5</strong> arrives at its output. How much passes to its input?",
          hint: "The size of the blame has no bearing on it. Only one thing decides.",
          solution: [
            "-0.3 is below zero, so the unit is on ReLU's flat branch and its slope is 0.",
            "5 x 0 = 0.",
            "A large blame multiplied by a zero slope is still nothing. Being only slightly negative does not help.",
          ],
          answer: "0",
        },
        {
          ask: "Three ReLU units in a chain, every one of them with a positive pre-activation. By what factor does a blame shrink crossing all three? And three sigmoid units, each sitting at its very best slope of <strong>0.25</strong>?",
          hint: "Slopes along a chain multiply. Work out each product and then compare them.",
          solution: [
            "Each live ReLU has slope 1, so the factor is 1 x 1 x 1 = 1. The blame arrives at full strength.",
            "The sigmoids give 0.25 x 0.25 x 0.25 = 0.015625.",
            "That is the sigmoid's best case, and it has already lost 98% of the signal over three layers.",
          ],
          answer: "ReLU: factor 1. Sigmoid: 0.015625, about 64 times smaller",
        },
        {
          ask: "A ReLU unit's total comes out negative for <em>every</em> input in the training data. What gradient do its weights receive, and can training rescue it?",
          hint: "Write down the slope first, then ask what multiplying by it does to every gradient the unit could ever get.",
          solution: [
            "Negative pre-activation means slope 0 for every example.",
            "The gradient on each of its weights is blame x slope x input, and the middle factor is 0, so every weight gradient is 0.",
            "Zero gradient means no update, so the weights never move, so the totals stay negative. The unit is dead for good.",
          ],
          answer: "Zero, on every example and every step; it cannot recover",
        },
      ],
    },
    {
      concept: "Saturation",
      worked: {
        ask: "A sigmoid unit outputs <strong>0.9</strong>. Its slope there is <strong>s(1 - s)</strong>. Work it out, and compare with a unit outputting <strong>0.5</strong>.",
        solution: [
          "The slope is written in terms of the output, so no exponentials are needed: just read s off and multiply.",
          "At s = 0.9: 1 - 0.9 = 0.1, and 0.9 x 0.1 = 0.09.",
          "At s = 0.5: 1 - 0.5 = 0.5, and 0.5 x 0.5 = 0.25.",
          "The confident unit responds about a third as strongly as the undecided one, and it is only at 0.9.",
        ],
        answer: "0.09 against 0.25",
      },
      practice: [
        {
          ask: "A sigmoid unit outputs <strong>0.99</strong>. What is its slope, and how does it compare with the 0.25 at the centre?",
          hint: "Same two-factor product. Watch where the decimal point lands.",
          solution: [
            "1 - 0.99 = 0.01.",
            "0.99 x 0.01 = 0.0099.",
            "Against 0.25 that is roughly 25 times weaker. The unit has saturated: it is still responding, barely.",
          ],
          answer: "0.0099, about 25 times smaller than at the centre",
        },
        {
          ask: "Which has the larger slope, a sigmoid unit outputting <strong>0.2</strong> or one outputting <strong>0.8</strong>?",
          hint: "Compute both rather than guessing from the picture.",
          solution: [
            "At 0.2: 0.2 x 0.8 = 0.16.",
            "At 0.8: 0.8 x 0.2 = 0.16.",
            "They are equal, because the two factors simply swap places. The curve is symmetric about its centre.",
          ],
          answer: "Neither: both are 0.16",
        },
        {
          ask: "Work out <strong>s(1 - s)</strong> at s = 0.3, 0.5 and 0.7. Where does the slope peak, and what is the largest it can ever be?",
          hint: "Three short products, then look at the pattern rather than the three numbers.",
          solution: [
            "At 0.3: 0.3 x 0.7 = 0.21.",
            "At 0.5: 0.5 x 0.5 = 0.25.",
            "At 0.7: 0.7 x 0.3 = 0.21.",
            "The middle is the largest, and moving either way from it lowers the product by the same amount.",
            "So the sigmoid's slope never exceeds 0.25, which is the best case every layer is measured against.",
          ],
          answer: "Peaks at s = 0.5; the maximum slope is 0.25",
        },
        {
          ask: "Four sigmoid layers, each sitting at its best possible slope. What fraction of the blame reaches the first one?",
          hint: "Best possible means 0.25 each. Square once, then square again.",
          solution: [
            "0.25 x 0.25 = 0.0625.",
            "0.0625 x 0.0625 = 0.00390625.",
            "So about four thousandths of the blame survives four layers, and that is the most that could ever survive them.",
          ],
          answer: "0.00390625",
        },
      ],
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
        "The <strong>forward pass</strong> is what happens when numbers enter on the left and leave on the right: a row of desks, each working only on what the desk before it handed over. It is the same computation whether the model is training or serving.",
      ],
      state: {
        kind: "network",
        layers: [4, 5, 5, 3],
        layerLabels: ["input", "h1", "h2", "output"],
        active: [
          [0, 0],
          [0, 1],
          [0, 2],
          [0, 3],
        ],
        direction: "forward",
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
        "Multiply the four numbers by the 5 by 4 matrix, add the five biases, apply ReLU to each of the five results.",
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
        direction: "forward",
      },
    },
    {
      label: "Second layer",
      kind: "Step",
      body: [
        "The same three operations again, with a different matrix. The second desk has no idea it is looking at anything but five numbers.",
        "Each layer sees only the layer below it. There is no global view anywhere in the network.",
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
        direction: "forward",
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
          { label: "cat", value: 3.6, role: "subject" },
          { label: "dog", value: 1.9, role: "compare" },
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
        "Raise e to the power of each logit and divide by the total. The results are positive and add to 1, so they can be read as probabilities.",
        "A gap of 1.7 in the logits became 0.81 against 0.15. Softmax turns differences into ratios: adding the same amount to every logit changes nothing.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "cat", value: 0.81, role: "subject" },
          { label: "dog", value: 0.15, role: "compare" },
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
          { x: 0.81, label: "0.21", role: "good" },
          { x: 0.037, label: "3.30", role: "bad" },
        ],
        xLabel: "probability of the true class",
        yLabel: "loss",
      },
    },
    {
      label: "What has to be kept",
      kind: "Cost",
      body: [
        "Serving a model means running only this pass. A layer's output can be thrown away as soon as the next layer has read it, so peak memory holds two layers plus the weights.",
        "Training cannot. The backward pass needs every layer's output again, so all of them stay resident until it arrives. The same arithmetic, a very different memory profile.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "x", label: "x", x: 0.2, y: 2.4, w: 1.3 },
          { id: "h1", label: "h1", x: 2.4, y: 2.4, w: 1.3, role: "subject" },
          { id: "h2", label: "h2", x: 4.6, y: 2.4, w: 1.3, role: "subject" },
          { id: "lg", label: "logits", x: 6.8, y: 2.4, w: 1.6 },
          { id: "ls", label: "loss", sub: "one number", x: 9.0, y: 2.4, w: 1.8, role: "muted" },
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
        "That predictability is why the cost of inference can be worked out exactly before a model is ever run, and why the backward pass can be derived mechanically from it.",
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
        direction: "forward",
      },
    },
  ],
  practice: [
    {
      concept: "Through a whole network by hand",
      worked: {
        ask: "A network takes <strong>2</strong> inputs into <strong>2</strong> hidden units and out to <strong>1</strong>. Hidden unit 1 has weights <strong>[2, -1]</strong> and bias <strong>0.5</strong>; hidden unit 2 has weights <strong>[-1, 1]</strong> and bias <strong>-3</strong>; the output unit has weights <strong>[3, 2]</strong> and bias <strong>1</strong>. Both hidden units use ReLU and the output does not. What does <strong>x = [1, 2]</strong> produce?",
        figure: {
          kind: "network",
          layers: [2, 2, 1],
          layerLabels: ["x", "hidden", "output"],
          weights: [
            [
              [2, -1],
              [-1, 1],
            ],
            [[3, 2]],
          ],
          direction: "forward",
        },
        solution: [
          "Work one desk at a time. The output desk cannot start until both hidden units have handed over a number.",
          "Hidden unit 1, weighted sum: 2 x 1 + (-1) x 2 = 0.",
          "Add its bias: 0 + 0.5 = 0.5. That is positive, so ReLU passes it: h1 = 0.5.",
          "Hidden unit 2, weighted sum: (-1) x 1 + 1 x 2 = 1.",
          "Add its bias: 1 + (-3) = -2. That is negative, so ReLU silences it: h2 = 0.",
          "Output unit: 3 x 0.5 + 2 x 0 = 1.5.",
          "Add its bias: 1.5 + 1 = 2.5. No bend is applied at the output.",
          "Six multiplications, four additions and two comparisons. That is the whole forward pass.",
        ],
        answer: "2.5",
      },
      practice: [
        {
          ask: "Same network. What does <strong>x = [0, 1]</strong> produce?",
          hint: "Both hidden units are worth checking for sign before you go anywhere near the output.",
          solution: [
            "Hidden 1: 2 x 0 + (-1) x 1 = -1, plus the bias: -1 + 0.5 = -0.5. Negative, so h1 = 0.",
            "Hidden 2: (-1) x 0 + 1 x 1 = 1, plus the bias: 1 + (-3) = -2. Negative, so h2 = 0.",
            "Output: 3 x 0 + 2 x 0 = 0, plus the bias: 0 + 1 = 1.",
            "Both hidden units were silent, so the output is its bias and nothing else. The input never reached it.",
          ],
          answer: "1",
        },
        {
          ask: "Same network. What does <strong>x = [2, 0]</strong> produce?",
          hint: "A zero input contributes nothing through either of its edges, but the biases still land.",
          solution: [
            "Hidden 1: 2 x 2 + (-1) x 0 = 4, plus the bias: 4 + 0.5 = 4.5. Positive, so h1 = 4.5.",
            "Hidden 2: (-1) x 2 + 1 x 0 = -2, plus the bias: -2 + (-3) = -5. Negative, so h2 = 0.",
            "Output: 3 x 4.5 + 2 x 0 = 13.5, plus the bias: 13.5 + 1 = 14.5.",
          ],
          answer: "14.5",
        },
        {
          ask: "Same network. What is the <em>smallest</em> number it can ever output, over every possible input?",
          hint: "What is the smallest value a ReLU can hand on, and do the output weights ever turn a small number into a large negative one?",
          solution: [
            "Each hidden unit outputs 0 at least, because ReLU never returns a negative number.",
            "Both output weights, 3 and 2, are positive, so neither hidden unit can push the total below zero.",
            "The smallest the weighted sum can be is 3 x 0 + 2 x 0 = 0.",
            "Adding the bias: 0 + 1 = 1.",
            "So the network can never output less than 1, and it hits 1 whenever both hidden units are silent, as x = [0, 1] showed.",
          ],
          answer: "1, reached whenever both hidden units are silent",
        },
      ],
    },
    {
      concept: "Logits and softmax",
      worked: {
        ask: "The logits <strong>[3.6, 1.9, 0.5]</strong> give probabilities <strong>[0.81, 0.15, 0.04]</strong>. What does softmax give for <strong>[5.6, 3.9, 2.5]</strong>?",
        solution: [
          "Compare the two lists before computing anything: 5.6 - 3.6 = 2, 3.9 - 1.9 = 2, 2.5 - 0.5 = 2.",
          "Every logit has moved up by the same 2, so this is the old list shifted.",
          "Softmax raises e to each logit and divides by the total. Adding c to every logit multiplies every top by e to the c.",
          "The bottom is the sum of those tops, so it is multiplied by e to the c as well, and the factor cancels.",
          "So the probabilities are unchanged: softmax reads the gaps between logits, never their absolute level.",
          "Check that the answer is a probability list: 0.81 + 0.15 + 0.04 = 1.",
        ],
        answer: "[0.81, 0.15, 0.04], exactly as before",
      },
      practice: [
        {
          ask: "Logits <strong>[-2, -5, -1]</strong>. Which class does softmax rank highest, and do you need to work out any exponentials to say so?",
          hint: "Does raising e to a power ever change which of two numbers is bigger?",
          solution: [
            "Raising e to a power is increasing: a bigger logit always gives a bigger top, and every class is divided by the same total.",
            "So the ranking of the probabilities is the ranking of the logits.",
            "The largest of -2, -5 and -1 is -1, the third.",
            "Negative logits are not a problem: e to a negative power is small but still positive.",
          ],
          answer: "The third class; no exponentials needed",
        },
        {
          ask: "A report says a three-class model output probabilities <strong>[0.6, 0.3, 0.2]</strong>. What is wrong?",
          hint: "There is one property every softmax output has, whatever the logits were.",
          solution: [
            "Softmax divides by the total of its own tops, so its outputs always add to 1.",
            "0.6 + 0.3 + 0.2 = 1.1.",
            "That is not 1, so these three numbers did not come out of a softmax.",
          ],
          answer: "They add to 1.1, so they are not a softmax output",
        },
        {
          ask: "Two classes with <em>equal</em> logits. What probabilities come out? And three classes, all equal?",
          hint: "Equal logits give equal tops. You do not need to know what the tops are.",
          solution: [
            "Equal logits give equal tops, and the bottom is their sum.",
            "With two equal tops each is half the total: 1 / 2 = 0.5 each.",
            "With three equal tops each is a third of the total: 1 / 3 each.",
            "This is the uniform answer: the model is saying it has no information to separate them.",
          ],
          answer: "0.5 and 0.5; then a third each",
        },
      ],
    },
    {
      concept: "The loss",
      worked: {
        ask: "The loss is minus the log of the probability given to the correct class. Taking the value of <strong>ln 2</strong> as <strong>0.69</strong>, what is the loss when the true class gets <strong>0.5</strong>, when it gets <strong>0.25</strong>, and when it gets <strong>1</strong>?",
        solution: [
          "Only the probability of the true class enters the loss. The others matter only because they took probability away from it.",
          "At 0.5: minus ln of a half is ln 2, so the loss is 0.69.",
          "At 0.25: a quarter is a half of a half, so minus its log is 2 x 0.69 = 1.38.",
          "At 1: the log of 1 is 0, so the loss is 0. A model that was certain and right pays nothing.",
          "Each halving of the probability adds the same 0.69, which is what a log does.",
        ],
        answer: "0.69, 1.38 and 0",
      },
      practice: [
        {
          ask: "The true class got <strong>0.125</strong>. What is the loss, again taking <strong>ln 2</strong> as <strong>0.69</strong>?",
          hint: "Write 0.125 as a fraction with a power of two underneath before you touch the log.",
          solution: [
            "0.125 is one eighth, and 8 is 2 x 2 x 2.",
            "Each factor of 2 adds ln 2 to the loss, so there are three of them: 3 x 0.69 = 2.07.",
          ],
          answer: "2.07",
        },
        {
          ask: "Model A gives the true class <strong>0.5</strong>, model B gives it <strong>0.25</strong>. Which loss is larger, and by what factor?",
          hint: "You worked both of these out in the example. Compare, do not recompute.",
          solution: [
            "Model A: 0.69. Model B: 1.38.",
            "1.38 / 0.69 = 2.",
            "B pays twice as much. Halving the probability did not halve the score, it doubled the penalty.",
          ],
          answer: "B, by a factor of 2",
        },
        {
          ask: "The model gives the true class a probability close to <strong>0</strong>. What happens to the loss, and what does that say about being confidently wrong?",
          hint: "Think about what minus log does as its input approaches zero, not at zero.",
          solution: [
            "As the probability falls, the loss climbs: 0.5 costs 0.69, 0.25 costs 1.38, 0.125 costs 2.07.",
            "There is no ceiling. The closer to zero the probability, the larger the loss, without limit.",
            "A model that is uncertain and wrong pays a little. A model that is certain and wrong pays an unbounded amount, which is exactly the pressure the curve is there to apply.",
          ],
          answer: "It grows without bound",
        },
      ],
    },
    {
      concept: "What has to be kept",
      worked: {
        ask: "For the lesson's <strong>4 - 5 - 5 - 3</strong> network, check the parameter count, then say how many activation numbers one example produces.",
        solution: [
          "Layer 1 goes 4 to 5: 5 x 4 = 20 weights and 5 biases, so 25.",
          "Layer 2 goes 5 to 5: 5 x 5 = 25 weights and 5 biases, so 30.",
          "Layer 3 goes 5 to 3: 3 x 5 = 15 weights and 3 biases, so 18.",
          "25 + 30 + 18 = 73 parameters.",
          "The activations are what each layer hands on: 5 from the first, 5 from the second, 3 from the third.",
          "5 + 5 + 3 = 13 numbers per example.",
        ],
        answer: "73 parameters; 13 activation numbers per example",
      },
      practice: [
        {
          ask: "The same network, run on a batch of <strong>8</strong> examples. How many activation numbers have to survive until the backward pass?",
          hint: "Every example in the batch keeps its own copy. The weights do not multiply.",
          solution: [
            "Each example produces 13 activation numbers, as the example showed.",
            "13 x 8 = 104.",
            "The 73 parameters are shared by the whole batch, so they are not multiplied by 8. Activations are, and that is why batch size drives training memory.",
          ],
          answer: "104",
        },
        {
          ask: "The same network, now only serving. At the moment the second layer is computing, which numbers have to be in memory, and how many are they?",
          hint: "A layer's output can go as soon as the next layer has read it. Which outputs is that?",
          solution: [
            "Layer 2 is reading the 5 numbers from layer 1 and writing its own 5.",
            "5 + 5 = 10 activation numbers, plus the weights, which are always there.",
            "The input's 4 numbers can already be dropped: nothing will ask for them again.",
            "The same arithmetic as training, a fraction of the memory, purely because nothing has to be kept for a walk back.",
          ],
          answer: "Two layers' worth: 10 numbers plus the weights",
        },
        {
          ask: "Double the batch size. What happens to the parameter count, and what happens to the activation memory?",
          hint: "Ask which of the two is per-example and which is shared.",
          solution: [
            "Parameters are shared by every example in the batch, so doubling the batch leaves 73 unchanged.",
            "Activations are per example: 13 x 16 = 208, twice what batch 8 held.",
            "This is why halving the batch is the first lever when training runs out of memory, and why it does not shrink the model at all.",
          ],
          answer: "Parameters unchanged; activation memory doubles",
        },
      ],
    },
  ],
};

export const backpropagation: Lesson = {
  id: "backpropagation",
  title: "Backpropagation",
  summary: "Working back from a wrong answer, handing each step its share of the blame.",
  steps: [
    {
      label: "One number, many knobs",
      kind: "Concept",
      body: [
        "The forward pass ended with one number: the loss, how wrong the answer was. Every weight in the network had a hand in it.",
        "Training needs one figure per weight: how far the loss would move if that weight moved a little. That figure is the weight's <strong>gradient</strong>. A 7-billion-parameter model needs 7 billion of them, at every step.",
      ],
      state: {
        kind: "network",
        layers: [4, 5, 5, 3],
        layerLabels: ["input", "h1", "h2", "output"],
        dimEdges: true,
        direction: "backward",
      },
    },
    {
      label: "The obvious method is hopeless",
      kind: "Cost",
      body: [
        "Nudge one weight, run the forward pass again, see how the loss moved. Repeat 7 billion times for one training step.",
        "<strong>Backpropagation</strong> produces all 7 billion gradients in a single backward pass costing roughly twice a forward pass. That ratio, not the idea, is why deep learning works.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "forward", value: 1, role: "compare" },
          { label: "backward", value: 2, role: "subject" },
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
        "A job that passed through several pairs of hands came out wrong. To find each stage's share of the blame, start at the end.",
        "The loss responds to h2 at a rate of 0.4, and h2 to h1 at 0.6, so the loss responds to h1 at 0.24. Rates multiply along a chain, as the Calculus track showed.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "h1", label: "h1", x: 0.3, y: 2.4, w: 1.5 },
          { id: "h2", label: "h2", x: 3.0, y: 2.4, w: 1.5 },
          { id: "ls", label: "loss", x: 5.7, y: 2.4, w: 1.5, role: "compare" },
          {
            id: "p",
            label: "0.6 x 0.4",
            sub: "= 0.24",
            x: 8.4,
            y: 2.4,
            w: 2.0,
            dashed: true,
            role: "subject",
          },
        ],
        edges: [
          { from: "h1", to: "h2", label: "0.6" },
          { from: "h2", to: "ls", label: "0.4" },
          { from: "ls", to: "p", dashed: true, role: "subject" },
        ],
      },
    },
    {
      label: "Blame at the output",
      kind: "Step",
      body: [
        "The blame is easiest to work out at the very end. For softmax followed by this loss, the gradient on the logits is the predicted probabilities minus the one-hot truth.",
        "The model said cat with probability 0.81 and the answer was dog. Cat is pushed down by 0.81, dog up by 0.85, bird down by 0.04.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "cat down", value: 0.81, role: "subject" },
          { label: "dog up", value: 0.85, role: "compare" },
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
        "To move blame from a layer's output to its input, multiply by its weight matrix with rows and columns swapped, its transpose, then by the activation's slope at the value it computed going forward.",
        "Forward, the matrix sends 5 numbers to 3. Backward, the transpose sends 3 shares of blame to 5. The same weights, read the other way round.",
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
        direction: "backward",
      },
    },
    {
      label: "The weight gradient",
      kind: "Step",
      body: [
        "A single weight's gradient is the blame arriving at the neuron it feeds, multiplied by the number it carried in.",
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
        direction: "backward",
      },
    },
    {
      label: "Which is why memory scales with depth",
      kind: "Cost",
      body: [
        "That last step needs the forward pass's numbers. Every layer's output must survive until the backward walk reaches it, so activation memory grows with depth.",
        "A 48-layer model at batch 32 and 2048 tokens with width 4096 holds 537 MB per layer at fp16, and a real block stores several tensors, not one. 25.8 GB is a floor, not an estimate.",
      ],
      state: {
        kind: "graph",
        f: (layers: number) => layers * 0.537,
        domain: [0, 48],
        yRange: [0, 28],
        points: [
          { x: 12, label: "6.4 GB", role: "compare" },
          { x: 48, label: "25.8 GB", role: "subject" },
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
          {
            id: "bw",
            label: "backward",
            sub: "gradients",
            x: 6.8,
            y: 2.4,
            w: 1.9,
            role: "subject",
          },
          { id: "u", label: "update", x: 9.1, y: 2.4, w: 1.6, role: "muted" },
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
  practice: [
    {
      concept: "The chain rule, layer by layer",
      worked: {
        ask: "The loss responds to h2 at a rate of <strong>0.4</strong>, and h2 responds to h1 at a rate of <strong>0.6</strong>. At what rate does the loss respond to h1?",
        solution: [
          "Start at the end, where the rate is known, and walk back one link at a time.",
          "Move h1 by a small amount and h2 moves 0.6 times as much.",
          "Whatever h2 does, the loss does 0.4 times as much.",
          "So a nudge to h1 reaches the loss through both: 0.6 x 0.4 = 0.24.",
          "Rates multiply along a chain. They do not add, and the order they are multiplied in does not matter.",
        ],
        answer: "0.24",
      },
      practice: [
        {
          ask: "A chain of three links has rates <strong>0.5</strong>, then <strong>2</strong>, then <strong>0.1</strong>. What is the rate from one end to the other?",
          hint: "One product, three factors. A rate above 1 is allowed and simply amplifies.",
          solution: [
            "0.5 x 2 = 1. The second link has undone the first exactly.",
            "1 x 0.1 = 0.1.",
            "So the far end feels a tenth of the nudge, and the middle link's amplification was cancelled on the way.",
          ],
          answer: "0.1",
        },
        {
          ask: "One link in a long chain has a rate of <strong>0</strong>. What is the gradient at the far end, and does it matter how large the other rates are?",
          hint: "Write the product out as symbols before you reason about it.",
          solution: [
            "The overall rate is the product of every link's rate.",
            "Any product with a factor of 0 is 0.",
            "So the far end receives nothing at all, however steep the other links are. This is a dead ReLU, and the reason it never recovers.",
          ],
          answer: "0, whatever the other rates are",
        },
        {
          ask: "A two-link chain gives an overall rate of <strong>0.24</strong>, and the link nearest the loss has rate <strong>0.4</strong>. What is the other link's rate?",
          hint: "You know a product and one of its factors.",
          solution: [
            "The two rates multiply to the overall rate, so the unknown one is 0.24 divided by 0.4.",
            "0.24 / 0.4 = 0.6.",
            "Check it forwards: 0.6 x 0.4 = 0.24.",
          ],
          answer: "0.6",
        },
        {
          ask: "Every link in a chain of <strong>3</strong> has rate <strong>2</strong>. What arrives at the far end, and what would 10 such links do?",
          hint: "The same multiplication as before, with a factor above 1 this time.",
          solution: [
            "2 x 2 x 2 = 8, so a nudge arrives eight times larger.",
            "Ten links give 2 to the tenth: 2 x 2 = 4, 4 x 4 = 16, 16 x 16 = 256, and 256 x 4 = 1024.",
            "The same multiplication that makes gradients vanish below 1 makes them explode above it. Nothing about backpropagation prefers one direction.",
          ],
          answer: "8 over three links, 1024 over ten",
        },
      ],
    },
    {
      concept: "Blame at the output",
      worked: {
        ask: "The model predicted <strong>[0.81, 0.15, 0.04]</strong> for cat, dog and bird, and the answer was <strong>dog</strong>. What is the gradient on the three logits?",
        solution: [
          "For softmax with this loss the gradient on the logits is the predicted probabilities minus the one-hot truth.",
          "The truth vector for dog is [0, 1, 0]: 1 in the right place, 0 everywhere else.",
          "Cat: 0.81 - 0 = 0.81. A positive gradient pushes the logit down.",
          "Dog: 0.15 - 1 = -0.85. A negative gradient pushes it up.",
          "Bird: 0.04 - 0 = 0.04.",
          "Check: 0.81 - 0.85 + 0.04 = 0. The pushes always balance, because probability taken from one class has to go to another.",
        ],
        answer: "[0.81, -0.85, 0.04]",
      },
      practice: [
        {
          ask: "The model predicted <strong>[0.2, 0.7, 0.1]</strong> and the true class is the <strong>first</strong>. What is the gradient on the logits?",
          hint: "Build the one-hot truth vector first, then subtract it entry by entry.",
          solution: [
            "Truth: [1, 0, 0].",
            "First: 0.2 - 1 = -0.8, so that logit is pushed up hard.",
            "Second: 0.7 - 0 = 0.7, pushed down.",
            "Third: 0.1 - 0 = 0.1.",
            "Check: -0.8 + 0.7 + 0.1 = 0.",
          ],
          answer: "[-0.8, 0.7, 0.1]",
        },
        {
          ask: "The model predicted <strong>[0.1, 0.1, 0.8]</strong> and the true class is the <strong>third</strong>. What is the gradient, and what does its size tell you?",
          hint: "Same subtraction. Then compare the numbers with the previous problem's.",
          solution: [
            "Truth: [0, 0, 1].",
            "0.1 - 0 = 0.1, 0.1 - 0 = 0.1, and 0.8 - 1 = -0.2.",
            "Check: 0.1 + 0.1 - 0.2 = 0.",
            "Every number is small, because the model was already mostly right. A confident correct answer produces almost no push, which is how training quietly stops working on examples it has learned.",
          ],
          answer: "[0.1, 0.1, -0.2], small because the model was nearly right",
        },
        {
          ask: "Show that these logit gradients always add to <strong>zero</strong>, whatever the model predicted and whatever the truth was.",
          hint: "You know something about the total of p, and something about the total of the one-hot vector.",
          solution: [
            "The gradient is p - y, so its total is the total of p minus the total of y.",
            "Softmax guarantees the entries of p add to 1.",
            "A one-hot vector has a single 1 and the rest 0, so its entries add to 1 as well.",
            "1 - 1 = 0, so the gradients always balance.",
          ],
          answer: "Because p sums to 1 and y sums to 1, so p - y sums to 0",
        },
      ],
    },
    {
      concept: "The weight gradient",
      worked: {
        ask: "Take the forward pass you ran earlier: <strong>x = [1, 2]</strong> gave <strong>h = [0.5, 0]</strong> and an output of <strong>2.5</strong>, with output weights <strong>[3, 2]</strong> and hidden unit 1's weights <strong>[2, -1]</strong>. A blame of <strong>1</strong> arrives at the output. Find the gradient on the output weight from h1, and on the weight carrying x1 into h1.",
        figure: {
          kind: "network",
          layers: [2, 2, 1],
          layerLabels: ["x", "hidden", "output"],
          weights: [
            [
              [2, -1],
              [-1, 1],
            ],
            [[3, 2]],
          ],
          direction: "backward",
        },
        solution: [
          "A weight's gradient is the blame arriving at the unit it feeds, times the number it carried in. So every gradient needs one value from the forward pass.",
          "The output weight from h1 carried h1 = 0.5, and the blame at the output is 1.",
          "Its gradient is 1 x 0.5 = 0.5.",
          "Now walk one layer back. Blame reaching h1's output is the output blame times the weight it travelled along: 1 x 3 = 3.",
          "Cross h1's ReLU. Its pre-activation was 0.5, which is positive, so the slope is 1 and the blame survives: 3 x 1 = 3.",
          "The weight carrying x1 into h1 carried the number 1, so its gradient is 3 x 1 = 3.",
          "Three links: blame at the output, along a weight, through a bend, times an input.",
        ],
        answer: "0.5 on the output weight, 3 on the weight from x1",
      },
      practice: [
        {
          ask: "Same forward pass. What is the gradient on the weight carrying <strong>x2 = 2</strong> into h1?",
          hint: "The blame arriving at h1 is the same as before. Only the number the weight carried has changed.",
          solution: [
            "Blame at h1's total is still 3, as worked out above: nothing about the backward walk to h1 depends on which of its weights you are asking about.",
            "This weight carried x2 = 2.",
            "3 x 2 = 6.",
            "It gets twice the gradient of the x1 weight, purely because it was handling twice as much.",
          ],
          answer: "6",
        },
        {
          ask: "Same forward pass. What is the gradient on the output weight from <strong>h2</strong>, and on the weight carrying x1 into <strong>h2</strong>? Recall h2's pre-activation was <strong>-2</strong>.",
          hint: "Both answers come out the same, for two different reasons. Write each chain out in full.",
          solution: [
            "The output weight from h2 carried h2 = 0, so its gradient is 1 x 0 = 0. A weight that moved nothing is blamed for nothing.",
            "For the weight into h2: blame reaching h2's output is 1 x 2 = 2.",
            "h2's pre-activation was -2, so its ReLU slope is 0, and 2 x 0 = 0 reaches its total.",
            "Multiplying by the input it carried: 0 x 1 = 0.",
            "So a silent unit neither contributes to the answer nor learns from being wrong.",
          ],
          answer: "0 and 0",
        },
        {
          ask: "Same forward pass. What is the gradient on the <strong>output bias</strong>, and on <strong>h1's bias</strong>?",
          hint: "A bias is a weight whose input is always 1, however the forward pass went.",
          solution: [
            "The output bias is added to the output's total, so the number it carried is 1.",
            "Its gradient is the blame arriving at the output times 1: 1 x 1 = 1.",
            "h1's bias carries 1 into h1's total, and the blame arriving at that total was 3.",
            "3 x 1 = 3.",
            "Biases always receive exactly the blame at their own unit, which is why they are the one thing that still learns when every input happens to be zero.",
          ],
          answer: "1 on the output bias, 3 on h1's bias",
        },
      ],
    },
    {
      concept: "What the backward pass costs",
      worked: {
        ask: "A 48-layer model holds <strong>0.537 GB</strong> of activations per layer. How much has to stay resident for the backward pass, and what would 12 layers need?",
        solution: [
          "Every layer's output has to survive until the backward walk reaches it, so the layers add up rather than overlapping.",
          "48 x 0.537 = 25.776, so about 25.8 GB.",
          "12 x 0.537 = 6.444, so about 6.4 GB.",
          "Four times the depth, four times the memory, with the same weights and the same arithmetic per layer.",
        ],
        answer: "About 25.8 GB at 48 layers, 6.4 GB at 12",
      },
      practice: [
        {
          ask: "The same 48-layer model, with the batch size <strong>halved</strong>. What happens to that 25.8 GB?",
          hint: "Activations are stored per example. Which of the two things in the product have you just changed?",
          solution: [
            "Each layer's 0.537 GB is the whole batch's activations for that layer, so halving the batch halves it.",
            "25.776 / 2 = 12.888, so about 12.9 GB.",
            "The weights, the gradients and the optimizer state do not move, because none of them is per example.",
          ],
          answer: "About 12.9 GB",
        },
        {
          ask: "A backward pass costs about twice a forward pass. If a forward pass takes <strong>40</strong> ms, how long is one training step, and how long are 1,000 of them?",
          hint: "A step is a forward pass and a backward pass, and the backward one is the expensive half.",
          solution: [
            "Backward: 2 x 40 = 80 ms.",
            "One step: 40 + 80 = 120 ms.",
            "1000 x 120 = 120000 ms, which is 120 seconds, or two minutes.",
          ],
          answer: "120 ms a step, about 2 minutes for 1,000",
        },
        {
          ask: "Nudging one weight at a time would need one forward pass per parameter. For <strong>7 billion</strong> parameters, how many times more work is that than backpropagation's two passes?",
          hint: "Both counts are in the same unit, forward passes, so this is one division.",
          solution: [
            "Nudging: 7 billion forward passes for one step's worth of gradients.",
            "Backpropagation: 2 passes, and it produces every gradient, not one.",
            "7000000000 / 2 = 3500000000.",
            "Three and a half billion times cheaper, which is the entire reason the field exists rather than a nice optimisation.",
          ],
          answer: "3.5 billion times",
        },
      ],
    },
  ],
};

export const optimizers: Lesson = {
  id: "optimizers",
  title: "Optimizers",
  summary: "What to do with a gradient once you have it, when the ground is badly shaped.",
  steps: [
    {
      label: "The simplest rule",
      kind: "Concept",
      body: [
        "In thick fog you feel which way the ground falls under your feet, and nothing more. Step that way, feel again, repeat.",
        "That is stochastic gradient descent: subtract a small multiple of the gradient from each weight. The learning rate sets the step length. The slope is for this batch only, and says nothing about how far to go.",
      ],
      state: {
        vectors: [
          { v: [2, 1], label: "weights", kind: "secondary", role: "muted" },
          { v: [-0.8, 1.6], label: "-gradient", kind: "ghost", role: "compare" },
          { v: [1.2, 2.6], label: "after one step", kind: "result", role: "subject" },
        ],
      },
    },
    {
      label: "The long thin valley",
      kind: "Limit",
      body: [
        "The ground is not a bowl. It is a long narrow gully: steep across, almost flat along the floor.",
        "The Inverse lesson called this ill-conditioning, one direction far more sensitive than another. Progress has to happen along the floor, and the floor is the direction with almost no slope.",
      ],
      state: {
        span: [[1, 0.25]],
        vectors: [{ v: [1, 0.25], label: "the flat direction", kind: "basis", role: "subject" }],
      },
    },
    {
      label: "Why that is hard",
      kind: "Limit",
      body: [
        "The slope you feel points mostly across the gully, because that is where the ground is steep. Follow it and you cross the floor and climb the far wall.",
        "Shorten the step until it stops overshooting and the useful part of it shrinks too. Both failures come from using one step length for every direction.",
      ],
      state: {
        span: [[1, 0.25]],
        vectors: [
          { v: [-0.9, 3], label: "-gradient", kind: "primary", role: "bad" },
          { v: [2.4, 0.6], label: "where progress lies", kind: "ghost", role: "good" },
        ],
      },
    },
    {
      label: "Momentum",
      kind: "Step",
      body: [
        "Keep a running average of recent gradients and step along that instead. The across-gully parts flip sign and cancel; the along-gully parts agree and add up.",
        "With <strong>momentum</strong> at 0.9 the running average can reach ten times a single gradient in a consistent direction, while the oscillating part stays small.",
      ],
      state: {
        vectors: [
          { v: [0.4, 2], label: "gradient, step t-1", kind: "secondary", role: "compare" },
          { v: [0.5, -1.8], label: "gradient, step t", kind: "secondary", role: "compare" },
          { v: [0.45, 0.1], label: "their average", kind: "result", role: "subject" },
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
        "Gradients differ in size by orders of magnitude across a network, as the bars show. One step length cannot suit all of them.",
        "Keep a running average of each gradient's square and divide that parameter's step by its square root. Every parameter then moves about the same amount whatever its gradient's scale, with the direction still coming from the gradient.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "w1", value: 0.8, role: "subject" },
          { label: "w2", value: 0.05 },
          { label: "w3", value: 0.4 },
          { label: "w4", value: 0.02, role: "compare" },
        ],
        yMax: 1,
        yLabel: "typical |gradient|",
      },
    },
    {
      label: "Adam is both",
      kind: "Result",
      body: [
        "Adam keeps both averages, one of the gradient and one of its square, decaying at 0.9 and 0.999, and divides the first by the square root of the second.",
        "The price is two extra numbers per parameter: for 7 billion parameters in fp32, 56 GB of optimizer state on top of 28 GB of weights and 28 GB of gradients.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "weights", value: 28, role: "compare" },
          { label: "gradients", value: 28 },
          { label: "Adam m", value: 28, role: "subject" },
          { label: "Adam v", value: 28, role: "subject" },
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
        "The learning rate is not fixed. It is raised from near zero over the first few hundred steps, then decayed, usually on a cosine curve, back to near zero.",
        "Warmup exists because Adam's running averages are unreliable before they have seen enough gradients. Decay exists because a step that was right at the start is too long near the bottom.",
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
        "No optimizer changes the ground. They change how a walker copes with its shape, and the shape is set by the architecture, the initialization and the data.",
        "Most training runs that fail to converge fail on the learning rate or its schedule, not on the architecture. It is the first thing to check and the cheapest thing to change.",
      ],
      state: {
        span: [[1, 0.25]],
        vectors: [
          { v: [-0.9, 3], label: "plain gradient", kind: "ghost", role: "compare" },
          { v: [2.4, 0.6], label: "with momentum", kind: "result", role: "subject" },
        ],
      },
    },
  ],
  practice: [
    {
      concept: "The simplest rule",
      worked: {
        ask: "A weight sits at <strong>2</strong>, the learning rate is <strong>0.1</strong> and the gradient is <strong>0.5</strong>. Where does one step of plain SGD put it?",
        solution: [
          "The rule is: new weight = old weight - learning rate x gradient. The minus sign is the whole idea, since the gradient points uphill and you want to go down.",
          "Step size: 0.1 x 0.5 = 0.05.",
          "2 - 0.05 = 1.95.",
          "The gradient was positive, so the weight moved down. Its size set how far, the learning rate set the scale.",
        ],
        answer: "1.95",
      },
      practice: [
        {
          ask: "A weight sits at <strong>-1</strong>, the learning rate is <strong>0.2</strong> and the gradient is <strong>-3</strong>. Where does one step put it?",
          hint: "Two minus signs. Write the rule out before substituting, and do not guess the direction.",
          solution: [
            "0.2 x (-3) = -0.6.",
            "-1 - (-0.6) = -1 + 0.6 = -0.4.",
            "The gradient was negative, so the weight moved up. Downhill in the loss, not downhill in the weight.",
          ],
          answer: "-0.4",
        },
        {
          ask: "The gradient on a weight comes out as exactly <strong>0</strong>. Where does the step take it, and what are the two quite different reasons that can happen?",
          hint: "The arithmetic takes one line. The second half of the question is the point.",
          solution: [
            "Any learning rate times 0 is 0, so the weight does not move at all.",
            "One reason is that the loss is flat here because this is a good place to be: a minimum.",
            "The other is a dead unit, where the slope through a ReLU was 0 and nothing about the weight's own value is implied.",
            "The update rule cannot tell these apart, which is why zero gradients are worth investigating rather than celebrating.",
          ],
          answer: "It stays put; either a flat minimum or a dead path",
        },
        {
          ask: "A weight moved from <strong>1.0</strong> to <strong>0.7</strong> on a step where the gradient was <strong>1.5</strong>. What was the learning rate?",
          hint: "Work out how far it travelled, then ask what had to multiply the gradient to give that.",
          solution: [
            "Distance travelled: 1.0 - 0.7 = 0.3, and downwards, which matches a positive gradient.",
            "That distance is rate x gradient, so 0.3 = r x 1.5.",
            "r = 0.3 / 1.5 = 0.2.",
          ],
          answer: "0.2",
        },
      ],
    },
    {
      concept: "Momentum",
      worked: {
        ask: "A weight starts at <strong>1</strong> with learning rate <strong>0.1</strong>. The gradients over three steps are <strong>4, 0, 0</strong>: a slope, then a flat patch. Run plain SGD for three steps, then momentum with <strong>v &larr; 0.5v + g</strong> and <strong>w &larr; w - 0.1v</strong>, starting from v = 0.",
        solution: [
          "Plain SGD, step 1: 1 - 0.1 x 4 = 0.6.",
          "Step 2: the gradient is 0, so 0.6 - 0.1 x 0 = 0.6.",
          "Step 3: the same again, 0.6. SGD has stopped dead on the flat patch.",
          "Momentum, step 1: v = 0.5 x 0 + 4 = 4, and w = 1 - 0.1 x 4 = 0.6. The same first step, since there was no history to carry.",
          "Step 2: v = 0.5 x 4 + 0 = 2, and w = 0.6 - 0.1 x 2 = 0.4. It kept going on memory alone.",
          "Step 3: v = 0.5 x 2 + 0 = 1, and w = 0.4 - 0.1 x 1 = 0.3.",
          "Three steps on identical gradients: SGD reached 0.6 and stopped, momentum reached 0.3 and is still moving.",
        ],
        answer: "SGD: 0.6, 0.6, 0.6. Momentum: 0.6, 0.4, 0.3",
      },
      practice: [
        {
          ask: "Now <strong>v &larr; 0.9v + g</strong> and <strong>w &larr; w - 0.1v</strong>, starting at w = 0 and v = 0, with a steady gradient of <strong>1</strong> for three steps.",
          hint: "Keep two columns, v and w, and fill them one row at a time. Do not try to do both in your head at once.",
          solution: [
            "Step 1: v = 0.9 x 0 + 1 = 1, and w = 0 - 0.1 x 1 = -0.1.",
            "Step 2: v = 0.9 x 1 + 1 = 1.9, and w = -0.1 - 0.1 x 1.9 = -0.29.",
            "Step 3: v = 0.9 x 1.9 + 1 = 2.71, and w = -0.29 - 0.1 x 2.71 = -0.561.",
            "The steps are getting longer each time, 0.1 then 0.19 then 0.271, because the same gradient keeps agreeing with itself.",
          ],
          answer: "w = -0.1, then -0.29, then -0.561",
        },
        {
          ask: "Same rule with <strong>0.5</strong> momentum, w = 0, learning rate <strong>0.1</strong>, but now the gradients swing: <strong>2, -2, 2</strong>. Run three steps, and compare with plain SGD on the same gradients.",
          hint: "The velocity carries the previous gradient into the next step, so a sign flip partly cancels rather than reversing.",
          solution: [
            "Step 1: v = 0.5 x 0 + 2 = 2, and w = 0 - 0.1 x 2 = -0.2.",
            "Step 2: v = 0.5 x 2 + (-2) = -1, and w = -0.2 - 0.1 x (-1) = -0.1.",
            "Step 3: v = 0.5 x (-1) + 2 = 1.5, and w = -0.1 - 0.1 x 1.5 = -0.25.",
            "Plain SGD on the same gradients: -0.2, then 0, then -0.2. It swings the full distance every time.",
            "The velocities, 2 then -1 then 1.5, are smaller than the gradients that made them. An alternating direction partly cancels itself, which is exactly what you want across a narrow gully.",
          ],
          answer: "Momentum: -0.2, -0.1, -0.25. SGD: -0.2, 0, -0.2",
        },
        {
          ask: "With <strong>v &larr; 0.9v + g</strong> and a gradient that stays at <strong>g</strong> forever, what value does v settle at?",
          hint: "Settled means the next v equals the one before it. Give that common value a name and solve.",
          solution: [
            "If v has settled, feeding it through the rule returns the same number: v = 0.9v + g.",
            "Subtract 0.9v from both sides: v - 0.9v = g, so 0.1v = g.",
            "v = 10g.",
            "So a consistent direction eventually moves ten times as fast as its gradient alone would. That is the effective horizon of about ten steps, derived rather than asserted.",
          ],
          answer: "v = 10g",
        },
      ],
    },
    {
      concept: "A step size per parameter",
      worked: {
        ask: "Two weights, one with a typical gradient of <strong>0.8</strong> and one with <strong>0.02</strong>, share a learning rate of <strong>0.1</strong>. How far does each move under plain SGD? Then: a steady gradient's average square is its own square, so what does dividing the step by the square root of that average do?",
        solution: [
          "Plain SGD, first weight: 0.1 x 0.8 = 0.08.",
          "Plain SGD, second weight: 0.1 x 0.02 = 0.002.",
          "0.08 / 0.002 = 40, so one weight moves forty times as far as the other, and no single learning rate suits both.",
          "Now the per-parameter rule. For a steady gradient of 0.8 the average of its squares is 0.8 x 0.8 = 0.64, whose square root is 0.8.",
          "The step is the learning rate times gradient divided by that root: 0.8 / 0.8 = 1, so the step is 0.1.",
          "For the second: 0.02 x 0.02 = 0.0004, whose square root is 0.02, and 0.02 / 0.02 = 1. Its step is 0.1 as well.",
          "The gradient's scale has been divided out and only its direction is left.",
        ],
        answer: "0.08 against 0.002 under SGD; 0.1 each under the per-parameter rule",
      },
      practice: [
        {
          ask: "A weight's gradient has been steady at <strong>0.3</strong>. What is the average of its squares, what is the square root of that, and what step does the rule take with a learning rate of <strong>0.1</strong>?",
          hint: "Steady means every square is the same, so the average of them is that square.",
          solution: [
            "0.3 x 0.3 = 0.09, and that is the average too, since every term is the same.",
            "The square root of 0.09 is 0.3.",
            "0.3 / 0.3 = 1, so the step is 0.1 x 1 = 0.1.",
          ],
          answer: "0.09, then 0.3, and a step of 0.1",
        },
        {
          ask: "Multiply <em>every</em> gradient in the network by <strong>100</strong>. What happens to plain SGD's steps, and what happens to the per-parameter rule's?",
          hint: "Look at where the gradient appears in each rule: once, or above and below?",
          solution: [
            "Plain SGD multiplies the gradient by the learning rate, so every step becomes 100 times longer, and a run that was stable is now very unlikely to be.",
            "In the per-parameter rule the gradient appears on top, and its square appears underneath the square root.",
            "100 on top and the square root of 100 x 100 = 10000, which is 100, underneath: the factors cancel.",
            "So the steps are unchanged. This is why the same learning rate works across wildly different layers, and why it is roughly the step length itself.",
          ],
          answer: "SGD's steps grow 100 times; the per-parameter rule's do not move",
        },
        {
          ask: "Which weight moves further under plain SGD, one with gradient <strong>0.5</strong> or one with <strong>0.05</strong>, and by what factor?",
          hint: "The learning rate is shared, so it cannot be what breaks the tie.",
          solution: [
            "The step is rate x gradient, and both share the rate.",
            "0.5 / 0.05 = 10.",
            "The first moves ten times as far. Over a network where gradients differ by orders of magnitude, that is the problem the per-parameter rule exists to fix.",
          ],
          answer: "The first, by a factor of 10",
        },
      ],
    },
    {
      concept: "What the optimizer costs",
      worked: {
        ask: "A <strong>7 billion</strong> parameter model trains in fp32, four bytes a number. How much memory do the weights take, and how much does Adam add on top?",
        solution: [
          "Weights: 7 billion x 4 bytes = 28 billion bytes, so 28 GB.",
          "The gradients are one number per parameter too: another 28 GB.",
          "Adam keeps two running averages per parameter, one of the gradient and one of its square: 28 + 28 = 56 GB.",
          "Total: 28 + 28 + 56 = 112 GB.",
          "Per parameter that is 4 + 4 + 4 + 4 = 16 bytes, and not one activation has been stored yet.",
        ],
        answer: "28 GB of weights, 112 GB in all, 16 bytes per parameter",
      },
      practice: [
        {
          ask: "A <strong>1.5 billion</strong> parameter model, Adam, fp32. How much memory before any activations?",
          hint: "You already know the per-parameter figure. Do not rebuild it.",
          solution: ["Adam at fp32 costs 16 bytes per parameter.", "1.5 x 16 = 24, so 24 GB."],
          answer: "24 GB",
        },
        {
          ask: "Plain SGD with no momentum at all keeps no running averages. How many bytes per parameter is that at fp32, and how does the 7B model's figure change?",
          hint: "Count what still has to exist for a step to happen.",
          solution: [
            "Weights at 4 bytes and gradients at 4 bytes, and nothing else: 4 + 4 = 8 bytes per parameter.",
            "For 7 billion: 7 x 8 = 56, so 56 GB.",
            "Half of Adam's 112 GB. The optimizer's state is the larger half of training memory before activations, which is rarely where people look first.",
          ],
          answer: "8 bytes per parameter, so 56 GB instead of 112",
        },
        {
          ask: "You have <strong>80</strong> GB. Ignoring activations entirely, how many parameters can you train with Adam at fp32?",
          hint: "One division, using the per-parameter figure.",
          solution: [
            "16 bytes per parameter, so the count is 80 divided by 16, in billions.",
            "80 / 16 = 5.",
            "5 billion parameters, and that is before a single activation, so the real figure is well below it.",
          ],
          answer: "About 5 billion",
        },
      ],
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
        "Copy a page, then copy the copy. If each pass makes the marks a tenth stronger, it is harmless once and a factor of 117 after fifty passes.",
        "A layer does the same to the numbers passing through it. At 0.9 per layer, fifty layers give 0.005. Activations overflow or vanish, and gradients do the same on the way back.",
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
        "A neuron adds up 1024 terms. Weights drawn too wide make the sum large, too narrow make it small. The right width depends on the input count and the activation.",
        "For ReLU, draw them from a bell curve whose typical distance from zero is the square root of 2 divided by the input count. At 1024 inputs that is 0.044, which leaves the scale roughly unchanged.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "n=64", value: 0.177 },
          { label: "n=256", value: 0.088 },
          { label: "n=1024", value: 0.044, role: "subject" },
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
        "Initialization fixes the scale before any training has happened. The optimizer then starts moving the weights, and the careful argument about widths stops holding.",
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
        "Reset every page to a standard brightness before passing it on. Take the six numbers at one position, subtract their mean of 5.0, divide by their spread of 1.10.",
        "Whatever arrived, what leaves has mean 0 and spread 1. Then a learned scale and shift, two numbers per feature, let the layer undo it where that helps. This is <strong>layer normalization</strong>.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "f1", value: 4.2 },
          { label: "f2", value: 5.8 },
          { label: "f3", value: 3.1, role: "compare" },
          { label: "f4", value: 6.4, role: "subject" },
          { label: "f5", value: 4.9 },
          { label: "f6", value: 5.6 },
        ],
        yMax: 8,
        yLabel: "before, mean 5.0",
        rule: { at: 5, label: "mean" },
      },
      facts: {
        rows: [
          ["Before", "4.2 5.8 3.1 6.4 4.9 5.6"],
          ["Mean, spread", "5.0, 1.10"],
          ["After", "-0.73 0.73 -1.73 1.28 -0.09 0.55"],
        ],
      },
    },
    {
      label: "Across what",
      kind: "Variation",
      body: [
        "Batch normalization takes its statistics across the batch, one feature at a time. That ties examples to each other, behaves differently at batch size 2 and 256, and needs running averages kept for inference.",
        "Layer normalization takes them across the features of one example. No coupling, no batch-size dependence, nothing extra at inference. Sequence models use it for those reasons.",
      ],
      state: {
        kind: "flow",
        nodes: [
          {
            id: "bn",
            label: "BatchNorm",
            sub: "across examples",
            x: 0.6,
            y: 0.9,
            w: 2.4,
            role: "compare",
          },
          {
            id: "bn2",
            label: "needs the batch",
            sub: "running stats at inference",
            x: 5.0,
            y: 0.9,
            w: 3.4,
            role: "compare",
          },
          {
            id: "ln",
            label: "LayerNorm",
            sub: "across features",
            x: 0.6,
            y: 3.3,
            w: 2.4,
            role: "subject",
          },
          {
            id: "ln2",
            label: "one example at a time",
            sub: "nothing stored",
            x: 5.0,
            y: 3.3,
            w: 3.4,
            role: "subject",
          },
        ],
        edges: [
          { from: "bn", to: "bn2", role: "compare" },
          { from: "ln", to: "ln2", role: "subject" },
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
          { label: "LayerNorm", value: 2, role: "compare" },
          { label: "RMSNorm", value: 1, role: "subject" },
        ],
        yMax: 3,
        yLabel: "learned parameters per feature",
      },
    },
    {
      label: "The residual path",
      kind: "Step",
      body: [
        "Add the input of a block to its output: y = x + f(x). On the way back the blame splits in two, and one copy reaches x without being multiplied by anything.",
        "That copy cannot vanish however many blocks it passes through. Normalization controls the scale inside a block; the residual gives the gradient a route around every one of them.",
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
          { from: "x", to: "a", label: "residual", dashed: true, role: "subject" },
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
  practice: [
    {
      concept: "Fifty small factors",
      worked: {
        ask: "Each layer multiplies the scale of what passes through it by <strong>2</strong>. What has happened after <strong>10</strong> layers? And if each layer multiplies by <strong>0.5</strong> instead?",
        solution: [
          "Layers compound rather than add, so this is a repeated multiplication, not a sum.",
          "Square and square again rather than multiplying ten times: 2 x 2 = 4, then 4 x 4 = 16, then 16 x 16 = 256.",
          "That is eight layers. Two more: 256 x 2 = 512, and 512 x 2 = 1024.",
          "At 0.5 a layer the same count runs the other way: 1 / 1024, which is about 0.001.",
          "Neither factor looks alarming on one layer. Ten layers put a thousandfold between them.",
        ],
        answer: "1,024 times larger; about one thousandth as large",
      },
      practice: [
        {
          ask: "Each layer multiplies the scale by <strong>3</strong>. What is the scale after <strong>4</strong> layers?",
          hint: "Square it, then square the result. Two multiplications instead of four.",
          solution: ["3 x 3 = 9.", "9 x 9 = 81."],
          answer: "81",
        },
        {
          ask: "After <strong>3</strong> layers the scale has grown by a factor of <strong>8</strong>. What is each layer doing?",
          hint: "Every layer does the same thing, so you want the number that gives 8 when used three times.",
          solution: [
            "Call the per-layer factor f. Then f x f x f = 8.",
            "2 x 2 x 2 = 8, so f = 2.",
            "A factor of 2 a layer is barely visible on one layer and a factor of 1,024 by layer ten.",
          ],
          answer: "Each layer multiplies by 2",
        },
        {
          ask: "Layer A multiplies the scale by <strong>4</strong> and layer B by <strong>0.5</strong>. What does one A-then-B pair do, and what do <strong>6</strong> pairs do?",
          hint: "Work out the pair as a single factor first. Then it is the same compounding as before.",
          solution: [
            "One pair: 4 x 0.5 = 2.",
            "Six pairs is that factor six times: 2 x 2 = 4, 4 x 4 = 16, and 16 x 4 = 64.",
            "Layers that shrink do not cancel layers that grow unless they match exactly. Here they leave a steady doubling, and twelve layers multiply the signal by 64.",
          ],
          answer: "The pair doubles; six pairs multiply by 64",
        },
        {
          ask: "Each layer multiplies by <strong>0.9</strong>. How much survives <strong>2</strong> layers, and <strong>4</strong>? The lesson gives 0.005 at fifty layers: is 0.9 a small problem or a large one?",
          hint: "Square, then square again. Then compare the two-layer figure with the fifty-layer one.",
          solution: [
            "Two layers: 0.9 x 0.9 = 0.81.",
            "Four layers: 0.81 x 0.81 = 0.6561.",
            "Losing a tenth per layer is nothing over two layers and almost everything over fifty, where only 0.005 is left.",
            "Depth is what turns a harmless per-layer factor into a fatal one. The factor never changed.",
          ],
          answer: "0.81 and 0.6561; harmless shallow, fatal deep",
        },
      ],
    },
    {
      concept: "Initialization sets the factor",
      worked: {
        ask: "For ReLU, weights are drawn with a typical distance from zero of <strong>&radic;(2 / n)</strong>, where n is the number of inputs. What is that width for <strong>n = 8</strong>, and for <strong>n = 32</strong>?",
        solution: [
          "Do the division first and the root second, choosing n so the root comes out exactly.",
          "At n = 8: 2 / 8 = 0.25.",
          "The square root of 0.25 is 0.5, because 0.5 x 0.5 = 0.25.",
          "At n = 32: 2 / 32 = 0.0625.",
          "The square root of 0.0625 is 0.25, because 0.25 x 0.25 = 0.0625.",
          "Four times the inputs halved the width, which is what a square root does to a factor of four.",
        ],
        answer: "0.5 at n = 8, and 0.25 at n = 32",
      },
      practice: [
        {
          ask: "What weight width does the rule give for <strong>n = 128</strong>?",
          hint: "Divide first. The answer is an exact eighth, so check your root by squaring it.",
          solution: ["2 / 128 = 0.015625.", "0.125 x 0.125 = 0.015625, so the root is 0.125."],
          answer: "0.125",
        },
        {
          ask: "What weight width does the rule give for <strong>n = 200</strong>?",
          hint: "The division lands on a familiar number whose root you already know.",
          solution: ["2 / 200 = 0.01.", "0.1 x 0.1 = 0.01, so the root is 0.1."],
          answer: "0.1",
        },
        {
          ask: "Which input count would the rule answer with a width of <strong>0.05</strong>?",
          hint: "Undo the square root before you undo the division.",
          solution: [
            "Square both sides: 0.05 x 0.05 = 0.0025, so 2 / n = 0.0025.",
            "n = 2 / 0.0025 = 800.",
            "Check forwards: 2 / 800 = 0.0025, whose root is 0.05.",
          ],
          answer: "800 inputs",
        },
        {
          ask: "The lesson's table gives <strong>0.088</strong> at 256 inputs and <strong>0.044</strong> at 1,024. Why does four times the inputs halve the width rather than quartering it?",
          hint: "Which of the two operations in the rule does the factor of four have to pass through?",
          solution: [
            "Four times the inputs makes 2 / n four times smaller.",
            "The square root is taken after that division, and the root of a quarter is a half.",
            "0.088 / 2 = 0.044, which is what the table shows.",
            "So widths shrink slowly with width: going from 256 to 4,096 inputs, sixteen times more, only divides the weights by four.",
          ],
          answer: "The root of a quarter is a half, so the width halves",
        },
      ],
    },
    {
      concept: "Normalize the activations",
      worked: {
        ask: "A position carries five features: <strong>[1, 3, 4, 5, 7]</strong>. Normalize them to mean 0 and spread 1.",
        solution: [
          "Subtract the mean first, because the spread is measured from the mean and you need it anyway.",
          "Mean: (1 + 3 + 4 + 5 + 7) / 5 = 4.",
          "Deviations: 1 - 4 = -3, 3 - 4 = -1, 4 - 4 = 0, 5 - 4 = 1, 7 - 4 = 3.",
          "Square them and average: (9 + 1 + 0 + 1 + 9) / 5 = 4. That is the variance.",
          "The spread is its square root: the root of 4 is 2.",
          "Divide each deviation by 2: -1.5, -0.5, 0, 0.5, 1.5.",
          "Check: they add to 0, and their squares average (2.25 + 0.25 + 0 + 0.25 + 2.25) / 5 = 1.",
        ],
        answer: "[-1.5, -0.5, 0, 0.5, 1.5]",
      },
      practice: [
        {
          ask: "Normalize <strong>[2, 2, 6, 6]</strong>.",
          hint: "Four numbers, so divide by 4 at both the mean and the variance step.",
          solution: [
            "Mean: (2 + 2 + 6 + 6) / 4 = 4.",
            "Deviations: -2, -2, 2, 2.",
            "Variance: (4 + 4 + 4 + 4) / 4 = 4, so the spread is 2.",
            "Divide: -1, -1, 1, 1.",
          ],
          answer: "[-1, -1, 1, 1]",
        },
        {
          ask: "Take the worked example's <strong>[1, 3, 4, 5, 7]</strong> and (a) add 10 to every feature, (b) multiply every feature by 3. What does normalization give in each case?",
          hint: "Do (a) by tracking the deviations rather than recomputing from scratch, and expect the same trick to work for (b).",
          solution: [
            "(a) The values become [11, 13, 14, 15, 17] and the mean becomes 14, since adding 10 to every number adds 10 to the mean.",
            "Every deviation is therefore unchanged: -3, -1, 0, 1, 3, so the spread is still 2 and the output is [-1.5, -0.5, 0, 0.5, 1.5].",
            "(b) The values become [3, 9, 12, 15, 21] and the mean becomes 3 x 4 = 12.",
            "Deviations: -9, -3, 0, 3, 9, which are the old ones times 3.",
            "Variance: (81 + 9 + 0 + 9 + 81) / 5 = 36, so the spread is 6, which is the old 2 times 3.",
            "Dividing deviations by spread: -9 / 6 = -1.5, and so on. The same output again.",
            "Normalization throws away the level and the scale of what arrives. That is exactly what it is for, and exactly why a learned scale and shift are put back afterwards.",
          ],
          answer: "[-1.5, -0.5, 0, 0.5, 1.5] in both cases",
        },
        {
          ask: "Every one of a position's six features is <strong>5</strong>. What does normalization try to do, and what does it actually produce?",
          hint: "Get as far as the deviations and look at what the next step asks you to divide by.",
          solution: [
            "Mean: (5 + 5 + 5 + 5 + 5 + 5) / 6 = 5.",
            "Every deviation is 5 - 5 = 0, so the variance is 0 and the spread is 0.",
            "The next step divides by that spread, which cannot be done.",
            "Implementations add a tiny number under the root to keep it finite, so the output is six zeros.",
            "Nothing was lost: a position whose features are all identical carries no pattern to pass on, only a level, and the level is what normalization removes.",
          ],
          answer: "Division by zero; with the usual epsilon it outputs all zeros",
        },
      ],
    },
    {
      concept: "Why the weights cannot all start the same",
      worked: {
        ask: "Two hidden units both start with weights <strong>[0.5, 0.5]</strong> and bias <strong>0</strong>, both feed the output with weight <strong>1</strong>, and the input is <strong>x = [1, 2]</strong> with ReLU. Show the two units are still identical after one step.",
        solution: [
          "Forward, unit 1: 0.5 x 1 + 0.5 x 2 = 1.5, plus a bias of 0, and ReLU passes it: h1 = 1.5.",
          "Unit 2 has the same weights and the same input, so it computes the same number: h2 = 1.5.",
          "Output: 1 x 1.5 + 1 x 1.5 = 3.",
          "Backward with a blame of 1 at the output. The blame reaching each unit is 1 times its outgoing weight, and both outgoing weights are 1, so each receives 1.",
          "Both pre-activations are positive, so both ReLU slopes are 1 and both still carry 1.",
          "Unit 1's gradients: 1 x 1 = 1 on its first weight, and 1 x 2 = 2 on its second.",
          "Unit 2's gradients are computed from the same blame and the same inputs: 1 and 2 again.",
          "Identical weights plus identical updates give identical weights, so the argument repeats at every step, forever.",
        ],
        answer: "Both units get the same gradients, [1, 2], and stay identical for good",
      },
      practice: [
        {
          ask: "Keep the weights equal but give the second unit a bias of <strong>1</strong> instead of 0, with the same <strong>x = [1, 2]</strong>. Do the two units now compute different things?",
          hint: "Run both units forward and compare the numbers they hand on.",
          solution: [
            "Unit 1: 0.5 x 1 + 0.5 x 2 = 1.5, plus 0, so h1 = 1.5.",
            "Unit 2: the same sum of 1.5, plus 1, so h2 = 2.5.",
            "The outputs differ, so the layer is no longer one unit copied twice.",
            "It is a thin fix, though: both units are still on ReLU's positive branch with the same outgoing weight, so their weight rows receive identical gradients and move together. Only the biases hold them apart.",
            "Random weights break the symmetry in the weights themselves, which is why that, and not a bias trick, is what is actually done.",
          ],
          answer:
            "Yes, 1.5 against 2.5 — but only the biases differ, so it is a fragile way to do it",
        },
        {
          ask: "Set <em>every</em> weight and bias in that network to <strong>0</strong>, with ReLU. What does it output, and which numbers receive a gradient on the first step?",
          hint: "Walk forward to the output, then follow the blame back and ask what each gradient is being multiplied by.",
          solution: [
            "Forward: each hidden total is 0 x 1 + 0 x 2 + 0 = 0, so both units output 0.",
            "The output unit's weights are zero as well, so it computes 0 x 0 + 0 x 0 + 0 = 0.",
            "Gradient on an output weight: blame x the hidden value it carried, and that value is 0, so it is 0.",
            "Blame reaching a hidden unit: blame x its outgoing weight, and that weight is 0, so no blame arrives, and every first-layer gradient is 0 too.",
            "The output bias carries a 1 whatever happens, so it alone receives the blame and moves.",
            "Next step the weights are all still 0, so the same thing happens again. The network predicts one constant forever.",
            "All-zero is worse than all-equal: not only are the units identical, nothing moves at all.",
          ],
          answer: "It outputs 0; only the output bias gets a gradient, and it stays stuck",
        },
        {
          ask: "A hidden layer of <strong>100</strong> units is initialised with every weight and bias the same. How much does that layer actually give you?",
          hint: "Apply the worked example's argument to any two of the hundred.",
          solution: [
            "Pick any two of the units. They see the same inputs with the same weights, so they produce the same number.",
            "Their outgoing weights are equal as well, so they receive the same blame and the same updates, and they stay equal.",
            "The argument holds for every pair, so all 100 stay identical at every step.",
            "The layer computes one unit's worth of function and bills you for a hundred.",
          ],
          answer: "One distinct unit, copied 100 times",
        },
      ],
    },
  ],
};

export const convolutions: Lesson = {
  id: "convolutional-networks",
  title: "Convolutions",
  summary: "One small window slid across the image, and the assumption that makes it work.",
  steps: [
    {
      label: "A dense layer on an image",
      kind: "Cost",
      body: [
        "A 224 by 224 colour image is 150,528 numbers. One dense layer to 1,000 units needs 150.5 million weights.",
        "The count is not the worst of it. Laying the pixels in one long list throws away which were next to each other, so a cat in the corner must be learned separately from the same cat in the middle.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "im", label: "image", sub: "224 x 224 x 3", x: 0.4, y: 2.4, w: 2.4 },
          { id: "fl", label: "flatten", sub: "150,528", x: 3.8, y: 2.4, w: 2.2 },
          { id: "d", label: "dense", sub: "1,000 units", x: 7.0, y: 2.4, w: 2.2, role: "subject" },
        ],
        edges: [
          { from: "im", to: "fl" },
          { from: "fl", to: "d", label: "150.5M weights", role: "subject" },
        ],
      },
    },
    {
      label: "A small window instead",
      kind: "Concept",
      body: [
        "Cut a 3 by 3 hole in a card and lay it on the image. Through it you see 9 pixels across 3 colour channels: 27 numbers.",
        "Dot them with 27 weights, add a bias, apply the bend: one output. Slide the card one step and do it again with <em>the same</em> 27 weights. That sliding weighted sum is a <strong>convolution</strong>.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "p1", value: 0.2, muted: true, role: "muted" },
          { label: "p2", value: 0.6, muted: true, role: "muted" },
          { label: "p3", value: 0.9, role: "subject" },
          { label: "p4", value: 1.4, role: "subject" },
          { label: "p5", value: 0.5, role: "subject" },
          { label: "p6", value: 0.3, muted: true, role: "muted" },
          { label: "p7", value: 0.8, muted: true, role: "muted" },
          { label: "p8", value: 0.4, muted: true, role: "muted" },
        ],
        yMax: 1.8,
        yLabel: "window at position 4",
      },
    },
    {
      label: "The same weights, everywhere",
      kind: "Step",
      body: [
        "Slide the card along and the numbers written on it do not change. 64 different cards over a 3-channel input cost 64 x 27 weights plus 64 biases: 1,792 parameters.",
        "That is 84,000 times fewer than the dense layer, and every one of the 64 is applied at all 50,176 positions.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "p1", value: 0.2, muted: true, role: "muted" },
          { label: "p2", value: 0.6, muted: true, role: "muted" },
          { label: "p3", value: 0.9, muted: true, role: "muted" },
          { label: "p4", value: 1.4, muted: true, role: "muted" },
          { label: "p5", value: 0.5, role: "subject" },
          { label: "p6", value: 0.3, role: "subject" },
          { label: "p7", value: 0.8, role: "subject" },
          { label: "p8", value: 0.4, muted: true, role: "muted" },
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
        "Using one card everywhere states a claim: a pattern means the same thing wherever it appears. An edge detector that works in the corner works in the centre.",
        "For photographs it is close to true. For a table where column 3 is a timestamp and column 40 is a country code it is nonsense, and a convolution there does worse than a dense layer.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "1", value: 0.1 },
          { label: "2", value: 0.9, role: "subject" },
          { label: "3", value: 0.2 },
          { label: "4", value: 0.1 },
          { label: "5", value: 0.1 },
          { label: "6", value: 0.9, role: "subject" },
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
        "One 3 by 3 layer sees 3 pixels across. Stack two and the second sees 5, because each of its inputs already summarised 3. Each further layer adds 2.",
        "Ten layers reach 21 pixels. Halving the image between layers grows it much faster, which is how a network that only looks at 3 by 3 patches ends up responding to a whole object.",
      ],
      state: {
        kind: "graph",
        f: (n: number) => 2 * n + 1,
        domain: [0, 12],
        yRange: [0, 28],
        points: [
          { x: 1, label: "3", role: "compare" },
          { x: 10, label: "21", role: "subject" },
        ],
        xLabel: "stacked 3x3 layers",
        yLabel: "receptive field (pixels)",
      },
    },
    {
      label: "Space traded for channels",
      kind: "Variation",
      body: [
        "A typical network halves the height and width at each stage and doubles the number of channels. 224 by 224 by 3 becomes 7 by 7 by 512.",
        "Early layers hold many positions and few features at each one. Late layers hold few positions and many features.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "a", label: "224/3ch", x: 0.2, y: 2.4, w: 1.6, role: "compare" },
          { id: "b", label: "56/64ch", x: 2.4, y: 2.4, w: 1.6 },
          { id: "c", label: "28/128ch", x: 4.6, y: 2.4, w: 1.7 },
          { id: "d", label: "14/256ch", x: 6.9, y: 2.4, w: 1.7 },
          { id: "e", label: "7/512ch", x: 9.2, y: 2.4, w: 1.6, role: "subject" },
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
        "The weights are tiny and the arithmetic is not, because every card runs at every position. Convolutions are compute-bound in a way dense layers of the same parameter count are not.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "ResNet-18", value: 1.8 },
          { label: "ResNet-34", value: 3.6 },
          { label: "ResNet-50", value: 3.8 },
          { label: "ResNet-101", value: 7.6 },
          { label: "ResNet-152", value: 11.3, role: "subject" },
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
          {
            id: "c",
            label: "convolution",
            sub: "local, weights shared",
            x: 0.5,
            y: 0.9,
            w: 2.8,
            role: "subject",
          },
          { id: "c2", label: "cheap, assumes locality", x: 5.2, y: 0.9, w: 3.4, role: "subject" },
          {
            id: "a",
            label: "attention",
            sub: "global, weights from data",
            x: 0.5,
            y: 3.3,
            w: 2.8,
            role: "compare",
          },
          { id: "a2", label: "costly, assumes nothing", x: 5.2, y: 3.3, w: 3.4, role: "compare" },
        ],
        edges: [
          { from: "c", to: "c2", role: "subject" },
          { from: "a", to: "a2", role: "compare" },
        ],
      },
    },
  ],
  practice: [
    {
      concept: "Sliding the card",
      worked: {
        ask: "An image has <strong>3 rows and 5 columns</strong>, every row reading <strong>[0, 0, 0, 3, 3]</strong>. Slide the 3 by 3 kernel whose every row is <strong>[1, 0, -1]</strong> across it, with stride 1 and no padding. What comes out?",
        solution: [
          "The card is 3 wide and the image is 5 wide, so it fits in 3 places: columns 1 to 3, 2 to 4, and 3 to 5. The output is 1 row of 3.",
          "Position 1 sees columns 1 to 3, which are [0, 0, 0] in every row.",
          "One row of it: 1 x 0 + 0 x 0 + (-1) x 0 = 0. Three identical rows, so the cell is 0 + 0 + 0 = 0.",
          "Position 2 sees columns 2 to 4, which are [0, 0, 3] in every row.",
          "One row: 1 x 0 + 0 x 0 + (-1) x 3 = -3. Three rows: -3 - 3 - 3 = -9.",
          "Position 3 sees columns 3 to 5, which are [0, 3, 3] in every row.",
          "One row: 1 x 0 + 0 x 3 + (-1) x 3 = -3. Three rows again: -9.",
          "Nine multiplications and a sum per output cell, and the middle column of the kernel never contributed anything, because its weights are 0.",
          "The output says: flat on the left, a strong response where the step from 0 to 3 falls inside the window. The kernel has found the edge, and nothing told it where to look.",
        ],
        answer: "[0, -9, -9]",
      },
      practice: [
        {
          ask: "Apply the same <strong>[1, 0, -1]</strong> kernel to a 3 by 3 patch whose every entry is <strong>4</strong>.",
          hint: "Do one row, then ask whether the other two can differ.",
          solution: [
            "One row: 1 x 4 + 0 x 4 + (-1) x 4 = 0.",
            "All three rows are the same, so the total is 0 + 0 + 0 = 0.",
            "A flat patch gives zero whatever its brightness, because the +1 and -1 columns cancel. The filter answers one question only: is the left side brighter than the right?",
          ],
          answer: "0",
        },
        {
          ask: "Apply the same kernel to a patch whose every row is <strong>[3, 3, 0]</strong> — the same edge, the other way round.",
          hint: "The arithmetic is the worked example's, with the numbers swapped end to end.",
          solution: [
            "One row: 1 x 3 + 0 x 3 + (-1) x 0 = 3.",
            "Three rows: 3 + 3 + 3 = 9.",
            "The worked example gave -9 for a dark-to-light step and this gives +9 for light-to-dark. The size says how sharp the edge is; the sign says which way it runs.",
          ],
          answer: "9",
        },
        {
          ask: "Now use a <em>horizontal</em> edge kernel, rows <strong>[1, 1, 1]</strong>, <strong>[0, 0, 0]</strong> and <strong>[-1, -1, -1]</strong>, on the vertical-edge patch whose every row is <strong>[0, 0, 3]</strong>. What do you get, and what does that say about filters?",
          hint: "This time the rows of the kernel differ and the rows of the patch do not. Work down the rows.",
          solution: [
            "Top row: 1 x 0 + 1 x 0 + 1 x 3 = 3.",
            "Middle row: all weights are 0, so it contributes 0.",
            "Bottom row: (-1) x 0 + (-1) x 0 + (-1) x 3 = -3.",
            "Total: 3 + 0 - 3 = 0.",
            "The patch has a perfectly good edge in it and this filter reports nothing, because the edge runs the wrong way. What a filter can see is decided entirely by the numbers written on the card, and those are learned.",
          ],
          answer: "0 — a horizontal detector is blind to a vertical edge",
        },
      ],
    },
    {
      concept: "How big is the output",
      worked: {
        ask: "A <strong>32 by 32</strong> input, a <strong>3 by 3</strong> kernel, stride <strong>1</strong>, no padding. What size comes out? And with padding <strong>1</strong>?",
        solution: [
          "Count the places the card can sit: it starts flush left and its last position is flush right.",
          "The rule is (input - kernel + 2 x padding) / stride + 1, rounded down.",
          "No padding: (32 - 3 + 0) / 1 + 1 = 30. So 30 by 30.",
          "Two pixels are lost in each direction, one at each edge, because the card cannot hang over the side.",
          "With padding 1 a ring of zeros is added all round: (32 - 3 + 2) / 1 + 1 = 32. So 32 by 32.",
          "That is why 3 by 3 convolutions are almost always padded by 1: the size survives the layer, so depth is free to add.",
        ],
        answer: "30 by 30, and 32 by 32 with padding 1",
      },
      practice: [
        {
          ask: "A <strong>28 by 28</strong> input, a <strong>5 by 5</strong> kernel, stride <strong>1</strong>, no padding. What comes out?",
          hint: "The same rule. A larger card loses more at the edges.",
          solution: ["(28 - 5 + 0) / 1 + 1 = 24.", "So 24 by 24, four pixels smaller each way."],
          answer: "24 by 24",
        },
        {
          ask: "A <strong>224 by 224</strong> input, a <strong>3 by 3</strong> kernel, stride <strong>2</strong>, padding <strong>1</strong>. What comes out?",
          hint: "Do the bracket first, then the division, and remember it rounds down before the +1.",
          solution: [
            "Bracket: 224 - 3 + 2 = 223.",
            "Divide by the stride and round down: 223 / 2 = 111.5, which rounds down to 111.",
            "Add one: 111 + 1 = 112.",
            "So 112 by 112: a stride of 2 halves the side. This is the halving that takes 224 to 7 in five stages.",
          ],
          answer: "112 by 112",
        },
        {
          ask: "What padding keeps the size unchanged for a <strong>5 by 5</strong> kernel at stride 1? State the rule for any odd kernel size k.",
          hint: "Set the output equal to the input in the rule and solve for the padding.",
          solution: [
            "Keeping the size means (input - 5 + 2p) / 1 + 1 = input.",
            "So input - 5 + 2p = input - 1, which gives 2p = 4 and p = 2.",
            "In general 2p = k - 1, so p = (k - 1) / 2: 1 for a 3 by 3, 2 for a 5 by 5, 3 for a 7 by 7.",
            "Even kernel sizes have no such padding, which is one reason they are rare.",
          ],
          answer: "Padding 2; in general (k - 1) / 2",
        },
      ],
    },
    {
      concept: "Cheap in parameters",
      worked: {
        ask: "Count the parameters of <strong>64</strong> filters of size <strong>3 by 3</strong> over a <strong>3</strong>-channel input, and compare with a dense layer taking all <strong>150,528</strong> pixels to <strong>1,000</strong> units.",
        solution: [
          "One filter covers 3 x 3 positions across 3 channels, so it holds 3 x 3 x 3 = 27 weights.",
          "64 filters: 64 x 27 = 1728 weights.",
          "One bias per filter, not per position: 1728 + 64 = 1792 parameters.",
          "The dense layer: 150528 x 1000 = 150528000 weights.",
          "Divide: 150528000 / 1792 = 84000.",
          "The convolution holds 84,000 times fewer numbers, and it applies each of them at every position in the image rather than at one.",
        ],
        answer: "1,792 against 150,528,000 — a factor of 84,000",
      },
      practice: [
        {
          ask: "A <strong>3 by 3</strong> convolution with <strong>64</strong> input channels and <strong>64</strong> output channels. How many parameters?",
          hint: "A filter now has to cover every input channel, and there is one filter per output channel.",
          solution: [
            "One filter: 3 x 3 x 64 = 576 weights.",
            "64 of them: 576 x 64 = 36864.",
            "Plus 64 biases: 36864 + 64 = 36928.",
          ],
          answer: "36,928",
        },
        {
          ask: "A <strong>1 by 1</strong> convolution with <strong>256</strong> input channels and <strong>64</strong> output channels. How many parameters, and what is such a layer actually doing?",
          hint: "A 1 by 1 window sees one position. What is left for it to mix?",
          solution: [
            "One filter: 1 x 1 x 256 = 256 weights.",
            "64 filters: 256 x 64 = 16384, plus 64 biases, so 16448.",
            "It looks at a single position and mixes that position's 256 channels into 64. No neighbours are involved at all.",
            "It is a dense layer applied separately at every position, which is also what a transformer's MLP is.",
          ],
          answer: "16,448; it mixes channels at one position and nothing else",
        },
        {
          ask: "A <strong>32 by 32</strong> grayscale image. Compare a dense layer with <strong>100</strong> units against a <strong>3 by 3</strong> convolution with <strong>100</strong> filters.",
          hint: "Flatten the image for the dense count. For the conv, the image size does not come into it.",
          solution: [
            "Flattened the image is 32 x 32 = 1024 numbers.",
            "Dense: 1024 x 100 = 102400 weights plus 100 biases, so 102500.",
            "Conv: each filter holds 3 x 3 x 1 = 9 weights, so 9 x 100 = 900, plus 100 biases, so 1000.",
            "102500 / 1000 = 102.5, so the dense layer holds about a hundred times more.",
          ],
          answer: "102,500 against 1,000",
        },
        {
          ask: "The same convolution is run on a <strong>1,000 by 1,000</strong> image instead of a 32 by 32 one. What happens to its parameter count, and what happens to its arithmetic?",
          hint: "Ask which of the two depends on how many positions the card visits.",
          solution: [
            "The parameters are the numbers written on the cards, and there are the same cards whatever the image size. The count does not change at all.",
            "The arithmetic is the per-position cost times the number of positions, and that has gone up by about a thousand times.",
            "This is the trade in one line: a convolution is tiny to store and expensive to run, which is the opposite of a dense layer with the same parameter count.",
          ],
          answer: "Parameters unchanged; compute grows with the number of positions",
        },
      ],
    },
    {
      concept: "Depth widens the window",
      worked: {
        ask: "One <strong>3 by 3</strong> layer sees 3 pixels across. How much does a second one see, and what is the rule for n stacked 3 by 3 layers?",
        solution: [
          "The second layer looks at 3 neighbouring outputs of the first.",
          "Its middle input already summarised pixels 2 to 4, its left input pixels 1 to 3, and its right input pixels 3 to 5.",
          "Together that is pixels 1 to 5, so the second layer sees 5.",
          "Each further layer reaches one pixel further on each side, so it adds 2.",
          "Starting from 3 and adding 2 per extra layer gives 2n + 1 for n layers.",
          "Check: n = 1 gives 2 x 1 + 1 = 3, and n = 2 gives 2 x 2 + 1 = 5.",
        ],
        answer: "5 pixels; in general 2n + 1",
      },
      practice: [
        {
          ask: "How far does a stack of <strong>5</strong> such layers see?",
          hint: "Use the rule rather than drawing it.",
          solution: [
            "2 x 5 + 1 = 11.",
            "Eleven pixels across, from layers that each look at three.",
          ],
          answer: "11 pixels",
        },
        {
          ask: "How many stacked <strong>3 by 3</strong> layers are needed to see <strong>21</strong> pixels across?",
          hint: "Set the rule equal to 21 and solve for n.",
          solution: ["2n + 1 = 21, so 2n = 20.", "n = 10."],
          answer: "10 layers",
        },
        {
          ask: "One <strong>7 by 7</strong> layer and three stacked <strong>3 by 3</strong> layers both see 7 pixels across. With <strong>64</strong> channels in and out, how many weights does each hold?",
          hint: "Count one filter at a time, and use the 3 by 3 figure you worked out earlier.",
          solution: [
            "7 by 7: one filter holds 7 x 7 x 64 = 3136 weights, and there are 64 of them: 3136 x 64 = 200704.",
            "3 by 3: one such layer holds 36864 weights, as counted before.",
            "Three of them: 36864 x 3 = 110592.",
            "Almost half the weights for the same reach, and with two extra bends in between, which is why 3 by 3 stacks replaced large kernels.",
          ],
          answer: "200,704 against 110,592",
        },
      ],
    },
  ],
};

export const sequences: Lesson = {
  id: "sequence-models",
  title: "Sequence Models",
  summary: "One index card of notes carried forward, and the three ways that breaks.",
  steps: [
    {
      label: "Length is not fixed",
      kind: "Concept",
      body: [
        "A dense layer needs a fixed number of inputs. Sentences, log streams and audio do not have one, and padding every input to the longest wastes most of the compute.",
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
        "Read the sentence one word at a time, keeping notes on one index card. At each word you read the card, read the word, rewrite the card.",
        "The card is a vector h, and the same two weight matrices rewrite it at every step, whatever the length. A <strong>recurrent network</strong> is one small layer applied repeatedly to its own output.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "h0", label: "h0", x: 0.3, y: 2.4, w: 1.3, role: "compare" },
          { id: "s1", label: "step", sub: "x1", x: 2.3, y: 2.4, w: 1.6 },
          { id: "s2", label: "step", sub: "x2", x: 4.6, y: 2.4, w: 1.6 },
          { id: "s3", label: "step", sub: "x3", x: 6.9, y: 2.4, w: 1.6 },
          { id: "h3", label: "h3", x: 9.2, y: 2.4, w: 1.3, role: "subject" },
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
        "Draw one copy of the step per word and the loop becomes an ordinary feed-forward network, 4 layers deep for 4 words.",
        "Backpropagation then works unchanged. For a 2,048-token sequence it is a 2,048-layer network, and every layer holds the same matrix.",
      ],
      state: {
        kind: "network",
        layers: [3, 3, 3, 3],
        layerLabels: ["t=1", "t=2", "t=3", "t=4"],
        direction: "forward",
      },
    },
    {
      label: "The gradient travels the whole way",
      kind: "Limit",
      body: [
        "To learn that word 1 mattered to word 50, blame has to pass back through 49 copies of the same matrix. The Eigenvectors lesson says what repeated multiplication does: the largest eigenvalue takes over.",
        "Below 1 the signal decays to nothing; above 1 it explodes. 0.9 to the fiftieth power is 0.005. There is no setting that is stable in both directions.",
      ],
      state: {
        kind: "graph",
        f: (n: number) => Math.pow(0.9, n),
        domain: [0, 50],
        yRange: [0, 1.1],
        points: [
          { x: 10, label: "0.35", role: "compare" },
          { x: 50, label: "0.005", role: "bad" },
        ],
        xLabel: "steps back",
        yLabel: "gradient surviving",
      },
    },
    {
      label: "Gates push the limit back",
      kind: "Variation",
      body: [
        "An LSTM adds a second card updated by adding to it rather than rewriting it, with learned sigmoid gates deciding what to add, what to keep and what to read out.",
        "The additive path behaves like the residual connection: the gradient has a route that is not multiplied at every step. Useful range goes from tens of steps to hundreds.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "c", label: "cell state", x: 0.3, y: 1.0, w: 2.0, role: "subject" },
          { id: "g", label: "gates", sub: "forget, input, output", x: 3.2, y: 2.9, w: 2.8 },
          { id: "a", label: "+", x: 6.8, y: 1.0, w: 1.2 },
          {
            id: "c2",
            label: "cell state",
            sub: "next step",
            x: 8.6,
            y: 1.0,
            w: 2.0,
            role: "subject",
          },
        ],
        edges: [
          { from: "c", to: "a", label: "unmultiplied", role: "subject" },
          { from: "g", to: "a" },
          { from: "a", to: "c2", role: "subject" },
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
        "Whatever the model needs to remember has to fit on the card, and the card is the same size for a 10-token input and a 10,000-token one.",
        "At width 512 the model is compressing the entire past into 512 numbers at every step. What falls off is chosen by the weights, and there is no going back for it.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "10 tokens", value: 512, role: "compare" },
          { label: "100", value: 512 },
          { label: "1,000", value: 512 },
          { label: "10,000", value: 512, role: "subject" },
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
          { label: "recurrent", value: 2048, role: "subject" },
          { label: "attention", value: 1, role: "compare" },
        ],
        yMax: 2600,
        yLabel: "sequential steps, 2048 tokens",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Attention gives up the running card entirely. Every position reads every other position directly, in one step that is a single large matrix multiply.",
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
  practice: [
    {
      concept: "One state, carried forward",
      worked: {
        ask: "A one-number card is rewritten by <strong>h &larr; 0.5h + x</strong>, starting from <strong>h = 0</strong>. Run three steps with the inputs <strong>2, 2, 2</strong>.",
        solution: [
          "Each step reads the old card and the new input, and writes one number back. Nothing else is kept.",
          "Step 1: 0.5 x 0 + 2 = 2.",
          "Step 2: 0.5 x 2 + 2 = 3.",
          "Step 3: 0.5 x 3 + 2 = 3.5.",
          "The card is filling up but the gains are shrinking, because half of everything already on it is discarded at every step.",
        ],
        answer: "2, then 3, then 3.5",
      },
      practice: [
        {
          ask: "Same rule <strong>h &larr; 0.5h + x</strong> from h = 0, now with inputs <strong>4, 0, 0</strong>.",
          hint: "After the first step the input adds nothing, so only the multiplier is still acting.",
          solution: [
            "Step 1: 0.5 x 0 + 4 = 4.",
            "Step 2: 0.5 x 4 + 0 = 2.",
            "Step 3: 0.5 x 2 + 0 = 1.",
            "What the model read at step 1 is a quarter of its former size two steps later, and nothing can bring it back.",
          ],
          answer: "4, then 2, then 1",
        },
        {
          ask: "Change the multiplier to <strong>1</strong>, so <strong>h &larr; h + x</strong>, with inputs <strong>1, 1, 1</strong> from h = 0. What does the card hold, and what has it become?",
          hint: "Run it. Then say in words what the number means.",
          solution: [
            "Step 1: 1 x 0 + 1 = 1.",
            "Step 2: 1 x 1 + 1 = 2.",
            "Step 3: 1 x 2 + 1 = 3.",
            "Nothing is ever discarded, so the card is a running total: a counter. It remembers perfectly and forgets nothing, which over thousands of steps is its own problem.",
          ],
          answer: "1, 2, 3 — a perfect counter",
        },
        {
          ask: "Two models, one with multiplier <strong>0.5</strong> and one with <strong>0.9</strong>. Each reads a single input of <strong>1</strong> at step 1 and nothing afterwards. How much is left at step 3?",
          hint: "Both start the same. The difference is the two silent steps that follow.",
          solution: [
            "Both have h = 1 after step 1.",
            "At 0.5: 0.5 x 1 = 0.5, then 0.5 x 0.5 = 0.25.",
            "At 0.9: 0.9 x 1 = 0.9, then 0.9 x 0.9 = 0.81.",
            "0.81 against 0.25 after only two silent steps. The multiplier is the model's memory, and it is one number doing a job no single number can do well.",
          ],
          answer: "0.25 against 0.81",
        },
      ],
    },
    {
      concept: "The gradient travels the whole way",
      worked: {
        ask: "Blame travelling back through a recurrent step is multiplied by the same number every time. What survives <strong>3</strong> steps at a multiplier of <strong>0.5</strong>, and at <strong>2</strong>? What about <strong>10</strong> steps?",
        solution: [
          "Every step back multiplies by the same factor, so this is the factor raised to the number of steps.",
          "At 0.5 over three steps: 0.5 x 0.5 x 0.5 = 0.125.",
          "At 2 over three steps: 2 x 2 x 2 = 8.",
          "Ten steps at 2: 2 x 2 = 4, 4 x 4 = 16, 16 x 16 = 256, and 256 x 4 = 1024.",
          "Ten steps at 0.5 is the same figure upside down: 1 / 1024, about 0.001.",
          "Either the blame has nearly disappeared or it has grown a thousandfold, and both of those came from a number that looked entirely reasonable on one step.",
        ],
        answer: "0.125 and 8 at three steps; about 0.001 and 1,024 at ten",
      },
      practice: [
        {
          ask: "A multiplier of <strong>0.9</strong>. How much blame survives <strong>3</strong> steps? The lesson gives 0.005 at fifty: what does that say about learning a dependency fifty words back?",
          hint: "Cube it, then compare the two figures rather than looking at either alone.",
          solution: [
            "0.9 x 0.9 = 0.81, and 0.81 x 0.9 = 0.729.",
            "So three steps back the blame is nearly intact, and the model learns short dependencies easily.",
            "Fifty steps back leaves 0.005, two hundred times weaker than the gradients arriving from nearby words.",
            "The far-back signal is not missing, it is drowned. The model learns the recent pattern and never gets round to the distant one.",
          ],
          answer: "0.729; at fifty steps only 0.005 survives",
        },
        {
          ask: "Is there a multiplier that neither vanishes nor explodes over <strong>50</strong> steps? What is it, and why is that no help?",
          hint: "Ask what a number must be so that multiplying by it fifty times changes nothing.",
          solution: [
            "If the factor is below 1, repeated multiplication drives it to 0. If it is above 1, it drives it up without limit.",
            "The only factor that does neither is exactly 1, since 1 to any power is 1.",
            "That is a knife edge: 0.99 and 1.01 both look like 1 and land in opposite failures over 50 steps.",
            "Training moves the weights at every step, so even a model placed exactly on the edge does not stay there.",
          ],
          answer: "Exactly 1, which training cannot hold",
        },
        {
          ask: "Over <strong>3</strong> steps the blame shrank to <strong>one eighth</strong> of its size. What was the per-step multiplier?",
          hint: "You want the number that gives an eighth when used three times.",
          solution: [
            "Call it f, so f x f x f = 0.125.",
            "0.5 x 0.5 x 0.5 = 0.125, so f = 0.5.",
            "Half of the blame lost per step, which is already severe at three steps and hopeless at thirty.",
          ],
          answer: "0.5",
        },
      ],
    },
    {
      concept: "Everything through one vector",
      worked: {
        ask: "A recurrent model's state is <strong>512</strong> numbers wide. How much memory is that at fp32, and how does it change for a 10-token input against a 10,000-token one?",
        solution: [
          "The state is one vector, not one per token, so its size is set by the width alone.",
          "512 x 4 = 2048 bytes, about 2 KB.",
          "At 10 tokens: 2,048 bytes. At 10,000 tokens: 2,048 bytes.",
          "The figure is a constant, which is the architecture's great advantage and its hard ceiling in the same number.",
        ],
        answer: "2,048 bytes, the same at any length",
      },
      practice: [
        {
          ask: "A 10,000-token input where each token arrives as <strong>768</strong> numbers. How many numbers is that in total, and what ratio is being squeezed into the 512-wide state?",
          hint: "Two multiplications, then one division. Keep the zeros lined up.",
          solution: [
            "10000 x 768 = 7680000 numbers arriving.",
            "The state holds 512 of them at any moment.",
            "7680000 / 512 = 15000.",
            "Everything the model will ever need from those tokens has to survive a fifteen-thousandfold compression, decided on the fly by the weights.",
          ],
          answer: "7,680,000 numbers compressed 15,000 to 1",
        },
        {
          ask: "At <strong>1,000</strong> tokens, how many numbers of memory does the recurrent model hold, and how many does attention hold if it keeps every token's 768-number vector?",
          hint: "One of these depends on the length and one does not.",
          solution: [
            "Recurrent: 512 numbers, regardless of the length.",
            "Attention: 1000 x 768 = 768000 numbers.",
            "Attention keeps the past instead of summarising it, which is why nothing has to be chosen for deletion and why the memory bill grows with every token.",
          ],
          answer: "512 against 768,000",
        },
      ],
    },
    {
      concept: "The limit that actually ended it",
      worked: {
        ask: "A <strong>2,048</strong>-token sequence through a recurrent model. How many steps have to happen one after another, and how long does that take if a step costs <strong>0.5</strong> ms?",
        solution: [
          "Step t cannot start until step t-1 has written the card, so the steps cannot be shared out across a device.",
          "That is 2,048 steps in strict order.",
          "2048 x 0.5 = 1024 ms, so a little over a second.",
          "Attention does the whole sequence as one large matrix multiply, so its count of sequential steps is 1.",
          "The arithmetic per step is small; what costs the second is that nothing may happen at the same time as anything else.",
        ],
        answer: "2,048 sequential steps, about 1.02 seconds",
      },
      practice: [
        {
          ask: "Now run a batch of <strong>32</strong> such sequences at once. How many sequential steps?",
          hint: "Ask which of the two directions, across the batch or along the sequence, has a dependency in it.",
          solution: [
            "The 32 sequences do not depend on each other, so their work can happen at the same time.",
            "Within a sequence nothing has changed: step t still waits for step t-1.",
            "So it is still 2,048 sequential steps, now with 32 times more arithmetic in each.",
            "Batching makes a recurrent model more efficient without making it any faster per sequence, and that is the limit that could not be engineered around.",
          ],
          answer: "Still 2,048",
        },
        {
          ask: "The lesson draws attention's work as <strong>n&sup2; / 4</strong> and recurrence's as <strong>n</strong>. At what length do they cost the same, and which is larger at <strong>n = 8</strong>?",
          hint: "Set the two expressions equal first. One length solves it, apart from the useless n = 0.",
          solution: [
            "Set them equal: n x n / 4 = n, so n / 4 = 1 and n = 4.",
            "At n = 8: attention costs 8 x 8 / 4 = 16, and recurrence costs 8.",
            "So beyond length 4 the quadratic curve is above the linear one, and the gap widens with every token.",
          ],
          answer: "Equal at n = 4; at n = 8 attention costs 16 against 8",
        },
        {
          ask: "Attention does strictly more arithmetic than recurrence at any useful length, and it won anyway. In one line, why?",
          hint: "Compare the two by sequential steps rather than by total operations.",
          solution: [
            "Recurrence's work is small but strictly ordered: 2,048 steps that must happen one at a time.",
            "Attention's work is larger but has no ordering in it, so a device with thousands of units can run it at once.",
            "What was traded away was total operations; what was bought was the ability to use the hardware, and that is the trade the last decade rewarded.",
          ],
          answer: "Its larger workload is parallel, and the smaller one was not",
        },
      ],
    },
  ],
};

export const embeddings: Lesson = {
  id: "embeddings",
  title: "Embeddings",
  summary: "Giving every word a position on a map that training is free to redraw.",
  steps: [
    {
      label: "A token is an index",
      kind: "Concept",
      body: [
        "A tokenizer cuts text into pieces and gives each piece a number. With a 50,257-token vocabulary, every piece of text becomes a list of numbers between 0 and 50,256.",
        "Those numbers are shelf labels, not measurements. Token 4,000 is not twice token 2,000, and a label cannot be nudged slightly, which is the one thing training needs to do.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "t", label: "cat", x: 0.4, y: 2.4, w: 1.8 },
          {
            id: "i",
            label: "index",
            sub: "one of 50,257",
            x: 3.2,
            y: 2.4,
            w: 2.4,
            role: "compare",
          },
          { id: "v", label: "vector", sub: "768 numbers", x: 6.8, y: 2.4, w: 2.4, role: "subject" },
        ],
        edges: [
          { from: "t", to: "i", label: "tokenizer" },
          { from: "i", to: "v", label: "lookup", role: "subject" },
        ],
      },
    },
    {
      label: "A table of rows",
      kind: "Step",
      body: [
        "Keep a table of 50,257 rows and 768 columns and use the index to pick a row: the token's <strong>embedding</strong>. The table alone is 38.6 million parameters.",
        "Multiplying it by a one-hot vector, 1 in one place and 0 in the other 50,256, picks out exactly that row. The lookup is a matrix multiply someone noticed could be skipped.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "o", label: "one-hot", sub: "50,257 long", x: 0.4, y: 2.4, w: 2.4 },
          { id: "e", label: "E", sub: "50,257 x 768", x: 3.8, y: 2.4, w: 2.4, role: "subject" },
          { id: "r", label: "row", sub: "768", x: 7.2, y: 2.4, w: 1.8, role: "compare" },
        ],
        edges: [
          { from: "o", to: "e" },
          { from: "e", to: "r", label: "38.6M parameters", role: "subject" },
        ],
      },
    },
    {
      label: "Direction carries meaning",
      kind: "Concept",
      body: [
        "Read each row as a position on a map. Because the rows are trained by gradient descent, tokens that are used the same way end up near each other. Nobody arranged that; it falls out of the loss.",
        "Direction matters more than length. Two vectors pointing the same way behave alike in every layer above, whatever their magnitudes.",
      ],
      state: {
        vectors: [
          { v: [3, 1.2], label: "cat", kind: "primary", role: "subject" },
          { v: [2.7, 1.6], label: "dog", kind: "primary", role: "subject" },
          { v: [-1.5, 2.6], label: "database", kind: "secondary", role: "compare" },
          { v: [-1.9, 2.3], label: "schema", kind: "secondary", role: "compare" },
        ],
      },
    },
    {
      label: "Similarity is a dot product",
      kind: "Step",
      body: [
        "To ask how alike two embeddings are, take their dot product. Divide by both lengths and you get the cosine of the angle between them, a number between -1 and 1.",
        "This is the Dot Product lesson applied unchanged. Every vector database in production is computing exactly this, several million times a second.",
      ],
      state: {
        projection: { of: [3, 1], onto: [2, 2.4] },
        vectors: [
          { v: [3, 1], label: "query", kind: "primary", role: "subject" },
          { v: [2, 2.4], label: "document", kind: "secondary", role: "compare" },
        ],
      },
    },
    {
      label: "Nobody assigns the axes",
      kind: "Limit",
      body: [
        "The grid lines on a map are a convention. Turn them and every coordinate changes, while the distance between two towns does not.",
        "The 768 coordinates are whatever the optimizer found convenient. Coordinate 412 does not mean plurality or formality or anything else nameable. Read an embedding by directions and neighbours, never by individual numbers.",
      ],
      state: {
        vectors: [
          { v: [1, 0], label: "coordinate 1", kind: "basis", role: "muted" },
          { v: [0, 1], label: "coordinate 2", kind: "basis", role: "muted" },
          { v: [2.6, 1.5], label: "cat", kind: "primary", role: "subject" },
          { v: [2.2, 1.9], label: "dog", kind: "primary", role: "subject" },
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
          { v: [3, 2], label: "king", kind: "secondary", role: "compare" },
          { v: [1.2, 2.8], label: "queen", kind: "secondary", role: "compare" },
          { v: [2.6, 1.3], label: "king - man + woman", kind: "result", role: "subject" },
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
        "The embedding table gives one vector per token, so bank in a river sentence and bank in a finance sentence start out identical.",
        "The vectors leaving each transformer block are not: by then attention has mixed in the surrounding tokens. The table is static; everything above it is contextual.",
      ],
      state: {
        vectors: [
          { v: [2, 2], label: "bank, from the table", kind: "basis", role: "compare" },
          { v: [3, 0.8], label: "after context: finance", kind: "result", role: "subject" },
          { v: [0.6, 2.9], label: "after context: river", kind: "result", role: "subject" },
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Embeddings join data that arrives as separate labels to training that can only move things by small amounts. Users, products, log templates and repositories all get the same treatment.",
        "The cost is computable: one million documents at 768 dimensions in fp32 is 3.1 GB of index, and every query is a dot product against all of it unless something smarter is built.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "doc A", value: 0.82, role: "subject" },
          { label: "doc B", value: 0.61, role: "subject" },
          { label: "doc C", value: 0.44, muted: true, role: "muted" },
          { label: "doc D", value: 0.21, muted: true, role: "muted" },
          { label: "doc E", value: 0.09, muted: true, role: "muted" },
        ],
        yMax: 1,
        yLabel: "cosine similarity to the query",
        rule: { at: 0.5, label: "cutoff" },
      },
    },
  ],
  practice: [
    {
      concept: "A table of rows",
      worked: {
        ask: "A model has a vocabulary of <strong>32,000</strong> tokens and embeddings of <strong>512</strong> numbers. How many parameters is the table, and how many bytes at fp16?",
        solution: [
          "One row per token, and one number per column in each row, so the count is a rectangle: rows times columns.",
          "32000 x 512 = 16384000 parameters.",
          "At two bytes each: 16384000 x 2 = 32768000 bytes, about 32.8 MB.",
          "Nothing in the table is computed. It is 16.4 million numbers that training is free to move, one row at a time, whenever that token appears.",
        ],
        answer: "16,384,000 parameters, about 32.8 MB at fp16",
      },
      practice: [
        {
          ask: "A vocabulary of <strong>50,000</strong> with <strong>768</strong>-number embeddings. How many parameters?",
          hint: "Split the multiplication: 50 x 768 first, then put the thousands back.",
          solution: ["50 x 768 = 38400.", "So 50000 x 768 = 38400000."],
          answer: "38,400,000",
        },
        {
          ask: "An embedding table holds <strong>12.8 million</strong> parameters with a dimension of <strong>256</strong>. How large is the vocabulary?",
          hint: "You know the area of the rectangle and one of its sides.",
          solution: [
            "Rows x columns = parameters, so rows = parameters / columns.",
            "12800000 / 256 = 50000.",
            "Check: 50000 x 256 = 12800000.",
          ],
          answer: "50,000 tokens",
        },
        {
          ask: "The lesson prices a million documents at 768 dimensions in fp32 at <strong>3.1 GB</strong>. What does <strong>250,000</strong> documents cost?",
          hint: "Work out the bytes for one document first, then multiply. Or notice what a quarter of the documents must cost.",
          solution: [
            "One document: 768 x 4 = 3072 bytes.",
            "250000 x 3072 = 768000000 bytes, about 0.77 GB.",
            "A quarter of the documents for a quarter of the bytes: the index grows in a straight line, and every query still has to touch all of it.",
          ],
          answer: "About 0.77 GB",
        },
      ],
    },
    {
      concept: "Similarity is a dot product",
      worked: {
        ask: "A query embeds as <strong>[3, 4]</strong> and a document as <strong>[4, 3]</strong>. What is their cosine similarity?",
        figure: {
          projection: { of: [3, 4], onto: [4, 3] },
          vectors: [
            { v: [3, 4], label: "query", kind: "primary", role: "subject" },
            { v: [4, 3], label: "document", kind: "secondary", role: "compare" },
          ],
          range: 6,
        },
        solution: [
          "Dot product first, since the cosine is just that figure with the lengths divided out.",
          "3 x 4 + 4 x 3 = 24.",
          "Length of the query: &radic;(9 + 16) = &radic;25 = 5.",
          "Length of the document: &radic;(16 + 9) = &radic;25 = 5.",
          "Cosine: 24 / (5 x 5) = 0.96.",
          "Close to 1, so the two point almost the same way. The dividing is what stops a long vector looking similar to everything.",
        ],
        answer: "0.96",
      },
      practice: [
        {
          ask: "Which of <strong>a = [6, 8]</strong>, <strong>b = [-4, 3]</strong> and <strong>c = [0, 5]</strong> is nearest the query <strong>[3, 4]</strong> by cosine?",
          hint: "The query's length is the same in all three, so work it out once. Each candidate's length is a whole number.",
          solution: [
            "The query's length is &radic;(9 + 16) = 5.",
            "a: dot is 3 x 6 + 4 x 8 = 50, and its length is &radic;(36 + 64) = 10. Cosine: 50 / (5 x 10) = 1.",
            "b: dot is 3 x (-4) + 4 x 3 = 0, so the cosine is 0 whatever its length. It sits at a right angle to the query.",
            "c: dot is 3 x 0 + 4 x 5 = 20, and its length is 5. Cosine: 20 / (5 x 5) = 0.8.",
            "a wins with a cosine of exactly 1, which means it lies on the same ray as the query: it is the query doubled.",
          ],
          answer: "a, with a cosine of 1",
        },
        {
          ask: "Compare <strong>[3, 4]</strong> with <strong>[30, 40]</strong>. What is the cosine, and what does that tell you about length?",
          hint: "You can predict the answer before computing it. Do both.",
          solution: [
            "Dot: 3 x 30 + 4 x 40 = 250.",
            "Lengths: 5, and &radic;(900 + 1600) = &radic;2500 = 50.",
            "Cosine: 250 / (5 x 50) = 1.",
            "Ten times longer and identical by cosine, because dividing by both lengths removes scale entirely. Only direction survives, which is why the lesson says to read embeddings by direction.",
          ],
          answer: "1 — length carries no similarity at all",
        },
        {
          ask: "In three dimensions, how alike are <strong>[1, 2, 2]</strong> and <strong>[2, 2, 1]</strong>? Is that pair more or less alike than the worked example's?",
          hint: "Both lengths come out whole. Compare the two fractions by cross-multiplying rather than dividing.",
          solution: [
            "Dot: 1 x 2 + 2 x 2 + 2 x 1 = 8.",
            "Both lengths: &radic;(1 + 4 + 4) = &radic;9 = 3, and &radic;(4 + 4 + 1) = 3.",
            "Cosine: 8 / (3 x 3) = 8 / 9.",
            "Against the worked example's 24 / 25: cross-multiply, 8 x 25 = 200 and 24 x 9 = 216.",
            "216 is the larger, so 24 / 25 is the larger cosine and the worked pair is the more alike.",
          ],
          answer: "8 / 9, which is slightly less alike than 0.96",
        },
      ],
    },
    {
      concept: "The famous arithmetic, honestly",
      worked: {
        ask: "On a tiny map, <strong>king = [4, 3]</strong>, <strong>man = [3, 1]</strong>, <strong>woman = [3, 2]</strong> and <strong>queen = [2, 5]</strong>. Work out king - man + woman, then find which of king and queen it lands nearest.",
        solution: [
          "Do the arithmetic one coordinate at a time, as with any vectors.",
          "First: 4 - 3 + 3 = 4.",
          "Second: 3 - 1 + 2 = 4. So the result is [4, 4].",
          "Compare by squared distance, which avoids square roots and ranks the same way.",
          "To queen: (4 - 2) x (4 - 2) + (4 - 5) x (4 - 5) = 4 + 1 = 5.",
          "To king: (4 - 4) x (4 - 4) + (4 - 3) x (4 - 3) = 0 + 1 = 1.",
          "King is nearer, at 1 against 5. The result barely moved from where it started.",
          "Exclude the three input words, as the standard evaluation does, and queen is the answer. The demonstration is real and the exclusion is doing a lot of the work.",
        ],
        answer: "[4, 4]: nearest king, and nearest queen only once king is excluded",
      },
      practice: [
        {
          ask: "On the same sort of map, <strong>paris = [5, 2]</strong>, <strong>france = [4, 1]</strong>, <strong>italy = [2, 3]</strong>, <strong>rome = [3, 5]</strong> and <strong>milan = [1, 4]</strong>. Compute paris - france + italy and find the nearest of the three candidates rome, milan and italy.",
          hint: "Squared distances are enough to rank them, and all three come out as small whole numbers.",
          solution: [
            "First coordinate: 5 - 4 + 2 = 3. Second: 2 - 1 + 3 = 4. The result is [3, 4].",
            "To rome: (3 - 3) x (3 - 3) + (4 - 5) x (4 - 5) = 0 + 1 = 1.",
            "To italy: (3 - 2) x (3 - 2) + (4 - 3) x (4 - 3) = 1 + 1 = 2.",
            "To milan: (3 - 1) x (3 - 1) + (4 - 4) x (4 - 4) = 4 + 0 = 4.",
            "Rome is nearest at 1, and italy, one of the inputs, is second at 2. The analogy works here, with an input breathing down its neck.",
          ],
          answer: "[3, 4], nearest rome",
        },
        {
          ask: "Why does the standard evaluation of these analogies exclude the three input words from the candidates? Answer using the worked example's numbers.",
          hint: "Look at how far [4, 4] travelled from [4, 3].",
          solution: [
            "The result [4, 4] was 1 away from king and 5 away from queen.",
            "Subtracting man and adding woman moved the vector a short distance, so it is still in king's neighbourhood.",
            "Without the exclusion the top answer is very often the input word itself, which would be no demonstration of anything.",
            "The geometry is suggestive, as the lesson says, and the scoring rule is part of why the result looks as clean as it does.",
          ],
          answer: "Because the result stays near its starting point, so the input would often win",
        },
        {
          ask: "Coordinate <strong>412</strong> of a word's 768-number embedding is by far its largest. What can you conclude about the word?",
          hint: "Ask who chose which direction coordinate 412 points in.",
          solution: [
            "Nobody assigned the axes: they are whatever the optimizer found convenient during training.",
            "A coordinate on its own has no meaning to read off, so a large value in one slot says nothing nameable.",
            "What can be read is the direction as a whole, and which other words lie near it.",
          ],
          answer: "Nothing: individual coordinates carry no assigned meaning",
        },
      ],
    },
    {
      concept: "Nobody assigns the axes",
      worked: {
        ask: "Two embeddings sit at <strong>a = [3, 4]</strong> and <strong>b = [0, 5]</strong>. Turn the whole map a quarter turn, which sends every point <strong>[x, y]</strong> to <strong>[-y, x]</strong>. What changes, and what does not?",
        solution: [
          "Before turning, the squared distance: (3 - 0) x (3 - 0) + (4 - 5) x (4 - 5) = 9 + 1 = 10.",
          "And the dot product: 3 x 0 + 4 x 5 = 20.",
          "Turn them: a becomes [-4, 3] and b becomes [-5, 0].",
          "Every coordinate has changed, and not one of the four survived.",
          "New squared distance: (-4 - (-5)) x (-4 - (-5)) + (3 - 0) x (3 - 0) = 1 + 9 = 10.",
          "New dot product: (-4) x (-5) + 3 x 0 = 20.",
          "The numbers describing the two points are entirely different, and every relationship between them is untouched.",
        ],
        answer: "Coordinates all change; distances and dot products do not",
      },
      practice: [
        {
          ask: "Turn <strong>c = [1, 2]</strong> and <strong>d = [2, -1]</strong> the same quarter turn and check their dot product before and after.",
          hint: "The rule is [x, y] to [-y, x]. Watch the signs on d.",
          solution: [
            "Before: 1 x 2 + 2 x (-1) = 0, so they sit at a right angle.",
            "After the turn: c becomes [-2, 1] and d becomes [1, 2].",
            "After: (-2) x 1 + 1 x 2 = 0.",
            "Still a right angle. Turning the map cannot make two unrelated words related.",
          ],
          answer: "0 both times",
        },
        {
          ask: "Two 768-number embeddings differ in <em>every single</em> coordinate. Are they far apart?",
          hint: "The previous problems are a counterexample waiting to happen.",
          solution: [
            "Not necessarily. [3, 4] and [3.01, 4.01] differ in every coordinate and are almost the same point.",
            "The turn in the worked example changed every coordinate of both vectors and left the distance between them at exactly 10.",
            "Distance is the only thing that answers the question, and it has to be computed. Comparing coordinates one at a time answers nothing.",
          ],
          answer: "No: differing in every coordinate says nothing about distance",
        },
        {
          ask: "Someone proposes naming the 768 coordinates of an embedding space: dimension 1 is formality, dimension 2 is plurality, and so on. What is wrong with the plan?",
          hint: "What would the quarter turn do to that naming?",
          solution: [
            "Turn the map and every coordinate changes while every distance, angle and neighbour stays put.",
            "So the model is unchanged, and the names would all now be attached to different directions.",
            "Nothing in the training picks out the coordinate axes as special, so there is no reason for meaning to line up with them.",
            "Directions and neighbourhoods are real. The axes are an accident of how the numbers were written down.",
          ],
          answer:
            "The axes are arbitrary: a rotation leaves the model identical and the names meaningless",
        },
      ],
    },
  ],
};

export const attention: Lesson = {
  id: "attention",
  title: "Attention",
  summary: "Looking back at the earlier words that settle the one in front of you.",
  steps: [
    {
      label: "Which token should I read",
      kind: "Concept",
      body: [
        "To make sense of sat in the cat sat on the mat you glance back at cat, and barely at the. Which word deserves that glance changes with the sentence.",
        "A fixed weight cannot express it, because it would have to be chosen before the sentence was seen. The mixing weights have to be computed from the data at run time.",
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
        "The query is what this token is looking for, the key what it offers to others looking, the value what gets handed over if it is chosen. All three come from the same x; only the matrices differ.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "x", label: "x", x: 0.3, y: 2.4, w: 1.2 },
          { id: "q", label: "query", sub: "W_Q x", x: 2.3, y: 0.6, w: 1.7, role: "subject" },
          { id: "k", label: "key", sub: "W_K x", x: 2.3, y: 2.4, w: 1.7, role: "compare" },
          { id: "v", label: "value", sub: "W_V x", x: 2.3, y: 4.2, w: 1.7 },
          { id: "s", label: "score", sub: "q dot k", x: 5.0, y: 1.5, w: 1.7 },
          { id: "w", label: "softmax", x: 7.1, y: 1.5, w: 1.7 },
          { id: "o", label: "output", sub: "mix of values", x: 9.1, y: 3.0, w: 2.2 },
        ],
        edges: [
          { from: "x", to: "q", role: "subject" },
          { from: "x", to: "k", role: "compare" },
          { from: "x", to: "v" },
          { from: "q", to: "s", role: "subject" },
          { from: "k", to: "s", role: "compare" },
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
        "Take the query from sat and dot it with the key of every token in the sentence, including sat itself. One number per token.",
        "A dot product is large when two vectors point the same way, so a high score means this key answers that query. The six raw scores below came from 64-dimensional vectors.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "the", value: 3.2, role: "muted" },
          { label: "cat", value: 20.8, role: "subject" },
          { label: "sat", value: 15.2, role: "compare" },
          { label: "on", value: 5.6 },
          { label: "the.", value: 2.4, role: "muted" },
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
          { label: "the", value: 0.4, role: "muted" },
          { label: "cat", value: 2.6, role: "subject" },
          { label: "sat", value: 1.9, role: "compare" },
          { label: "on", value: 0.7 },
          { label: "the.", value: 0.3, role: "muted" },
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
        "These six numbers are the attention weights for sat: 48% on cat, 24% on itself, 11% on mat, and very little on either instance of the.",
        "The output for sat is the value vectors added together in exactly these proportions. That weighted average is the entire operation.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "the", value: 0.05, role: "muted" },
          { label: "cat", value: 0.48, role: "subject" },
          { label: "sat", value: 0.24, role: "compare" },
          { label: "on", value: 0.07 },
          { label: "the.", value: 0.05, role: "muted" },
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
        "A model predicting the next token must not read the tokens that come after it. Scores for later positions are set to minus infinity before the softmax.",
        "Softmax sends those to zero and shares the rest out again. The query from sat, at position 3, now puts 62% on cat and 31% on itself, and nothing at all on what follows.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "the", value: 0.07 },
          { label: "cat", value: 0.62, role: "subject" },
          { label: "sat", value: 0.31, role: "compare" },
          { label: "on", value: 0, muted: true, role: "muted" },
          { label: "the.", value: 0, muted: true, role: "muted" },
          { label: "mat", value: 0, muted: true, role: "muted" },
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
        "12 heads times 64 dimensions is 768, the model width. The 12 outputs are joined back into 768 numbers and passed through one more matrix. Each head can specialise, and some clearly do.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "h1", value: 0.48 },
          { label: "h2", value: 0.12, role: "muted" },
          { label: "h3", value: 0.71, role: "subject" },
          { label: "h4", value: 0.09, role: "muted" },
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
        "Every token scores against every token, so the score table is n by n. At 2,048 tokens and 12 heads that is 50.3 million scores per layer: 101 MB at fp16, 1.2 GB across 12 layers.",
        "Doubling the context quadruples it. That is the price of what makes attention work: the mixing weights are read off the data rather than stored in the parameters.",
      ],
      state: {
        kind: "graph",
        f: (n: number) => (n * n) / 1000,
        domain: [0, 100],
        yRange: [0, 12],
        points: [
          { x: 50, label: "2.5", role: "compare" },
          { x: 100, label: "10", role: "subject" },
        ],
        xLabel: "sequence length",
        yLabel: "score matrix size",
      },
    },
  ],
  practice: [
    {
      concept: "Score is a dot product",
      worked: {
        ask: "A token's query is <strong>q = [1, 2]</strong>. The three keys in the sentence are <strong>k1 = [2, 0]</strong>, <strong>k2 = [1, 3]</strong> and <strong>k3 = [0, -1]</strong>. Score each, and say which key the query is looking for.",
        solution: [
          "One dot product per key: multiply matching entries and add. One number comes out per token.",
          "k1: 1 x 2 + 2 x 0 = 2.",
          "k2: 1 x 1 + 2 x 3 = 7.",
          "k3: 1 x 0 + 2 x (-1) = -2.",
          "The largest is k2 at 7, so that token's key answers this query best and will take most of the weight.",
          "A negative score is allowed and simply means the key points away from what the query is asking for.",
        ],
        answer: "2, 7 and -2: the second token wins",
      },
      practice: [
        {
          ask: "Query <strong>q = [2, 1, 0]</strong>, keys <strong>[1, 1, 1]</strong>, <strong>[0, 0, 4]</strong> and <strong>[3, -1, 0]</strong>. Which key scores highest?",
          hint: "The query's last entry is zero, which makes one of these three much less work than it looks.",
          solution: [
            "First: 2 x 1 + 1 x 1 + 0 x 1 = 3.",
            "Second: 2 x 0 + 1 x 0 + 0 x 4 = 0. Its one large number sits in a direction this query does not care about at all.",
            "Third: 2 x 3 + 1 x (-1) + 0 x 0 = 5.",
            "The third is highest at 5.",
          ],
          answer: "The third, at 5",
        },
        {
          ask: "A key sits at a right angle to the query, so their dot product is <strong>0</strong>. What happens to that token in the mix?",
          hint: "Zero is not the smallest possible score. What else is on the list?",
          solution: [
            "A score of 0 is a middling score, not a minimum: keys pointing away score negative.",
            "After softmax a score of 0 still gets a positive weight, just a small one next to any key that aligns.",
            "So the token is not excluded. Nothing is excluded by scoring: only masking sets a weight to exactly zero.",
          ],
          answer: "It gets a small but non-zero weight",
        },
        {
          ask: "Query <strong>[1, 1]</strong> against keys <strong>[2, 2]</strong>, <strong>[3, -3]</strong> and <strong>[0, 5]</strong>. Which wins, and why is that worth noticing?",
          hint: "One of these points in exactly the query's direction. Score them all anyway.",
          solution: [
            "[2, 2]: 1 x 2 + 1 x 2 = 4.",
            "[3, -3]: 1 x 3 + 1 x (-3) = 0.",
            "[0, 5]: 1 x 0 + 1 x 5 = 5.",
            "[0, 5] wins, even though [2, 2] points exactly the way the query does.",
            "The score is a plain dot product, not a cosine, so a long key can beat a well-aimed one. Length is part of what a key says, and the model is free to use it.",
          ],
          answer: "[0, 5] at 5, despite [2, 2] being perfectly aligned",
        },
      ],
    },
    {
      concept: "Scale, then softmax",
      worked: {
        ask: "The key dimension is <strong>64</strong> and the raw scores include <strong>20.8</strong> and <strong>15.2</strong>. What are they after scaling?",
        solution: [
          "The scale is one over the square root of the key dimension.",
          "8 x 8 = 64, so the square root of 64 is 8 and the scale is 1 / 8.",
          "20.8 / 8 = 2.6.",
          "15.2 / 8 = 1.9.",
          "Softmax then turns these into weights. Their <em>gaps</em> are what it reads, and the division has shrunk the gaps: 20.8 - 15.2 = 5.6 became 2.6 - 1.9 = 0.7.",
        ],
        answer: "2.6 and 1.9",
      },
      practice: [
        {
          ask: "Scale the raw scores <strong>5.6</strong>, <strong>2.4</strong> and <strong>8.8</strong> for a key dimension of 64.",
          hint: "The divisor is the same 8 for all three.",
          solution: ["5.6 / 8 = 0.7.", "2.4 / 8 = 0.3.", "8.8 / 8 = 1.1."],
          answer: "0.7, 0.3 and 1.1",
        },
        {
          ask: "What is the scale factor for a key dimension of <strong>100</strong>? And for <strong>256</strong>?",
          hint: "Both are perfect squares, so no approximation is needed.",
          solution: [
            "10 x 10 = 100, so the factor is 1 / 10.",
            "16 x 16 = 256, so the factor is 1 / 16.",
            "Wider keys are divided harder, because a dot product over more dimensions has more room to grow.",
          ],
          answer: "1 / 10, and 1 / 16",
        },
        {
          ask: "Does dividing every score by 8 change <em>which</em> token gets the most weight? What does it change?",
          hint: "Think about what dividing a list of numbers by the same positive number can and cannot do.",
          solution: [
            "Dividing by a positive number leaves the order of the scores exactly as it was, so the winner does not change.",
            "What changes is how far apart they are: the gaps shrink by the same factor, as 5.6 becoming 0.7 showed.",
            "Softmax reads gaps, so smaller gaps give a flatter, less extreme set of weights.",
            "That matters because a saturated softmax hands back almost no gradient, which is the failure the division exists to prevent.",
          ],
          answer: "Not the winner; it narrows the gaps so the softmax does not saturate",
        },
      ],
    },
    {
      concept: "The weighted sum of values",
      worked: {
        ask: "Attention weights <strong>[0.5, 0.3, 0.2]</strong> are applied to the value vectors <strong>v1 = [2, 0]</strong>, <strong>v2 = [0, 10]</strong> and <strong>v3 = [5, 5]</strong>. What is the output?",
        solution: [
          "Each value is scaled by its own weight and the three are added, one coordinate at a time.",
          "First coordinate: 0.5 x 2 + 0.3 x 0 + 0.2 x 5 = 1 + 0 + 1 = 2.",
          "Second coordinate: 0.5 x 0 + 0.3 x 10 + 0.2 x 5 = 0 + 3 + 1 = 4.",
          "So the output is [2, 4].",
          "That is the whole operation. No gate, no state, no loop: a weighted average whose weights were worked out from the data a moment ago.",
        ],
        answer: "[2, 4]",
      },
      practice: [
        {
          ask: "Weights <strong>[0.6, 0.4]</strong> over values <strong>[10, 0]</strong> and <strong>[0, 10]</strong>. What comes out?",
          hint: "Each coordinate only gets a contribution from one of the two values.",
          solution: [
            "First: 0.6 x 10 + 0.4 x 0 = 6.",
            "Second: 0.6 x 0 + 0.4 x 10 = 4.",
            "The output reads the mixing proportions straight off, because the two values point along separate axes.",
          ],
          answer: "[6, 4]",
        },
        {
          ask: "One weight comes out as <strong>1</strong> and the rest as <strong>0</strong>. What is the output, and what has attention just done?",
          hint: "Write the weighted sum out with those numbers in it.",
          solution: [
            "Every term with a zero weight contributes nothing, and the surviving term is 1 times its value.",
            "So the output is that one value vector, unchanged.",
            "Attention has copied one token's value to this position. Copying is the extreme case of mixing, not a separate mechanism, which is how these models move information around unaltered.",
          ],
          answer: "Exactly that value vector: a copy",
        },
        {
          ask: "The lesson's weights for <em>sat</em> are <strong>[0.05, 0.48, 0.24, 0.07, 0.05, 0.11]</strong> over the six tokens. Suppose the first number of each value vector is <strong>1</strong> for cat and <strong>0</strong> for every other token. What is the first number of the output?",
          hint: "Five of the six terms vanish. Which one does not?",
          solution: [
            "Every token but cat contributes weight x 0 = 0 to this coordinate.",
            "Cat contributes 0.48 x 1 = 0.48.",
            "So the output's first number is 0.48, which is exactly the weight on cat.",
            "A value coordinate that flags one token turns the output's coordinate into a readout of how much attention that token received.",
          ],
          answer: "0.48",
        },
        {
          ask: "Show that the output can never be larger than the largest value or smaller than the smallest, in any coordinate.",
          hint: "Use the two properties the softmax guarantees about the weights.",
          solution: [
            "The weights are all positive and they add to 1.",
            "Replace every value in the sum by the largest of them: the total becomes that largest value times 1, which is itself.",
            "Since each true value is no larger, the real sum is no larger either.",
            "The same argument with the smallest value gives the lower end.",
            "So the output is an average that sits inside the range of the values, never outside it. Attention mixes what is there and cannot invent a new extreme.",
          ],
          answer: "Because the weights are positive and sum to 1, the output is a weighted average",
        },
      ],
    },
    {
      concept: "Masking",
      worked: {
        ask: "Without masking, a four-token sentence gives the attention weights <strong>[0.3, 0.2, 0.25, 0.25]</strong>. The query belongs to token <strong>2</strong>, so tokens 3 and 4 must not be read. What are the causal weights?",
        solution: [
          "Masking sets the scores of later positions to minus infinity before the softmax, and softmax sends those to a weight of exactly 0.",
          "Weights on the surviving tokens keep their proportions, so the shortcut is: drop the masked ones and share their weight out in proportion.",
          "Surviving weights: 0.3 and 0.2, which add to 0.5.",
          "Divide each by that total: 0.3 / 0.5 = 0.6 and 0.2 / 0.5 = 0.4.",
          "Check they still add to 1: 0.6 + 0.4 = 1.",
          "The relative preference is untouched. Token 1 was one and a half times token 2 before, and it still is.",
        ],
        answer: "[0.6, 0.4, 0, 0]",
      },
      practice: [
        {
          ask: "Unmasked weights <strong>[0.2, 0.5, 0.1, 0.2]</strong>, with the last token masked. What are the causal weights?",
          hint: "Add up what survives, then divide each survivor by that total.",
          solution: [
            "Surviving: 0.2 + 0.5 + 0.1 = 0.8.",
            "0.2 / 0.8 = 0.25.",
            "0.5 / 0.8 = 0.625.",
            "0.1 / 0.8 = 0.125.",
            "Check: 0.25 + 0.625 + 0.125 = 1.",
          ],
          answer: "[0.25, 0.625, 0.125, 0]",
        },
        {
          ask: "Under a causal mask, what does the <strong>first</strong> token attend to, and what is its output?",
          hint: "Count the positions it is allowed to see.",
          solution: [
            "Everything after position 1 is masked, so the only surviving position is itself.",
            "One surviving weight has to add to 1 on its own, so it is 1.",
            "The output is 1 times its own value vector: itself, unchanged.",
            "The first token of a sentence gets nothing from attention at all, however long the sentence is.",
          ],
          answer: "Only itself, with weight 1, so its output is its own value vector",
        },
        {
          ask: "A sequence of <strong>4</strong> tokens has 16 scores in its table. How many survive a causal mask? What is the rule for n tokens, and what does it save?",
          hint: "Count how many positions each query may look at, then add those counts up.",
          solution: [
            "Token 1 may read 1 position, token 2 may read 2, token 3 may read 3, token 4 may read 4.",
            "1 + 2 + 3 + 4 = 10, out of 16.",
            "In general the counts are 1 up to n, which add to n x (n + 1) / 2: check at n = 4, 4 x 5 / 2 = 10.",
            "That is a little over half the table, so masking saves a constant factor of about 2 and does nothing about the growth, which is still n times n.",
          ],
          answer: "10 of 16; n(n + 1) / 2 in general, about half",
        },
      ],
    },
    {
      concept: "What it costs",
      worked: {
        ask: "A sequence of <strong>2,048</strong> tokens with <strong>12</strong> heads. How many scores is that in one layer, and how many bytes at fp16?",
        solution: [
          "Every token scores against every token, so one head's table is n by n.",
          "2048 x 2048 = 4194304 scores per head.",
          "Across 12 heads: 4194304 x 12 = 50331648.",
          "At two bytes each: 50331648 x 2 = 100663296 bytes, about 101 MB.",
          "That is one layer, and none of it is parameters. It is working memory that appears and disappears within a single forward pass.",
        ],
        answer: "50,331,648 scores, about 101 MB",
      },
      practice: [
        {
          ask: "Double the context to <strong>4,096</strong> tokens. What happens to the score table?",
          hint: "The count is a square, so ask what doubling does to a square.",
          solution: [
            "4096 x 4096 = 16777216 per head, against 4194304 before.",
            "16777216 / 4194304 = 4, so it is four times larger.",
            "In bytes: about 4 x 101 = 404 MB per layer, for twice the text.",
            "Doubling the context quadruples the table because both the rows and the columns doubled.",
          ],
          answer: "Four times as large, roughly 400 MB a layer",
        },
        {
          ask: "A short sequence of <strong>100</strong> tokens, one head. How many scores, and how does that compare with 2,048 tokens?",
          hint: "The same square, with much smaller numbers.",
          solution: [
            "100 x 100 = 10000 scores.",
            "Against one head's 4194304 at 2,048 tokens: 4194304 / 10000 is about 419.",
            "Twenty times the length, four hundred times the scores. The cost is invisible at short lengths and dominant at long ones, which is why every long-context scheme attacks this one table.",
          ],
          answer: "10,000, about 419 times fewer",
        },
      ],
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
        "A transformer block has two sub-layers. The first is attention, which moves information between tokens. The second is an <strong>MLP</strong>, a small stack of dense layers, which works on each token on its own.",
        "Each sub-layer is wrapped the same way: normalize, apply, add the input back. Here is the first half.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "x", label: "x", x: 0.3, y: 2.6, w: 1.4 },
          { id: "n", label: "Norm", x: 2.5, y: 1.1, w: 1.7 },
          {
            id: "a",
            label: "Attention",
            sub: "across tokens",
            x: 4.8,
            y: 1.1,
            w: 2.2,
            role: "subject",
          },
          { id: "p", label: "+", x: 7.5, y: 2.6, w: 1.2 },
          { id: "y", label: "to MLP", x: 9.2, y: 2.6, w: 1.8, role: "muted" },
        ],
        edges: [
          { from: "x", to: "n" },
          { from: "n", to: "a" },
          { from: "a", to: "p" },
          { from: "x", to: "p", label: "residual", dashed: true, role: "compare" },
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
          { id: "x", label: "from attn", x: 0.2, y: 2.6, w: 1.8, role: "muted" },
          { id: "n", label: "Norm", x: 2.6, y: 1.1, w: 1.6 },
          {
            id: "m",
            label: "MLP",
            sub: "768 - 3072 - 768",
            x: 4.8,
            y: 1.1,
            w: 2.6,
            role: "subject",
          },
          { id: "p", label: "+", x: 7.9, y: 2.6, w: 1.2 },
          { id: "y", label: "out", x: 9.5, y: 2.6, w: 1.4 },
        ],
        edges: [
          { from: "x", to: "n" },
          { from: "n", to: "m" },
          { from: "m", to: "p" },
          { from: "x", to: "p", label: "residual", dashed: true, role: "compare" },
          { from: "p", to: "y" },
        ],
      },
    },
    {
      label: "The residual stream",
      kind: "Concept",
      body: [
        "Picture one sheet of paper per token, passed up the stack. Each sub-layer reads it, works something out and adds a note; nothing is erased.",
        "That is what adding the input back amounts to: one vector per token running the full height of the model, 768 wide from first block to last. The <strong>residual stream</strong> is the only channel anything travels through.",
      ],
      state: {
        kind: "network",
        layers: [6, 6, 6, 6],
        layerLabels: ["embed", "block 1", "block 2", "block 3"],
        dimEdges: true,
        direction: "forward",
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
          { id: "t", label: "token", sub: "embedding", x: 0.5, y: 1.0, w: 2.2, role: "compare" },
          {
            id: "p",
            label: "position",
            sub: "sinusoid, learned or RoPE",
            x: 0.5,
            y: 3.4,
            w: 3.4,
            role: "subject",
          },
          { id: "a", label: "+", x: 5.4, y: 2.2, w: 1.2 },
          { id: "b", label: "block 1", x: 7.4, y: 2.2, w: 2.0 },
        ],
        edges: [
          { from: "t", to: "a", role: "compare" },
          { from: "p", to: "a", role: "subject" },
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
          { id: "lg", label: "logits", x: 9.0, y: 2.4, w: 1.6, role: "subject" },
        ],
        edges: [
          { from: "t", to: "b1" },
          { from: "b1", to: "b2" },
          { from: "b2", to: "d" },
          { from: "d", to: "b12" },
          { from: "b12", to: "lg", role: "subject" },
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
          { label: "attention", value: 28.3, role: "compare" },
          { label: "MLPs", value: 56.6, role: "subject" },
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
          {
            id: "a",
            label: "covered",
            sub: "attention, MLP, norm",
            x: 0.5,
            y: 1.0,
            w: 3.2,
            role: "subject",
          },
          {
            id: "b",
            label: "left out",
            sub: "MoE, GQA, long context",
            x: 0.5,
            y: 3.2,
            w: 3.2,
            dashed: true,
            role: "muted",
          },
          { id: "c", label: "the architecture", x: 5.4, y: 1.0, w: 2.8, role: "subject" },
          {
            id: "d",
            label: "the data",
            sub: "most of the quality",
            x: 5.4,
            y: 3.2,
            w: 2.8,
            dashed: true,
            role: "muted",
          },
        ],
        edges: [
          { from: "a", to: "c", role: "subject" },
          { from: "b", to: "d", dashed: true, role: "muted" },
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Nothing in this block is new. It is dot products, matrix multiplies, a softmax, a bend and an addition, all of it from the earlier lessons.",
        "What the architecture contributes is that every part is differentiable and parallel over the sequence, so the whole scales by adding hardware. That property, not any single idea, is what the last decade bought.",
      ],
      state: {
        kind: "network",
        layers: [6, 6, 6, 6, 6],
        layerLabels: ["tokens", "block", "block", "block", "logits"],
        dimEdges: true,
        direction: "forward",
      },
    },
  ],
  practice: [
    {
      concept: "Where the parameters go",
      worked: {
        ask: "A block at width <strong>768</strong> holds four 768 by 768 matrices for attention, and an MLP of two matrices between 768 and <strong>3,072</strong>. Count both halves and the block.",
        solution: [
          "Attention first. One matrix: 768 x 768 = 589824.",
          "Four of them, for query, key, value and the output projection: 589824 x 4 = 2359296.",
          "The MLP's first matrix goes 768 to 3072. Since 3072 = 4 x 768, that matrix is 4 x 589824 = 2359296.",
          "The second comes back the same way, so it is the same size: 2359296 x 2 = 4718592.",
          "Block total: 2359296 + 4718592 = 7077888, about 7.08 million.",
          "The MLP is the larger half by two to one, which is the opposite of where the attention goes.",
        ],
        answer: "2.36M for attention, 4.72M for the MLP, about 7.08M a block",
      },
      practice: [
        {
          ask: "The same shape of block at width <strong>512</strong>, with an MLP hidden layer of <strong>2,048</strong>. How many parameters?",
          hint: "Work out one 512 by 512 matrix and build everything from it, as the example did.",
          solution: [
            "512 x 512 = 262144.",
            "Attention: 262144 x 4 = 1048576.",
            "The MLP matrix goes 512 to 2048, which is 4 x 262144 = 1048576, and there are two: 2097152.",
            "Total: 1048576 + 2097152 = 3145728.",
          ],
          answer: "3,145,728, about 3.15M",
        },
        {
          ask: "Show that whenever the MLP's hidden layer is <strong>4 times</strong> the width, the MLP is exactly two thirds of the block, whatever the width is.",
          hint: "Call the width d and write both halves in terms of d x d. Do not put any numbers in.",
          solution: [
            "Attention holds four d by d matrices: 4 lots of d x d.",
            "Each MLP matrix is d by 4d, which is 4 lots of d x d, and there are two of them: 8 lots.",
            "Block: 4 + 8 = 12 lots of d x d.",
            "The MLP's share: 8 / 12 = 2 / 3, and d has cancelled, so it holds at any width.",
            "Check against the worked example: 4718592 / 7077888 is 8 / 12, which is 2 / 3.",
          ],
          answer: "Attention is 4d&sup2;, the MLP 8d&sup2;, so the MLP is 8/12 = two thirds",
        },
        {
          ask: "<strong>12</strong> such blocks at width 768, plus an embedding table of <strong>38.6</strong> million. What is the model's parameter count?",
          hint: "Multiply the block figure out before you round it.",
          solution: [
            "7077888 x 12 = 84934656, about 84.9 million in the blocks.",
            "84.9 + 38.6 = 123.5 million.",
            "That is GPT-2 small, usually quoted at 124 million once the learned position table is counted too.",
          ],
          answer: "About 123.5 million, which is the 124M model",
        },
        {
          ask: "A forward pass costs roughly <strong>2</strong> arithmetic operations per parameter per token. What does one token cost in a 124-million-parameter model, and what do 1,000 tokens cost?",
          hint: "One multiplication, then another. The parameter count is the thing being doubled.",
          solution: [
            "Per token: 2 x 124 = 248 million operations.",
            "For 1,000 tokens: 248 x 1000 = 248000 million, which is 248 billion.",
            "The cost of running a model can be worked out from its parameter count alone, before it has ever been run, because the forward pass has no branches in it.",
          ],
          answer: "About 248 MFLOPs a token, about 248 GFLOPs for 1,000",
        },
      ],
    },
    {
      concept: "Several heads at once",
      worked: {
        ask: "A model of width <strong>768</strong> uses <strong>12</strong> heads. What dimension does each head work in, and how many parameters do all the heads' query, key and value matrices come to?",
        solution: [
          "The heads split the width between them rather than each taking all of it.",
          "768 / 12 = 64, so each head projects down to 64 dimensions.",
          "One head's query matrix is 768 by 64: 768 x 64 = 49152.",
          "Query, key and value for one head: 49152 x 3 = 147456.",
          "All twelve heads: 147456 x 12 = 1769472.",
          "That is exactly 3 x 589824, three full 768 by 768 matrices. Splitting into heads did not add or remove a single parameter; it only decided how the same numbers are sliced.",
        ],
        answer: "64 dimensions a head; 1,769,472 parameters, the same as three full matrices",
      },
      practice: [
        {
          ask: "Width <strong>1,024</strong> with <strong>16</strong> heads. What is the head dimension?",
          hint: "One division.",
          solution: [
            "1024 / 16 = 64.",
            "64 is the usual choice, and models grow by adding heads rather than widening them.",
          ],
          answer: "64",
        },
        {
          ask: "Can a model of width <strong>768</strong> use <strong>10</strong> heads?",
          hint: "Try the division and look at what you get.",
          solution: [
            "768 / 10 = 76.8.",
            "A head dimension has to be a whole number of coordinates, and there is no way to deal out 768 numbers into 10 equal whole shares.",
            "So the head count has to divide the width. 8, 12 and 16 do; 10 does not.",
          ],
          answer: "No: 768 / 10 is not a whole number",
        },
        {
          ask: "All 12 heads are handed the <em>same</em> input vector for a token. Why do they not all compute the same thing?",
          hint: "Compare this with the all-equal-weights argument from the normalization lesson. What is different here?",
          solution: [
            "Each head has its own query, key and value matrices, so each sees a different projection of the same vector.",
            "Those matrices start random and different, so the symmetry that would make the heads identical was never there.",
            "Nothing forces them apart, and nothing has to: different starting points plus the same gradients is enough for them to specialise.",
            "What they share is the input. What differs is the question each one asks of it.",
          ],
          answer:
            "They share the input but not the matrices, and random initialization keeps them distinct",
        },
      ],
    },
    {
      concept: "The residual stream",
      worked: {
        ask: "A sub-layer computes <strong>y = x + f(x)</strong>. The vector arriving is <strong>x = [2, -1, 3]</strong> and the block has learned nothing yet, so <strong>f(x) = [0, 0, 0]</strong>. What is y, and what reaches x when a blame arrives at y?",
        solution: [
          "Forward: y = [2, -1, 3] + [0, 0, 0] = [2, -1, 3].",
          "The block has passed its input on untouched. A block that has learned nothing costs arithmetic and changes nothing, which is the safe way for it to fail.",
          "Backward, the blame at y splits and travels both routes.",
          "Along f it is multiplied by whatever f's slopes are, and may shrink to very little.",
          "Along the addition it is multiplied by 1, because that is the rate at which y follows x when nothing else moves.",
          "So a full copy of the blame reaches x whatever the block does, which is why depth stopped being dangerous.",
        ],
        answer: "y = [2, -1, 3], and the blame reaches x undiminished",
      },
      practice: [
        {
          ask: "Now <strong>x = [1, 2]</strong> and the block computes <strong>f(x) = [0.5, -1]</strong>. What is y?",
          hint: "Entry by entry. The residual is a plain addition.",
          solution: ["First: 1 + 0.5 = 1.5.", "Second: 2 + (-1) = 1.", "So y = [1.5, 1]."],
          answer: "[1.5, 1]",
        },
        {
          ask: "<strong>12</strong> blocks in a row all learn nothing. What comes out? Compare with a plain stack of 12 layers where each multiplies the signal by <strong>0.5</strong> and there is no residual.",
          hint: "One of these is an addition of zero twelve times and the other is a multiplication twelve times.",
          solution: [
            "With residuals: each block adds nothing, so the input arrives at the top exactly as it set out.",
            "Without: 0.5 twelve times. Square twice to get four layers: 0.5 x 0.5 = 0.25, and 0.25 x 0.25 = 0.0625.",
            "Square that for eight layers: 0.0625 x 0.0625 = 0.00390625.",
            "Eight layers and four more: 0.00390625 x 0.0625 = 0.000244140625, which is 1 / 4096.",
            "A useless residual block is harmless; a useless multiplying layer destroys the signal. That is why blocks can be stacked by the hundred.",
          ],
          answer: "The input, unchanged; against 1 / 4096 of it without residuals",
        },
        {
          ask: "Why must <strong>f(x)</strong> come out the same width as <strong>x</strong>, and what does that force on the whole model?",
          hint: "Look at the one operation the residual path performs.",
          solution: [
            "The residual is an addition, and two vectors can only be added entry by entry if they are the same length.",
            "So every sub-layer must return the width it was given, whatever it does in the middle: the MLP widens to 3,072 and has to come back to 768.",
            "That fixes one width for the whole stack, from the embedding to the final block.",
            "This is the residual stream: a single 768-wide channel that every sub-layer reads from and writes back into.",
          ],
          answer: "Addition needs matching shapes, so one width runs the full height of the model",
        },
      ],
    },
    {
      concept: "Position has to be added",
      worked: {
        ask: "GPT-2 learns one position embedding per slot, for a context of <strong>1,024</strong> at width <strong>768</strong>. How many parameters is that, and how does it compare with the token table's 38.6 million?",
        solution: [
          "One row per position, each as wide as the model: the same rectangle as an embedding table.",
          "1024 x 768 = 786432.",
          "That is about 0.79 million, against 38.6 million for the token table.",
          "So position costs about one fiftieth of what the vocabulary costs, and attention cannot work at all without it.",
        ],
        answer: "786,432 parameters, about 2% of the token table",
      },
      practice: [
        {
          ask: "A learned position table for a context of <strong>2,048</strong> at width <strong>1,024</strong>. How many parameters?",
          hint: "Both numbers are powers of two, so the product is as well.",
          solution: ["2048 x 1024 = 2097152.", "About 2.1 million."],
          answer: "2,097,152",
        },
        {
          ask: "Shuffle a sentence's tokens and feed them to a transformer with <em>no</em> position information at all. What comes out?",
          hint: "Attention scores every pair of tokens. Does any part of that arithmetic refer to where a token sits?",
          solution: [
            "A score is a dot product between a query and a key, and neither carries any mark of its position.",
            "So shuffling the inputs shuffles the whole set of scores in the same way, and each token's output is the same weighted mix of the same values.",
            "The outputs come out shuffled exactly as the inputs were, and nothing else changes.",
            "The model cannot tell the cat sat on the mat from the mat sat on the cat, which is why position is added to the embeddings before the first block.",
          ],
          answer: "The same outputs, shuffled with the input: order is invisible to attention",
        },
        {
          ask: "Does the position table grow when the vocabulary grows? What makes it grow?",
          hint: "Count what the table has one row for.",
          solution: [
            "The table has one row per position in the context, not one per token in the vocabulary.",
            "Doubling the vocabulary doubles the token table and leaves the position table untouched.",
            "Doubling the context doubles the position table, which is one reason a long context costs something even before the attention table is counted.",
          ],
          answer: "No: it grows with the context length",
        },
      ],
    },
  ],
};
