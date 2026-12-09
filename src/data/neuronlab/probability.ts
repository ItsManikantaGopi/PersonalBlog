import type { Lesson } from "./types";

const normal = (mean: number, sd: number) => (x: number) =>
  Math.exp(-((x - mean) * (x - mean)) / (2 * sd * sd)) / (sd * Math.sqrt(2 * Math.PI));

export const randomVariables: Lesson = {
  id: "random-variables",
  title: "Random Variables",
  summary: "A number you do not know yet, and the chart that says what it might be.",
  steps: [
    {
      label: "A number you do not know yet",
      kind: "Concept",
      body: [
        "Hold a die. Before you throw it the result is not a number you can name, and it is not a mystery either: six faces, none of them favoured.",
        "That is a <strong>random variable</strong>: a known list of possible values with a known weight on each.",
        "The chart is the whole of it. There is nothing else to know about the throw.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "1", value: 0.167 },
          { label: "2", value: 0.167 },
          { label: "3", value: 0.167 },
          { label: "4", value: 0.167 },
          { label: "5", value: 0.167 },
          { label: "6", value: 0.167 },
        ],
        yMax: 0.4,
        yLabel: "probability",
      },
      facts: {
        rows: [
          ["Possible values", "1, 2, 3, 4, 5, 6"],
          ["Weight on each", "1/6 = 0.1667"],
        ],
      },
    },
    {
      label: "Someone has to pick the number",
      kind: "Step",
      body: [
        "A coin has no number printed on it. It lands heads or tails, and you decide what each face is worth.",
        "Score heads as 1 and tails as 0 and the average is 0.5. Score heads as 100 and the average is 50. The coin did not change. The scoring did.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "tails = 0", value: 0.5 },
          { label: "heads = 1", value: 0.5 },
        ],
        yMax: 0.8,
        yLabel: "probability",
      },
    },
    {
      label: "Two coins",
      kind: "Step",
      body: [
        "Flip two coins and count the heads. Four sequences are equally likely: TT, TH, HT, HH.",
        "One of them gives zero heads, two give one head, one gives two. Equally likely sequences, unequal counts.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "0 heads", value: 0.25 },
          { label: "1 head", value: 0.5 },
          { label: "2 heads", value: 0.25 },
        ],
        yMax: 0.7,
        yLabel: "probability",
      },
      facts: {
        rows: [
          ["TT", "0 heads"],
          ["TH, HT", "1 head"],
          ["HH", "2 heads"],
        ],
      },
    },
    {
      label: "The bars add to 1",
      kind: "Result",
      body: [
        "Bend both coins so each lands heads 6 times in 10. The bars move: 0.16, 0.48, 0.36. They still add to 1.",
        "Probability is a fixed amount of stuff spread over the possible values. Giving more to one value takes it from another, and no bending of any coin gets you more than 1 to spread.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "0 heads", value: 0.16 },
          { label: "1 head", value: 0.48 },
          { label: "2 heads", value: 0.36 },
        ],
        yMax: 0.7,
        yLabel: "probability",
      },
      facts: {
        rows: [
          ["0 heads", "0.4 x 0.4 = 0.16"],
          ["1 head", "2 x 0.6 x 0.4 = 0.48"],
          ["2 heads", "0.6 x 0.6 = 0.36"],
        ],
      },
      note: {
        title: "Two rules, and that is all",
        text: "Every weight is at least zero, and the weights add to 1. Anything satisfying those two conditions is a legitimate distribution.",
      },
    },
    {
      label: "When there is nothing to count",
      kind: "Variation",
      body: [
        "Time a page load and you get a random variable with no list of faces. It can be 103 ms, or 103.4, or 103.41.",
        "No bar can stand on a single value, because the chance of landing on exactly 103.400000 ms is zero. Probability lives in the shaded region instead: the chance of landing between two numbers.",
      ],
      state: {
        kind: "graph",
        f: normal(0, 1),
        domain: [-4, 4],
        yRange: [0, 0.5],
        area: [-1, 1],
        xLabel: "value",
        yLabel: "density",
      },
      facts: {
        rows: [
          ["P(exactly 0)", "0"],
          ["P(between -1 and 1)", "0.683"],
          ["Total area", "1"],
        ],
      },
    },
    {
      label: "One throw is not the chart",
      kind: "Limit",
      body: [
        "Sixty actual throws of a fair die. The flat chart from the first step predicts ten of each. Not one face came out at ten.",
        "The distribution describes the generator, not the sample. Confusing the two is the most common mistake in applied statistics, and it survives into machine learning as reading too much into a single evaluation run.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "1", value: 7 },
          { label: "2", value: 12 },
          { label: "3", value: 9 },
          { label: "4", value: 14 },
          { label: "5", value: 8 },
          { label: "6", value: 10 },
        ],
        yMax: 18,
        yLabel: "throws out of 60",
        rule: { at: 10, label: "expected 10" },
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "A language model does not output a word. It outputs a random variable over the whole vocabulary, often 50,000 values wide, and something downstream draws from it.",
        "Every quantity in training is one too: the loss on a batch, the gradient, the activation at a neuron. Values you do not know in advance, with weights you can reason about.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "Paris", value: 0.72 },
          { label: "located", value: 0.11 },
          { label: "the", value: 0.07 },
          { label: "a", value: 0.06 },
          { label: "home", value: 0.04 },
        ],
        yMax: 0.9,
        yLabel: "probability of next token",
      },
    },
  ],
};

