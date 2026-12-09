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
};
