import type { Lesson } from "./types";

/** A measured example: an input and the answer that came with it. */
type Point = [number, number];

/**
 * A graph `f` that exists only at the data points. There is nothing to join up,
 * so the curve stays invisible and the figure reads as a scatter; `points`
 * evaluate `f` at the same x values, so the dots land on the measurements.
 */
const scatter =
  (data: Point[]) =>
  (x: number): number => {
    for (const [px, py] of data) {
      if (Math.abs(x - px) < 1e-9) return py;
    }
    return Number.NaN;
  };

/** The x values of a dataset, as the `points` field wants them. */
const dots = (data: Point[]) => data.map(([x]) => ({ x }));

/** The one polynomial of degree n-1 through n points. */
const lagrange =
  (data: Point[]) =>
  (x: number): number => {
    let total = 0;
    for (let i = 0; i < data.length; i++) {
      let term = data[i]![1];
      for (let j = 0; j < data.length; j++) {
        if (i !== j) term *= (x - data[j]![0]) / (data[i]![0] - data[j]![0]);
      }
      total += term;
    }
    return total;
  };

const sigmoid = (z: number) => 1 / (1 + Math.exp(-z));

/** Payload size in KB against response time in ms. Least squares gives 10 + 4x. */
const LATENCY: Point[] = [
  [1, 16],
  [2, 16],
  [3, 19],
  [4, 28],
  [5, 32],
  [6, 33],
  [7, 39],
  [8, 41],
];
const latencyFit = (x: number) => 10 + 4 * x;
const latencyResiduals: Point[] = [
  [1, 2],
  [2, -2],
  [3, -3],
  [4, 2],
  [5, 2],
  [6, -1],
  [7, 1],
  [8, -1],
];

/** Eight samples from the line 2 + 0.6x, with noise added. */
const NOISY: Point[] = [
  [0, 2.5],
  [1, 2.0],
  [2, 3.6],
  [3, 3.3],
  [4, 5.0],
  [5, 4.6],
  [6, 6.1],
  [7, 5.7],
];
const trueLine = (x: number) => 2 + 0.6 * x;
const interpolate = lagrange(NOISY);

/** Ridge fit of the same degree-7 family at lambda = 0.1, in u = (x - 3.5) / 3.5. */
const RIDGE = [4.128212, 2.089026, -0.128192, 0.72741, 0.010997, -0.234837, 0.081364, -0.897897];
const ridgeFit = (x: number) => {
  const u = (x - 3.5) / 3.5;
  return RIDGE.reduce((sum, c, k) => sum + c * u ** k, 0);
};

/** Fifteen hosts on two metrics, in three visible clumps. */
const HOSTS: Point[] = [
  [1.2, 7.4],
  [1.8, 6.6],
  [2.4, 7.8],
  [2.9, 6.9],
  [1.5, 8.1],
  [4.3, 2.2],
  [4.9, 3.1],
  [5.4, 1.9],
  [5.9, 2.8],
  [4.6, 3.4],
  [7.3, 6.2],
  [7.9, 7.1],
  [8.4, 5.9],
  [8.9, 6.8],
  [7.6, 5.5],
];
const CENTROIDS: Point[] = [
  [1.96, 7.36],
  [5.02, 2.68],
  [8.02, 6.3],
];

export const supervisedLearning: Lesson = {
  id: "supervised-learning",
  title: "Supervised Learning",
  summary: "Recovering a function you cannot write, from examples of its input and output.",
  steps: [
    {
      label: "A function you cannot write",
      kind: "Concept",
      body: [
        "Some functions you can write down. Parse a date, hash a key, route a request: the rule is known, and code states it.",
        "Others you cannot. Nobody can write the rule that separates a fraudulent card transaction from a legitimate one — there are hundreds of weak signals and no clean boundary between them.",
        "<strong>Supervised learning</strong> fills that gap. You supply examples of the input and the correct output, and a procedure searches for a function that reproduces them.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "in", label: "transaction", sub: "40 columns", x: 0.2, y: 2.3, w: 2.8 },
          { id: "f", label: "f", sub: "rule unknown", x: 4.4, y: 2.3, w: 2.8, dashed: true },
          { id: "out", label: "fraud / not", sub: "0 or 1", x: 8.6, y: 2.3, w: 3.2 },
        ],
        edges: [
          { from: "in", to: "f" },
          { from: "f", to: "out" },
        ],
      },
    },
    {
      label: "Examples, not rules",
      kind: "Concept",
      body: [
        "The raw material is a table. Each row is one example: a set of features, and the answer you wanted for them.",
        "For fraud that is amount, merchant category, hour of day, distance from the last transaction — and a label, already known. 100,000 rows, of which 1,000 are fraud.",
        "The features usually already exist in your database. The labels are the expensive part: they come from chargebacks, from human review, from waiting six months to find out what happened.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "legitimate", value: 99000 },
          { label: "fraud", value: 1000 },
        ],
        yLabel: "rows",
      },
      note: {
        title: "Where the year goes",
        text: "Labelling 100,000 rows by hand at 20 seconds each is 555 hours. Most projects stall here, not at the model.",
      },
    },
    {
      label: "A shape with knobs",
      kind: "Step",
      body: [
        "A <strong>model</strong> is a family of functions with adjustable numbers in it. A straight line is the smallest useful family: two knobs, a slope and an intercept.",
        "Choosing the family fixes which shapes are reachable at all. Choosing the knobs picks one function out of that family.",
        "Both lines drawn here belong to the same family. A procedure that fits lines can produce either, and nothing else.",
      ],
      state: {
        kind: "graph",
        f: (x) => 10 + 4 * x,
        g: (x) => 18 + 2 * x,
        domain: [0, 9],
        yRange: [0, 50],
        xLabel: "payload KB",
        yLabel: "ms",
      },
    },
    {
      label: "Fitting is a search",
      kind: "Step",
      body: [
        "Fitting means choosing the knobs. That needs a score for how badly a setting reproduces the examples, and a way to move the knobs so the score falls.",
        "The score is the loss. The movement is gradient descent. Each gets a lesson of its own, and neither is more than arithmetic repeated several thousand times.",
      ],
      state: {
        kind: "graph",
        f: (w) => 0.6 * w * w + 1,
        domain: [-4, 4],
        yRange: [0, 11],
        tangentAt: 2.4,
        xLabel: "one knob",
        yLabel: "loss",
      },
    },
    {
      label: "Numbers or categories",
      kind: "Variation",
      body: [
        "If the answer is a number — 41 ms, 320 units, 17 days — the task is regression. If it is one of a fixed set of categories, it is classification.",
        "The split matters because it decides the loss, the metrics and the shape of the last layer. Almost nothing else changes.",
        "This is a regression problem: eight payload sizes against the time the service took, and a line fitted through them.",
      ],
      state: {
        kind: "graph",
        f: scatter(LATENCY),
        g: latencyFit,
        points: dots(LATENCY),
        domain: [0, 9],
        yRange: [0, 50],
        xLabel: "payload KB",
        yLabel: "ms",
      },
    },
    {
      label: "What it cannot do",
      kind: "Limit",
      body: [
        "The model learns the function present in the examples, not the one you had in mind. If a column leaked the answer, it learned the leak.",
        "And the examples are a snapshot. Train on last year's traffic, deploy into this year's, and a model that was right is now answering a question nobody is asking.",
        "Nothing in the training run detects this. The loss keeps falling on data that no longer resembles production.",
      ],
      state: {
        kind: "graph",
        f: (x) => Math.exp(-((x - 1.2) ** 2) / 1.6),
        g: (x) => Math.exp(-((x + 1.4) ** 2) / 1.6),
        domain: [-5, 5],
        yRange: [0, 1.3],
        xLabel: "feature value",
        yLabel: "density",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Operationally the hard parts are not the algorithm. They are getting labels, keeping the features you train on identical to the features you serve, and noticing when the inputs drift.",
        "The trained model is a few megabytes at the end of a long data pipeline. Treat it as the cheap part, because it is.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "hist", label: "labelled rows", x: 0.2, y: 0.5, w: 2.8 },
          { id: "fit", label: "fit", sub: "hours", x: 4.2, y: 0.5, w: 2.4 },
          { id: "model", label: "model", sub: "8 MB", x: 7.8, y: 0.5, w: 2.4 },
          { id: "live", label: "live request", x: 0.2, y: 4.0, w: 2.8 },
          { id: "serve", label: "predict", sub: "3 ms", x: 4.2, y: 4.0, w: 2.4 },
          { id: "act", label: "decision", x: 7.8, y: 4.0, w: 2.4 },
        ],
        edges: [
          { from: "hist", to: "fit" },
          { from: "fit", to: "model" },
          { from: "model", to: "serve", dashed: true },
          { from: "live", to: "serve" },
          { from: "serve", to: "act" },
        ],
      },
    },
  ],
};