export const distributions: Lesson = {
  id: "distributions",
  title: "Distributions",
  summary: "The shapes probability mass takes, and the handful worth recognising on sight.",
  steps: [
    {
      label: "Flat",
      kind: "Concept",
      body: [
        "A fair die spreads its weight evenly: six faces, 1/6 each. This is the <strong>uniform</strong> distribution, and it is the shape of knowing nothing.",
        "Flat is not the same as saying nothing. It is a strong claim: face 6 is exactly as likely as face 1, and a die with a chip in it would prove it wrong.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "1", value: 0.167 },
          { label: "2", value: 0.167 },
          { label: "3", value: 0.167 },
          { label: "4", value: 0.167 },
          { label: "5", value: 0.167 },
          { label: "6", value: 0.167 },
        ],
        yMax: 0.6,
        yLabel: "probability",
      },
    },
    {
      label: "Loaded",
      kind: "Variation",
      body: [
        "Drill lead into the 1 face and the die stops being fair. Say it now lands on 6 half the time, and on each other face a tenth of the time.",
        "0.1 five times plus 0.5 is 1. Any list of non-negative numbers adding to 1 is a distribution, however lopsided it looks.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "1", value: 0.1 },
          { label: "2", value: 0.1 },
          { label: "3", value: 0.1 },
          { label: "4", value: 0.1 },
          { label: "5", value: 0.1 },
          { label: "6", value: 0.5 },
        ],
        yMax: 0.6,
        yLabel: "probability",
      },
    },
    {
      label: "One yes-or-no",
      kind: "Concept",
      body: [
        "Plenty of things have exactly two outcomes. A part coming off a line passes or fails; an email is spam or it is not.",
        "One number fixes the whole chart: the probability of the yes. That is the <strong>Bernoulli</strong> distribution, and a classifier sorting things into two bins outputs one per item.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "not spam", value: 0.3 },
          { label: "spam", value: 0.7 },
        ],
        yMax: 1,
        yLabel: "probability",
      },
      facts: {
        rows: [
          ["Parameter p", "0.7"],
          ["P(spam)", "0.7"],
          ["P(not spam)", "0.3"],
        ],
      },
    },
    {
      label: "Count the yeses",
      kind: "Step",
      body: [
        "Repeat a yes-or-no ten times and count the yeses. Ten flips of a fair coin give this, and it is already a hump rather than a flat line.",
        "Five heads is the most likely single count at 0.246, and it still happens less than a quarter of the time. Ten heads happens about once in a thousand runs.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "0", value: 0.001 },
          { label: "1", value: 0.01 },
          { label: "2", value: 0.044 },
          { label: "3", value: 0.117 },
          { label: "4", value: 0.205 },
          { label: "5", value: 0.246 },
          { label: "6", value: 0.205 },
          { label: "7", value: 0.117 },
          { label: "8", value: 0.044 },
          { label: "9", value: 0.01 },
          { label: "10", value: 0.001 },
        ],
        yMax: 0.32,
        yLabel: "probability of this many heads",
      },
      facts: {
        rows: [
          ["P(exactly 5)", "252/1024 = 0.246"],
          ["P(4, 5 or 6)", "0.656"],
          ["P(0 or 10)", "0.002"],
        ],
      },
    },
    {
      label: "The hump becomes a curve",
      kind: "Variation",
      body: [
        "Add more flips and the bars get thinner and more numerous until counting them stops being the point. The outline left behind is the bell curve.",
        "It shows up whenever many small independent effects add together, which is why measurement error, test scores and batch-average losses all wear roughly this shape.",
      ],
      state: {
        kind: "graph",
        f: normal(0, 1),
        domain: [-4, 4],
        yRange: [0, 0.5],
        xLabel: "value",
        yLabel: "density",
      },
      note: {
        title: "Height is not probability",
        text: "The curve peaks at 0.399, which is not the probability of anything. Only areas under it are probabilities, and the whole area is 1.",
      },
    },
    {
      label: "Area is the answer",
      kind: "Result",
      body: [
        "The shaded band runs two standard deviations either side of the middle, and holds 0.954 of the area. Pull it in to one deviation and it holds 0.683.",
        "A standard deviation is the curve's own unit of width, set in the next lesson. Those two numbers are worth memorising: about two thirds of the weight sits within one deviation, almost all of it within two.",
      ],
      state: {
        kind: "graph",
        f: normal(0, 1),
        domain: [-4, 4],
        yRange: [0, 0.5],
        area: [-2, 2],
        xLabel: "standard deviations",
        yLabel: "density",
      },
      facts: {
        rows: [
          ["Within 1 sd", "0.683"],
          ["Within 2 sd", "0.954"],
          ["Within 3 sd", "0.997"],
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "The last layer of a classifier produces arbitrary numbers, positive or negative, that add to nothing in particular. Softmax raises each to a power of e and divides by the total.",
        "That forces them to be non-negative and to add to 1. It is the entire job of softmax: turn a list of scores into a distribution, so the rest of probability applies to the output.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "cat", value: 0.52 },
          { label: "dog", value: 0.21 },
          { label: "fox", value: 0.13 },
          { label: "owl", value: 0.09 },
          { label: "bat", value: 0.05 },
        ],
        yMax: 0.7,
        yLabel: "softmax output",
      },
    },
  ],
};

