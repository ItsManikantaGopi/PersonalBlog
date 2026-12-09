import type { Lesson } from "./types";

export const derivatives: Lesson = {
  id: "derivatives",
  title: "Derivatives",
  summary:
    "The slope of a curve at one point is a speedometer reading, and why it has to be a limit.",
  video: {
    title: "The paradox of the derivative",
    href: "https://www.youtube.com/watch?v=9vKqVkMQHKk",
  },
  steps: [
    {
      label: "A curve has no one slope",
      kind: "Concept",
      body: [
        "A car's trip: metres travelled, against seconds since it pulled away. Flat near 0 means barely moving. Steep at 3 means covering ground fast.",
        "A straight line has one slope all the way along. This has a different steepness at every moment, so <em>what is the slope of this curve</em> is the wrong question. The right one is: what is it here?",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        domain: [-0.2, 3.5],
        yRange: [-1, 10],
        points: [{ x: 1, label: "1 second in", role: "subject" }],
        xLabel: "seconds",
        yLabel: "metres travelled",
      },
    },
    {
      label: "Two readings, one average",
      kind: "Step",
      body: [
        "Take two readings. At 1 second the car has gone 1 metre; at 3 seconds, 9 metres. That is 8 metres in 2 seconds, an average speed of 4.",
        "The line through the two readings is a <strong>secant</strong>, and the readout is its slope. It is an average over the whole stretch, not the speed at 1 second.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        domain: [-0.2, 3.5],
        yRange: [-1, 10],
        secant: [1, 3],
        points: [
          { x: 1, role: "subject" },
          { x: 3, role: "compare" },
        ],
        xLabel: "seconds",
        yLabel: "metres travelled",
      },
    },
    {
      label: "Move the far reading in",
      kind: "Step",
      body: [
        "Now the far reading slides from 3 seconds to 2. Watch the readout fall from 4 to 3.",
        "The line is averaging over a shorter stretch, so it describes the first second better. Drag the open circle and you can run the slide yourself.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        domain: [-0.2, 3.5],
        yRange: [-1, 10],
        secant: [1, 2],
        points: [
          { x: 1, role: "subject" },
          { x: 2, role: "compare" },
        ],
        xLabel: "seconds",
        yLabel: "metres travelled",
      },
    },
    {
      label: "Closer still",
      kind: "Step",
      body: [
        "At 1.5 seconds the average is 2.5. At 1.1 it is 2.1. At 1.01 it is 2.01.",
        "The numbers are not wandering. Each sits above 2 by exactly the size of the gap, so closing the gap closes the difference.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        domain: [-0.2, 3.5],
        yRange: [-1, 10],
        secant: [1, 1.1],
        points: [
          { x: 1, role: "subject" },
          { x: 1.1, role: "compare" },
        ],
        xLabel: "seconds",
        yLabel: "metres travelled",
      },
      facts: {
        rows: [
          ["1 to 3", "4"],
          ["1 to 2", "3"],
          ["1 to 1.5", "2.5"],
          ["1 to 1.1", "2.1"],
          ["1 to 1.01", "2.01"],
        ],
      },
    },
    {
      label: "The limit",
      kind: "Result",
      body: [
        "Close the gap to nothing and the secant pivots into the <strong>tangent</strong>, the line that touches at 1 second and runs the way the curve runs. Its slope is exactly 2.",
        "That is the speedometer reading at 1 second, and it is the <strong>derivative</strong> of x² at x = 1.",
        "The gap is never set to zero. At zero the sum reads 0 metres over 0 seconds, which means nothing. The derivative is the number the ratio closes on.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        domain: [-0.2, 3.5],
        yRange: [-1, 10],
        tangentAt: 1,
        xLabel: "seconds",
        yLabel: "metres travelled",
      },
      note: {
        title: "Why limits are not pedantry",
        text: "Every derivative in a neural network is this same limit. Autodiff never evaluates it numerically; it applies rules derived from it. The rules exist only because the limit does.",
      },
    },
    {
      label: "A derivative at every point",
      kind: "Concept",
      body: [
        "Do the same at every moment and the answers form their own function. For x² that function is 2x: 6 at x = 3, 0 at x = 0, -4 at x = -2.",
        "The dashed line is it, the speedometer plotted. Left of 0 there is no trip, only the curve, and the rule holds there too: the dashed line goes negative and the curve falls.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        g: (x) => 2 * x,
        domain: [-3, 3],
        yRange: [-7, 10],
        xLabel: "x",
      },
      facts: {
        rows: [
          ["f(x)", "x²"],
          ["f'(x)", "2x"],
          ["f'(3)", "6"],
          ["f'(-2)", "-4"],
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "A model's adjustable numbers are its weights, and its <strong>loss</strong> is one number saying how wrong its answers currently are. Freeze every weight but one and the loss becomes a curve like this.",
        "The derivative at the current weight answers two questions at once. Its sign says which way to move the weight. Its size says how much the loss cares.",
        "Training is that number, computed for every weight, several hundred thousand times.",
      ],
      state: {
        kind: "graph",
        f: (x) => 0.5 * (x - 1) * (x - 1) + 0.4,
        domain: [-3, 4],
        yRange: [0, 9],
        tangentAt: -1,
        xLabel: "one weight",
        yLabel: "loss",
      },
    },
  ],
  practice: [
    {
      concept: "Average speed over an interval",
      worked: {
        ask: "A car has travelled f(t) = t&sup2; metres after t seconds. What is its average speed between t = 1 and t = 3?",
        figure: {
          kind: "graph",
          f: (t) => t * t,
          domain: [-0.2, 3.5],
          yRange: [-1, 10],
          secant: [1, 3],
          xLabel: "seconds",
          yLabel: "metres travelled",
        },
        solution: [
          "Average speed is distance gained divided by time taken, so read the curve at both ends before anything else.",
          "At t = 1 the car has gone 1&sup2; = 1 metre. At t = 3 it has gone 3&sup2; = 9 metres.",
          "Gained: 9 - 1 = 8 metres. Took: 3 - 1 = 2 seconds.",
          "8 / 2 = 4. That number is the slope of the secant drawn through the two readings.",
        ],
        answer: "4 metres per second",
      },
      practice: [
        {
          ask: "Same car, f(t) = t&sup2;. What is the average speed between t = 2 and t = 5?",
          hint: "Read the curve at both ends, then divide the gain by the time.",
          solution: [
            "f(5) = 25 and f(2) = 4, so the gain is 21 metres.",
            "The time taken is 5 - 2 = 3 seconds.",
            "21 / 3 = 7.",
          ],
          answer: "7 metres per second",
        },
        {
          ask: "Same car. Average speed between t = 1 and t = 1.5?",
          hint: "A shorter stretch, the same two moves.",
          solution: [
            "f(1.5) = 2.25 and f(1) = 1, so the gain is 1.25 metres.",
            "The time taken is 0.5 seconds.",
            "1.25 / 0.5 = 2.5. Shorter stretch, and the answer has already fallen from 4 towards 2.",
          ],
          answer: "2.5",
        },
        {
          ask: "A different car, g(t) = t&sup3;. Average speed between t = 0 and t = 2?",
          hint: "Nothing about the method changes when the curve changes.",
          solution: ["g(2) = 8 and g(0) = 0, so the gain is 8 metres.", "8 / 2 = 4."],
          answer: "4",
        },
        {
          ask: "Back to f(t) = t&sup2;. The average speed from t = 2 to some later time b is 6. Find <strong>b</strong>.",
          hint: "Write the average as (b&sup2; - 4) / (b - 2), then factor the top before you divide.",
          solution: [
            "The average is (b&sup2; - 4) / (b - 2).",
            "The top factors as (b - 2)(b + 2), so the whole thing is b + 2 for any b other than 2.",
            "b + 2 = 6 gives b = 4.",
            "Check: (16 - 4) / (4 - 2) = 12 / 2 = 6.",
          ],
          answer: "b = 4",
        },
      ],
    },
    {
      concept: "Shrinking the gap: the derivative as a limit",
      worked: {
        ask: "For f(x) = x&sup2;, work out the average slope from x = 3 to x = 3 + h, then shrink h to nothing.",
        solution: [
          "The average slope is rise over run: (f(3 + h) - f(3)) / h.",
          "Expand the top: (3 + h)&sup2; = 9 + 6h + h&sup2;, and f(3) = 9, so the top is 6h + h&sup2;.",
          "Divide by h: 6 + h. The h cancels, which is why the gap never has to be set to zero.",
          "Shrink h and the expression closes on 6, with nothing left over.",
        ],
        answer: "f'(3) = 6",
      },
      practice: [
        {
          ask: "Same function f(x) = x&sup2;, but at x = 5. Find f'(5) from the limit.",
          hint: "Expand (5 + h)&sup2; first, then look for the h that cancels.",
          solution: [
            "(5 + h)&sup2; - 25 = 25 + 10h + h&sup2; - 25 = 10h + h&sup2;.",
            "Divide by h: 10 + h.",
            "Shrink h to nothing and 10 is left.",
          ],
          answer: "10",
        },
        {
          ask: "Now f(x) = 3x&sup2; at x = 1. Find f'(1) from the limit.",
          hint: "The 3 multiplies everything, so carry it through the expansion.",
          solution: [
            "3(1 + h)&sup2; - 3 = 3 + 6h + 3h&sup2; - 3 = 6h + 3h&sup2;.",
            "Divide by h: 6 + 3h.",
            "Shrink h and 6 is left. Scaling the curve by 3 scaled the slope by 3 as well.",
          ],
          answer: "6",
        },
        {
          ask: "f(x) = x&sup3; at x = 2. Find f'(2) from the limit.",
          hint: "(2 + h)&sup3; = 8 + 12h + 6h&sup2; + h&sup3;. Every term but the first carries an h.",
          solution: [
            "(2 + h)&sup3; - 8 = 12h + 6h&sup2; + h&sup3;.",
            "Divide by h: 12 + 6h + h&sup2;.",
            "Every term still holding an h goes as h shrinks, leaving 12.",
          ],
          answer: "12",
        },
        {
          ask: "f(x) = 5x + 2. Is a limit needed to find the slope at x = 7? Say why.",
          hint: "Do the average-slope calculation and see whether any h survives it.",
          solution: [
            "(5(7 + h) + 2) - (5 &times; 7 + 2) = 5h.",
            "Divide by h: 5. No h is left even before you shrink anything.",
            "A straight line has the same slope over every interval, so the average is already the answer. The limit does no work here.",
          ],
          answer: "5, and no limit is needed",
        },
      ],
    },
    {
      concept: "The derivative as its own function",
      worked: {
        ask: "For f(x) = x&sup2; the derivative function is f'(x) = 2x. Where is the curve flat, and where is its slope 10?",
        solution: [
          "Flat means the slope is zero, so solve 2x = 0.",
          "That gives x = 0, the bottom of the bowl.",
          "Slope 10 means 2x = 10, so x = 5.",
          "One formula answers at every point, which is what makes f' a function rather than a single number.",
        ],
        answer: "flat at x = 0, slope 10 at x = 5",
      },
      practice: [
        {
          ask: "For f(x) = x&sup2;, at which x is the slope -6?",
          hint: "Set the derivative formula equal to -6.",
          solution: [
            "2x = -6, so x = -3.",
            "Left of the origin the curve falls, so a negative slope belongs there.",
          ],
          answer: "x = -3",
        },
        {
          ask: "For f(x) = x&sup2;, what is the slope at x = 7, and what does its size say?",
          hint: "Substitute, then read the number as a steepness.",
          solution: [
            "f'(7) = 2 &times; 7 = 14.",
            "Positive, so the curve is climbing.",
            "Size 14 means a nudge of 0.01 in x raises f by about 0.14.",
          ],
          answer: "14",
        },
        {
          ask: "Let g(x) = x&sup2; + 4. Is g'(x) different from f'(x) = 2x? Say why.",
          hint: "Run the average-slope calculation on g and watch what happens to the 4.",
          solution: [
            "((x + h)&sup2; + 4) - (x&sup2; + 4) = 2xh + h&sup2;. The two 4s cancel before you divide.",
            "Divide by h: 2x + h, which closes on 2x.",
            "Adding a constant lifts the whole curve without tilting it, so the slope is untouched.",
          ],
          answer: "No. g'(x) = 2x, the same",
        },
        {
          ask: "The average slope of f(x) = x&sup2; from x = 1 to x = 3 is 4. At which point in between does the tangent slope equal that average?",
          hint: "Set the derivative formula equal to the average you were given.",
          solution: [
            "Solve 2x = 4, so x = 2.",
            "That is exactly halfway between 1 and 3.",
            "For a parabola the average is always matched at the midpoint, because its derivative is a straight line.",
          ],
          answer: "x = 2",
        },
      ],
    },
    {
      concept: "Reading the sign and the size",
      worked: {
        ask: "A loss is L(w) = w&sup2; and the weight currently sits at w = -1. Which way should the weight move, and how much does the loss care?",
        figure: {
          kind: "graph",
          f: (w) => w * w,
          domain: [-3.5, 3.5],
          yRange: [-1, 13],
          tangentAt: -1,
          xLabel: "weight",
          yLabel: "loss",
        },
        solution: [
          "The derivative is L'(w) = 2w, so at w = -1 it is -2.",
          "The sign comes first. Negative means raising the weight lowers the loss, so move w up.",
          "The size comes second. 2 is loss gained per unit of weight, so a nudge of 0.1 upward buys about 0.2 of loss.",
        ],
        answer: "raise w. The slope is -2",
      },
      practice: [
        {
          ask: "A loss is L(w) = (w - 1)&sup2; and the weight sits at w = 4. Which way should it move?",
          hint: "Find the slope from the limit: expand (w + h - 1)&sup2; and subtract (w - 1)&sup2;.",
          solution: [
            "(w + h - 1)&sup2; - (w - 1)&sup2; = 2(w - 1)h + h&sup2;.",
            "Divide by h and shrink: L'(w) = 2(w - 1).",
            "At w = 4 that is 2 &times; 3 = 6.",
            "Positive, so raising w raises the loss. Move w down.",
          ],
          answer: "lower w. The slope is 6",
        },
        {
          ask: "Two weights in the same model. The loss slope is -0.5 at the first and 8 at the second. Which weight does the loss care about more, and by how much?",
          hint: "Sign says direction, size says how much. This question is only about size.",
          solution: [
            "Drop the signs for this question: they say which way, not how much.",
            "The sizes are 0.5 and 8.",
            "8 / 0.5 = 16, so the same nudge to the second weight changes the loss sixteen times as much.",
          ],
          answer: "the second, by a factor of 16",
        },
        {
          ask: "The loss slope at the current weight is exactly 0. What should the weight do?",
          hint: "A zero slope means level ground. What can a step buy you?",
          solution: [
            "A slope of zero means a small move either way barely changes the loss.",
            "There is no downhill direction to read off, so the rule says stand still.",
            "The slope cannot say whether this is the floor of a valley or the top of a hill. That takes the second derivative.",
          ],
          answer: "nothing. A zero slope gives no direction to move in",
        },
      ],
    },
  ],
};

export const chainRule: Lesson = {
  id: "chain-rule",
  title: "The Chain Rule",
  summary: "Linked rates multiply. That product is the whole of backpropagation.",
  video: {
    title: "Visualizing the chain rule and product rule",
    href: "https://www.youtube.com/watch?v=YG15m2VwSjA",
  },
  steps: [
    {
      label: "A gear train",
      kind: "Concept",
      body: [
        "Turn the first gear of a three-gear train. It drives a second, which drives a third, and nothing else touches them.",
        "The dashed line is the second gear's turns against the first's: 3 for every 1. The solid line is the third gear's: 6 for every 1.",
        "Feeding one output straight into the next is a <strong>composition</strong>: u = 3x and y = 2u, so y = 6x.",
      ],
      state: {
        kind: "graph",
        f: (x) => 6 * x,
        g: (x) => 3 * x,
        domain: [-2, 2],
        yRange: [-13, 13],
        xLabel: "x",
      },
    },
    {
      label: "Rates multiply",
      kind: "Concept",
      body: [
        "The second gear turns 3 times as fast as the first. The third turns 2 times as fast as the second. So the third turns 6 times as fast as the first.",
        "Multiplying is the only thing that could work, and the units say why: y per u, times u per x, leaves y per x.",
      ],
      state: {
        kind: "graph",
        f: (x) => 6 * x,
        g: (x) => 3 * x,
        domain: [-2, 2],
        yRange: [-13, 13],
        tangentAt: 1,
        xLabel: "x",
      },
      facts: {
        rows: [
          ["du/dx", "3"],
          ["dy/du", "2"],
          ["dy/dx", "6"],
        ],
      },
    },
    {
      label: "Now with curves",
      kind: "Step",
      body: [
        "Real gears hold one ratio for ever. Most linked quantities do not, so you have to say where the rate is read.",
        "Take u = x² and y = sin(u), which makes y = sin(x²). At x = 1 the first link's rate du/dx is 2x, so 2. The second link's rate dy/du is cos(u) with u at 1, so 0.54.",
        "Multiply: 1.08. The tangent reads the same.",
      ],
      state: {
        kind: "graph",
        f: (x) => Math.sin(x * x),
        domain: [-3, 3],
        yRange: [-1.6, 1.6],
        tangentAt: 1,
        xLabel: "x",
        yLabel: "sin(x²)",
      },
    },
    {
      label: "Same curve, different point",
      kind: "Step",
      body: [
        "At x = 2 the first link's rate has grown to 4. But u is now 4, and cos(4) is -0.65, so the second link is turning backwards there.",
        "Four times -0.65 is -2.61, and the curve is indeed dropping steeply. One link reversed and took the whole train with it.",
      ],
      state: {
        kind: "graph",
        f: (x) => Math.sin(x * x),
        domain: [-3, 3],
        yRange: [-1.6, 1.6],
        tangentAt: 2,
        xLabel: "x",
      },
      facts: {
        rows: [
          ["du/dx at x = 2", "4"],
          ["dy/du at u = 4", "-0.65"],
          ["dy/dx", "-2.61"],
        ],
      },
    },
    {
      label: "The rule",
      kind: "Result",
      body: [
        "dy/dx = dy/du times du/dx. Read each link's rate at the value that link actually sees, then multiply.",
        "That is the <strong>chain rule</strong>, complete. The dashed curve is the derivative of sin(x²), which is 2x cos(x²): the product, written as a function.",
      ],
      state: {
        kind: "graph",
        f: (x) => Math.sin(x * x),
        g: (x) => 2 * x * Math.cos(x * x),
        domain: [-3, 3],
        yRange: [-6.5, 6.5],
        xLabel: "x",
      },
    },
    {
      label: "Three links, three numbers",
      kind: "Variation",
      body: [
        "Trains do not stop at three gears. Square the sine as well, so x drives x², which drives sin, which drives the square, and the rate is a product of three.",
        "At x = 1 those are 2, then 0.54, then 1.68. The product is 1.82, which is what the tangent reads.",
      ],
      state: {
        kind: "graph",
        f: (x) => Math.sin(x * x) * Math.sin(x * x),
        domain: [-3, 3],
        yRange: [-0.3, 1.3],
        tangentAt: 1,
        xLabel: "x",
      },
      facts: {
        rows: [
          ["du/dx, u = x²", "2"],
          ["dv/du, v = sin(u)", "0.54"],
          ["dy/dv, y = v²", "1.68"],
          ["dy/dx", "1.82"],
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "A network is a gear train with one gear per layer. Twenty layers is twenty links, so the rate from an early weight to the loss is a product of twenty local rates.",
        "If each rate is around 0.5, that product is 0.00000095 and the early layers barely move. If each is around 1.5, it is 3300 and training blows up.",
        "Residual connections, careful initialisation and normalisation all exist to keep that product near 1.",
      ],
      state: {
        kind: "graph",
        f: (x) => Math.pow(0.5, x),
        domain: [0, 20],
        yRange: [-0.05, 1.1],
        points: [
          { x: 0, label: "1", role: "compare" },
          { x: 5, label: "0.031" },
          { x: 10, label: "0.00098" },
          { x: 20, label: "0.00000095", role: "bad" },
        ],
        xLabel: "layers back from the loss",
        yLabel: "product of local rates",
      },
      note: {
        title: "The same product, read twice",
        text: "Vanishing and exploding gradients are not two problems. They are one product being slightly below or slightly above 1, compounded over depth.",
      },
    },
  ],
  practice: [
    {
      concept: "Rates multiply along the train",
      worked: {
        ask: "The second gear of a three-gear train turns <strong>3 times</strong> for every turn of the first, and the third turns <strong>2 times</strong> for every turn of the second. How many turns does the third make per turn of the first?",
        figure: {
          kind: "graph",
          f: (x) => 6 * x,
          g: (x) => 3 * x,
          domain: [-2, 2],
          yRange: [-13, 13],
          xLabel: "turns of the first gear",
        },
        solution: [
          "Name the two links before touching the numbers. du/dx = 3 is the first gear driving the second; dy/du = 2 is the second driving the third.",
          "One turn of the first gives 3 turns of the second, and each of those gives 2 turns of the third.",
          "So count them: 3 &times; 2 = 6.",
          "The units say the same thing. Turns of y per turn of u, times turns of u per turn of x, leaves turns of y per turn of x.",
        ],
        answer: "6 turns, so dy/dx = 6",
      },
      practice: [
        {
          ask: "In another train the second gear turns 5 times per turn of the first, and the third turns 4 times per turn of the second. What is the rate from the first gear to the third?",
          hint: "Two links, one multiplication.",
          solution: ["du/dx = 5 and dy/du = 4.", "5 &times; 4 = 20."],
          answer: "20",
        },
        {
          ask: "A train runs at <strong>12</strong> turns of the third gear per turn of the first, and its second gear turns <strong>3</strong> times per turn of the first. How fast does the third gear turn per turn of the second?",
          hint: "You have the product and one of the two factors. The rule can be read backwards.",
          solution: [
            "The rule says dy/dx = dy/du &times; du/dx.",
            "Put in what you know: 12 = dy/du &times; 3.",
            "So dy/du = 12 / 3 = 4.",
          ],
          answer: "4",
        },
        {
          ask: "The second gear turns 4 times per turn of the first, but the third is geared to run <strong>backwards</strong>, at half the second gear's rate. What is the rate from the first gear to the third, and what does its sign mean?",
          hint: "Backwards at half the rate is a rate of -0.5, not 0.5.",
          solution: [
            "4 &times; (-0.5) = -2.",
            "The size is 2: the third gear turns twice for every turn of the first.",
            "The minus sign says it turns the other way. One reversed link reverses the whole train, however many links sit in front of it.",
          ],
          answer: "-2",
        },
        {
          ask: "Four gears now, so three links, running at rates 2, 3 and 0.5. What is the rate from the first gear to the last?",
          hint: "A longer train is still one product.",
          solution: [
            "Multiply the three, in whatever order is easiest: 2 &times; 3 = 6.",
            "6 &times; 0.5 = 3.",
          ],
          answer: "3",
        },
      ],
    },
    {
      concept: "Differentiating a composition",
      worked: {
        ask: "The inner link is u = 2x + 1 and the outer one is y = u&sup2;. What is dy/dx at x = 3?",
        solution: [
          "Find where the inner link actually sits, because the outer rate has to be read there: u = 2 &times; 3 + 1 = 7.",
          "First link's rate: u = 2x + 1 is a straight line, so du/dx = 2 everywhere.",
          "Second link's rate: y = u&sup2; has dy/du = 2u, and u is 7 here, so dy/du = 14.",
          "Multiply the two rates: 14 &times; 2 = 28.",
          "Check the long way round: y = (2x + 1)&sup2; = 4x&sup2; + 4x + 1, whose derivative is 8x + 4, and 8 &times; 3 + 4 = 28.",
        ],
        answer: "28",
      },
      practice: [
        {
          ask: "u = 3x and y = u&sup2;. Find dy/dx at x = 2.",
          hint: "Work out u first. The outer link never sees x.",
          solution: [
            "u = 3 &times; 2 = 6.",
            "du/dx = 3, and dy/du = 2u = 12.",
            "12 &times; 3 = 36.",
            "Check: y = 9x&sup2;, whose derivative is 18x, and 18 &times; 2 = 36.",
          ],
          answer: "36",
        },
        {
          ask: "y = (5 - x)&sup2;. Find dy/dx at x = 2.",
          hint: "The inner link runs backwards: as x grows, 5 - x shrinks.",
          solution: [
            "Inner: u = 5 - x, so u = 5 - 2 = 3 and du/dx = -1.",
            "Outer: dy/du = 2u = 6.",
            "6 &times; (-1) = -6. The outer link is climbing; the answer is negative only because the inner one is falling.",
          ],
          answer: "-6",
        },
        {
          ask: "y = (x + 1)&sup2;. At which x does dy/dx equal <strong>10</strong>?",
          hint: "Write the rate as a formula in x first, then solve it.",
          solution: [
            "du/dx = 1 and dy/du = 2u, which is 2(x + 1), so dy/dx = 2(x + 1).",
            "Set 2(x + 1) = 10, so x + 1 = 5.",
            "x = 4.",
            "Check: at x = 4 the inner value is 5, and 2 &times; 5 = 10.",
          ],
          answer: "x = 4",
        },
      ],
    },
    {
      concept: "Read each rate where its own link sits",
      worked: {
        ask: "u = x&sup2; and y = u&sup2;. Find dy/dx at x = 2.",
        solution: [
          "Where does the outer link sit? u = 2&sup2; = 4. Not at 2: the outer link never sees x, only u.",
          "First rate: du/dx = 2x, and at x = 2 that is 4.",
          "Second rate: dy/du = 2u, read at u = 4, so 8.",
          "Multiply: 8 &times; 4 = 32.",
        ],
        answer: "32",
      },
      practice: [
        {
          ask: "The same chain, u = x&sup2; and y = u&sup2;, at x = 3.",
          hint: "Two of the numbers you need are not 3.",
          solution: [
            "u = 3&sup2; = 9.",
            "du/dx = 2 &times; 3 = 6.",
            "dy/du = 2u = 18.",
            "18 &times; 6 = 108.",
          ],
          answer: "108",
        },
        {
          ask: "A reader works that chain at x = 2 and writes: dy/du is 2x, which is 4, so dy/dx is 4 &times; 4 = 16. Is that right?",
          hint: "Ask which variable the outer link is a function of.",
          solution: [
            "No. The outer link is y = u&sup2;, so its rate is 2u, not 2x.",
            "Here u = 4, so dy/du = 2 &times; 4 = 8.",
            "The right product is 8 &times; 4 = 32.",
            "Each link's rate is read at the value that link actually sees. Mixing the two up is the commonest way to get a chain wrong.",
          ],
          answer: "No. dy/du = 8, so dy/dx = 32",
        },
        {
          ask: "u = x&sup2; and y = 5u. Find dy/dx at x = -3.",
          hint: "One of these two links has the same rate wherever it sits.",
          solution: [
            "du/dx = 2x = -6.",
            "y = 5u is a straight line in u, so dy/du = 5 wherever u happens to be.",
            "5 &times; (-6) = -30.",
            "Check: y = 5x&sup2;, whose derivative is 10x, and 10 &times; (-3) = -30.",
          ],
          answer: "-30",
        },
      ],
    },
    {
      concept: "A long train",
      worked: {
        ask: "A train of four links, every one of them running at a rate of <strong>0.5</strong>. What is the rate from the first gear to the last?",
        solution: [
          "A longer train changes nothing in kind: multiply the local rates together.",
          "0.5 &times; 0.5 = 0.25.",
          "0.25 &times; 0.5 = 0.125.",
          "0.125 &times; 0.5 = 0.0625, which is 1 / 16.",
          "Turn the first gear once and the last moves a sixteenth of a turn. Nothing was broken; four modest links did it.",
        ],
        answer: "0.0625",
      },
      practice: [
        {
          ask: "Six links, each running at 0.5.",
          hint: "Count the halvings rather than multiplying decimals.",
          solution: [
            "Each link halves the product, six times over, so the answer is 1 divided by 2 six times.",
            "2 &times; 2 &times; 2 &times; 2 &times; 2 &times; 2 = 64.",
            "So the rate is 1 / 64 = 0.015625.",
          ],
          answer: "1/64, or 0.015625",
        },
        {
          ask: "Four links, each running at 1.5. What has happened by the far end?",
          hint: "Square it, then square the result.",
          solution: [
            "1.5 &times; 1.5 = 2.25.",
            "The other two links give another 2.25, so the whole product is 2.25 &times; 2.25 = 5.0625.",
            "The far end turns five times faster than the near one. The same four links, each a little above 1 instead of a little below, and the train runs away rather than stalling.",
          ],
          answer: "5.0625",
        },
        {
          ask: "The links alternate: 2, then 0.5, then 2, then 0.5. Say what the answer will be before you multiply, then check.",
          hint: "Pair each link with its neighbour.",
          solution: [
            "Pair a doubling with a halving: 2 &times; 0.5 = 1.",
            "There are two such pairs, so the product is 1 &times; 1 = 1.",
            "A link that doubles and a link that halves cancel exactly, and adding more pairs changes nothing. Keeping that product near 1 is the whole aim of careful initialisation.",
          ],
          answer: "1",
        },
      ],
    },
  ],
};

export const partialDerivatives: Lesson = {
  id: "partial-derivatives",
  title: "Partial Derivatives",
  summary:
    "Hold every input but one still, and what is left is a curve you already know how to read.",
  steps: [
    {
      label: "More than one input",
      kind: "Concept",
      body: [
        "A shower mixer has two taps, and the water temperature depends on both at once.",
        "Here the two inputs are x and y, and f(x, y) = x² + 3y². No single plot can show it: two inputs and one output make a surface, not a curve.",
        "So do what you do in the shower. Hold one tap still and turn the other. This curve is x moving with y pinned at 1.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x + 3,
        domain: [-3, 3],
        yRange: [-1, 13],
        xLabel: "x, with y pinned at 1",
        yLabel: "f",
      },
    },
    {
      label: "A slice along x",
      kind: "Step",
      body: [
        "With y pinned at 1, f(x, 1) = x² + 3. The 3 cannot move while y is held, so the slope is 2x.",
        "At x = 2 that is 4. This number is the <strong>partial derivative</strong> of f with respect to x at the point (2, 1): what the x tap does from here.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x + 3,
        domain: [-3, 3],
        yRange: [-1, 13],
        tangentAt: 2,
        xLabel: "x, with y pinned at 1",
      },
    },
    {
      label: "A slice along y",
      kind: "Step",
      body: [
        "Now pin x at 2 and turn the other tap. f(2, y) = 4 + 3y², a different curve through the same point.",
        "Its slope at y = 1 is 6. Same point, other tap, different number.",
      ],
      state: {
        kind: "graph",
        f: (y) => 4 + 3 * y * y,
        domain: [-2, 2],
        yRange: [-1, 18],
        tangentAt: 1,
        xLabel: "y, with x pinned at 2",
      },
    },
    {
      label: "Two numbers, not one",
      kind: "Result",
      body: [
        "Both slices pass through the value 7 at that point. The solid curve is the x tap and climbs at 4; the dashed one is the y tap and climbs at 6.",
        "Neither is the slope of the surface. A surface has no single slope. It has one per direction, and these are two of them.",
      ],
      state: {
        kind: "graph",
        f: (s) => (2 + s) * (2 + s) + 3,
        g: (s) => 4 + 3 * (1 + s) * (1 + s),
        domain: [-1.5, 1.5],
        yRange: [0, 24],
        xLabel: "steps from the point (2, 1)",
        yLabel: "f",
      },
      facts: {
        rows: [
          ["∂f/∂x at (2, 1)", "4"],
          ["∂f/∂y at (2, 1)", "6"],
        ],
      },
    },
    {
      label: "Pinning is not ignoring",
      kind: "Variation",
      body: [
        "Take f(x, y) = xy. Its partial with respect to x is y, so what the x tap does depends entirely on where the other tap was left.",
        "The solid slice has y = 2 and climbs at 2. The dashed one has y = -1 and falls at 1. Same function, same tap, opposite sign.",
      ],
      state: {
        kind: "graph",
        f: (x) => 2 * x,
        g: (x) => -x,
        domain: [-3, 3],
        yRange: [-7, 7],
        xLabel: "x",
        yLabel: "xy",
      },
    },
    {
      label: "Moving in both at once",
      kind: "Limit",
      body: [
        "A partial describes one tap. Turn x by 0.1 and f rises by 0.41; turn y by 0.1 and it rises by 0.63; turn both by 0.1 and it rises by 1.04.",
        "For small turns the two partials simply add. This curve is the diagonal slice, and its tangent reads 10, which is 4 plus 6.",
      ],
      state: {
        kind: "graph",
        f: (s) => (2 + s) * (2 + s) + 3 * (1 + s) * (1 + s),
        domain: [-1.5, 1.5],
        yRange: [0, 32],
        tangentAt: 0,
        xLabel: "steps along both axes at once",
        yLabel: "f",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "A 7-billion-parameter model is a function of 7 billion inputs: 7 billion taps. Its partial derivative with respect to one weight is the slope of one slice, with the other 6,999,999,999 held still.",
        "Backpropagation produces all of them in a single backward pass. Getting them one at a time, by nudging each weight and re-running the model, would cost 7 billion forward passes per training step.",
      ],
      state: {
        kind: "graph",
        f: (w) => 0.4 * (w - 1.2) * (w - 1.2) + 0.6,
        domain: [-3, 4],
        yRange: [0, 8],
        tangentAt: -1,
        xLabel: "weight 4,184,003",
        yLabel: "loss",
      },
    },
  ],
  practice: [
    {
      concept: "Holding one tap still",
      worked: {
        ask: "f(x, y) = x&sup2; + 3y&sup2;. What is the partial derivative with respect to <strong>x</strong> at the point (2, 1)?",
        figure: {
          kind: "graph",
          f: (x) => x * x + 3,
          domain: [-3, 3],
          yRange: [-1, 13],
          tangentAt: 2,
          xLabel: "x, with y pinned at 1",
          yLabel: "f",
        },
        solution: [
          "Pin the y tap where the question leaves it: y = 1, so 3y&sup2; = 3 &times; 1 = 3, and that 3 cannot move.",
          "What is left is a curve in x alone: f(x, 1) = x&sup2; + 3.",
          "Differentiate it as an ordinary one-input function. The 3 is now a constant, so the slope is 2x.",
          "Read it at x = 2: 2 &times; 2 = 4.",
        ],
        answer: "∂f/∂x = 4",
      },
      practice: [
        {
          ask: "Same f(x, y) = x&sup2; + 3y&sup2;, same point (2, 1). Now the partial with respect to <strong>y</strong>.",
          hint: "Pin the other tap. With x held at 2, x&sup2; is a number that cannot move.",
          solution: [
            "f(2, y) = 4 + 3y&sup2;.",
            "Its slope in y is 6y.",
            "At y = 1 that is 6 &times; 1 = 6. Same point, other tap, different number.",
          ],
          answer: "∂f/∂y = 6",
        },
        {
          ask: "f(x, y) = x&sup2; + 3y. Find both partials at (4, 7).",
          hint: "One of these two taps turns at the same rate wherever you are standing.",
          solution: [
            "Pin y = 7: f(x, 7) = x&sup2; + 21, so the x slope is 2x, and at x = 4 that is 8.",
            "Pin x = 4: f(4, y) = 16 + 3y, a straight line, so the y slope is 3.",
            "The second answer mentions neither x nor y: that tap gives 3 everywhere.",
          ],
          answer: "∂f/∂x = 8 and ∂f/∂y = 3",
        },
        {
          ask: "f(x, y) = x&sup2; + 3y&sup2; again. At which x is the partial with respect to x equal to <strong>10</strong>, and does the answer depend on where y is?",
          hint: "Write the partial as a formula and solve it. Then look at which letters appear in it.",
          solution: [
            "The partial with respect to x is 2x.",
            "2x = 10 gives x = 5.",
            "No y appears in that formula, so the answer holds all along the line x = 5, whatever the other tap is doing.",
          ],
          answer: "x = 5, for any y",
        },
      ],
    },
    {
      concept: "Pinning is not ignoring",
      worked: {
        ask: "f(x, y) = xy. What is the partial with respect to x at (3, 2), and at (3, -1)?",
        figure: {
          kind: "graph",
          f: (x) => 2 * x,
          g: (x) => -x,
          domain: [-3, 3],
          yRange: [-7, 7],
          xLabel: "x",
          yLabel: "xy",
        },
        solution: [
          "Pin y at 2. The slice is f(x, 2) = 2x, a straight line of slope 2.",
          "So at (3, 2) the partial is 2.",
          "Now pin y at -1. The slice is f(x, -1) = -x, a line of slope -1.",
          "So at (3, -1) the partial is -1. Same function, same tap, opposite sign.",
          "In general the partial with respect to x is y. The held tap did not drop out of the answer; it became the answer.",
        ],
        answer: "2 at (3, 2), and -1 at (3, -1)",
      },
      practice: [
        {
          ask: "f(x, y) = xy. Find both partials at (-4, 5).",
          hint: "Each partial turns out to be the other variable.",
          solution: [
            "Pin y = 5: the slice is 5x, of slope 5.",
            "Pin x = -4: the slice is -4y, of slope -4.",
          ],
          answer: "∂f/∂x = 5 and ∂f/∂y = -4",
        },
        {
          ask: "f(x, y) = x&sup2;y. Find both partials at (2, 3).",
          hint: "Pin one tap and whatever it was part of becomes a plain number out front.",
          solution: [
            "Pin y = 3: f(x, 3) = 3x&sup2;, whose slope is 6x, and at x = 2 that is 12.",
            "Pin x = 2: f(2, y) = 4y, a straight line of slope 4.",
            "So the two partials are 12 and 4.",
          ],
          answer: "∂f/∂x = 12 and ∂f/∂y = 4",
        },
        {
          ask: "Someone says: for f(x, y) = xy the partial with respect to x is <strong>1</strong>, because x appears once with no number in front of it. Where does that go wrong?",
          hint: "Try the claim at two points with different y, and see whether one answer can serve both.",
          solution: [
            "Pin y = 2 and the slice is 2x, climbing at 2.",
            "Pin y = 10 and the slice is 10x, climbing at 10.",
            "One number cannot answer for both, so the partial is not the constant 1.",
            "Holding y still turns it into a multiplier, not into nothing. The partial is y.",
          ],
          answer: "Holding y still leaves it as a multiplier: the partial is y",
        },
      ],
    },
    {
      concept: "Turning both taps at once",
      worked: {
        ask: "f(x, y) = x&sup2; + 3y&sup2; at (2, 1), where the partials are 4 and 6. Turn <strong>both</strong> taps up by 0.1. Predict the rise from the partials, then work out the true one.",
        solution: [
          "A partial is a rise per unit turn, so each tap contributes its partial times its own turn.",
          "From the x tap: 4 &times; 0.1 = 0.4.",
          "From the y tap: 6 &times; 0.1 = 0.6. Predicted rise: 0.4 + 0.6 = 1.",
          "Now the truth. f(2, 1) = 4 + 3 = 7.",
          "f(2.1, 1.1) = 4.41 + 3 &times; 1.21 = 4.41 + 3.63 = 8.04.",
          "True rise: 8.04 - 7 = 1.04. The prediction was short by 0.04, which is the bending the partials cannot see. For small turns that gap is small enough to live with.",
        ],
        answer: "predicted 1, true 1.04",
      },
      practice: [
        {
          ask: "Same point. Turn only the x tap, by 0.1. Predict the rise, then compute it.",
          hint: "A tap that does not move contributes nothing.",
          solution: [
            "Predicted: 4 &times; 0.1 = 0.4.",
            "True: f(2.1, 1) = 4.41 + 3 = 7.41, so the rise is 7.41 - 7 = 0.41.",
            "Short by 0.01, which is exactly 0.1 &times; 0.1.",
          ],
          answer: "predicted 0.4, true 0.41",
        },
        {
          ask: "Same point. Turn only the y tap, by 0.1.",
          hint: "The y slice is 4 + 3y&sup2;.",
          solution: [
            "Predicted: 6 &times; 0.1 = 0.6.",
            "True: f(2, 1.1) = 4 + 3 &times; 1.21 = 7.63, so the rise is 7.63 - 7 = 0.63.",
            "Short by 0.03, which is 3 &times; 0.1 &times; 0.1: the sharper tap misses by more.",
          ],
          answer: "predicted 0.6, true 0.63",
        },
        {
          ask: "Same point, but turn x <em>up</em> by 0.1 and y <em>down</em> by 0.1. Predict the change, then compute it.",
          hint: "A tap turned the other way enters with a minus sign.",
          solution: [
            "Predicted: 4 &times; 0.1 = 0.4 from the x tap, and 6 &times; (-0.1) = -0.6 from the y tap, so 0.4 - 0.6 = -0.2.",
            "True: f(2.1, 0.9) = 4.41 + 3 &times; 0.81 = 4.41 + 2.43 = 6.84.",
            "6.84 - 7 = -0.16, so f really did fall, and the prediction had the direction right.",
          ],
          answer: "predicted -0.2, true -0.16",
        },
      ],
    },
    {
      concept: "Which tap the output cares about",
      worked: {
        ask: "f(x, y) = x&sup2; + 3y&sup2; at (0.5, 2). Which tap moves f more, and by how much?",
        solution: [
          "Partial in x: 2x = 2 &times; 0.5 = 1.",
          "Partial in y: 6y = 6 &times; 2 = 12.",
          "Compare the sizes: 12 / 1 = 12, so the same small turn of the y tap changes f twelve times as much.",
          "Which tap matters is a fact about where you are standing, not about the function alone. Somewhere else the answer can flip.",
        ],
        answer: "the y tap, by a factor of 12",
      },
      practice: [
        {
          ask: "Same f at (3, 0). Which tap matters more there?",
          hint: "Compute both before judging; one of them is unusual.",
          solution: [
            "Partial in x: 2 &times; 3 = 6.",
            "Partial in y: 6 &times; 0 = 0.",
            "The y tap does nothing at all from here, so the x tap carries the whole change.",
          ],
          answer: "the x tap; the y partial is 0",
        },
        {
          ask: "Same f. Find a point where the two taps matter equally and neither partial is zero.",
          hint: "Set the two partial formulas equal to each other, then pick any solution you like.",
          solution: [
            "Equal partials means 2x = 6y, so x = 3y.",
            "Take y = 1, which gives x = 3.",
            "Check: 2 &times; 3 = 6 and 6 &times; 1 = 6. Equal, and neither is zero.",
          ],
          answer: "(3, 1), where both partials are 6",
        },
        {
          ask: "A loss depends on two weights. At the current point its partial in w1 is -0.2 and its partial in w2 is 5. Which weight will a training step move further, and which way does each go?",
          hint: "Size says how far, sign says which way. Answer them separately.",
          solution: [
            "A step subtracts the learning rate times the partial, so the distance moved follows the size of the partial.",
            "The sizes are 0.2 and 5, and 5 / 0.2 = 25, so w2 moves twenty-five times as far.",
            "Signs: the partial in w1 is negative, so subtracting it raises w1. The partial in w2 is positive, so w2 falls.",
          ],
          answer: "w2, by a factor of 25. w1 rises, w2 falls",
        },
      ],
    },
  ],
};

export const gradients: Lesson = {
  id: "gradients",
  title: "The Gradient",
  summary: "Collect one slope per direction into a single vector, and it points straight uphill.",
  steps: [
    {
      label: "One vector, not loose numbers",
      kind: "Concept",
      body: [
        "Read f(x, y) = x² + 3y² as the height of a hillside, with x running east and y north. The last lesson measured the ground at (2, 1): it rises at 4 going east and 6 going north.",
        "Write them side by side as [4, 6] and you have the <strong>gradient</strong>. This plane is the map, not the hill, and the arrow is drawn on it: one component per input.",
      ],
      state: {
        grid: "faint",
        range: 8,
        vectors: [{ v: [4, 6], label: "grad f = [4, 6]", kind: "result" }],
      },
    },
    {
      label: "Each component is a slice",
      kind: "Step",
      body: [
        "Nothing new has been computed. The first component is the slope you measured walking east, the second is the slope walking north.",
        "A single plot can only show one of those walks at a time. This is the east one, and its tangent reads 4: the gradient's first component and nothing more.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x + 3,
        domain: [-3, 3],
        yRange: [-1, 13],
        tangentAt: 2,
        xLabel: "x, with y pinned at 1",
        yLabel: "f",
      },
    },
    {
      label: "It points uphill",
      kind: "Result",
      body: [
        "Of every direction you could set off in from (2, 1), the gradient is the steepest climb.",
        "Its length says how steep: the square root of 16 plus 36, which is 7.21 per unit step. The dashed arrow is at right angles to it, and along that line the ground is level. That line is a contour.",
      ],
      state: {
        grid: "faint",
        range: 8,
        vectors: [
          { v: [4, 6], label: "steepest ascent", kind: "result" },
          { v: [6, -4], label: "no change", kind: "ghost" },
        ],
      },
      facts: {
        rows: [
          ["grad f at (2, 1)", "[4, 6]"],
          ["length", "7.21"],
          ["unit direction", "[0.55, 0.83]"],
        ],
      },
    },
    {
      label: "The rate in any direction",
      kind: "Step",
      body: [
        "Point yourself any way you like, and the rate you climb is the dot product of the gradient with that direction. East, [1, 0], gives 4. North, [0, 1], gives 6.",
        "Along the gradient itself, [0.55, 0.83], it is 7.21, and no direction gives more. Along [0.83, -0.55] it is 0: the contour, where you walk round the hill rather than up it.",
      ],
      state: {
        kind: "graph",
        f: (s) => (2 + 0.5547 * s) * (2 + 0.5547 * s) + 3 * (1 + 0.8321 * s) * (1 + 0.8321 * s),
        domain: [-1.5, 1.5],
        yRange: [0, 25],
        tangentAt: 0,
        xLabel: "steps along the gradient direction",
        yLabel: "f",
      },
    },
    {
      label: "A fact about one point",
      kind: "Limit",
      body: [
        "The gradient changes as you walk. At (2, 1) it is [4, 6]; at (-1, 0) it is [-2, 0]; at the origin it is [0, 0].",
        "It also says nothing about what the ground does further on. Here the tangent at -2 falls at 4 per unit step, but the ground stops falling at 0 and climbs after that.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        domain: [-3, 3],
        yRange: [-1, 10],
        tangentAt: -2,
        xLabel: "x",
      },
    },
    {
      label: "When it is zero",
      kind: "Limit",
      body: [
        "Where the gradient is the zero vector, the ground is level in every direction. That is a valley floor, a summit, or a saddle, and the gradient cannot say which.",
        "Here x³ is level at the origin and is neither: the path runs down on one side and up on the other. Second derivatives sort this out, two lessons on.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x * x,
        domain: [-2, 2],
        yRange: [-8, 8],
        tangentAt: 0,
        xLabel: "x",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "The gradient of a loss with respect to a model's weights has one component per weight. A 7-billion-parameter model has a 7-billion-component gradient.",
        "That is why the optimiser, the bookkeeping that decides each step, dominates training memory. Adam, the one most runs use, keeps two more vectors of that same shape, so weights, gradient and optimiser state together cost four times the weights alone.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "weights", value: 14, role: "subject" },
          { label: "gradient", value: 14, role: "compare" },
          { label: "Adam m", value: 14, role: "compare" },
          { label: "Adam v", value: 14, role: "compare" },
        ],
        yMax: 20,
        yLabel: "GB — 7B parameters, 2 bytes each",
      },
    },
  ],
  practice: [
    {
      concept: "Assembling the gradient",
      worked: {
        ask: "f(x, y) = x&sup2; + 3y&sup2; is the height of a hillside, x running east and y north. What is the gradient at (2, 1)?",
        figure: {
          grid: "faint",
          range: 8,
          vectors: [{ v: [4, 6], label: "grad f = [4, 6]", kind: "result", role: "subject" }],
        },
        solution: [
          "The gradient is nothing but the partials collected in order, so work them out one at a time.",
          "Pin y and walk east: the slope is 2x, and at x = 2 that is 4.",
          "Pin x and walk north: the slope is 6y, and at y = 1 that is 6.",
          "Write them side by side in the order of the inputs: [4, 6].",
          "The arrow lives on the map, not on the hill. Its components are a rise going east and a rise going north, not a position.",
        ],
        answer: "grad f = [4, 6]",
      },
      practice: [
        {
          ask: "Same hill. What is the gradient at (-1, 0)?",
          hint: "The same two formulas, read at the new point.",
          solution: [
            "2x = 2 &times; (-1) = -2.",
            "6y = 6 &times; 0 = 0.",
            "So the gradient is [-2, 0]: the ground rises going west, and is level going north.",
          ],
          answer: "[-2, 0]",
        },
        {
          ask: "Same hill. What is the gradient at (3, 2)?",
          solution: ["2x = 2 &times; 3 = 6.", "6y = 6 &times; 2 = 12."],
          answer: "[6, 12]",
        },
        {
          ask: "A different hill, g(x, y) = 4x + y&sup2;. Find its gradient at (7, 3) and compare it with the first hill's gradient at (2, 1).",
          hint: "Work out both partials, then put the two arrows side by side.",
          solution: [
            "Pin y: g is 4x plus a number, so the east slope is 4 wherever you stand.",
            "Pin x: the north slope is 2y, and at y = 3 that is 6.",
            "So grad g = [4, 6], the very same arrow as the other hill's.",
            "Two quite different landscapes can rise identically at a point. A gradient describes one spot and makes no claim about the rest.",
          ],
          answer: "[4, 6] — the same vector, on a different hill",
        },
      ],
    },
    {
      concept: "The rate in a chosen direction",
      worked: {
        ask: "At (2, 1) the gradient is [4, 6]. How fast does the ground rise if you set off due east, due north, and along <strong>[0.6, 0.8]</strong>?",
        solution: [
          "The rate in a direction is the dot product of the gradient with that direction: multiply matching components, then add.",
          "East is [1, 0]: 4 &times; 1 + 6 &times; 0 = 4.",
          "North is [0, 1]: 4 &times; 0 + 6 &times; 1 = 6. The gradient's two components were always these two walks.",
          "For [0.6, 0.8]: 4 &times; 0.6 = 2.4 and 6 &times; 0.8 = 4.8, so the rate is 2.4 + 4.8 = 7.2.",
          "That direction is one unit long, since 0.36 + 0.64 = 1, so 7.2 is a rise per unit walked and can be set beside the other two.",
        ],
        answer: "4 going east, 6 going north, 7.2 along [0.6, 0.8]",
      },
      practice: [
        {
          ask: "Same point, same gradient [4, 6]. What is the rate along <strong>[0.8, 0.6]</strong>?",
          hint: "The same two multiplications, with the numbers swapped over.",
          solution: [
            "4 &times; 0.8 = 3.2.",
            "6 &times; 0.6 = 3.6.",
            "3.2 + 3.6 = 6.8, a little less than the 7.2 of the other direction.",
          ],
          answer: "6.8",
        },
        {
          ask: "Same point. What is the rate along <strong>[-0.6, -0.8]</strong>, and what is that direction?",
          hint: "It is the worked example's direction, turned right round.",
          solution: [
            "4 &times; (-0.6) = -2.4 and 6 &times; (-0.8) = -4.8.",
            "-2.4 - 4.8 = -7.2.",
            "Same size, opposite sign: this is the steepest way down, which is the direction gradient descent actually walks.",
          ],
          answer: "-7.2, the steepest descent",
        },
        {
          ask: "Same point. Show that walking along <strong>[6, -4]</strong> changes your height not at all, and say what such a direction is called.",
          hint: "Do the dot product and watch the two terms.",
          solution: [
            "4 &times; 6 = 24.",
            "6 &times; (-4) = -24.",
            "24 - 24 = 0.",
            "The climb from the east part is cancelled exactly by the fall from the north part, so you walk round the hill rather than up it. That is a contour direction, and it sits at right angles to the gradient.",
          ],
          answer: "0 — it is a contour direction",
        },
      ],
    },
    {
      concept: "How steep the steepest climb is",
      worked: {
        ask: "On the same hill f(x, y) = x&sup2; + 3y&sup2;, stand at <strong>(4, 1)</strong>. How steep is the steepest climb, and which way does it go?",
        solution: [
          "Gradient first: 2x = 8 and 6y = 6, so grad f = [8, 6].",
          "The steepness is that arrow's length: &radic;(64 + 36) = &radic;100 = 10.",
          "The direction is the same arrow cut down to length 1, so divide both parts by 10, giving [0.8, 0.6].",
          "Check by taking the rate in that direction: 8 &times; 0.8 = 6.4 and 6 &times; 0.6 = 3.6, and 6.4 + 3.6 = 10. The best rate equals the gradient's length, which is why the length is the answer.",
        ],
        answer: "10 per unit step, along [0.8, 0.6]",
      },
      practice: [
        {
          ask: "Same hill, at (2, 0.5). How steep is the steepest climb?",
          hint: "Build the gradient, then use Pythagoras on it.",
          solution: [
            "2x = 4 and 6y = 3, so the gradient is [4, 3].",
            "&radic;(16 + 9) = &radic;25 = 5.",
          ],
          answer: "5",
        },
        {
          ask: "Same hill, at (2.5, 2).",
          hint: "The two components make a 5-12-13 triangle.",
          solution: [
            "2x = 5 and 6y = 12, so the gradient is [5, 12].",
            "&radic;(25 + 144) = &radic;169 = 13.",
          ],
          answer: "13",
        },
        {
          ask: "Same hill, at (0, 2). How steep is the steepest climb, and which way does it point?",
          hint: "One component is zero, so no square root is needed.",
          solution: [
            "2x = 0 and 6y = 12, so the gradient is [0, 12].",
            "With no east part to combine, its length is just 12.",
            "It points due north. Standing on the floor of the valley in the x direction, the whole climb is in y.",
          ],
          answer: "12, due north",
        },
      ],
    },
    {
      concept: "When the gradient is zero",
      worked: {
        ask: "Where on the hill f(x, y) = x&sup2; + 3y&sup2; is the ground level in <strong>every</strong> direction?",
        solution: [
          "Level in every direction means the rate is zero in every direction, and that rate is a dot product with the gradient.",
          "The only vector whose dot product with everything is zero is the zero vector, so set both components to zero.",
          "2x = 0 gives x = 0.",
          "6y = 0 gives y = 0.",
          "Only the origin, where f = 0. That is the floor of the valley.",
        ],
        answer: "at (0, 0)",
      },
      practice: [
        {
          ask: "Find the point where the gradient of f(x, y) = (x - 3)&sup2; + (y + 2)&sup2; is zero.",
          hint: "Each partial vanishes when its own bracket does.",
          solution: [
            "The partial in x is 2(x - 3), which is zero at x = 3.",
            "The partial in y is 2(y + 2), which is zero at y = -2.",
            "So the floor sits at (3, -2), not at the origin.",
          ],
          answer: "(3, -2)",
        },
        {
          ask: "For g(x, y) = x&sup2; - y&sup2; the gradient at the origin is [0, 0]. Is that the bottom of a valley?",
          hint: "Walk away from the origin along each axis in turn and see what the height does.",
          solution: [
            "Walk along x with y = 0: the height is x&sup2;, which climbs whichever way you go.",
            "Walk along y with x = 0: the height is -y&sup2;, which falls whichever way you go.",
            "Level ground, but a floor along one walk and a summit along the other.",
            "A zero gradient says only that the ground is level. Telling a valley from a summit from a saddle takes second derivatives.",
          ],
          answer: "No — it is a saddle",
        },
        {
          ask: "For h(x, y) = 4x + y&sup2;, is there any point at all where the gradient is zero?",
          hint: "Write both partials down and ask whether they can vanish together.",
          solution: [
            "The partial in x is 4, and the partial in y is 2y.",
            "The y part is zero all along the line y = 0.",
            "But the x part is 4 everywhere and never zero, so the two never vanish together.",
            "No point has a zero gradient: the ground always tilts east, so this hill has no level spot and no lowest point.",
          ],
          answer: "No",
        },
      ],
    },
  ],
};

export const gradientDescent: Lesson = {
  id: "gradient-descent",
  title: "Gradient Descent",
  summary: "Walk downhill by the derivative, and watch what the step size costs you.",
  video: {
    title: "Gradient descent, how neural networks learn",
    href: "https://www.youtube.com/watch?v=IHZwWFHWa-w",
  },
  steps: [
    {
      label: "The slope says which way",
      kind: "Concept",
      body: [
        "This curve is a loss as a function of one weight. The weight sits at 3, and you are standing there in fog: all you can feel is the ground under your feet.",
        "It tilts upward at 6. Raising the weight raises the loss, so to lower the loss, lower the weight.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        domain: [-3.5, 3.5],
        yRange: [-1, 13],
        tangentAt: 3,
        xLabel: "weight",
        yLabel: "loss",
      },
    },
    {
      label: "Step against it",
      kind: "Step",
      body: [
        "Take a stride downhill, its length a fixed fraction of the slope you just felt. That fraction is the <strong>learning rate</strong>.",
        "With a learning rate of 0.25: 3 minus 0.25 times 6 is 1.5. One stride, and the loss has dropped from 9 to 2.25.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        domain: [-3.5, 3.5],
        yRange: [-1, 13],
        points: [
          { x: 3, label: "start" },
          { x: 1.5, label: "after 1 step" },
        ],
        xLabel: "weight",
        yLabel: "loss",
      },
    },
    {
      label: "Repeat",
      kind: "Step",
      body: [
        "At 1.5 the ground tilts at 3, so the next stride is 0.75 and lands at 0.75. Then 0.375, then 0.1875.",
        "The strides shrink on their own, because the ground flattens as you near the bottom. Nothing had to be scheduled for that to happen.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        domain: [-3.5, 3.5],
        yRange: [-1, 13],
        points: [{ x: 3 }, { x: 1.5 }, { x: 0.75 }, { x: 0.375 }, { x: 0.1875, label: "4 steps" }],
        xLabel: "weight",
        yLabel: "loss",
      },
      facts: {
        rows: [
          ["at 3", "slope 6, step 1.5"],
          ["at 1.5", "slope 3, step 0.75"],
          ["at 0.75", "slope 1.5, step 0.375"],
          ["after 10 steps", "0.0029"],
        ],
      },
    },
    {
      label: "It only sees where it stands",
      kind: "Limit",
      body: [
        "The fog is the whole limitation. On ground with two dips, you walk into whichever one you started above.",
        "From 2.5 the walk slides into the right-hand dip near 1.47, where the loss is 0.68. The deeper dip at -1.67, where the loss is 0.05, is never seen.",
      ],
      state: {
        kind: "graph",
        f: (x) => 0.1 * x * x * x * x - 0.5 * x * x + 0.2 * x + 1,
        domain: [-3, 3],
        yRange: [-0.3, 5.5],
        points: [
          { x: -1.67, label: "never found, loss 0.05", role: "compare" },
          { x: 2.5, label: "start" },
          { x: 2.105 },
          { x: 1.922 },
          { x: 1.811 },
          { x: 1.679, label: "heading for 1.47", role: "subject" },
        ],
        xLabel: "weight",
        yLabel: "loss",
      },
    },
    {
      label: "Too small",
      kind: "Limit",
      body: [
        "Back to the single dip, with the learning rate dropped to 0.02. Each stride now multiplies the weight by 0.96.",
        "After ten of them it has moved from 3 to 1.99. The direction was right every time. The progress was not worth the compute.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        domain: [-3.5, 3.5],
        yRange: [-1, 13],
        points: [
          { x: 3, label: "start" },
          { x: 2.88 },
          { x: 2.765 },
          { x: 2.654 },
          { x: 2.548 },
          { x: 2.446, label: "5 steps" },
        ],
        xLabel: "weight",
        yLabel: "loss",
      },
    },
    {
      label: "Too large",
      kind: "Limit",
      body: [
        "Now a learning rate of 1.1, starting from a weight of 1. The slope is 2, so the stride is 2.2 and lands at -1.2: past the bottom, and further up the far side than where it started.",
        "The next overshoot is worse: 1.44, then -1.728, then 2.0736. Every stride heads downhill at the moment it is taken, and every stride raises the loss.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        domain: [-3, 3],
        yRange: [-1, 10],
        points: [
          { x: 1, label: "start" },
          { x: -1.2 },
          { x: 1.44 },
          { x: -1.728 },
          { x: 2.0736, label: "4 steps", role: "bad" },
        ],
        xLabel: "weight",
        yLabel: "loss",
      },
    },
    {
      label: "The step that lands exactly",
      kind: "Variation",
      body: [
        "For this particular dip a learning rate of 0.5 is perfect. The slope at w is 2w, so the stride is w, and the weight reaches the bottom from anywhere in one move.",
        "That works because the curvature here is a constant 2, and 0.5 is 1 divided by it. Real losses have curvature that changes from place to place and from direction to direction.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        domain: [-3.5, 3.5],
        yRange: [-1, 13],
        points: [
          { x: 3, label: "start" },
          { x: 0, label: "after 1 step", role: "good" },
        ],
        xLabel: "weight",
        yLabel: "loss",
      },
      note: {
        title: "Where Newton's method comes from",
        text: "Dividing the gradient by the curvature is the Newton step. It is excellent and unusable at scale: the curvature of a 7-billion-parameter loss is a 7-billion by 7-billion matrix.",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "This is the training loop in full. Compute the gradient, scale it by the learning rate, subtract it from the weights, repeat.",
        "The learning rate is a setting you pick before training rather than learn during it, and it is the one that reliably ruins a run by itself. Too small wastes the budget; too large diverges inside the first few hundred steps.",
        "Schedules exist because the right stride early is rarely the right stride late. Start large to cover ground, decay to settle.",
      ],
      state: {
        kind: "graph",
        f: (x) => 0.5 * (1 + Math.cos((Math.PI * x) / 20)),
        domain: [0, 20],
        yRange: [-0.05, 1.1],
        xLabel: "training step (thousands)",
        yLabel: "learning rate",
      },
    },
  ],
  practice: [
    {
      concept: "One step, then three",
      worked: {
        ask: "The loss is L(w) = w&sup2;, the weight sits at <strong>w = 3</strong> and the learning rate is <strong>0.25</strong>. Take three steps.",
        figure: {
          kind: "graph",
          f: (x) => x * x,
          domain: [-3.5, 3.5],
          yRange: [-1, 13],
          points: [
            { x: 3, label: "start" },
            { x: 1.5 },
            { x: 0.75 },
            { x: 0.375, label: "3 steps" },
          ],
          xLabel: "weight",
          yLabel: "loss",
        },
        solution: [
          "The rule is: new weight = old weight - rate &times; slope, and for w&sup2; the slope is 2w.",
          "At w = 3 the slope is 2 &times; 3 = 6, so the stride is 0.25 &times; 6 = 1.5 and the weight lands at 3 - 1.5 = 1.5.",
          "At w = 1.5 the slope is 3, the stride is 0.25 &times; 3 = 0.75, and the weight lands at 1.5 - 0.75 = 0.75.",
          "At w = 0.75 the slope is 1.5, the stride is 0.25 &times; 1.5 = 0.375, and the weight lands at 0.75 - 0.375 = 0.375.",
          "The strides shrink on their own, because the ground flattens as the bottom nears. Nothing had to be scheduled for that.",
        ],
        answer: "1.5, then 0.75, then 0.375",
      },
      practice: [
        {
          ask: "Same loss L(w) = w&sup2;, now from <strong>w = 4</strong> with a learning rate of <strong>0.1</strong>. Take three steps.",
          hint: "Slope, then stride, then the new weight. Do not round on the way.",
          solution: [
            "At 4: the slope is 8, the stride is 0.1 &times; 8 = 0.8, and the weight lands at 4 - 0.8 = 3.2.",
            "At 3.2: the slope is 6.4, the stride is 0.64, and the weight lands at 3.2 - 0.64 = 2.56.",
            "At 2.56: the slope is 5.12, the stride is 0.512, and the weight lands at 2.56 - 0.512 = 2.048.",
          ],
          answer: "3.2, then 2.56, then 2.048",
        },
        {
          ask: "The loss is L(w) = (w - 1)&sup2;, the weight is at w = 5 and the learning rate is 0.5. Take one step. What is special about where it lands?",
          hint: "The derivative of (w - 1)&sup2; is 2(w - 1).",
          solution: [
            "The slope at w = 5 is 2 &times; (5 - 1) = 8.",
            "The stride is 0.5 &times; 8 = 4, so the weight lands at 5 - 4 = 1.",
            "That is the bottom of the dip exactly, reached in a single move.",
          ],
          answer: "w = 1, the minimum",
        },
        {
          ask: "On L(w) = w&sup2; with a learning rate of 0.25, show that every step multiplies the weight by the same fixed number, and say what it is.",
          hint: "Write the new weight in terms of the old one before putting any numbers in.",
          solution: [
            "New weight = w - r &times; 2w, and taking w out of both terms gives w(1 - 2r).",
            "With r = 0.25 the factor is 1 - 2 &times; 0.25 = 0.5.",
            "Check it against the worked example: 3 &times; 0.5 = 1.5, and 1.5 &times; 0.5 = 0.75.",
          ],
          answer: "every step halves the weight: the factor is 1 - 2r = 0.5",
        },
      ],
    },
    {
      concept: "A rate that overshoots",
      worked: {
        ask: "L(w) = w&sup2;, starting at <strong>w = 1</strong> with a learning rate of <strong>1.1</strong>. Take four steps and watch what happens.",
        figure: {
          kind: "graph",
          f: (x) => x * x,
          domain: [-3, 3],
          yRange: [-1, 10],
          points: [
            { x: 1, label: "start" },
            { x: -1.2 },
            { x: 1.44 },
            { x: -1.728 },
            { x: 2.0736, label: "4 steps", role: "bad" },
          ],
          xLabel: "weight",
          yLabel: "loss",
        },
        solution: [
          "At w = 1 the slope is 2, so the stride is 1.1 &times; 2 = 2.2 and the weight lands at 1 - 2.2 = -1.2.",
          "Downhill at the moment it was taken, and yet the loss has risen from 1 to 1.44: the stride carried it past the bottom and up the far wall.",
          "At -1.2 the slope is -2.4, so the next weight is -1.2 + 1.1 &times; 2.4 = -1.2 + 2.64 = 1.44.",
          "Then 1.44 goes to -1.728, and -1.728 goes to 2.0736.",
          "Every step multiplies the weight by 1 - 2r, which is 1 - 2.2 = -1.2: the sign flips and the size grows by a fifth each time.",
        ],
        answer: "-1.2, 1.44, -1.728, 2.0736 — it diverges",
      },
      practice: [
        {
          ask: "Same loss, a learning rate of exactly <strong>1</strong>, starting at w = 2. What happens?",
          hint: "Work out the factor 1 - 2r first and read it before you step.",
          solution: [
            "The factor is 1 - 2 &times; 1 = -1.",
            "So the weights go 2, then -2, then 2, then -2.",
            "It neither converges nor diverges: it bounces between the same two points for ever, with the loss stuck at 4.",
          ],
          answer: "it oscillates between 2 and -2",
        },
        {
          ask: "Same loss, a learning rate of <strong>0.75</strong>, starting at w = 4. Take three steps.",
          hint: "Find the factor once and reuse it.",
          solution: [
            "The factor is 1 - 1.5 = -0.5.",
            "4 &times; (-0.5) = -2, then -2 &times; (-0.5) = 1, then 1 &times; (-0.5) = -0.5.",
            "It overshoots the bottom every single time, but by less at each pass, so it still converges.",
          ],
          answer: "-2, then 1, then -0.5",
        },
        {
          ask: "For L(w) = w&sup2;, what is the largest learning rate that still converges?",
          hint: "You have the factor 1 - 2r. What must its size be for repeated multiplication to shrink a number?",
          solution: [
            "Each step multiplies the weight by 1 - 2r, so after many steps the weight has been multiplied by that factor many times over.",
            "Repeated multiplication shrinks a number only when the factor's size is below 1, so 1 - 2r must sit between -1 and 1.",
            "The upper side needs 1 - 2r &lt; 1, so r &gt; 0. The lower side needs 1 - 2r &gt; -1, so 2r &lt; 2 and r &lt; 1.",
            "At r = 1 exactly it bounces for ever, and above it the weight grows. Inside the range, r = 0.5 makes the factor 0 and lands on the bottom in one move.",
          ],
          answer: "any rate below 1, with r = 0.5 the fastest",
        },
      ],
    },
    {
      concept: "Reading a whole run from one factor",
      worked: {
        ask: "L(w) = w&sup2;, learning rate 0.25, starting at <strong>w = 8</strong>. Where is the weight after four steps, without walking them one at a time?",
        solution: [
          "One step multiplies the weight by 1 - 2r = 0.5.",
          "Four steps multiply it by 0.5 four times over: 0.5 &times; 0.5 = 0.25, and 0.25 &times; 0.25 = 0.0625.",
          "So the weight is 8 &times; 0.0625 = 0.5.",
          "Check by walking it: 8, 4, 2, 1, 0.5.",
        ],
        answer: "0.5",
      },
      practice: [
        {
          ask: "Same loss, learning rate 0.1, starting at w = 5. Where is the weight after three steps?",
          hint: "Cube the factor, then multiply once.",
          solution: [
            "The factor is 1 - 0.2 = 0.8.",
            "0.8 &times; 0.8 = 0.64, and 0.64 &times; 0.8 = 0.512.",
            "5 &times; 0.512 = 2.56.",
          ],
          answer: "2.56",
        },
        {
          ask: "A learning rate of <strong>0.02</strong> on L(w) = w&sup2;. What fraction of the distance to the bottom does one step remove, and where does a weight of 3 land?",
          hint: "The factor tells you what is left, not what went.",
          solution: [
            "The factor is 1 - 0.04 = 0.96, so 96 per cent of the distance remains and 4 per cent goes.",
            "3 &times; 0.96 = 2.88.",
            "The direction was right, but at 4 per cent a step this run will spend hundreds of steps arriving.",
          ],
          answer: "4 per cent per step; the weight lands at 2.88",
        },
        {
          ask: "Two rates on L(w) = w&sup2;: 0.25 and 0.4. Which one gets closer to the bottom per step?",
          hint: "Compare the sizes of the two factors, not the two rates.",
          solution: [
            "r = 0.25 gives a factor of 1 - 0.5 = 0.5.",
            "r = 0.4 gives a factor of 1 - 0.8 = 0.2.",
            "0.2 is the smaller size, so 0.4 shrinks the weight faster: from 10 it reaches 2 in one step where the other reaches 5.",
            "Bigger helps only up to r = 0.5, where the factor hits 0. Past that the size grows again and the walk starts overshooting.",
          ],
          answer: "0.4, because its factor of 0.2 is smaller than 0.5",
        },
      ],
    },
    {
      concept: "Other losses, the same move",
      worked: {
        ask: "L(w) = (w - 2)&sup2;, the weight at w = 5, learning rate 0.25. Take one step.",
        solution: [
          "The slope is 2(w - 2), so at w = 5 it is 2 &times; 3 = 6.",
          "The stride is 0.25 &times; 6 = 1.5, so the weight lands at 5 - 1.5 = 3.5.",
          "The bottom is at w = 2. The distance to it was 3 and is now 1.5: halved, exactly as the factor 1 - 2r = 0.5 promised.",
          "Moving the dip sideways changes nothing about the walk. Only the distance to the bottom matters.",
        ],
        answer: "w = 3.5",
      },
      practice: [
        {
          ask: "L(w) = 3w&sup2;, the weight at w = 2, learning rate 0.1. Take one step.",
          hint: "A steeper bowl hands you a bigger slope at the same weight.",
          solution: [
            "The slope is 6w, so at w = 2 it is 12.",
            "The stride is 0.1 &times; 12 = 1.2, landing at 2 - 1.2 = 0.8.",
            "The factor here is 1 - 6 &times; 0.1 = 0.4, and 2 &times; 0.4 = 0.8 agrees.",
          ],
          answer: "w = 0.8",
        },
        {
          ask: "L(w) = w&sup2; + 4w + 5, the weight at w = 0, learning rate 0.25. Take one step, and say where the bottom of this loss is.",
          hint: "Differentiate term by term; the constant contributes nothing.",
          solution: [
            "The slope is 2w + 4, so at w = 0 it is 4.",
            "The stride is 0.25 &times; 4 = 1, landing at 0 - 1 = -1.",
            "The bottom is where 2w + 4 = 0, so w = -2.",
            "The distance to it was 2 and is now 1: halved again, by the same factor as before.",
          ],
          answer: "w = -1; the bottom is at w = -2",
        },
        {
          ask: "L(w) = 5w, starting at w = 1 with a learning rate of 0.1. Take three steps. Where is this heading?",
          hint: "What is the slope of a straight line at the second point you visit?",
          solution: [
            "The slope is 5 everywhere, so every stride is 0.1 &times; 5 = 0.5, for ever.",
            "The weights go 1 - 0.5 = 0.5, then 0, then -0.5.",
            "The strides never shrink, because the ground never flattens. This loss has no bottom, so the walk runs off downhill and never settles.",
          ],
          answer: "0.5, then 0, then -0.5 — it never settles",
        },
      ],
    },
  ],
};

export const curvature: Lesson = {
  id: "curvature",
  title: "Second Derivatives",
  summary: "Curvature tells a minimum from a maximum, and caps the step size you are allowed.",
  video: {
    title: "Higher order derivatives",
    href: "https://www.youtube.com/watch?v=BLkz5LGWihw",
  },
  steps: [
    {
      label: "The derivative has a derivative",
      kind: "Concept",
      body: [
        "For f(x) = x² the derivative is 2x, the dashed line. Differentiate that and you get 2, the same at every point.",
        "That number is the <strong>second derivative</strong>. It measures how fast the slope itself is changing, which is how sharply the ground bends under you.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        g: (x) => 2 * x,
        domain: [-3, 3],
        yRange: [-7, 10],
        xLabel: "x",
      },
    },
    {
      label: "Sharp and flat",
      kind: "Step",
      body: [
        "A narrow gorge and a wide shallow bowl, with their floors at the same place. The solid one is 4x², the dashed one is 0.25x².",
        "Their second derivatives are 8 and 0.5. At x = 1.5 the gorge wall has risen to 9 while the bowl is still at 0.56: sixteen times the curvature, sixteen times the climb.",
      ],
      state: {
        kind: "graph",
        f: (x) => 4 * x * x,
        g: (x) => 0.25 * x * x,
        domain: [-1.5, 1.5],
        yRange: [-0.5, 9.5],
        xLabel: "x",
      },
    },
    {
      label: "Minimum or maximum",
      kind: "Step",
      body: [
        "The ground is level at the floor of a valley and at the top of a hill. The slope alone cannot tell them apart.",
        "The second derivative can. Positive means the slope is increasing and the ground holds water: a minimum. Negative, as here, means a summit.",
      ],
      state: {
        kind: "graph",
        f: (x) => -(x * x),
        domain: [-3, 3],
        yRange: [-10, 2],
        tangentAt: 0,
        xLabel: "x",
      },
      facts: {
        rows: [
          ["x²", "f'' = 2, minimum"],
          ["-x²", "f'' = -2, maximum"],
          ["x³ at 0", "f'' = 0, neither"],
        ],
      },
    },
    {
      label: "When it is zero too",
      kind: "Limit",
      body: [
        "For x³ at the origin both derivatives vanish: 3x² is 0 and 6x is 0.",
        "The point is neither valley floor nor summit. The path runs straight through it, changing which way it bends on the way.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x * x,
        domain: [-2, 2],
        yRange: [-8, 8],
        tangentAt: 0,
        xLabel: "x",
      },
    },
    {
      label: "The saddle",
      kind: "Variation",
      body: [
        "With two inputs the ambiguity gets worse. For f(x, y) = x² - y² both partials vanish at the origin, but the x walk curves up and the y walk curves down.",
        "Solid is the x walk, dashed is the y walk. The origin is a valley floor along one and a summit along the other, which is the shape of a horse's saddle.",
        "In high dimensions these vastly outnumber true minima, and they are what a plain gradient stalls on.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        g: (x) => -(x * x),
        domain: [-3, 3],
        yRange: [-10, 10],
        xLabel: "steps along one axis",
      },
    },
    {
      label: "Curvature caps the step",
      kind: "Result",
      body: [
        "On ground of the form c x² / 2, one gradient step multiplies your distance to the floor by 1 minus the learning rate times c. The walk converges only while that factor stays between -1 and 1.",
        "So the learning rate has to be below 2 divided by c. For the gorge c is 8 and the ceiling is 0.25. For the bowl c is 0.5 and the ceiling is 4.",
        "Stride past that ceiling and you land higher up the opposite wall than you set off from.",
      ],
      state: {
        kind: "graph",
        f: (x) => 4 * x * x,
        g: (x) => 0.25 * x * x,
        domain: [-1.5, 1.5],
        yRange: [-0.5, 9.5],
        xLabel: "x",
        yLabel: "loss",
      },
      facts: {
        rows: [
          ["sharp valley", "f'' = 8, lr < 0.25"],
          ["flat valley", "f'' = 0.5, lr < 4"],
          ["one rate for both", "lr < 0.25"],
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "A real loss is a gorge in some directions and a bowl in others, at the same spot. One learning rate has to serve all of them, so the sharpest direction sets the ceiling and the flattest directions crawl beneath it.",
        "The ratio of sharpest to flattest curvature is the condition number. Here it is 16. In a real network it runs into the thousands.",
        "Adam and its relatives keep a running scale per parameter, which is a cheap way of pretending to divide by the curvature.",
      ],
      state: {
        kind: "graph",
        f: (x) => 4 * x * x,
        g: (x) => 0.25 * x * x,
        domain: [-1.5, 1.5],
        yRange: [-0.5, 9.5],
        points: [{ x: 1.1, label: "the sharp direction sets the rate" }],
        xLabel: "x",
        yLabel: "loss",
      },
      note: {
        title: "The same ill-conditioning",
        text: "A long thin valley makes gradient descent zigzag across the sharp direction while barely advancing along the flat one. It is the conditioning problem from the inverse lesson, seen as geometry.",
      },
    },
  ],
  practice: [
    {
      concept: "Differentiating twice",
      worked: {
        ask: "Find the second derivative of f(x) = x&sup3;, and read it at x = 2 and at x = -2.",
        solution: [
          "Differentiate once: f'(x) = 3x&sup2;. That is the slope at each point.",
          "Now treat that as a function in its own right and differentiate it: f''(x) = 6x.",
          "At x = 2: 6 &times; 2 = 12. The slope is increasing there, so the curve bends upward.",
          "At x = -2: 6 &times; (-2) = -12. The slope is decreasing, so it bends the other way. One curve can do both.",
        ],
        answer: "f''(x) = 6x, so 12 at x = 2 and -12 at x = -2",
      },
      practice: [
        {
          ask: "The gorge is f(x) = 4x&sup2; and the shallow bowl is g(x) = 0.25x&sup2;. Find both second derivatives and compare them.",
          hint: "Each needs two differentiations, and each answer is a plain number.",
          solution: [
            "f'(x) = 8x, so f''(x) = 8.",
            "g'(x) = 0.5x, so g''(x) = 0.5.",
            "8 / 0.5 = 16, so the gorge bends sixteen times as sharply, and it does so at every point.",
          ],
          answer: "8 and 0.5, a ratio of 16",
        },
        {
          ask: "Find the second derivative of f(x) = x&sup3; - 6x&sup2; + 5, and the point where it is zero.",
          hint: "Differentiate term by term, twice. The constant goes at the first step.",
          solution: [
            "f'(x) = 3x&sup2; - 12x.",
            "f''(x) = 6x - 12.",
            "6x - 12 = 0 gives x = 2: the place where the bending switches from downward to upward.",
          ],
          answer: "f''(x) = 6x - 12, zero at x = 2",
        },
        {
          ask: "What is the second derivative of f(x) = 5x + 7, and what does the answer say about the graph?",
          hint: "Differentiate once and look at what is left before you differentiate again.",
          solution: [
            "f'(x) = 5, the same at every point.",
            "Differentiating a constant gives 0, so f''(x) = 0.",
            "A straight line has no bend anywhere, which is exactly what a second derivative of zero means.",
          ],
          answer: "0",
        },
      ],
    },
    {
      concept: "Bowl, dome, or neither",
      worked: {
        ask: "f(x) = x&sup2; - 4x + 7. Find the level point and say what kind of point it is.",
        solution: [
          "Level means the first derivative is zero: f'(x) = 2x - 4, so 2x - 4 = 0 and x = 2.",
          "The first derivative has now done all it can. It cannot tell a valley floor from a summit.",
          "Second derivative: f''(x) = 2, positive everywhere.",
          "Positive means the slope is increasing through the point: falling, then level, then rising. Ground like that holds water, so it is a minimum.",
          "Its value is f(2) = 4 - 8 + 7 = 3.",
        ],
        answer: "a minimum at x = 2, where f = 3",
      },
      practice: [
        {
          ask: "f(x) = 6x - x&sup2;. Find the level point and say what kind it is.",
          hint: "Same two derivatives; this time watch the sign of the second.",
          solution: [
            "f'(x) = 6 - 2x, which is zero at x = 3.",
            "f''(x) = -2, negative.",
            "Negative means the slope is falling through the point: rising, then level, then falling. A summit.",
            "Its height is f(3) = 18 - 9 = 9.",
          ],
          answer: "a maximum at x = 3, where f = 9",
        },
        {
          ask: "f(x) = x&sup3; - 3x. Find both level points and classify each one.",
          hint: "Two level points this time, and the second derivative is a different number at each.",
          solution: [
            "f'(x) = 3x&sup2; - 3, which is zero when x&sup2; = 1, so at x = 1 and at x = -1.",
            "f''(x) = 6x.",
            "At x = 1: f'' = 6, positive, so a minimum, with f(1) = 1 - 3 = -2.",
            "At x = -1: f'' = -6, negative, so a maximum, with f(-1) = -1 + 3 = 2.",
          ],
          answer: "a minimum at x = 1 (f = -2) and a maximum at x = -1 (f = 2)",
        },
        {
          ask: "At the origin both f(x) = x&sup3; and g(x) = (x&sup2;)&sup2; have first <em>and</em> second derivative zero. Are the two points the same kind?",
          hint: "The test has nothing to say, so fall back on the function itself: evaluate each a little either side of 0.",
          solution: [
            "For f: f'(x) = 3x&sup2; and f''(x) = 6x, both 0 at the origin. For g, the derivative is 4x&sup3; and the second is 12x&sup2;, both 0 as well.",
            "Now look either side. f(-1) = -1 and f(1) = 1, so f runs down into the point and up out of it: neither a floor nor a summit.",
            "g(-1) = 1 and g(1) = 1, with g(0) = 0 below both: a genuine minimum, with a very flat bottom.",
            "A second derivative of zero does not mean there is no minimum. It means the test is silent and you must look further.",
          ],
          answer: "No — x&sup3; has neither, while (x&sup2;)&sup2; has a minimum",
        },
      ],
    },
    {
      concept: "Curvature caps the step",
      worked: {
        ask: "The gorge is f(w) = 4w&sup2;. What is the largest learning rate gradient descent can use on it?",
        figure: {
          kind: "graph",
          f: (x) => 4 * x * x,
          g: (x) => 0.25 * x * x,
          domain: [-1.5, 1.5],
          yRange: [-0.5, 9.5],
          xLabel: "w",
          yLabel: "loss",
        },
        solution: [
          "The curvature is the second derivative: f'(w) = 8w, so f''(w) = 8. Call it c.",
          "One step takes w to w - r &times; 8w, and taking w out gives w(1 - 8r). So the factor is 1 - rc.",
          "Converging needs that factor's size below 1, so 1 - 8r must stay above -1.",
          "1 - 8r &gt; -1 gives 8r &lt; 2, so r &lt; 0.25.",
          "The ceiling is 2 divided by the curvature. Sharper ground, shorter leash.",
        ],
        answer: "r &lt; 0.25",
      },
      practice: [
        {
          ask: "The shallow bowl is g(w) = 0.25w&sup2;. What is its ceiling?",
          hint: "Find the curvature, then divide 2 by it.",
          solution: [
            "g'(w) = 0.5w, so g''(w) = 0.5.",
            "The ceiling is 2 / 0.5 = 4.",
            "A flat bowl tolerates an enormous stride, because the slope it hands you is tiny to begin with.",
          ],
          answer: "r &lt; 4",
        },
        {
          ask: "A loss is h(w) = 50w&sup2;. What is the largest learning rate it allows?",
          solution: ["h'(w) = 100w, so h''(w) = 100.", "2 / 100 = 0.02."],
          answer: "r &lt; 0.02",
        },
        {
          ask: "A loss curves at 8 in one direction and at 0.5 in another, and one learning rate has to serve both. Which direction sets the rate, and what does the other one get?",
          hint: "A rate that is safe in one direction and unsafe in the other is unsafe.",
          solution: [
            "The two ceilings are 2 / 8 = 0.25 and 2 / 0.5 = 4, and the run must obey the smaller, so r &lt; 0.25.",
            "In the flat direction that rate gives a factor of 1 - 0.25 &times; 0.5 = 0.875, so only 12.5 per cent of the distance goes per step.",
            "The ratio of the two curvatures is 8 / 0.5 = 16, the condition number. The sharpest direction sets the rate and the flattest one crawls beneath it.",
          ],
          answer: "the sharp direction caps it at 0.25, leaving the flat one 12.5 per cent a step",
        },
        {
          ask: "A run uses a learning rate of 0.1 and stays stable. What is the largest curvature the loss is allowed to have in any direction?",
          hint: "The rule r &lt; 2 / c can be rearranged to put c on its own.",
          solution: [
            "Stability needs r &lt; 2 / c, which rearranges to c &lt; 2 / r.",
            "2 / 0.1 = 20.",
            "So no direction may bend more sharply than 20. One sharp direction anywhere in the loss is enough to ruin the run.",
          ],
          answer: "c &lt; 20",
        },
      ],
    },
    {
      concept: "Two directions at once: the saddle",
      worked: {
        ask: "f(x, y) = x&sup2; - y&sup2;. Show the origin is level, then say what kind of point it is.",
        figure: {
          kind: "graph",
          f: (x) => x * x,
          g: (x) => -(x * x),
          domain: [-3, 3],
          yRange: [-10, 10],
          xLabel: "steps along one axis",
        },
        solution: [
          "Partials first: the partial in x is 2x, and the partial in y is -2y.",
          "At the origin both are 0, so the ground is level along both axes and the gradient has nothing to say.",
          "Now one second derivative per direction. Differentiating 2x in x gives 2. Differentiating -2y in y gives -2.",
          "Positive along x, so that walk sits in a valley floor. Negative along y, so the very same point is a summit along the other walk.",
          "Up one way and down the other is a saddle. A plain gradient stalls there, because all it ever sees is level ground.",
        ],
        answer: "a saddle",
      },
      practice: [
        {
          ask: "f(x, y) = x&sup2; + 3y&sup2; at the origin, where both partials are zero. What kind of point is it?",
          hint: "One second derivative per direction, then read both signs.",
          solution: [
            "Along x the partial is 2x, whose derivative is 2.",
            "Along y the partial is 6y, whose derivative is 6.",
            "Both positive, so the ground curves upward whichever axis you walk: a genuine minimum.",
            "The 6 also says the y direction is three times as sharp as the x one, which is why one learning rate cannot suit both.",
          ],
          answer: "a minimum",
        },
        {
          ask: "f(x, y) = -x&sup2; - y&sup2; at the origin.",
          solution: [
            "The second derivatives are -2 along x and -2 along y.",
            "Both negative, so the ground falls away in both directions: a summit.",
          ],
          answer: "a maximum",
        },
        {
          ask: "f(x, y) = x&sup2; - 4y&sup2; at the origin. Classify it, and work out what a step of 0.1 along each axis does to f.",
          hint: "Evaluate f at (0.1, 0) and at (0, 0.1); f is 0 at the origin itself.",
          solution: [
            "Second derivatives: 2 along x and -8 along y, so the signs disagree and it is a saddle.",
            "Along x: f(0.1, 0) = 0.01, a rise of 0.01.",
            "Along y: f(0, 0.1) = -4 &times; 0.01 = -0.04, a fall of 0.04.",
            "The fall is four times the rise, which is the ratio of the two curvatures: 8 / 2 = 4.",
          ],
          answer: "a saddle; f rises by 0.01 along x and falls by 0.04 along y",
        },
      ],
    },
  ],
};

export const integrals: Lesson = {
  id: "integrals",
  title: "Integrals",
  summary: "Area under a curve, as a sum of rectangles that never stops refining.",
  video: {
    title: "Integration and the fundamental theorem of calculus",
    href: "https://www.youtube.com/watch?v=rfG8ce4nNh0",
  },
  steps: [
    {
      label: "Adding up a rate",
      kind: "Concept",
      body: [
        "The curve is a car's speedometer over its first two seconds: it reads t² metres per second. How far did the car go?",
        "If the speed were held constant you would multiply speed by time, and that product is a rectangle. It is not constant, so the answer is the shaded region instead.",
      ],
      state: {
        kind: "graph",
        f: (t) => t * t,
        domain: [-0.3, 2.3],
        yRange: [-0.4, 5.5],
        area: [0, 2],
        xLabel: "seconds",
        yLabel: "metres per second",
      },
    },
    {
      label: "Two blocks",
      kind: "Step",
      body: [
        "Pretend the car holds one speed for a whole second, then jumps to another. Each block's speed is read off the curve at its middle: 0.25, then 2.25.",
        "Speed times time, twice over, gives 2.5 metres. Crude, but a real number from a real rule. Watch what happens to it as the blocks multiply.",
      ],
      state: {
        kind: "graph",
        f: (t) => t * t,
        domain: [-0.3, 2.3],
        yRange: [-0.4, 5.5],
        rects: { from: 0, to: 2, count: 2 },
        xLabel: "seconds",
        yLabel: "metres per second",
      },
    },
    {
      label: "Four",
      kind: "Step",
      body: [
        "Halve the blocks. The estimate becomes 2.625 metres.",
        "Every block still overshoots on one side of its middle and undershoots on the other, by less than before.",
      ],
      state: {
        kind: "graph",
        f: (t) => t * t,
        domain: [-0.3, 2.3],
        yRange: [-0.4, 5.5],
        rects: { from: 0, to: 2, count: 4 },
        xLabel: "seconds",
      },
    },
    {
      label: "Eight",
      kind: "Step",
      body: [
        "Eight blocks give 2.65625. Each halving of the block width cuts the error by roughly four.",
      ],
      state: {
        kind: "graph",
        f: (t) => t * t,
        domain: [-0.3, 2.3],
        yRange: [-0.4, 5.5],
        rects: { from: 0, to: 2, count: 8 },
        xLabel: "seconds",
      },
      facts: {
        rows: [
          ["2 blocks", "2.5"],
          ["4 blocks", "2.625"],
          ["8 blocks", "2.65625"],
          ["50 blocks", "2.6664"],
        ],
      },
    },
    {
      label: "Fifty",
      kind: "Step",
      body: [
        "The blocks are now 0.04 seconds wide, and the estimate is 2.6664 metres.",
        "The estimates are not drifting. They are settling on something.",
      ],
      state: {
        kind: "graph",
        f: (t) => t * t,
        domain: [-0.3, 2.3],
        yRange: [-0.4, 5.5],
        rects: { from: 0, to: 2, count: 50 },
        xLabel: "seconds",
      },
    },
    {
      label: "The limit",
      kind: "Result",
      body: [
        "Let the block width go to zero and the estimates close on 8/3, which is 2.6667 metres. That limit is the <strong>integral</strong> of t² from 0 to 2.",
        "The blocks were never the point. They are scaffolding for a limit, in exactly the way the secants were in the derivatives lesson.",
      ],
      state: {
        kind: "graph",
        f: (t) => t * t,
        domain: [-0.3, 2.3],
        yRange: [-0.4, 5.5],
        area: [0, 2],
        xLabel: "seconds",
        yLabel: "metres per second",
      },
    },
    {
      label: "Without the blocks",
      kind: "Step",
      body: [
        "There is a shortcut. The function t³/3, dashed here, has derivative t², and its values at the two ends differ by 8/3 minus 0.",
        "Same number, nothing added up. Why that works is the next lesson.",
      ],
      state: {
        kind: "graph",
        f: (t) => t * t,
        g: (t) => (t * t * t) / 3,
        domain: [-0.3, 2.3],
        yRange: [-0.4, 5.5],
        xLabel: "seconds",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Almost every average in machine learning is an integral: an average over a continuous range of outcomes rather than a finite list. The shaded region is the chance a standard normal draw lands within one standard deviation, which is 0.68.",
        "Blocks do not survive the move to many inputs at once. Ten slices per axis is 10 blocks in one dimension and 10 to the power 768 in an embedding space.",
        "So these integrals get estimated by sampling. Draw a few hundred points, average them, accept the noise. That is what dropout, variational inference and policy gradients all look like underneath.",
      ],
      state: {
        kind: "graph",
        f: (x) => Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI),
        domain: [-4, 4],
        yRange: [-0.05, 0.5],
        area: [-1, 1],
        xLabel: "standard deviations",
        yLabel: "density",
      },
    },
  ],
  practice: [
    {
      concept: "Area under a straight line",
      worked: {
        ask: "A car's speedometer reads f(t) = 2t metres per second. How far does it travel between t = 0 and t = 3?",
        figure: {
          kind: "graph",
          f: (t) => 2 * t,
          domain: [-0.3, 3.5],
          yRange: [-0.5, 7.5],
          area: [0, 3],
          xLabel: "seconds",
          yLabel: "metres per second",
        },
        solution: [
          "Distance is the area under the speed curve. Here the curve is a straight line through the origin, so the region is a triangle.",
          "Its base is the time taken, 3 - 0 = 3 seconds.",
          "Its height is the speed at the far end, 2 &times; 3 = 6 metres per second.",
          "Area of a triangle: 0.5 &times; 3 &times; 6 = 9.",
          "The same answer the other way: a function whose derivative is 2t is t&sup2;, and 9 - 0 = 9.",
        ],
        answer: "9 metres",
      },
      practice: [
        {
          ask: "The speedometer is stuck at f(t) = 4. How far does the car go between t = 1 and t = 5?",
          hint: "Constant speed makes the region a rectangle, which is why speed times time works at all.",
          solution: [
            "The region is a rectangle, 5 - 1 = 4 seconds wide and 4 high.",
            "4 &times; 4 = 16.",
          ],
          answer: "16 metres",
        },
        {
          ask: "f(t) = 2t again, this time between t = 1 and t = 3.",
          hint: "The region is a triangle with its tip cut off. Average the two ends, or use the antiderivative.",
          solution: [
            "The two ends have heights 2 &times; 1 = 2 and 2 &times; 3 = 6, and the strip is 3 - 1 = 2 seconds wide.",
            "The area of such a shape is the average height times the width: (2 + 6) / 2 = 4, and 4 &times; 2 = 8.",
            "Check with the antiderivative t&sup2;: 9 - 1 = 8.",
          ],
          answer: "8 metres",
        },
        {
          ask: "f(t) = 6 - 2t, a car braking. How far does it go between t = 0 and t = 3?",
          hint: "Work out where the speed reaches zero before you draw anything.",
          solution: [
            "At the start the speed is 6. At the end it is 6 - 2 &times; 3 = 0, so the car stops exactly at t = 3.",
            "The region is a triangle with base 3 and height 6: 0.5 &times; 3 &times; 6 = 9.",
            "Check with an antiderivative of 6 - 2t, which is 6t - t&sup2;: (18 - 9) - 0 = 9.",
          ],
          answer: "9 metres",
        },
        {
          ask: "With f(t) = 2t, the car has covered <strong>25 metres</strong> by time b. Find b.",
          hint: "Write the area from 0 to b as a formula in b first.",
          solution: [
            "The region is a triangle of base b and height 2b, so its area is 0.5 &times; b &times; 2b, which is b&sup2;.",
            "b&sup2; = 25, so b = 5.",
            "Check: 0.5 &times; 5 &times; 10 = 25.",
          ],
          answer: "b = 5",
        },
      ],
    },
    {
      concept: "Four rectangles",
      worked: {
        ask: "Estimate the area under f(t) = t&sup2; from t = 0 to t = 2 with <strong>four</strong> rectangles, each taking its height from its own middle.",
        figure: {
          kind: "graph",
          f: (t) => t * t,
          domain: [-0.3, 2.3],
          yRange: [-0.4, 5.5],
          rects: { from: 0, to: 2, count: 4 },
          xLabel: "seconds",
          yLabel: "metres per second",
        },
        solution: [
          "Four blocks across 2 seconds makes each one 2 / 4 = 0.5 wide.",
          "Their middles sit at 0.25, 0.75, 1.25 and 1.75.",
          "Heights are the curve read there: 0.25 &times; 0.25 = 0.0625, 0.75 &times; 0.75 = 0.5625, 1.25 &times; 1.25 = 1.5625, 1.75 &times; 1.75 = 3.0625.",
          "Add the heights: 0.0625 + 0.5625 + 1.5625 + 3.0625 = 5.25.",
          "Every block has the same width, so multiply that total by it once rather than four times: 5.25 &times; 0.5 = 2.625.",
        ],
        answer: "2.625 metres",
      },
      practice: [
        {
          ask: "The same area with <strong>two</strong> rectangles instead of four.",
          hint: "Each block is 1 second wide now, so where are the two middles?",
          solution: [
            "Width 1, with middles at 0.5 and 1.5.",
            "Heights 0.5 &times; 0.5 = 0.25 and 1.5 &times; 1.5 = 2.25.",
            "0.25 + 2.25 = 2.5, and 2.5 &times; 1 = 2.5.",
          ],
          answer: "2.5 metres",
        },
        {
          ask: "The exact area is 8/3. How far off is the four-rectangle estimate of 2.625?",
          hint: "Put both over a common denominator before subtracting.",
          solution: [
            "2.625 is 21/8, and over twenty-fourths that is 63/24.",
            "8/3 over twenty-fourths is 64/24.",
            "64/24 - 63/24 = 1/24, so the estimate is short by one twenty-fourth of a metre.",
          ],
          answer: "short by 1/24",
        },
        {
          ask: "Estimate the same area with four rectangles taking their heights from the <em>left</em> edge of each block, then from the <em>right</em> edge. What do the two together tell you?",
          hint: "The curve climbs all the way across, so one of these must be too small and the other too large.",
          solution: [
            "Left edges 0, 0.5, 1, 1.5 give heights 0, 0.25, 1, 2.25, which sum to 3.5. Times the width: 3.5 &times; 0.5 = 1.75.",
            "Right edges 0.5, 1, 1.5, 2 give heights 0.25, 1, 2.25, 4, which sum to 7.5. Times the width: 7.5 &times; 0.5 = 3.75.",
            "The curve only climbs, so the left reading is too small and the right one too large: the true area lies between 1.75 and 3.75.",
            "The middle reading, 2.625, sits between them and is far closer than either, because inside each block it overshoots on one side by about what it undershoots on the other.",
          ],
          answer: "1.75 and 3.75, with the truth between them",
        },
        {
          ask: "Estimate the area under f(t) = t from t = 0 to t = 4 with four middle-height rectangles, then work it out exactly. What do you notice?",
          hint: "For this curve the height at a point is the point.",
          solution: [
            "Width 1, with middles at 0.5, 1.5, 2.5 and 3.5, and those are the heights too.",
            "0.5 + 1.5 + 2.5 + 3.5 = 8, and 8 &times; 1 = 8.",
            "Exactly: the region is a triangle of base 4 and height 4, so 0.5 &times; 4 &times; 4 = 8.",
            "The estimate is not close, it is exact. On a straight line each block overshoots on one side of its middle by precisely what it undershoots on the other.",
          ],
          answer: "8 both ways — the middle rule is exact on a straight line",
        },
      ],
    },
    {
      concept: "The estimates settle",
      worked: {
        ask: "Two blocks gave 2.5 and four gave 2.625, against an exact 8/3. What happens to the error when the blocks double?",
        solution: [
          "Two blocks: the error is 8/3 - 2.5. Over sixths that is 16/6 - 15/6 = 1/6.",
          "Four blocks: the error is 8/3 - 2.625, which over twenty-fourths is 64/24 - 63/24 = 1/24.",
          "Compare the two: 24 / 6 = 4, so the error is four times smaller.",
          "The width halved and the error quartered, because each block's mistake shrinks with the square of its width. That is why the estimates settle rather than drift.",
        ],
        answer: "the error falls by a factor of 4",
      },
      practice: [
        {
          ask: "Predict the error for <strong>eight</strong> blocks, then check it against the eight-block estimate of 2.65625.",
          hint: "One more doubling, one more factor of four.",
          solution: [
            "The four-block error was 1/24, so predict 1/24 divided by 4, which is 1/96.",
            "Check: 2.65625 is 85/32, and over ninety-sixths that is 255/96.",
            "8/3 over ninety-sixths is 256/96, so the error is 256/96 - 255/96 = 1/96. The prediction holds.",
          ],
          answer: "1/96",
        },
        {
          ask: "The eight-block error is about 0.0104. Which block count first brings the error below <strong>0.001</strong>?",
          hint: "Each doubling divides the error by 4. Keep doubling until you are under.",
          solution: [
            "16 blocks: 0.0104 / 4 = 0.0026, still above.",
            "32 blocks: 0.0026 / 4 = 0.00065, which is below 0.001.",
            "So 32 blocks. Four times the work for one more decimal place.",
          ],
          answer: "32 blocks",
        },
        {
          ask: "Take just the first block, from t = 0 to t = 1, with its height read at the middle. What does it estimate, what is the truth, and which way is it wrong?",
          hint: "The exact area under t&sup2; from 0 to 1 is 1/3.",
          solution: [
            "The middle is 0.5, so the height is 0.25 and the block's area is 0.25 &times; 1 = 0.25.",
            "The truth is 1/3.",
            "1/3 - 1/4 = 1/12, so this block falls short.",
            "The curve bends upward, so what it gains above the middle beats what it loses below. Every block on this curve is short, which is why the whole estimate is.",
          ],
          answer: "0.25 against a true 1/3: short by 1/12",
        },
        {
          ask: "Ten slices per axis is ten blocks for one input. How many for two inputs, and for three? What does that say about using blocks on an embedding?",
          hint: "Each new input turns every existing block into ten.",
          solution: [
            "Two inputs: 10 &times; 10 = 100 blocks.",
            "Three inputs: 10 &times; 10 &times; 10 = 1000.",
            "Each new input multiplies the count by 10, so the work grows as 10 raised to the number of inputs.",
            "With hundreds of directions there is no finishing it, at any speed. That is why these averages get estimated by sampling instead.",
          ],
          answer: "100, then 1000 — one factor of 10 per input",
        },
      ],
    },
  ],
};

export const fundamentalTheorem: Lesson = {
  id: "fundamental-theorem",
  title: "The Fundamental Theorem",
  summary:
    "The trip meter and the speedometer describe one journey: area and slope are the same operation, run backwards.",
  video: {
    title: "What does area have to do with slope?",
    href: "https://www.youtube.com/watch?v=FnJqaIESC2s",
  },
  steps: [
    {
      label: "Distance, as a function",
      kind: "Concept",
      body: [
        "A car carries two instruments. The speedometer says how fast it is going; the trip meter says how far it has come.",
        "The curve is the speedometer, f(t) = t². The shaded region is the trip meter: the distance so far, growing as its right edge slides. Call it A(x).",
        "With the edge at 1.5 seconds the trip meter reads 1.125 metres.",
      ],
      state: {
        kind: "graph",
        f: (t) => t * t,
        domain: [-0.3, 2.3],
        yRange: [-0.4, 5.5],
        area: [0, 1.5],
        xLabel: "seconds",
        yLabel: "metres per second",
      },
    },
    {
      label: "Nudge the edge",
      kind: "Step",
      body: [
        "Push the edge from 1.5 to 1.8 seconds. The trip meter gains a thin strip, 0.3 wide, at a speed of about f(1.5) = 2.25.",
        "That estimates the gain at 0.675 metres. The true gain is 0.819, because the car keeps speeding up across those 0.3 seconds.",
      ],
      state: {
        kind: "graph",
        f: (t) => t * t,
        domain: [-0.3, 2.3],
        yRange: [-0.4, 5.5],
        area: [1.5, 1.8],
        xLabel: "seconds",
        yLabel: "metres per second",
      },
    },
    {
      label: "Shrink the nudge",
      kind: "Step",
      body: [
        "Narrow the strip and the estimate improves faster than the strip narrows. At width 0.05 the strip is 0.1163 against an estimate of 0.1125. At width 0.01 it is 0.02265 against 0.02250.",
        "The error is falling away faster than the strip is.",
      ],
      state: {
        kind: "graph",
        f: (t) => t * t,
        domain: [-0.3, 2.3],
        yRange: [-0.4, 5.5],
        area: [1.5, 1.6],
        xLabel: "seconds",
        yLabel: "metres per second",
      },
      facts: {
        rows: [
          ["width 0.30", "0.8190 vs 0.6750"],
          ["width 0.05", "0.1163 vs 0.1125"],
          ["width 0.01", "0.02265 vs 0.02250"],
        ],
      },
    },
    {
      label: "The rate is the height",
      kind: "Result",
      body: [
        "The strip has become a line. Distance gained per second of width closes on f(1.5) exactly, so the rate at which the trip meter climbs <em>is</em> the speedometer reading. In symbols, A'(x) = f(x).",
        "That is the <strong>fundamental theorem</strong>, and it deserves a pause. Area and slope were built by unrelated procedures, one adding blocks up and one shrinking a gap, and they turn out to undo each other.",
      ],
      state: {
        kind: "graph",
        f: (t) => t * t,
        domain: [-0.3, 2.3],
        yRange: [-0.4, 5.5],
        area: [1.5, 1.51],
        points: [{ x: 1.5, label: "f(1.5) = 2.25", role: "subject" }],
        xLabel: "seconds",
        yLabel: "metres per second",
      },
    },
    {
      label: "Check it",
      kind: "Step",
      body: [
        "The trip-meter function for t² is A(x) = x³/3. Differentiate it and you get x², which is f.",
        "The dashed curve is A. Near 0, where the car is barely moving, A is almost flat. Past 1.5, where it is quick, A climbs steeply.",
      ],
      state: {
        kind: "graph",
        f: (t) => t * t,
        g: (t) => (t * t * t) / 3,
        domain: [-0.3, 2.3],
        yRange: [-0.4, 5.5],
        xLabel: "seconds",
      },
    },
    {
      label: "Which makes areas easy",
      kind: "Result",
      body: [
        "To get the distance between 0 and 2 seconds, find any function whose derivative is t² and subtract its values at the two ends. That is 8/3 minus 0.",
        "Fifty blocks gave 2.6664. This gives 2.66667, and nothing was added up.",
      ],
      state: {
        kind: "graph",
        f: (t) => t * t,
        domain: [-0.3, 2.3],
        yRange: [-0.4, 5.5],
        area: [0, 2],
        xLabel: "seconds",
        yLabel: "metres per second",
      },
    },
    {
      label: "The constant does not matter",
      kind: "Variation",
      body: [
        "Every function of the form x³/3 + C has derivative x². The solid curve is x³/3, the dashed one is x³/3 + 1: same shape, shifted up by 1.",
        "A trip meter you reset and one you forgot to reset still agree on the distance covered, because you subtract the two readings. That is why the constant can be carried along harmlessly and dropped at the last step.",
      ],
      state: {
        kind: "graph",
        f: (x) => (x * x * x) / 3,
        g: (x) => (x * x * x) / 3 + 1,
        domain: [-0.3, 2.3],
        yRange: [-0.4, 4.5],
        xLabel: "x",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Two operations, exact inverses of each other, and machine learning is lopsided about which one it uses.",
        "Differentiation is cheap and exact: autodiff returns every partial derivative of a model for roughly the cost of one extra forward pass. Integration over many inputs at once has no such trick, so averages get sampled instead.",
        "That asymmetry shapes the field. Models are trained by differentiating and evaluated by sampling.",
      ],
      state: {
        kind: "graph",
        f: (t) => t * t,
        g: (t) => (t * t * t) / 3,
        domain: [-0.3, 2.3],
        yRange: [-0.4, 5.5],
        area: [0, 2],
        xLabel: "seconds",
      },
    },
  ],
  practice: [
    {
      concept: "The trip meter is a function",
      worked: {
        ask: "The speedometer reads f(t) = t&sup2;. The trip meter A(x) is the area under it from 0 to x. What does the trip meter read at x = 1.5, and what is its rate of climb?",
        figure: {
          kind: "graph",
          f: (t) => t * t,
          domain: [-0.3, 2.3],
          yRange: [-0.4, 5.5],
          area: [0, 1.5],
          xLabel: "seconds",
          yLabel: "metres per second",
        },
        solution: [
          "A function whose derivative is t&sup2; is t&sup3;/3, so take A(x) = x&sup3;/3, which reads 0 at the start as a trip meter should.",
          "At x = 1.5: 1.5 &times; 1.5 &times; 1.5 = 3.375, and 3.375 / 3 = 1.125 metres.",
          "Now differentiate A. The derivative of x&sup3; is 3x&sup2;, so the derivative of x&sup3;/3 is x&sup2;.",
          "That is f again. The rate at which the trip meter climbs is the speedometer reading, which is the fundamental theorem in one line.",
        ],
        answer: "1.125 metres, and the trip meter climbs at x&sup2;, which is f",
      },
      practice: [
        {
          ask: "The speedometer reads f(t) = 2t. Find the trip-meter function A with A(0) = 0, and its reading at x = 3.",
          hint: "Which simple function has derivative 2t?",
          solution: [
            "The derivative of x&sup2; is 2x, so A(x) = x&sup2;, and A(0) = 0 as required.",
            "A(3) = 9 metres.",
            "Check against the picture: the triangle has base 3 and height 6, so 0.5 &times; 3 &times; 6 = 9.",
          ],
          answer: "A(x) = x&sup2;, reading 9 at x = 3",
        },
        {
          ask: "The speedometer is stuck at f(t) = 4. What is A(x), and what shape is its graph?",
          hint: "At a fixed speed the trip meter climbs at a fixed rate.",
          solution: [
            "The derivative of 4x is 4, so A(x) = 4x.",
            "Its graph is a straight line through the origin: constant speed, constant climb.",
            "A(5) = 20, which is also the rectangle 4 high and 5 wide: 4 &times; 5 = 20.",
          ],
          answer: "A(x) = 4x, a straight line",
        },
        {
          ask: "Another car's trip meter is B(x) = x&sup3;. What was its speedometer reading?",
          hint: "Differentiate. Do not integrate anything.",
          solution: [
            "The rate at which a trip meter climbs is the speed, so differentiate B.",
            "The derivative of x&sup3; is 3x&sup2;.",
            "So the speedometer read 3t&sup2;, three times the car in the worked example — and indeed this trip meter climbs three times as fast.",
          ],
          answer: "f(t) = 3t&sup2;",
        },
      ],
    },
    {
      concept: "Antiderivative at the end, minus at the start",
      worked: {
        ask: "Find the area under f(t) = t&sup2; between t = 0 and t = 2 without adding up a single block.",
        figure: {
          kind: "graph",
          f: (t) => t * t,
          domain: [-0.3, 2.3],
          yRange: [-0.4, 5.5],
          area: [0, 2],
          xLabel: "seconds",
          yLabel: "metres per second",
        },
        solution: [
          "Find any function whose derivative is t&sup2;. Differentiating t&sup3; gives 3t&sup2;, three times too much, so divide by 3: t&sup3;/3.",
          "Evaluate it at the far end: 8 / 3.",
          "Evaluate it at the near end: 0 / 3 = 0.",
          "Subtract the start from the end: 8/3 - 0 = 8/3, about 2.667.",
          "Fifty blocks gave 2.6664 and a good deal of arithmetic. This is exact, and nothing was summed.",
        ],
        answer: "8/3",
      },
      practice: [
        {
          ask: "Area under f(t) = t&sup2; between t = 1 and t = 3.",
          hint: "The same antiderivative, a different pair of ends.",
          solution: ["At t = 3: 27 / 3 = 9.", "At t = 1: 1 / 3.", "Subtract: 9 - 1/3 = 26/3."],
          answer: "26/3",
        },
        {
          ask: "Area under f(t) = 2t between t = 0 and t = 4, first by antiderivative and then by geometry.",
          hint: "The second method is a triangle you can draw.",
          solution: [
            "An antiderivative of 2t is t&sup2;.",
            "16 - 0 = 16.",
            "Geometry: base 4, height 2 &times; 4 = 8, so 0.5 &times; 4 &times; 8 = 16. The two agree.",
          ],
          answer: "16",
        },
        {
          ask: "Area under f(t) = 3t&sup2; + 2 between t = 1 and t = 2.",
          hint: "Antidifferentiate one term at a time; the two pieces simply add.",
          solution: [
            "The derivative of t&sup3; is 3t&sup2;, and the derivative of 2t is 2, so an antiderivative is t&sup3; + 2t.",
            "At t = 2: 8 + 4 = 12.",
            "At t = 1: 1 + 2 = 3.",
            "12 - 3 = 9.",
          ],
          answer: "9",
        },
        {
          ask: "For f(t) = t&sup2;, the area from 0 to b is <strong>9</strong>. Find b.",
          hint: "Write the area as a formula in b, then solve.",
          solution: [
            "The area from 0 to b is b&sup3;/3.",
            "Set b&sup3;/3 = 9, so b&sup3; = 27.",
            "b = 3.",
          ],
          answer: "b = 3",
        },
      ],
    },
    {
      concept: "The constant does not matter",
      worked: {
        ask: "Compute the area under t&sup2; from 0 to 2 using x&sup3;/3, then again using x&sup3;/3 + 100.",
        solution: [
          "With x&sup3;/3: the ends read 8/3 and 0, so the area is 8/3 - 0 = 8/3.",
          "With x&sup3;/3 + 100: the far end reads 8/3 + 100 and the near end reads 0 + 100.",
          "Subtract: (8/3 + 100) - 100 = 8/3.",
          "The 100 was added to both readings and cancelled. A trip meter you forgot to reset still measures the trip, because you subtract the two readings.",
        ],
        answer: "8/3 either way",
      },
      practice: [
        {
          ask: "Compute the area under 2t from 1 to 3 using t&sup2;, then using t&sup2; + 5.",
          hint: "Both ends move by the same amount.",
          solution: [
            "With t&sup2;: 9 - 1 = 8.",
            "With t&sup2; + 5: 14 - 6 = 8.",
            "The same distance covered.",
          ],
          answer: "8 both times",
        },
        {
          ask: "Which of these are antiderivatives of 6x: 3x&sup2;, 3x&sup2; - 4, 6x&sup2;?",
          hint: "Differentiate each one and see which give 6x back.",
          solution: [
            "The derivative of 3x&sup2; is 6x. Yes.",
            "The derivative of 3x&sup2; - 4 is 6x as well, since the -4 differentiates to 0. Yes.",
            "The derivative of 6x&sup2; is 12x. No.",
          ],
          answer: "the first two",
        },
        {
          ask: "A trip meter was never reset. It read 12 metres at t = 1 and 20 metres at t = 3. How far did the car travel in between, and what can you <em>not</em> work out from this?",
          hint: "The offset, whatever it is, sits in both readings.",
          solution: [
            "Distance covered is the difference of the two readings: 20 - 12 = 8 metres.",
            "Whatever the meter was carrying before the trip began is in both numbers and cancels in the subtraction.",
            "What you cannot recover is that offset itself, and so not the distance travelled before t = 1 either.",
          ],
          answer: "8 metres",
        },
      ],
    },
    {
      concept: "Why the trip meter's rate is the speed",
      worked: {
        ask: "The speedometer is f(t) = t&sup2; and the trip meter is A(x) = x&sup3;/3. Push the right edge from 1.5 to 1.8 seconds. Compare the true gain with the thin-strip estimate.",
        figure: {
          kind: "graph",
          f: (t) => t * t,
          domain: [-0.3, 2.3],
          yRange: [-0.4, 5.5],
          area: [1.5, 1.8],
          xLabel: "seconds",
          yLabel: "metres per second",
        },
        solution: [
          "True gain first: A(1.8) - A(1.5).",
          "1.8 &times; 1.8 &times; 1.8 = 5.832, so A(1.8) = 5.832 / 3 = 1.944.",
          "A(1.5) = 1.125 from before, so the gain is 1.944 - 1.125 = 0.819 metres.",
          "The strip estimate pretends the speed is fixed at f(1.5) = 2.25 across the whole 0.3 seconds: 2.25 &times; 0.3 = 0.675.",
          "Short by 0.144, because the car kept speeding up across the strip. Narrow the strip and that mistake falls away faster than the strip does.",
        ],
        answer: "true 0.819, estimated 0.675",
      },
      practice: [
        {
          ask: "A car whose speedometer reads f(t) = 2t, so A(x) = x&sup2;. Push the edge from 3 to 3.1 seconds and compare the true gain with the strip estimate.",
          hint: "The strip estimate is the speed at the left edge, times the width.",
          solution: [
            "True: A(3.1) - A(3) = 9.61 - 9 = 0.61.",
            "Estimate: the speed at 3 is 2 &times; 3 = 6, so 6 &times; 0.1 = 0.6.",
            "The strip is short by 0.01, since the car is still speeding up across it.",
          ],
          answer: "true 0.61, estimated 0.6",
        },
        {
          ask: "Same car, now a nudge of only 0.01 from 3. Find the gain, then divide each of the two gains by its own width.",
          hint: "3.01 times 3.01 is 9.0601.",
          solution: [
            "True gain: 9.0601 - 9 = 0.0601.",
            "Gain per second of width for the 0.1 nudge: 0.61 / 0.1 = 6.1.",
            "For the 0.01 nudge: 0.0601 / 0.01 = 6.01.",
            "The readings are closing on 6, which is the speed at t = 3. That closing is exactly the statement that the trip meter's rate is the speedometer.",
          ],
          answer: "6.1, then 6.01, closing on 6",
        },
        {
          ask: "At some moment the speedometer reads 0. What is the trip meter doing at that moment?",
          hint: "The trip meter's rate is the speed, and here that rate is zero.",
          solution: [
            "The trip meter climbs at the speed, and the speed is 0.",
            "So its graph is momentarily flat: the distance is not increasing.",
            "It does not fall. A stopped car gains no distance, but it does not give any back.",
          ],
          answer: "standing still — its graph is flat there",
        },
      ],
    },
  ],
};

export const taylorSeries: Lesson = {
  id: "taylor-series",
  title: "Taylor Series",
  summary: "Rebuild a curve near one point out of its derivatives at that point.",
  video: { title: "Taylor series", href: "https://www.youtube.com/watch?v=3d6DsjIBzJ4" },
  steps: [
    {
      label: "Match the value, then the slope",
      kind: "Concept",
      body: [
        "Predict where a car will be in one second. Its position now gives a crude guess, its speed a better one, its acceleration better still. This lesson is that recipe, written down.",
        "Take cos(x) near x = 0. The crudest approximation is the constant 1, the value there: right at one point, useless a step away.",
        "Next match the derivative. cos'(x) = -sin(x) is 0 at the origin, so the best straight line is flat and the approximation is still 1. That is a real answer, not a failure.",
      ],
      state: {
        kind: "graph",
        f: Math.cos,
        g: () => 1,
        domain: [-4, 4],
        yRange: [-2, 2],
        tangentAt: 0,
        xLabel: "x",
      },
    },
    {
      label: "Add the curvature",
      kind: "Step",
      body: [
        "This is the acceleration term. The second derivative of cos at 0 is -1, and matching it adds -x²/2, so the approximation becomes 1 - x²/2.",
        "The halving is not arbitrary. Differentiating x² twice gives 2, so the coefficient has to divide by 2 to land on -1.",
      ],
      state: {
        kind: "graph",
        f: Math.cos,
        g: (x) => 1 - (x * x) / 2,
        domain: [-4, 4],
        yRange: [-2, 2],
        xLabel: "x",
      },
    },
    {
      label: "Degree four",
      kind: "Step",
      body: [
        "The next non-zero term is x⁴/24, where 24 is 4 factorial. The approximation is 1 - x²/2 + x⁴/24.",
        "At x = 1 it gives 0.54167 against a true value of 0.54030. The error has fallen from 0.040 to 0.0014.",
      ],
      state: {
        kind: "graph",
        f: Math.cos,
        g: (x) => 1 - (x * x) / 2 + Math.pow(x, 4) / 24,
        domain: [-4, 4],
        yRange: [-2, 2],
        xLabel: "x",
      },
      facts: {
        rows: [
          ["1 - x²/2", "0.50000"],
          ["+ x⁴/24", "0.54167"],
          ["- x⁶/720", "0.54028"],
          ["cos(1)", "0.54030"],
        ],
      },
    },
    {
      label: "Degree six",
      kind: "Step",
      body: [
        "Subtract x⁶/720 and the approximation tracks cos out to about x = 2.5 before peeling away.",
        "At x = 1 the error is now 0.000025. Near the centre, each extra term buys roughly another two decimal places.",
      ],
      state: {
        kind: "graph",
        f: Math.cos,
        g: (x) => 1 - (x * x) / 2 + Math.pow(x, 4) / 24 - Math.pow(x, 6) / 720,
        domain: [-4, 4],
        yRange: [-2, 2],
        xLabel: "x",
      },
    },
    {
      label: "The pattern",
      kind: "Result",
      body: [
        "The coefficient of x to the n is the n-th derivative at the centre, divided by n factorial. That is the entire construction.",
        "Each term has one job: fix one derivative at the centre without disturbing the ones already fixed. The factorial is what keeps them from interfering.",
        "Carried on forever, that is the <strong>Taylor series</strong>.",
      ],
      state: {
        kind: "graph",
        f: Math.cos,
        g: (x) => 1 - (x * x) / 2 + Math.pow(x, 4) / 24 - Math.pow(x, 6) / 720,
        domain: [-5, 5],
        yRange: [-2.5, 2.5],
        xLabel: "x",
      },
    },
    {
      label: "The same recipe elsewhere",
      kind: "Variation",
      body: [
        "Every derivative of e^x at 0 is 1, so every coefficient is 1 over n factorial: 1 + x + x²/2 + x³/6.",
        "At x = 1 that gives 2.667 against 2.718. At x = 2 it gives 6.33 against 7.39. The same pattern as cos: tight near the centre, loose away from it.",
      ],
      state: {
        kind: "graph",
        f: Math.exp,
        g: (x) => 1 + x + (x * x) / 2 + (x * x * x) / 6,
        domain: [-3, 3],
        yRange: [-2, 12],
        xLabel: "x",
        yLabel: "e^x",
      },
    },
    {
      label: "Only near the centre",
      kind: "Limit",
      body: [
        "At x = 3 the true value of cos is -0.990. Degree 2 says -3.5, degree 4 says -0.125, degree 6 says -1.14, degree 8 says -0.975.",
        "The estimates swing either side before settling. A dashboard predicts the next second well and the next hour not at all, and an approximation built at 0 is likewise a statement about 0 and its neighbourhood. The degree-6 curve has left the plot entirely by x = 5.",
      ],
      state: {
        kind: "graph",
        f: Math.cos,
        g: (x) => 1 - (x * x) / 2 + Math.pow(x, 4) / 24 - Math.pow(x, 6) / 720,
        domain: [-6, 6],
        yRange: [-4, 4],
        xLabel: "x",
      },
      facts: {
        rows: [
          ["degree 2", "-3.500"],
          ["degree 4", "-0.125"],
          ["degree 6", "-1.138"],
          ["degree 8", "-0.975"],
          ["cos(3)", "-0.990"],
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Gradient descent is this recipe stopped after the speed term, and nothing more. It replaces the loss with its tangent at the current weights and steps along that line.",
        "The dashed line here is the tangent at a weight of 3. Step a little and it stands in well for the curve. Follow it down to 0 and it predicts a loss of -9, which the real curve never reaches.",
        "The learning rate is a statement about how far you trust that line. Second-order methods add the curvature term; trust-region methods make the radius of belief explicit.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        g: (x) => 6 * x - 9,
        domain: [-1, 5],
        yRange: [-10, 26],
        points: [{ x: 3, label: "current weights", role: "subject" }],
        xLabel: "weight",
        yLabel: "loss",
      },
    },
  ],
  practice: [
    {
      concept: "Match the value, then the slope",
      worked: {
        ask: "Build the straight-line approximation to f(x) = x&sup2; around <strong>x = 3</strong>, and use it to predict f(3.1).",
        figure: {
          kind: "graph",
          f: (x) => x * x,
          g: (x) => 6 * x - 9,
          domain: [-1, 5],
          yRange: [-10, 26],
          points: [{ x: 3, label: "centre", role: "subject" }],
          xLabel: "x",
        },
        solution: [
          "Two things to match, and both are read at the centre: the value and the slope.",
          "Value: f(3) = 9. Slope: f'(x) = 2x, so f'(3) = 6.",
          "The line through the point (3, 9) with slope 6 is 9 + 6(x - 3), which tidies to 6x - 9.",
          "At x = 3.1 the step from the centre is 0.1, so the line predicts 9 + 6 &times; 0.1 = 9.6.",
          "The truth is 3.1 &times; 3.1 = 9.61, so the line is short by 0.01. One step of 0.1 and the error is already visible, but tiny.",
        ],
        answer: "9 + 6(x - 3), predicting 9.6 against a true 9.61",
      },
      practice: [
        {
          ask: "The same line. What does it predict at x = 4, and how far off is it?",
          hint: "The step from the centre is 1 this time.",
          solution: [
            "9 + 6 &times; 1 = 15.",
            "The truth is 4 &times; 4 = 16.",
            "Short by 1. Ten times the step of the worked example, a hundred times the error.",
          ],
          answer: "15, short by 1",
        },
        {
          ask: "The same line, at x = 0.",
          hint: "The step from the centre is -3.",
          solution: [
            "9 + 6 &times; (-3) = 9 - 18 = -9.",
            "The truth is 0.",
            "Out by 9, and the prediction is not even possible: a square is never negative. Far from the centre the line says nothing useful at all.",
          ],
          answer: "-9, against a true 0",
        },
        {
          ask: "Collect the three errors: 0.01 at a step of 0.1, 1 at a step of 1, and 9 at a step of -3. What is the rule?",
          hint: "Compare each error with its own step size.",
          solution: [
            "0.1 &times; 0.1 = 0.01.",
            "1 &times; 1 = 1.",
            "-3 &times; -3 = 9.",
            "So the error is the step squared, every time. Halving your distance from the centre quarters the error, which is why a short step may trust the line and a long one may not.",
          ],
          answer: "the error is the step squared",
        },
      ],
    },
    {
      concept: "The curvature term, and where the series stops",
      worked: {
        ask: "Build the full Taylor series of f(x) = x&sup2; around x = 3.",
        solution: [
          "The recipe: the coefficient of the step raised to n is the n-th derivative at the centre, divided by n factorial.",
          "Term 0 is the value: f(3) = 9.",
          "Term 1: f'(3) = 6, divided by 1 factorial, which is 1. So the term is 6(x - 3).",
          "Term 2: f''(x) = 2 everywhere, divided by 2 factorial, which is 2. So the term is (2 / 2)(x - 3)&sup2;, which is (x - 3)&sup2;.",
          "Term 3 and beyond: the third derivative of x&sup2; is 0, so every later term is 0 and the series stops of its own accord.",
          "Check it is exact at some point away from the centre, say x = 5: 9 + 6 &times; 2 + 2 &times; 2 = 9 + 12 + 4 = 25, and 5 &times; 5 = 25.",
        ],
        answer: "9 + 6(x - 3) + (x - 3)&sup2;, which is exactly x&sup2;",
      },
      practice: [
        {
          ask: "Build the Taylor series of f(x) = x&sup2; + 4x around <strong>x = 1</strong>, and check it at x = 3.",
          hint: "Three numbers to find: the value, the slope and the second derivative, all at x = 1.",
          solution: [
            "f(1) = 1 + 4 = 5.",
            "f'(x) = 2x + 4, so f'(1) = 6.",
            "f''(x) = 2, and 2 / 2 = 1, so the squared term's coefficient is 1.",
            "The series is 5 + 6(x - 1) + (x - 1)&sup2;.",
            "At x = 3 the step is 2, so it reads 5 + 6 &times; 2 + 2 &times; 2 = 21, and f(3) = 9 + 12 = 21.",
          ],
          answer: "5 + 6(x - 1) + (x - 1)&sup2;",
        },
        {
          ask: "Build the Taylor series of f(x) = x&sup3; around <strong>x = 1</strong>, and check it at x = 2.",
          hint: "This one needs four terms, and the last divides by 3 factorial.",
          solution: [
            "f(1) = 1.",
            "f'(x) = 3x&sup2;, so f'(1) = 3.",
            "f''(x) = 6x, so f''(1) = 6, and 6 / 2 = 3.",
            "The third derivative is 6 everywhere, and 6 / 6 = 1.",
            "The series is 1 + 3(x - 1) + 3(x - 1)&sup2; + (x - 1)&sup3;.",
            "At x = 2 the step is 1, so it reads 1 + 3 + 3 + 1 = 8, and 2 &times; 2 &times; 2 = 8.",
          ],
          answer: "1 + 3(x - 1) + 3(x - 1)&sup2; + (x - 1)&sup3;",
        },
        {
          ask: "Build the Taylor series of f(x) = 5x + 2 around x = 0, and say why it stops where it does.",
          hint: "Work out the second derivative before writing anything down.",
          solution: [
            "f(0) = 2 and f'(0) = 5.",
            "f''(x) = 0, and so is every derivative after it.",
            "The series is 2 + 5x, and it is exact. A straight line is its own best straight-line approximation.",
            "A series stops as soon as the derivatives do.",
          ],
          answer: "2 + 5x",
        },
      ],
    },
    {
      concept: "The factorial in the recipe",
      worked: {
        ask: "Why is the coefficient of the squared term the second derivative divided by <strong>2</strong>, rather than the second derivative itself?",
        solution: [
          "Each term has one job: fix one derivative at the centre without disturbing the ones already fixed.",
          "Take the term c(x - a)&sup2;. At the centre its value is 0 and its slope is 0, so it leaves the first two terms exactly as they were.",
          "Its second derivative is 2c, the same everywhere.",
          "To make that match f''(a) you need 2c = f''(a), so c = f''(a) / 2.",
          "The same argument runs at every order: differentiating the step raised to n, n times, gives n factorial, so the coefficient must divide by it.",
        ],
        answer: "because differentiating (x - a)&sup2; twice gives 2, not 1",
      },
      practice: [
        {
          ask: "What is the third derivative of x&sup3;, and what does it say about the coefficient of a cubic term?",
          hint: "Differentiate three times and compare the answer with 3 factorial.",
          solution: [
            "Differentiating x&sup3; gives 3x&sup2;, then 6x, then 6.",
            "And 6 is 3 factorial: 3 &times; 2 &times; 1 = 6.",
            "So to fix a third derivative of f'''(a), the cubic term's coefficient must be f'''(a) / 6.",
          ],
          answer: "6, which is 3 factorial",
        },
        {
          ask: "A function has f(0) = 1, f'(0) = 0 and f''(0) = -1. Write its first three terms.",
          hint: "Put each derivative over its factorial and attach the matching power of x.",
          solution: [
            "Term 0: 1.",
            "Term 1: 0 divided by 1, times x, which is 0. There is no linear term.",
            "Term 2: -1 divided by 2 factorial, which is 2, giving the term -x&sup2;/2.",
            "So the approximation is 1 - x&sup2;/2. It is flat at the centre and bends downward, which is what those three numbers said it would do.",
          ],
          answer: "1 - x&sup2;/2",
        },
        {
          ask: "Build every term of the Taylor series of f(x) = 2x&sup3; around x = 0.",
          hint: "Most of these derivatives are zero at the centre.",
          solution: [
            "f(0) = 0. f'(x) = 6x&sup2;, so f'(0) = 0. f''(x) = 12x, so f''(0) = 0.",
            "The third derivative is 12 everywhere, and 12 / 6 = 2.",
            "So the only surviving term is 2x&sup3;, which is the function itself.",
            "A polynomial written around 0 is already its own Taylor series. The recipe gives it back unchanged.",
          ],
          answer: "2x&sup3;",
        },
      ],
    },
    {
      concept: "Gradient descent is this recipe, stopped early",
      worked: {
        ask: "A loss is L(w) = w&sup2; and the weights sit at w = 3, where the tangent is 9 + 6(w - 3). What loss does that line predict at w = 0, and what is the true loss there?",
        figure: {
          kind: "graph",
          f: (x) => x * x,
          g: (x) => 6 * x - 9,
          domain: [-1, 5],
          yRange: [-10, 26],
          points: [{ x: 3, label: "current weights", role: "subject" }],
          xLabel: "weight",
          yLabel: "loss",
        },
        solution: [
          "Step from the centre: 0 - 3 = -3.",
          "The line predicts 9 + 6 &times; (-3) = -9.",
          "The true loss is 0, and a squared error can never be negative in the first place.",
          "Gradient descent only ever holds this line: it keeps the value and the slope and throws the rest away. The learning rate is how far along the line you are willing to believe it.",
        ],
        answer: "the line says -9; the truth is 0",
      },
      practice: [
        {
          ask: "The same loss and the same line. Compare the predicted and the true loss at w = 2.5.",
          hint: "The step from the centre is -0.5.",
          solution: [
            "The line predicts 9 + 6 &times; (-0.5) = 6.",
            "The truth is 2.5 &times; 2.5 = 6.25.",
            "Out by 0.25, which is the step squared.",
          ],
          answer: "6 predicted, 6.25 true",
        },
        {
          ask: "The same line, at w = 2.",
          solution: [
            "The line predicts 9 - 6 = 3.",
            "The truth is 4.",
            "Out by 1, again the step squared.",
          ],
          answer: "3 predicted, 4 true",
        },
        {
          ask: "Where does that tangent line reach zero, and where is the true minimum?",
          hint: "Set 6w - 9 = 0.",
          solution: [
            "6w - 9 = 0 gives w = 1.5.",
            "The true minimum is at w = 0.",
            "Following the line all the way down to its own zero lands you only halfway. That is what a learning rate below 1 is protecting you from.",
          ],
          answer: "the line hits zero at w = 1.5; the true minimum is at w = 0",
        },
        {
          ask: "Add the curvature term to the model at w = 3 and follow <em>that</em> to its bottom. Where does it land?",
          hint: "You already built this series: it is 9 + 6(w - 3) + (w - 3)&sup2;.",
          solution: [
            "With the second-derivative term the model is 9 + 6(w - 3) + (w - 3)&sup2;, which is exactly w&sup2;.",
            "Its bottom is at w = 0, the true minimum, reached in one move.",
            "This is where second-order methods come from. For a bowl-shaped loss the model with curvature in it <em>is</em> the loss, which is also why one Newton step solves it outright.",
          ],
          answer: "w = 0, the true minimum",
        },
      ],
    },
  ],
};

export const backpropIsChainRule: Lesson = {
  id: "backprop-is-chain-rule",
  title: "Backprop Is the Chain Rule",
  summary:
    "The whole algorithm: the chain rule, run layer by layer, reusing what the forward pass left behind.",
  video: {
    title: "Backpropagation calculus",
    href: "https://www.youtube.com/watch?v=tIeHLnjs5U8",
  },
  steps: [
    {
      label: "A network with two weights",
      kind: "Concept",
      body: [
        "The smallest thing worth calling a network: the chain rule's gear train with numbers on it. An input of 2 is multiplied by w1 = 3 to give a = 6, then by w2 = -1 to give y = -6.",
        "The target is -5, and the loss is the squared error. Minus 6 minus minus 5 is -1, and -1 squared is 1.",
        "That left-to-right run is the <strong>forward pass</strong>. Every intermediate value in it gets kept.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "x", label: "x = 2", sub: "input", x: 0.3, y: 2.4, w: 2.2 },
          { id: "a", label: "a = 6", sub: "a = w1 x", x: 3.2, y: 2.4, w: 2.4 },
          { id: "y", label: "y = -6", sub: "y = w2 a", x: 6.3, y: 2.4, w: 2.4 },
          {
            id: "L",
            label: "L = 1",
            sub: "(y - t)², t = -5",
            x: 9.4,
            y: 2.4,
            w: 2.4,
            role: "subject",
          },
        ],
        edges: [
          { from: "x", to: "a", label: "w1 = 3" },
          { from: "a", to: "y", label: "w2 = -1" },
          { from: "y", to: "L", label: "(y - t)²" },
        ],
      },
    },
    {
      label: "Blame on the output",
      kind: "Step",
      body: [
        "Work backwards. Ask how much the loss changes per unit change in the output. The loss is (y - t)², so dL/dy is 2(y - t), which is -2.",
        "Negative means raising y would lower the loss. Plot the loss against y alone and the tangent at -6 says the same.",
        "This one number is everything the rest of the network needs to know about the loss.",
      ],
      state: {
        kind: "graph",
        f: (y) => (y + 5) * (y + 5),
        domain: [-9, -2],
        yRange: [-6, 18],
        tangentAt: -6,
        xLabel: "y",
        yLabel: "loss",
      },
    },
    {
      label: "One link back: w2",
      kind: "Step",
      body: [
        "y = w2 times a, so dy/dw2 is a, which is 6. Multiply by the -2 already in hand: dL/dw2 is -12.",
        "Freeze everything else and plot the loss against w2 alone. The curve is (6 w2 + 5)², and its tangent at -1 reads -12. The chain rule and the picture agree.",
      ],
      state: {
        kind: "graph",
        f: (w) => (6 * w + 5) * (6 * w + 5),
        domain: [-1.8, -0.1],
        yRange: [-8, 36],
        tangentAt: -1,
        xLabel: "w2",
        yLabel: "loss",
      },
    },
    {
      label: "And back through to w1",
      kind: "Step",
      body: [
        "To reach w1 the blame has to pass through a. dy/da is w2, which is -1, so dL/da is -2 times -1, which is 2.",
        "Then a = w1 times x, so da/dw1 is x, which is 2, and dL/dw1 is 2 times 2, which is 4.",
        "The loss against w1 is (-2 w1 + 5)², and its tangent at 3 reads 4.",
      ],
      state: {
        kind: "graph",
        f: (w) => (-2 * w + 5) * (-2 * w + 5),
        domain: [1.5, 4.5],
        yRange: [-4, 18],
        tangentAt: 3,
        xLabel: "w1",
        yLabel: "loss",
      },
    },
    {
      label: "Blame flowing backwards",
      kind: "Result",
      body: [
        "The <strong>backward pass</strong> on its own, drawn with the loss on the left so the arrows run the way the information does.",
        "One number arrives at each node, how much the loss changes per unit change in that node, and each link multiplies it by one local rate.",
        "Nothing in this picture is more than a multiplication.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "L", label: "loss", sub: "dL/dL = 1", x: 0.3, y: 2.4, w: 2.2, role: "subject" },
          { id: "y", label: "y", sub: "dL/dy = -2", x: 3.2, y: 2.4, w: 2.4 },
          { id: "a", label: "a", sub: "dL/da = 2", x: 6.3, y: 2.4, w: 2.4 },
          { id: "x", label: "x", sub: "dL/dx = 6", x: 9.4, y: 2.4, w: 2.4 },
        ],
        edges: [
          { from: "L", to: "y", label: "2(y - t)", dashed: true },
          { from: "y", to: "a", label: "w2", dashed: true },
          { from: "a", to: "x", label: "w1", dashed: true },
        ],
      },
      facts: {
        rows: [
          ["dL/dy", "2(y - t) = -2"],
          ["dL/dw2", "dL/dy x a = -12"],
          ["dL/da", "dL/dy x w2 = 2"],
          ["dL/dw1", "dL/da x x = 4"],
        ],
      },
    },
    {
      label: "The same thing, with layers",
      kind: "Concept",
      body: [
        "Widen each layer and nothing changes in kind. A neuron's blame is the sum of the blames of the neurons it feeds, each multiplied by the weight on that link.",
        "Sums of products of local rates is a matrix multiplication. That is why a backward pass costs about twice a forward one and not a thousand times it.",
      ],
      state: {
        kind: "network",
        layers: [4, 5, 5, 3],
        layerLabels: ["input", "hidden 1", "hidden 2", "output"],
        focus: [2, 2],
        direction: "backward",
      },
    },
    {
      label: "The reuse is the algorithm",
      kind: "Cost",
      body: [
        "dL/da was computed once and then used twice, for dL/dw1 and for dL/dx. In a real network every neuron's blame is reused by every weight feeding into it.",
        "Without that reuse you would re-run the model once per parameter: 7 billion forward passes per training step instead of one forward and one backward.",
        "The price is memory. Every lit value here has to survive from the forward pass until the backward pass consumes it, which is what activation memory is and why batch size hits the GPU limit before parameter count does.",
      ],
      state: {
        kind: "network",
        layers: [4, 5, 5, 3],
        layerLabels: ["input", "hidden 1", "hidden 2", "output"],
        dimEdges: true,
        direction: "forward",
        active: [
          [1, 0],
          [1, 1],
          [1, 2],
          [1, 3],
          [1, 4],
          [2, 0],
          [2, 1],
          [2, 2],
          [2, 3],
          [2, 4],
        ],
      },
      note: {
        title: "Why not just nudge each weight",
        text: "Nudging a weight and re-running the model gives an approximate derivative for one weight at the cost of a full forward pass. Backprop gives the exact derivative for every weight at the cost of one backward pass.",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "<strong>Backpropagation</strong> is the chain rule applied layer by layer, with the forward pass's intermediate values stored and reused on the way back. There is no second idea in it.",
        "Everything that makes deep networks trainable sits downstream of that one fact. Twenty layers of blame is a product of twenty local rates, the gear train again, and initialisation, normalisation and residual connections exist to keep that product near 1.",
        "The curve is a training run. The only thing happening in it is this lesson, repeated a few hundred thousand times.",
      ],
      state: {
        kind: "graph",
        f: (x) => 0.2 + 2.3 * Math.exp(-x / 4),
        domain: [0, 20],
        yRange: [0, 3],
        points: [
          { x: 0, label: "2.50" },
          { x: 20, label: "0.22" },
        ],
        xLabel: "training steps (thousands)",
        yLabel: "loss",
      },
    },
  ],
  practice: [
    {
      concept: "The forward pass",
      worked: {
        ask: "The network takes x = 2, computes a = w1 &times; x with <strong>w1 = 3</strong>, then y = w2 &times; a with <strong>w2 = -1</strong>. The target is t = -5 and the loss is (y - t)&sup2;. Run it forward.",
        figure: {
          kind: "flow",
          nodes: [
            { id: "x", label: "x = 2", sub: "input", x: 0.3, y: 2.4, w: 2.2 },
            { id: "a", label: "a = ?", sub: "a = w1 x", x: 3.2, y: 2.4, w: 2.4 },
            { id: "y", label: "y = ?", sub: "y = w2 a", x: 6.3, y: 2.4, w: 2.4 },
            {
              id: "L",
              label: "L = ?",
              sub: "(y - t)², t = -5",
              x: 9.4,
              y: 2.4,
              w: 2.4,
              role: "subject",
            },
          ],
          edges: [
            { from: "x", to: "a", label: "w1 = 3" },
            { from: "a", to: "y", label: "w2 = -1" },
            { from: "y", to: "L", label: "(y - t)²" },
          ],
        },
        solution: [
          "First layer: a = 3 &times; 2 = 6.",
          "Second layer: y = -1 &times; 6 = -6.",
          "The error: y - t = -6 - (-5) = -1. Subtracting a negative target adds it.",
          "The loss: -1 &times; -1 = 1.",
          "Keep every one of those numbers. The backward pass needs a, w2 and the error, and recomputing them would cost another forward pass.",
        ],
        answer: "a = 6, y = -6, L = 1",
      },
      practice: [
        {
          ask: "The same network with x = 1, w1 = 2, w2 = 3 and a target of 5. Run it forward.",
          hint: "Three multiplications and one subtraction, left to right.",
          solution: [
            "a = 2 &times; 1 = 2.",
            "y = 3 &times; 2 = 6.",
            "y - t = 6 - 5 = 1, so the loss is 1 &times; 1 = 1.",
          ],
          answer: "a = 2, y = 6, L = 1",
        },
        {
          ask: "The same network with x = 2, w1 = 1, w2 = 2 and a target of 3.",
          solution: [
            "a = 1 &times; 2 = 2.",
            "y = 2 &times; 2 = 4.",
            "y - t = 4 - 3 = 1, so the loss is 1.",
          ],
          answer: "a = 2, y = 4, L = 1",
        },
        {
          ask: "With x = 2, w1 = 3 and a target of <strong>12</strong>, which value of w2 makes the loss zero?",
          hint: "Zero loss means the output hits the target exactly, so work backwards from y.",
          solution: [
            "a = 3 &times; 2 = 6, as before: w2 does not affect it.",
            "Zero loss needs y = 12, and y = w2 &times; 6.",
            "So w2 = 12 / 6 = 2.",
          ],
          answer: "w2 = 2",
        },
      ],
    },
    {
      concept: "The backward pass",
      worked: {
        ask: "Take that forward pass (x = 2, w1 = 3, a = 6, w2 = -1, y = -6, t = -5). Find the derivative of the loss with respect to <strong>w2</strong> and then <strong>w1</strong>.",
        figure: {
          kind: "flow",
          nodes: [
            { id: "L", label: "loss", sub: "dL/dL = 1", x: 0.3, y: 2.4, w: 2.2, role: "subject" },
            { id: "y", label: "y", sub: "dL/dy = ?", x: 3.2, y: 2.4, w: 2.4 },
            { id: "a", label: "a", sub: "dL/da = ?", x: 6.3, y: 2.4, w: 2.4 },
            { id: "x", label: "x", sub: "dL/dx = ?", x: 9.4, y: 2.4, w: 2.4 },
          ],
          edges: [
            { from: "L", to: "y", label: "2(y - t)", dashed: true },
            { from: "y", to: "a", label: "w2", dashed: true },
            { from: "a", to: "x", label: "w1", dashed: true },
          ],
        },
        solution: [
          "Start at the loss. L = (y - t)&sup2;, so dL/dy = 2(y - t) = 2 &times; (-1) = -2. Negative, so raising y would lower the loss.",
          "One link back to w2. Since y = w2 &times; a, the local rate dy/dw2 is a, which is 6.",
          "Multiply what arrived by that local rate: dL/dw2 = -2 &times; 6 = -12.",
          "To reach w1 the blame must pass through a. The local rate dy/da is w2, which is -1, so dL/da = -2 &times; (-1) = 2.",
          "Last link: a = w1 &times; x, so the local rate da/dw1 is x, which is 2, and dL/dw1 = 2 &times; 2 = 4.",
          "Four multiplications in total, and every number in them was already lying about from the forward pass.",
        ],
        answer: "dL/dw2 = -12 and dL/dw1 = 4",
      },
      practice: [
        {
          ask: "Run the backward pass for x = 1, w1 = 2, w2 = 3 and t = 5, whose forward pass gave a = 2 and y = 6.",
          hint: "The same four moves in the same order. Start with 2(y - t).",
          solution: [
            "dL/dy = 2 &times; (6 - 5) = 2.",
            "dL/dw2 = dL/dy &times; a = 2 &times; 2 = 4.",
            "dL/da = dL/dy &times; w2 = 2 &times; 3 = 6.",
            "dL/dw1 = dL/da &times; x = 6 &times; 1 = 6.",
          ],
          answer: "dL/dw2 = 4 and dL/dw1 = 6",
        },
        {
          ask: "A chain runs a, then b, then c, then the loss. The local rates are db/da = 3, dc/db = 0.5 and dL/dc = 4. What is dL/da?",
          hint: "The local rates are handed to you; nothing needs differentiating.",
          solution: [
            "Multiply along the chain: dL/da = dL/dc &times; dc/db &times; db/da.",
            "4 &times; 0.5 = 2.",
            "2 &times; 3 = 6.",
          ],
          answer: "6",
        },
        {
          ask: "In the worked example dL/dw2 = -12 and dL/dw1 = 4. With a learning rate of 0.1, what are the two new weights?",
          hint: "Each weight moves against its own derivative: w - 0.1 times that derivative.",
          solution: [
            "w2 was -1: -1 - 0.1 &times; (-12) = -1 + 1.2 = 0.2.",
            "w1 was 3: 3 - 0.1 &times; 4 = 3 - 0.4 = 2.6.",
            "w2 moved 1.2 and w1 moved 0.4, three times as far, because its blame was three times the size.",
          ],
          answer: "w2 = 0.2 and w1 = 2.6",
        },
      ],
    },
    {
      concept: "A long chain of blame",
      worked: {
        ask: "Blame leaves the loss at 1 and passes back through <strong>four</strong> links, each with a local rate of <strong>0.5</strong>. How much of it reaches the front?",
        solution: [
          "Each link multiplies whatever arrives by its own local rate, so the whole trip back is a single product.",
          "0.5 &times; 0.5 = 0.25.",
          "0.25 &times; 0.5 = 0.125.",
          "0.125 &times; 0.5 = 0.0625, which is 1 / 16.",
          "The front of the network is told a sixteenth of what the back is told. With one learning rate for every layer, the early weights barely move, and only four links did that.",
        ],
        answer: "0.0625",
      },
      practice: [
        {
          ask: "A chain of three links has local rates 1, <strong>0.1</strong> and 1. What reaches the front, and what has that one link done?",
          hint: "Multiply, then compare with the same chain made entirely of 1s.",
          solution: [
            "1 &times; 0.1 = 0.1, and 0.1 &times; 1 = 0.1.",
            "With all three rates at 1 the product would be 1 &times; 1 &times; 1 = 1.",
            "So one link has cut the signal to a tenth of what it would otherwise be.",
            "A single small local rate throttles everything behind it, however healthy the other links are. That is a vanishing gradient, with no mystery in it.",
          ],
          answer: "0.1 — a tenth of the signal",
        },
        {
          ask: "Six links, each with a local rate of 0.5.",
          hint: "Count the halvings instead of multiplying decimals.",
          solution: [
            "Each link halves the blame, six times over.",
            "2 &times; 2 &times; 2 &times; 2 &times; 2 &times; 2 = 64.",
            "So the product is 1 / 64 = 0.015625.",
          ],
          answer: "1/64",
        },
        {
          ask: "Four links, each with a local rate of 1.5. What happens on the way back?",
          hint: "Square it, then square that.",
          solution: [
            "1.5 &times; 1.5 = 2.25.",
            "The other two links give another 2.25, so the product is 2.25 &times; 2.25 = 5.0625.",
            "The blame grows as it travels. Over twenty links that is how a run explodes rather than stalls, and it is the same product read the other way.",
          ],
          answer: "5.0625",
        },
        {
          ask: "One link in a chain has a local rate of exactly <strong>0</strong>. What reaches the weights in front of it?",
          hint: "There is nothing to compute here, only something to notice about products.",
          solution: [
            "Any product with a 0 in it is 0.",
            "So every weight behind that link gets a derivative of 0.",
            "They are told nothing at all, and gradient descent leaves them exactly where they are, for as long as that link stays dead.",
          ],
          answer: "nothing — the blame is 0",
        },
      ],
    },
    {
      concept: "Blame through a wider layer",
      worked: {
        ask: "A neuron <strong>a</strong> feeds two outputs. Their blames are 3 and -1, and the weights on the two links are 2 and 4. What is a's blame?",
        figure: {
          kind: "flow",
          nodes: [
            { id: "a", label: "a", sub: "blame = ?", x: 0.6, y: 2.6, w: 2, role: "subject" },
            { id: "y1", label: "y1", sub: "blame 3", x: 4.4, y: 4.3, w: 2.2 },
            { id: "y2", label: "y2", sub: "blame -1", x: 4.4, y: 0.9, w: 2.2 },
            { id: "L", label: "loss", x: 8.4, y: 2.6, w: 2 },
          ],
          edges: [
            { from: "a", to: "y1", label: "w = 2" },
            { from: "a", to: "y2", label: "w = 4" },
            { from: "y1", to: "L" },
            { from: "y2", to: "L" },
          ],
        },
        solution: [
          "Blame arrives along every path out of a, so there is one term per path and they add.",
          "Through the first link: 3 &times; 2 = 6.",
          "Through the second: -1 &times; 4 = -4.",
          "Add them: 6 - 4 = 2.",
          "Sums of products like this, done for a whole layer at once, are a matrix multiplication. That is why a backward pass costs about what a forward one does, and not a thousand times more.",
        ],
        answer: "a's blame is 2",
      },
      practice: [
        {
          ask: "A neuron feeds three outputs, whose blames are 1, 2 and 3, along weights of 0.5, 1 and -1. Find its blame.",
          hint: "One product per path, then add them all.",
          solution: [
            "1 &times; 0.5 = 0.5.",
            "2 &times; 1 = 2.",
            "3 &times; (-1) = -3.",
            "0.5 + 2 - 3 = -0.5.",
          ],
          answer: "-0.5",
        },
        {
          ask: "A neuron feeds two outputs along weights of 1 and 1, with blames of 4 and -4. Find its blame and say what has happened.",
          hint: "Compute it before judging it.",
          solution: [
            "4 &times; 1 = 4 and -4 &times; 1 = -4.",
            "4 - 4 = 0.",
            "One path wants the neuron raised and the other wants it lowered by exactly as much, so the two cancel and the neuron is told to stay put — even though neither output is happy.",
          ],
          answer: "0 — the two paths cancel",
        },
        {
          ask: "A neuron feeds three neurons, each with a blame of 2, along weights of 0.5 each. Find its blame.",
          hint: "Three identical paths.",
          solution: [
            "Each path contributes 2 &times; 0.5 = 1.",
            "Three of them: 1 + 1 + 1 = 3.",
            "Width adds blame up while depth multiplies it. A wide layer can grow the signal where a deep chain shrinks it.",
          ],
          answer: "3",
        },
      ],
    },
  ],
};