export const linearRegression: Lesson = {
  id: "linear-regression",
  title: "Linear Regression",
  summary: "Fitting a straight line by least squares, and reading what the two numbers mean.",
  steps: [
    {
      label: "Eight measurements",
      kind: "Concept",
      body: [
        "Eight requests, each one a payload size in kilobytes against the milliseconds the service took to answer.",
        "The dots trend upward and no line passes through all eight. The question is not which line is right. It is which line is least wrong, and by what definition.",
      ],
      state: {
        kind: "graph",
        f: scatter(LATENCY),
        points: dots(LATENCY),
        domain: [0, 9],
        yRange: [0, 50],
        xLabel: "payload KB",
        yLabel: "ms",
      },
    },
    {
      label: "Two numbers",
      kind: "Step",
      body: [
        "A line is an intercept plus a slope times x. Two numbers describe the whole function, for every input it will ever see.",
        "Here is one candidate: 12 + 3.5x. It is not obviously bad, and that is exactly the problem — eyeballing cannot rank it against the thousands of lines nearby.",
      ],
      state: {
        kind: "graph",
        f: scatter(LATENCY),
        g: (x) => 12 + 3.5 * x,
        points: dots(LATENCY),
        domain: [0, 9],
        yRange: [0, 50],
        xLabel: "payload KB",
        yLabel: "ms",
      },
    },
    {
      label: "Residuals",
      kind: "Step",
      body: [
        "For any given line, each point has a <strong>residual</strong>: the vertical gap between what was measured and what the line predicts.",
        "Eight points, eight residuals, some above the line and some below. A good line makes them small. All that is left is to say what small means.",
      ],
      state: {
        kind: "graph",
        f: scatter(LATENCY),
        g: latencyFit,
        points: dots(LATENCY),
        domain: [0, 9],
        yRange: [0, 50],
        xLabel: "payload KB",
        yLabel: "ms",
      },
    },
    {
      label: "Square them and add",
      kind: "Step",
      body: [
        "Square each residual and add the squares. That total is the score, and the line that minimises it is the least squares fit.",
        "Squaring kills the sign, so an overshoot of 3 and an undershoot of 3 both cost 9 and neither cancels the other. It also makes large misses dominate: the single residual of -3 contributes 9 of the total 28.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "1 KB", value: 4 },
          { label: "2 KB", value: 4 },
          { label: "3 KB", value: 9 },
          { label: "4 KB", value: 4 },
          { label: "5 KB", value: 4 },
          { label: "6 KB", value: 1 },
          { label: "7 KB", value: 1 },
          { label: "8 KB", value: 1 },
        ],
        yLabel: "squared residual",
      },
    },
    {
      label: "The best line",
      kind: "Result",
      body: [
        "Minimising that total has a closed-form answer — no search, no iteration, just a ratio of two sums over the data.",
        "For this data it is <strong>10 + 4x</strong>. Sum of squared errors 28 across 8 points, so the root mean squared error is 1.87 ms: the typical miss.",
      ],
      state: {
        kind: "graph",
        f: (b) => 5.25 * (b - 4) ** 2 + 3.5,
        domain: [1, 7],
        yRange: [0, 55],
        points: [{ x: 4, label: "slope 4" }],
        xLabel: "slope",
        yLabel: "mean squared error",
      },
      facts: {
        rows: [
          ["Slope", "4 ms per KB"],
          ["Intercept", "10 ms"],
          ["Sum of squared errors", "28"],
          ["RMSE", "1.87 ms"],
        ],
      },
      note: {
        title: "Why anyone bothers with gradient descent",
        text: "The closed form needs a matrix inverse, which costs cubically in the number of features. Past a few thousand features, iterating is cheaper.",
      },
    },
    {
      label: "Reading the coefficients",
      kind: "Result",
      body: [
        "The slope is the thing you actually wanted. 4 ms per kilobyte means shaving 2 KB off a payload buys 8 ms, and no more.",
        "The intercept is fixed cost: 10 ms that no amount of payload shrinking will remove. If a plan depends on the slope, this fit says what the plan is worth before anyone writes the code.",
      ],
      state: {
        kind: "graph",
        f: scatter(LATENCY),
        g: latencyFit,
        points: dots(LATENCY),
        domain: [0, 9],
        yRange: [0, 50],
        xLabel: "payload KB",
        yLabel: "ms",
      },
    },
    {
      label: "Look at the residuals",
      kind: "Limit",
      body: [
        "Residuals should look like noise. If they curve, or fan out as x grows, a straight line was the wrong family and the single RMSE number hides it.",
        "These run +2, -2, -3, +2, +2, -1, +1, -1, with no trend and no fan. The line is an adequate description of this data over this range.",
        "Over a wider range it may not be. A fit says nothing about inputs you never measured.",
      ],
      state: {
        kind: "graph",
        f: scatter(latencyResiduals),
        points: dots(latencyResiduals),
        domain: [0, 9],
        yRange: [-4, 4],
        xLabel: "payload KB",
        yLabel: "residual, ms",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Least squares is the whole template: a family of functions, a loss, a minimiser. Swap the family for a 70-layer network and the loop is unchanged.",
        "It is also the baseline that anything else has to beat. A linear fit trains in milliseconds, deploys as two constants, and needs no runtime at all. Make the complicated model earn its place against it on held-out data.",
      ],
      state: {
        kind: "graph",
        f: scatter(LATENCY),
        g: latencyFit,
        points: dots(LATENCY),
        domain: [0, 9],
        yRange: [0, 50],
        xLabel: "payload KB",
        yLabel: "ms",
      },
    },
  ],
};

export const lossFunctions: Lesson = {
  id: "loss-functions",
  title: "Loss Functions",
  summary: "Squared error and absolute error disagree about outliers, and the fit moves.",
  steps: [
    {
      label: "One number for wrong",
      kind: "Concept",
      body: [
        "A <strong>loss</strong> takes the model's predictions and the true answers and returns one number. Lower is better, and that is the only property it is required to have.",
        "Five response times from an endpoint: 20, 22, 24, 26 and 28 ms. The model here is as small as a model gets — a single number, predicted for every request.",
        "The loss is what decides which single number wins.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "r1", value: 20 },
          { label: "r2", value: 22 },
          { label: "r3", value: 24 },
          { label: "r4", value: 26 },
          { label: "r5", value: 28 },
        ],
        yMax: 32,
        yLabel: "ms",
      },
    },
    {
      label: "Squared error",
      kind: "Step",
      body: [
        "Take each gap between prediction and truth, square it, average over the five. At a prediction of 24 the gaps are -4, -2, 0, 2 and 4, so the mean squared error is 8.",
        "Squaring is not a neutral convenience. An error of 4 costs 16 and an error of 2 costs 4: being twice as wrong is four times as expensive.",
      ],
      state: {
        kind: "graph",
        f: (e) => e * e,
        g: (e) => Math.abs(e),
        domain: [-4, 4],
        yRange: [0, 17],
        xLabel: "error",
        yLabel: "penalty",
      },
    },
    {
      label: "The minimiser is the mean",
      kind: "Result",
      body: [
        "Sweep the prediction and the loss traces a parabola with one bottom. For a constant model that bottom is always the arithmetic mean of the data.",
        "Here the mean is 24 and the loss there is 8. That is not a fact about this data — squared error and the mean are the same statement said twice.",
      ],
      state: {
        kind: "graph",
        f: (c) => (c - 24) ** 2 + 8,
        domain: [14, 34],
        yRange: [0, 120],
        points: [{ x: 24, label: "24 ms" }],
        xLabel: "prediction",
        yLabel: "mean squared error",
      },
    },
    {
      label: "One outlier",
      kind: "Limit",
      body: [
        "Replace the last measurement with 140 ms. One garbage-collection pause in five samples, and nothing else changes.",
        "The mean jumps to 46.4. The squared-error fit now predicts 46.4 ms for every request, which is not close to anything that actually happened.",
        "At a prediction of 24, that one point carries 13,456 of the 13,480 total squared error: 99.8% of it. The loss is doing exactly what you asked.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "r1", value: 20 },
          { label: "r2", value: 22 },
          { label: "r3", value: 24 },
          { label: "r4", value: 26 },
          { label: "r5", value: 140 },
        ],
        yMax: 160,
        yLabel: "ms",
        rule: { at: 46.4, label: "mean 46.4" },
      },
    },
    {
      label: "Absolute error",
      kind: "Variation",
      body: [
        "Drop the square. Average the absolute gaps instead, and the penalty grows in step with the error rather than ahead of it.",
        "Minimise that over a constant and the answer is the <strong>median</strong>, which is still 24. The outlier moved the squared-error fit by 22.4 ms and the absolute-error fit by nothing at all.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "mean, clean", value: 24 },
          { label: "median, clean", value: 24 },
          { label: "mean, outlier", value: 46.4 },
          { label: "median, outlier", value: 24 },
        ],
        yMax: 55,
        yLabel: "fitted prediction, ms",
        rule: { at: 24, label: "24 ms" },
      },
      facts: {
        rows: [
          ["Squared error at 24", "2696"],
          ["Squared error at 46.4", "2194"],
          ["Absolute error at 24", "24.8"],
          ["Absolute error at 46.4", "37.4"],
        ],
      },
    },
    {
      label: "Neither one is correct",
      kind: "Cost",
      body: [
        "If the 140 ms pause is a real event you have to serve, squared error is telling the truth and the median is quietly ignoring your worst customer.",
        "If it is a broken timer, absolute error is right and the mean has been captured by a bug. The choice of loss is a statement about which of those you believe.",
        "Huber loss splits the difference: squared near zero, linear past a threshold you set. The threshold is where you stop believing the data.",
      ],
      state: {
        kind: "graph",
        f: (e) => (Math.abs(e) <= 1.5 ? e * e : 3 * Math.abs(e) - 2.25),
        g: (e) => e * e,
        domain: [-4, 4],
        yRange: [0, 17],
        xLabel: "error",
        yLabel: "penalty",
      },
    },
    {
      label: "The loss is not the metric",
      kind: "Limit",
      body: [
        "You optimise a loss because it is smooth and differentiable. You report a metric because somebody cares about it. They are rarely the same function.",
        "Training minimises mean squared error; the review asks about p99 latency, or revenue, or how many fraud cases got through. Those are steps and counts, and gradient descent cannot move on them.",
      ],
      state: {
        kind: "graph",
        f: (x) => 1.4 * Math.exp(-0.5 * x) + 0.25,
        g: (x) => 1.1 * Math.exp(-0.18 * x) + 0.3,
        domain: [0, 10],
        yRange: [0, 2],
        xLabel: "epoch",
        yLabel: "loss vs metric",
      },
      note: {
        title: "Track both from the first run",
        text: "The gap between the loss you optimise and the metric you report is a number. Plot it, and a run that improves one while damaging the other shows up immediately.",
      },
    },
  ],
};