export const expectation: Lesson = {
  id: "expectation",
  title: "Expectation & Variance",
  summary: "Where a distribution sits, and how far it strays from there.",
  steps: [
    {
      label: "The average of what happened",
      kind: "Concept",
      body: [
        "Six page loads took 80, 95, 100, 110, 120 and 155 milliseconds. Add them and divide by six: 660 over 6 is 110.",
        "The dashed line is that average. No single load took 110 ms. The mean summarises the set; it does not have to be a member of it.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "1", value: 80 },
          { label: "2", value: 95 },
          { label: "3", value: 100 },
          { label: "4", value: 110 },
          { label: "5", value: 120 },
          { label: "6", value: 155 },
        ],
        yMax: 180,
        yLabel: "page load, ms",
        rule: { at: 110, label: "mean 110 ms" },
      },
    },
    {
      label: "The average of what will happen",
      kind: "Concept",
      body: [
        "Now do it for a die you have not thrown yet. The faces are 1 to 6 and each carries the same weight, so the average is 21 over 6, which is 3.5.",
        "That is the <strong>expectation</strong>: every value multiplied by its weight, all added up. Throw the die a thousand times and the running average walks towards this line.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "1", value: 1 },
          { label: "2", value: 2 },
          { label: "3", value: 3 },
          { label: "4", value: 4 },
          { label: "5", value: 5 },
          { label: "6", value: 6 },
        ],
        yMax: 7,
        yLabel: "face value",
        rule: { at: 3.5, label: "E[X] = 3.5" },
      },
      note: {
        title: "An impossible average",
        text: "A die never shows 3.5. The expectation is where the weights balance, and the balance point need not be a value the variable can take.",
      },
    },
    {
      label: "Uneven weights",
      kind: "Step",
      body: [
        "Swap in the loaded die: a tenth each on faces 1 to 5, and a half on face 6. The faces are unchanged, so the bars are unchanged. Only the weights moved.",
        "0.1 x (1+2+3+4+5) is 1.5, and 0.5 x 6 is 3. Watch the line climb to 4.5, dragged up a full point by the one heavy face.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "1", value: 1 },
          { label: "2", value: 2 },
          { label: "3", value: 3 },
          { label: "4", value: 4 },
          { label: "5", value: 5 },
          { label: "6", value: 6 },
        ],
        yMax: 7,
        yLabel: "face value",
        rule: { at: 4.5, label: "E[X] = 4.5" },
      },
      facts: {
        rows: [
          ["Faces 1-5", "0.1 x 15 = 1.5"],
          ["Face 6", "0.5 x 6 = 3.0"],
          ["E[X]", "4.5"],
        ],
      },
    },
    {
      label: "Same mean, tight",
      kind: "Step",
      body: [
        "Courier A delivers in 1 to 5 days, with weights 0.05, 0.2, 0.5, 0.2, 0.05. Its expectation is exactly 3 days.",
        "Half the weight sits on day 3 and the tails are thin. Order from this one and you will almost always get your parcel close to day 3.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "1 day", value: 0.05 },
          { label: "2 days", value: 0.2 },
          { label: "3 days", value: 0.5 },
          { label: "4 days", value: 0.2 },
          { label: "5 days", value: 0.05 },
        ],
        yMax: 0.6,
        yLabel: "probability",
      },
      facts: {
        rows: [
          ["E[X]", "3.0 days"],
          ["Variance", "0.8"],
          ["Standard deviation", "0.89"],
        ],
      },
    },
    {
      label: "Same mean, wide",
      kind: "Step",
      body: [
        "Courier B, same five days, weights 0.3, 0.1, 0.2, 0.1, 0.3. The expectation is still exactly 3 days.",
        "The average has not moved and the picture is unrecognisable. Most of the weight now sits at the extremes, so day 3 is the unusual outcome. Both couriers quote you three days.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "1 day", value: 0.3 },
          { label: "2 days", value: 0.1 },
          { label: "3 days", value: 0.2 },
          { label: "4 days", value: 0.1 },
          { label: "5 days", value: 0.3 },
        ],
        yMax: 0.6,
        yLabel: "probability",
      },
      facts: {
        rows: [
          ["E[X]", "3.0 days"],
          ["Variance", "2.6"],
          ["Standard deviation", "1.61"],
        ],
      },
    },
    {
      label: "Measuring the spread",
      kind: "Result",
      body: [
        "Take each value's distance from the mean, square it, and average those with the same weights. That is the <strong>variance</strong>: 0.8 for courier A, 2.6 for courier B.",
        "Squaring is what makes a delivery two days out count four times as much as one day out. The square root puts you back in days and is called the standard deviation: 0.89 against 1.61.",
      ],
      state: {
        kind: "graph",
        f: normal(0, 0.89),
        g: normal(0, 1.61),
        domain: [-5, 5],
        yRange: [0, 0.55],
        xLabel: "days from the mean",
        yLabel: "density",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Training loss is an expectation over the data distribution, and you never get to compute it. You compute the average over one batch, which is an estimate of it.",
        "Eight batch losses from one unchanged model: they range from 2.05 to 2.55 around a true value of 2.30. Larger batches shrink that spread, which is the whole argument for them.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "b1", value: 2.41 },
          { label: "b2", value: 2.1 },
          { label: "b3", value: 2.55 },
          { label: "b4", value: 2.22 },
          { label: "b5", value: 2.38 },
          { label: "b6", value: 2.05 },
          { label: "b7", value: 2.49 },
          { label: "b8", value: 2.2 },
        ],
        yMax: 3,
        yLabel: "batch loss",
        rule: { at: 2.3, label: "E[loss] = 2.30" },
      },
    },
  ],
};

