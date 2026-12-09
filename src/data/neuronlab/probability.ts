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
  practice: [
    {
      concept: "The weights have to add to 1",
      worked: {
        ask: "A random variable takes the values 1, 2, 3 and 4. The first three weights are <strong>0.1, 0.3, 0.2</strong> and the last is missing. What is it?",
        solution: [
          "The variable is certain to take one of its values, so the weights add to 1.",
          "The three you have add to 0.1 + 0.3 + 0.2 = 0.6.",
          "The last one takes up whatever is left: 1 - 0.6 = 0.4.",
        ],
        answer: "0.4",
      },
      practice: [
        {
          ask: "A variable takes four values with weights <strong>1/8, 1/4, 1/8</strong> and one missing. Find it.",
          hint: "Put the three you have over a common denominator before you subtract.",
          solution: ["1/8 + 1/4 + 1/8 = 4/8 = 1/2.", "The missing weight is 1 - 1/2 = 1/2."],
          answer: "1/2",
        },
        {
          ask: "Someone proposes the weights <strong>0.5, 0.3, 0.3</strong> for a three-valued variable. Is this a distribution?",
          hint: "There are only two conditions to check. Start with the easier one.",
          solution: [
            "Every weight is at least zero, so that condition holds.",
            "But 0.5 + 0.3 + 0.3 = 1.1, which is more than 1.",
            "There is only 1 unit of probability to hand out, so this is not a distribution.",
          ],
          answer: "No: the weights add to 1.1",
        },
        {
          ask: "Another proposal: <strong>0.6, 0.6, -0.2</strong>. These add to 1. Is it a distribution?",
          hint: "Adding to 1 is only half the test.",
          solution: [
            "The sum is 0.6 + 0.6 - 0.2 = 1, so the second condition holds.",
            "The third weight is negative, and there is no such thing as a negative chance of something.",
            "Both conditions have to hold, so this fails.",
          ],
          answer: "No: a weight is negative",
        },
        {
          ask: "A variable has only two values, and the first is twice as likely as the second. Find both weights.",
          hint: "Call the smaller weight x and write the other in terms of it.",
          solution: [
            "Let the second weight be x. Then the first is 2x.",
            "They are the only two values, so 2x + x = 1, giving x = 1/3.",
            "The first is 2/3 and the second is 1/3.",
          ],
          answer: "2/3 and 1/3",
        },
      ],
    },
    {
      concept: "Build the chart by counting equally likely cases",
      worked: {
        ask: "Flip three fair coins and count the heads. What is the chart?",
        figure: {
          kind: "bars",
          bars: [
            { label: "0 heads", value: 0.125 },
            { label: "1 head", value: 0.375 },
            { label: "2 heads", value: 0.375 },
            { label: "3 heads", value: 0.125 },
          ],
          yMax: 0.5,
          yLabel: "probability",
        },
        solution: [
          "Each flip has two outcomes, so three flips give 2 x 2 x 2 = 8 equally likely sequences.",
          "Sort them by head count: TTT is the only one with 0; HTT, THT, TTH give 1; HHT, HTH, THH give 2; HHH gives 3.",
          "The counts are 1, 3, 3, 1, so divide each by 8.",
          "Equally likely sequences, unequal counts. That is where the hump comes from.",
        ],
        answer: "1/8, 3/8, 3/8, 1/8",
      },
      practice: [
        {
          ask: "Throw two fair dice and add them. What is <strong>P(sum = 5)</strong>?",
          hint: "There are 36 equally likely pairs. List the ones that work.",
          solution: [
            "Two dice give 6 x 6 = 36 equally likely pairs.",
            "The pairs adding to 5 are (1,4), (2,3), (3,2) and (4,1): four of them.",
            "So the chance is 4/36 = 1/9.",
          ],
          answer: "1/9",
        },
        {
          ask: "Same two dice. Which sum is the most likely, and why?",
          hint: "Count the pairs behind each sum rather than guessing from the range.",
          solution: [
            "A sum has as much weight as it has pairs behind it.",
            "7 comes from (1,6), (2,5), (3,4), (4,3), (5,2) and (6,1): six pairs, more than any other sum.",
            "So P(7) = 6/36 = 1/6, the tallest bar.",
          ],
          answer: "7, with probability 1/6",
        },
        {
          ask: "Three fair coins again. What is <strong>P(at least two heads)</strong>?",
          hint: "Reuse the counts from the worked example instead of listing the sequences again.",
          solution: [
            "At least two heads means 2 heads or 3 heads.",
            "Those carry 3/8 and 1/8.",
            "Add them: 3/8 + 1/8 = 4/8.",
          ],
          answer: "1/2",
        },
      ],
    },
    {
      concept: "When the outcomes are not equally likely",
      worked: {
        ask: "A coin lands heads 6 times in 10. Flip it twice and count the heads. What is the chart?",
        solution: [
          "Write p = 0.6 for heads and 0.4 for tails. The flips do not affect each other, so sequence chances multiply.",
          "Two tails: 0.4 x 0.4 = 0.16.",
          "Two heads: 0.6 x 0.6 = 0.36.",
          "One head happens two ways, HT and TH, so 2 x 0.6 x 0.4 = 0.48.",
          "Check: 0.16 + 0.48 + 0.36 = 1.",
        ],
        answer: "0.16, 0.48, 0.36",
      },
      practice: [
        {
          ask: "A coin lands heads 2 times in 10. Flip it twice and count the heads.",
          hint: "Same three lines as the worked example with p = 0.2. Do not forget the two ways to get one head.",
          solution: [
            "Two tails: 0.8 x 0.8 = 0.64.",
            "Two heads: 0.2 x 0.2 = 0.04.",
            "One head: 2 x 0.2 x 0.8 = 0.32.",
            "Check: 0.64 + 0.32 + 0.04 = 1.",
          ],
          answer: "0.64, 0.32, 0.04",
        },
        {
          ask: "A bent coin flipped twice gives two heads with probability <strong>1/9</strong>. What is its chance of heads, and what is its chance of no heads at all?",
          hint: "Two heads means the heads chance multiplied by itself.",
          solution: [
            "Two heads has probability p x p, so p&sup2; = 1/9 and p = 1/3.",
            "Then tails has chance 2/3.",
            "No heads is two tails: (2/3) x (2/3) = 4/9.",
          ],
          answer: "p = 1/3, and P(no heads) = 4/9",
        },
        {
          ask: "With p = 0.6, someone works out P(exactly one head in two flips) as 0.6 x 0.4 = 0.24. Where is the mistake?",
          hint: "Write out the sequences that give exactly one head.",
          solution: [
            "0.24 is the chance of the sequence HT, heads then tails.",
            "TH also gives exactly one head, and it carries 0.4 x 0.6 = 0.24 as well.",
            "One head is two sequences, so the answer is 0.24 + 0.24 = 0.48.",
            "The giveaway is the total: 0.16 + 0.24 + 0.36 is 0.76, not 1.",
          ],
          answer: "The second sequence was dropped. The answer is 0.48",
        },
      ],
    },
    {
      concept: "Continuous values: area, not height",
      worked: {
        ask: "A page load is equally likely to take anything between <strong>100 and 200 ms</strong>. What is the chance it lands between 120 and 150 ms? What is the chance it is exactly 130 ms?",
        solution: [
          "The weight is spread evenly over a window 100 ms wide, so a stretch of the window carries weight in proportion to its width.",
          "120 to 150 is 30 ms of that 100 ms window: 30/100 = 0.3.",
          "Exactly 130 is a stretch of zero width, so it carries zero weight.",
          "That is not a trick. Any single value has probability 0, and the loads still happen.",
        ],
        answer: "0.3, and 0",
      },
      practice: [
        {
          ask: "Same load, equally likely between 100 and 200 ms. What is <strong>P(above 180 ms)</strong>?",
          hint: "How wide is the stretch you are asking about, out of 100?",
          solution: ["180 to 200 is 20 ms wide.", "20/100 = 0.2."],
          answer: "0.2",
        },
        {
          ask: "A value is equally likely anywhere between 0 and 4, so the density is a flat line at height <strong>0.25</strong>. Someone reads that as 'the chance of landing on 2 is 0.25'. What has gone wrong?",
          hint: "Ask what the 0.25 would have to be multiplied by to become a probability.",
          solution: [
            "The height is a density, not a probability. Probability is height times width.",
            "The point 2 has zero width, so it carries 0.25 x 0 = 0.",
            "0.25 is the weight per unit of width: the stretch from 2 to 3 carries 0.25 x 1 = 0.25.",
            "Check the total: height 0.25 across a width of 4 gives area 1, as it must.",
          ],
          answer: "Height is density. Only an area is a probability",
        },
        {
          ask: "A value is equally likely anywhere between 0 and <strong>L</strong>, and the chance of landing below 3 is 0.25. Find L.",
          hint: "Write the probability as a ratio of widths and solve for L.",
          solution: [
            "The stretch below 3 is 3 wide and the whole window is L wide, so the chance is 3/L.",
            "Set 3/L = 0.25, so L = 3/0.25 = 12.",
          ],
          answer: "L = 12",
        },
      ],
    },
    {
      concept: "One sample is not the chart",
      worked: {
        ask: "You believe a coin is fair and you flip it 200 times, getting <strong>112 heads</strong>. How many did you expect, and does the gap show the coin is bent?",
        solution: [
          "A fair coin puts half the weight on heads, so the expected count is 200 x 0.5 = 100.",
          "You saw 112, a gap of 12.",
          "The chart describes the generator. Any run of 200 flips wanders around it, and landing exactly on 100 would be unusual in itself.",
          "A gap this size is ordinary wobble, so it is not evidence of anything.",
        ],
        answer: "Expected 100. A gap of 12 is ordinary sampling wobble",
      },
      practice: [
        {
          ask: "You throw a fair die 300 times. How many of each face do you expect, and what would you conclude if face 6 came up 61 times?",
          hint: "The expected count is the weight times the number of throws.",
          solution: [
            "Each face carries 1/6, so the expected count is 300/6 = 50.",
            "61 is 11 above that.",
            "Counts from a fair die scatter around 50 by several either way, so one face at 61 is nothing on its own.",
          ],
          answer: "50 each. 61 is within ordinary wobble",
        },
        {
          ask: "The same unchanged model scores 71% on one run of 100 eval items and 66% on another run of 100. Did the model get worse?",
          hint: "What is different between the two runs?",
          solution: [
            "Nothing about the model changed, so its true score did not move.",
            "Each run is a sample of 100 items drawn from the same generator, and samples differ.",
            "The 5 point gap is the sampling wobble, not a change in the model.",
          ],
          answer: "No. Two samples of the same distribution",
        },
        {
          ask: "You suspect a die shows 6 a third of the time. On that belief, how many 6s would you expect in 60 throws, and how many does a fair die give?",
          hint: "Expected count is the weight times the number of throws, once for each belief.",
          solution: [
            "On your belief: 60 x 1/3 = 20.",
            "On a fair die: 60 x 1/6 = 10.",
            "The two beliefs predict counts 10 apart, which is why 60 throws can tell them apart and 6 throws cannot.",
          ],
          answer: "20 against 10",
        },
      ],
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
  practice: [
    {
      concept: "Reading a flat or a loaded chart",
      worked: {
        ask: "A loaded die carries <strong>0.1</strong> on each of faces 1 to 5 and <strong>0.5</strong> on face 6. What is the chance of an even face?",
        solution: [
          "An event is a set of faces, so add the weights of the faces in it.",
          "The even faces are 2, 4 and 6, carrying 0.1, 0.1 and 0.5.",
          "0.1 + 0.1 + 0.5 = 0.7.",
          "A fair die would give 0.5 here. The single heavy face moved it by 0.2.",
        ],
        answer: "0.7",
      },
      practice: [
        {
          ask: "Same loaded die. What is <strong>P(at most 3)</strong>?",
          hint: "Which faces are in that set? Add their weights.",
          solution: ["At most 3 means faces 1, 2 and 3.", "0.1 + 0.1 + 0.1 = 0.3."],
          answer: "0.3",
        },
        {
          ask: "A die carries <strong>0.08</strong> on each of faces 1 to 5. What is the weight on face 6?",
          hint: "The six weights add to 1, and you know five of them.",
          solution: ["Faces 1 to 5 carry 5 x 0.08 = 0.4.", "Face 6 takes the rest: 1 - 0.4 = 0.6."],
          answer: "0.6",
        },
        {
          ask: "A die carries <strong>0.2</strong> on each of faces 1 to 4 and <strong>0.1</strong> on faces 5 and 6. Is it a distribution, and what is P(above 4)?",
          hint: "Check the total first. An invalid chart makes every later answer wrong.",
          solution: [
            "Total: 4 x 0.2 + 2 x 0.1 = 0.8 + 0.2 = 1, and no weight is negative. It is a distribution.",
            "Above 4 means faces 5 and 6: 0.1 + 0.1 = 0.2.",
          ],
          answer: "Yes, and P(above 4) = 0.2",
        },
      ],
    },
    {
      concept: "Counting the yeses",
      worked: {
        ask: "Flip a fair coin <strong>4</strong> times. What is the chance of exactly 2 heads?",
        solution: [
          "Four flips give 2&sup2; x 2&sup2; = 16 equally likely sequences.",
          "Count the ones with exactly two heads: HHTT, HTHT, HTTH, THHT, THTH, TTHH. That is 6.",
          "So the chance is 6/16 = 3/8.",
          "Note what this is not: the most likely count is still well under half the time.",
        ],
        answer: "3/8",
      },
      practice: [
        {
          ask: "Four flips of a fair coin. What is the chance of exactly <strong>3</strong> heads?",
          hint: "Which flip is the tail? That choice is the whole count.",
          solution: [
            "Exactly three heads means exactly one tail, and the tail can be any of the 4 flips.",
            "So 4 sequences out of 16, which is 1/4.",
          ],
          answer: "1/4",
        },
        {
          ask: "Four flips of a fair coin. What is the chance of <strong>at least one</strong> head?",
          hint: "Counting the opposite is one line instead of four.",
          solution: [
            "The only way to fail is all four tails: 1 sequence out of 16.",
            "So at least one head is 1 - 1/16 = 15/16.",
          ],
          answer: "15/16",
        },
        {
          ask: "A coin lands heads <strong>1 time in 3</strong>. Flip it three times. What is the chance of exactly one head?",
          hint: "One sequence first, then count how many sequences have that shape.",
          solution: [
            "One such sequence, say HTT, has chance (1/3) x (2/3) x (2/3) = 4/27.",
            "The head can be in any of 3 positions, and each of those sequences carries the same 4/27.",
            "3 x 4/27 = 12/27 = 4/9.",
          ],
          answer: "4/9",
        },
      ],
    },
    {
      concept: "The bell curve and its two numbers",
      worked: {
        ask: "Test scores follow a bell curve with mean <strong>100</strong> and standard deviation <strong>15</strong>. What fraction of scores lie between 85 and 115?",
        figure: {
          kind: "graph",
          f: normal(100, 15),
          domain: [55, 145],
          yRange: [0, 0.03],
          area: [85, 115],
          xLabel: "score",
          yLabel: "density",
        },
        solution: [
          "A standard deviation is the curve's own unit of width, so first measure the band in those units.",
          "85 is 15 below the mean and 115 is 15 above, which is one deviation either side.",
          "One deviation either side holds 0.683 of the area.",
        ],
        answer: "about 68%",
      },
      practice: [
        {
          ask: "Same curve, mean 100 and deviation 15. What fraction lies between <strong>70 and 130</strong>?",
          hint: "Convert the edges into deviations before you reach for a number.",
          solution: [
            "70 and 130 are 30 away from 100, which is two deviations.",
            "Within 2 sd: 0.954.",
          ],
          answer: "about 95%",
        },
        {
          ask: "Same curve. What fraction of scores are <strong>above 130</strong>?",
          hint: "Start with the band you already know, then split what is left over.",
          solution: [
            "Within two deviations holds 0.954, so 1 - 0.954 = 0.046 lies outside.",
            "The curve is symmetric, so that 0.046 splits evenly between the two tails.",
            "Above 130 is one tail: 0.046 / 2 = 0.023.",
          ],
          answer: "about 2.3%",
        },
        {
          ask: "Same curve. What fraction of scores are <strong>below 85</strong>?",
          hint: "One deviation out this time, and still only one tail.",
          solution: [
            "Within one deviation holds 0.683, leaving 1 - 0.683 = 0.317 in the two tails.",
            "Below 85 is one of them: 0.317 / 2 = 0.159.",
          ],
          answer: "about 16%",
        },
        {
          ask: "A bell curve has about 95% of its weight between <strong>40 and 60</strong>. Find its mean and its standard deviation.",
          hint: "95% names a particular number of deviations. The curve is symmetric, so the mean is easy.",
          solution: [
            "The band is symmetric about the mean, so the mean is halfway: (40 + 60) / 2 = 50.",
            "95% is the two-deviation band, so 60 is two deviations above 50.",
            "2 x sd = 10, so sd = 5.",
          ],
          answer: "mean 50, sd 5",
        },
      ],
    },
    {
      concept: "Softmax turns scores into a distribution",
      worked: {
        ask: "Three classes. Raising e to each score gives <strong>6, 3 and 1</strong>. What does softmax output?",
        solution: [
          "Exponentiating has already made every number positive, which was half the job.",
          "The other half is making them add to 1, so divide each by the total.",
          "The total is 6 + 3 + 1 = 10.",
          "6/10, 3/10, 1/10.",
        ],
        answer: "0.6, 0.3, 0.1",
      },
      practice: [
        {
          ask: "Raising e to three scores gives <strong>4, 4 and 2</strong>. What does softmax output?",
          hint: "Total first, then divide each one by it.",
          solution: ["Total: 4 + 4 + 2 = 10.", "4/10, 4/10, 2/10."],
          answer: "0.4, 0.4, 0.2",
        },
        {
          ask: "Four classes whose scores are all the <strong>same</strong>. What does softmax output, and which distribution is that?",
          hint: "Equal scores give equal exponentials. Call each one a and carry it through.",
          solution: [
            "Equal scores give the same exponential a for each class.",
            "The total is 4a, so each output is a / 4a = 1/4.",
            "Every class gets 0.25: the uniform distribution.",
          ],
          answer: "0.25 each, the uniform distribution",
        },
        {
          ask: "Take the scores behind <strong>6, 3, 1</strong> and add the same constant to all three. Does the output change?",
          hint: "Adding c to a score multiplies its exponential by the same fixed factor. Write the new total.",
          solution: [
            "Adding c to every score multiplies every exponential by the same number k: 6k, 3k, k.",
            "The total becomes 10k.",
            "Each output is 6k/10k, 3k/10k, k/10k. The k cancels.",
            "Softmax reads the gaps between scores, not their level.",
          ],
          answer: "No: the output is unchanged",
        },
        {
          ask: "A model's final scores are <strong>-1, 2, 3</strong>. Someone divides each by the total of 4 to get -0.25, 0.5, 0.75 and calls it a distribution. What is wrong, and what does softmax do instead?",
          hint: "Check both conditions on the result before you look for the fix.",
          solution: [
            "The three do add to 1, so that condition holds.",
            "But -0.25 is negative, and no outcome can carry negative weight.",
            "Dividing by a sum cannot fix a negative score. Exponentiating can, because e to any power is positive.",
            "That is why softmax exponentiates first and divides second.",
          ],
          answer: "A negative weight. Softmax exponentiates before dividing",
        },
      ],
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
  practice: [
    {
      concept: "Expectation: every value times its weight",
      worked: {
        ask: "A third courier quotes <strong>1 to 4 days</strong> with weights 0.1, 0.4, 0.3, 0.2. What is its expected delivery time?",
        solution: [
          "Check the weights are a distribution before anything else: 0.1 + 0.4 + 0.3 + 0.2 = 1.",
          "Multiply each day by its own weight: 1 x 0.1 = 0.1, then 2 x 0.4 = 0.8, then 3 x 0.3 = 0.9, then 4 x 0.2 = 0.8.",
          "Add the four products: 0.1 + 0.8 + 0.9 + 0.8 = 2.6.",
          "Day 2 carries the most weight, so the balance point sits just past it.",
        ],
        answer: "2.6 days",
      },
      practice: [
        {
          ask: "A courier is equally likely to deliver on day <strong>2, 3, 4 or 5</strong>. What is the expected wait?",
          hint: "Equal weights make the expectation an ordinary average. What is each weight?",
          solution: [
            "Four days sharing the weight equally means 1/4 on each.",
            "The days add to 2 + 3 + 4 + 5 = 14.",
            "So the expectation is 14/4 = 3.5 days.",
            "No parcel arrives on day 3.5. The balance point need not be a value the variable can take.",
          ],
          answer: "3.5 days",
        },
        {
          ask: "A courier delivers on day 1, 2 or 3 with weights <strong>0.3, ?, 0.5</strong>. Find the missing weight, then the expectation.",
          hint: "The weights have to add to 1 before any of the rest is worth doing.",
          solution: [
            "The two known weights are 0.3 + 0.5 = 0.8, so the missing one is 1 - 0.8 = 0.2.",
            "Now multiply through: 1 x 0.3 = 0.3, then 2 x 0.2 = 0.4, then 3 x 0.5 = 1.5.",
            "Add: 0.3 + 0.4 + 1.5 = 2.2.",
          ],
          answer: "Missing weight 0.2, expectation 2.2 days",
        },
        {
          ask: "A page load takes either 100 ms or 200 ms, and the expected load is <strong>160 ms</strong>. What weight sits on 200 ms?",
          hint: "Call the weight on 200 ms w and write the weight on 100 ms in terms of it.",
          solution: [
            "Let w be the weight on 200 ms, so 1 - w sits on 100 ms.",
            "The expectation is 100(1 - w) + 200w, which tidies to 100 + 100w.",
            "Set that against the 160 you were given: 100w = 60, so w = 0.6.",
            "Check: 100 x 0.4 + 200 x 0.6 = 40 + 120 = 160.",
          ],
          answer: "0.6 on 200 ms",
        },
        {
          ask: "Courier A (weights 0.05, 0.2, 0.5, 0.2, 0.05 over days 1 to 5) and courier B (0.3, 0.1, 0.2, 0.1, 0.3) both expect 3 days. You need the parcel <strong>by day 4</strong>. Which one?",
          hint: "The expectation cannot answer this. Add up the weight on the days that would satisfy you.",
          solution: [
            "By day 4 means days 1, 2, 3 or 4.",
            "Courier A: 0.05 + 0.2 + 0.5 + 0.2 = 0.95.",
            "Courier B: 0.3 + 0.1 + 0.2 + 0.1 = 0.7.",
            "Identical expectations, and A meets the deadline 19 times in 20 against B's 7 in 10.",
          ],
          answer: "Courier A: 0.95 against 0.7",
        },
      ],
    },
    {
      concept: "An expectation is not a promise about one outcome",
      worked: {
        ask: "A courier delivers either on <strong>day 1 or day 5</strong>, each with weight 0.5. What is the expected wait, and how often is a parcel delivered on that day?",
        solution: [
          "Multiply and add as usual: 0.5 x 1 = 0.5 and 0.5 x 5 = 2.5.",
          "The expectation is 0.5 + 2.5 = 3 days.",
          "Now look at the chart at day 3. It carries weight 0, so no parcel is ever delivered on day 3.",
          "The expectation is where the weights balance, and a balance point is not a forecast of any single parcel.",
        ],
        answer: "3 days, and no parcel ever arrives on day 3",
      },
      practice: [
        {
          ask: "A page load takes 100 ms with weight <strong>0.9</strong> and 1,100 ms with weight 0.1. What is the expected load, and what does a user actually see?",
          hint: "Work the expectation first, then ask which loads the chart allows at all.",
          solution: [
            "0.9 x 100 = 90 and 0.1 x 1100 = 110.",
            "The expectation is 90 + 110 = 200 ms.",
            "The only loads that happen are 100 ms and 1,100 ms. Nobody waits 200 ms.",
            "One heavy value in ten has dragged the average to twice the common case.",
          ],
          answer: "200 ms, which no user ever experiences",
        },
        {
          ask: "A wager: with probability <strong>0.001</strong> you win 2,000,000, and otherwise you lose 1,000. Work out the expectation, then say whether you would take it.",
          hint: "A loss is a negative value. Weight it like any other.",
          solution: [
            "The winning branch contributes 0.001 x 2000000 = 2000.",
            "The losing branch contributes 0.999 x -1000 = -999.",
            "So the expectation is 2000 - 999 = 1001, comfortably positive.",
            "And 999 times in 1000 you simply lose 1,000. The expectation is what the average of very many plays walks towards, and one play is not very many.",
          ],
          answer: "+1001, and most people would still refuse it",
        },
        {
          ask: "A second wager: probability <strong>0.5</strong> of winning 10, otherwise you lose 8. Find its expectation and compare it with the wager above.",
          hint: "Same two lines as the last problem.",
          solution: [
            "0.5 x 10 = 5 and 0.5 x -8 = -4.",
            "The expectation is 5 - 4 = 1.",
            "A thousand times smaller than the other wager's 1001, and this is the one worth taking: the worst outcome is losing 8, and half the plays win.",
            "Expectation alone does not rank wagers. The spread decides whether you survive long enough to see the long run.",
          ],
          answer: "+1, and far more attractive than the +1001 wager",
        },
        {
          ask: "In the first wager, what prize on the 0.001 branch would make the expectation exactly <strong>zero</strong>?",
          hint: "The two branches have to cancel.",
          solution: [
            "The losing branch contributes 0.999 x -1000 = -999.",
            "For the total to vanish, the winning branch has to contribute 999.",
            "So 0.001 x X = 999, giving X = 999000.",
          ],
          answer: "999,000",
        },
      ],
    },
    {
      concept: "Variance: the average squared distance from the mean",
      worked: {
        ask: "Take the courier that delivers on <strong>day 1 or day 5</strong>, each with weight 0.5. Find its variance and standard deviation.",
        solution: [
          "The mean comes first, because the spread is measured from it: 0.5 x 1 + 0.5 x 5 = 3 days.",
          "Take each value's distance from the mean: 1 - 3 = -2, and 5 - 3 = 2.",
          "Square them, which is what makes a miss of two days count four times a miss of one: (-2) x (-2) = 4, and 2 x 2 = 4.",
          "Average those squares with the same weights: 0.5 x 4 + 0.5 x 4 = 4. That is the variance.",
          "The square root puts you back into days: the standard deviation is 2 days.",
        ],
        answer: "Variance 4, standard deviation 2 days",
      },
      practice: [
        {
          ask: "Courier A delivers on days 1 to 5 with weights <strong>0.05, 0.2, 0.5, 0.2, 0.05</strong> and a mean of 3. Find its variance.",
          hint: "Write the five squared distances out first. Two pairs of them are equal.",
          solution: [
            "Distances from 3 are -2, -1, 0, 1, 2, so the squares are 4, 1, 0, 1, 4.",
            "Weight each square: 0.05 x 4 = 0.2, then 0.2 x 1 = 0.2, then 0.5 x 0 = 0, then 0.2 x 1 = 0.2, then 0.05 x 4 = 0.2.",
            "Add: 0.2 + 0.2 + 0 + 0.2 + 0.2 = 0.8.",
          ],
          answer: "0.8",
        },
        {
          ask: "Courier B, same five days, weights <strong>0.3, 0.1, 0.2, 0.1, 0.3</strong>, same mean of 3. Find its variance, then say which courier you would trust with a deadline.",
          hint: "The squared distances have not changed. Only the weights have.",
          solution: [
            "The squares are the same 4, 1, 0, 1, 4.",
            "0.3 x 4 = 1.2, then 0.1 x 1 = 0.1, then 0.2 x 0 = 0, then 0.1 x 1 = 0.1, then 0.3 x 4 = 1.2.",
            "Add: 1.2 + 0.1 + 0 + 0.1 + 1.2 = 2.6.",
            "Courier A's 0.8 against this 2.6, on an identical mean. A deadline is a question about spread, and only one of the two numbers answers it.",
          ],
          answer: "2.6, and courier A is the safer one",
        },
        {
          ask: "A courier that always delivers on day 3, without exception. Find its mean and variance.",
          hint: "Write the distribution down before computing anything.",
          solution: [
            "All the weight sits on one value, so the mean is 1 x 3 = 3.",
            "The only distance from the mean is 3 - 3 = 0, and 0 squared is 0.",
            "So the variance is 1 x 0 = 0.",
            "Zero variance means no uncertainty left: the distribution is a single bar.",
          ],
          answer: "Mean 3, variance 0",
        },
        {
          ask: "Score a coin 1 for heads and 0 for tails, with heads carrying weight <strong>0.1</strong>. Find the mean, the variance and the standard deviation.",
          hint: "The mean of a 0-or-1 score is just the weight on the 1.",
          solution: [
            "Mean: 0.9 x 0 + 0.1 x 1 = 0.1.",
            "Distances: 0 - 0.1 = -0.1 and 1 - 0.1 = 0.9, whose squares are 0.01 and 0.81.",
            "Weight the squares: 0.9 x 0.01 = 0.009 and 0.1 x 0.81 = 0.081.",
            "Variance: 0.009 + 0.081 = 0.09, and its square root is 0.3.",
          ],
          answer: "Mean 0.1, variance 0.09, standard deviation 0.3",
        },
      ],
    },
    {
      concept: "A batch average is an estimate of the expectation",
      worked: {
        ask: "Four batches run through one unchanged model give losses <strong>2.10, 2.50, 2.20, 2.40</strong>. What is the average, and is it the model's loss?",
        solution: [
          "Add the four: 2.10 + 2.50 + 2.20 + 2.40 = 9.2.",
          "Divide by the count: 9.2 / 4 = 2.3.",
          "The model did not change between batches, so its true loss did not move either.",
          "2.3 is an estimate of that fixed number computed from four samples, and four more batches would give a different estimate of the same thing.",
        ],
        answer: "2.3, an estimate rather than the loss itself",
      },
      practice: [
        {
          ask: "Six page loads: <strong>85, 95, 100, 110, 115, 125 ms</strong>. What is the mean?",
          hint: "Pair the values from the outside in; the sums come out the same.",
          solution: [
            "Pair them: 85 + 125 = 210, then 95 + 115 = 210, then 100 + 110 = 210.",
            "So the total is 3 x 210 = 630.",
            "The mean is 630 / 6 = 105 ms.",
          ],
          answer: "105 ms",
        },
        {
          ask: "The lesson's six loads are 80, 95, 100, 110, 120 and 155 ms, with a mean of 110. What would the slowest load have to become for the mean to be <strong>100 ms</strong>?",
          hint: "Work out the total the new mean demands, then see what is left for the last value.",
          solution: [
            "A mean of 100 over six loads needs a total of 6 x 100 = 600.",
            "The five loads you are keeping add to 80 + 95 + 100 + 110 + 120 = 505.",
            "So the sixth has to be 600 - 505 = 95 ms, down from 155.",
          ],
          answer: "95 ms",
        },
        {
          ask: "Eight batch losses from one model average <strong>2.30</strong>. Seven of them are 2.41, 2.10, 2.55, 2.22, 2.38, 2.05 and 2.49. Find the eighth.",
          hint: "An average fixes the total.",
          solution: [
            "Eight losses averaging 2.30 add to 8 x 2.30 = 18.4.",
            "The seven you have add to 2.41 + 2.10 + 2.55 + 2.22 + 2.38 + 2.05 + 2.49 = 16.2.",
            "So the eighth is 18.4 - 16.2 = 2.2.",
          ],
          answer: "2.2",
        },
        {
          ask: "Two batches of 32 examples each, same unchanged model, give losses 2.05 and 2.55. A colleague says the model degraded between them. What single change to the procedure would settle the argument?",
          hint: "What is each of those two numbers an average over?",
          solution: [
            "Each loss is an average over 32 examples drawn from the same distribution, so the two numbers are two samples, not two models.",
            "Averaging more examples shrinks the spread of that estimate, so run bigger batches.",
            "At 32 examples a gap of 2.55 - 2.05 = 0.5 is ordinary wobble; at a few thousand it would be worth a question.",
          ],
          answer: "Measure on larger batches: the gap is sampling spread, not degradation",
        },
      ],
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
  practice: [
    {
      concept: "Rule outcomes out, then rescale what is left",
      worked: {
        ask: "A die is thrown behind the screen and you are told the face is <strong>even</strong>. What is P(face = 2 | even)?",
        solution: [
          "Before the news every face carried 1/6.",
          "Even rules out 1, 3 and 5, so the survivors are 2, 4 and 6.",
          "They held 1/6 + 1/6 + 1/6 = 1/2 between them, so P(even) = 1/2.",
          "Divide the face you care about by that: (1/6) / (1/2) = 1/3.",
          "Ruling out was the easy half. The division is what makes the three survivors add to 1 again.",
        ],
        answer: "1/3",
      },
      practice: [
        {
          ask: "Same die, same screen. You are told the face is <strong>at least 3</strong>. What is P(face = 6 | at least 3)?",
          hint: "Count the survivors and add their weight before you divide by anything.",
          solution: [
            "At least 3 leaves 3, 4, 5 and 6: four faces of the six.",
            "So P(at least 3) = 4/6 = 2/3.",
            "The face 6 held 1/6, so the answer is (1/6) / (2/3) = 1/4.",
            "Four equally likely survivors, a quarter each: the counting and the division agree.",
          ],
          answer: "1/4",
        },
        {
          ask: "Same news, that the face is at least 3. What is <strong>P(even | at least 3)</strong>?",
          hint: "Which of the survivors are even?",
          solution: [
            "The survivors are 3, 4, 5 and 6, holding 4/6 between them.",
            "The even ones among them are 4 and 6, holding 2/6.",
            "So the answer is (2/6) / (4/6) = 1/2.",
          ],
          answer: "1/2",
        },
        {
          ask: "Someone is told the face is at least 5 and concludes that P(face = 5) is <strong>still 1/6</strong>, because nothing happened to the die. Where has it gone wrong?",
          hint: "Add up the whole chart the conclusion implies.",
          solution: [
            "Only 5 and 6 survive, and the claim leaves each of them at 1/6.",
            "Then the whole chart adds to 1/6 + 1/6 = 1/3, which is not a distribution.",
            "The news did not change the die. It changed what you know, and a chart of what you know has to add to 1.",
            "Rescaling by the survivors' weight gives (1/6) / (1/3) = 1/2 each.",
          ],
          answer: "It skipped the rescaling: the answer is 1/2",
        },
        {
          ask: "You are told the hidden face lies in some set S, and afterwards P(face = 2 | S) = <strong>1/4</strong>. The face 2 is in S. How many faces does S contain?",
          hint: "The faces in S started equally likely, and conditioning does not change that.",
          solution: [
            "The faces in S keep their relative weights, and they started equal, so after the news they are still equally likely.",
            "With n faces in S each carries 1/n.",
            "Set 1/n = 1/4, so n = 4.",
          ],
          answer: "4 faces",
        },
      ],
    },
    {
      concept: "Rescaling a chart that was never flat",
      worked: {
        ask: "The next word carries <strong>the 0.5, my 0.25, its 0.15, our 0.1</strong>. A grammar rule forbids 'the'. What is the chart now?",
        solution: [
          "Grey out 'the'. The three survivors keep exactly the weights they had.",
          "They hold 0.25 + 0.15 + 0.1 = 0.5 between them, which is P(not 'the').",
          "Divide each survivor by 0.5: 0.25 / 0.5 = 0.5, then 0.15 / 0.5 = 0.3, then 0.1 / 0.5 = 0.2.",
          "Check the new chart adds up: 0.5 + 0.3 + 0.2 = 1.",
          "'my' was two and a half times 'our' before the rule, since 0.25 / 0.1 = 2.5, and after it 0.5 / 0.2 = 2.5. The levels moved; the ratios did not.",
        ],
        answer: "my 0.5, its 0.3, our 0.2",
      },
      practice: [
        {
          ask: "Next-word weights <strong>0.4, 0.3, 0.2, 0.1</strong>. A constraint forbids the last two. Rescale the survivors.",
          hint: "Fractions stay exact here where decimals will not.",
          solution: [
            "The survivors hold 0.4 + 0.3 = 0.7.",
            "0.4 / 0.7 = 4/7, and 0.3 / 0.7 = 3/7.",
            "Check: 4/7 + 3/7 = 1.",
          ],
          answer: "4/7 and 3/7",
        },
        {
          ask: "A constraint removes some words from a chart, and the word 'my' rises from <strong>0.2 to 0.25</strong>. How much weight was removed?",
          hint: "Every survivor was divided by the same number. Which number turns 0.2 into 0.25?",
          solution: [
            "Rescaling divides every survivor by the weight the survivors held between them: call it k.",
            "So 0.2 / k = 0.25, which gives k = 0.8.",
            "The survivors kept 0.8, so the banned words took 1 - 0.8 = 0.2 away with them.",
          ],
          answer: "0.2 of the weight",
        },
        {
          ask: "Before a constraint, 'the' carried <strong>0.5</strong> and 'its' carried 0.15. The constraint forbids 'our' only. Without working out the new chart, what is the ratio of 'the' to 'its' afterwards?",
          hint: "Both of them survived, and both were divided by the same number.",
          solution: [
            "Rescaling divides every survivor by the same weight, so a ratio between two survivors cannot move.",
            "Before: 0.5 / 0.15 = 10/3.",
            "After: still 10/3, whatever the surviving weight turns out to be.",
            "Conditioning changes the levels and leaves the ratios alone, which is why the shape of a chart survives a constraint.",
          ],
          answer: "10/3, unchanged",
        },
      ],
    },
    {
      concept: "P(A given B) is not P(B given A)",
      worked: {
        ask: "Of <strong>1,000</strong> logged completions, 50 came from a prompt that mentioned France, and 36 of those contained the word 'Paris'. Of the other 950, 114 contained 'Paris'. Find P(Paris | France) and P(France | Paris).",
        solution: [
          "Fill in all four buckets first. France and Paris: 36. France but no Paris: 50 - 36 = 14.",
          "No France but Paris: 114. Neither: 950 - 114 = 836.",
          "P(Paris | France) divides by the France row, which holds 50: 36 / 50 = 0.72.",
          "P(France | Paris) divides by the Paris column, which holds 36 + 114 = 150: 36 / 150 = 0.24.",
          "0.72 and 0.24 out of the same 36. The numerator never moved; only the group you divided by did.",
        ],
        answer: "0.72 and 0.24",
      },
      practice: [
        {
          ask: "Two dice are thrown. Find <strong>P(first die is 6 | the sum is at least 11)</strong> and P(sum is at least 11 | first die is 6).",
          hint: "List the pairs that reach 11 or 12. There are not many.",
          solution: [
            "Sums of at least 11 come from (5,6), (6,5) and (6,6): three of the 36 pairs.",
            "Two of those three have a 6 on the first die, so P(first is 6 | sum at least 11) = 2/3.",
            "Now the other direction. A 6 on the first die allows six pairs, of which (6,5) and (6,6) reach 11: P(sum at least 11 | first is 6) = 2/6 = 1/3.",
            "2/3 against 1/3, out of the same two pairs, because one divides by three and the other by six.",
          ],
          answer: "2/3 and 1/3",
        },
        {
          ask: "Of <strong>200</strong> logged prompts, 20 asked for code and 18 of those got a code block back. Of the 180 that did not ask, 9 got a code block anyway. Find both conditionals, then say in words why they differ.",
          hint: "Two of the four buckets are given. Work out the other two before dividing.",
          solution: [
            "Asked and got code: 18. Asked, no code: 20 - 18 = 2.",
            "Did not ask but got code: 9. Did not ask, no code: 180 - 9 = 171.",
            "P(code | asked) = 18 / 20 = 0.9.",
            "Code blocks in all: 18 + 9 = 27, so P(asked | code) = 18 / 27 = 2/3.",
            "The first divides by the 20 who asked, the second by the 27 who got code. The same 18 sits over two different totals, and it is the totals that differ.",
          ],
          answer: "0.9 and 2/3",
        },
        {
          ask: "Someone reads 'nine in ten completions that mention Paris came from a France prompt' and concludes that <strong>nine in ten France prompts mention Paris</strong>. Build a set of 1,000 completions where the first claim is true and the second is badly false.",
          hint: "Make the Paris column small and the France row large.",
          solution: [
            "Try 500 France prompts of which only 90 mention Paris, and 500 others of which 10 do.",
            "Paris completions in all: 90 + 10 = 100, and 90 of them came from France prompts: 90 / 100 = 0.9, so the first claim holds.",
            "But P(Paris | France) = 90 / 500 = 0.18, nowhere near 0.9.",
            "Swapping the sides of a conditional swaps which total you divide by, and here the totals are 100 and 500.",
          ],
          answer:
            "For example 90 of 500 France prompts and 10 of 500 others: 0.9 one way, 0.18 the other",
        },
      ],
    },
    {
      concept: "Evidence that changes nothing: independence",
      worked: {
        ask: "Two dice are thrown and you are told the first came up <strong>6</strong>. What is P(second die is 3 | first is 6), and what does the answer say about the two throws?",
        solution: [
          "Count pairs. A 6 on the first die allows six pairs, (6,1) through to (6,6).",
          "Exactly one of them has a 3 on the second die, so the answer is 1/6.",
          "The same question asked without the news also gives 1/6.",
          "Conditioning left the chart exactly where it was, and that is what independence means. It is the definition, not a consequence of one.",
        ],
        answer: "1/6, unchanged, so the throws are independent",
      },
      practice: [
        {
          ask: "One die. Are '<strong>the face is even</strong>' and 'the face is at least 5' independent?",
          hint: "Work out P(even) and P(even | at least 5) and compare.",
          solution: [
            "P(even) = 3/6 = 1/2.",
            "At least 5 leaves 5 and 6, of which 6 is even, so P(even | at least 5) = 1/2.",
            "The two agree, so the events are independent.",
            "Independence is not about events feeling unrelated. It is about one failing to shift the chart of the other.",
          ],
          answer: "Yes: both are 1/2",
        },
        {
          ask: "Same die. Are 'the face is even' and '<strong>the face is at least 4</strong>' independent?",
          hint: "The same comparison as before. Only the survivors have changed.",
          solution: [
            "P(even) = 1/2 as before.",
            "At least 4 leaves 4, 5 and 6, of which 4 and 6 are even: P(even | at least 4) = 2/3.",
            "2/3 is not 1/2, so the news moved the chart and the two events are not independent.",
            "One face added to the condition was enough. Independence is a numerical coincidence, not a property you can see by looking.",
          ],
          answer: "No: 2/3 against 1/2",
        },
        {
          ask: "Two coins. Are 'the first is heads' and '<strong>the two faces match</strong>' independent?",
          hint: "Write out the four sequences before deciding.",
          solution: [
            "The four equally likely sequences are HH, HT, TH and TT, and two of them match, so P(match) = 2/4 = 1/2.",
            "Given the first is heads, only HH and HT remain, of which one matches: P(match | first is heads) = 1/2.",
            "Equal, so independent, even though 'the two match' is a statement about the first coin as much as the second.",
          ],
          answer: "Yes: both are 1/2",
        },
        {
          ask: "In the table of 1,000 completions above, 150 contained 'Paris' and 36 of the 50 France prompts did. Are '<strong>the prompt mentions France</strong>' and 'the completion contains Paris' independent?",
          hint: "Compare the conditional with the unconditional.",
          solution: [
            "Unconditionally, P(Paris) = 150 / 1000 = 0.15.",
            "Conditioned on a France prompt, P(Paris | France) = 36 / 50 = 0.72.",
            "0.72 is not 0.15, so the two are very far from independent.",
            "The prompt is the condition, and the move from 0.15 to 0.72 is the whole of what prompting does.",
          ],
          answer: "No: 0.72 against 0.15",
        },
      ],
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
  practice: [
    {
      concept: "Fill in four buckets and read the answer off",
      worked: {
        ask: "A test flags <strong>99 of every 100</strong> people who have a disease and raises a false alarm in <strong>1 of every 100</strong> who do not. The disease affects 1 person in 1,000. You test positive. What is the chance you have it?",
        solution: [
          "Leave the formula alone and screen 100,000 people on paper.",
          "The base rate splits the crowd: 100000 / 1000 = 100 have the disease, and 100000 - 100 = 99900 do not.",
          "Of the 100 who have it, the test flags 100 x 0.99 = 99 and misses 1.",
          "Of the 99,900 who do not, it raises 99900 x 0.01 = 999 false alarms and clears the rest.",
          "Now pile every positive result together: 99 + 999 = 1098, of whom only 99 are ill.",
          "So the answer is 99 / 1098, which cancels to 11/122, a shade under 1/11.",
          "A test wrong once in a hundred, and a positive still leaves you about 9% likely to be ill. The 999 false alarms came from a group a thousand times larger.",
        ],
        answer: "99/1098 = 11/122, about 9%",
      },
      practice: [
        {
          ask: "The same test, 99 in 100 flagged and 1 in 100 falsely alarmed, but the disease now affects <strong>1 person in 100</strong>. Rerun the count on 100,000 people.",
          hint: "Only the first split changes. The two multiplications keep their shape.",
          solution: [
            "100000 / 100 = 1000 have the disease, leaving 100000 - 1000 = 99000 who do not.",
            "True positives: 1000 x 0.99 = 990.",
            "False alarms: 99000 x 0.01 = 990.",
            "All positives: 990 + 990 = 1980, so the answer is 990 / 1980 = 1/2.",
            "Ten times the base rate took a positive from about 9% to exactly 50%, with the test untouched.",
          ],
          answer: "1/2",
        },
        {
          ask: "Same test again, with the disease affecting <strong>1 person in 10</strong>. What does a positive mean now?",
          hint: "Same three lines. Watch which bucket has become the big one.",
          solution: [
            "100000 / 10 = 10000 have the disease and 100000 - 10000 = 90000 do not.",
            "True positives: 10000 x 0.99 = 9900.",
            "False alarms: 90000 x 0.01 = 900.",
            "All positives: 9900 + 900 = 10800, and 9900 / 10800 = 11/12.",
            "About 92%. One unchanged test has meant 9%, 50% and 92% across three crowds.",
          ],
          answer: "11/12, about 92%",
        },
        {
          ask: "Back to 1 in 1,000. Of the 100,000 screened, how many people does this test get wrong, and what is its <strong>accuracy</strong>? Compare with a lazy test that calls everybody negative.",
          hint: "Wrong means a missed case or a false alarm, and you already counted both.",
          solution: [
            "From the worked count: 1 missed case and 999 false alarms, so 1 + 999 = 1000 people get the wrong answer.",
            "That leaves 100000 - 1000 = 99000 right, an accuracy of 99000 / 100000 = 0.99.",
            "The lazy test is wrong only on the 100 who are ill: 99900 / 100000 = 0.999.",
            "The lazy test scores higher and is worth nothing. Accuracy is dominated by the big bucket, which is why nobody judges a rare-event detector on it.",
          ],
          answer: "1,000 wrong and 99% accurate, beaten by a test that says no to everybody",
        },
        {
          ask: "Someone hears '99% accurate' and concludes that a positive result means a <strong>99% chance</strong> of being ill. Which number have they used in place of which?",
          hint: "Write both conditionals out in words and see which direction the 99 belongs to.",
          solution: [
            "The 99 is P(positive | ill): of the people who are ill, 99 in 100 get flagged.",
            "The question asks for P(ill | positive): of the people flagged, how many are ill.",
            "Those two divide by different totals, the 100 who are ill and the 1,098 who are flagged.",
            "99 / 100 = 0.99 and 99 / 1098 = 0.0902. Same numerator, two answers an order of magnitude apart.",
          ],
          answer: "They read P(positive | ill) as P(ill | positive)",
        },
      ],
    },
    {
      concept: "Hold the test fixed and move the base rate",
      worked: {
        ask: "The lesson's test flags 99 in 100 of the ill and raises a false alarm in <strong>5 in 100</strong> of the healthy. At a base rate of 1 in 10, what does a positive mean? Count 10,000 people.",
        solution: [
          "10000 / 10 = 1000 have the disease and 10000 - 1000 = 9000 do not.",
          "True positives: 1000 x 0.99 = 990.",
          "False alarms: 9000 x 0.05 = 450.",
          "All positives: 990 + 450 = 1440.",
          "So the answer is 990 / 1440 = 11/16, which is 0.6875.",
          "The lesson quotes 68.8% for this case, and this headcount is where that number came from.",
        ],
        answer: "11/16, about 69%",
      },
      practice: [
        {
          ask: "The same 99-and-5 test at a base rate of <strong>1 in 1,000</strong>. Count 100,000 people.",
          hint: "Watch the false-alarm bucket: it is drawn from almost everybody.",
          solution: [
            "100 have the disease and 99900 do not.",
            "True positives: 100 x 0.99 = 99.",
            "False alarms: 99900 x 0.05 = 4995.",
            "All positives: 99 + 4995 = 5094, so the answer is 99 / 5094, which cancels to 11/566.",
            "Is that above or below 2%? Cross-multiply: 11 x 100 = 1100 against 2 x 566 = 1132, so it is a shade under 2%.",
          ],
          answer: "11/566, about 1.9%",
        },
        {
          ask: "A fraud detector flags <strong>99%</strong> of fraudulent transactions and 1% of legitimate ones. Fraud runs at 1 transaction in 10,000. Out of a million transactions, how many alarms, and what share of them is real?",
          hint: "A million transactions at one in ten thousand. How many frauds is that?",
          solution: [
            "Fraudulent: 1000000 / 10000 = 100. Legitimate: 1000000 - 100 = 999900.",
            "Real alarms: 100 x 0.99 = 99.",
            "False alarms: 999900 x 0.01 = 9999.",
            "Total alarms: 99 + 9999 = 10098, and 99 x 102 = 10098, so the real share is exactly 1/102.",
            "Roughly one alarm in a hundred is worth opening. The operators are not reading a detector's output so much as noise with a signal in it.",
          ],
          answer: "10,098 alarms, of which 1 in 102 is real",
        },
        {
          ask: "Keep that fraud detector exactly as it is. How common would fraud have to be for <strong>half</strong> the alarms to be real?",
          hint: "Half real means the two alarm buckets are the same size.",
          solution: [
            "Half real means true alarms equal false alarms.",
            "Out of N transactions at a fraud rate b, the true alarms number N x b x 0.99 and the false ones N x (1 - b) x 0.01.",
            "Set them equal and cancel N: 0.99b = 0.01(1 - b), so 99b = 1 - b and 100b = 1.",
            "So b = 1/100: fraud would have to be a hundred times more common than it is.",
          ],
          answer: "A base rate of 1 in 100",
        },
        {
          ask: "Two teams argue about that detector. One says 'it catches 99% of fraud, it is excellent'. The other says 'only 1% of its alarms are real, it is useless'. Using the counts above, which is right?",
          hint: "Check whether the two are even talking about the same conditional.",
          solution: [
            "Both are right, and they are quoting different conditionals out of the same four buckets.",
            "99 of the 100 frauds were caught: that is P(alarm | fraud) = 0.99.",
            "99 of the 10,098 alarms were fraud: that is P(fraud | alarm) = 1/102.",
            "No amount of tuning reconciles them, because the gap is made by the base rate rather than by the model.",
          ],
          answer: "Both: they are two different conditionals",
        },
      ],
    },
    {
      concept: "The same count written as Bayes' rule",
      worked: {
        ask: "Redo the first worked example in symbols: prior <strong>0.001</strong>, P(positive | ill) = 0.99, P(positive | healthy) = 0.01.",
        solution: [
          "Ill and positive: 0.001 x 0.99 = 0.00099.",
          "Healthy and positive: 0.999 x 0.01 = 0.00999.",
          "A positive happens at all with weight 0.00099 + 0.00999 = 0.01098.",
          "Divide: 0.00099 / 0.01098 = 0.0902.",
          "That is the headcount again with every number divided by 100,000. The formula is bookkeeping for the four buckets, not a second idea.",
        ],
        answer: "0.0902",
      },
      practice: [
        {
          ask: "Prior <strong>0.2</strong>. The evidence has probability 0.6 if the hypothesis holds and 0.1 if it does not. What is the posterior?",
          hint: "Two products, one sum, one division.",
          solution: [
            "Hypothesis and evidence: 0.2 x 0.6 = 0.12.",
            "Not the hypothesis, evidence anyway: 0.8 x 0.1 = 0.08.",
            "The evidence turns up at all with weight 0.12 + 0.08 = 0.2.",
            "Posterior: 0.12 / 0.2 = 0.6.",
            "Belief went from 0.2 to 0.6 because the evidence was 0.6 / 0.1 = 6 times likelier under the hypothesis than against it.",
          ],
          answer: "0.6",
        },
        {
          ask: "Prior <strong>0.5</strong>, with the evidence at probability 0.8 under the hypothesis and 0.4 against it. Posterior?",
          hint: "With a prior of 0.5 the two branches start level.",
          solution: [
            "0.5 x 0.8 = 0.4 and 0.5 x 0.4 = 0.2.",
            "Total weight on the evidence: 0.4 + 0.2 = 0.6.",
            "Posterior: 0.4 / 0.6 = 2/3.",
            "From an even prior the posterior is just the two likelihoods rescaled to add to 1, here 0.8 against 0.4.",
          ],
          answer: "2/3",
        },
        {
          ask: "Prior <strong>0.3</strong>, with the evidence equally likely either way, 0.5 under the hypothesis and 0.5 against. Posterior? Say what happened.",
          hint: "Do the arithmetic before guessing.",
          solution: [
            "0.3 x 0.5 = 0.15 and 0.7 x 0.5 = 0.35.",
            "Total: 0.15 + 0.35 = 0.5.",
            "Posterior: 0.15 / 0.5 = 0.3, exactly the prior.",
            "Evidence that is as likely either way carries no information, and the rule hands the prior straight back.",
          ],
          answer: "0.3, unchanged",
        },
        {
          ask: "A posterior comes out <strong>smaller</strong> than the prior. What does that tell you about the two likelihoods, with no numbers at all?",
          hint: "Which of the two branches took the larger share of the evidence?",
          solution: [
            "The posterior is the hypothesis branch divided by both branches together.",
            "It exceeds the prior exactly when the evidence was likelier under the hypothesis than against it.",
            "So a posterior below the prior means P(evidence | hypothesis) is smaller than P(evidence | not hypothesis).",
            "The evidence counted against the hypothesis. Nothing about Bayes' rule says an update has to be upwards.",
          ],
          answer: "The evidence was less likely under the hypothesis than against it",
        },
      ],
    },
    {
      concept: "A second test, counted as odds",
      worked: {
        ask: "After one positive from the 99-and-1 test at a base rate of 1 in 1,000, the positives stood at <strong>99 ill against 999 healthy</strong>. Run a second, independent test on exactly those people. What does a second positive mean?",
        solution: [
          "Carry the two buckets forward: 99 ill and 999 healthy, every one of them already flagged once.",
          "The second test flags the ill side with chance 0.99 and the healthy side with chance 0.01, a ratio of 0.99 / 0.01 = 99 to 1.",
          "So multiply the two sides by 99 and by 1: 99 x 99 = 9801 ill against 999 x 1 = 999 healthy.",
          "Cancel. Divide both by 9: 9801 / 9 = 1089 and 999 / 9 = 111. Divide both by 3: 1089 / 3 = 363 and 111 / 3 = 37.",
          "The two sides now add to 363 + 37 = 400, so the answer is 363 / 400 = 0.9075.",
          "Carrying a ratio instead of two separate probabilities saves you the shared total at every step.",
        ],
        answer: "363/400, about 91%",
      },
      practice: [
        {
          ask: "Same test and same base rate, but start from scratch and go straight to <strong>two positives</strong> in odds form: the prior odds are 1 to 999, and each positive multiplies them by 0.99 / 0.01.",
          hint: "That multiplier is a whole number. Apply it twice.",
          solution: [
            "Each positive multiplies the odds by 0.99 / 0.01 = 99.",
            "Two positives multiply them by 99 x 99 = 9801.",
            "So the odds run from 1 to 999 up to 9801 to 999, which cancels to 363 to 37 as before.",
            "Posterior: 363 / 400 = 0.9075, the same answer as taking the two tests one at a time.",
          ],
          answer: "363/400, about 91%",
        },
        {
          ask: "The same person tests <strong>positive and then negative</strong>. Where does that leave them?",
          hint: "A negative multiplies the odds by P(negative | ill) / P(negative | healthy).",
          solution: [
            "A positive multiplies the odds by 0.99 / 0.01 = 99.",
            "A negative multiplies them by 0.01 / 0.99, which is 1/99.",
            "The two factors cancel: 99 x (1/99) = 1.",
            "So the odds are back at 1 to 999, exactly where they started. One result each way says nothing whatsoever.",
          ],
          answer: "Back at the base rate, 1 in 1,000",
        },
        {
          ask: "Starting from 1 in 1,000 with this test, how many positives in a row does it take before being ill is <strong>more likely than not</strong>?",
          hint: "More likely than not means the odds pass 1 to 1.",
          solution: [
            "Prior odds 1 to 999, and each positive multiplies the first side by 99.",
            "After one: 99 to 999, and 99 is still well below 999.",
            "After two: 9801 to 999, and 9801 is above 999, so two is enough.",
            "Two positives put it at 363 / 400 = 0.9075, so the crossing is not a near thing once it happens.",
          ],
          answer: "Two",
        },
        {
          ask: "Why does the second test have to be <strong>independent</strong> of the first? What breaks if you simply rerun the same test on the same sample?",
          hint: "Ask where the first false alarm came from.",
          solution: [
            "The odds were multiplied by 99 a second time because the second result carried fresh information.",
            "If a person's false alarm came from something stable about them, the same test on the same sample raises it again almost for certain.",
            "Then P(positive again | healthy) is far above 0.01, and the multiplier falls far below 99.",
            "Repeating a correlated test feels like confirmation and adds close to nothing. Independence is an assumption, and it is usually the one that fails.",
          ],
          answer:
            "A correlated repeat multiplies the odds by much less than 99, perhaps by nothing",
        },
      ],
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
  practice: [
    {
      concept: "Score a setting with the likelihood of the data",
      worked: {
        ask: "A bent coin gives <strong>3 heads in 5 flips</strong>. Score the settings p = 0.4, p = 0.6 and p = 0.8, and say which the data prefers.",
        solution: [
          "The data is fixed now. For any p, the chance of this run is p three times over for the heads and (1 - p) twice for the tails.",
          "At p = 0.4: 0.4 x 0.4 x 0.4 = 0.064 and 0.6 x 0.6 = 0.36, so the score is 0.064 x 0.36 = 0.02304.",
          "At p = 0.6: 0.6 x 0.6 x 0.6 = 0.216 and 0.4 x 0.4 = 0.16, so the score is 0.216 x 0.16 = 0.03456.",
          "At p = 0.8: 0.8 x 0.8 x 0.8 = 0.512 and 0.2 x 0.2 = 0.04, so the score is 0.512 x 0.04 = 0.02048.",
          "The largest is 0.03456, at p = 0.6, which is 3/5: the fraction of heads you actually saw.",
          "These three numbers do not add to anything in particular, and are not meant to. A likelihood is a score for a setting, not a probability of it.",
        ],
        answer: "p = 0.6, with likelihood 0.03456",
      },
      practice: [
        {
          ask: "<strong>2 heads in 3 flips</strong>. Score p = 1/2 against p = 2/3.",
          hint: "Fractions stay exact here. Put the two scores over a common denominator at the end.",
          solution: [
            "The score is p squared for the two heads times (1 - p) for the tail.",
            "At p = 1/2: (1/4) x (1/2) = 1/8.",
            "At p = 2/3: (4/9) x (1/3) = 4/27.",
            "Over a common denominator of 216: 1/8 = 27/216 and 4/27 = 32/216.",
            "32 beats 27, so p = 2/3 wins, and 2/3 is again the fraction of heads.",
          ],
          answer: "p = 2/3, by 32/216 against 27/216",
        },
        {
          ask: "<strong>1 head in 3 flips</strong>. Score p = 1/3 against p = 1/2, and predict the winner before you compute.",
          hint: "The fraction of heads is 1/3. Does the peak go anywhere else?",
          solution: [
            "The score is p for the head times (1 - p) squared for the two tails.",
            "At p = 1/3: (1/3) x (4/9) = 4/27.",
            "At p = 1/2: (1/2) x (1/4) = 1/8.",
            "Over 216: 4/27 = 32/216 and 1/8 = 27/216, so p = 1/3 wins.",
            "The same two numbers as the previous problem, mirrored, because heads and tails have swapped roles.",
          ],
          answer: "p = 1/3",
        },
        {
          ask: "You saw at least one head and at least one tail. Explain, without computing anything, why <strong>p = 0 and p = 1</strong> can never be the answer.",
          hint: "What does a product do when one of its factors is zero?",
          solution: [
            "The score is a product with one factor per flip: p for each head and 1 - p for each tail.",
            "At p = 0 every head contributes a factor of 0, so the whole product is 0.",
            "At p = 1 every tail contributes 1 - 1 = 0, so again the product is 0.",
            "Any p strictly between gives a positive score, so the ends are the worst settings available rather than the best.",
          ],
          answer: "A single zero factor kills the whole product",
        },
        {
          ask: "<strong>2 heads in 2 flips</strong>. Which p maximises the likelihood, and would you bet on that coin never showing tails?",
          hint: "Write the score down first; it is very short.",
          solution: [
            "The score is p x p, which climbs all the way to p = 1.",
            "So the maximum likelihood estimate is p = 1.",
            "But a perfectly fair coin produces two heads in two flips 0.5 x 0.5 = 0.25 of the time, so one run in four would have handed you this.",
            "The estimate is the best guess the data supports, and this data supports almost nothing.",
          ],
          answer: "p = 1, and no: a fair coin does this one time in four",
        },
      ],
    },
    {
      concept: "The peak sits at the fraction of heads",
      worked: {
        ask: "A coin is flipped <strong>20 times and lands heads 12</strong>. Give the maximum likelihood estimate, and then give it for 7 heads in 10 and for 1 head in 4.",
        solution: [
          "For this model the peak always lands at the heads count over the flip count.",
          "12 heads in 20: 12/20 = 0.6.",
          "7 heads in 10: 7/10 = 0.7, which is the lesson's coin.",
          "1 head in 4: 1/4 = 0.25.",
          "No machinery is needed to find these. The machinery exists to tell you what the obvious summary is when the model is not a coin.",
        ],
        answer: "0.6, then 0.7, then 0.25",
      },
      practice: [
        {
          ask: "Eight flips give an estimate of <strong>p = 0.25</strong>. How many heads were there?",
          hint: "Run the rule backwards.",
          solution: [
            "The estimate is heads divided by flips, so heads = 0.25 x 8 = 2.",
            "Check: 2/8 = 0.25.",
          ],
          answer: "2 heads",
        },
        {
          ask: "Twelve flips give an estimate of <strong>2/3</strong>. How many heads, and how many tails?",
          hint: "Two thirds of twelve.",
          solution: ["Heads: (2/3) x 12 = 8.", "Tails: 12 - 8 = 4.", "Check: 8/12 = 2/3."],
          answer: "8 heads and 4 tails",
        },
        {
          ask: "One coin gives 7 heads in 10, another gives <strong>70 heads in 100</strong>. The estimate is 0.7 either way. What is different about the two?",
          hint: "The lesson's two curves answer this.",
          solution: [
            "The peak is in the same place, because the fraction of heads is the same.",
            "The curve around the peak is not. The lesson puts the wobble at about 0.145 for 10 flips and 0.046 for 100.",
            "Ten times the data bought about three times the precision, because the wobble falls with the square root of the count.",
            "The same claim is being made with very different confidence, and the number 0.7 carries none of that.",
          ],
          answer: "The same estimate, roughly three times tighter",
        },
        {
          ask: "A fair coin gives 7 or more heads in 10 flips <strong>17.2%</strong> of the time. You see 7 heads in 10 and a colleague calls the coin bent. Answer with a number.",
          hint: "How often would a fair coin have handed you this result or better?",
          solution: [
            "The estimate 0.7 is correct, and it is not evidence that p differs from 0.5.",
            "Roughly one fair coin in six, 17.2 in every 100, produces 7 or more heads in 10 flips.",
            "So this data is entirely ordinary for a fair coin and shows nothing.",
            "To tell 0.5 from 0.7 you need a curve narrow enough that the two do not overlap, and 10 flips never gets there.",
          ],
          answer: "A fair coin does this 17.2% of the time, so the data decides nothing",
        },
      ],
    },
    {
      concept: "How much better is one setting than another",
      worked: {
        ask: "Still <strong>3 heads in 5 flips</strong>. How many times more likely is p = 0.6 than p = 0.4? Do it without computing either score.",
        solution: [
          "Divide one score by the other and the flips separate: each head contributes 0.6 / 0.4 and each tail contributes 0.4 / 0.6.",
          "0.6 / 0.4 = 3/2, and there are three heads: (3/2) x (3/2) x (3/2) = 27/8.",
          "0.4 / 0.6 = 2/3, and there are two tails: (2/3) x (2/3) = 4/9.",
          "Multiply the two: (27/8) x (4/9) = 108/72 = 3/2.",
          "So the data favours 0.6 over 0.4 by exactly half again. Check it against the worked scores: 0.03456 / 0.02304 = 1.5.",
        ],
        answer: "1.5 times",
      },
      practice: [
        {
          ask: "<strong>4 heads in 6 flips</strong>. How many times more likely is p = 2/3 than p = 1/2?",
          hint: "One factor per head, one per tail, exactly as in the worked example.",
          solution: [
            "Each head contributes (2/3) / (1/2) = 4/3, and there are four of them: (4/3) x (4/3) x (4/3) x (4/3) = 256/81.",
            "Each tail contributes (1/3) / (1/2) = 2/3, and there are two: (2/3) x (2/3) = 4/9.",
            "Multiply: (256/81) x (4/9) = 1024/729.",
            "Is that above 1.4? 729 x 1.4 = 1020.6, and 1024 is above it, so yes, a little over.",
          ],
          answer: "1024/729, a little over 1.4 times",
        },
        {
          ask: "<strong>1 head and 1 tail</strong> in two flips. Compare p = 0.3 with p = 0.7.",
          hint: "Write both scores out before deciding they must differ.",
          solution: [
            "At p = 0.3 the score is 0.3 x 0.7 = 0.21.",
            "At p = 0.7 the score is 0.7 x 0.3 = 0.21.",
            "The ratio is 1: this data cannot tell the two settings apart at all.",
            "One head and one tail is perfectly symmetric evidence, and the curve it produces is symmetric about 0.5.",
          ],
          answer: "Equally likely, ratio 1",
        },
        {
          ask: "For some run of flips, p = 0.6 turns out <strong>exactly as likely</strong> as p = 0.4. What can you say about the run?",
          hint: "Use the ratio form: what has to happen between the head factors and the tail factors?",
          solution: [
            "Each head multiplies the ratio by 0.6 / 0.4 = 1.5, and each tail multiplies it by 0.4 / 0.6, which is 1 / 1.5.",
            "For the ratio to come out at 1, those factors have to cancel exactly.",
            "That needs equal numbers of heads and tails.",
            "Any balanced run does it: 1 and 1, 5 and 5, 500 and 500. The ratio depends on the difference between the counts, not on how many flips there were.",
          ],
          answer: "Heads and tails came up the same number of times",
        },
      ],
    },
    {
      concept: "Turning the product into a sum",
      worked: {
        ask: "The lesson's table gives the negative log-likelihood of <strong>7 heads in 10</strong> as 6.93 at p = 0.5. Use it to recover the cost of a single flip at p = 0.5, then find the cost of 20 flips at that setting.",
        solution: [
          "Taking a log turns the product of ten factors into a sum of ten terms, one per flip.",
          "At p = 0.5 every flip carries the same term, heads or tails alike, because 1 - 0.5 = 0.5.",
          "So the ten terms are equal and each is 6.93 / 10 = 0.693.",
          "Twenty flips at p = 0.5 is twenty copies of it: 20 x 0.693 = 13.86.",
          "Notice what the log bought. A product of twenty numbers below 1, which runs a computer out of digits, became a sum of twenty copies of 0.693.",
        ],
        answer: "0.693 per flip, and 13.86 over twenty flips",
      },
      practice: [
        {
          ask: "The lesson's table gives 6.93 at p = 0.5, <strong>6.11</strong> at p = 0.7 and 7.64 at p = 0.9, all for 7 heads in 10. Which setting does the data prefer, and does that agree with the likelihoods?",
          hint: "This quantity is a cost. Which way does a cost point?",
          solution: [
            "The negative log-likelihood is the likelihood turned upside down, so smaller is better.",
            "The smallest of 6.93, 6.11 and 7.64 is 6.11, at p = 0.7.",
            "The likelihood curve put its peak at p = 0.7 as well, which is 7/10.",
            "Maximising the likelihood and minimising the negative log-likelihood are one move. Only the sign and the scale differ.",
          ],
          answer: "p = 0.7, agreeing with the likelihood peak",
        },
        {
          ask: "A single flip at p = 0.5 costs 0.693. What does a run of <strong>100 flips</strong> cost at p = 0.5, and what does that say about comparing runs of different lengths?",
          hint: "Every flip contributes the same amount at this one setting.",
          solution: [
            "100 x 0.693 = 69.3.",
            "A longer run always costs more, at any setting, because there are simply more terms in the sum.",
            "So totals cannot be compared across runs of different lengths. Divide by the count to get a cost per flip.",
            "That is exactly why a training loss is reported as an average per example rather than as a total.",
          ],
          answer: "69.3, and totals must be divided by the count before they can be compared",
        },
        {
          ask: "Two settings have negative log-likelihoods <strong>6.11 and 6.93</strong>. Someone calls the second 'about 13% worse'. Why is that the wrong way to read the gap?",
          hint: "The quantity is a log. What does a difference of logs correspond to?",
          solution: [
            "A difference of logs is a ratio of the things the logs came from.",
            "So the gap 6.93 - 6.11 = 0.82 says the two likelihoods stand in some fixed ratio, not that one cost is 13% above the other.",
            "The lesson's own likelihoods bear it out: 0.00222 against 0.00098, a little over twice.",
            "Percentages of a log mean nothing. Differences of a log are the thing to read.",
          ],
          answer: "A gap in logs is a ratio of likelihoods, not a percentage of a cost",
        },
      ],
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
  practice: [
    {
      concept: "The cost reads one number: the weight on the true class",
      worked: {
        ask: "The sorter answers <strong>cat 0.60, dog 0.25, fox 0.10, owl 0.05</strong>. Give the cost when the photograph is a cat, and again when it is a fox. The lesson's table gives 0.60 a cost of 0.51 and 0.10 a cost of 2.30.",
        solution: [
          "The cost is the negative log of the weight on the true class, and no other bar is read directly.",
          "If the photograph is a cat, the number read is 0.60, so the cost is 0.51.",
          "If it is a fox, the number read is 0.10, so the cost is 2.30.",
          "The same four bars, the same model, and the cost differs by a factor of about four and a half: 0.51 x 4.5 = 2.295.",
          "The other three bars are not so much ignored as spoken for. All four came out of one total of 1, so lifting the true one pushes the rest down.",
        ],
        answer: "0.51 as a cat, 2.30 as a fox",
      },
      practice: [
        {
          ask: "A prediction reads <strong>dog 0.30, fox 0.40, owl 0.20</strong>, and the weight on cat has been rubbed out. The photograph is a cat. Find the cost. (From the table: 0.90 costs 0.11, 0.60 costs 0.51, 0.30 costs 1.20, 0.10 costs 2.30.)",
          hint: "A prediction is a distribution before it is anything else.",
          solution: [
            "The four weights have to add to 1.",
            "The three you can read add to 0.30 + 0.40 + 0.20 = 0.9.",
            "So cat carries 1 - 0.9 = 0.1.",
            "The photograph is a cat, so the cost reads 0.1, and the table gives 2.30.",
          ],
          answer: "2.30",
        },
        {
          ask: "Two models both call this photograph correctly: A puts <strong>0.60</strong> on the true class and B puts 0.90. Their accuracy is identical. How do their costs compare? (0.60 costs 0.51; 0.90 costs 0.11.)",
          hint: "Accuracy reads which bar is tallest. The loss reads how tall it is.",
          solution: [
            "Accuracy only asks whether the true class won, and for both models it did.",
            "The cost asks how much weight the model was willing to commit: 0.51 for A against 0.11 for B.",
            "0.11 x 4 = 0.44, which is below 0.51, so A is punished rather more than four times as hard for the same correct answer.",
            "This is why a model's loss can improve for thousands of steps while its accuracy does not move at all.",
          ],
          answer: "0.51 against 0.11, more than four times",
        },
        {
          ask: "The sorter puts 0.97 on dog and <strong>0.01</strong> on cat, and the photograph is a cat. Then the two are swapped: 0.97 on cat, photograph still a cat. The costs are 4.61 and 0.03. Why is the gap so large when the numbers are the same?",
          hint: "Look at where the cost curve is steep and where it is flat.",
          solution: [
            "The curve is flat near p = 1 and runs off the top as p approaches 0.",
            "Between 0.97 and 1 there is almost nothing left to lose: 0.03.",
            "Between 0.01 and 0 there is no bottom at all: 4.61.",
            "0.03 x 150 = 4.5, so the costs stand about 150 apart, and the asymmetry is deliberate. A loss that forgave confident mistakes would pay a model to bluff.",
          ],
          answer: "The curve is flat at the top and unbounded at the bottom: 0.03 against 4.61",
        },
      ],
    },
    {
      concept: "Which of two predictions is punished more",
      worked: {
        ask: "The photograph is a <strong>cat</strong>. Model A answers cat 0.60, dog 0.25, fox 0.10, owl 0.05. Model B answers cat 0.30, dog 0.60, fox 0.05, owl 0.05. Which costs more, by how much, and why?",
        solution: [
          "Check both are distributions: 0.60 + 0.25 + 0.10 + 0.05 = 1, and 0.30 + 0.60 + 0.05 + 0.05 = 1.",
          "Only the true class is read: 0.60 for A and 0.30 for B.",
          "The cost falls as the weight on the truth rises, so B, with less on cat, costs more. No logs are needed to settle that.",
          "From the lesson's table: 0.51 for A and 1.20 for B, a gap of 1.20 - 0.51 = 0.69.",
          "B is also wrong, since dog is its tallest bar, but the cost never looked at that. It only looked at 0.30.",
        ],
        answer: "B, at 1.20 against 0.51",
      },
      practice: [
        {
          ask: "The photograph is a <strong>fox</strong>. Model A puts 0.10 on fox and model B puts 0.30. Which is punished more, and by how much? (0.10 costs 2.30; 0.30 costs 1.20.)",
          hint: "The other classes never enter the comparison.",
          solution: [
            "Read the fox bar from each: 0.10 and 0.30.",
            "More weight on the truth means less cost, so A is punished more.",
            "2.30 - 1.20 = 1.10.",
            "Tripling the weight on the true class, from 0.10 to 0.30, took 1.10 off the cost.",
          ],
          answer: "A, by 1.10",
        },
        {
          ask: "A model that has learned nothing spreads <strong>0.25</strong> over all four classes. What does it cost, and how does that compare with the batch loss of 1.16 the lesson quotes?",
          hint: "0.25 is not in the table, but 0.30 is, and the cost only moves one way as the weight moves.",
          solution: [
            "The cost is the same whatever the photograph turns out to be, because every class carries the same 0.25.",
            "0.25 is below 0.30, and the cost rises as the weight falls, so this cost is above the 1.20 the table gives for 0.30.",
            "The lesson's batch loss is 1.16, which is below 1.20 and therefore below this.",
            "So that batch does beat guessing, and only just. A loss near 1.2 on four classes is a model barely off the floor.",
          ],
          answer: "Above 1.20, so worse than the lesson's batch loss of 1.16",
        },
        {
          ask: "A model already puts 0.95 on the true class of one photograph. Its optimiser has one step left. Would it rather spend that step here or on a photograph where the true class sits at <strong>0.10</strong>? (0.95 costs 0.05; 0.10 costs 2.30.)",
          hint: "Compare what there is left to gain in each case.",
          solution: [
            "The first photograph costs 0.05, so even a perfect answer saves only 0.05.",
            "The second costs 2.30, so there is 2.30 on the table.",
            "The step goes where the cost is, and that is the second photograph.",
            "This is the same fact as a batch being dominated by its worst examples. The loss is steep exactly where the model is wrong.",
          ],
          answer: "The one at 0.10: 2.30 to gain against 0.05",
        },
        {
          ask: "Two predictions put <strong>the same 0.60</strong> on the true class, but one spreads the remaining 0.40 evenly and the other piles it all onto a single wrong class. Do they cost the same?",
          hint: "Which number does the cost read?",
          solution: [
            "The cost reads the weight on the true class, and that is 0.60 in both.",
            "So both cost 0.51, and cross-entropy cannot tell them apart.",
            "The difference would show up in accuracy once the pile passed 0.60, and in which way the gradients push, but not in this one number.",
            "A loss is a single number, and a single number cannot carry everything you care about.",
          ],
          answer: "Yes, both 0.51",
        },
      ],
    },
    {
      concept: "A batch loss is an average of the per-example costs",
      worked: {
        ask: "Four photographs, with the model putting <strong>0.90, 0.60, 0.30 and 0.10</strong> on their true classes. Find the batch loss. (Costs: 0.11, 0.51, 1.20, 2.30.)",
        solution: [
          "Turn each weight into its cost from the table: 0.11, 0.51, 1.20, 2.30.",
          "Add them: 0.11 + 0.51 + 1.20 + 2.30 = 4.12.",
          "Divide by the count: 4.12 / 4 = 1.03.",
          "Now look at where it came from: 2.30 is more than half of 4.12, out of one photograph in four.",
          "A batch loss is usually a report on a model's worst examples wearing the clothes of an average.",
        ],
        answer: "1.03",
      },
      practice: [
        {
          ask: "Five photographs, with weights <strong>0.99, 0.99, 0.90, 0.90 and 0.60</strong> on their true classes. What is the batch loss? (0.99 costs 0.01; 0.90 costs 0.11; 0.60 costs 0.51.)",
          hint: "Write the five costs down before adding anything.",
          solution: [
            "The costs are 0.01, 0.01, 0.11, 0.11 and 0.51.",
            "Add them: 0.01 + 0.01 + 0.11 + 0.11 + 0.51 = 0.75.",
            "Divide: 0.75 / 5 = 0.15.",
          ],
          answer: "0.15",
        },
        {
          ask: "A batch of four has costs 0.01, 0.01, 0.01 and one more, and the batch loss is <strong>1.16</strong>. Find the missing cost, and the weight behind it.",
          hint: "An average fixes the total.",
          solution: [
            "Four costs averaging 1.16 add to 4 x 1.16 = 4.64.",
            "The three you have add to 0.01 + 0.01 + 0.01 = 0.03.",
            "So the fourth is 4.64 - 0.03 = 4.61.",
            "Reading the lesson's table backwards, 4.61 is the cost of 0.01: the model put one part in a hundred on the right answer.",
          ],
          answer: "4.61, from a weight of 0.01 on the true class",
        },
        {
          ask: "A batch of <strong>100</strong>: ninety-nine of them cost 0.01 and one costs 4.61. What is the batch loss, and what share of it comes from the single bad example?",
          hint: "Ninety-nine copies of 0.01 is an easy product.",
          solution: [
            "The ninety-nine contribute 99 x 0.01 = 0.99.",
            "The total is 0.99 + 4.61 = 5.6, so the batch loss is 5.6 / 100 = 0.056.",
            "The bad example's share is 4.61 / 5.6 = 0.823.",
            "One example in a hundred carrying 82% of the loss. Fixing that one moves the dashboard further than fixing the other ninety-nine.",
          ],
          answer: "0.056, with 82% of it from one example",
        },
      ],
    },
    {
      concept: "Loss and perplexity",
      worked: {
        ask: "A language model reports a loss of <strong>2.0</strong>. The lesson's table gives perplexities 2.72, 7.39, 20.09 and 54.6 for losses of 1.0, 2.0, 3.0 and 4.0. What does 2.0 mean, and what would dropping to 1.0 buy?",
        solution: [
          "Perplexity is the loss undone: raise e to it. At a loss of 2.0 that is 7.39.",
          "Read it as a count of options: the model is as uncertain as somebody choosing evenly among about 7.4 words.",
          "At a loss of 1.0 the count is 2.72, so the field of plausible next words has shrunk from about seven to under three.",
          "Each whole point of loss is the same factor, not the same amount: 7.39 / 2.72 = 2.72 and 20.09 / 7.39 = 2.72.",
          "Loss lives on a log scale. That is why a gap of 0.1 between two models is taken seriously when a gap of 0.1 in accuracy would not be.",
        ],
        answer: "Perplexity 7.39, falling to 2.72",
      },
      practice: [
        {
          ask: "Model A reports a loss of <strong>3.0</strong> and model B a loss of 1.0. How many times more uncertain is A? (Perplexities 20.09 and 2.72.)",
          hint: "Compare the two perplexities, not the two losses.",
          solution: [
            "The losses differ by 3.0 - 1.0 = 2.",
            "In perplexity: 20.09 / 2.72 = 7.39.",
            "So A is choosing among about seven and a half times as many words as B.",
            "A gap of 2 in the loss is always this same factor of 7.39, because two points of loss is e multiplied by itself.",
          ],
          answer: "About 7.4 times",
        },
        {
          ask: "A classifier with <strong>four</strong> classes has learned nothing and answers 0.25 every time. Is its perplexity 4? Say why the number lands where it does.",
          hint: "Perplexity counts the options the model is effectively choosing between.",
          solution: [
            "Perplexity is the size of the evenly weighted field that would leave you as uncertain as the model is.",
            "This model genuinely is choosing evenly among four classes, so that field is the four classes themselves.",
            "So its perplexity is exactly 4, and its loss is whatever number has 4 as its perplexity.",
            "From the table, 4 lies between the perplexities for loss 1.0 and loss 2.0, so the loss is between 1 and 2. The lesson's batch loss of 1.16 sits in that band, which is a sobering place for a four-class model to be.",
          ],
          answer: "Yes, exactly 4",
        },
        {
          ask: "A team cuts their model's loss from 4.0 to 3.0 and calls it a <strong>25% improvement</strong>. What is the honest way to report it? (Perplexities 54.6 and 20.09.)",
          hint: "A percentage of a log does not mean what it looks like.",
          solution: [
            "4.0 to 3.0 is indeed a quarter off the loss, but the loss is a log, and a quarter off a log is not a quarter off anything real.",
            "In perplexity the move runs from 54.6 to 20.09.",
            "54.6 / 20.09 = 2.72, so the field of plausible words shrank by a factor of e.",
            "Any drop of one point in loss is that same factor, whether it runs from 4 to 3 or from 2 to 1. The percentage changes; the thing it describes does not.",
          ],
          answer: "Perplexity fell from 54.6 to 20.09, a factor of about 2.7",
        },
      ],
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
  practice: [
    {
      concept: "Greedy against drawing from the bag",
      worked: {
        ask: "The chart after 'The cat sat on the' reads <strong>mat 0.64, floor 0.16, roof 0.08, sofa 0.06, bed 0.04, grass 0.02</strong>. What does greedy decoding return, and what would 100 draws from the bag return?",
        solution: [
          "Greedy takes the tallest bar, so it returns 'mat', and it returns 'mat' every time you run it.",
          "Sampling turns each weight into a count out of 100: 100 x 0.64 = 64 tickets for 'mat'.",
          "The rest: 100 x 0.16 = 16, then 100 x 0.08 = 8, then 100 x 0.06 = 6, then 100 x 0.04 = 4, then 100 x 0.02 = 2.",
          "Check the bag is full: 64 + 16 + 8 + 6 + 4 + 2 = 100.",
          "So the two rules disagree on 100 - 64 = 36 draws in a hundred. The chart keeps 0.36 of its weight off the top word, and greedy spends none of it.",
        ],
        answer: "'mat' every time; about 64, 16, 8, 6, 4 and 2 out of 100",
      },
      practice: [
        {
          ask: "A different position gives <strong>a 0.5, b 0.3, c 0.2</strong>. What does greedy return, and what counts would you expect from 200 draws?",
          hint: "An expected count is the weight times the number of draws, once per word.",
          solution: [
            "Greedy returns 'a', the tallest bar.",
            "200 x 0.5 = 100, then 200 x 0.3 = 60, then 200 x 0.2 = 40.",
            "Check: 100 + 60 + 40 = 200.",
          ],
          answer: "'a'; about 100, 60 and 40",
        },
        {
          ask: "At another position the top word carries <strong>0.98</strong>. Over 100 draws, how often do greedy and sampling disagree, and what does that say about where the decoder matters?",
          hint: "A disagreement is any draw that is not the top word.",
          solution: [
            "Greedy returns the top word 100 times out of 100.",
            "Sampling returns it about 100 x 0.98 = 98 times, so the two differ on about 100 - 98 = 2 draws.",
            "At the lesson's position, where the top word held 0.64, they differed on 36.",
            "The decoder only matters where the model is unsure. At a confident position every decoder returns the same word.",
          ],
          answer: "About 2 draws in 100, against 36 at the lesson's position",
        },
        {
          ask: "A two-word chart. Over 500 draws you expect the first word <strong>400</strong> times. What are the two weights?",
          hint: "Run the expected-count multiplication backwards.",
          solution: [
            "An expected count is the weight times the draws, so the first weight is 400 / 500 = 0.8.",
            "There are only two words, so the second is 1 - 0.8 = 0.2.",
            "Check: 500 x 0.2 = 100, and 400 + 100 = 500.",
          ],
          answer: "0.8 and 0.2",
        },
        {
          ask: "Someone says sampling 'makes the model more creative, because it can produce words the model would not have chosen'. Using the bag, say what is wrong with the second half of that sentence.",
          hint: "Where did the tickets in the bag come from?",
          solution: [
            "Every ticket in the bag was written by the model: 'grass' is in there because the model gave it 0.02.",
            "Sampling invents nothing and removes nothing. It stops discarding the 0.36 that greedy throws away.",
            "A word with weight 0 has no ticket, so it is never drawn, at any setting.",
            "So sampling cannot produce a word the model would not have chosen. It produces words the model ranked below first.",
          ],
          answer: "Nothing is invented: every outcome was already in the chart",
        },
      ],
    },
    {
      concept: "Top-k: cut the tail, then rescale",
      worked: {
        ask: "Apply <strong>top-k with k = 2</strong> to the lesson's chart (0.64, 0.16, 0.08, 0.06, 0.04, 0.02).",
        solution: [
          "Keep the two highest words and bin the other four.",
          "The survivors held 0.64 + 0.16 = 0.8 between them.",
          "That is not a distribution, so divide each survivor by 0.8: 0.64 / 0.8 = 0.8, and 0.16 / 0.8 = 0.2.",
          "Check: 0.8 + 0.2 = 1.",
          "This is exactly the rescaling from conditional probability, with 'the word is one of the top two' as the evidence.",
          "'mat' was four times 'floor' before, and 0.8 / 0.2 = 4 after. Cutting the tail never touches the survivors' ratios.",
        ],
        answer: "mat 0.8, floor 0.2",
      },
      practice: [
        {
          ask: "A chart reads <strong>0.5, 0.25, 0.15, 0.10</strong>. Apply top-k with k = 2.",
          hint: "Add the survivors first; their total is what you divide by.",
          solution: [
            "The two highest hold 0.5 + 0.25 = 0.75.",
            "0.5 / 0.75 = 2/3, and 0.25 / 0.75 = 1/3.",
            "Check: 2/3 + 1/3 = 1.",
          ],
          answer: "2/3 and 1/3",
        },
        {
          ask: "The same chart with <strong>k = 3</strong>.",
          hint: "One more survivor, so one new total to divide by.",
          solution: [
            "The three highest hold 0.5 + 0.25 + 0.15 = 0.9.",
            "0.5 / 0.9 = 5/9, then 0.25 / 0.9 = 5/18, then 0.15 / 0.9 = 1/6.",
            "Check over eighteenths: 10/18 + 5/18 + 3/18 = 1.",
          ],
          answer: "5/9, 5/18 and 1/6",
        },
        {
          ask: "After a top-k cut on the lesson's chart, the top word comes out at <strong>0.8</strong>, up from 0.64. How much weight was binned?",
          hint: "Every survivor was divided by the same number.",
          solution: [
            "Rescaling divides by the weight the survivors held, so that weight is 0.64 / 0.8 = 0.8.",
            "The binned words took the rest: 1 - 0.8 = 0.2.",
            "Reading the chart, the four smallest hold 0.08 + 0.06 + 0.04 + 0.02 = 0.2, which agrees, so k was 2.",
          ],
          answer: "0.2, the four smallest words",
        },
        {
          ask: "Does top-k ever change which word <strong>greedy</strong> decoding would pick? Answer for any chart and any k of at least 1.",
          hint: "Which word is always kept, and what does the division do to the order?",
          solution: [
            "The top word is always among the k highest, so it is never binned.",
            "Every survivor is then divided by the same positive number, which cannot reorder them.",
            "So the top word is still the top word and greedy picks it either way.",
            "Top-k changes what sampling can reach, not what greedy returns.",
          ],
          answer: "Never",
        },
      ],
    },
    {
      concept: "Top-p: fix the weight kept, not the count",
      worked: {
        ask: "Apply <strong>top-p with p = 0.75</strong> to the lesson's chart (0.64, 0.16, 0.08, 0.06, 0.04, 0.02).",
        solution: [
          "Take words from the top and keep a running total until it passes 0.75.",
          "After 'mat' the total is 0.64, which has not passed it.",
          "After 'floor' it is 0.64 + 0.16 = 0.8, which has. Stop there: two words survive.",
          "Divide by the 0.8 they hold: 0.64 / 0.8 = 0.8, and 0.16 / 0.8 = 0.2.",
          "At this position p = 0.75 and k = 2 give the same answer. They part company at positions with a different shape, which is the reason to have both.",
        ],
        answer: "mat 0.8, floor 0.2",
      },
      practice: [
        {
          ask: "The same chart with <strong>p = 0.85</strong>.",
          hint: "Keep running the total. Where does it first pass 0.85?",
          solution: [
            "Running totals: 0.64, then 0.64 + 0.16 = 0.8, then 0.8 + 0.08 = 0.88.",
            "0.88 is the first to pass 0.85, so three words survive, holding 0.88 between them.",
            "Divide: 0.64 / 0.88 = 8/11, then 0.16 / 0.88 = 2/11, then 0.08 / 0.88 = 1/11.",
            "Check: 8/11 + 2/11 + 1/11 = 1. As decimals those are 0.727, 0.182 and 0.091.",
          ],
          answer: "8/11, 2/11 and 1/11",
        },
        {
          ask: "A flat position: <strong>0.30, 0.25, 0.20, 0.15, 0.10</strong>. Apply top-p with p = 0.8, then compare with top-k at k = 3.",
          hint: "Count how many words each rule keeps before computing anything.",
          solution: [
            "Running totals: 0.3, then 0.3 + 0.25 = 0.55, then 0.55 + 0.2 = 0.75, then 0.75 + 0.15 = 0.9, which passes 0.8.",
            "So four words survive, holding 0.9.",
            "Divide: 0.3 / 0.9 = 1/3, then 0.25 / 0.9 = 5/18, then 0.2 / 0.9 = 2/9, then 0.15 / 0.9 = 1/6.",
            "Top-k with k = 3 would have kept three words holding 0.75, and binned the fourth.",
            "A fixed k keeps three words whether the position is sharp or flat. Top-p noticed this one was flat and kept a fourth.",
          ],
          answer: "Four words: 1/3, 5/18, 2/9 and 1/6",
        },
        {
          ask: "On the lesson's sharp chart, how many words survive at <strong>p = 0.6</strong>, and what does that say about using top-p as a safety setting?",
          hint: "The first running total is already large.",
          solution: [
            "The first running total is 0.64, which has already passed 0.6.",
            "So one word survives, and after rescaling it carries 0.64 / 0.64 = 1.",
            "Sampling from a one-word chart is greedy decoding by another name.",
            "Any p below the top word's weight collapses to greedy, so top-p caps the tail rather than guaranteeing variety.",
          ],
          answer: "One word: top-p has become greedy",
        },
        {
          ask: "Apply temperature 0.5 and then top-k with k = 3 to the lesson's chart. The lesson gives the temperature step as <strong>0.916, 0.057, 0.014, 0.008, 0.004, 0.001</strong>. What comes out?",
          hint: "The knobs stack: the second rule reads the first rule's output, not the original chart.",
          solution: [
            "Top-k reads the reshaped chart, so the three survivors hold 0.916 + 0.057 + 0.014 = 0.987.",
            "Divide each by that: 0.916 / 0.987 = 0.928, then 0.057 / 0.987 = 0.058, then 0.014 / 0.987 = 0.014.",
            "The cut removed 1 - 0.987 = 0.013, which the temperature step had already flattened almost out of existence.",
            "Order matters, because each knob reshapes what the next one reads. At T = 0.5 this top-k cut is very nearly a no-op.",
          ],
          answer: "About 0.928, 0.058 and 0.014",
        },
      ],
    },
    {
      concept: "Temperature: contrast, not content",
      worked: {
        ask: "On the lesson's chart 'mat' is <strong>four times</strong> 'floor', 0.64 against 0.16. The lesson says T = 0.5 doubles the gaps between the scores and T = 2 halves them. What is the ratio of 'mat' to 'floor' at each setting?",
        solution: [
          "A ratio between two bars is what a gap between two scores turns into, so doubling the gap squares the ratio and halving it takes the square root.",
          "At T = 1 the ratio is 0.64 / 0.16 = 4.",
          "At T = 0.5 the gap doubles, so the ratio squares: 4 x 4 = 16.",
          "At T = 2 the gap halves, so the ratio becomes the square root of 4, which is 2.",
          "Check against the lesson's own charts. At T = 0.5 it prints 0.916 and 0.057, and 0.057 x 16 = 0.912, which is 0.916 to rounding. At T = 2 it prints 0.387 and 0.193, and 0.193 x 2 = 0.386.",
          "Temperature never reorders the bars, because squaring and square-rooting leave a ratio above 1 above 1.",
        ],
        answer: "16 at T = 0.5, and 2 at T = 2",
      },
      practice: [
        {
          ask: "'floor' is <strong>four times</strong> 'bed' at T = 1, 0.16 against 0.04. Predict their ratio at T = 2, then check it against the lesson's chart, which prints 0.193 and 0.097.",
          hint: "The same square root as the worked example.",
          solution: [
            "At T = 1 the ratio is 0.16 / 0.04 = 4.",
            "T = 2 halves the gap, so the ratio becomes the square root of 4, which is 2.",
            "Check: 0.097 x 2 = 0.194, against the 0.193 printed, which is rounding.",
          ],
          answer: "2",
        },
        {
          ask: "At T = 4 the lesson puts the top word at <strong>0.265</strong>, with a uniform line drawn at 0.167. Where does that 0.167 come from, and what happens as T keeps rising?",
          hint: "Count the words in the chart.",
          solution: [
            "The chart has six words, and an even split over six is 1/6 = 0.1667.",
            "Raising T shrinks every gap, so every ratio moves towards 1 and the chart flattens.",
            "In the limit the model's scores stop mattering and every word carries 0.167.",
            "At that point the model is contributing nothing at all: the output is a six-sided die.",
          ],
          answer: "1/6, the flat chart that a very high temperature approaches",
        },
        {
          ask: "The lesson puts the top word at 0.916 when T = 0.5 and at <strong>0.387</strong> when T = 2. Over 100 draws, how often would you expect it at each setting, and how often at T = 0?",
          hint: "Expected count is the weight times the draws. T = 0 is a special case worth naming.",
          solution: [
            "At T = 0.5: 100 x 0.916 = 91.6, so about 92 draws.",
            "At T = 2: 100 x 0.387 = 38.7, so about 39.",
            "T = 0 is greedy decoding, which takes the top word every time: 100.",
            "One knob, one unchanged model, and the top word runs from 39 draws in 100 to all of them.",
          ],
          answer: "About 92, about 39, and 100",
        },
        {
          ask: "A word carries weight <strong>0</strong> at T = 1. Can any temperature give it a chance of being drawn?",
          hint: "Think about what temperature acts on.",
          solution: [
            "Temperature rescales the scores and so reshapes the ratios between words, and a ratio needs something to work on.",
            "A word at 0 has no ticket in the bag, and dividing a score by T does not write it one.",
            "Flattening the chart lifts every word that has some weight; it cannot make weight out of nothing.",
            "Temperature changes how often a word is reached, never whether it is reachable.",
          ],
          answer: "No: temperature reshapes weight, it does not create it",
        },
      ],
    },
  ],
};