export const gradientDescentPractice: Lesson = {
  id: "gradient-descent-in-practice",
  title: "Gradient Descent in Practice",
  summary: "Learning rates, batch sizes, and what a training run is actually doing.",
  steps: [
    {
      label: "Downhill",
      kind: "Concept",
      body: [
        "The loss is a surface over the weights. Gradient descent reads the slope where it is standing and steps in the downhill direction.",
        "One weight here, so the surface is a curve. A real model has millions of them, and nothing about the procedure changes — only the dimension of the arrow.",
      ],
      state: {
        kind: "graph",
        f: (w) => w * w,
        domain: [-3, 3],
        yRange: [0, 10],
        tangentAt: 1.8,
        xLabel: "weight",
        yLabel: "loss",
      },
    },
    {
      label: "The step size",
      kind: "Step",
      body: [
        "The step taken is the slope multiplied by a number you choose: the <strong>learning rate</strong>. Almost everything about how a run behaves is decided by it.",
        "Take the loss w squared, starting at w = 1. A learning rate of 0.1 multiplies w by 0.8 on every step, so after 10 steps w is 0.107 and still shrinking.",
      ],
      state: {
        kind: "graph",
        f: (w) => w * w,
        domain: [-1.5, 1.5],
        yRange: [0, 2.4],
        points: [{ x: 1, label: "start" }, { x: 0.8 }, { x: 0.64 }, { x: 0.512 }, { x: 0.41 }],
        xLabel: "weight",
        yLabel: "loss",
      },
    },
    {
      label: "Too small, too large",
      kind: "Limit",
      body: [
        "At 0.5 this particular problem is solved in a single step: w goes straight to 0 and stays there.",
        "At 0.9 every step overshoots and lands on the far side, converging at exactly the same rate as 0.1 did while oscillating the whole way. Above 1.0 the overshoot grows instead of shrinking.",
        "At 1.1 the run diverges: w reaches 6.19 after 10 steps, and keeps going until it overflows.",
      ],
      state: {
        kind: "graph",
        f: (w) => w * w,
        domain: [-1.5, 1.5],
        yRange: [0, 2.4],
        points: [{ x: 1, label: "start" }, { x: -0.8 }, { x: 0.64 }, { x: -0.512 }],
        xLabel: "weight",
        yLabel: "loss",
      },
      facts: {
        rows: [
          ["rate 0.1", "w = 0.107 after 10 steps"],
          ["rate 0.5", "w = 0 after 1 step"],
          ["rate 0.9", "w = 0.107, oscillating"],
          ["rate 1.1", "w = 6.19, diverging"],
        ],
      },
    },
    {
      label: "Not the whole dataset",
      kind: "Cost",
      body: [
        "The exact gradient needs a forward and backward pass over every row. With 1,000,000 rows that is one weight update per full pass.",
        "Use 256 rows at a time and the same pass yields 3,907 updates, each a noisy estimate of the same direction. The noise is free; the updates are what you are paying for.",
        "Batch size is also the memory dial. Activations scale linearly with it, and an out-of-memory crash 40 minutes into a run is almost always this.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "rows", label: "1,000,000 rows", x: 0.2, y: 2.3, w: 3.2 },
          { id: "shuf", label: "shuffle", x: 4.4, y: 2.3, w: 2.2 },
          { id: "batch", label: "3,907 batches", sub: "256 rows each", x: 7.6, y: 2.3, w: 3.4 },
        ],
        edges: [
          { from: "rows", to: "shuf" },
          { from: "shuf", to: "batch", label: "one epoch" },
        ],
      },
    },
    {
      label: "Noise is not only a cost",
      kind: "Variation",
      body: [
        "A noisy gradient is not purely a compromise. The jitter lets a run step out of shallow dips that an exactly computed gradient would settle into and never leave.",
        "It also means two runs with different seeds end at different weights and slightly different scores. Pin the seed when you need a number to be reproducible, and expect spread when you do not.",
      ],
      state: {
        kind: "graph",
        f: (w) => 0.25 * w ** 2 + 0.6 * Math.sin(2.2 * w),
        domain: [-4, 4],
        yRange: [-1.5, 5],
        points: [{ x: -1.1 }, { x: 1.35 }],
        xLabel: "weight",
        yLabel: "loss",
      },
    },
    {
      label: "Epochs and stopping",
      kind: "Step",
      body: [
        "An epoch is one pass over the training set. Training loss falls on nearly every one; validation loss falls, flattens, then turns and climbs.",
        "Here it turns at epoch 12. Running to epoch 30 buys training loss you cannot spend and costs validation loss you can measure.",
      ],
      state: {
        kind: "graph",
        f: (e) => 0.9 * Math.exp(-0.12 * e) + 0.05 + 0.0016 * (e - 4) ** 2,
        g: (e) => 0.9 * Math.exp(-0.12 * e) + 0.05,
        domain: [1, 30],
        yRange: [0, 1.2],
        points: [{ x: 12, label: "stop here" }],
        xLabel: "epoch",
        yLabel: "loss",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Three dials matter, in this order. The learning rate decides whether the run converges at all. The batch size decides how fast a pass is and how much memory it needs. The epoch count decides how badly it overfits.",
        "Log the loss every few hundred updates and watch the first minute. A diverged run shows NaN almost immediately, and there is no reason to pay for the other four hours of GPU time to find out.",
      ],
      state: {
        kind: "graph",
        f: (e) => 1.3 * Math.exp(-0.25 * e) + 0.08,
        g: (e) => 0.25 * Math.exp(0.23 * e),
        domain: [0, 12],
        yRange: [0, 4],
        xLabel: "minutes",
        yLabel: "training loss",
      },
      note: {
        title: "Schedules",
        text: "Most runs decay the learning rate as they go: large steps early to cross the space, small steps late to settle. A cosine decay to near zero is the common default.",
      },
    },
  ],
};