export const conditional: Lesson = {
  id: "conditional-probability",
  title: "Conditional Probability",
  summary: "Evidence rules outcomes out, and what is left is rescaled to fill the gap.",
  steps: [
    {
      label: "Before anything is known",
      kind: "Concept",
      body: [
        "A die has been thrown behind a screen. Six faces, 1/6 each, and you cannot see the result.",
        "This chart is your belief about the hidden number. Everything that follows is this chart being edited.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "1", value: 0.167 },
          { label: "2", value: 0.167 },
          { label: "3", value: 0.167 },
          { label: "4", value: 0.167 },
          { label: "5", value: 0.167 },
          { label: "6", value: 0.167 },
        ],
        yMax: 0.6,
        yLabel: "probability",
      },
    },
    {
      label: "Someone tells you something",
      kind: "Step",
      body: [
        "The thrower says the face is at least 5. Four of the six outcomes are now impossible and go grey.",
        "The survivors keep their relative weights: 5 and 6 were equally likely before, so they are equally likely now. Together they carried 2/6, which is 0.333.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "1", value: 0.167, muted: true },
          { label: "2", value: 0.167, muted: true },
          { label: "3", value: 0.167, muted: true },
          { label: "4", value: 0.167, muted: true },
          { label: "5", value: 0.167 },
          { label: "6", value: 0.167 },
        ],
        yMax: 0.6,
        yLabel: "probability",
      },
    },
    {
      label: "Fill the gap",
      kind: "Step",
      body: [
        "A distribution has to add to 1, and the survivors add to 0.333. So divide each of them by 0.333.",
        "One sixth divided by two sixths is one half. Both bars rise to 0.5 and the chart is a distribution again.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "1", value: 0, muted: true },
          { label: "2", value: 0, muted: true },
          { label: "3", value: 0, muted: true },
          { label: "4", value: 0, muted: true },
          { label: "5", value: 0.5 },
          { label: "6", value: 0.5 },
        ],
        yMax: 0.6,
        yLabel: "probability given the face is at least 5",
      },
      facts: {
        rows: [
          ["P(5)", "0.167"],
          ["P(at least 5)", "0.333"],
          ["P(5 | at least 5)", "0.167 / 0.333 = 0.5"],
        ],
      },
    },
    {
      label: "The rule, written down",
      kind: "Concept",
      body: [
        "Those two moves are the whole of <strong>conditional probability</strong>: keep the outcomes the evidence allows, then divide by how much weight they held.",
        "In symbols, P(A given B) = P(A and B) / P(B). The division is the content. Ruling things out is the easy half; remembering to rescale is the half people drop.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "1", value: 0, muted: true },
          { label: "2", value: 0, muted: true },
          { label: "3", value: 0, muted: true },
          { label: "4", value: 0, muted: true },
          { label: "5", value: 0.5 },
          { label: "6", value: 0.5 },
        ],
        yMax: 0.6,
        yLabel: "probability given the face is at least 5",
      },
    },
    {
      label: "Uneven survivors",
      kind: "Step",
      body: [
        "Same two moves on a chart that was never flat. A grammar rule forbids two of these five words.",
        "The three left standing held 0.40, 0.20 and 0.10, which is 0.70 between them.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "the", value: 0.4 },
          { label: "an", value: 0.25, muted: true },
          { label: "my", value: 0.2 },
          { label: "its", value: 0.1 },
          { label: "our", value: 0.05, muted: true },
        ],
        yMax: 0.6,
        yLabel: "probability of next word",
      },
    },
    {
      label: "Rescaled",
      kind: "Result",
      body: [
        "Divide each survivor by 0.70. The three become 0.571, 0.286 and 0.143, and those add to 1.",
        "'the' was four times as likely as 'its' before the constraint and it is four times as likely after. Conditioning moved the levels, not the ratios.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "the", value: 0.571 },
          { label: "an", value: 0, muted: true },
          { label: "my", value: 0.286 },
          { label: "its", value: 0.143 },
          { label: "our", value: 0, muted: true },
        ],
        yMax: 0.7,
        yLabel: "probability after the constraint",
      },
      facts: {
        rows: [
          ["0.40 / 0.70", "0.571"],
          ["0.20 / 0.70", "0.286"],
          ["0.10 / 0.70", "0.143"],
        ],
      },
    },
    {
      label: "Evidence that changes nothing",
      kind: "Limit",
      body: [
        "Throw two dice. You are told the first one came up 6. Here is the chart for the second die, after the news.",
        "It is the chart from before the news. When conditioning leaves a distribution unchanged, the two events are <strong>independent</strong>, and that is the definition rather than a consequence of one.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "1", value: 0.167 },
          { label: "2", value: 0.167 },
          { label: "3", value: 0.167 },
          { label: "4", value: 0.167 },
          { label: "5", value: 0.167 },
          { label: "6", value: 0.167 },
        ],
        yMax: 0.6,
        yLabel: "probability for the second die",
      },
      note: {
        title: "Rarer than it looks",
        text: "Independence is an assumption, and in real data it is usually false. Consecutive log lines, neighbouring pixels and repeated measurements on one user are all correlated.",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "A language model computes exactly one thing: the distribution of the next token given everything before it. The prompt is the condition.",
        "Unconditioned, the word 'Paris' is rare in English text. Conditioned on 'The capital of France is', it carries 0.72. Prompting is the act of choosing what to condition on.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "Paris", value: 0.72 },
          { label: "located", value: 0.11 },
          { label: "the", value: 0.07 },
          { label: "a", value: 0.06 },
          { label: "home", value: 0.04 },
        ],
        yMax: 0.9,
        yLabel: "P(next token | prompt)",
      },
    },
  ],
};

