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

/** Six hosts on whole-number coordinates, for the k-means-by-hand problem. */
const KMEANS: Point[] = [
  [1, 2],
  [2, 4],
  [3, 3],
  [7, 8],
  [8, 6],
  [9, 7],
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
  practice: [
    {
      concept: "Features, labels and what they cost",
      worked: {
        ask: "A table of past card transactions has one row per transaction and these columns: <strong>amount</strong>, <strong>merchant category</strong>, <strong>hour of day</strong>, <strong>distance from the last transaction</strong>, <strong>charged back</strong>. Which column is the label, which are the features, and which of the two kinds is free?",
        solution: [
          "The label is the answer already written on each past case. Here that is <em>charged back</em>: it is the verdict, and it is the thing you will be asked to produce for a transaction that has no verdict yet.",
          "The other four are features. Each describes the transaction at the moment it happens, before anybody knows how it ended.",
          "The features are free. They are in the database already, written by the payment path itself.",
          "The label is not. It arrived weeks later from a dispute, a human review, or simply from waiting. That one column is where the year goes.",
        ],
        answer: "Label: charged back. Features: the other four. Features are free, labels are not.",
      },
      practice: [
        {
          ask: "You have 90,000 unlabelled rows and a reviewer who takes <strong>20 seconds</strong> a row. How many hours of review is that, and how many 8-hour days?",
          hint: "Get everything into seconds first, then divide once.",
          solution: [
            "90000 x 20 = 1800000 seconds of review.",
            "An hour is 3600 seconds, so 1800000 / 3600 = 500 hours.",
            "At eight hours a day that is 500 / 8 = 62.5 days of one person doing nothing else.",
          ],
          answer: "500 hours, about 62.5 working days",
        },
        {
          ask: "Someone adds a column <strong>chargeback_amount</strong>, filled in only once a dispute has been settled. Should it be a feature?",
          hint: "Ask what that column contains at the moment the model is asked for an answer.",
          solution: [
            "At prediction time the transaction has just happened and no dispute exists, so the column is empty.",
            "In the training table it is filled in, and it is filled in only for rows that turned out to be fraud.",
            "So it does not describe the transaction. It restates the label under another name, and a model fitted on it scores beautifully and predicts nothing.",
            "The test is always the same: would this value exist, with this meaning, at the instant the model has to answer?",
          ],
          answer: "No: it leaks the label and is not available at prediction time",
        },
        {
          ask: "Of 100,000 rows, <strong>1,000</strong> are fraud. What fraction is that, and if you label a random 2,000 rows by hand, how many frauds should you expect to find?",
          hint: "A random sample carries the same proportion as the pile it was drawn from.",
          solution: [
            "The fraud share is 1000 / 100000 = 0.01, which is 1%.",
            "A random 2,000 rows carries that same 1%: 2000 x 0.01 = 20 frauds.",
            "Twenty positive examples is almost nothing to fit on. That is why rare-event projects spend the labelling budget on candidate positives rather than on random rows.",
          ],
          answer: "1%, and about 20 frauds in 2,000 rows",
        },
      ],
    },
    {
      concept: "Regression or classification",
      worked: {
        ask: "The service has to predict <strong>how many milliseconds</strong> a request will take. Which kind of task is that, and what does the choice decide?",
        solution: [
          "The answer is a number on a continuous scale, not one of a fixed set of names.",
          "So it is regression.",
          "That fixes three things: the loss (squared or absolute error rather than cross-entropy), the metrics reported (RMSE rather than precision and recall), and the shape of the last layer (one plain number rather than a probability).",
          "Almost nothing else about the procedure changes, which is why the distinction is worth making once and then forgetting.",
        ],
        answer: "Regression",
      },
      practice: [
        {
          ask: "Say which of these is regression and which is classification: (a) will this card be charged back, (b) how many units will ship next month, (c) which of seven warehouses should fulfil this order.",
          hint: "Ask whether the answer is a number you could sensibly average, or a name you could not.",
          solution: [
            "(a) The answer is one of two names, charged back or not. Classification.",
            "(b) The answer is a count on a scale, and 320 units sits between 319 and 321. Regression.",
            "(c) The answer is one of seven names, and the average of warehouse 2 and warehouse 6 is not warehouse 4. Classification, with seven classes instead of two.",
          ],
          answer: "(a) classification, (b) regression, (c) classification",
        },
        {
          ask: "A review carries a star rating from 1 to 5. Make the case for treating it as regression, then the case for classification.",
          hint: "The ratings are ordered, which names are not. But are the gaps between them equal?",
          solution: [
            "For regression: the answers are ordered, and predicting 4 when the truth is 5 really is a smaller mistake than predicting 1. A classifier throws that ordering away and charges the same for both.",
            "For classification: the gaps are not equal. The step from 4 stars to 5 is not the same kind of thing as the step from 1 to 2, and a regression that answers 3.7 has to be rounded by a rule you invented.",
            "Both are used in practice. The choice follows whichever metric you will be judged on, which is one more reason to fix that metric before training rather than after.",
          ],
          answer: "Either is defensible, and the reported metric decides",
        },
      ],
    },
    {
      concept: "A family with knobs",
      worked: {
        ask: "Two candidate lines from the same family: <strong>10 + 4x</strong> and <strong>18 + 2x</strong>. At what payload do they agree, and what do they both predict there?",
        solution: [
          "They agree where the two expressions take the same value, so set them equal and solve for x.",
          "Take 2x from both sides and the right-hand side loses its x: 10 + 2x on the left, 18 on the right.",
          "Take 10 from both sides: 2x = 8, so x = 4.",
          "Put x = 4 back into either one to get the shared value: 10 + 4 x 4 = 26.",
          "Two knob settings, two different functions, crossing at exactly one payload. Everywhere else they disagree, and that is what fitting has to choose between.",
        ],
        answer: "At 4 KB, where both predict 26 ms",
      },
      practice: [
        {
          ask: "Which of those two lines predicts more at <strong>8 KB</strong>, and by how much?",
          hint: "Put 8 into each one. No algebra is needed here.",
          solution: [
            "First line: 10 + 4 x 8 = 42.",
            "Second line: 18 + 2 x 8 = 34.",
            "The first predicts more, by 42 - 34 = 8 ms.",
          ],
          answer: "10 + 4x, by 8 ms",
        },
        {
          ask: "Find the two knob settings of the straight line that passes exactly through <strong>(2, 16)</strong> and <strong>(6, 32)</strong>.",
          hint: "The slope is rise over run between the two points. The intercept is then whatever makes one of them land.",
          solution: [
            "Rise: 32 - 16 = 16. Run: 6 - 2 = 4.",
            "Slope = 16 / 4 = 4 ms per KB.",
            "Now make it pass through (2, 16). From x = 0 to x = 2 the line climbs 4 x 2 = 8, so the intercept is 16 - 8 = 8.",
            "Check against the other point: 8 + 4 x 6 = 32. It lands.",
          ],
          answer: "8 + 4x",
        },
        {
          ask: "A straight line has two knobs. A parabola <strong>a + bx + cx&sup2;</strong> has three. What does the extra knob buy, and what does it cost?",
          hint: "Think about which shapes each family can reach, and whether one family contains the other.",
          solution: [
            "It buys reachable shapes. No setting of the two line knobs can bend; every setting of the three parabola knobs can.",
            "Setting c = 0 recovers every line exactly, so the larger family contains the smaller one. It can therefore never fit the training points worse.",
            "The cost is that it also reaches shapes the data does not justify, and the fitting procedure cannot tell those apart from the ones it does. That is the whole of the overfitting lesson, already visible at three knobs.",
          ],
          answer: "More reachable shapes, and more ways to fit noise",
        },
      ],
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
  practice: [
    {
      concept: "Residuals",
      worked: {
        ask: "The fitted line is <strong>10 + 4x</strong>. At a payload of 3 KB the service actually took <strong>19 ms</strong>. What is the residual there?",
        solution: [
          "A residual is measured straight down the page: what happened, minus what the line said would happen.",
          "What the line said: 10 + 4 x 3 = 22 ms.",
          "What happened: 19 ms.",
          "Residual = 19 - 22 = -3. The minus sign means the measurement sits below the line, so the line was 3 ms too pessimistic here.",
        ],
        answer: "-3 ms",
      },
      practice: [
        {
          ask: "Same line, <strong>10 + 4x</strong>. Find the residual at 5 KB, where the service took 32 ms, and at 8 KB, where it took 41 ms.",
          hint: "Predict first, then subtract the prediction from the measurement, keeping the sign.",
          solution: [
            "At 5 KB the line says 10 + 4 x 5 = 30, so the residual is 32 - 30 = 2.",
            "At 8 KB the line says 10 + 4 x 8 = 42, so the residual is 41 - 42 = -1.",
            "One above, one below. A good line collects both kinds.",
          ],
          answer: "+2 ms at 5 KB, -1 ms at 8 KB",
        },
        {
          ask: "The rival candidate is <strong>12 + 3.5x</strong>. Find its residuals at 1 KB (measured 16 ms) and at 8 KB (measured 41 ms).",
          hint: "Same two moves. The only thing that has changed is which two numbers describe the line.",
          solution: [
            "At 1 KB: 12 + 3.5 x 1 = 15.5, so the residual is 16 - 15.5 = 0.5.",
            "At 8 KB: 12 + 3.5 x 8 = 40, so the residual is 41 - 40 = 1.",
            "Both small, both positive. Eyeballing two points cannot rank this line against 10 + 4x, which is why a score over all eight is needed.",
          ],
          answer: "+0.5 ms at 1 KB, +1 ms at 8 KB",
        },
        {
          ask: "Using <strong>10 + 4x</strong>: what would the service have had to take at 6 KB for the residual there to be exactly zero?",
          hint: "A residual of zero means the measurement landed on the line. So you are being asked for the prediction.",
          solution: [
            "Residual zero means measurement minus prediction is 0, so the measurement equals the prediction.",
            "The prediction at 6 KB is 10 + 4 x 6 = 34.",
            "It actually took 33 ms, giving a residual of 33 - 34 = -1.",
          ],
          answer: "34 ms",
        },
      ],
    },
    {
      concept: "Square them and add",
      worked: {
        ask: "The eight residuals of <strong>10 + 4x</strong>, in payload order, are <strong>+2, -2, -3, +2, +2, -1, +1, -1</strong>. Find the sum of squared errors and the mean squared error.",
        solution: [
          "Adding the residuals as they stand is no use: 2 - 2 - 3 + 2 + 2 - 1 + 1 - 1 = 0, and a line that is 3 too high here and 3 too low there would look perfect.",
          "So square each one first. Squaring kills the sign and charges large misses more than their share.",
          "The squares are 4, 4, 9, 4, 4, 1, 1, 1.",
          "Add them: 4 + 4 + 9 + 4 + 4 + 1 + 1 + 1 = 28. That is the sum of squared errors.",
          "Divide by the eight points for the mean: 28 / 8 = 3.5. Note that the single residual of -3 contributes 9 of the 28 on its own.",
        ],
        answer: "Sum of squares 28, mean squared error 3.5",
      },
      practice: [
        {
          ask: "Four measurements: <strong>(1, 5), (2, 9), (3, 11), (4, 15)</strong>. Which fits better by least squares, <strong>2 + 3x</strong> or <strong>1 + 3x</strong>?",
          hint: "Same slope, different intercept. Build both residual lists before squaring anything.",
          solution: [
            "For 2 + 3x the predictions are 5, 8, 11 and 14, so the residuals are 0, 1, 0 and 1.",
            "Squares 0, 1, 0, 1, and 0 + 1 + 0 + 1 = 2.",
            "For 1 + 3x the predictions are 4, 7, 10 and 13, so the residuals are 1, 2, 1 and 2.",
            "Squares 1, 4, 1, 4, and 1 + 4 + 1 + 4 = 10.",
            "2 is smaller than 10, so the first line wins. Raising the intercept by 1 moved every residual the same way, which is exactly the knob the data was asking for.",
          ],
          answer: "2 + 3x, with 2 against 10",
        },
        {
          ask: "Two residuals are <strong>+3</strong> and <strong>-3</strong>. What do they add to, and what do their squares add to? What does the difference buy you?",
          hint: "Do both sums. The second is the reason least squares is not least residuals.",
          solution: [
            "Plain sum: 3 - 3 = 0. A line six milliseconds wrong in total scores the same as a line that is perfect.",
            "Squared: 3 x 3 = 9 and (-3) x (-3) = 9, so 9 + 9 = 18.",
            "The square refuses to let errors cancel. Nothing else in least squares depends on choosing the square in particular, but that one property is not optional.",
          ],
          answer: "0 and 18",
        },
        {
          ask: "A ninth request is measured: 5 KB, <strong>43 ms</strong>. By how much does the sum of squared errors rise, and what share of the new total does this one point carry?",
          hint: "Find the residual first. The square of a large residual is a very different size from the square of a small one.",
          solution: [
            "The line says 10 + 4 x 5 = 30, so the residual is 43 - 30 = 13.",
            "Its square is 13 x 13 = 169.",
            "The total rises from 28 to 28 + 169 = 197.",
            "So one point out of nine carries 169 of the 197. Squared error has handed the entire fit to the worst measurement, which is the subject of the next lesson.",
          ],
          answer: "Up by 169, to 197, with one point carrying 169 of it",
        },
      ],
    },
    {
      concept: "Reading the coefficients",
      worked: {
        ask: "The fit is <strong>10 + 4x</strong>: a slope of 4 ms per KB and an intercept of 10 ms. A team proposes shaving <strong>2 KB</strong> off every payload. What does the fit say they will save, and what does an 8 KB request become?",
        solution: [
          "The slope is what the plan is worth: each kilobyte removed buys back 4 ms.",
          "Two kilobytes buys 2 x 4 = 8 ms, and not a millisecond more.",
          "An 8 KB request currently predicts 10 + 4 x 8 = 42 ms.",
          "At 6 KB it predicts 10 + 4 x 6 = 34 ms.",
          "Check: 42 - 34 = 8, which is the saving the slope promised. The plan is worth 8 ms, and that is known before anyone writes the code.",
        ],
        answer: "8 ms saved; the 8 KB request falls from 42 ms to 34 ms",
      },
      practice: [
        {
          ask: "Latency has to stay under <strong>30 ms</strong>. According to this fit, what is the largest payload allowed?",
          hint: "Write what the line predicts, set it against 30, and solve for the payload.",
          solution: [
            "The prediction is 10 + 4x, and that has to be at most 30.",
            "Subtract the fixed 10: 4x is at most 20.",
            "Divide by the slope: 20 / 4 = 5, so x is at most 5 KB.",
            "Check: 10 + 4 x 5 = 30, exactly on the limit.",
          ],
          answer: "5 KB",
        },
        {
          ask: "A plan compresses payloads from 8 KB down to 1 KB and promises the endpoint will then answer in <strong>10 ms</strong>. What is wrong with that promise?",
          hint: "Work out what the fit actually predicts at 1 KB, and ask where the remaining time went.",
          solution: [
            "At 1 KB the fit predicts 10 + 4 x 1 = 14 ms, not 10.",
            "The intercept is fixed cost: 10 ms that is there whatever the payload, from connection setup, dispatch and everything else the measurement included.",
            "Compressing to nothing at all would still leave the intercept, so 10 ms is the floor this fit describes and not a target it can reach.",
            "The saving really available is 42 - 14 = 28 ms, which is worth having, and is not what was promised.",
          ],
          answer:
            "The fit predicts 14 ms; the 10 ms intercept is fixed cost and does not compress away",
        },
        {
          ask: "What does the fit predict for a <strong>20 KB</strong> payload, and how much should you believe it?",
          hint: "The arithmetic is one line. The second half of the question is about where the eight measurements were taken.",
          solution: [
            "The arithmetic: 10 + 4 x 20 = 90 ms.",
            "The eight measurements run from 1 KB to 8 KB. Nothing was ever measured at 20.",
            "Over that range the residuals looked like noise, so a straight line is an adequate description there. Outside it, the line is an assumption, not a result: buffers spill, a different code path takes over, and the real curve may bend hard.",
            "Quote the number with the range attached, or do not quote it.",
          ],
          answer: "90 ms, and only as an extrapolation well outside the measured 1 to 8 KB",
        },
      ],
    },
    {
      concept: "Look at the residuals",
      worked: {
        ask: "The eight residuals in payload order are <strong>+2, -2, -3, +2, +2, -1, +1, -1</strong>. Is a straight line an adequate description of this data?",
        solution: [
          "Residuals are checked for two things: a trend, and a fan.",
          "A trend means they drift one way as x grows, which says the true shape bends and the line is cutting across a curve. These do not drift: the signs run + - - + + - + -, with no run of one kind.",
          "A fan means they grow as x grows, which says the spread is not constant and one RMSE number describes neither end. These stay between -3 and +2 the whole way.",
          "So over 1 to 8 KB the line is adequate, and the single number 3.5 is a fair summary of how wrong it is.",
        ],
        answer: "Yes: no trend and no fan over the measured range",
      },
      practice: [
        {
          ask: "A different fit leaves residuals <strong>-3, -1, +1, +2, +2, +1, -1, -3</strong> in x order. What has gone wrong?",
          hint: "Say the signs out loud in order. Do they look like noise, or like something with a shape?",
          solution: [
            "The signs run - - + + + + - -: negative at both ends and positive in the middle.",
            "That is not noise. It is the signature of a curve: the data bends up in the middle and the straight line cuts across it, falling short at both ends.",
            "The family is wrong, not the fitting. Adding a squared term, or splitting the range, will help. Collecting more points will not.",
          ],
          answer: "The true shape is curved; a straight line is the wrong family",
        },
        {
          ask: "Another fit leaves residuals <strong>+1, -1, +2, -2, +4, -4, +8, -8</strong> in x order. The signs alternate neatly and the mean is zero. Is this fit fine?",
          hint: "The signs are not the only thing to look at. Compare the first two residuals with the last two.",
          solution: [
            "The mean really is zero: 1 - 1 + 2 - 2 + 4 - 4 + 8 - 8 = 0.",
            "But the size grows steadily with x. At the left end the line is wrong by about 1; at the right end by about 8.",
            "That is a fan, and it means one RMSE flatters the right end and slanders the left. A prediction interval built from a single spread will be wrong at both ends.",
            "The usual fixes are modelling the log of the response, or weighting the points, rather than another pass of the same fit.",
          ],
          answer: "No: the spread grows with x, so one error number describes neither end",
        },
        {
          ask: "Two fits of the same data. Fit A has RMSE 1.9 and patternless residuals. Fit B has RMSE 1.7 and residuals that curve. Which do you ship?",
          hint: "One number is better on one of them. Ask what the other thing you can see is worth.",
          solution: [
            "B wins on the single summary number: 1.7 is less than 1.9.",
            "But B's residuals carry a shape, which means its errors are predictable, which means it is systematically wrong in known places. Its 1.7 is an average over a region where it is too low and a region where it is too high.",
            "A's errors are not predictable from x, so its 1.9 means roughly the same thing everywhere, including at inputs you have not measured.",
            "Ship A, or better, go and fix B's family so you get the smaller number without the shape.",
          ],
          answer: "A: a patternless 1.9 is worth more than a curved 1.7",
        },
      ],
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
  practice: [
    {
      concept: "Mean squared error of one constant",
      worked: {
        ask: "Five response times from the endpoint: <strong>20, 22, 24, 26, 28 ms</strong>. The model predicts the single number <strong>24</strong> for every request. What is the mean squared error?",
        solution: [
          "Take the gap between prediction and truth for each of the five, keeping the sign for now.",
          "24 - 20 = 4, 24 - 22 = 2, 24 - 24 = 0, 24 - 26 = -2, 24 - 28 = -4.",
          "Square each one, which removes the sign: 16, 4, 0, 4, 16.",
          "Add them: 16 + 4 + 0 + 4 + 16 = 40.",
          "Average over the five measurements: 40 / 5 = 8.",
        ],
        answer: "8",
      },
      practice: [
        {
          ask: "Same five times, <strong>20, 22, 24, 26, 28</strong>, but the model now predicts <strong>22</strong>. What is the mean squared error, and did it get better or worse?",
          hint: "Nothing about the method changes. Only the number you subtract from.",
          solution: [
            "Gaps: 22 - 20 = 2, 22 - 22 = 0, 22 - 24 = -2, 22 - 26 = -4, 22 - 28 = -6.",
            "Squares: 4, 0, 4, 16, 36.",
            "Sum: 4 + 0 + 4 + 16 + 36 = 60.",
            "Mean: 60 / 5 = 12, which is worse than the 8 the prediction of 24 scored.",
          ],
          answer: "12, worse than 8",
        },
        {
          ask: "Without sweeping every candidate, name the prediction that makes this loss smallest for those five times, and show that it is the one you think it is.",
          hint: "Squared error and one particular summary of a list are the same statement said twice.",
          solution: [
            "For a constant model the squared-error minimiser is always the arithmetic mean.",
            "Add the five: 20 + 22 + 24 + 26 + 28 = 120.",
            "Divide by five: 120 / 5 = 24.",
            "So 24 is the bottom of the bowl, and the loss there is the 8 computed in the worked example. Nothing nearby beats it: 22 scored 12, and 26 scores 12 by the same symmetry.",
          ],
          answer: "24, the mean",
        },
        {
          ask: "A different endpoint gives <strong>10, 14, 18, 22, 26 ms</strong>. Find the best constant prediction and the mean squared error there.",
          hint: "Two steps, in this order: find the minimiser, then evaluate the loss at it.",
          solution: [
            "Sum: 10 + 14 + 18 + 22 + 26 = 90.",
            "Mean: 90 / 5 = 18, so 18 is the prediction.",
            "Gaps from 18: 8, 4, 0, -4, -8. Squares: 64, 16, 0, 16, 64.",
            "Sum: 64 + 16 + 0 + 16 + 64 = 160, and 160 / 5 = 32.",
            "Four times the loss of the first endpoint, from data with twice the spread. Squaring is why doubling the spread quadruples the number.",
          ],
          answer: "Predict 18, mean squared error 32",
        },
      ],
    },
    {
      concept: "Squared against absolute, with an outlier",
      worked: {
        ask: "The model predicted <strong>20, 22, 24, 26, 28 ms</strong> for five requests. They actually took <strong>22, 20, 27, 23, 48 ms</strong>. Compute the mean squared error and the mean absolute error, and say which one the last request moved more.",
        figure: {
          kind: "bars",
          bars: [
            { label: "r1", value: 22 },
            { label: "r2", value: 20 },
            { label: "r3", value: 27 },
            { label: "r4", value: 23 },
            { label: "r5", value: 48, role: "subject" },
          ],
          yMax: 55,
          yLabel: "actual ms",
        },
        solution: [
          "Errors, as prediction minus truth: 20 - 22 = -2, 22 - 20 = 2, 24 - 27 = -3, 26 - 23 = 3, 28 - 48 = -20.",
          "For the absolute error, drop the signs: 2, 2, 3, 3, 20.",
          "Sum: 2 + 2 + 3 + 3 + 20 = 30, so the mean absolute error is 30 / 5 = 6.",
          "For the squared error, square each: 4, 4, 9, 9, 400.",
          "Sum: 4 + 4 + 9 + 9 + 400 = 426, so the mean squared error is 426 / 5 = 85.2.",
          "Now look at where each total came from. The last request carries 20 of the 30 in the absolute total, and 400 of the 426 in the squared one.",
          "That is the whole difference between the two losses in one line: absolute error gives that request two thirds of the vote, squared error gives it almost all of it.",
        ],
        answer:
          "Mean squared error 85.2, mean absolute error 6; the outlier dominates the squared one",
      },
      practice: [
        {
          ask: "The model predicted <strong>50 ms</strong> for five requests. They took <strong>48, 54, 47, 51, 10 ms</strong>. Find both the mean squared error and the mean absolute error.",
          hint: "Build one list of errors, then take it down two different roads: signs dropped, and signs squared away.",
          solution: [
            "Errors, prediction minus truth: 50 - 48 = 2, 50 - 54 = -4, 50 - 47 = 3, 50 - 51 = -1, 50 - 10 = 40.",
            "Absolute: 2, 4, 3, 1, 40. Sum 2 + 4 + 3 + 1 + 40 = 50, so the mean absolute error is 50 / 5 = 10.",
            "Squared: 4, 16, 9, 1, 1600. Sum 4 + 16 + 9 + 1 + 1600 = 1630, so the mean squared error is 1630 / 5 = 326.",
            "The fast request carries 1600 of the 1630. A timer that reads low is as disruptive to squared error as one that reads high.",
          ],
          answer: "Mean squared error 326, mean absolute error 10",
        },
        {
          ask: "Go back to the worked example and throw the 48 ms request away. Recompute both losses on the remaining four, then say which loss the outlier moved more.",
          hint: "The four errors are already written down. You only have to divide by four instead of five.",
          solution: [
            "The remaining four errors are -2, 2, -3 and 3.",
            "Absolute: 2 + 2 + 3 + 3 = 10, and 10 / 4 = 2.5.",
            "Squared: 4 + 4 + 9 + 9 = 26, and 26 / 4 = 6.5.",
            "With the outlier the two were 6 and 85.2. So absolute error went 2.5 to 6, a rise of 6 - 2.5 = 3.5.",
            "Squared error went 6.5 to 85.2, a rise of 85.2 - 6.5 = 78.7.",
            "One request out of five moved the squared loss more than twenty times as far as it moved the absolute one. That is not a flaw in squared error; it is what squaring was asked to do.",
          ],
          answer:
            "Without it: 6.5 and 2.5. The outlier moved squared error by 78.7 against 3.5 for absolute",
        },
        {
          ask: "That 48 ms request. Which loss do you want if it was a real garbage-collection pause that a real customer waited through, and which if the timer was broken?",
          hint: "Ask what each loss would then be ignoring, and whether you are willing to ignore it.",
          solution: [
            "If the pause was real, somebody waited 48 ms and will wait again. Squared error is telling the truth: that request is where nearly all your cost is, and a fit that ignores it is optimising for a customer experience that does not exist.",
            "If the timer was broken, the 48 is not a measurement at all. Absolute error barely notices it and the fit stays where the four honest readings are, while squared error hands the model to a bug.",
            "There is no way to decide this from inside the data. The choice of loss is a statement about which story you believe, and it should be written down next to the model.",
            "Huber loss is the hedge: squared near zero and straight beyond a threshold you set, so the threshold becomes the place where you stop believing a reading.",
          ],
          answer:
            "Real pause: squared error. Broken timer: absolute error. The loss encodes the belief",
        },
      ],
    },
    {
      concept: "The mean and the median pull differently",
      worked: {
        ask: "The five times are now <strong>20, 22, 24, 26, 140</strong>. Find the constant that squared error picks and the constant that absolute error picks.",
        solution: [
          "Squared error picks the arithmetic mean. Add them: 20 + 22 + 24 + 26 + 140 = 232.",
          "Divide by five: 232 / 5 = 46.4.",
          "Absolute error picks the median, the middle value once they are in order. The order is already 20, 22, 24, 26, 140, and the third of five is 24.",
          "So the same data gives 46.4 or 24 depending only on which loss was written down.",
          "46.4 ms is close to nothing that actually happened: four of the five requests were faster than 26.",
        ],
        answer: "Squared error picks 46.4; absolute error picks 24",
      },
      practice: [
        {
          ask: "Find the mean and the median of <strong>3, 5, 9, 11, 12</strong>.",
          hint: "One of the two needs addition. The other needs only an ordering, which you already have.",
          solution: [
            "Sum: 3 + 5 + 9 + 11 + 12 = 40.",
            "Mean: 40 / 5 = 8.",
            "In order they are 3, 5, 9, 11, 12, and the middle of five is the third: 9.",
            "Here the two sit close together, which is what you expect when no value is far from the rest.",
          ],
          answer: "Mean 8, median 9",
        },
        {
          ask: "Replace the 12 with <strong>112</strong>, so the list is 3, 5, 9, 11, 112. What happens to each of the two?",
          hint: "Recompute the mean from scratch. For the median, ask whether the ordering changed.",
          solution: [
            "Sum: 3 + 5 + 9 + 11 + 112 = 140.",
            "Mean: 140 / 5 = 28, up from 8.",
            "The order is still 3, 5, 9, 11, 112, so the middle one is still 9. The median has not moved at all.",
            "One value changed and the squared-error answer moved 28 - 8 = 20 while the absolute-error answer moved 0. The median does not care how far away the outlier is, only which side of the middle it sits.",
          ],
          answer: "Mean goes from 8 to 28; median stays at 9",
        },
        {
          ask: "You have <strong>20, 22, 24, 26</strong> and may add one more measurement. Find the value that drags the mean to exactly <strong>30</strong>, and check what it does to the median.",
          hint: "Write what the mean of five values has to equal, and solve for the one you are choosing.",
          solution: [
            "Call the new value v. Five values averaging 30 must add up to 5 x 30 = 150, so that is the total you are aiming at.",
            "The four you have add to 20 + 22 + 24 + 26 = 92.",
            "So v has to make up the difference: 150 - 92 = 58.",
            "In order the five are 20, 22, 24, 26, 58, so the median is the third: 24, exactly where it was with the original four. One measurement bought six milliseconds of mean and nothing of median.",
          ],
          answer: "58, and the median stays at 24",
        },
      ],
    },
    {
      concept: "The loss is not the metric",
      worked: {
        ask: "Training minimises mean squared error and the review asks about <strong>p99 latency</strong>. Why can gradient descent not simply be pointed at p99 instead?",
        solution: [
          "Gradient descent needs a loss that moves a little when a weight moves a little. That is the only property it reads.",
          "p99 latency is the 99th slowest request out of a batch. Nudge a weight and that number usually does not move at all, because the same request is still the 99th slowest.",
          "Then at some point it jumps, because a different request became the 99th. Flat, flat, flat, step: there is no slope to follow anywhere.",
          "So you optimise something smooth and report something stepped, and you watch both, because a run that improves one can damage the other.",
        ],
        answer: "p99 is flat then steps, so it has no usable slope",
      },
      practice: [
        {
          ask: "Which of these can gradient descent be pointed at directly: (a) mean squared error, (b) the count of frauds that got through, (c) mean absolute error, (d) revenue in rupees?",
          hint: "Ask of each one: if I move a weight by a hair, does this number move by a hair?",
          solution: [
            "(a) Yes. Nudge a weight and every squared term moves a little.",
            "(b) No. It is a count, so it is a whole number: it sits still, then jumps by 1.",
            "(c) Yes, mostly. It moves smoothly everywhere except exactly at zero error, where it has a corner, and that single point is handled.",
            "(d) No, for the same reason as (b): revenue moves when a decision flips, and decisions are steps.",
            "So (b) and (d) are metrics to report, and (a) or (c) is what you actually train against.",
          ],
          answer: "(a) and (c) yes; (b) and (d) are reportable metrics only",
        },
        {
          ask: "A run's training loss falls from 1.40 to 0.30 over ten epochs while the reported metric falls only from 1.10 to 0.72. Has the run finished?",
          hint: "Compute how far each one actually travelled before deciding.",
          solution: [
            "The loss fell by 1.40 - 0.30 = 1.10.",
            "The metric fell by 1.10 - 0.72 = 0.38, about a third as far.",
            "A loss that has flattened near its floor looks finished. The metric is nowhere near its own floor, and the metric is the thing somebody asked for.",
            "So no: the run has finished improving the number you chose and not the number you will be judged on. That gap is itself worth plotting from the first run.",
          ],
          answer: "No: the loss has settled, the metric has not",
        },
      ],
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
  practice: [
    {
      concept: "One step downhill",
      worked: {
        ask: "The loss is <strong>w&sup2;</strong>, so the slope underfoot at any w is <strong>2w</strong>. You stand at <strong>w = 1</strong> with a learning rate of <strong>0.1</strong>. Where is the next step?",
        solution: [
          "Read the slope where you are standing: 2 x 1 = 2. It is positive, so the ground climbs to the right.",
          "Downhill is the other way, so the step is minus the learning rate times the slope.",
          "Step size: 0.1 x 2 = 0.2.",
          "New position: 1 - 0.2 = 0.8.",
          "Notice what happened to the number, not just its value: the weight was multiplied by 0.8. On this loss every step at this rate does exactly that, which is why the run shrinks smoothly and never quite arrives.",
        ],
        answer: "w = 0.8",
      },
      practice: [
        {
          ask: "Continue the walk. From <strong>w = 0.8</strong> at rate 0.1, take two more steps.",
          hint: "The slope has to be read again at each new position. It is not the same number as last time.",
          solution: [
            "At w = 0.8 the slope is 2 x 0.8 = 1.6, so the step is 0.1 x 1.6 = 0.16, and the new w is 0.8 - 0.16 = 0.64.",
            "At w = 0.64 the slope is 2 x 0.64 = 1.28, so the step is 0.1 x 1.28 = 0.128, and the new w is 0.64 - 0.128 = 0.512.",
            "The steps are shrinking because the slope shrinks as the ground flattens. Nothing in the procedure chose to slow down.",
          ],
          answer: "0.64, then 0.512",
        },
        {
          ask: "Same loss, same start at <strong>w = 1</strong>, but the learning rate is <strong>0.5</strong>. Take one step, then say what the second step does.",
          hint: "Work out the first step, then read the slope at wherever you landed.",
          solution: [
            "Slope at w = 1 is 2 x 1 = 2, so the step is 0.5 x 2 = 1.",
            "New position: 1 - 1 = 0.",
            "At w = 0 the slope is 2 x 0 = 0, so the second step is 0.5 x 0 = 0 and nothing moves.",
            "One step solved it exactly. That is a property of this particular loss at this particular rate, not a prize anyone can expect twice.",
          ],
          answer: "w = 0 after one step, and it stays there",
        },
        {
          ask: "Now a rate of <strong>0.9</strong> from <strong>w = 1</strong>. Take two steps and describe the path.",
          hint: "The first step is larger than the distance to the bottom. Keep the sign carefully on the second slope.",
          solution: [
            "Slope at w = 1 is 2, so the step is 0.9 x 2 = 1.8, and the new w is 1 - 1.8 = -0.8.",
            "The bottom was only 1 away, so the walk crossed the valley and landed part way up the far side.",
            "At w = -0.8 the slope is 2 x (-0.8) = -1.6, now pointing the other way, so the move is -0.9 x (-1.6) = 1.44 and the new w is -0.8 + 1.44 = 0.64.",
            "After two steps the size is 0.64, exactly where the rate of 0.1 was after two steps. The same progress, made by swinging from side to side rather than by walking straight down.",
          ],
          answer: "-0.8, then 0.64: same shrinking, opposite side each time",
        },
      ],
    },
    {
      concept: "A stride too long",
      worked: {
        ask: "Loss <strong>w&sup2;</strong> again, start at <strong>w = 1</strong>, but the learning rate is <strong>1.1</strong>. Take three steps and say what is happening.",
        figure: {
          kind: "graph",
          f: (w) => w * w,
          domain: [-2, 2],
          yRange: [0, 3.2],
          points: [
            { x: 1, label: "start" },
            { x: -1.2, role: "bad" },
            { x: 1.44, role: "bad" },
          ],
          xLabel: "weight",
          yLabel: "loss",
        },
        solution: [
          "Step 1. Slope at w = 1 is 2, so the move is 1.1 x 2 = 2.2 and the new w is 1 - 2.2 = -1.2.",
          "Step 2. Slope at -1.2 is 2 x (-1.2) = -2.4, so the move is -1.1 x (-2.4) = 2.64 and the new w is -1.2 + 2.64 = 1.44.",
          "Step 3. Slope at 1.44 is 2 x 1.44 = 2.88, so the move is 1.1 x 2.88 = 3.168 and the new w is 1.44 - 3.168 = -1.728.",
          "Read the sizes in order: 1, 1.2, 1.44, 1.728. Each is the one before multiplied by 1.2.",
          "So this is not oscillation that eventually settles. Every overshoot is larger than the last, the loss climbs, and the run ends in an overflow rather than an answer.",
        ],
        answer: "-1.2, 1.44, -1.728: the size grows by a factor of 1.2 every step",
      },
      practice: [
        {
          ask: "Loss <strong>w&sup2;</strong>, start at <strong>w = 1</strong>, learning rate exactly <strong>1.0</strong>. Take two steps. What does this run do forever?",
          hint: "Work both steps out before deciding. The second one is the interesting half.",
          solution: [
            "Slope at 1 is 2, so the move is 1.0 x 2 = 2 and the new w is 1 - 2 = -1.",
            "Slope at -1 is -2, so the move is -1.0 x (-2) = 2 and the new w is -1 + 2 = 1.",
            "It is back exactly where it started, so it will do this forever: 1, -1, 1, -1.",
            "The loss never rises and never falls. This is the exact boundary between the rates that converge and the rates that blow up, and a run sitting on it looks healthy in the logs while learning nothing.",
          ],
          answer: "It cycles between 1 and -1 forever",
        },
        {
          ask: "For the loss <strong>w&sup2;</strong>, find every learning rate that converges. Do it by writing what one step does to w in general.",
          hint: "Write the new w in terms of the old w and the rate, then look at what multiplies w.",
          solution: [
            "A step takes w to w minus the rate times the slope, and the slope is 2w.",
            "So the new w is w - r x 2w, which factors to w x (1 - 2r).",
            "Every step multiplies w by the same fixed number, 1 - 2r. The run shrinks exactly when that number has size below 1.",
            "At r = 0.1 the factor is 1 - 0.2 = 0.8, shrinking. At r = 0.5 it is 1 - 1 = 0, done in one step. At r = 0.9 it is 1 - 1.8 = -0.8, shrinking but alternating in sign. At r = 1.1 it is 1 - 2.2 = -1.2, growing.",
            "So the rates that work run from 0 up to 1, and nothing above 1 ever converges on this loss.",
          ],
          answer: "Any rate between 0 and 1; the step multiplies w by 1 - 2r",
        },
        {
          ask: "Now the loss is <strong>5w&sup2;</strong>, whose slope is <strong>10w</strong>. Start at w = 1. What does a rate of <strong>0.1</strong> do, and what does <strong>0.3</strong> do?",
          hint: "The rate that was safe on the last loss is not automatically safe on this one. Find the multiplier again.",
          solution: [
            "At rate 0.1: the slope at w = 1 is 10 x 1 = 10, so the move is 0.1 x 10 = 1 and the new w is 1 - 1 = 0. Solved in one step.",
            "At rate 0.3: the move is 0.3 x 10 = 3 and the new w is 1 - 3 = -2.",
            "Next step: the slope at -2 is 10 x (-2) = -20, so the move is -0.3 x (-20) = 6 and the new w is -2 + 6 = 4. Sizes 1, 2, 4: doubling.",
            "In general a step multiplies w by 1 - 10r here, so the safe range runs from 0 up to 0.2. The same 0.3 that would have converged happily on w&sup2; diverges on a loss five times as steep.",
            "This is why there is no universally good learning rate. It is a statement about the curvature of your particular loss.",
          ],
          answer: "0.1 lands on zero in one step; 0.3 diverges, doubling each step",
        },
      ],
    },
    {
      concept: "Batches, epochs and when to stop",
      worked: {
        ask: "You have <strong>1,000,000 rows</strong> and a batch size of <strong>256</strong>. How many weight updates does one epoch give, and how many would the exact slope have given?",
        solution: [
          "An epoch is one pass over the training set, cut into batches.",
          "1000000 / 256 = 3906.25, so the pass gives 3,906 full batches and one short one: 3,907 updates.",
          "The exact slope needs every row before it can move anything, so the same pass would have given exactly 1 update.",
          "3,907 rough estimates of the direction against 1 exact one, for the same reading of the data. The rough ones win by a wide margin, the same way a poll of 256 people is enough to point where a population does.",
        ],
        answer: "3,907 updates, against 1 for the full-dataset slope",
      },
      practice: [
        {
          ask: "60,000 training rows, batch size <strong>250</strong>. How many updates in one epoch, and how many over 20 epochs?",
          hint: "The first number divides exactly, so there is no short last batch to worry about.",
          solution: [
            "60000 / 250 = 240 batches, so 240 updates in one epoch.",
            "Over twenty epochs: 240 x 20 = 4800 updates.",
            "Each one is a nudge computed from 250 rows, and the model never once sees the whole dataset at the same moment.",
          ],
          answer: "240 per epoch, 4,800 in total",
        },
        {
          ask: "Same 60,000 rows at batch size <strong>1000</strong> instead. How many updates per epoch, and what has it cost you?",
          hint: "Compute the new count and compare it with the old one before talking about memory.",
          solution: [
            "60000 / 1000 = 60 updates per epoch.",
            "Against 240 before, that is 240 / 60 = 4 times fewer chances to move the weights in the same pass over the data.",
            "What the pass has to hold in memory grows in step with the batch, so this is roughly four times the memory per step.",
            "Larger batches give smoother estimates of the slope and fewer steps with them. An out-of-memory crash forty minutes into a run is almost always this dial set too high.",
          ],
          answer: "60 per epoch: a quarter as many updates and about four times the memory",
        },
        {
          ask: "A run logs these losses. Training: <strong>0.80, 0.61, 0.50, 0.43, 0.38, 0.34</strong>. Held back: <strong>0.82, 0.66, 0.57, 0.54, 0.58, 0.63</strong>. Where should the run have stopped, and what did the last two epochs buy?",
          hint: "Only one of the two lists is evidence about new data. Find where it turns.",
          solution: [
            "Training loss falls on every epoch: 0.80, 0.61, 0.50, 0.43, 0.38, 0.34. It will keep falling, and it says nothing about new data.",
            "The held-back loss falls to epoch 4 and then turns: 0.54, then 0.58, then 0.63.",
            "So the run should have stopped at epoch 4, where the held-back loss was 0.54.",
            "Epochs 5 and 6 bought 0.43 - 0.34 = 0.09 of training loss nobody can spend, and cost 0.63 - 0.54 = 0.09 of held-back loss that is measurable in production.",
          ],
          answer: "Epoch 4; the last two epochs cost 0.09 of held-back loss",
        },
      ],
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
  practice: [
    {
      concept: "Probability, odds and what a coefficient means",
      worked: {
        ask: "The model says a transaction is fraud with probability <strong>0.8</strong>. What odds is that, and what does the linear part inside the squash actually compute?",
        solution: [
          "Odds are the chance it happens against the chance it does not.",
          "It does not happen with probability 1 - 0.8 = 0.2.",
          "So the odds are 0.8 / 0.2 = 4, read aloud as four to one on.",
          "The linear part inside the logistic function computes the logarithm of exactly this number. That is why the coefficients are read as odds: one more unit of a feature adds a fixed amount to the log, which is a fixed multiplier on the odds themselves.",
        ],
        answer: "Odds of 4 to 1",
      },
      practice: [
        {
          ask: "The model says <strong>0.25</strong>. What are the odds?",
          hint: "Get the chance it does not happen first, then put one over the other.",
          solution: [
            "It does not happen with probability 1 - 0.25 = 0.75.",
            "Odds: 0.25 / 0.75 = 1/3.",
            "That is one to three against, which is the same statement as 0.25 and reads better when you are talking about a bet.",
          ],
          answer: "1 to 3, or odds of 1/3",
        },
        {
          ask: "A colleague quotes odds of <strong>9 to 1</strong>. What probability is that?",
          hint: "Odds of 9 to 1 means nine of something against one of something. How many altogether?",
          solution: [
            "Nine cases where it happens for every one where it does not, so ten cases altogether.",
            "The share that happens is 9 / 10 = 0.9.",
            "Check by going back: 0.9 / 0.1 = 9, which is the odds quoted.",
          ],
          answer: "0.9",
        },
        {
          ask: "A feature's coefficient multiplies the odds by <strong>3</strong> for each unit. A transaction currently has probability <strong>2/3</strong>. What happens to the probability when that feature goes up by one unit?",
          hint: "Go out to odds, do the multiplying there, then come back. The multiplier does not apply to the probability itself.",
          solution: [
            "Current odds: the chance it does not happen is 1 - 2/3 = 1/3, so the odds are (2/3) / (1/3) = 2.",
            "One more unit multiplies the odds: 2 x 3 = 6.",
            "Back to a probability: six against one is seven altogether, so 6 / 7 is the new probability, a bit over 0.857.",
            "The probability moved from about 0.667 to about 0.857, a rise of roughly 0.19. Apply the same unit again and the odds become 18 and the probability about 0.947, a rise of only 0.09.",
            "A fixed step in a feature is a fixed factor on the odds and never a fixed change in probability. That flattening at the ends is the shape of the squash.",
          ],
          answer: "Odds go from 2 to 6, so the probability goes from 2/3 to 6/7",
        },
      ],
    },
    {
      concept: "Why a straight line will not do",
      worked: {
        ask: "Someone fits the straight line <strong>0.5 + 0.22x</strong> to labels that are 0 and 1, and calls the output a probability. What does it say at <strong>x = 4</strong>?",
        solution: [
          "Put 4 in: 0.5 + 0.22 x 4 = 1.38.",
          "A probability cannot exceed 1, so 1.38 is not an answer to the question that was asked.",
          "It is not a rounding problem either. The line keeps climbing, so a strong enough score gives 2, or 20.",
          "The shape is wrong, which is what the squash fixes: the logistic function takes every number on the line, however large, and returns something strictly between 0 and 1.",
        ],
        answer: "1.38, which is not a probability",
      },
      practice: [
        {
          ask: "Same line, <strong>0.5 + 0.22x</strong>, at <strong>x = -4</strong>. What does it say, and what is wrong with it this time?",
          hint: "One substitution. Then ask which end of the range you have fallen off.",
          solution: [
            "0.5 + 0.22 x (-4) = -0.38.",
            "A negative probability is no better than one above 1. There is no event with a minus thirty-eight percent chance of happening.",
            "A straight line leaves the usable range at both ends, and every real dataset has scores at both ends.",
          ],
          answer: "-0.38, which is also not a probability",
        },
        {
          ask: "Take the rounder line <strong>0.5 + 0.25x</strong>. Over what range of x does it at least return numbers between 0 and 1?",
          hint: "Find the two x values where it lands exactly on 1 and exactly on 0.",
          solution: [
            "It reaches 1 when 0.25x = 0.5, so x = 2. Check: 0.5 + 0.25 x 2 = 1.",
            "It reaches 0 when 0.25x = -0.5, so x = -2. Check: 0.5 + 0.25 x (-2) = 0.",
            "So it behaves between x = -2 and x = 2 and misbehaves everywhere else.",
            "A logistic curve has no such boundary. It returns a usable probability at every score, and the far ends simply flatten.",
          ],
          answer: "Only between x = -2 and x = 2",
        },
        {
          ask: "Could you just clip anything above 1 down to 1 and anything below 0 up to 0, and keep the line?",
          hint: "Ask what happens to two different transactions that both got clipped, and what gradient descent sees in that region.",
          solution: [
            "Clipping does make the output sit in range, so it answers the complaint as stated.",
            "But two transactions scoring 1.38 and 20 both come out at exactly 1, so the model can no longer rank them, and ranking is most of what a fraud score is for.",
            "Worse, in the clipped region the output stops responding to the weights at all, so the slope is zero and gradient descent has nothing to follow. Exactly where the model is most confidently wrong, it stops learning.",
            "The squash fixes both at once: it never reaches either end, it keeps ranking at every score, and its slope is never exactly zero.",
          ],
          answer: "No: clipping destroys the ranking and flattens the slope to zero",
        },
      ],
    },
    {
      concept: "The cutoff is a decision",
      worked: {
        ask: "Ten transactions, with the model's probability and whether each really was fraud: <strong>0.97 (fraud), 0.91 (fraud), 0.84, 0.62 (fraud), 0.55, 0.43, 0.28 (fraud), 0.12, 0.06, 0.02</strong>. At a cutoff of <strong>0.5</strong>, what are the four counts, and the precision and recall?",
        solution: [
          "A cutoff of 0.5 blocks everything at or above 0.5: that is 0.97, 0.91, 0.84, 0.62 and 0.55, so five alerts.",
          "Of those five, the frauds are 0.97, 0.91 and 0.62: three true positives.",
          "The other two alerts, 0.84 and 0.55, were not fraud: two false positives.",
          "There were four frauds in all, and 0.28 slipped under the cutoff: one false negative.",
          "That leaves 0.43, 0.12, 0.06 and 0.02 correctly let through: four true negatives. Check: 3 + 2 + 1 + 4 = 10.",
          "Precision is the share of alerts that were right: 3 / 5 = 0.6.",
          "Recall is the share of frauds that were caught: 3 / 4 = 0.75.",
        ],
        answer:
          "3 true positives, 2 false positives, 1 false negative, 4 true negatives; precision 0.6, recall 0.75",
      },
      practice: [
        {
          ask: "Same ten transactions, cutoff raised to <strong>0.9</strong>. Find the counts, the precision and the recall.",
          hint: "Nothing about the model changed. Redraw the line and recount which side everything falls on.",
          solution: [
            "At or above 0.9: 0.97 and 0.91, so two alerts, and both really were fraud.",
            "So 2 true positives and 0 false positives.",
            "The frauds at 0.62 and 0.28 are now below the line: 2 false negatives. The remaining six are true negatives.",
            "Precision: 2 / 2 = 1, every alert correct.",
            "Recall: 2 / 4 = 0.5, half the frauds missed.",
          ],
          answer: "Precision 1.0, recall 0.5",
        },
        {
          ask: "Same ten, cutoff dropped to <strong>0.25</strong>. Find the counts, the precision and the recall.",
          hint: "Count the alerts first, then ask how many frauds are left below the line.",
          solution: [
            "At or above 0.25: 0.97, 0.91, 0.84, 0.62, 0.55, 0.43 and 0.28, so seven alerts.",
            "All four frauds are in there, so 4 true positives and 0 false negatives.",
            "The other three alerts were not fraud: 3 false positives, leaving 3 true negatives.",
            "Precision: 4 / 7, a little under 0.57.",
            "Recall: 4 / 4 = 1, nothing missed.",
            "One model, three cutoffs, and recall has run from 0.5 to 1 while precision ran from 1 down to 0.57. None of that is a property of the model.",
          ],
          answer: "Precision 4/7, recall 1.0",
        },
        {
          ask: "A wrong block costs <strong>2</strong> and a missed fraud costs <strong>10</strong>. Which of the three cutoffs is cheapest? Then swap the costs over, so a block costs 10 and a miss costs 2, and answer again.",
          hint: "You already have the false positive and false negative counts for all three cutoffs. This is four multiplications per cutoff and nothing else.",
          solution: [
            "Cut 0.9 has 0 false positives and 2 false negatives: 0 x 2 + 2 x 10 = 20.",
            "Cut 0.5 has 2 and 1: 2 x 2 + 1 x 10 = 14.",
            "Cut 0.25 has 3 and 0: 3 x 2 + 0 x 10 = 6. The loosest cutoff is cheapest.",
            "Now swap. Cut 0.9: 0 x 10 + 2 x 2 = 4.",
            "Cut 0.5: 2 x 10 + 1 x 2 = 22. Cut 0.25: 3 x 10 + 0 x 2 = 30.",
            "The tightest cutoff is now cheapest, and the ranking has reversed completely without a single weight changing. The cutoff belongs to the business, not to the fit, and 0.5 has no claim on the job beyond being where the line crosses zero.",
          ],
          answer: "First costs: 0.25 wins at 6. Swapped: 0.9 wins at 4",
        },
      ],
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
  practice: [
    {
      concept: "Has it overfit?",
      worked: {
        ask: "A degree-9 fit scores <strong>0.10</strong> on the rows it was fitted to and <strong>0.87</strong> on rows held back. Has it overfit, and which of the two numbers is evidence?",
        solution: [
          "Overfitting is the gap between the two, so compute it: 0.87 - 0.10 = 0.77.",
          "Compare the sizes as well as the difference: 0.87 is nearly nine times 0.10.",
          "Yes, badly. The fit has memorised last year's paper. It reproduces those particular rows and falls apart on anything else.",
          "Only the held-back 0.87 is evidence. The 0.10 is the model's opinion of itself, measured on the questions it was given the answers to.",
        ],
        answer: "Yes: a gap of 0.77, and only the 0.87 means anything",
      },
      practice: [
        {
          ask: "Three fits of the same data. Degree 1: train <strong>0.90</strong>, held back <strong>0.90</strong>. Degree 4: train <strong>0.23</strong>, held back <strong>0.33</strong>. Degree 9: train <strong>0.10</strong>, held back <strong>0.87</strong>. Which would you ship?",
          hint: "Work out all three gaps, then ignore the gaps and look at one column only.",
          solution: [
            "Gaps: 0.90 - 0.90 = 0, then 0.33 - 0.23 = 0.10, then 0.87 - 0.10 = 0.77.",
            "The gap widens with flexibility, exactly as the two curves say it does.",
            "But the gap is a diagnosis, not the decision. The decision is made on the held-back column alone: 0.90, 0.33, 0.87.",
            "Degree 4 wins at 0.33. Degree 1 has no gap at all and is still the second worst, because it is too stiff to describe the data: a small gap is not the goal.",
          ],
          answer: "Degree 4, on its held-back 0.33",
        },
        {
          ask: "A model scores train error <strong>0.45</strong> and held-back error <strong>0.44</strong>. What is the diagnosis, and is less capacity the fix?",
          hint: "Compute the gap first, and then ask whether the level of the two numbers is acceptable.",
          solution: [
            "Gap: 0.45 - 0.44 = 0.01, which is nothing. So it has not overfit.",
            "But both numbers are high. The model is not even reproducing the rows it was fitted to, which means it cannot express the shape in the data at all.",
            "That is underfitting, and the fix is the opposite one: more capacity, more features, or a family that can bend.",
            "Held back slightly below train is ordinary noise at this gap size and not worth a second look.",
          ],
          answer: "Underfitting. More capacity, not less",
        },
        {
          ask: "A model scores <strong>99.8%</strong> accuracy on training rows and <strong>99.5%</strong> on held-back rows. Has it overfit, and is it a good model?",
          hint: "The two questions are separate, and the second one cannot be answered from these two numbers alone.",
          solution: [
            "Gap: 99.8 - 99.5 = 0.3 points. That is small, so no, it has not overfit in any way these numbers reveal.",
            "Whether it is good is a different question, and the answer is: you cannot tell.",
            "If one row in two hundred is positive, a model that always answers negative scores 99.5% as well, having caught nothing.",
            "So ask for the base rate and the recall before congratulating anyone. A tiny train-to-held-back gap rules out one failure and says nothing about the other.",
          ],
          answer: "No overfitting; good is unanswerable without the base rate",
        },
        {
          ask: "Someone reports <strong>0.99</strong> accuracy and, when asked, says it was computed on all the rows, with nothing held back. What have you learned about the model?",
          hint: "Ask which rows the fitting procedure was allowed to look at while it was choosing the weights.",
          solution: [
            "The fitting procedure chose the weights by looking at those exact rows and minimising its error on them.",
            "So the number is the thing that was optimised, reported back as though it were a measurement.",
            "A memorising model reaches 1.00 on that number by construction, and a useless one can reach 0.99 if the data is lopsided. The number cannot distinguish them.",
            "You have learned nothing about the model, and one thing about the process: hold data back before anything else happens, and treat a training score as a debugging aid.",
          ],
          answer: "Nothing at all",
        },
      ],
    },
    {
      concept: "Counting capacity",
      worked: {
        ask: "Eight measurements, and someone fits a polynomial of degree <strong>7</strong>. Why is the training error exactly zero before anyone runs anything?",
        solution: [
          "A polynomial of degree 7 is a + bx + cx&sup2; and so on up to the x to the seventh term: count the terms and there are 8 adjustable numbers.",
          "Passing through a given point is one equation the numbers have to satisfy, and there are eight points.",
          "Eight unknowns, eight equations, and exactly one solution. The curve through all eight exists and is unique.",
          "So zero training error is not an achievement of the fitting procedure. It was arithmetic, settled before the data was even looked at.",
        ],
        answer: "8 coefficients against 8 constraints: exactly one curve, through every point",
      },
      practice: [
        {
          ask: "How many points can a degree-<strong>3</strong> polynomial be made to pass through exactly, and how many measurements would you want before fitting one?",
          hint: "Count the adjustable numbers in a + bx + cx&sup2; + dx&sup3;.",
          solution: [
            "The terms are a, bx, cx&sup2; and dx&sup3;: 3 + 1 = 4 adjustable numbers.",
            "So it can be forced through any 4 points exactly.",
            "Which means that on 4 measurements, a degree-3 fit is memorisation wearing a different hat, and its training error of zero tells you nothing.",
            "You want comfortably more points than coefficients, so that the fit has to compromise and the compromise is where the signal shows up.",
          ],
          answer: "4 points, so you want many more than 4 measurements",
        },
        {
          ask: "You have <strong>12</strong> measurements. What degree gives zero training error by construction, and what does a degree-2 fit on the same 12 points tell you that the degree-11 one cannot?",
          hint: "Coefficients equals points is the condition. Then ask what a fit that cannot hit every point has to do instead.",
          solution: [
            "A polynomial of degree d has one more coefficient than its degree, so you want the degree that gives twelve coefficients: degree 11.",
            "The degree-11 fit passes through all twelve and reports zero. It has described the noise exactly as faithfully as the signal, and cannot tell you which was which.",
            "The degree-2 fit has 3 coefficients for 12 points, so it cannot hit them and must compromise. Whatever it keeps is what twelve measurements agreed on, which is the part likely to repeat.",
            "Its training error is nonzero, and that nonzero number is worth more than the zero.",
          ],
          answer: "Degree 11; the stiffer fit reports what the points agreed on",
        },
        {
          ask: "A decision tree is grown with no depth limit until every final box holds exactly one of the 70,000 training rows. What is its training error, and what is the model actually doing?",
          hint: "Ask what the tree answers when it is handed a row it was trained on.",
          solution: [
            "Handed a training row, the tree walks down to the box built around that one row and returns that row's label. It is right every time.",
            "So the training error is 0, and it is zero by construction again, just as it was for the degree-7 curve.",
            "The model is a lookup table of the training set. Nothing about polynomials was ever the point: capacity is how many different functions a family can express, and this family can express one function per possible labelling.",
            "The same picture covers a model that answers by copying its single nearest example, and a seven-billion-parameter model fine-tuned on four hundred examples.",
          ],
          answer: "Zero, and it is a lookup table of the training rows",
        },
      ],
    },
    {
      concept: "Reading the two curves",
      worked: {
        ask: "Errors at rising flexibility. Train: <strong>0.90, 0.23, 0.10</strong> at degrees 1, 4 and 9. Held back: <strong>0.90, 0.33, 0.87</strong>. Which curve must fall the whole way, and where is the bottom of the other one?",
        solution: [
          "The training curve must fall, and it is not luck. A degree-9 family contains every degree-4 curve as a special case, so it can always match the simpler fit and usually beat it.",
          "Read it: 0.90, 0.23, 0.10. It falls, as it had to.",
          "The held-back curve has no such obligation: 0.90, 0.33, 0.87. It falls, bottoms out, and climbs.",
          "The bottom is at degree 4, and that is the model to keep. Everything to the right of it is flexibility spent describing noise that will not repeat.",
        ],
        answer: "Training must fall; held-back bottoms out at degree 4",
      },
      practice: [
        {
          ask: "Five capacities. Train: <strong>0.80, 0.50, 0.30, 0.18, 0.09</strong>. Held back: <strong>0.82, 0.55, 0.40, 0.46, 0.70</strong>. Pick the model, and state the gap at the largest capacity.",
          hint: "Scan the held-back row for its smallest entry. The gap is a separate subtraction.",
          solution: [
            "Held back reads 0.82, 0.55, 0.40, 0.46, 0.70. The smallest is 0.40, at capacity 3.",
            "So capacity 3 is the model, even though capacities 4 and 5 look better on the training row.",
            "Gap at capacity 5: 0.70 - 0.09 = 0.61.",
            "Gap at capacity 3: 0.40 - 0.30 = 0.10. The gap widened six-fold for the privilege of a worse model.",
          ],
          answer: "Capacity 3; the gap at capacity 5 is 0.61",
        },
        {
          ask: "You double the training set and refit at every capacity. Which way does the gap move, and why is that a stronger fix than any penalty on the weights?",
          hint: "Ask what happens to the noise as you add rows, and what happens to the underlying relationship.",
          solution: [
            "The gap narrows.",
            "The noise in the extra rows points in no particular direction, so across twice as many rows it averages out further toward nothing. The underlying relationship points the same way in every row, so it does not average away.",
            "A flexible family therefore finds less spurious wiggle to lock on to, without being told to be less flexible.",
            "Every other brake buys stability by making the training fit worse on purpose. More data is the one fix that does not, which is why it is the strongest and also the most expensive.",
          ],
          answer: "It narrows, and unlike a penalty it costs no training accuracy",
        },
      ],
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
  practice: [
    {
      concept: "Where the penalised bowl bottoms out",
      worked: {
        ask: "A one-weight model has loss <strong>(w - 6)&sup2;</strong>, so without a penalty it settles at w = 6. Add a charge of <strong>&lambda;w&sup2;</strong> with &lambda; = 1. Where does the total bottom out now?",
        solution: [
          "Write the total: (w - 6)&sup2; + w&sup2;.",
          "Expand the first part: w&sup2; - 12w + 36. Adding the second gives 2w&sup2; - 12w + 36.",
          "Complete the square. Take the 2 outside the w terms: 2(w&sup2; - 6w) + 36.",
          "Inside, w&sup2; - 6w is (w - 3)&sup2; - 9, so the whole thing is 2(w - 3)&sup2; - 18 + 36, which is 2(w - 3)&sup2; + 18.",
          "A squared term is never negative, so the smallest value comes when it is zero, at w = 3, and the loss there is 18.",
          "The fit has been pulled from 6 to 3: halfway to zero, because the charge is pulling one way and the data the other. The data did not change at all.",
        ],
        answer: "w = 3",
      },
      practice: [
        {
          ask: "Same loss, <strong>(w - 6)&sup2;</strong>, with the charge raised to <strong>&lambda; = 2</strong>. Where does it bottom out?",
          hint: "Exactly the same three moves: expand, collect, complete the square.",
          solution: [
            "Total: (w - 6)&sup2; + 2w&sup2;. Expanding the bracket gives w&sup2; - 12w + 36, and adding the 2w&sup2; collects to 3w&sup2; - 12w + 36.",
            "Take the 3 out: 3(w&sup2; - 4w) + 36.",
            "Inside, w&sup2; - 4w is (w - 2)&sup2; - 4, so the total becomes 3(w - 2)&sup2; - 12 + 36, which collects to 3(w - 2)&sup2; + 24.",
            "Smallest when the square is zero: w = 2.",
          ],
          answer: "w = 2",
        },
        {
          ask: "Now <strong>&lambda; = 5</strong> on the same loss. Where does it bottom out, and what is the pattern across &lambda; = 0, 1, 2 and 5?",
          hint: "Do the arithmetic first, then put the four answers in a row and look for the rule.",
          solution: [
            "Total: (w - 6)&sup2; + 5w&sup2;. Expanding and collecting gives 6w&sup2; - 12w + 36.",
            "Take the 6 out: 6(w&sup2; - 2w) + 36, and w&sup2; - 2w is (w - 1)&sup2; - 1.",
            "So the total becomes 6(w - 1)&sup2; - 6 + 36, which collects to 6(w - 1)&sup2; + 30, smallest at w = 1.",
            "The four answers are 6, 3, 2, 1 at &lambda; = 0, 1, 2, 5. Each is 6 divided by 1 + &lambda;: 6 / 1 = 6, 6 / 2 = 3, 6 / 3 = 2, 6 / 6 = 1.",
          ],
          answer: "w = 1, and in general the weight lands at 6 divided by 1 + &lambda;",
        },
        {
          ask: "Using that rule, which &lambda; pulls the weight to exactly half its unpenalised value? And which &lambda; drives it to exactly zero?",
          hint: "Set the rule equal to the value you want. The second half of the question is a trap worth falling into once.",
          solution: [
            "Half of 6 is 3, so you need 6 divided by 1 + &lambda; to equal 3, which means 1 + &lambda; = 2 and &lambda; = 1.",
            "For exactly zero you would need 6 divided by 1 + &lambda; to be 0, and no finite &lambda; does that: it shrinks toward zero and never arrives.",
            "That is the squared charge's signature. Near zero the charge flattens out, so the last push toward zero is the one it declines to make, and every weight stays slightly nonzero.",
            "Charging the plain size instead keeps pushing with the same force all the way in, which is why L1 produces exact zeroes and L2 does not.",
          ],
          answer: "&lambda; = 1 halves it; no finite &lambda; reaches zero",
        },
      ],
    },
    {
      concept: "L1 and L2 on the same weights",
      worked: {
        ask: "Two candidate weight vectors fit the data equally well: <strong>[4, 0]</strong> and <strong>[2, 2]</strong>. Which does a squared charge prefer, and which does a plain-size charge prefer?",
        solution: [
          "The squared charge adds up the squares. For [4, 0]: 4 x 4 + 0 x 0 = 16.",
          "For [2, 2]: 2 x 2 + 2 x 2 = 8.",
          "8 is less than 16, so the squared charge prefers [2, 2]: it would much rather have the weight spread than concentrated.",
          "The plain-size charge adds up the sizes. For [4, 0]: 4 + 0 = 4. For [2, 2]: 2 + 2 = 4.",
          "They tie. The plain charge has no opinion about spreading at all, which is why it is free to pick the sparse one when anything else nudges it that way.",
        ],
        answer: "Squared prefers [2, 2] at 8 against 16; plain size ties at 4 each",
      },
      practice: [
        {
          ask: "Same question for <strong>[6, 0]</strong> against <strong>[3, 3]</strong>.",
          hint: "Two sums of squares, then two sums of sizes. Four small calculations.",
          solution: [
            "Squared: 6 x 6 + 0 x 0 = 36 against 3 x 3 + 3 x 3 = 18.",
            "So the squared charge prefers [3, 3] by a factor of two.",
            "Plain size: 6 + 0 = 6 against 3 + 3 = 6. A tie again.",
            "The pattern holds generally: squaring punishes the largest entry hardest, so it flattens; the plain size only counts the total, so it does not care where the total sits.",
          ],
          answer: "Squared prefers [3, 3], 18 against 36; plain size ties at 6",
        },
        {
          ask: "Three candidates, all fitting equally well: <strong>[5, 1]</strong>, <strong>[3, 3]</strong>, <strong>[6, 0]</strong>. Rank them under each charge.",
          hint: "Compute all six numbers before ranking anything.",
          solution: [
            "Squared: 5 x 5 + 1 x 1 = 26, then 3 x 3 + 3 x 3 = 18, then 6 x 6 + 0 x 0 = 36.",
            "Ranked by the squared charge: [3, 3] at 18, then [5, 1] at 26, then [6, 0] at 36.",
            "Plain size: 5 + 1 = 6, 3 + 3 = 6, 6 + 0 = 6. All three tie.",
            "So the squared charge has a strict opinion and the plain one is completely indifferent along this whole family. Where it does break the tie, it is broken by the data rather than by the penalty, and nothing stops it landing on the one with a true zero in it.",
          ],
          answer: "Squared: [3, 3], [5, 1], [6, 0]. Plain size: all equal at 6",
        },
        {
          ask: "You fit 500 candidate columns with a plain-size charge and <strong>12</strong> coefficients come out nonzero. Besides a model, what have you got?",
          hint: "Ask what the 488 exact zeroes mean when you read them as a statement about columns.",
          solution: [
            "A coefficient of exactly zero means that column makes no contribution at any input: the model ignores it entirely.",
            "So 500 - 12 = 488 columns have been declared irrelevant, and 12 have survived the charge.",
            "That short list is a feature selection, and it is often more useful than the model itself: it is what you take to the team that owns those columns.",
            "A squared charge would have left all 500 slightly nonzero and produced no list at all.",
          ],
          answer: "A 12-column shortlist: L1 is a feature selector as well as a brake",
        },
      ],
    },
    {
      concept: "Choosing lambda",
      worked: {
        ask: "Training error against &lambda;: <strong>0 at 0, 1.15 at 0.01, 1.38 at 0.1, 2.85 at 1, 7.47 at 10</strong>. Why can you not choose &lambda; from this column?",
        solution: [
          "Read the column: it rises the whole way, 0 then 1.15 then 1.38 then 2.85 then 7.47.",
          "That is not a coincidence to be checked, it is guaranteed. &lambda; = 0 is the fit that minimises training error and nothing else, so every other &lambda; must do worse on it by construction.",
          "So picking the smallest entry in this column always returns &lambda; = 0, which is the memorising fit you added the charge to escape.",
          "The column measures the price you are paying, not what you are buying. What you are buying only shows up on data the fit never saw.",
        ],
        answer: "It always picks &lambda; = 0, by construction",
      },
      practice: [
        {
          ask: "Same five values of &lambda;, now with validation error alongside: <strong>4.20, 3.10, 2.40, 2.90, 7.90</strong>. Which &lambda; do you keep?",
          hint: "One column is the price and one is the purchase. Read only the purchase.",
          solution: [
            "Validation reads 4.20, 3.10, 2.40, 2.90, 7.90. The smallest is 2.40, at &lambda; = 0.1.",
            "Either side of it is worse: at &lambda; = 0.01 the curve is still too wild, and at &lambda; = 1 the charge has begun to flatten the fit past usefulness.",
            "The training error at that &lambda; is 1.38, worse than the 0 at &lambda; = 0. That is the price, and 4.20 - 2.40 = 1.80 of validation error is what it bought.",
            "There is no formula for this. You fit several and compare, which is why the sweep is in the budget.",
          ],
          answer: "&lambda; = 0.1",
        },
        {
          ask: "A colleague says they tuned &lambda; and report the best <strong>test</strong> score of the five fits. What has gone wrong, and what should they have done?",
          hint: "Count how many times the sealed pile was opened in that procedure.",
          solution: [
            "Choosing the best of five by test score means the test set was looked at five times and then used to make a decision.",
            "At that point it has become a second validation set, and the number reported is the best of five draws rather than an estimate of what happens in production.",
            "The fix is the ordinary one: choose &lambda; on validation, freeze everything, then open the test pile once for the single frozen model.",
            "There is no way to repair the number after the fact. It has been spent.",
          ],
          answer: "The test set was used to choose; &lambda; belongs on validation",
        },
        {
          ask: "Six values of &lambda;, three learning rates and two tree depths. How many training runs is the sweep, and how many if each is scored by five-fold cross-validation?",
          hint: "Every combination of the three dials is one configuration. Then each configuration is fitted more than once.",
          solution: [
            "Configurations: 6 x 3 x 2 = 36.",
            "Each one scored by five-fold cross-validation is five fits: 36 x 5 = 180 training runs.",
            "If one fit takes twenty minutes, that is 180 x 20 = 3600 minutes, or sixty hours of compute for one sweep.",
            "Hyperparameters multiply. Budget for the sweep when you choose how many dials to turn, not after the job is queued.",
          ],
          answer: "36 runs, or 180 with five-fold cross-validation",
        },
      ],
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
  practice: [
    {
      concept: "Three piles",
      worked: {
        ask: "You have <strong>100,000</strong> labelled rows and split them <strong>70 / 15 / 15</strong>. How many rows in each pile, and what is each one for?",
        solution: [
          "Training pile: 100000 x 0.70 = 70000 rows. These are the worked exercises, read on every pass, and they are what sets the weights.",
          "Validation pile: 100000 x 0.15 = 15000 rows. This is the mock exam, and you may sit it as often as you like, which is exactly the danger.",
          "Test pile: 100000 x 0.15 = 15000 rows, sealed. This is the real exam, sat once, after every decision is frozen.",
          "Check the arithmetic closes: 70000 + 15000 + 15000 = 100000.",
          "The proportions matter far less than the discipline. What matters is that the last pile is opened once.",
        ],
        answer: "70,000 train, 15,000 validation, 15,000 test",
      },
      practice: [
        {
          ask: "Split <strong>40,000</strong> rows at <strong>60 / 20 / 20</strong>.",
          hint: "Three multiplications, then check they add back up.",
          solution: [
            "Train: 40000 x 0.60 = 24000.",
            "Validation: 40000 x 0.20 = 8000.",
            "Test: 40000 x 0.20 = 8000.",
            "Check: 24000 + 8000 + 8000 = 40000.",
          ],
          answer: "24,000 / 8,000 / 8,000",
        },
        {
          ask: "You have only <strong>1,000</strong> labelled rows and split them 80 / 10 / 10. How big is the test pile, and what is the smallest difference in accuracy it can even see?",
          hint: "Work out the pile size, then ask what one row is worth as a percentage of it.",
          solution: [
            "Test pile: 1000 x 0.10 = 100 rows.",
            "Accuracy on 100 rows is a count out of 100, so one row right or wrong is 1 / 100 = 0.01, a full percentage point.",
            "That means the test score can only ever read 90%, 91%, 92% and so on. A claim that one model beats another by half a point cannot be made on this pile at all.",
            "With piles this small, cross-validation on the other 900 rows is worth far more than a single mock exam, and the sealed hundred still gets opened once.",
          ],
          answer: "100 rows, and the score can only move in steps of 1 percentage point",
        },
        {
          ask: "You open the sealed pile, the number disappoints, and you have an idea for a better model. What may you do next?",
          hint: "Count the withdrawals the budget allows, and ask which pile the new idea should be judged on.",
          solution: [
            "The budget had one withdrawal in it and you have made it. The test number for the current model is final, good or bad.",
            "You may go back to the mock exam: try the new idea, tune it on validation, as often as you like.",
            "What you may not do is open the sealed pile again for the new model and report that score as though it were the first look. By then it is the best of two, chosen by the test set.",
            "If a genuinely independent number is needed for the new model, it costs new data. That is the real price of the rule, and it is why the rule is worth keeping.",
          ],
          answer: "Go back to validation; the test number for that model is already spent",
        },
      ],
    },
    {
      concept: "Has the test set been contaminated?",
      worked: {
        ask: "Judge this procedure. <strong>1.</strong> Rescale every column using the mean and spread of all 100,000 rows. <strong>2.</strong> Split 70 / 15 / 15. <strong>3.</strong> Train, and tune on validation. <strong>4.</strong> Report test accuracy.",
        solution: [
          "Walk the steps in order and ask at each one whether a sealed row has influenced anything.",
          "Step 1 computes a mean and a spread over all 100,000 rows, which includes the 15,000 that are about to be sealed.",
          "Step 2 then splits, but the damage is already done: every training row has been rescaled using numbers the sealed rows helped produce, so the model trained against a quantity that knows about them.",
          "Steps 3 and 4 are correct in themselves, and that is what makes this one hard to catch: nothing later looks wrong.",
          "The symptom is a test score a point or two high that stays high on every rerun, because the bug is deterministic. Production does not reproduce it.",
          "The fix is to move step 2 above step 1, fit the scaler on the training pile alone, store it, and apply the stored one to validation and test.",
        ],
        answer: "Contaminated at step 1: the scaler was fitted on the sealed rows too",
      },
      practice: [
        {
          ask: "Judge this one. <strong>1.</strong> Split 70 / 15 / 15. <strong>2.</strong> Fit the scaler on the training pile, store it, apply it to all three. <strong>3.</strong> Train 40 configurations and pick the best by validation score. <strong>4.</strong> Report that one model's test score.",
          hint: "Count how many models the test set was shown, and what it was used to decide.",
          solution: [
            "Step 1 splits first, so nothing downstream can leak backwards into the sealed pile.",
            "Step 2 fits the transform on training rows only and applies a stored copy, which is exactly right. A sealed row is scaled by numbers it had no part in making.",
            "Step 3 tries 40 configurations and chooses among them, but it chooses on validation. That is what the validation pile is for, and re-sitting the mock exam forty times only wears out the mock exam.",
            "Step 4 opens the sealed pile once, for one already-frozen model. One withdrawal from a budget of one.",
            "Clean.",
          ],
          answer: "Clean: split first, transform fitted on train, test opened once",
        },
        {
          ask: "Judge this one. <strong>1.</strong> Split 70 / 15 / 15 correctly. <strong>2.</strong> Train 40 configurations. <strong>3.</strong> Report the best of the 40 test scores.",
          hint: "The split is fine. Look at what the number in step 3 is the best of.",
          solution: [
            "The split and the training are both beyond reproach, which is why this one gets shipped.",
            "Step 3 sits the real exam forty times and reports the highest mark. The test set has been used to choose a model, which makes it a second validation set.",
            "Even with no bug anywhere, each measurement wobbles a little from which rows happened to land in the pile, and the best of forty draws sits above the truth rather than at it.",
            "So the reported number is optimistic by a visible margin, and nothing in the code is wrong. The measurement has simply been spent.",
          ],
          answer: "Contaminated at step 3: the test set chose the model",
        },
        {
          ask: "Judge this one. The raw log contains duplicate rows, because a retried request was written twice. The team splits 70 / 15 / 15 first and <strong>then</strong> removes duplicates within each pile.",
          hint: "Ask where the two copies of one request ended up, and what the model saw of each.",
          solution: [
            "Deduplicating within each pile removes the second copy of any request whose copies landed in the same pile.",
            "It does nothing about a request whose two copies landed in different piles, which a random split guarantees will happen often.",
            "So a transaction the model was trained on sits in the sealed pile under its own duplicate, and the model is being graded on a question it was handed the answer to.",
            "Deduplicate before splitting, and split on whatever identifier makes two rows the same request.",
          ],
          answer: "Contaminated: the same request sits in both train and test",
        },
        {
          ask: "Judge this one. Ten weeks of time-ordered request logs, split <strong>at random</strong> 70 / 15 / 15, everything else done properly.",
          hint: "Pick one row of the test pile and ask when, in clock time, it happened relative to the training rows.",
          solution: [
            "A random split scatters all ten weeks through all three piles.",
            "So the training pile contains next Tuesday while the test pile contains last Tuesday, and the model is being graded on a question whose answer it has already seen the future of.",
            "In production the model only ever has the past. Every seasonal pattern, every deployment, every change in traffic mix is available to it here and will not be then.",
            "Split along the boundary production actually has: weeks 1 to 8 train, week 9 validation, week 10 test. The same argument applies to rows grouped by user or by tenant.",
          ],
          answer: "Contaminated by time: split by week, not at random",
        },
      ],
    },
    {
      concept: "Cross-validation and the spread",
      worked: {
        ask: "Five-fold cross-validation gives fold accuracies <strong>88.3, 90.1, 87.4, 89.5, 88.7</strong>. Report the estimate, and say what a single split would have hidden.",
        figure: {
          kind: "bars",
          bars: [
            { label: "fold 1", value: 88.3 },
            { label: "fold 2", value: 90.1, role: "compare" },
            { label: "fold 3", value: 87.4, role: "compare" },
            { label: "fold 4", value: 89.5 },
            { label: "fold 5", value: 88.7 },
          ],
          yMax: 91,
          yMin: 87,
          yLabel: "validation accuracy, %",
          rule: { at: 88.8, label: "mean" },
        },
        solution: [
          "Add the five: 88.3 + 90.1 + 87.4 + 89.5 + 88.7 = 444.",
          "Divide by five: 444 / 5 = 88.8. That is the estimate.",
          "Now the spread, highest minus lowest: 90.1 - 87.4 = 2.7 points.",
          "A single split is one of those five folds, chosen by luck. It would have come back with one confident number somewhere in that range and no hint that the range existed.",
          "Report the mean with the spread beside it. The spread is the part that tells a reviewer whether a rival model's 89.4 means anything.",
        ],
        answer: "88.8%, with a spread of 2.7 points across the folds",
      },
      practice: [
        {
          ask: "Four-fold cross-validation gives <strong>91, 86, 90, 89</strong>. Find the mean and the spread.",
          hint: "Add, divide by the number of folds, then subtract the smallest from the largest.",
          solution: [
            "Sum: 91 + 86 + 90 + 89 = 356.",
            "Mean: 356 / 4 = 89.",
            "Spread: 91 - 86 = 5 points.",
            "A spread of 5 on a mean of 89 is wide. Any claim that this model beats a rival by two points is inside the noise.",
          ],
          answer: "Mean 89, spread 5 points",
        },
        {
          ask: "How many training runs does five-fold cross-validation cost, and how many does it cost to compare six values of &lambda; that way?",
          hint: "Each fold is a separate fit, and each &lambda; needs its own set of folds.",
          solution: [
            "Five-fold means fitting five times, once per held-out fifth: 5 runs.",
            "For six values of &lambda;: 6 x 5 = 30 runs.",
            "Against a single split, that is 30 runs where one &lambda; sweep would have been 6. Thirty times a one-run budget buys a steadier estimate and nothing else.",
            "It is worth it on a small dataset, where a single mock exam is itself noisy, and rarely worth it on a large one. The sealed pile stays sealed either way.",
          ],
          answer: "5 runs, and 30 for a six-value sweep",
        },
        {
          ask: "A single split reported <strong>90.1%</strong>. Cross-validation on the same data reports <strong>88.8%</strong> with a spread of 2.7. Which number do you take to the review, and what do you say about the other one?",
          hint: "Find 90.1 somewhere in the fold list before answering.",
          solution: [
            "90.1 is fold 2: the single highest of the five folds.",
            "So it is not a second opinion that happens to be more optimistic. It is one of the numbers the average was taken over, and the luckiest one.",
            "Take 88.8 with its spread of 2.7, because that is the estimate that accounts for which rows landed where.",
            "About the 90.1, say exactly that: it is the best fold, and a split that happened to land there would have shipped a model whose production number nobody could reproduce.",
          ],
          answer: "88.8% with the spread; 90.1 was the luckiest of the five folds",
        },
      ],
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
  practice: [
    {
      concept: "The four buckets",
      worked: {
        ask: "A smoke alarm runs over <strong>100,000</strong> transactions, <strong>1,000</strong> of them fraud. It raises <strong>2,100</strong> alarms, of which <strong>700</strong> were real. Fill in all four counts.",
        solution: [
          "True positives are the alarms that were right: 700.",
          "False positives are the rest of the alarms, the toast: 2100 - 700 = 1400.",
          "False negatives are the fires it slept through. There were 1,000 fires and it caught 700, so 1000 - 700 = 300.",
          "True negatives are everything else, correctly left alone: 100000 - 2100 - 300 = 97600.",
          "Check the four cover every row exactly once: 700 + 1400 + 300 + 97600 = 100000.",
          "Every metric in this lesson is a ratio of those four numbers and nothing else. Write them down before computing anything.",
        ],
        answer: "TP 700, FP 1,400, FN 300, TN 97,600",
      },
      practice: [
        {
          ask: "A spam filter sees <strong>1,000</strong> emails, <strong>200</strong> of them spam. It marks <strong>250</strong> as spam, and <strong>180</strong> of those really are. Fill in the four counts.",
          hint: "Two of them come straight out of the sentence. Get the other two by subtracting from the totals you were given.",
          solution: [
            "True positives: 180, the marked ones that really were spam.",
            "False positives: 250 - 180 = 70 real emails sent to the spam folder.",
            "False negatives: 200 - 180 = 20 spam emails that landed in the inbox.",
            "True negatives: 1000 - 250 - 20 = 730.",
            "Check: 180 + 70 + 20 + 730 = 1000.",
          ],
          answer: "TP 180, FP 70, FN 20, TN 730",
        },
        {
          ask: "You are handed four counts and nothing else: <strong>TP 60, FP 50, FN 40, TN 850</strong>. How many rows were there, how many were really positive, and how many alarms were raised?",
          hint: "Each of the three answers is a different pair or set of the four counts added together.",
          solution: [
            "Rows: every row is in exactly one bucket, so 60 + 50 + 40 + 850 = 1000.",
            "Really positive: the ones it caught plus the ones it missed, so 60 + 40 = 100.",
            "Alarms raised: everything it called positive, right or wrong, so 60 + 50 = 110.",
            "It raised 110 alarms for 100 real events, which sounds balanced and is not: only 60 of the 110 were right, and 40 of the 100 were missed entirely.",
          ],
          answer: "1,000 rows, 100 really positive, 110 alarms",
        },
        {
          ask: "Name the bucket. (a) The alarm shrieks at your toast. (b) It stays silent during a fire. (c) It stays silent while you cook dinner without incident. Which of the three does accuracy count most of?",
          hint: "Decide first whether the alarm sounded, then whether it should have.",
          solution: [
            "(a) It sounded, and there was no fire: a false positive.",
            "(b) It did not sound, and there was a fire: a false negative.",
            "(c) It did not sound, and there was no fire: a true negative.",
            "Accuracy counts every correct row, which means it is dominated by (c), because quiet uneventful evenings outnumber everything else.",
            "An alarm with the batteries taken out collects (c) perfectly and never gets (a) wrong either. That is the trap the next set is about.",
          ],
          answer:
            "(a) false positive, (b) false negative, (c) true negative, and accuracy is mostly (c)",
        },
      ],
    },
    {
      concept: "Precision, recall and accuracy",
      worked: {
        ask: "From those four counts, <strong>TP 700, FP 1,400, FN 300, TN 97,600</strong>, compute precision, recall and accuracy.",
        figure: {
          kind: "bars",
          bars: [
            { label: "true pos", value: 700, role: "good" },
            { label: "false pos", value: 1400, role: "bad" },
            { label: "false neg", value: 300, role: "bad" },
          ],
          yMax: 1700,
          yLabel: "count",
        },
        solution: [
          "Precision asks how often the alarm was right when it sounded, so divide by everything it called positive.",
          "Alarms: 700 + 1400 = 2100, and 700 / 2100 = 1/3, which is 33.3%.",
          "Recall asks how many of the real fires it caught, so divide by everything that really was positive.",
          "Real fires: 700 + 300 = 1000, and 700 / 1000 = 0.7, which is 70.0%.",
          "Accuracy asks how many rows it called correctly, so add the two right-hand buckets and divide by every row.",
          "Correct: 700 + 97600 = 98300, and 98300 / 100000 = 0.983, which is 98.3%.",
          "Three ratios of the same four numbers, and they disagree sharply. Two of every three cases in the review queue are innocent, three hundred frauds went through, and the headline says 98.3%.",
        ],
        answer: "Precision 33.3%, recall 70.0%, accuracy 98.3%",
      },
      practice: [
        {
          ask: "A classifier on 1,000 rows gives <strong>TP 40, FP 10, FN 10, TN 940</strong>. Compute precision, recall and accuracy.",
          hint: "Three divisions. The only decision is what goes on the bottom of each.",
          solution: [
            "Alarms: 40 + 10 = 50, so precision is 40 / 50 = 0.8, which is 80%.",
            "Real positives: 40 + 10 = 50, so recall is 40 / 50 = 0.8, which is 80%.",
            "Correct rows: 40 + 940 = 980, so accuracy is 980 / 1000 = 0.98, which is 98%.",
            "Here the two error counts are equal, so precision and recall come out the same. That is a coincidence of this table and not a general fact.",
          ],
          answer: "Precision 80%, recall 80%, accuracy 98%",
        },
        {
          ask: "Back to the spam filter: <strong>TP 180, FP 70, FN 20, TN 730</strong>. Compute all three, and say which number the person whose invoice went to the spam folder cares about.",
          hint: "Build the three denominators first: alarms, real positives, all rows.",
          solution: [
            "Alarms: 180 + 70 = 250, so precision is 180 / 250 = 0.72, which is 72%.",
            "Real spam: 180 + 20 = 200, so recall is 180 / 200 = 0.9, which is 90%.",
            "Correct: 180 + 730 = 910, so accuracy is 910 / 1000 = 0.91, which is 91%.",
            "The person with the lost invoice is a false positive, and precision is the number that counts them: 28 of every 100 messages in that folder are theirs.",
            "The person still getting spam cares about recall instead. Same model, same four counts, different number quoted.",
          ],
          answer:
            "Precision 72%, recall 90%, accuracy 91%; the lost invoice is a precision complaint",
        },
        {
          ask: "An alarm achieves <strong>80% recall</strong> on <strong>500</strong> real fires, at a precision of <strong>50%</strong>. How many false alarms did it raise?",
          hint: "Recall gives you the true positives. Precision then tells you what share of the alarms those are.",
          solution: [
            "Recall is true positives over real fires, so 500 x 0.80 = 400 true positives.",
            "Precision is true positives over all alarms, and it is 0.5, so the true positives are half the alarms.",
            "Therefore the alarms number 400 / 0.5 = 800.",
            "False alarms are the rest: 800 - 400 = 400.",
            "Check: recall 400 / 500 = 0.8 and precision 400 / 800 = 0.5. Both hold.",
          ],
          answer: "400 false alarms",
        },
      ],
    },
    {
      concept: "The 99% that catches nothing",
      worked: {
        ask: "The real model scores <strong>98.3%</strong> accuracy on those 100,000 transactions. Now take the batteries out: a model that answers <strong>not fraud</strong> for every single row. What does it score?",
        solution: [
          "The dead alarm raises nothing, so it has 0 true positives and 0 false positives.",
          "It misses every fraud, so false negatives are all 1,000 of them.",
          "It is right about every legitimate row, so true negatives are 100000 - 1000 = 99000.",
          "Accuracy: 99000 / 100000 = 0.99, which is 99.0%.",
          "So the model that catches nothing beats the working one, 99.0 against 98.3.",
          "At 1% positives, accuracy is almost entirely a measure of how well you predict the majority class, and the majority class was never the question anybody asked.",
        ],
        answer: "99.0%, higher than the working model's 98.3%",
      },
      practice: [
        {
          ask: "A fraud model on <strong>10,000</strong> transactions, <strong>100</strong> of them fraud, flags <strong>10</strong> rows and <strong>5</strong> of them are fraud. Compute accuracy and recall. Which would you report to the finance team, and why?",
          hint: "Build the four counts first. The two answers will be very far apart, and that is the point.",
          solution: [
            "True positives: 5. False positives: 10 - 5 = 5. False negatives: 100 - 5 = 95.",
            "True negatives: 10000 - 10 - 95 = 9895. Check: 5 + 5 + 95 + 9895 = 10000.",
            "Accuracy: correct rows are 5 + 9895 = 9900, so 9900 / 10000 = 0.99, which is 99.0%.",
            "Recall: 5 / 100 = 0.05, which is 5.0%.",
            "Report the recall. Ninety-five frauds out of a hundred went through untouched, and the finance team will be paying for every one of them.",
            "The 99% is true and useless: the dead alarm scores 9900 / 10000 = 0.99 on this data too. A number that cannot tell your model from no model at all is not a result.",
          ],
          answer: "Accuracy 99.0%, recall 5.0%. Report recall",
        },
        {
          ask: "A dataset is <strong>95%</strong> negative. What accuracy does the batteries-out model get, and what does that make the real floor for any model you build?",
          hint: "The dead alarm's accuracy is exactly the share of the majority class. Say why.",
          solution: [
            "The dead alarm calls everything negative, so it is right on exactly the negative rows and wrong on the rest.",
            "That is 95% of the rows, so its accuracy is 0.95.",
            "So 95% is the floor. An accuracy of 96% is one point of real work, not a near-perfect model.",
            "Quote accuracy against that floor or do not quote it. The honest line is the gap between what you scored and what the majority-class guess scores.",
          ],
          answer: "95%, and that is the floor any real model has to beat",
        },
        {
          ask: "On the same 1%-positive fraud data, a team reports accuracy <strong>99.2%</strong>. Is that better than the dead alarm, and is it enough to approve the model?",
          hint: "Compare it with the floor you already know, then ask what the difference is worth in rows.",
          solution: [
            "The dead alarm scores 99.0%, so 99.2% is above the floor: 99.2 - 99.0 = 0.2 points of real work.",
            "On 100,000 rows, 0.2 points is 100000 x 0.002 = 200 rows called differently from the dead alarm.",
            "Two hundred rows is not nothing, but it says nothing about which way those rows went. A model catching 200 frauds and a model wrongly flagging 200 legitimate rows can both land near this number.",
            "So no. Ask for precision and recall from the same four counts before approving anything.",
          ],
          answer: "Better by 0.2 points, which is about 200 rows: not enough to approve",
        },
      ],
    },
    {
      concept: "Costing the mistakes",
      worked: {
        ask: "A missed fraud costs <strong>180</strong> and a review costs <strong>3</strong>. At a cutoff of 0.5 the model raises <strong>2,100</strong> alerts and misses <strong>300</strong> frauds. What does that cutoff cost?",
        solution: [
          "Every alert costs a review, whether or not it was right: 2100 x 3 = 6300.",
          "Every missed fraud costs a chargeback: 300 x 180 = 54000.",
          "Total: 6300 + 54000 = 60300.",
          "Note what this did to the argument. Precision and recall are now two inputs to one number, and the number is in the same units as everything else the business counts.",
        ],
        answer: "60,300",
      },
      practice: [
        {
          ask: "Same costs. At a cutoff of <strong>0.9</strong> the model raises 600 alerts and misses 600 frauds. At <strong>0.1</strong> it raises 9,900 alerts and misses 100. Cost both, and say which of the three cutoffs wins.",
          hint: "Two multiplications and an addition each. Then line all three totals up.",
          solution: [
            "Cut 0.9: reviews 600 x 3 = 1800, misses 600 x 180 = 108000, total 1800 + 108000 = 109800.",
            "Cut 0.1: reviews 9900 x 3 = 29700, misses 100 x 180 = 18000, total 29700 + 18000 = 47700.",
            "Against the 60,300 at cut 0.5, the ranking is 47,700 then 60,300 then 109,800.",
            "The loosest cutoff wins, with a precision of 9.1% and nine thousand false alarms. No amount of staring at F1 would have said so, because F1 does not know that a chargeback costs sixty times a review.",
          ],
          answer: "109,800 and 47,700; cut 0.1 wins",
        },
        {
          ask: "The review team can work at most <strong>2,500</strong> cases a day. Which cutoffs are even available, and which of those is cheapest?",
          hint: "Filter on the alert counts first, then compare only the totals that survive.",
          solution: [
            "Alert counts are 600 at cut 0.9, 2,100 at cut 0.5 and 9,900 at cut 0.1.",
            "Against a ceiling of 2,500: 600 and 2,100 fit, and 9,900 does not. The cheapest option is off the table.",
            "Among the two that remain, 60,300 is less than 109,800, so cut 0.5 wins.",
            "The capacity ceiling cost 60300 - 47700 = 12600 a day. That is the number to put in front of whoever decides the team's size, and it is only visible because the metric was written in money.",
          ],
          answer: "Only 0.9 and 0.5; cut 0.5, at 60,300",
        },
        {
          ask: "Compute F1 for a model with precision <strong>0.9</strong> and recall <strong>0.1</strong>, and compare it with the plain average of the two. What is F1 refusing to do?",
          hint: "F1 is twice the product over the sum. Work out the plain average too, so you have something to compare against.",
          solution: [
            "Product: 0.9 x 0.1 = 0.09. Doubled: 2 x 0.09 = 0.18.",
            "Sum: 0.9 + 0.1 = 1.0. So F1 = 0.18 / 1.0 = 0.18.",
            "The plain average would have been (0.9 + 0.1) / 2 = 0.5, which makes a model that finds one fraud in ten sound like a coin flip.",
            "F1 sits near the lower of the two, so one excellent number cannot buy off one terrible one. That is the whole reason for using the harmonic mean here.",
            "What it still refuses to do is weigh the two kinds of mistake differently. It assumes a false alarm and a missed fire cost the same, and for fraud they plainly do not.",
          ],
          answer: "F1 = 0.18, against a plain average of 0.5",
        },
      ],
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
  practice: [
    {
      concept: "Gini impurity of one pile",
      worked: {
        ask: "A pile holds <strong>100</strong> rows: <strong>50 fraud</strong> and <strong>50 not</strong>. What is its Gini impurity?",
        solution: [
          "Gini is 1 minus the sum of the squared class fractions, so get the fractions first.",
          "Fraud: 50 / 100 = 0.5. Not fraud: 50 / 100 = 0.5.",
          "Square each: 0.5 x 0.5 = 0.25 and 0.5 x 0.5 = 0.25.",
          "Subtract from one: 1 - 0.25 - 0.25 = 0.5.",
          "That is as mixed as two classes can be. Reach into this pile for a row and you have no idea what you will get, which is exactly what the number is measuring.",
        ],
        answer: "0.500",
      },
      practice: [
        {
          ask: "A pile of <strong>40</strong> rows holds <strong>30 fraud</strong> and <strong>10 not</strong>. Find its Gini impurity.",
          hint: "The fractions come out as quarters. Squaring quarters is easier than squaring decimals.",
          solution: [
            "Fractions: 30 / 40 = 3/4 and 10 / 40 = 1/4.",
            "Squares: 9/16 and 1/16, which together are 10/16.",
            "Gini: 1 - 10/16 = 6/16 = 0.375.",
            "Less mixed than the root. Reach in and three times in four you get fraud.",
          ],
          answer: "0.375",
        },
        {
          ask: "A pile of <strong>40</strong> rows holds <strong>5 fraud</strong> and <strong>35 not</strong>. Find its Gini impurity, and say which of this pile and the last one a tree would rather have.",
          hint: "Both fractions are eighths. Work in sixty-fourths and convert once at the end.",
          solution: [
            "Fractions: 5 / 40 = 1/8 and 35 / 40 = 7/8.",
            "Squares: 1/64 and 49/64, which together are 50/64.",
            "Gini: 1 - 50/64 = 14/64 = 0.21875.",
            "This pile is purer than the 0.375 one, because 7 in 8 beats 3 in 4. A tree prefers it, and prefers it whichever class dominates: Gini does not care which label the pile agrees on, only that it agrees.",
          ],
          answer: "0.21875, and a tree prefers it to the 0.375 pile",
        },
        {
          ask: "What is the Gini impurity of a pile of <strong>20</strong> rows that are all fraud, and what is the largest value Gini can take with two classes?",
          hint: "Write the two fractions for the pure pile. For the second half, think about which split of 100 rows leaves you guessing hardest.",
          solution: [
            "Pure pile: the fractions are 20 / 20 = 1 and 0 / 20 = 0.",
            "Squares: 1 x 1 = 1 and 0 x 0 = 0, so Gini is 1 - 1 - 0 = 0.",
            "Zero means no mixing at all, and that is the number every split is trying to move toward.",
            "The largest comes at an even split, which the worked example already gave: 1 - 0.25 - 0.25 = 0.5. Any move away from even raises one square more than it lowers the other, so 0.5 is the ceiling with two classes.",
          ],
          answer: "0 for the pure pile; the ceiling is 0.5",
        },
      ],
    },
    {
      concept: "Weighted Gini, and which split to take",
      worked: {
        ask: "The root is 100 rows at <strong>50/50</strong>, Gini 0.500. <strong>Split A</strong> sends 60 rows left with 45 fraud among them, and 40 rows right with 5. What is the weighted Gini after the split, and the gain?",
        solution: [
          "Left pile: 45 of 60 is 3/4 fraud, so the Gini is 1 - 9/16 - 1/16 = 0.375.",
          "Right pile: 5 of 40 is 1/8 fraud, so the Gini is 1 - 1/64 - 49/64 = 0.21875.",
          "The two piles are not the same size, so weight each by its share of the rows: 60 / 100 = 0.6 and 40 / 100 = 0.4.",
          "Weighted Gini: 0.6 x 0.375 = 0.225, and 0.4 x 0.21875 = 0.0875, so 0.225 + 0.0875 = 0.3125.",
          "Gain is how much mixedness the question removed: 0.5 - 0.3125 = 0.1875.",
          "Weighting matters. An almost-pure pile holding three rows is worth very little, and without the weights a tree would chase exactly those.",
        ],
        answer: "Weighted Gini 0.3125, gain 0.1875",
      },
      practice: [
        {
          ask: "<strong>Split B</strong> sends 50 rows each way: 30 fraud and 20 not on the left, 20 fraud and 30 not on the right. Find the weighted Gini and the gain.",
          hint: "Compute one side's Gini and look hard at the other before computing it again.",
          solution: [
            "Left: fractions 30 / 50 = 0.6 and 20 / 50 = 0.4, so the Gini is 1 - 0.36 - 0.16 = 0.48.",
            "Right: fractions 0.4 and 0.6. The two squares are the same two numbers in the other order, so the Gini is 0.48 again.",
            "Weights are 0.5 and 0.5, so the weighted Gini is 0.5 x 0.48 + 0.5 x 0.48 = 0.48.",
            "Gain: 0.5 - 0.48 = 0.02.",
            "A question that moves the mixedness by two hundredths has barely sorted anything, and the tree will discard it.",
          ],
          answer: "Weighted Gini 0.48, gain 0.02",
        },
        {
          ask: "<strong>Split C</strong> sends 80 rows left, 40 fraud and 40 not, and 20 rows right, 10 fraud and 10 not. Find the gain without doing much arithmetic.",
          hint: "Look at the class fractions on each side before reaching for the formula.",
          solution: [
            "Left is 40 of 80, which is 0.5 fraud. Right is 10 of 20, which is also 0.5 fraud.",
            "Both piles have the same mixture as the pile they came from, so both have Gini 1 - 0.25 - 0.25 = 0.5.",
            "Weighted: 0.8 x 0.5 + 0.2 x 0.5 = 0.5, the same as the root.",
            "Gain: 0.5 - 0.5 = 0. The question cut the rows in two and separated nothing. A feature that splits the rows evenly across both classes carries no information about the label at all.",
          ],
          answer: "Gain 0: it sorts nothing",
        },
        {
          ask: "<strong>Split D</strong> sends 20 rows left, all of them fraud, and 80 rows right holding 30 fraud and 50 not. Find its gain, then rank all four splits and say which the tree takes.",
          hint: "One side needs no work at all. The other is eighths again.",
          solution: [
            "Left is pure, so its Gini is 0.",
            "Right: 30 of 80 is 3/8, and 50 of 80 is 5/8. Squares 9/64 and 25/64, which together are 34/64.",
            "So the right Gini is 1 - 34/64 = 30/64 = 0.46875.",
            "Weighted: 0.2 x 0 = 0, and 0.8 x 0.46875 = 0.375, so the total is 0.375.",
            "Gain: 0.5 - 0.375 = 0.125.",
            "Ranking the four gains: A at 0.1875, D at 0.125, B at 0.02, C at 0. The tree takes A.",
            "Worth noting why D loses despite carving out a perfectly pure pile: it only took 20 rows with it, and left 80 rows barely less mixed than before. Purity is weighted by how many rows it bought.",
          ],
          answer: "Gain 0.125; the tree takes split A at 0.1875",
        },
      ],
    },
    {
      concept: "Depth, leaves and memorising",
      worked: {
        ask: "A tree is capped at depth <strong>4</strong>. At most how many final boxes can it have, and across <strong>48,000</strong> training rows how many rows would each hold if they split evenly?",
        solution: [
          "Each question sends a row one of two ways, so the number of boxes doubles at every level.",
          "Four levels of doubling: 2 x 2 x 2 x 2 = 16 boxes at most.",
          "Rows per box, if they divided evenly: 48000 / 16 = 3000.",
          "Three thousand rows behind each prediction is a lot of evidence. That is what a depth cap buys, and it is the main brake on a tree.",
        ],
        answer: "16 leaves, about 3,000 rows each",
      },
      practice: [
        {
          ask: "A tree is capped at depth <strong>10</strong> and trained on <strong>1,000</strong> rows. At most how many boxes, and what does that let the tree do?",
          hint: "Keep doubling. Compare the answer with the number of rows before saying anything about the tree.",
          solution: [
            "Doubling ten times: 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024. So at most 1024 boxes.",
            "There are only 1,000 rows, and 1024 is more than 1000.",
            "So the cap does not constrain this tree at all: it has room for a box per row, and it will build one wherever that lowers training error.",
            "Training error goes to zero and the model becomes a lookup table of the training set. The depth number sounded like a limit and was not one, because a limit only bites relative to the number of rows.",
          ],
          answer: "1,024 boxes, more than there are rows: it can memorise every one",
        },
        {
          ask: "Instead of a depth cap you require at least <strong>50</strong> rows in every final box, on 1,000 training rows. At most how many boxes can the tree have now?",
          hint: "Every box needs its own fifty rows, and no row is in two boxes.",
          solution: [
            "Each box holds at least 50 rows, and the boxes do not overlap.",
            "So the most boxes you can fit is 1000 / 50 = 20.",
            "That is a real limit, and unlike the depth cap it does not depend on guessing how deep the tree will want to go. It also lets the tree be deep in a dense region and shallow in a sparse one.",
            "Pruning after the fact is the third brake: grow it fully, then cut back any split that did not pay for itself on held-back rows.",
          ],
          answer: "20 boxes",
        },
        {
          ask: "What depth does a tree need before it can isolate each of <strong>256</strong> training rows in its own box?",
          hint: "You are looking for the number of doublings that reaches 256.",
          solution: [
            "Doubling from 1: 2, 4, 8, 16, 32, 64, 128, 256. That is eight doublings.",
            "So depth 8, and that is the best case, where every question splits its pile exactly in half.",
            "A real tree splits unevenly, so it usually needs more depth than that to isolate everything, and reaches zero training error anyway.",
            "The lesson is not the number. It is that a tree with no limit always gets to zero, so its training error can never be evidence of anything.",
          ],
          answer: "Depth 8",
        },
      ],
    },
    {
      concept: "What a tree does and does not need",
      worked: {
        ask: "Two classes are separated by the diagonal <strong>feature 2 = feature 1</strong>, over the range 0 to 10 on both. A tree may only ask questions of the form <em>feature 1 &gt; t</em> or <em>feature 2 &gt; t</em>. What does it build?",
        solution: [
          "Every question cuts straight across one feature, so every region a tree carves out has sides parallel to the axes: it is a rectangle.",
          "No rectangle, and no union of a few rectangles, is a diagonal. The best a tree can do is a staircase hugging the line.",
          "With steps one unit wide across a range of ten, that is 10 steps, each of which is wrong in a corner of area up to half a unit.",
          "Halving the step width doubles the question count and halves the error. The tree never learns the diagonal; it buys closer approximations to it, at one question each.",
          "One straight line in a logistic regression would have had it exactly, with two coefficients.",
        ],
        answer: "A staircase: about ten steps for unit accuracy, where a line needed two numbers",
      },
      practice: [
        {
          ask: "Which of these matter for a tree, and which for logistic regression? (a) rescaling every column to mean 0 and spread 1, (b) replacing a column by its logarithm, (c) a column that is the sum of two others.",
          hint: "A tree only ever asks whether a value is above a threshold. Ask which of the three changes the answer to that question.",
          solution: [
            "(a) Rescaling moves every value, but it moves the thresholds with it, so the same rows end up on the same sides. The tree is unchanged. Logistic regression cares a great deal: its coefficients are per unit, and the units just changed.",
            "(b) A logarithm is increasing, so it preserves the order of the values, so again the same rows fall on the same side of a correspondingly transformed threshold. The tree is unchanged. For logistic regression it is a different model entirely, and often a much better one.",
            "(c) A tree just picks whichever of the three columns splits best and ignores the others. Logistic regression cannot divide the credit between them, so the coefficients become unstable and unreadable even though the predictions are fine.",
            "This is most of why trees are the default on a messy table: none of the usual preparation is required.",
          ],
          answer: "All three matter for logistic regression; none of them changes a tree",
        },
        {
          ask: "Change <strong>2%</strong> of the training rows and a tree's top question flips to a different feature. What happens to the rest of the tree, and what is the standard fix?",
          hint: "Ask what every question below the root was chosen to do.",
          solution: [
            "Every question below the root was chosen greedily, for the two piles that the root happened to produce.",
            "Change the root and those piles are different, so every question beneath it is rechosen, and the whole structure below changes with it.",
            "So a single tree is unstable: a small change in the data can give a completely different-looking model with almost the same accuracy.",
            "The fix is to stop relying on any one of them. A random forest fits hundreds of trees to resampled data and averages them, and the instability cancels out. Boosting attacks a different weakness, fitting each new tree to what the ones so far got wrong.",
          ],
          answer: "The entire subtree is rebuilt; average hundreds of trees instead",
        },
        {
          ask: "One product needs a decision you can defend to a regulator. Another is scored only on validation AUC. Which model for each, and what does the second choice cost?",
          hint: "The lesson's own numbers put one tree at 0.812 and a boosted ensemble at 0.889.",
          solution: [
            "The regulator product gets a single shallow tree. A path from the top to a final box is a handful of readable conditions, and you can print it on one page.",
            "The AUC product gets the boosted ensemble: 0.889 against 0.812 for the single tree is 0.889 - 0.812 = 0.077 of AUC, which is a great deal in this business.",
            "The cost is the explanation. Three hundred trees have no readable path, so explaining a single decision now needs separate machinery and separate work.",
            "Choose which you are buying before training, because retrofitting an explanation onto an ensemble is more expensive than training the shallow tree was.",
          ],
          answer:
            "Shallow tree for the regulator; boosted ensemble for AUC, at the price of explainability",
        },
      ],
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
  practice: [
    {
      concept: "One round of k-means by hand",
      worked: {
        ask: "Six hosts, each as (requests per second, CPU seconds): <strong>A (1, 2), B (2, 4), C (3, 3), D (7, 8), E (8, 6), F (9, 7)</strong>. The two starting centres are placed on <strong>A</strong> and <strong>F</strong>. Do one full round: assign, then move.",
        figure: {
          kind: "graph",
          f: scatter(KMEANS),
          points: [
            { x: 1, label: "A" },
            { x: 2, label: "B" },
            { x: 3, label: "C" },
            { x: 7, label: "D" },
            { x: 8, label: "E" },
            { x: 9, label: "F" },
          ],
          domain: [0, 10],
          yRange: [0, 10],
          xLabel: "requests / s",
          yLabel: "CPU seconds",
        },
        solution: [
          "Compare distances by their squares, so there is never a square root to take: add the squared gap in each column.",
          "A to centre 1 at (1, 2): 0. A to centre 2 at (9, 7): 8 x 8 + 5 x 5 = 64 + 25 = 89. A joins centre 1.",
          "B (2, 4) to centre 1: 1 x 1 + 2 x 2 = 1 + 4 = 5. To centre 2: 7 x 7 + 3 x 3 = 49 + 9 = 58. B joins centre 1.",
          "C (3, 3) to centre 1: 2 x 2 + 1 x 1 = 4 + 1 = 5. To centre 2: 6 x 6 + 4 x 4 = 36 + 16 = 52. C joins centre 1.",
          "D (7, 8) to centre 1: 6 x 6 + 6 x 6 = 36 + 36 = 72. To centre 2: 2 x 2 + 1 x 1 = 4 + 1 = 5. D joins centre 2.",
          "E (8, 6) to centre 1: 7 x 7 + 4 x 4 = 49 + 16 = 65. To centre 2: 1 x 1 + 1 x 1 = 1 + 1 = 2. E joins centre 2.",
          "F to centre 2: 0. F joins centre 2. So the piles are {A, B, C} and {D, E, F}.",
          "Now move each centre to the middle of its own pile, one column at a time.",
          "Centre 1 across: (1 + 2 + 3) / 3 = 6 / 3 = 2. Up: (2 + 4 + 3) / 3 = 9 / 3 = 3. It lands on (2, 3).",
          "Centre 2 across: (7 + 8 + 9) / 3 = 24 / 3 = 8. Up: (8 + 6 + 7) / 3 = 21 / 3 = 7. It lands on (8, 7).",
        ],
        answer: "Piles {A, B, C} and {D, E, F}; centres move to (2, 3) and (8, 7)",
      },
      practice: [
        {
          ask: "Run a second round from the new centres <strong>(2, 3)</strong> and <strong>(8, 7)</strong>. Has anything moved?",
          hint: "You only have to find, for each host, which of the two squared distances is smaller. The exact values barely matter.",
          solution: [
            "A (1, 2): to (2, 3) it is 1 + 1 = 2; to (8, 7) it is 49 + 25 = 74. Centre 1.",
            "B (2, 4): 0 + 1 = 1 against 36 + 9 = 45. Centre 1. C (3, 3): 1 + 0 = 1 against 25 + 16 = 41. Centre 1.",
            "D (7, 8): 25 + 25 = 50 against 1 + 1 = 2. Centre 2. E (8, 6): 36 + 9 = 45 against 0 + 1 = 1. Centre 2. F (9, 7): 49 + 16 = 65 against 1 + 0 = 1. Centre 2.",
            "The piles are the same as before, so the means are the same as before, so neither centre moves.",
            "Nothing moved, which is the stopping rule. The loop has converged after one real round, which is what happens when the clumps are obvious and the starting centres were not unlucky.",
          ],
          answer: "No: same piles, same centres. It has converged",
        },
        {
          ask: "A seventh host arrives at <strong>(5, 5)</strong>. Which centre does it join, given centres at (2, 3) and (8, 7)?",
          hint: "Compute both squared distances in full before deciding, and look at them side by side.",
          solution: [
            "To (2, 3): across 5 - 2 = 3 and up 5 - 3 = 2, so 3 x 3 + 2 x 2 = 9 + 4 = 13.",
            "To (8, 7): across 8 - 5 = 3 and up 7 - 5 = 2, so 3 x 3 + 2 x 2 = 9 + 4 = 13.",
            "They tie exactly. This host sits on the boundary, which is the line halfway between the two centres and square to the line joining them.",
            "k-means breaks the tie arbitrarily, usually by taking the lower-numbered centre, and the pile it joins then shifts that centre a little and the tie disappears.",
            "The real lesson is that a hard assignment was made for a row that genuinely belonged to neither. A Gaussian mixture would have reported it as half and half instead.",
          ],
          answer: "A tie at 13 each: it sits exactly on the boundary",
        },
        {
          ask: "Two runs on the same hosts, from different random starts, end with total within-cluster distances of <strong>180</strong> and <strong>214</strong>. Which do you keep, and what would five runs reporting 180, 214, 180, 243, 180 tell you?",
          hint: "There is one number the procedure is trying to make small. Use it, then read the pattern in the five.",
          solution: [
            "Keep the run that ended at 180. The total distance to centres is the quantity k-means is minimising, so a lower final value is a better arrangement of the same data.",
            "The loop always stops, but it stops at an arrangement no single round can improve, and which one that is depends entirely on where the markers happened to land. That is why different seeds give different answers from identical data.",
            "Across the five, 180 came up three times out of five and nothing beat it. Three independent starts agreeing is itself the evidence that 180 is the arrangement the data supports.",
            "This is why ten restarts is the standard default: it costs ten cheap runs and removes the luck.",
          ],
          answer: "Keep 180; three starts agreeing on it is the evidence",
        },
      ],
    },
    {
      concept: "Choosing k",
      worked: {
        ask: "Total within-cluster distance by k: <strong>1,000, 420, 180, 150, 132, 120</strong> for k = 1 to 6. Why can this column not be minimised to find k, and where is the bend?",
        solution: [
          "The column falls at every k, and it has to. Adding a pile can only ever let rows sit nearer a centre, and at k equal to the number of rows every row is its own centre and the total is 0.",
          "So minimising it always answers: as many piles as there are rows. That is not an answer.",
          "Instead read what each extra pile bought. From 1 to 2: 1000 - 420 = 580. From 2 to 3: 420 - 180 = 240.",
          "From 3 to 4: 180 - 150 = 30. From 4 to 5: 150 - 132 = 18. From 5 to 6: 132 - 120 = 12.",
          "The drops run 580, 240, 30, 18, 12. The third pile bought 240 and the fourth bought 30, eight times less. That sudden collapse is the bend.",
          "So k = 3, which is what the eye saw in the scatter before any of this was computed.",
        ],
        answer: "k = 3: the drops collapse from 240 to 30 after it",
      },
      practice: [
        {
          ask: "A different dataset gives <strong>800, 300, 120, 100, 90, 84</strong> for k = 1 to 6. Where is the bend?",
          hint: "Build the list of drops first. The bend is a statement about the drops, not about the totals.",
          solution: [
            "Drops: 800 - 300 = 500, then 300 - 120 = 180, then 120 - 100 = 20, then 100 - 90 = 10, then 90 - 84 = 6.",
            "So the drops are 500, 180, 20, 10, 6.",
            "The collapse is between the second and third drop: 180 down to 20.",
            "The third pile is the last one that bought anything, so k = 3 again.",
          ],
          answer: "k = 3",
        },
        {
          ask: "Someone proposes picking k by whichever value gives the lowest total distance, run over k from 1 to 500 on a dataset of 500 rows. What will they get?",
          hint: "Think about what happens at the very last value of k they try.",
          solution: [
            "At k = 500 every row has a centre of its own, sitting exactly on top of it.",
            "So every distance is 0 and the total is 0, which is the lowest value the quantity can take.",
            "They will get k = 500, which is the dataset itself with the rows renamed.",
            "The quantity being minimised has no opinion about k, so k has to come from somewhere else: the bend in the curve, a measure that penalises extra piles, or a reason outside the data for wanting a particular number.",
          ],
          answer: "k = 500, with a total distance of 0: the dataset back again",
        },
      ],
    },
    {
      concept: "Scale decides the answer",
      worked: {
        ask: "Three hosts, as (cores, bytes of memory). <strong>P</strong> = (2, 4,000,000,000). <strong>Q</strong> = (8, 4,000,000,000). <strong>R</strong> = (2, 4,000,001,000). Which of Q and R does k-means call closer to P?",
        solution: [
          "Squared distance adds the squared gap in every column, so do both columns for each pair.",
          "P to Q: the cores differ by 8 - 2 = 6 and the bytes not at all, so the distance is 6 x 6 = 36.",
          "P to R: the cores are identical and the bytes differ by 1000, so the distance is 1000 x 1000 = 1000000.",
          "36 is far less than 1,000,000, so k-means calls Q the closer host.",
          "Read what that means. Q has four times P's CPU and R differs by a single kilobyte of memory, and the procedure says the four-times-CPU host is the similar one.",
          "Nothing is wrong with the arithmetic. The memory column simply has larger numbers in it, so it decides the result on its own, and the clustering you get is a clustering by memory with the cores along for the ride.",
        ],
        answer: "Q, at 36 against 1,000,000: the byte column decides everything",
      },
      practice: [
        {
          ask: "Rescale both columns so that each runs from 0 to 1 across the values observed: cores from 2 to 8, memory across that 1,000-byte range. Now where do P, Q and R sit, and which is closer to P?",
          hint: "Rescaling puts the smallest observed value at 0 and the largest at 1 in each column separately.",
          solution: [
            "Cores run 2 to 8, so P and R sit at 0 and Q sits at 1.",
            "Memory runs across 1,000 bytes, so P and Q sit at 0 and R sits at 1.",
            "So P is at (0, 0), Q at (1, 0) and R at (0, 1).",
            "P to Q: 1 x 1 + 0 = 1. P to R: 0 + 1 x 1 = 1. They are now exactly equally far.",
            "The ranking flipped from a factor of nearly thirty thousand to a tie, and not one measurement changed. The first answer was a statement about bytes and cores as units, not about hosts.",
          ],
          answer: "P (0, 0), Q (1, 0), R (0, 1): both at distance 1, exactly tied",
        },
        {
          ask: "Your table has memory in bytes, CPU in cores, and request rate in requests per second. Which column decides the clustering before any rescaling, and what is the standard fix?",
          hint: "You do not need the data. You need to know which column has the largest numbers in it.",
          solution: [
            "Bytes, by an enormous margin. A gigabyte is about 1,000,000,000 while cores run to tens and request rates to thousands.",
            "Squaring widens the gap further, so the byte column carries essentially the whole of every distance and the other two contribute nothing measurable.",
            "The fix is to rescale every column before the first round, most often to zero mean and a spread of one, so that a step of CPU counts for as much as a step of memory.",
            "This is the single most common reason a clustering result looks arbitrary, and it is also why the same transform has to be fitted on the training rows alone and stored.",
          ],
          answer: "Memory in bytes; rescale every column to a common spread first",
        },
      ],
    },
    {
      concept: "What k-means assumes on your behalf",
      worked: {
        ask: "Nearest-centre assignment puts its boundary halfway between two centres and square to the line joining them. What shape does that force every pile to be?",
        solution: [
          "A row joins centre 1 exactly when it is nearer centre 1 than centre 2, and that condition carves the plane with one straight line.",
          "With more centres you get one straight line per pair, so every pile is the region cut out by several straight lines.",
          "A region bounded by straight cuts is convex: take two of its rows and the whole segment between them is in the pile too. In two columns it is roughly round, with no dents.",
          "So k-means holds an opinion about shape before it sees the data, and the opinion is not negotiable by any number of rounds or restarts.",
        ],
        answer: "Convex: roughly round, with no dents",
      },
      practice: [
        {
          ask: "Your data is two interleaved crescents, one curling inside the other. You run k-means with k = 2. What comes back?",
          hint: "A crescent is not convex. Ask what the algorithm is capable of returning at all.",
          solution: [
            "A crescent has a dent in it, so it is not convex, so no setting of two centres can produce it.",
            "What comes back is the plane cut by one straight line, with each crescent chopped in half and the halves mixed between the two piles.",
            "Every round will converge, the total distance will look respectable, and the answer will be confidently wrong. Nothing in the output says so.",
            "DBSCAN grows piles outward from crowded regions and finds shapes like these, at the price of needing a radius instead of a k, which is not obviously easier to choose.",
          ],
          answer: "Two halves cut by a straight line, with both crescents split between them",
        },
        {
          ask: "You run k-means with k = 4 on a table that is pure noise. What does it return, and how would you find out?",
          hint: "Ask what the procedure does when there is no structure, and then ask what you could do after the run that the run itself cannot.",
          solution: [
            "It returns four piles, with centres, with sizes, and with a total within-cluster distance, reported exactly as confidently as it reports real structure.",
            "It has no way to tell the difference: assign and move will always converge to something, because the procedure was never asked whether groups exist.",
            "So the check happens after the run. Look at what landed in each pile and try to name it. If the names are the real thing, they will be ordinary: idle, batch, serving.",
            "Then check the names still hold on next month's data. A pile you cannot name, or one whose membership reshuffles completely next month, was noise.",
          ],
          answer: "Four confident piles; you find out by naming them and rechecking next month",
        },
      ],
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
  practice: [
    {
      concept: "Variance explained",
      worked: {
        ask: "Six host metrics give components carrying <strong>61, 23, 9, 4, 2 and 1</strong> percent of the variance. How many components do you need to reach 90%?",
        solution: [
          "The shares are already sorted largest first, which is how PCA returns them, so just run a total down the list.",
          "One component: 61.",
          "Two: 61 + 23 = 84. Still short of 90.",
          "Three: 84 + 9 = 93. That clears it.",
          "So three of the six columns carry 93% of the variation, and the other three carry 7% between them.",
          "Check the whole list closes: 61 + 23 + 9 + 4 + 2 + 1 = 100.",
        ],
        answer: "Three components, reaching 93%",
      },
      practice: [
        {
          ask: "Same six components. How many do you need to reach <strong>95%</strong>?",
          hint: "You already have the running total at three. Carry on from there.",
          solution: [
            "Three components reach 93, which is short of 95.",
            "Four: 93 + 4 = 97. That clears it.",
            "So the fourth component costs a whole extra column of storage to buy 97 - 93 = 4 points of variance.",
            "Whether that is worth it is not a question PCA can answer. Train the downstream model both ways and look at the metric.",
          ],
          answer: "Four components, reaching 97%",
        },
        {
          ask: "A four-column table gives eigenvalues <strong>12, 6, 1, 1</strong>. What share does the first direction carry, and the first two together?",
          hint: "These are eigenvalues, not percentages. Divide each by the total before comparing anything.",
          solution: [
            "Total: 12 + 6 + 1 + 1 = 20.",
            "First: 12 / 20 = 0.6, which is 60%.",
            "First two: (12 + 6) / 20 = 18 / 20 = 0.9, which is 90%.",
            "So two of the four columns carry nine tenths of the variation, and the other two carry 1 / 20 = 0.05 each.",
          ],
          answer: "60% for the first, 90% for the first two",
        },
        {
          ask: "A ten-column table comes back with all ten eigenvalues equal. What share does each carry, and what can PCA buy you here?",
          hint: "Equal eigenvalues means no direction is special. Ask what the ranking is then ranking.",
          solution: [
            "Ten equal shares of the total, so each is 1 / 10 = 0.1, which is 10%.",
            "Keep the first five and you keep 5 x 0.1 = 0.5, which is exactly half the variance. Keeping any five would have done the same.",
            "PCA works by there being a few directions that carry much more than the rest. Here there are none, so the ranking is arbitrary and every cut is an even trade of columns for variance.",
            "Nothing to compress. The honest answer is to keep all ten, or to go and find a reason outside the variance for dropping some.",
          ],
          answer: "10% each, and nothing to compress",
        },
      ],
    },
    {
      concept: "Covariance by hand",
      worked: {
        ask: "Two centred columns, measured on the same five hosts. <strong>x = -2, -1, 0, 1, 2</strong> and <strong>y = -4, -2, 0, 2, 4</strong>. Find both variances, the covariance, and the correlation.",
        solution: [
          "Both columns already average zero, which is what centred means, so there is nothing to subtract before squaring.",
          "Variance of x: square each and average. 4 + 1 + 0 + 1 + 4 = 10, and 10 / 5 = 2.",
          "Variance of y: 16 + 4 + 0 + 4 + 16 = 40, and 40 / 5 = 8.",
          "Covariance: multiply the pairs and average. The products are 8, 2, 0, 2 and 8.",
          "Sum: 8 + 2 + 0 + 2 + 8 = 20, and 20 / 5 = 4.",
          "Correlation divides the covariance by the square root of the two variances multiplied: 2 x 8 = 16, and the square root of 16 is 4.",
          "So the correlation is 4 / 4 = 1. Perfect, which it had to be: every y is exactly twice its x, so the second column is computable from the first and carries no new information at all.",
        ],
        answer: "Variances 2 and 8, covariance 4, correlation 1",
      },
      practice: [
        {
          ask: "Same <strong>x = -2, -1, 0, 1, 2</strong>, but now <strong>y = 2, 1, 0, -1, -2</strong>. Find the variance of y, the covariance and the correlation.",
          hint: "The squares are the same as before. The products are not.",
          solution: [
            "Variance of y: 4 + 1 + 0 + 1 + 4 = 10, and 10 / 5 = 2.",
            "Products of the pairs: -4, -1, 0, -1, -4.",
            "Sum: -4 - 1 + 0 - 1 - 4 = -10, and -10 / 5 = -2. That is the covariance.",
            "Correlation: 2 x 2 = 4, whose square root is 2, so the correlation is -2 / 2 = -1.",
            "Perfectly correlated again, just in the opposite direction. PCA treats this exactly like the first case: one direction carries everything, and the sign makes no difference to how much can be compressed away.",
          ],
          answer: "Variance 2, covariance -2, correlation -1",
        },
        {
          ask: "Same <strong>x</strong>, and now <strong>y = -1, 2, 0, -2, 1</strong>. Find the covariance, and say what PCA would find here.",
          hint: "Work the five products out one at a time and keep the signs. The answer is tidier than it looks.",
          solution: [
            "Products, in order: (-2) x (-1) = 2, (-1) x 2 = -2, 0 x 0 = 0, 1 x (-2) = -2, 2 x 1 = 2.",
            "Sum: 2 - 2 + 0 - 2 + 2 = 0, so the covariance is 0 / 5 = 0.",
            "Variance of y: 1 + 4 + 0 + 4 + 1 = 10, and 10 / 5 = 2, the same as x.",
            "Zero covariance means the two columns vary independently, so there is nothing to rotate onto: the original axes already are the principal directions.",
            "And here the two variances are equal as well, so neither direction even ranks above the other. PCA would return the columns essentially as they came, and dropping either would cost a straight half of the variance.",
          ],
          answer: "Covariance 0: the original columns are already the principal directions",
        },
      ],
    },
    {
      concept: "Projecting, and what it costs",
      worked: {
        ask: "A million embeddings of <strong>768</strong> dimensions in 4-byte floats. How much memory, and what does cutting to <strong>64</strong> dimensions buy?",
        solution: [
          "Memory is rows times columns times bytes per number: 1000000 x 768 x 4 = 3072000000 bytes.",
          "A megabyte here is a million bytes, so that is 3072 MB, a little over 3 GB. It does not fit comfortably on a machine you already have.",
          "At 64 dimensions: 1000000 x 64 x 4 = 256000000 bytes, which is 256 MB. It does.",
          "The reduction factor: 768 / 64 = 12.",
          "Every distance computation gets twelve times cheaper at the same moment, because a distance reads every surviving column once, and the survivors come out uncorrelated, which several downstream models prefer.",
        ],
        answer: "3,072 MB down to 256 MB, a factor of 12",
      },
      practice: [
        {
          ask: "Cut the same million embeddings to <strong>128</strong> dimensions instead. How much memory, and what reduction factor?",
          hint: "Same two calculations as the worked example, with one number changed.",
          solution: [
            "Memory: 1000000 x 128 x 4 = 512000000 bytes, which is 512 MB.",
            "Reduction: 768 / 128 = 6.",
            "Half the saving of the 64-dimension cut, and it will keep more of the variance. Which to take is decided by training the downstream model on both and comparing the metric, not by the memory number.",
          ],
          answer: "512 MB, a factor of 6",
        },
        {
          ask: "You keep one component, along the unit direction <strong>[0.6, 0.8]</strong>. How much of the row <strong>[3, 4]</strong> survives, and how much of <strong>[4, -3]</strong>?",
          hint: "How far a row sits along a unit direction is the sum of the pairwise products. Then compare that against how long the row was.",
          solution: [
            "First check the direction is a unit one: 0.6 x 0.6 + 0.8 x 0.8 = 0.36 + 0.64 = 1. Its length is the square root of 1, which is 1.",
            "Row [3, 4] along it: 3 x 0.6 + 4 x 0.8 = 1.8 + 3.2 = 5.",
            "The row's own length: 3 x 3 + 4 x 4 = 9 + 16 = 25, whose square root is 5.",
            "The two are equal, so this row lies exactly along the kept direction and nothing is lost. It rebuilds as 5 x 0.6 = 3 and 5 x 0.8 = 4, which is where it started.",
            "Row [4, -3] along it: 4 x 0.6 + (-3) x 0.8 = 2.4 - 2.4 = 0.",
            "Zero. This row is entirely perpendicular to the kept direction, so keeping one component reconstructs it as [0, 0] and every bit of it is gone. Same projection, same two columns, and two rows treated completely differently.",
          ],
          answer:
            "[3, 4] survives intact at 5 along the direction; [4, -3] projects to 0 and is lost",
        },
        {
          ask: "The thing separating your two classes lives entirely in the direction carrying <strong>2%</strong> of the variance. You cut to one component. What happens, and what warning do you get?",
          hint: "PCA ranks directions by one quantity. Ask whether that quantity is the one your task cares about.",
          solution: [
            "PCA keeps the directions with the most variance, so a direction holding 2% is one of the first things it throws away.",
            "The surviving component is the one with 98% of the variance, and the two classes sit on top of each other along it. The classifier downstream now has nothing to separate them with.",
            "The warning you get is none. The reduction reports 98% of variance retained, which is true, and the accuracy drop arrives later with nothing attached to explain it.",
            "Variance is not usefulness. Train the downstream model on the full features and on the reduced ones: if the metric holds, the reduction was free, and if it drops, the variance ranking disagreed with your task.",
          ],
          answer:
            "The signal is discarded first, and nothing warns you: 98% of variance was retained",
        },
      ],
    },
  ],
};