export const logisticRegression: Lesson = {
  id: "logistic-regression",
  title: "Logistic Regression",
  summary: "Squashing a line into a probability, and the separate decision of where to cut.",
  steps: [
    {
      label: "A line answers wrongly",
      kind: "Limit",
      body: [
        "The question is yes or no: is this transaction fraud. The useful output is a probability, somewhere between 0 and 1.",
        "Fit a straight line to labels that are 0 and 1 and it will not stay in range. Far enough to the right it predicts 1.38, far enough to the left it predicts -0.38.",
        "Neither is a probability, and there is no threshold trick that repairs it. The shape is wrong.",
      ],
      state: {
        kind: "graph",
        f: (x) => 0.5 + 0.22 * x,
        domain: [-4.5, 4.5],
        yRange: [-0.6, 1.6],
        points: [
          { x: -4, label: "-0.38" },
          { x: 4, label: "1.38" },
        ],
        xLabel: "score",
        yLabel: "prediction",
      },
    },
    {
      label: "Squash it",
      kind: "Step",
      body: [
        "Send the line's output through the <strong>logistic function</strong>, 1 divided by 1 plus e to the minus z. Every real number maps into the open interval from 0 to 1, and neither end is ever reached.",
        "At z = 0 it gives 0.5. At z = 2, 0.881. At z = 4, 0.982. Large inputs saturate: the whole distance from z = 4 to z = 8 is worth 0.018 of probability.",
      ],
      state: {
        kind: "graph",
        f: sigmoid,
        g: (x) => 0.5 + 0.22 * x,
        domain: [-4.5, 4.5],
        yRange: [-0.6, 1.6],
        points: [{ x: 0 }, { x: 2 }, { x: 4, label: "0.982" }],
        xLabel: "z",
        yLabel: "probability",
      },
    },
    {
      label: "What the line now means",
      kind: "Result",
      body: [
        "Inside the squash the linear part is still linear, and what it computes is the log of the odds.",
        "A predicted probability of 0.881 is odds of 7.39 to 1, and the natural log of 7.39 is 2.00 — exactly the z the line produced. Each unit of a feature multiplies the odds by a fixed factor, which is what a coefficient means here.",
      ],
      state: {
        kind: "graph",
        f: (p) => Math.log(p / (1 - p)),
        domain: [0.02, 0.98],
        yRange: [-4.5, 4.5],
        points: [{ x: 0.881, label: "z = 2.00" }],
        xLabel: "probability",
        yLabel: "log odds",
      },
    },
    {
      label: "Cross-entropy, not squares",
      kind: "Step",
      body: [
        "The loss is the negative log of the probability the model assigned to the correct answer. Say 0.9 on a true positive and pay 0.105; say 0.5 and pay 0.693.",
        "Say 0.01 and pay 4.61. Confident and wrong is punished without any upper bound, which is what stops a model asserting certainty it has not earned.",
        "Squared error would have charged only 0.98 for that same prediction, and its gradient vanishes exactly where the model is most badly wrong.",
      ],
      state: {
        kind: "graph",
        f: (p) => -Math.log(p),
        domain: [0.01, 1],
        yRange: [0, 5],
        points: [{ x: 0.9, label: "0.105" }, { x: 0.5 }, { x: 0.1, label: "2.30" }],
        xLabel: "probability given to the truth",
        yLabel: "loss",
      },
    },
    {
      label: "The boundary is a line",
      kind: "Limit",
      body: [
        "The model switches from under to over 0.5 exactly where z = 0, and z is linear in the features. So the decision boundary is a straight line, or a flat plane once there are more than two features.",
        "Two classes arranged as concentric rings cannot be separated by it, however long the run. The fix is better features or a different family, not more epochs.",
      ],
      state: {
        span: [[1, 0.6]],
        vectors: [
          { v: [2.4, 2.8], kind: "secondary" },
          { v: [1.2, 3.4], kind: "secondary" },
          { v: [3.2, 3.2], kind: "secondary" },
          { v: [2.8, -0.4], kind: "ghost" },
          { v: [1.6, -1.2], kind: "ghost" },
          { v: [3.6, 0.4], kind: "ghost" },
        ],
        grid: "faint",
      },
    },
    {
      label: "The cutoff is a decision",
      kind: "Result",
      body: [
        "The model outputs 0.73. Turning that into an action needs a cutoff, and 0.5 has no special claim on the job — it is simply where z crosses zero.",
        "Blocking a card at 0.5 and blocking at 0.9 are the same model with different costs attached. Pick the cutoff from what a false positive and a false negative each cost, not from the default.",
      ],
      state: {
        kind: "graph",
        f: sigmoid,
        domain: [-6, 6],
        yRange: [-0.1, 1.2],
        points: [
          { x: 0, label: "cut at 0.50" },
          { x: 2.197, label: "cut at 0.90" },
        ],
        xLabel: "z",
        yLabel: "probability",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Logistic regression is the default first classifier for good reasons: it trains in seconds on millions of rows, the coefficients are readable as odds ratios, and the output is a calibrated probability rather than a bare label.",
        "It is also the last layer of most classification networks. Everything before it builds features; this is the part that turns them into a number you can threshold.",
      ],
      state: {
        kind: "network",
        layers: [5, 4, 4, 1],
        layerLabels: ["features", "hidden", "hidden", "sigmoid"],
        focus: [3, 0],
      },
    },
  ],
};

export const overfitting: Lesson = {
  id: "overfitting",
  title: "Overfitting",
  summary: "A model that reproduces every training point exactly has learned the noise.",
  steps: [
    {
      label: "Eight noisy points",
      kind: "Concept",
      body: [
        "Eight measurements. Behind them is a simple relationship, and on top of it is noise from everything the two columns do not capture.",
        "You never see the two separately. You see the dots, and you have to decide how much of their wiggle to take seriously.",
      ],
      state: {
        kind: "graph",
        f: scatter(NOISY),
        points: dots(NOISY),
        domain: [0, 7.5],
        yRange: [-2, 10],
        xLabel: "x",
        yLabel: "y",
      },
    },
    {
      label: "A curve through every point",
      kind: "Step",
      body: [
        "Eight points, so there is exactly one polynomial of degree 7 passing through all of them. Eight coefficients, eight constraints, one solution.",
        "Here it is. Training error is not small — it is zero, to the last decimal place, by construction.",
      ],
      state: {
        kind: "graph",
        f: interpolate,
        points: dots(NOISY),
        domain: [0, 7],
        yRange: [-2, 10],
        xLabel: "x",
        yLabel: "y",
      },
    },
    {
      label: "Wrong in between",
      kind: "Limit",
      body: [
        "The line that generated the data was 2 + 0.6x, drawn dashed. The interpolating curve dips to -0.94 near x = 0.4, where the truth is 2.2, and rises to 9.06 near x = 6.6, where the truth is 6.0.",
        "Zero error at the eight places you measured; a miss of 3 units halfway between two of them. The curve learned the noise, and the noise does not repeat.",
      ],
      state: {
        kind: "graph",
        f: interpolate,
        g: trueLine,
        points: dots(NOISY),
        domain: [0, 7],
        yRange: [-2, 10],
        xLabel: "x",
        yLabel: "y",
      },
      facts: {
        rows: [
          ["Training error", "0"],
          ["Lowest point of the fit", "-0.94 at x = 0.4"],
          ["Highest point of the fit", "9.06 at x = 6.6"],
          ["True range over 0 to 7", "2.0 to 6.2"],
        ],
      },
    },
    {
      label: "Two error curves",
      kind: "Step",
      body: [
        "Fit polynomials of rising degree and measure the error twice: once on the rows used to fit, once on rows held back.",
        "Training error falls the whole way, because more flexibility always fits the training set better. Validation error falls, bottoms out at degree 4, and climbs from there.",
      ],
      state: {
        kind: "graph",
        f: (d) => 0.9 / d + 0.012 * (d - 1) ** 2,
        g: (d) => 0.9 / d,
        domain: [1, 9],
        yRange: [0, 1],
        points: [{ x: 4, label: "degree 4" }],
        xLabel: "degree",
        yLabel: "error",
      },
      facts: {
        rows: [
          ["Degree 1", "train 0.90, validation 0.90"],
          ["Degree 4", "train 0.23, validation 0.33"],
          ["Degree 9", "train 0.10, validation 0.87"],
        ],
      },
    },
    {
      label: "The gap is the diagnosis",
      kind: "Result",
      body: [
        "<strong>Overfitting</strong> is the gap between those two curves, and it widens with capacity. At degree 9 the training error is 0.10 and the validation error is 0.87, nearly nine times larger.",
        "One of those numbers is the model's opinion of itself. The other is an estimate of what happens in production. Only the second is evidence.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "deg 1 train", value: 0.9, muted: true },
          { label: "deg 1 val", value: 0.9 },
          { label: "deg 4 train", value: 0.23, muted: true },
          { label: "deg 4 val", value: 0.33 },
          { label: "deg 9 train", value: 0.1, muted: true },
          { label: "deg 9 val", value: 0.87 },
        ],
        yMax: 1.1,
        yLabel: "error",
      },
    },
    {
      label: "Capacity, not degree",
      kind: "Variation",
      body: [
        "Nothing here is about polynomials. Capacity is how many distinguishable functions a family can express, and it rises with parameter count, with tree depth, and with how long you train.",
        "A 7-billion-parameter model fine-tuned on 400 examples is the same picture. So is a decision tree grown until every leaf holds a single row, and so is a k-nearest-neighbour model with k set to 1.",
      ],
      state: {
        kind: "graph",
        f: scatter(NOISY),
        g: interpolate,
        points: dots(NOISY),
        domain: [0, 7],
        yRange: [-2, 10],
        xLabel: "x",
        yLabel: "y",
      },
      note: {
        title: "More data is the strongest fix",
        text: "Doubling the training set narrows the gap in a way no regulariser matches: the noise averages out while the signal does not.",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "A model that scores 0.99 on the rows it was fitted to has told you nothing at all. The number only carries information on rows the fitting procedure never saw.",
        "So hold data back before anything else happens, and treat any metric computed on training data as a debugging aid rather than a result. A dashboard that shows training accuracy is a dashboard that will mislead somebody.",
      ],
      state: {
        kind: "graph",
        f: (d) => 0.9 / d + 0.012 * (d - 1) ** 2,
        g: (d) => 0.9 / d,
        domain: [1, 9],
        yRange: [0, 1],
        xLabel: "capacity",
        yLabel: "error",
      },
    },
  ],
};