export const bayes: Lesson = {
  id: "bayes-rule",
  title: "Bayes' Rule",
  summary:
    "One worked medical test, where a 99% accurate result still means you are probably fine.",
  steps: [
    {
      label: "An accurate test",
      kind: "Concept",
      body: [
        "A screening test for a disease. Of every 100 people who have it, the test flags 99. Of every 100 who do not, it raises a false alarm in 5.",
        "By any ordinary standard this is a good test. Hold on to both numbers.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "flags the sick", value: 0.99, role: "good" },
          { label: "false alarm", value: 0.05, role: "bad" },
        ],
        yMax: 1.1,
        yLabel: "chance of a positive result",
      },
    },
    {
      label: "Who gets screened",
      kind: "Step",
      body: [
        "Screen 10,000 people. The disease affects 1 person in 100, so about 100 of them have it and 9,900 do not.",
        "That split is a fact about the crowd, not about the test. It is called the <strong>base rate</strong>, and it is the number everybody drops.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "have it", value: 100 },
          { label: "do not", value: 9900 },
        ],
        yMax: 11000,
        yLabel: "people out of 10,000",
      },
    },
    {
      label: "The 100 who have it",
      kind: "Step",
      body: [
        "Run the test on those 100. It flags 99 of them and misses 1.",
        "Those 99 are what the screen exists for.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "flagged", value: 99, role: "good" },
          { label: "missed", value: 1, role: "bad" },
        ],
        yMax: 120,
        yLabel: "of the 100 who have the disease",
      },
    },
    {
      label: "The 9,900 who do not",
      kind: "Step",
      body: [
        "Run the same test on the other 9,900. Five in every hundred come back positive anyway: 5% of 9,900 is 495.",
        "Against a group that size, 495 is a sliver. It is also nearly five times the number of people in the whole screen who actually have the disease.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "cleared", value: 9405, muted: true },
          { label: "false alarm", value: 495, role: "bad" },
        ],
        yMax: 11000,
        yLabel: "of the 9,900 who do not",
      },
    },
    {
      label: "Count the positives",
      kind: "Result",
      body: [
        "Put every positive result in one pile: 99 from sick people, 495 from healthy ones, 594 in all. Same 495 as the last step, on a scale that fits it.",
        "Pick one of those 594 at random and the chance that person is really sick is 99 / 594, which is exactly 1/6.",
        "A test that catches 99 of every 100 sick people, and a positive result still leaves five to one that you are fine.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "really sick", value: 99, role: "good" },
          { label: "false alarm", value: 495, role: "bad" },
        ],
        yMax: 600,
        yLabel: "positive results out of 594",
      },
      facts: {
        rows: [
          ["True positives", "100 x 0.99 = 99"],
          ["False positives", "9900 x 0.05 = 495"],
          ["All positives", "594"],
          ["P(sick | positive)", "99 / 594 = 0.167"],
        ],
      },
    },
    {
      label: "The same thing in symbols",
      kind: "Concept",
      body: [
        "Take the base rate, multiply by how likely the evidence was if the hypothesis holds, divide by how likely the evidence was at all. That is <strong>Bayes' rule</strong>.",
        "0.01 x 0.99 is 0.0099. A positive happens at all with chance 0.0099 + 0.0495 = 0.0594. Dividing gives 0.167, the answer the headcount already gave.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "before the test", value: 0.01, role: "compare" },
          { label: "after a positive", value: 0.167, role: "subject" },
        ],
        yMax: 0.25,
        yLabel: "P(sick)",
      },
      note: {
        title: "The update was large",
        text: "0.01 to 0.167 is a factor of nearly 17. The evidence was strong; the base rate was simply much stronger, and both facts are in the answer.",
      },
    },
    {
      label: "Test again",
      kind: "Variation",
      body: [
        "Run a second, independent test on the same person. Your belief after the first test, 0.167, is the base rate going into the second.",
        "0.167 x 0.99 is 0.165, and 0.833 x 0.05 is 0.042. Dividing 0.165 by 0.207 gives 0.798. Two positives and the odds have flipped.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "no test", value: 0.01 },
          { label: "one positive", value: 0.167 },
          { label: "two positives", value: 0.798, role: "subject" },
        ],
        yMax: 1,
        yLabel: "P(sick)",
      },
      facts: {
        rows: [
          ["Prior", "0.167"],
          ["Sick and positive", "0.165"],
          ["Healthy and positive", "0.042"],
          ["Posterior", "0.165 / 0.207 = 0.798"],
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Hold the test fixed and change only how common the disease is. At a base rate of 0.1% a positive means 1.9%; at 1% it means 16.7%; at 10% it means 68.8%.",
        "This is what happens to a fraud detector or an anomaly alarm. A classifier that catches almost everything, with a 5% false alarm rate, still drowns its operators when the thing it hunts is rare, and no amount of tuning the model changes the base rate.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "0.1%", value: 0.019 },
          { label: "1%", value: 0.167 },
          { label: "10%", value: 0.688 },
        ],
        yMax: 1,
        yLabel: "P(sick | positive)",
      },
    },
  ],
};

