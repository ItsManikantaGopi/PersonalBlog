import type { Lesson, Role } from "./types";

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

/**
 * The same dots, each one stating what it is.
 *
 * A graph that sets a role on the curve passes that role down to any dot that
 * has not claimed one, which is right when the dots belong to the curve and
 * wrong when they are the measurements the curve is being judged against.
 */
const dotsAs = (data: Point[], role: Role) => data.map(([x]) => ({ x, role }));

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
        "Some rules you can write down. Parse a date, hash a key, route a request: you know the rule, so the code states it.",
        "Nobody can write the rule that tells a stolen card from a legitimate one. There are hundreds of weak hints and no clean line between them.",
        "<strong>Supervised learning</strong> is what you do instead: hand over past cases with the answer already written on each, and let a procedure search for a rule that reproduces them.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "in", label: "transaction", sub: "40 columns", x: 0.2, y: 2.3, w: 2.8 },
          {
            id: "f",
            label: "f",
            sub: "rule unknown",
            x: 4.4,
            y: 2.3,
            w: 2.8,
            dashed: true,
            role: "subject",
          },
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
        "The raw material is a table. One row per past case: the columns you already have, called <strong>features</strong>, and the answer you wanted, called the <strong>label</strong>.",
        "For fraud the features are amount, merchant category, hour of day, distance from the last transaction. The label is a verdict already known. 100,000 rows, of which 1,000 are fraud.",
        "Features are nearly free; they are in your database already. Labels are the expensive part. They come from chargebacks, from human review, from waiting six months to find out what happened.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "legitimate", value: 99000, muted: true, role: "muted" },
          { label: "fraud", value: 1000, role: "subject" },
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
        "A <strong>model</strong> is not one function. It is a family of them with adjustable numbers in it, the way a straight line is a family: turn the slope knob, turn the height knob, get a different line.",
        "Choosing the family fixes which shapes are reachable at all. Turning the knobs picks one function out of that family.",
        "Both lines here are the same family, two knob settings apart. A procedure that fits lines can produce either, and nothing else.",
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
        "Fitting means choosing the knob settings. That needs two things: a score saying how badly a setting reproduces the examples, and a way to move the knobs so the score falls.",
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
        "If the answer is a number, 41 ms or 320 units or 17 days, the task is <strong>regression</strong>. If it is one of a fixed set of categories, it is <strong>classification</strong>.",
        "That choice decides the loss, the metrics and the shape of the last layer. Almost nothing else changes.",
        "Below is regression: eight payload sizes against the time the service took, and a line fitted through them.",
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
        "And the examples are a snapshot. The dashed hump is last year's traffic, the rows the model was fitted on. The solid one is what production sends now: same column, different values.",
        "Nothing in the training run detects this. The loss keeps falling on data that no longer resembles production.",
      ],
      state: {
        kind: "graph",
        f: (x) => Math.exp(-((x - 1.2) ** 2) / 1.6),
        g: (x) => Math.exp(-((x + 1.4) ** 2) / 1.6),
        domain: [-5, 5],
        yRange: [0, 1.3],
        xLabel: "feature value",
        yLabel: "share of requests",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "The algorithm is not the hard part. Getting labels is. So is keeping the features you train on identical to the features you serve, and noticing when the inputs drift.",
        "The trained model is a few megabytes at the end of a long data pipeline. Treat it as the cheap part, because it is.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "hist", label: "labelled rows", x: 0.2, y: 0.5, w: 2.8, role: "subject" },
          { id: "fit", label: "fit", sub: "hours", x: 4.2, y: 0.5, w: 2.4 },
          { id: "model", label: "model", sub: "8 MB", x: 7.8, y: 0.5, w: 2.4, role: "muted" },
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
        "Eight requests. For each one, the payload size in kilobytes and the milliseconds the service took to answer.",
        "The dots trend upward and no straight line passes through all eight. The question is not which line is right. It is which line is least wrong, and by whose definition.",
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
        "A line is two numbers: where it starts at x = 0, the <strong>intercept</strong>, and how much it climbs per unit of x, the <strong>slope</strong>. Those two describe its answer for every input it will ever see.",
        "Here is one candidate, 12 + 3.5x, drawn dashed. It is not obviously bad, and that is exactly the problem. Eyeballing cannot rank it against the thousands of lines sitting near it.",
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
        "Pick a line and every point acquires a <strong>residual</strong>: how far the measurement sits above or below it, counted straight down the page.",
        "Eight points, eight residuals, some positive and some negative. A good line keeps them small. All that is left is to say what small means.",
      ],
      state: {
        kind: "graph",
        residuals: true,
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
        "Adding the residuals as they stand is no good. A line 3 ms too high here and 3 ms too low there would total zero and look perfect.",
        "So square each one first, then add. Squaring kills the sign, and it makes large misses count for more than their share: the single residual of -3 contributes 9 of the total 28.",
        "That total is the score. The line that makes it smallest is the <strong>least squares</strong> fit.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "1 KB", value: 4 },
          { label: "2 KB", value: 4 },
          { label: "3 KB", value: 9, role: "subject" },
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
        "Minimising that total has a closed-form answer. No search and no iteration, just a ratio of two sums over the data.",
        "For this data it is <strong>10 + 4x</strong>. Squared errors total 28 across 8 points, so the root mean squared error, which is the typical miss, is 1.87 ms.",
      ],
      state: {
        kind: "graph",
        residuals: true,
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
        "The slope is the thing you actually wanted. 4 ms per kilobyte means shaving 2 KB off a payload buys 8 ms, and not a millisecond more.",
        "The intercept is fixed cost: 10 ms that no amount of payload shrinking will remove. A plan that depends on payload size is worth what the slope says it is worth, before anyone writes the code.",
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
        "Plot the residuals on their own and they should look like noise. If they curve, or fan out as x grows, a straight line was the wrong family and one RMSE number hides it.",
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
        "Five response times from one endpoint: 20, 22, 24, 26 and 28 ms. The model here is as small as a model gets: a single number, predicted for every request.",
        "Which single number wins is decided entirely by the loss.",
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
        "Squaring is not a neutral convenience. An error of 2 costs 4 and an error of 4 costs 16: being twice as wrong is four times as expensive. The solid curve is that charge; the dashed one charges in proportion instead.",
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
        "Sweep the prediction across the range and the loss traces a bowl with one bottom. For a constant model that bottom always lands on the arithmetic mean of the data.",
        "Here the mean is 24 and the loss there is 8. That is not a fact about this data. Squared error and the mean are one statement said twice.",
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
        "The mean jumps to 46.4, so the squared-error fit now predicts 46.4 ms for every request. The dashed rule shows where that lands: close to nothing that actually happened.",
        "At a prediction of 24, that one point carries 13,456 of the 13,480 total squared error: 99.8% of it. The loss is doing exactly what you asked.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "r1", value: 20 },
          { label: "r2", value: 22 },
          { label: "r3", value: 24 },
          { label: "r4", value: 26 },
          { label: "r5", value: 140, role: "subject" },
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
        "Drop the square. Average the plain gaps instead, ignoring their sign, and the penalty grows in step with the error rather than ahead of it.",
        "Minimise that over a constant and the answer is the <strong>median</strong>, the middle value, which is still 24. The outlier moved the squared-error fit by 22.4 ms and the absolute-error fit by nothing at all.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "mean, clean", value: 24, muted: true, role: "muted" },
          { label: "median, clean", value: 24, muted: true, role: "muted" },
          { label: "mean, outlier", value: 46.4, role: "subject" },
          { label: "median, outlier", value: 24, role: "compare" },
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
        "Huber loss splits the difference: the solid curve here is squared near zero and straight past a threshold you set. That threshold is where you stop believing the data.",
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
        "You optimise a loss because it is smooth: nudge a weight and it moves a little. You report a metric because somebody cares about it. They are rarely the same function.",
        "Training minimises mean squared error. The review asks about p99 latency, or revenue, or fraud that got through: counts and steps, which gradient descent cannot move on.",
        "So the solid loss settles while the dashed metric is still well above its own floor. A run that looks finished on one is not finished on the other.",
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
        "Walking down a hill in fog you cannot see the valley, but you can feel which way the ground tilts under your feet, and step that way.",
        "Gradient descent does only that. The loss is the ground, the weights say where you stand, and the slope underfoot is all it ever reads.",
        "One weight here, so the ground is a curve. A real model has millions, and nothing about the procedure changes.",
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
        "How far you move is the slope multiplied by a number you choose: the <strong>learning rate</strong>. It is your stride length, and almost everything about how a run behaves is decided by it.",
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
        "Stride too far and you cross the valley and land part way up the far side. At 0.9 every step does that, converging at exactly the rate 0.1 did while swinging from side to side the whole way.",
        "At 0.5 this particular problem is solved in one step: w lands on 0 and stays there.",
        "Above 1.0 each overshoot is larger than the last. At 1.1 the run diverges: w reaches 6.19 after 10 steps and keeps going until it overflows.",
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
        "The exact slope needs a pass over every row. With 1,000,000 rows that is one weight update per full pass.",
        "Use 256 rows at a time and the same pass yields 3,907 updates, each a rough estimate of the same direction, the way a poll of 256 people points roughly where the whole population does.",
        "Batch size is also the memory dial. What the pass has to hold grows in step with it, and an out-of-memory crash 40 minutes into a run is almost always this.",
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
        "A rough slope is not purely a compromise. The jitter lets a run step out of the shallow right-hand dip, which an exactly computed slope would settle into and never leave, and on toward the deeper one.",
        "It also means two runs with different seeds end at different weights and slightly different scores. Pin the seed when you need a number to be reproducible, and expect spread when you do not.",
      ],
      state: {
        kind: "graph",
        f: (w) => 0.25 * w ** 2 + 0.6 * Math.sin(2.2 * w),
        domain: [-4, 4],
        yRange: [-1.5, 5],
        points: [
          { x: -0.61, label: "deeper", role: "good" },
          { x: 1.8, label: "shallow", role: "bad" },
        ],
        xLabel: "weight",
        yLabel: "loss",
      },
    },
    {
      label: "Epochs and stopping",
      kind: "Step",
      body: [
        "An <strong>epoch</strong> is one pass over the training set. The dashed training loss falls on nearly every one. The solid loss on rows held back falls, flattens, then turns and climbs.",
        "It turns at epoch 12. Running to epoch 30 buys training loss you cannot spend and costs held-back loss you can measure.",
      ],
      state: {
        kind: "graph",
        f: (e) => 0.9 * Math.exp(-0.12 * e) + 0.05 + 0.0016 * (e - 4) ** 2,
        g: (e) => 0.9 * Math.exp(-0.12 * e) + 0.05,
        domain: [1, 30],
        yRange: [0, 1.2],
        points: [{ x: 12, label: "stop here", role: "good" }],
        xLabel: "epoch",
        yLabel: "loss",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Three dials matter, in this order. The learning rate decides whether the run converges at all. The batch size decides how fast a pass is and how much memory it needs. The epoch count decides how badly it overfits.",
        "Log the loss every few hundred updates and watch the first minute. The two runs here cross at about minute 4, and the climbing one will show NaN shortly after. No reason to pay for four more hours of GPU time to find that out.",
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
        "The question is yes or no: is this transaction fraud. But the useful answer is a degree of belief, the way a forecast says a 70% chance of rain. So the output has to sit between 0 and 1.",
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
        "Send the line's output through the <strong>logistic function</strong>, 1 divided by 1 plus e to the minus z. Every number on the line, however large, comes out between 0 and 1, and neither end is ever reached.",
        "At z = 0 it gives 0.5. At z = 2, 0.881. At z = 4, 0.982. The far ends flatten out: the whole distance from z = 4 to z = 8 is worth 0.018 of probability.",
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
        "Inside the squash the linear part is still a line, and what it computes is betting odds, written as a logarithm.",
        "A predicted probability of 0.881 is odds of 7.39 to 1, and the natural log of 7.39 is 2.00, exactly the z the line produced. So each unit of a feature multiplies the odds by a fixed factor. That is what a coefficient means here.",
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
        "The loss is the negative logarithm of the probability the model gave to the correct answer. Say 0.9 on a case that really was fraud and pay 0.105; say 0.5 and pay 0.693.",
        "Say 0.01 and pay 4.61. The curve has no ceiling, which is what stops a model asserting certainty it has not earned.",
        "Squared error would have charged only 0.98 for that same prediction, and its slope goes flat exactly where the model is most badly wrong.",
      ],
      state: {
        kind: "graph",
        f: (p) => -Math.log(p),
        domain: [0.01, 1],
        yRange: [0, 5],
        points: [
          { x: 0.9, label: "0.105", role: "good" },
          { x: 0.5 },
          { x: 0.1, label: "2.30", role: "bad" },
        ],
        xLabel: "probability given to the truth",
        yLabel: "loss",
      },
    },
    {
      label: "The boundary is a line",
      kind: "Limit",
      body: [
        "The model crosses 0.5 exactly where z = 0, and z is a straight line in the features. So the divide between the two answers is straight, or a flat sheet once there are more than two features.",
        "The shaded line is that divide, one class above it and the other below. Two classes arranged as one ring inside another cannot be split this way, however long the run. The fix is better features or a different family, not more epochs.",
      ],
      state: {
        span: [[1, 0.6]],
        vectors: [
          { v: [2.4, 2.8], kind: "secondary", role: "subject" },
          { v: [1.2, 3.4], kind: "secondary", role: "subject" },
          { v: [3.2, 3.2], kind: "secondary", role: "subject" },
          { v: [2.8, -0.4], kind: "ghost", role: "compare" },
          { v: [1.6, -1.2], kind: "ghost", role: "compare" },
          { v: [3.6, 0.4], kind: "ghost", role: "compare" },
        ],
        grid: "faint",
      },
    },
    {
      label: "The cutoff is a decision",
      kind: "Result",
      body: [
        "The model outputs 0.73. Turning that into an action needs a cutoff, and 0.5 has no special claim on the job. It is simply where z crosses zero.",
        "Blocking a card at 0.5 and blocking at 0.9 are the same model with different costs attached. Pick the cutoff from what a wrong block and a missed fraud each cost, not from the default.",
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
        "A student who memorises last year's exam paper scores full marks on last year's paper. The score says nothing about this year's.",
        "Eight measurements, and the same trap. Behind them is a simple relationship; on top of it is noise from everything the two columns do not capture.",
        "You never see those two separately. You see the dots, and you decide how much of their wiggle to take seriously.",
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
        "Eight points, so there is exactly one curve of degree 7 passing through all of them: eight adjustable numbers, eight constraints, one solution.",
        "Here it is. Training error is not small. It is zero, to the last decimal place, by construction. This is the memorised answer sheet.",
      ],
      state: {
        kind: "graph",
        f: interpolate,
        role: "bad",
        points: dotsAs(NOISY, "subject"),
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
        "The dashed line is what actually generated the data, 2 + 0.6x. The curve agrees with it at the eight marked places and nowhere else.",
        "At the marked point the curve says 9.06 where the truth is 6.0, and near x = 0.4 it dips to -0.94 where the truth is 2.2.",
        "Zero error on the eight questions it memorised, a miss of 3 units on one it has not seen. The curve learned the noise, and the noise does not repeat.",
      ],
      state: {
        kind: "graph",
        f: interpolate,
        g: trueLine,
        role: "bad",
        points: [...dotsAs(NOISY, "subject"), { x: 6.636, label: "9.06", role: "bad" as const }],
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
        "Fit curves of rising flexibility and measure the error twice: once on the rows used to fit, once on rows held back and never shown to the fit.",
        "The dashed training error falls the whole way, because more flexibility always fits the training rows better. The solid held-back error falls, bottoms out at degree 4, and climbs from there.",
      ],
      state: {
        kind: "graph",
        f: (d) => 0.9 / d + 0.012 * (d - 1) ** 2,
        g: (d) => 0.9 / d,
        domain: [1, 9],
        yRange: [0, 1],
        points: [{ x: 4, label: "degree 4", role: "good" }],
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
        "<strong>Overfitting</strong> is the gap between those two curves, and it widens with flexibility. At degree 9 the training error is 0.10 and the held-back error is 0.87, nearly nine times larger.",
        "One of those numbers is the model's opinion of itself. The other is an estimate of what happens in production. Only the second is evidence.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "deg 1 train", value: 0.9, muted: true, role: "muted" },
          { label: "deg 1 val", value: 0.9, role: "compare" },
          { label: "deg 4 train", value: 0.23, muted: true, role: "muted" },
          { label: "deg 4 val", value: 0.33, role: "good" },
          { label: "deg 9 train", value: 0.1, muted: true, role: "muted" },
          { label: "deg 9 val", value: 0.87, role: "bad" },
        ],
        yMax: 1.1,
        yLabel: "error",
      },
    },
    {
      label: "Capacity, not degree",
      kind: "Variation",
      body: [
        "Nothing here is about polynomials. <strong>Capacity</strong> is how many different functions a family can express, and it rises with parameter count, with tree depth, and with how long you train.",
        "A 7-billion-parameter model fine-tuned on 400 examples is the same picture. So is a decision tree grown until every leaf holds a single row, and so is a model that answers by copying its single nearest example.",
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
        "So hold data back before anything else happens, and treat any score computed on training data as a debugging aid rather than a result. A dashboard that shows training accuracy is a dashboard that will mislead somebody.",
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
        "The degree-7 curve through those eight points has coefficients running to 128.8 in size, with x rescaled to the range -1 to 1. Their squares sum to 26,075.",
        "Huge coefficients pulling against each other are how a curve manages to pass through fixed points and swing hard between them. The wildness and the coefficient sizes are the same fact seen twice.",
        "Nothing in the fit charged it for them.",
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
        "So put a price on size. Add to the loss a constant, lambda, times the sum of the squared weights, and the fit now pays for being wrong and pays for being large.",
        "That is <strong>ridge regression</strong>, also called L2 regularization. Lambda is the price, and it is the only thing you choose.",
        "The solid bowl bottoms at 2.5 with nothing charged. Add the charge and the bottom slides to 1.54.",
      ],
      state: {
        kind: "graph",
        f: (w) => 0.4 * (w - 2.5) ** 2 + 0.5,
        g: (w) => 0.4 * (w - 2.5) ** 2 + 0.5 + 0.25 * w * w,
        domain: [-1, 5],
        yRange: [0, 10],
        points: [{ x: 2.5, label: "2.5" }],
        xLabel: "weight",
        yLabel: "loss",
      },
    },
    {
      label: "The same fit, penalised",
      kind: "Result",
      body: [
        "Same eight points, same degree-7 family, lambda set to 0.1. The largest coefficient falls from 128.8 to 2.09 and the sum of squares from 26,075 to 5.78.",
        "Training error rises from exactly 0 to 1.38. In exchange the curve now stays between 2.23 and 5.92 across the range, where before it ran from -0.94 to 9.06. The price bought that.",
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
        "At lambda = 0 nothing is charged and the memorising curve comes back. At lambda = 10 the charge dominates: no coefficient exceeds 0.40 and training error climbs to 7.47.",
        "Somewhere between sits the setting that survives new data best. There is no formula for it. You fit several and compare them on data held back.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "0", value: 0 },
          { label: "0.01", value: 1.15 },
          { label: "0.1", value: 1.38, role: "subject" },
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
        "Charge the plain size of each weight instead of its square. The solid V charges the same for every step toward zero; the dashed bowl flattens near zero and stops pushing just before it arrives.",
        "So L2 leaves every weight slightly nonzero while L1 drives some to exactly zero. That makes L1 a feature selector as well as a brake.",
        "Fit 500 candidate columns with it and read off the handful that survived, which is often the more useful output.",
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
        "Stopping early is regularization: halting where the held-back loss turns limits how far the weights can travel from where they started.",
        "So is dropout, which switches off a random half of the neurons on every step. Here the lit ones survived this step and the dark ones did not. So is adding noise to inputs, and so is simply choosing a smaller model.",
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
        "Lambda is chosen on the validation set. Never on the test set, and never by watching training error, which lambda makes worse by construction every single time.",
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
        "You cannot mark your own homework. So split the labelled rows once, before anything else happens: 100,000 rows at 70 / 15 / 15 gives 70,000 to learn from, 15,000 to check yourself against, and 15,000 kept sealed.",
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
        "The <strong>training set</strong> is the worked exercises. Gradient descent reads every row of it on every pass, and that is what sets the weights.",
        "The <strong>validation set</strong> is a mock exam. You may sit it as often as you like, and that is the trouble: each re-sit teaches you a little about that paper rather than about the subject.",
        "The <strong>test set</strong> is the real exam, sat once, after every decision is frozen. That is why there are three piles and not two.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "tr", label: "train", sub: "70,000", x: 0.2, y: 0.3, w: 2.4 },
          { id: "va", label: "validation", sub: "15,000", x: 0.2, y: 2.3, w: 2.4, role: "compare" },
          { id: "te", label: "test", sub: "15,000", x: 0.2, y: 4.3, w: 2.4, role: "subject" },
          { id: "fit", label: "set weights", sub: "every epoch", x: 4.6, y: 0.3, w: 3.4 },
          {
            id: "pick",
            label: "pick settings",
            sub: "many times",
            x: 4.6,
            y: 2.3,
            w: 3.4,
            role: "compare",
          },
          { id: "rep", label: "report", sub: "once", x: 4.6, y: 4.3, w: 3.4, role: "subject" },
        ],
        edges: [
          { from: "tr", to: "fit" },
          { from: "va", to: "pick", role: "compare" },
          { from: "te", to: "rep", role: "subject" },
        ],
      },
    },
    {
      label: "Tuning on the test set",
      kind: "Limit",
      body: [
        "The common failure is sitting the real exam forty times. Try 40 configurations, report the best test score, call it the result.",
        "With 15,000 test rows at around 90% accuracy, any one measurement wobbles by about 0.24 points from which rows happened to land in the pile. The best of 40 tries sits about two wobbles above the truth, so the reported number is half a point better than the model is.",
        "Nothing in the code is wrong. The measurement has simply been spent, and there is no way to get it back short of collecting new data.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "cfg 7", value: 89.6, muted: true, role: "muted" },
          { label: "cfg 14", value: 90.1, muted: true, role: "muted" },
          { label: "cfg 22", value: 89.8, muted: true, role: "muted" },
          { label: "cfg 31", value: 90.5, role: "bad" },
          { label: "cfg 38", value: 89.9, muted: true, role: "muted" },
        ],
        yMax: 91,
        yMin: 89,
        yLabel: "test accuracy, %",
        rule: { at: 90, label: "truth" },
      },
    },
    {
      label: "Leakage before the split",
      kind: "Limit",
      body: [
        "The quieter failure is leakage. Average a column across all 100,000 rows so you can rescale by it, split afterwards, and every sealed row has already shaped the numbers the model trained against.",
        "Test accuracy comes out a point or two high, and it stays high on every rerun, because the bug is deterministic. Production does not reproduce it.",
        "The lower path is the fix. Split first, then fit every transform on the training pile alone, scaler or encoder or filler-in of missing values alike, store it, and apply the stored one to the other two.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "a1", label: "all rows", x: 0.2, y: 0.3, w: 2.2 },
          { id: "a2", label: "fit scaler", x: 3.6, y: 0.3, w: 2.4, role: "bad" },
          {
            id: "a3",
            label: "split",
            sub: "leaked",
            x: 7.2,
            y: 0.3,
            w: 2.4,
            dashed: true,
            role: "bad",
          },
          { id: "b1", label: "all rows", x: 0.2, y: 4.0, w: 2.2 },
          { id: "b2", label: "split", x: 3.6, y: 4.0, w: 2.4, role: "good" },
          {
            id: "b3",
            label: "fit scaler",
            sub: "on train only",
            x: 7.2,
            y: 4.0,
            w: 2.4,
            role: "good",
          },
        ],
        edges: [
          { from: "a1", to: "a2", role: "bad" },
          { from: "a2", to: "a3", dashed: true, role: "bad" },
          { from: "b1", to: "b2", role: "good" },
          { from: "b2", to: "b3", role: "good" },
        ],
      },
    },
    {
      label: "Time and groups",
      kind: "Variation",
      body: [
        "A random split on time-ordered data puts next Tuesday in the training pile and last Tuesday in the test pile. The model is being graded on a question whose answer it was already shown.",
        "Grouped rows have the same problem. 50 requests from one user split across train and test means the model has met that user, and in production it has not.",
        "Split along whichever boundary production actually has: by time, as here, or by user, or by tenant.",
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
        "When the dataset is small, one mock exam is itself noisy. Five-fold cross-validation rotates which fifth is held out and averages the five scores.",
        "Here the folds run 87.4 to 90.1 with a mean of 88.8. That is a spread of 2.7 points which a single split would have reported as one confident number.",
        "The estimate is steadier and it costs five training runs instead of one. The sealed pile stays sealed either way.",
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
        yMax: 91,
        yMin: 87,
        yLabel: "validation accuracy, %",
        rule: { at: 88.8, label: "mean" },
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Treat the test set as a budget with one withdrawal in it. Write down the model and the metric before you look, look once, and if the answer disappoints, go back to the mock exam rather than back to the real one.",
        "Every team that skips this ships a model whose offline number nobody can reproduce online, then spends a month hunting for the bug. There is no bug.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "f", label: "fit", sub: "train", x: 0.2, y: 2.3, w: 2.4 },
          { id: "t", label: "tune", sub: "validation", x: 4.0, y: 2.3, w: 2.8, role: "compare" },
          { id: "z", label: "freeze", x: 7.8, y: 2.3, w: 2.0 },
          {
            id: "r",
            label: "report",
            sub: "test, once",
            x: 10.0,
            y: 2.3,
            w: 2.2,
            role: "subject",
          },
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
        "A smoke alarm is wrong two ways: it shrieks at your toast, or it stays silent during a fire. The two mistakes cost very different amounts, and one score cannot cover both.",
        "A classifier is that alarm. Run it over 100,000 card transactions, 1,000 of them fraudulent, and every row lands in one of four buckets.",
        "At the default cutoff it catches 700 of the 1,000 and raises 1,400 false alarms. True positives 700, false positives 1,400, false negatives 300, true negatives 97,600. Every metric below is a ratio of those four.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "true pos", value: 700, role: "good" },
          { label: "false pos", value: 1400, role: "bad" },
          { label: "false neg", value: 300, role: "bad" },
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
        "Now take the batteries out of the alarm. A model that answers not fraud for every transaction catches nothing, raises nothing, and scores 99.0%.",
        "The two bars are a hair apart, and the taller one is the dead alarm. At 1% positives, accuracy is almost entirely a measure of how well you predict the majority class, and the majority class was never the question.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "always 'not fraud'", value: 99.0, role: "bad" },
          { label: "the real model", value: 98.3, role: "good" },
        ],
        yMax: 115,
        yLabel: "accuracy, %",
        rule: { at: 99, label: "catches nothing" },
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
        "<strong>Precision</strong> asks how often the alarm was right when it sounded: 700 divided by 700 plus 1,400, which is 33.3%.",
        "Two of every three cases in the review queue are innocent. That is the model's cost expressed in analyst hours, and it is the number the review team will quote back at you.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "true pos", value: 700, role: "good" },
          { label: "false pos", value: 1400, role: "bad" },
          { label: "false neg", value: 300, muted: true, role: "muted" },
        ],
        yMax: 1700,
        yLabel: "count",
      },
    },
    {
      label: "Recall",
      kind: "Step",
      body: [
        "<strong>Recall</strong> asks how many of the real fires the alarm caught: 700 of the 1,000 frauds, which is 70.0%.",
        "Three hundred fraudulent transactions went through untouched. That is the same model's cost expressed in chargebacks, and it is the number the finance team will quote.",
        "Same model, same four numbers as the step before. Only the bar in question has moved.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "true pos", value: 700, role: "good" },
          { label: "false pos", value: 1400, muted: true, role: "muted" },
          { label: "false neg", value: 300, role: "bad" },
        ],
        yMax: 1700,
        yLabel: "count",
      },
    },
    {
      label: "One knob moves both",
      kind: "Variation",
      body: [
        "Precision and recall are not fixed properties of a model. Both follow from the cutoff you put on its probability, which is the sensitivity dial on the alarm, and the dial is yours to set.",
        "Raise it to 0.9 and precision reaches 66.7% while recall falls to 40.0%. Drop it to 0.1 and recall reaches 90.0% while precision collapses to 9.1%.",
        "The bars are what the review team actually sees: 600 cases a day, or 9,900.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "cut 0.9", value: 600 },
          { label: "cut 0.5", value: 2100, role: "subject" },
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
        "F1 combines precision and recall into one number using the harmonic mean, which sits nearer the lower of the two: 33.3% and 70.0% give 45.2%. Useful for ranking twenty experiments against each other.",
        "It also assumes a false alarm and a missed fire cost the same amount. For fraud they plainly do not: four minutes of an analyst's time against an average chargeback.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "accuracy", value: 98.3, muted: true, role: "muted" },
          { label: "recall", value: 70.0 },
          { label: "F1", value: 45.2, role: "subject" },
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
        "Sweep the cutoff and plot the whole trade-off. ROC plots recall against the fraction of legitimate rows wrongly flagged. The area under it is the chance a random fraud outscores a random legitimate transaction, where 0.5 is a coin and the dashed diagonal. This curve has area 0.83.",
        "At 1% positives ROC flatters a model, because that fraction divides by 99,000 legitimate rows. Those 1,400 false alarms are 1.4% of them, which looks excellent next to a precision of 33.3%.",
        "Plot precision against recall instead. It divides by the alerts somebody actually has to work through.",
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
        "Attach a number to each kind of mistake and the cutoff stops being an argument. Say a missed fraud costs 180 and a review costs 3.",
        "Cut 0.9: 600 reviews and 600 misses, 109,800. Cut 0.5: 2,100 reviews and 300 misses, 60,300. Cut 0.1: 9,900 reviews and 100 misses, 47,700. The loosest cutoff wins, and no amount of staring at F1 would have said so.",
        "The metric is where the business logic lives. Choose it before training, and recompute the cutoff whenever either cost moves.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "cut 0.9", value: 109800, role: "bad" },
          { label: "cut 0.5", value: 60300 },
          { label: "cut 0.1", value: 47700, role: "good" },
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
        "A triage chart on a wall asks one question, sends you down one of two arrows, asks another, and ends in a box that says what to do. A <strong>decision tree</strong> is that chart, with the questions worked out from data.",
        "Each question compares one feature against one threshold. Nothing is combined and nothing is weighted, so a path from top to final box is five readable conditions. That is why trees survive where a decision has to be defended.",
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
        "A good question is one that leaves each of its two piles less mixed than the pile it came from. <strong>Gini impurity</strong> measures mixedness: 1 minus the sum of the squared class fractions.",
        "Start with 100 rows, 50 fraud and 50 not. Gini is 1 - 0.25 - 0.25 = 0.500, as mixed as two classes can be.",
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
        "One question sends 60 rows left with 45 fraud among them, and 40 right with 5. Gini 0.375 and 0.219; weighted by size that is 0.313, so the mixedness dropped by 0.188.",
        "Another sends 50 each way, mixed 30/20 and 20/30. Both sides score 0.480, so the weighted total is 0.480 and the drop is 0.020.",
        "The tree takes the first. It tries every feature at every threshold and keeps the best, which is why training a tree is dominated by sorting columns.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "root", value: 0.5, role: "compare" },
          { label: "split A", value: 0.313, role: "good" },
          { label: "split B", value: 0.48, muted: true, role: "muted" },
        ],
        yMax: 0.6,
        yLabel: "weighted Gini",
        rule: { at: 0.5, label: "root" },
      },
    },
    {
      label: "Greedy, never revisited",
      kind: "Limit",
      body: [
        "Driving without a map, you take the road at each junction that points most directly at your destination. The one that looked second best may have been the motorway slip road.",
        "A split is chosen once and never reconsidered, so the second-best question that would have unlocked a far better pair beneath it is never found.",
        "A rule of thumb, not an optimum. Finding the smallest tree that classifies a set correctly is NP-hard, and no library attempts it.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "r", label: "root", x: 0.3, y: 2.3, w: 2.2 },
          { id: "a", label: "gain 0.188", sub: "taken", x: 3.7, y: 0.4, w: 2.8, role: "subject" },
          {
            id: "b",
            label: "gain 0.020",
            sub: "discarded",
            x: 3.7,
            y: 4.2,
            w: 2.8,
            dashed: true,
            role: "muted",
          },
          { id: "c", label: "best reachable", x: 7.7, y: 0.4, w: 3.2, role: "subject" },
          {
            id: "d",
            label: "would have been better",
            x: 7.7,
            y: 4.2,
            w: 3.8,
            dashed: true,
            role: "good",
          },
        ],
        edges: [
          { from: "r", to: "a", role: "subject" },
          { from: "r", to: "b", dashed: true, role: "muted" },
          { from: "a", to: "c", role: "subject" },
          { from: "b", to: "d", dashed: true, role: "good" },
        ],
      },
    },
    {
      label: "Axis-aligned boxes",
      kind: "Limit",
      body: [
        "Every question cuts straight across one feature, so every region a tree carves out is a rectangle. The dashed diagonal boundary comes out as the solid staircase beside it.",
        "Add depth and the steps get finer. The tree never learns the diagonal. It learns a closer approximation to it, spending questions that one straight line would not have needed.",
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
        "Grown without a limit, a tree splits until every final box holds one row. Training error is zero and the model is a lookup table of the training set: the memorised answer sheet again, in a different shape.",
        "The brakes are a maximum depth, a minimum number of rows per box, and pruning after the fact. Depth 6 allows at most 64 boxes, which across 70,000 training rows is about 1,100 rows each.",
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
        "A single tree is unstable. Change 2% of the rows and the top question can flip, and the entire structure beneath it changes with it.",
        "A random forest fits hundreds of trees to resampled data and averages them, which cancels that instability. Gradient boosting fits each new tree to what the trees so far got wrong, which attacks a different weakness.",
        "Boosted trees remain the thing to beat on tabular data. Not neural networks, and it is not close.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "one tree", value: 0.812, muted: true, role: "muted" },
          { label: "forest, 300", value: 0.871 },
          { label: "boosted, 300", value: 0.889, role: "good" },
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
        "Tip a jar of mixed screws onto a bench and you sort them into piles by eye. Nobody hands you the right answer, and nobody said how many piles there should be.",
        "That is <strong>clustering</strong>. Fifteen hosts on two metrics, no column saying which group any belongs to, and the eye seeing three clumps at once.",
        "The job is making a procedure see the same thing, then deciding whether the clumps mean anything.",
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
        "k-means needs the number of piles, k, up front. Put k markers down at random and call them centres.",
        "Assign every row to its nearest centre. Move each centre to the middle of the rows that chose it. Repeat until nothing moves.",
        "Two steps, each one cheap, and the total distance to centres falls on every round. The three labelled points are where the centres settled.",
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
        "The loop always stops, usually inside 20 rounds. It stops at an arrangement that cannot be improved by one more round, and which one that is depends entirely on where the markers happened to land at the start.",
        "Two runs with different seeds give different piles from identical data. Standard practice is 10 restarts, keeping whichever run ended with the lowest total distance.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "seed 1", value: 180, role: "good" },
          { label: "seed 2", value: 214, muted: true, role: "muted" },
          { label: "seed 3", value: 180, role: "good" },
          { label: "seed 4", value: 243, muted: true, role: "muted" },
          { label: "seed 5", value: 180, role: "good" },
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
        "k is an input, not an output. The total distance to centres falls every time you add a pile, and reaches zero when every row has a pile of its own, so you cannot minimise it to find k.",
        "Plot it and look for the bend. Here it drops 1,000 to 420 to 180, then only to 150 and 132. The third pile buys 240; the fourth buys 30.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "k=1", value: 1000 },
          { label: "k=2", value: 420 },
          { label: "k=3", value: 180, role: "subject" },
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
        "Nearest-centre assignment puts its boundary halfway between two centres and square to the line joining them, as the shaded divide here is. Every pile that comes out is therefore convex: roughly round, with no dents in it.",
        "Two interleaved crescents come out wrong. So does one dense pile beside a sparse one ten times its width. The algorithm holds an opinion about shape, and it is not negotiable.",
      ],
      state: {
        span: [[1, -0.5]],
        vectors: [
          { v: [-2.6, 1.4], kind: "secondary", role: "subject" },
          { v: [-1.4, 2.4], kind: "secondary", role: "subject" },
          { v: [0.2, 2.8], kind: "secondary", role: "subject" },
          { v: [1.8, 2.2], kind: "secondary", role: "subject" },
          { v: [-1.8, -0.4], kind: "ghost", role: "compare" },
          { v: [-0.4, 0.4], kind: "ghost", role: "compare" },
          { v: [1.4, 0.2], kind: "ghost", role: "compare" },
          { v: [2.8, -0.8], kind: "ghost", role: "compare" },
        ],
        grid: "faint",
      },
    },
    {
      label: "Scale decides the answer",
      kind: "Limit",
      body: [
        "Distance adds every column together, so the column with the largest numbers decides the result on its own. The CPU bar is there; it is 2 against 8,589,934,592.",
        "Rescale every column to zero mean and a spread of one before the first round, so a step of CPU counts for as much as a step of memory. This is the single most common reason a clustering result looks arbitrary.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "memory, bytes", value: 8589934592, role: "subject" },
          { label: "cpu, cores", value: 2, role: "compare" },
        ],
        yLabel: "raw column range",
      },
    },
    {
      label: "Other shapes, other methods",
      kind: "Variation",
      body: [
        "DBSCAN grows piles outward from crowded regions, so it finds shapes like the two interleaved bands here and labels anything sparse as noise. It needs a radius instead of a k, which is not obviously an easier thing to choose.",
        "Hierarchical clustering returns the whole nesting and lets you cut it at any level afterwards. Gaussian mixtures give each row a probability of belonging rather than a hard assignment.",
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
        "A cluster is a guess, not a finding. The algorithm will return k groups from pure noise and report them with exactly the confidence it reports real structure, because it has no way to tell the difference.",
        "So the work happens after the run: look at what landed in each group, name it, as these three have been named, and check the name still holds on next month's data. If you cannot name a cluster, you have not found anything.",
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
        "Requests per second and CPU seconds, measured on the same hosts and shifted so each averages zero. Their correlation is 0.97: when one is high the other is high, almost without exception.",
        "The arrows all lie along one direction. Two columns of storage and two columns of arithmetic, for one direction of actual variation, and the second column is very nearly computable from the first.",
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
        "Covariance is one number saying how much two columns move together. Collect them into a table: for these eight rows it is 4.80 and 2.69 down the diagonal, 3.48 off it.",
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
        "Keeping d components means recording only how far along each of the first d directions a row sits, and dropping the rest. It is a shadow: real, useful, and missing a dimension.",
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
        "Centre each column at zero and rescale them to a common spread before fitting, or the component ranking is a ranking of units. A column measured in bytes will dominate one measured in cores for no reason at all.",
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