export const regularization: Lesson = {
  id: "regularization",
  title: "Regularization",
  summary: "Charging the model for large weights, and getting a fit that survives new data.",
  steps: [
    {
      label: "Large weights, wild curve",
      kind: "Concept",
      body: [
        "The degree-7 curve through those eight points has coefficients running to 128.8 in magnitude, with x rescaled to the range -1 to 1. Their squares sum to 26,075.",
        "Huge opposing coefficients are how a curve manages to pass through fixed points and swing hard between them. The wildness and the weight sizes are the same fact seen twice.",
      ],
      state: {
        kind: "graph",
        f: scatter(NOISY),
        g: interpolate,
        points: dots(NOISY),
        domain: [0, 7],
        yRange: [-2, 10],
        xLabel: "x",
        yLabel: "y",
      },
    },
    {
      label: "Charge for them",
      kind: "Step",
      body: [
        "Add a term to the loss: a constant lambda times the sum of the squared weights. The fit now pays for inaccuracy and pays for size, and it has to trade one against the other.",
        "That is <strong>ridge regression</strong>, or L2 regularization. Lambda is the exchange rate between the two costs, and it is the only thing you choose.",
      ],
      state: {
        kind: "graph",
        f: (w) => 0.4 * (w - 2.5) ** 2 + 0.5,
        g: (w) => 0.4 * (w - 2.5) ** 2 + 0.5 + 0.25 * w * w,
        domain: [-1, 5],
        yRange: [0, 10],
        points: [{ x: 2.5, label: "no penalty" }],
        xLabel: "weight",
        yLabel: "loss",
      },
    },
    {
      label: "The same fit, penalised",
      kind: "Result",
      body: [
        "Same eight points, same degree-7 family, lambda set to 0.1. The largest coefficient falls from 128.8 to 2.09 and the sum of squares from 26,075 to 5.78.",
        "Training error rises from exactly 0 to 1.38. In exchange the curve now stays between 2.23 and 5.92 across the range, where before it ran from -0.94 to 9.06.",
      ],
      state: {
        kind: "graph",
        f: scatter(NOISY),
        g: ridgeFit,
        points: dots(NOISY),
        domain: [0, 7],
        yRange: [-2, 10],
        xLabel: "x",
        yLabel: "y",
      },
      facts: {
        rows: [
          ["Largest coefficient", "128.8 → 2.09"],
          ["Sum of squared coefficients", "26,075 → 5.78"],
          ["Training error", "0 → 1.38"],
          ["Range of the fitted curve", "-0.94 to 9.06 → 2.23 to 5.92"],
        ],
      },
    },
    {
      label: "Lambda is a dial",
      kind: "Variation",
      body: [
        "At lambda = 0 nothing is charged and the interpolating curve returns. At lambda = 10 the penalty dominates: no coefficient exceeds 0.40 and training error climbs to 7.47.",
        "Somewhere between sits the setting that generalises best. There is no formula for it — you fit several and compare them on validation data.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "0", value: 0 },
          { label: "0.01", value: 1.15 },
          { label: "0.1", value: 1.38 },
          { label: "1", value: 2.85 },
          { label: "10", value: 7.47 },
        ],
        yMax: 8.5,
        yLabel: "training error at lambda",
      },
    },
    {
      label: "L1 zeroes things out",
      kind: "Variation",
      body: [
        "Penalise the sum of absolute weights instead and the arithmetic changes character. L2 shrinks every weight toward zero and leaves them all slightly nonzero; L1 drives some of them to exactly zero.",
        "That makes L1 a feature selector as well as a brake. Fit 500 candidate columns with it and read off the handful that survived, which is often the more useful output.",
      ],
      state: {
        kind: "graph",
        f: (w) => Math.abs(w),
        g: (w) => w * w,
        domain: [-2.5, 2.5],
        yRange: [0, 6.6],
        xLabel: "weight",
        yLabel: "penalty",
      },
    },
    {
      label: "Not the only brake",
      kind: "Variation",
      body: [
        "Early stopping is regularization: halting at the validation turn limits how far the weights can travel from where they started.",
        "So is dropout, which deletes a random fraction of activations each step. So is adding noise to inputs, and so is simply choosing a smaller model.",
        "More training data is the strongest of them, and the only one that does not pay for stability with training accuracy.",
      ],
      state: {
        kind: "network",
        layers: [5, 6, 6, 2],
        layerLabels: ["input", "dropout 0.5", "dropout 0.5", "output"],
        active: [
          [1, 0],
          [1, 2],
          [1, 5],
          [2, 1],
          [2, 3],
          [2, 4],
        ],
        dimEdges: true,
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Lambda is tuned on the validation set. Never on the test set, and never by watching training error, which lambda makes worse by construction every single time.",
        "Budget for the search. Six values of lambda is six training runs, and that multiplies against every other hyperparameter you sweep in the same job.",
      ],
      state: {
        kind: "graph",
        f: scatter(NOISY),
        g: ridgeFit,
        points: dots(NOISY),
        domain: [0, 7],
        yRange: [-2, 10],
        xLabel: "x",
        yLabel: "y",
      },
      note: {
        title: "Weight decay",
        text: "The weight_decay argument in a deep learning optimizer is L2 regularization under another name. A typical value is 0.01, and it is on by default more often than people realise.",
      },
    },
  ],
};

export const dataSplits: Lesson = {
  id: "train-validation-test",
  title: "Train, Validation, Test",
  summary: "Three piles, three jobs, and the two ways people quietly destroy them.",
  steps: [
    {
      label: "Three piles",
      kind: "Concept",
      body: [
        "Split the labelled rows once, before anything else happens. 100,000 rows at 70 / 15 / 15 gives 70,000 to fit on, 15,000 to tune on and 15,000 to report on.",
        "The exact proportions matter much less than the discipline around them. What matters is that the last pile is opened once.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "all", label: "100,000 rows", x: 0.2, y: 2.3, w: 2.8 },
          { id: "tr", label: "train", sub: "70,000", x: 4.4, y: 0.3, w: 2.4 },
          { id: "va", label: "validation", sub: "15,000", x: 4.4, y: 2.3, w: 2.4 },
          { id: "te", label: "test", sub: "15,000", x: 4.4, y: 4.3, w: 2.4 },
        ],
        edges: [
          { from: "all", to: "tr" },
          { from: "all", to: "va" },
          { from: "all", to: "te" },
        ],
      },
    },
    {
      label: "What each pile does",
      kind: "Step",
      body: [
        "The training set sets the weights. Gradient descent sees every row of it on every pass.",
        "The validation set chooses between models: which depth, which lambda, which learning rate, when to stop. It is consulted many times, and each consultation leaks a little of it into the choice.",
        "The <strong>test set</strong> estimates production performance. It is used once, at the end, after every decision has been frozen.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "tr", label: "train", sub: "70,000", x: 0.2, y: 0.3, w: 2.4 },
          { id: "va", label: "validation", sub: "15,000", x: 0.2, y: 2.3, w: 2.4 },
          { id: "te", label: "test", sub: "15,000", x: 0.2, y: 4.3, w: 2.4 },
          { id: "fit", label: "set weights", sub: "every epoch", x: 4.6, y: 0.3, w: 3.4 },
          { id: "pick", label: "pick settings", sub: "many times", x: 4.6, y: 2.3, w: 3.4 },
          { id: "rep", label: "report", sub: "once", x: 4.6, y: 4.3, w: 3.4 },
        ],
        edges: [
          { from: "tr", to: "fit" },
          { from: "va", to: "pick" },
          { from: "te", to: "rep" },
        ],
      },
    },
    {
      label: "Tuning on the test set",
      kind: "Limit",
      body: [
        "The common failure is to tune against the test set: try 40 configurations, report the best test score, call it the result.",
        "With 15,000 test rows at around 90% accuracy, the standard error on any single measurement is 0.24 points. The best of 40 draws sits roughly two standard errors above the mean, so the reported number is about half a point better than the model is.",
        "Nothing in the code is wrong. The measurement has simply been spent, and there is no way to get it back short of collecting new data.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "cfg 7", value: 89.6, muted: true },
          { label: "cfg 14", value: 90.1, muted: true },
          { label: "cfg 22", value: 89.8, muted: true },
          { label: "cfg 31", value: 90.5 },
          { label: "cfg 38", value: 89.9, muted: true },
        ],
        yMax: 100,
        yLabel: "test accuracy, %",
        rule: { at: 90, label: "true 90.0" },
      },
    },
    {
      label: "Leakage before the split",
      kind: "Limit",
      body: [
        "The quieter failure is leakage. Fit a scaler, an encoder or an imputer on all 100,000 rows and split afterwards, and every test row has contributed to the statistics the model trained against.",
        "Test accuracy comes out a point or two high, and it stays high on every rerun, because the bug is deterministic. Production does not reproduce it.",
        "Fit every transform on the training split alone, store it, and apply that stored transform to the other two.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "a1", label: "all rows", x: 0.2, y: 0.3, w: 2.2 },
          { id: "a2", label: "fit scaler", x: 3.6, y: 0.3, w: 2.4 },
          { id: "a3", label: "split", sub: "leaked", x: 7.2, y: 0.3, w: 2.4, dashed: true },
          { id: "b1", label: "all rows", x: 0.2, y: 4.0, w: 2.2 },
          { id: "b2", label: "split", x: 3.6, y: 4.0, w: 2.4 },
          { id: "b3", label: "fit scaler", sub: "on train only", x: 7.2, y: 4.0, w: 2.4 },
        ],
        edges: [
          { from: "a1", to: "a2" },
          { from: "a2", to: "a3", dashed: true },
          { from: "b1", to: "b2" },
          { from: "b2", to: "b3" },
        ],
      },
    },
    {
      label: "Time and groups",
      kind: "Variation",
      body: [
        "A random split on time-ordered data puts next Tuesday in the training set and last Tuesday in the test set. The model is being graded on a question it has already seen the answer to.",
        "Grouped rows have the same problem. 50 requests from one user split across train and test means the model has met that user, and in production it has not.",
        "Split along whichever boundary production actually has: by time, by user, by tenant.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "t1", label: "weeks 1-8", sub: "train", x: 0.2, y: 2.3, w: 3.0 },
          { id: "t2", label: "week 9", sub: "validation", x: 4.4, y: 2.3, w: 3.0 },
          { id: "t3", label: "week 10", sub: "test", x: 8.6, y: 2.3, w: 3.0 },
        ],
        edges: [
          { from: "t1", to: "t2", label: "time" },
          { from: "t2", to: "t3" },
        ],
      },
    },
    {
      label: "Cross-validation",
      kind: "Cost",
      body: [
        "When the dataset is small, a single validation split is itself noisy. Five-fold cross-validation rotates which fifth is held out and averages the five scores.",
        "Here the folds run 87.4 to 90.1 with a mean of 88.8 — a spread of 2.7 points that one split would have reported as a single confident number.",
        "The estimate is steadier and it costs five training runs instead of one. The test set stays out of it either way.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "fold 1", value: 88.3 },
          { label: "fold 2", value: 90.1 },
          { label: "fold 3", value: 87.4 },
          { label: "fold 4", value: 89.5 },
          { label: "fold 5", value: 88.7 },
        ],
        yMax: 100,
        yLabel: "validation accuracy, %",
        rule: { at: 88.8, label: "mean 88.8" },
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Treat the test set as a budget with one withdrawal in it. Write down the model and the metric before you look, look once, and if the answer disappoints, go back to validation rather than back to the test set.",
        "Every team that skips this ships a model whose offline number nobody can reproduce online, then spends a month hunting for the bug. There is no bug.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "f", label: "fit", sub: "train", x: 0.2, y: 2.3, w: 2.4 },
          { id: "t", label: "tune", sub: "validation", x: 4.0, y: 2.3, w: 2.8 },
          { id: "z", label: "freeze", x: 7.8, y: 2.3, w: 2.0 },
          { id: "r", label: "report", sub: "test, once", x: 10.0, y: 2.3, w: 2.2 },
        ],
        edges: [
          { from: "f", to: "t" },
          { from: "t", to: "f", dashed: true },
          { from: "t", to: "z" },
          { from: "z", to: "r" },
        ],
      },
    },
  ],
};