export const maximumLikelihood: Lesson = {
  id: "maximum-likelihood",
  title: "Maximum Likelihood",
  summary: "Pick the parameter that makes the data you actually saw least surprising.",
  steps: [
    {
      label: "A coin you did not make",
      kind: "Concept",
      body: [
        "Someone hands you a bent coin. How often it lands heads is unknown. Call that number p and think of it as a dial that could sit anywhere from 0 to 1.",
        "You flip it ten times and get seven heads. The data is fixed now. The dial is the only thing still free.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "heads", value: 7 },
          { label: "tails", value: 3 },
        ],
        yMax: 10,
        yLabel: "out of 10 flips",
      },
    },
    {
      label: "Score a setting",
      kind: "Step",
      body: [
        "Put the dial somewhere and ask one question: if that were the truth, how probable would this exact run of flips be?",
        "At p = 0.5 the answer is 0.5 to the tenth, 0.00098. At p = 0.7 it is 0.7 to the seventh times 0.3 cubed, 0.00222. The second setting makes the run you actually saw about 2.3 times more probable.",
        "That score is the <strong>likelihood</strong>. It is a function of the dial, not of the data.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "p = 0.3", value: 0.08 },
          { label: "p = 0.5", value: 0.98 },
          { label: "p = 0.7", value: 2.22 },
          { label: "p = 0.9", value: 0.48 },
        ],
        yMax: 2.8,
        yLabel: "likelihood x 1000",
      },
      note: {
        title: "Not a distribution",
        text: "These four bars do not add to 1 and are not meant to. The likelihood is a score for each parameter, not a probability of the parameter.",
      },
    },
    {
      label: "Grade every setting at once",
      kind: "Step",
      body: [
        "Sweep the dial across its whole range instead of testing four spots. The curve is the likelihood of seven heads in ten flips, for every possible bias.",
        "It is zero at both ends, which is right: a coin that never lands heads cannot produce seven of them, and neither can one that never lands tails.",
      ],
      state: {
        kind: "graph",
        f: (p: number) => Math.pow(p, 7) * Math.pow(1 - p, 3),
        domain: [0, 1],
        yRange: [0, 0.0026],
        points: [{ x: 0.7, label: "peak at p = 0.7" }],
        xLabel: "p",
        yLabel: "likelihood",
      },
    },
    {
      label: "Take the top",
      kind: "Result",
      body: [
        "The peak sits at p = 0.7, which is 7 divided by 10. The estimate is just the fraction of heads you saw.",
        "That is the <strong>maximum likelihood estimate</strong>. For simple models the answer turns out to be the obvious summary of the data; the machinery exists to tell you what the obvious summary is when the model is not simple.",
      ],
      state: {
        kind: "graph",
        f: (p: number) => Math.pow(p, 7) * Math.pow(1 - p, 3),
        domain: [0, 1],
        yRange: [0, 0.0026],
        points: [{ x: 0.7, label: "p = 7/10" }],
        xLabel: "p",
        yLabel: "likelihood",
      },
    },
    {
      label: "Flip it into a loss",
      kind: "Step",
      body: [
        "Likelihoods are products of many small numbers and a computer runs out of digits for them fast. Take the logarithm and the product becomes a sum: 7 log 0.7 + 3 log 0.3 = -6.11.",
        "Negate it and the hill becomes a valley. Maximising likelihood and minimising negative log-likelihood are the same move, and the second is what an optimiser is built to do.",
      ],
      state: {
        kind: "graph",
        f: (p: number) => -(7 * Math.log(p) + 3 * Math.log(1 - p)),
        domain: [0, 1],
        yRange: [0, 14],
        points: [{ x: 0.7, label: "minimum 6.11" }],
        xLabel: "p",
        yLabel: "negative log-likelihood",
      },
      facts: {
        rows: [
          ["p = 0.5", "6.93"],
          ["p = 0.7", "6.11"],
          ["p = 0.9", "7.64"],
        ],
      },
    },
    {
      label: "Ten flips prove little",
      kind: "Limit",
      body: [
        "0.7 is the best guess available, and it is not evidence that the coin is bent. A perfectly fair coin gives 7 or more heads in 10 flips 17.2% of the time.",
        "That is the lit bar. Roughly one fair coin in six would have handed you this data and fooled you the same way.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "0 to 6 heads", value: 0.828, muted: true },
          { label: "7 to 10 heads", value: 0.172 },
        ],
        yMax: 1,
        yLabel: "P(heads count) if the coin is fair",
      },
    },
    {
      label: "More data, sharper peak",
      kind: "Variation",
      body: [
        "Flip 100 times and get 70 heads. The estimate is still 0.7, and the curve around it has collapsed inwards. The faint curve is the ten-flip version, scaled to the same height.",
        "With 10 flips the estimate wobbles by about 0.145; with 100 flips, by about 0.046. Ten times the data bought three times the precision, because the wobble falls with the square root of the count.",
      ],
      state: {
        kind: "graph",
        f: (p: number) => Math.exp(70 * Math.log(p) + 30 * Math.log(1 - p) + 61.08643),
        g: (p: number) => Math.exp(7 * Math.log(p) + 3 * Math.log(1 - p) + 6.108643),
        domain: [0, 1],
        yRange: [0, 1.2],
        points: [{ x: 0.7, label: "100 flips" }],
        xLabel: "p",
        yLabel: "likelihood, peak scaled to 1",
      },
      facts: {
        rows: [
          ["10 flips", "estimate 0.7, spread 0.145"],
          ["100 flips", "estimate 0.7, spread 0.046"],
          ["1000 flips", "estimate 0.7, spread 0.014"],
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Training a model is this procedure with billions of dials instead of one. The weights play the part of p; the training set plays the part of the seven heads.",
        "Gradient descent is how the bottom gets found when there is no formula for it. The loss being minimised is the negative log-likelihood, which for a classifier has a name of its own.",
      ],
      state: {
        kind: "graph",
        f: (p: number) => -(7 * Math.log(p) + 3 * Math.log(1 - p)),
        domain: [0, 1],
        yRange: [0, 14],
        points: [{ x: 0.45, label: "downhill from here" }],
        xLabel: "parameter",
        yLabel: "loss",
      },
    },
  ],
};