export const metrics: Lesson = {
  id: "classification-metrics",
  title: "Metrics",
  summary: "Precision, recall and ROC, and why accuracy misleads when positives are rare.",
  steps: [
    {
      label: "Four outcomes",
      kind: "Concept",
      body: [
        "Run a binary classifier over a labelled set and every row lands in one of four buckets. 100,000 card transactions, 1,000 of them fraudulent.",
        "At the default cutoff this model catches 700 of the 1,000 and raises 1,400 false alarms. True positives 700, false positives 1,400, false negatives 300, true negatives 97,600.",
        "Every metric below is a ratio of those four numbers. There is nothing else in the subject.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "true pos", value: 700 },
          { label: "false pos", value: 1400 },
          { label: "false neg", value: 300 },
        ],
        yMax: 1700,
        yLabel: "count",
      },
      facts: {
        rows: [
          ["Transactions", "100,000"],
          ["Actually fraud", "1,000"],
          ["True negatives", "97,600"],
        ],
      },
    },
    {
      label: "Accuracy, and the trap",
      kind: "Limit",
      body: [
        "Accuracy is the fraction of rows called correctly: 700 plus 97,600, over 100,000, which is 98.3%.",
        "Now consider a model that returns not fraud for every transaction. It catches nothing, raises no alarms, and scores 99.0%.",
        "The useless model wins. At 1% positives, accuracy is almost entirely a measure of how well you predict the majority class, and the majority class was never the question.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "always 'not fraud'", value: 99.0 },
          { label: "the real model", value: 98.3 },
        ],
        yMax: 100,
        yLabel: "accuracy, %",
        rule: { at: 99, label: "99.0" },
      },
      note: {
        title: "When accuracy is fine",
        text: "At roughly balanced classes and equal error costs, accuracy is the right summary. Both conditions fail often enough that it is worth checking rather than assuming.",
      },
    },
    {
      label: "Precision",
      kind: "Step",
      body: [
        "<strong>Precision</strong> asks how often an alert is right: 700 divided by 700 plus 1,400, which is 33.3%.",
        "Two of every three cases in the review queue are innocent. That is the model's cost expressed in analyst hours, and it is the number the review team will quote back at you.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "true pos", value: 700 },
          { label: "false pos", value: 1400 },
          { label: "false neg", value: 300, muted: true },
        ],
        yMax: 1700,
        yLabel: "count",
      },
    },
    {
      label: "Recall",
      kind: "Step",
      body: [
        "<strong>Recall</strong> asks how much of the fraud was caught: 700 out of 1,000, which is 70.0%.",
        "Three hundred fraudulent transactions went through untouched. That is the same model's cost expressed in chargebacks, and it is the number the finance team will quote.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "true pos", value: 700 },
          { label: "false pos", value: 1400, muted: true },
          { label: "false neg", value: 300 },
        ],
        yMax: 1700,
        yLabel: "count",
      },
    },
    {
      label: "One knob moves both",
      kind: "Variation",
      body: [
        "Precision and recall are not independent properties of a model. Both are functions of the cutoff you put on its probability, and the cutoff is yours to set.",
        "Raise it to 0.9 and precision reaches 66.7% while recall falls to 40.0%. Drop it to 0.1 and recall reaches 90.0% while precision collapses to 9.1%.",
        "The bars are what the review team sees: 600 cases a day, or 9,900.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "cut 0.9", value: 600 },
          { label: "cut 0.5", value: 2100 },
          { label: "cut 0.1", value: 9900 },
        ],
        yMax: 11000,
        yLabel: "alerts raised",
      },
      facts: {
        rows: [
          ["Cut 0.9", "700 → 400 caught, 200 false, precision 66.7%"],
          ["Cut 0.5", "700 caught, 1,400 false, precision 33.3%"],
          ["Cut 0.1", "900 caught, 9,000 false, precision 9.1%"],
        ],
      },
    },
    {
      label: "F1 is a compromise",
      kind: "Variation",
      body: [
        "F1 is the harmonic mean of precision and recall, which at 33.3% and 70.0% gives 45.2%. One number, useful for ranking twenty experiments against each other.",
        "It also assumes a false positive and a false negative cost the same amount. For fraud they plainly do not: four minutes of an analyst's time against an average chargeback.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "accuracy", value: 98.3 },
          { label: "recall", value: 70.0 },
          { label: "F1", value: 45.2 },
          { label: "precision", value: 33.3 },
        ],
        yMax: 100,
        yLabel: "%",
      },
    },
    {
      label: "ROC and PR curves",
      kind: "Limit",
      body: [
        "Sweep the cutoff and plot the whole trade-off. ROC plots recall against false positive rate; its area is the chance a random fraud outscores a random legitimate transaction, with 0.5 meaning a coin. The curve drawn here has area 0.83.",
        "At 1% positives ROC flatters a model, because the false positive rate divides by 99,000 negatives. Those 1,400 false alarms are a false positive rate of 1.4%, which looks excellent next to a precision of 33.3%.",
        "Plot precision against recall instead. It divides by the alerts you actually have to work through.",
      ],
      state: {
        kind: "graph",
        f: (x) => 1 - Math.exp(-6 * x),
        g: (x) => x,
        domain: [0, 1],
        yRange: [0, 1.05],
        xLabel: "false positive rate",
        yLabel: "recall",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Attach a number to each kind of error and the cutoff stops being an argument. Say a missed fraud costs 180 and a review costs 3.",
        "Cut 0.9: 600 reviews and 600 misses, 109,800. Cut 0.5: 2,100 reviews and 300 misses, 60,300. Cut 0.1: 9,900 reviews and 100 misses, 47,700. The loosest cutoff wins, and no amount of staring at F1 would have said so.",
        "The metric is where the business logic lives. Choose it before training, and recompute the cutoff whenever the two costs move.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "cut 0.9", value: 109800 },
          { label: "cut 0.5", value: 60300 },
          { label: "cut 0.1", value: 47700 },
        ],
        yMax: 125000,
        yLabel: "total cost",
      },
    },
  ],
};

export const decisionTrees: Lesson = {
  id: "decision-trees",
  title: "Decision Trees",
  summary: "Threshold questions chosen greedily, one feature at a time.",
  steps: [
    {
      label: "A sequence of questions",
      kind: "Concept",
      body: [
        "A <strong>decision tree</strong> asks one question at a time, each about a single feature against a single threshold. Follow the answers down to a leaf, and the leaf is the prediction.",
        "Nothing is combined and nothing is weighted. A path from root to leaf is five readable conditions, which is why trees survive in places where a decision has to be defended.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "r", label: "amount > 200?", x: 0.3, y: 2.3, w: 3.0 },
          { id: "y", label: "new device?", x: 4.3, y: 0.4, w: 2.8 },
          { id: "n", label: "not fraud", sub: "0.02", x: 4.3, y: 4.2, w: 2.8 },
          { id: "y1", label: "fraud", sub: "0.81", x: 8.3, y: 0.4, w: 2.6 },
          { id: "y2", label: "not fraud", sub: "0.09", x: 8.3, y: 2.3, w: 2.6 },
        ],
        edges: [
          { from: "r", to: "y", label: "yes" },
          { from: "r", to: "n", label: "no" },
          { from: "y", to: "y1", label: "yes" },
          { from: "y", to: "y2", label: "no" },
        ],
      },
    },
    {
      label: "Which question first",
      kind: "Step",
      body: [
        "Score every candidate split by how much it purifies the two sides. Gini impurity of a node is 1 minus the sum of the squared class fractions.",
        "Start with 100 rows, 50 fraud and 50 not. Gini is 1 - 0.25 - 0.25 = 0.500, the worst a two-class node can be.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "fraud", value: 50 },
          { label: "not fraud", value: 50 },
        ],
        yMax: 60,
        yLabel: "rows at the root",
      },
    },
    {
      label: "Compare two splits",
      kind: "Result",
      body: [
        "One split sends 60 rows left with 45 fraud among them, and 40 right with 5. Gini 0.375 and 0.219; weighted by size that is 0.313, a gain of 0.188.",
        "Another sends 50 each way, mixed 30/20 and 20/30. Both sides score 0.480, so the weighted total is 0.480 and the gain is 0.020.",
        "The tree takes the first. It evaluates every feature at every threshold and keeps the best, which is why training a tree is dominated by sorting columns.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "root", value: 0.5 },
          { label: "split A", value: 0.313 },
          { label: "split B", value: 0.48 },
        ],
        yMax: 0.6,
        yLabel: "weighted Gini",
        rule: { at: 0.5, label: "root 0.500" },
      },
    },
    {
      label: "Greedy, never revisited",
      kind: "Limit",
      body: [
        "The choice is made once and never reconsidered. A split that looks second best now but would unlock a far better pair beneath it is simply never found.",
        "This is a heuristic, not an optimum. Finding the smallest tree that classifies a set correctly is NP-hard, and no library attempts it.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "r", label: "root", x: 0.3, y: 2.3, w: 2.2 },
          { id: "a", label: "gain 0.188", sub: "taken", x: 3.7, y: 0.4, w: 2.8 },
          { id: "b", label: "gain 0.020", sub: "discarded", x: 3.7, y: 4.2, w: 2.8, dashed: true },
          { id: "c", label: "best reachable", x: 7.7, y: 0.4, w: 3.2 },
          { id: "d", label: "would have been better", x: 7.7, y: 4.2, w: 3.8, dashed: true },
        ],
        edges: [
          { from: "r", to: "a" },
          { from: "r", to: "b", dashed: true },
          { from: "a", to: "c" },
          { from: "b", to: "d", dashed: true },
        ],
      },
    },
    {
      label: "Axis-aligned boxes",
      kind: "Limit",
      body: [
        "Every split is a cut perpendicular to one axis, so every region a tree produces is a rectangle. A boundary at 45 degrees has to be approximated by a staircase.",
        "Add depth and the steps get finer. The tree never learns the diagonal; it learns a closer approximation to it, spending parameters that a single line would not have needed.",
      ],
      state: {
        kind: "graph",
        f: (x) =>
          x < 1.6 ? 1.4 : x < 3.2 ? 2.4 : x < 4.8 ? 3.4 : x < 6.4 ? 4.4 : x < 8 ? 5.4 : 6.4,
        g: (x) => 1 + 0.6 * x,
        domain: [0, 10],
        yRange: [0, 10],
        xLabel: "feature 1",
        yLabel: "feature 2",
      },
    },
    {
      label: "A tree can memorise",
      kind: "Limit",
      body: [
        "Grown without a limit, a tree splits until every leaf holds one row. Training error is zero and the model is a lookup table of the training set.",
        "The brakes are maximum depth, a minimum number of rows per leaf, and pruning after the fact. Depth 6 allows at most 64 leaves, which across 70,000 training rows is about 1,100 rows per leaf.",
      ],
      state: {
        kind: "network",
        layers: [1, 2, 4, 8],
        layerLabels: ["root", "depth 1", "depth 2", "depth 3"],
        dimEdges: false,
      },
    },
    {
      label: "Forests and boosting",
      kind: "Variation",
      body: [
        "A single tree is unstable. Change 2% of the rows and the top split can flip, and the entire structure beneath it changes with it.",
        "A random forest fits hundreds of trees to resampled data and averages them, which cancels that variance. Gradient boosting fits each new tree to what the ensemble so far got wrong, which attacks bias instead.",
        "Boosted trees remain the thing to beat on tabular data. Not neural networks, and it is not close.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "one tree", value: 0.812 },
          { label: "forest, 300", value: 0.871 },
          { label: "boosted, 300", value: 0.889 },
        ],
        yMax: 1,
        yLabel: "validation AUC",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Trees need no feature scaling, no one-hot encoding, and handle missing values natively. They train on a CPU in minutes. For a table of mixed numeric and categorical columns, that is most of the job done.",
        "Keep a single shallow tree when somebody has to explain a decision to a customer or a regulator. Use an ensemble when accuracy is the thing being bought, and accept that the explanation then costs extra.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "t", label: "table", sub: "mixed types", x: 0.2, y: 2.3, w: 2.6 },
          { id: "s", label: "sort columns", x: 3.8, y: 2.3, w: 2.8 },
          { id: "g", label: "greedy splits", x: 7.4, y: 2.3, w: 2.8 },
        ],
        edges: [
          { from: "t", to: "s" },
          { from: "s", to: "g" },
        ],
      },
    },
  ],
};

export const clustering: Lesson = {
  id: "clustering",
  title: "Clustering",
  summary: "Grouping rows with no labels, and the assumptions k-means makes on your behalf.",
  steps: [
    {
      label: "No labels at all",
      kind: "Concept",
      body: [
        "Fifteen hosts plotted on two metrics. Nobody has said which group any of them belongs to, and there is no held-out answer to check against.",
        "The eye sees three clumps immediately. <strong>Clustering</strong> is the attempt to make a procedure see the same thing, and then the harder work of deciding whether the clumps mean anything.",
      ],
      state: {
        kind: "graph",
        f: scatter(HOSTS),
        points: dots(HOSTS),
        domain: [0, 10],
        yRange: [0, 10],
        xLabel: "requests / s",
        yLabel: "CPU seconds",
      },
    },
    {
      label: "Assign, then move",
      kind: "Step",
      body: [
        "k-means needs k up front. Drop k points at random and call them centres.",
        "Assign every row to its nearest centre. Move each centre to the mean of the rows assigned to it. Repeat until nothing moves.",
        "Two steps, each one cheap, and the total distance to centres falls on every iteration. These three centres are where it settled.",
      ],
      state: {
        kind: "graph",
        f: scatter([...HOSTS, ...CENTROIDS]),
        points: [
          ...dots(HOSTS),
          { x: 1.96, label: "c1" },
          { x: 5.02, label: "c2" },
          { x: 8.02, label: "c3" },
        ],
        domain: [0, 10],
        yRange: [0, 10],
        xLabel: "requests / s",
        yLabel: "CPU seconds",
      },
    },
    {
      label: "It converges to something",
      kind: "Limit",
      body: [
        "The loop always stops, usually inside 20 iterations. It stops at a local minimum, and which one depends entirely on where the initial centres happened to land.",
        "Two runs with different seeds give different clusters on identical data. Standard practice is 10 restarts, keeping whichever run ended with the lowest total distance.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "seed 1", value: 180 },
          { label: "seed 2", value: 214 },
          { label: "seed 3", value: 180 },
          { label: "seed 4", value: 243 },
          { label: "seed 5", value: 180 },
        ],
        yMax: 280,
        yLabel: "total within-cluster distance",
        rule: { at: 180, label: "best 180" },
      },
    },
    {
      label: "You have to choose k",
      kind: "Limit",
      body: [
        "k is an input, not an output. Total within-cluster distance falls monotonically as k rises and reaches zero when k equals the number of rows, so you cannot minimise it to find k.",
        "Plot it and look for the bend. Here it drops 1,000 to 420 to 180, then only to 150 and 132. The third cluster buys 240; the fourth buys 30.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "k=1", value: 1000 },
          { label: "k=2", value: 420 },
          { label: "k=3", value: 180 },
          { label: "k=4", value: 150 },
          { label: "k=5", value: 132 },
          { label: "k=6", value: 120 },
        ],
        yMax: 1150,
        yLabel: "within-cluster distance",
      },
    },
    {
      label: "Round, equal blobs",
      kind: "Limit",
      body: [
        "Nearest-centre assignment draws its boundaries halfway between centres and perpendicular to the line joining them. Every cluster that comes out is therefore convex and roughly round.",
        "Two interleaved crescents come out wrong. So does one dense cluster beside a sparse one ten times its width. The algorithm holds an opinion about shape, and it is not negotiable.",
      ],
      state: {
        span: [[1, -0.5]],
        vectors: [
          { v: [-2.6, 1.4], kind: "secondary" },
          { v: [-1.4, 2.4], kind: "secondary" },
          { v: [0.2, 2.8], kind: "secondary" },
          { v: [1.8, 2.2], kind: "secondary" },
          { v: [-1.8, -0.4], kind: "ghost" },
          { v: [-0.4, 0.4], kind: "ghost" },
          { v: [1.4, 0.2], kind: "ghost" },
          { v: [2.8, -0.8], kind: "ghost" },
        ],
        grid: "faint",
      },
    },
    {
      label: "Scale decides the answer",
      kind: "Limit",
      body: [
        "Distance mixes every column together, so the column with the largest numbers decides the result. Memory in bytes and CPU in fractions of a core are not comparable quantities.",
        "Standardise each column to zero mean and unit variance before the first iteration. This is the single most common reason a clustering result looks arbitrary.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "memory, bytes", value: 8589934592 },
          { label: "cpu, cores", value: 2 },
        ],
        yLabel: "raw column range",
      },
    },
    {
      label: "Other shapes, other methods",
      kind: "Variation",
      body: [
        "DBSCAN grows clusters by density, so it finds arbitrary shapes and labels sparse points as noise. It needs a radius instead of a k, which is not obviously an easier thing to choose.",
        "Hierarchical clustering returns the entire nesting and lets you cut it at any level afterwards. Gaussian mixtures give each row a probability of membership rather than a hard assignment.",
      ],
      state: {
        kind: "graph",
        f: (x) => 3 + 2.6 * Math.sin(x / 1.6),
        g: (x) => 6.4 + 2.6 * Math.sin(x / 1.6 - 1.1),
        domain: [0, 10],
        yRange: [0, 10],
        xLabel: "feature 1",
        yLabel: "feature 2",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "A cluster is a hypothesis. The algorithm will return k groups from pure noise and report them with exactly the confidence it reports real structure, because it has no way to tell the difference.",
        "So the work happens after the run: look at what landed in each group, name it, and check the name still holds on next month's data. If you cannot name a cluster, you have not found anything.",
      ],
      state: {
        kind: "graph",
        f: scatter([...HOSTS, ...CENTROIDS]),
        points: [
          ...dots(HOSTS),
          { x: 1.96, label: "idle" },
          { x: 5.02, label: "batch" },
          { x: 8.02, label: "serving" },
        ],
        domain: [0, 10],
        yRange: [0, 10],
        xLabel: "requests / s",
        yLabel: "CPU seconds",
      },
    },
  ],
};