export const crossEntropy: Lesson = {
  id: "cross-entropy",
  title: "Cross-Entropy",
  summary: "The loss is the negative log of the probability the model put on the right answer.",
  steps: [
    {
      label: "The model hedges",
      kind: "Concept",
      body: [
        "Phones sort photographs by what is in them. Shown this one, the sorter does not answer 'cat'. It answers with weights over four classes: 0.60, 0.25, 0.10, 0.05.",
        "The photograph is in fact a cat. The question is what that answer should cost.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "cat", value: 0.6 },
          { label: "dog", value: 0.25 },
          { label: "fox", value: 0.1 },
          { label: "owl", value: 0.05 },
        ],
        yMax: 0.8,
        yLabel: "predicted probability",
      },
    },
    {
      label: "Only one bar is read",
      kind: "Step",
      body: [
        "The cost reads exactly one number: the weight on the true class. Here that is 0.60. The other three go grey.",
        "They are not really ignored. All four came out of the same total of 1, so pushing 0.60 up forces them down. One number controls the lot.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "cat", value: 0.6 },
          { label: "dog", value: 0.25, muted: true },
          { label: "fox", value: 0.1, muted: true },
          { label: "owl", value: 0.05, muted: true },
        ],
        yMax: 0.8,
        yLabel: "predicted probability",
      },
    },
    {
      label: "Negative log of that number",
      kind: "Result",
      body: [
        "The cost is -log p, where p is the weight on the correct class. For 0.60 that is 0.51.",
        "The shape is the point. At p = 1 the cost is 0. It climbs gently as p falls to 0.5, then turns and runs off the top as p approaches 0.",
        "This is <strong>cross-entropy</strong>, and nearly every classifier and language model in use is trained on it.",
      ],
      state: {
        kind: "graph",
        f: (p: number) => -Math.log(p),
        domain: [0.01, 1],
        yRange: [0, 5],
        points: [{ x: 0.6, label: "p = 0.6, cost 0.51" }],
        xLabel: "probability on the correct class",
        yLabel: "loss",
      },
      facts: {
        rows: [
          ["p = 0.99", "0.01"],
          ["p = 0.90", "0.11"],
          ["p = 0.60", "0.51"],
          ["p = 0.10", "2.30"],
        ],
      },
    },
    {
      label: "Confident and wrong",
      kind: "Limit",
      body: [
        "Now the sorter says 'dog' with 0.97 and leaves 0.01 on cat. The photograph is still a cat.",
        "-log 0.01 = 4.61, nine times the cost of the hedge. Being sure and wrong is punished far harder than being unsure.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "cat", value: 0.01, role: "bad" },
          { label: "dog", value: 0.97, muted: true },
          { label: "fox", value: 0.01, muted: true },
          { label: "owl", value: 0.01, muted: true },
        ],
        yMax: 1.1,
        yLabel: "predicted probability",
      },
      note: {
        title: "Why the asymmetry is wanted",
        text: "A loss that punished confident errors mildly would reward bluffing. The log makes bluffing arbitrarily expensive, so a well-trained model stays uncertain when the evidence is thin.",
      },
    },
    {
      label: "Confident and right",
      kind: "Variation",
      body: [
        "Swap the two: 0.97 on cat, and the photograph is a cat. -log 0.97 = 0.03.",
        "0.03 against 4.61. The same four numbers, differing only in which class got the weight, and the cost differs by a factor of 150.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "cat", value: 0.97, role: "good" },
          { label: "dog", value: 0.01, muted: true },
          { label: "fox", value: 0.01, muted: true },
          { label: "owl", value: 0.01, muted: true },
        ],
        yMax: 1.1,
        yLabel: "predicted probability",
      },
      facts: {
        rows: [
          ["Right and confident", "0.03"],
          ["Hedged", "0.51"],
          ["Wrong and confident", "4.61"],
        ],
      },
    },
    {
      label: "One batch",
      kind: "Step",
      body: [
        "Five photographs. The sorter put 0.90, 0.60, 0.30, 0.95 and 0.02 on their correct classes, so the costs are 0.11, 0.51, 1.20, 0.05 and 3.91.",
        "The average is 1.16, and the single worst photograph contributes 68% of it. A batch loss is usually dominated by the handful of examples the model is confidently wrong about.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "0.90", value: 0.11 },
          { label: "0.60", value: 0.51 },
          { label: "0.30", value: 1.2 },
          { label: "0.95", value: 0.05 },
          { label: "0.02", value: 3.91, role: "bad" },
        ],
        yMax: 4.5,
        yLabel: "loss per example",
        rule: { at: 1.16, label: "batch loss 1.16" },
      },
    },
    {
      label: "Where the name comes from",
      kind: "Concept",
      body: [
        "In general cross-entropy compares two lists: the target and the prediction. Multiply the target's weight by the negative log of the model's, then add across the classes.",
        "A real label puts 1 on one class and 0 on the rest, so every term but one is multiplied by zero and the sum collapses to -log p on the true class. The general formula and the simple rule are the same thing.",
      ],
      state: {
        kind: "graph",
        f: (p: number) => -Math.log(p),
        domain: [0.01, 1],
        yRange: [0, 5],
        points: [
          { x: 0.97, label: "right, 0.03", role: "good" },
          { x: 0.6, label: "hedged, 0.51" },
          { x: 0.01, label: "wrong, 4.61", role: "bad" },
        ],
        xLabel: "probability on the correct class",
        yLabel: "loss",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "A language model's loss is cross-entropy over the vocabulary at every position. Raise e to that number and you get perplexity, the headline figure on every model card.",
        "A loss of 2.0 means perplexity 7.4: the model is as uncertain as it would be picking evenly among 7.4 words. Dropping the loss to 1.0 cuts that to 2.7, which is why a difference of 0.1 in loss is treated as significant.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "loss 1.0", value: 2.72 },
          { label: "loss 2.0", value: 7.39 },
          { label: "loss 3.0", value: 20.09 },
          { label: "loss 4.0", value: 54.6 },
        ],
        yMax: 62,
        yLabel: "perplexity",
      },
    },
  ],
};