export const pca: Lesson = {
  id: "pca",
  title: "PCA",
  summary:
    "Rotating onto the axes the data actually uses, and what the dropped ones take with them.",
  steps: [
    {
      label: "Two columns, one direction",
      kind: "Concept",
      body: [
        "Requests per second and CPU seconds, measured on the same hosts and centred at zero. Their correlation is 0.97.",
        "Two columns of storage and two columns of arithmetic, for one direction of actual variation. The second column is very nearly computable from the first.",
      ],
      state: {
        grid: "faint",
        vectors: [
          { v: [3.2, 2.4], kind: "ghost" },
          { v: [-3.2, -2.4], kind: "ghost" },
          { v: [1.6, 1.6], kind: "ghost" },
          { v: [-1.6, -1.6], kind: "ghost" },
          { v: [2.4, 1.2], kind: "ghost" },
          { v: [-2.4, -1.2], kind: "ghost" },
          { v: [0.8, 1.0], kind: "ghost" },
          { v: [-0.8, -1.0], kind: "ghost" },
        ],
      },
    },
    {
      label: "The covariance matrix",
      kind: "Step",
      body: [
        "Centre the data and take the covariance matrix. For these eight rows it is 4.80 and 2.69 on the diagonal, 3.48 off it.",
        "The off-diagonal entry is the whole story. Were it zero the two features would vary independently and there would be nothing at all to compress.",
      ],
      state: {
        matrix: [4.8, 3.48, 3.48, 2.69],
        unitSquare: true,
        grid: "faint",
        range: 8,
        vectors: [
          { v: [1, 0], label: "i", kind: "basis" },
          { v: [0, 1], label: "j", kind: "basis" },
        ],
      },
      facts: {
        rows: [
          ["Variance of feature 1", "4.80"],
          ["Variance of feature 2", "2.69"],
          ["Covariance", "3.48"],
          ["Correlation", "0.97"],
        ],
      },
    },
    {
      label: "Eigenvectors are the axes",
      kind: "Result",
      body: [
        "The eigenvectors of that matrix are the directions along which the data varies independently, and the eigenvalues say how much variance each one carries.",
        "The first points along [1, 0.74] with eigenvalue 7.38. The second is perpendicular to it, with eigenvalue 0.11. The Linear Algebra track covers why they come out perpendicular: a covariance matrix is symmetric, and symmetric matrices always do.",
      ],
      state: {
        grid: "faint",
        eigenLines: [
          [1, 0.74],
          [-0.74, 1],
        ],
        vectors: [
          { v: [3.2, 2.4], kind: "ghost" },
          { v: [-3.2, -2.4], kind: "ghost" },
          { v: [1.6, 1.6], kind: "ghost" },
          { v: [-1.6, -1.6], kind: "ghost" },
          { v: [2.4, 1.2], kind: "ghost" },
          { v: [-2.4, -1.2], kind: "ghost" },
          { v: [0.8, 1.0], kind: "ghost" },
          { v: [-0.8, -1.0], kind: "ghost" },
        ],
      },
    },
    {
      label: "Variance explained",
      kind: "Result",
      body: [
        "Divide each eigenvalue by their total. Here 7.38 out of 7.49 is 98.5%, and the perpendicular direction holds the remaining 1.5%.",
        "On a wider table the same calculation sorts every direction. Six host metrics might give 61, 23, 9, 4, 2 and 1 percent — and three components already reach 93%.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "pc1", value: 61 },
          { label: "pc2", value: 23 },
          { label: "pc3", value: 9 },
          { label: "pc4", value: 4 },
          { label: "pc5", value: 2 },
          { label: "pc6", value: 1 },
        ],
        yMax: 70,
        yLabel: "% of variance",
        rule: { at: 9, label: "cut below here" },
      },
    },
    {
      label: "Projecting",
      kind: "Step",
      body: [
        "Keeping d components means projecting each row onto the first d eigenvectors and recording only the coordinates along them.",
        "This host sits at [2.4, 1.2]. Along the first component it is 2.64; along the second, -0.46. Keep one component and the -0.46 is gone, and the row reconstructs as the foot of that dashed perpendicular rather than where it was.",
      ],
      state: {
        grid: "faint",
        eigenLines: [[1, 0.74]],
        projection: { of: [2.4, 1.2], onto: [1, 0.74] },
        vectors: [
          { v: [2.4, 1.2], label: "one host", kind: "secondary" },
          { v: [3.2, 2.4], kind: "ghost" },
          { v: [-3.2, -2.4], kind: "ghost" },
          { v: [1.6, 1.6], kind: "ghost" },
          { v: [-1.6, -1.6], kind: "ghost" },
          { v: [-2.4, -1.2], kind: "ghost" },
          { v: [0.8, 1.0], kind: "ghost" },
          { v: [-0.8, -1.0], kind: "ghost" },
        ],
      },
    },
    {
      label: "What it buys",
      kind: "Cost",
      body: [
        "A million 768-dimensional embeddings in float32 occupy 3.07 GB. Cut them to 64 dimensions and that becomes 256 MB, which fits in memory on a machine you already have.",
        "Every distance computation gets 12 times cheaper at the same moment, and the surviving components come out uncorrelated, which several downstream models prefer.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "768 dims", value: 3072 },
          { label: "64 dims", value: 256 },
        ],
        yMax: 3500,
        yLabel: "MB for 1M vectors",
      },
      facts: {
        rows: [
          ["1M x 768 x 4 bytes", "3.07 GB"],
          ["1M x 64 x 4 bytes", "256 MB"],
          ["Reduction", "12x"],
        ],
      },
    },
    {
      label: "What it destroys",
      kind: "Limit",
      body: [
        "The new axes are mixtures of every original feature, so a coefficient no longer refers to anything a person can name. Explaining a prediction in terms of component 3 explains nothing to anyone.",
        "Worse, variance is not usefulness. If the signal separating your two classes lives in a low-variance direction, <strong>PCA</strong> discards it first, and the accuracy drop arrives with no warning attached to it.",
      ],
      state: {
        grid: "faint",
        eigenLines: [[1, 0.74]],
        vectors: [
          { v: [2.4, 1.2], label: "class A", kind: "secondary" },
          { v: [2.0, 2.0], label: "class B", kind: "result" },
          { v: [3.2, 2.4], kind: "ghost" },
          { v: [-3.2, -2.4], kind: "ghost" },
          { v: [-1.6, -1.6], kind: "ghost" },
          { v: [-2.4, -1.2], kind: "ghost" },
        ],
      },
      note: {
        title: "Check before you commit",
        text: "Train the downstream model on the full features and on the reduced ones. If the metric holds, the reduction was free; if it drops, the variance ranking disagreed with the task.",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Centre and standardise before fitting, or the component ranking is a ranking of units. A column measured in bytes will dominate one measured in cores for no reason at all.",
        "Fit the projection on the training split alone, store it, and apply that same stored projection at serving time. Fitting PCA on the whole dataset before splitting is leakage, and it is one of the easiest kinds to commit by accident.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "tr", label: "train split", x: 0.2, y: 2.3, w: 2.6 },
          { id: "fit", label: "fit PCA", sub: "store it", x: 3.8, y: 2.3, w: 2.6 },
          { id: "ap", label: "apply", sub: "val, test, serving", x: 7.4, y: 2.3, w: 3.4 },
        ],
        edges: [
          { from: "tr", to: "fit" },
          { from: "fit", to: "ap" },
        ],
      },
    },
  ],
};