export const sampling: Lesson = {
  id: "sampling",
  title: "Sampling & Temperature",
  summary: "How a distribution over tokens becomes one token, and what each knob reshapes.",
  steps: [
    {
      label: "The model stops here",
      kind: "Concept",
      body: [
        "After 'The cat sat on the', the model produces a weight for every word it knows. Six carry essentially all of it; everything else rounds to zero.",
        "The model's job ends at this chart. Turning it into a single word is a separate decision, made outside the network, by code you control.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "mat", value: 0.64 },
          { label: "floor", value: 0.16 },
          { label: "roof", value: 0.08 },
          { label: "sofa", value: 0.06 },
          { label: "bed", value: 0.04 },
          { label: "grass", value: 0.02 },
        ],
        yMax: 0.8,
        yLabel: "probability",
      },
    },
    {
      label: "Take the tallest bar",
      kind: "Step",
      body: [
        "The simplest rule is to take the tallest bar every time. This is <strong>greedy</strong> decoding, and it is deterministic: the same prompt gives the same output forever.",
        "It throws away 36% of the chart at this one word, and it tends to fall into loops, because the word that makes a phrase likely also makes repeating that phrase likely.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "mat", value: 0.64 },
          { label: "floor", value: 0.16, muted: true },
          { label: "roof", value: 0.08, muted: true },
          { label: "sofa", value: 0.06, muted: true },
          { label: "bed", value: 0.04, muted: true },
          { label: "grass", value: 0.02, muted: true },
        ],
        yMax: 0.8,
        yLabel: "probability",
      },
    },
    {
      label: "Draw from a bag",
      kind: "Step",
      body: [
        "The alternative is a bag of 100 tickets: 64 say 'mat', 16 say 'floor', 2 say 'grass'. Reach in without looking and read one.",
        "Nothing is thrown away and nothing is invented. Rare words stay exactly as rare as the model made them, which is both the appeal and the risk.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "mat", value: 64 },
          { label: "floor", value: 16 },
          { label: "roof", value: 8 },
          { label: "sofa", value: 6 },
          { label: "bed", value: 4 },
          { label: "grass", value: 2 },
        ],
        yMax: 80,
        yLabel: "tickets in the bag",
      },
    },
    {
      label: "Temperature below 1",
      kind: "Variation",
      body: [
        "Before the softmax, divide every score by a number T. Nothing is added or removed; the gaps between scores are stretched or squeezed. It works like a contrast dial.",
        "At T = 0.5 the gaps double. 'mat' climbs from 0.64 to 0.916 and 'grass' falls from 0.02 to 0.001. The order of the bars has not changed; only the contrast has.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "mat", value: 0.916 },
          { label: "floor", value: 0.057 },
          { label: "roof", value: 0.014 },
          { label: "sofa", value: 0.008 },
          { label: "bed", value: 0.004 },
          { label: "grass", value: 0.001 },
        ],
        yMax: 1.1,
        yLabel: "probability at T = 0.5",
      },
      facts: {
        rows: [
          ["mat", "0.64 -> 0.916"],
          ["floor", "0.16 -> 0.057"],
          ["grass", "0.02 -> 0.001"],
        ],
      },
    },
    {
      label: "Temperature above 1",
      kind: "Variation",
      body: [
        "Turn the dial the other way. At T = 2 the gaps halve and the chart flattens: 'mat' drops to 0.387 while 'grass' rises to 0.068.",
        "Raising the temperature does not make a model more creative in any useful sense. It moves weight towards words the model scored lower, which is sometimes an interesting word and sometimes a broken one.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "mat", value: 0.387 },
          { label: "floor", value: 0.193 },
          { label: "roof", value: 0.137 },
          { label: "sofa", value: 0.118 },
          { label: "bed", value: 0.097 },
          { label: "grass", value: 0.068 },
        ],
        yMax: 0.8,
        yLabel: "probability at T = 2",
      },
    },
    {
      label: "Cut the tail at k",
      kind: "Step",
      body: [
        "<strong>Top-k</strong> takes tickets out of the bag: keep the k highest words, bin the rest. With k = 3 the last three go, taking 0.12 of the weight with them.",
        "What survives is divided by 0.88, exactly the rescaling from conditional probability: 0.727, 0.182 and 0.091. The ratios among the survivors are untouched.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "mat", value: 0.727 },
          { label: "floor", value: 0.182 },
          { label: "roof", value: 0.091 },
          { label: "sofa", value: 0, muted: true },
          { label: "bed", value: 0, muted: true },
          { label: "grass", value: 0, muted: true },
        ],
        yMax: 0.9,
        yLabel: "probability after top-k, k = 3",
      },
      facts: {
        rows: [
          ["Kept weight", "0.64 + 0.16 + 0.08 = 0.88"],
          ["Cut weight", "0.12"],
          ["mat after rescaling", "0.64 / 0.88 = 0.727"],
        ],
      },
    },
    {
      label: "Cut by weight instead",
      kind: "Variation",
      body: [
        "A fixed k is clumsy, because some positions have one plausible word and others have forty. <strong>Top-p</strong> fixes the weight kept instead of the count.",
        "With p = 0.9, take words from the top until the running total passes 0.9. Here 0.64, 0.80, 0.88, then 0.94 crosses it. Four words survive and are divided by 0.94.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "mat", value: 0.681 },
          { label: "floor", value: 0.17 },
          { label: "roof", value: 0.085 },
          { label: "sofa", value: 0.064 },
          { label: "bed", value: 0, muted: true },
          { label: "grass", value: 0, muted: true },
        ],
        yMax: 0.9,
        yLabel: "probability after top-p, p = 0.9",
      },
      note: {
        title: "They stack",
        text: "A typical API call applies temperature, then top-k, then top-p, each to the output of the last. Three knobs reshaping one chart, in that order.",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Each bar is the weight left on the top word as the temperature rises. At T = 0.5 it holds 0.916; at T = 4 it holds 0.265 and the chart is closing on the flat line at 0.167.",
        "Use temperature 0 for extraction, classification and tool arguments, where you want the same answer twice. Raise it when you want a different draft each time, and remember that every one of those drafts was available at every setting.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "T = 0.5", value: 0.916 },
          { label: "T = 1", value: 0.64 },
          { label: "T = 2", value: 0.387 },
          { label: "T = 4", value: 0.265 },
        ],
        yMax: 1.1,
        yLabel: "weight on the top word",
        rule: { at: 0.167, label: "uniform, 0.167" },
      },
    },
  ],
};
