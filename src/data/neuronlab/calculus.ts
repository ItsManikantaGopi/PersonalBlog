import type { Lesson } from "./types";

export const derivatives: Lesson = {
  id: "derivatives",
  title: "Derivatives",
  summary: "The slope of a curve at a single point, and why that has to be a limit.",
  video: {
    title: "The paradox of the derivative",
    href: "https://www.youtube.com/watch?v=9vKqVkMQHKk",
  },
  steps: [
    {
      label: "A curve has no one slope",
      kind: "Concept",
      body: [
        "A straight line has a slope, and it is the same everywhere along it. A curve does not. This one is nearly flat near 0 and steep by the time it reaches 3.",
        "So <em>what is the slope of this curve</em> is the wrong question. The right one is: what is the slope at a point?",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        domain: [-0.5, 3.5],
        yRange: [-1, 10],
        points: [{ x: 1, label: "here" }],
        xLabel: "x",
        yLabel: "x²",
      },
    },
    {
      label: "Two points give one slope",
      kind: "Step",
      body: [
        "Pick a second point on the curve and draw the line through both. That line has an honest slope: rise over run.",
        "From x = 1 to x = 3 the curve rises from 1 to 9, a rise of 8 over a run of 2. The <strong>secant</strong> slope is 4.",
        "It is not the slope at x = 1. It is an average over everything between the two points.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        domain: [-0.5, 3.5],
        yRange: [-1, 10],
        secant: [1, 3],
        points: [{ x: 1 }, { x: 3 }],
        xLabel: "x",
      },
    },
    {
      label: "Move the far point in",
      kind: "Step",
      body: [
        "Bring the second point from 3 down to 2. The rise is now 3 over a run of 1, so the secant slope is 3.",
        "The line has tilted, and it describes the curve near x = 1 better than the last one did, because it averages over a shorter stretch.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        domain: [-0.5, 3.5],
        yRange: [-1, 10],
        secant: [1, 2],
        points: [{ x: 1 }, { x: 2 }],
        xLabel: "x",
      },
    },
    {
      label: "Closer still",
      kind: "Step",
      body: [
        "At 1.5 the secant slope is 2.5. At 1.1 it is 2.1. At 1.01 it is 2.01.",
        "The numbers are not wandering. They are closing in on 2, and they get there by exactly the amount the gap shrinks.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        domain: [-0.5, 3.5],
        yRange: [-1, 10],
        secant: [1, 1.1],
        points: [{ x: 1 }, { x: 1.1 }],
        xLabel: "x",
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
        "Shrink the gap to nothing and the secant becomes the tangent: the line that touches the curve at x = 1 and runs in the same direction it does.",
        "Its slope is exactly 2. That number is the <strong>derivative</strong> of x² at x = 1.",
        "The gap is never actually set to zero. At zero the fraction reads 0/0, which means nothing. The derivative is the number the ratio approaches.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        domain: [-0.5, 3.5],
        yRange: [-1, 10],
        tangentAt: 1,
        xLabel: "x",
      },
      note: {
        title: "Why limits are not pedantry",
        text: "Every derivative in a neural network is this same limit. Autodiff never evaluates it numerically — it applies rules derived from it — but the rules exist only because the limit does.",
      },
    },
    {
      label: "A derivative at every point",
      kind: "Concept",
      body: [
        "Do the same work at every x and the answers form a new function. For x² that function is 2x: the slope at 3 is 6, at 0 it is 0, at -2 it is -4.",
        "The dashed line is that derivative. Where it sits below zero the curve is falling; where it crosses zero the curve has levelled off.",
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
        "Freeze every weight in a network but one and the loss becomes a curve like this: one input, one output.",
        "The derivative at the current weight is a single number answering two questions at once. Its sign says which way to move the weight. Its size says how much the loss cares.",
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
};

export const chainRule: Lesson = {
  id: "chain-rule",
  title: "The Chain Rule",
  summary: "Rates multiply through a composition. That product is the whole of backpropagation.",
  video: {
    title: "Visualizing the chain rule and product rule",
    href: "https://www.youtube.com/watch?v=YG15m2VwSjA",
  },
  steps: [
    {
      label: "Two machines in a row",
      kind: "Concept",
      body: [
        "Feed x into one function to get u, then feed u into a second to get y. Nothing else happens. y is a <strong>composition</strong> of the two.",
        "Here u = 3x and y = 2u, so y = 6x. The solid line is y against x. The dashed one is u against x.",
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
        "u changes 3 times as fast as x. y changes 2 times as fast as u. So y changes 6 times as fast as x.",
        "Multiplying is the only thing that could work here, and the units say why: y per u, times u per x, leaves y per x.",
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
        "Rates stop being constant, so you have to say where. Take u = x² and y = sin(u), which makes y = sin(x²).",
        "At x = 1 the inner rate du/dx is 2x, which is 2. The outer rate dy/du is cos(u), and u is 1, so that is 0.54.",
        "Multiply and you get 1.08. The tangent drawn on the curve agrees.",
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
        "At x = 2 the inner rate has grown to 4. But u is now 4, and cos(4) is -0.65, so the outer function is heading downhill there.",
        "Four times -0.65 is -2.61, and the curve is indeed dropping steeply. One link turned negative and took the whole composition with it.",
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
        "dy/dx = dy/du times du/dx. Evaluate each link's rate at the value that link actually sees, then multiply.",
        "That is the <strong>chain rule</strong>, complete. The dashed curve is the derivative of sin(x²), which is 2x cos(x²) — the product, written as a function.",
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
        "Composition does not stop at two. Square the sine as well, so x goes to x², then to sin, then to the square, and the rate is a product of three.",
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
        "A network is a composition. Twenty layers is twenty links, so the derivative of the loss with respect to an early weight is a product of twenty local rates.",
        "If each rate is around 0.5, that product is 0.00000095 and the early layers barely move. If each is around 1.5, it is 3300 and training blows up.",
        "Residual connections, careful initialisation and normalisation all exist to keep that product near 1.",
      ],
      state: {
        kind: "graph",
        f: (x) => Math.pow(0.5, x),
        domain: [0, 20],
        yRange: [-0.05, 1.1],
        points: [
          { x: 0, label: "1" },
          { x: 5, label: "0.031" },
          { x: 10, label: "0.00098" },
          { x: 20, label: "0.00000095" },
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
  summary: "Pin every input but one, and a surface becomes a curve you already know how to read.",
  steps: [
    {
      label: "More than one input",
      kind: "Concept",
      body: [
        "A loss depends on every weight at once. Even two inputs is already more than a single plot can show: f(x, y) = x² + 3y² is a surface, not a curve.",
        "There is an honest way to shrink it. Pin one input, let the other move, and what is left is an ordinary curve. This is the slice along x with y held at 1.",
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
        "With y fixed at 1, f(x, 1) = x² + 3. The 3 is a constant now, so the slope is 2x.",
        "At x = 2 that is 4. This number is the <strong>partial derivative</strong> of f with respect to x at the point (2, 1).",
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
        "Now pin x at 2 instead and let y move. f(2, y) = 4 + 3y², a different parabola running through the same point.",
        "Its slope at y = 1 is 6. Same point on the surface, different direction, different number.",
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
        "Both slices pass through the value 7 at the point. The solid curve moves along x and climbs at 4; the dashed one moves along y and climbs at 6.",
        "Neither is the slope of the surface. A surface has no single slope — it has one per direction, and these are two of them.",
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
        "Take f(x, y) = xy. Its partial with respect to x is y, so the answer depends entirely on where you pinned the other input.",
        "The solid slice has y = 2 and climbs at 2. The dashed one has y = -1 and falls at 1. Same function, same direction, opposite sign.",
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
        "A partial describes one axis. Step 0.1 along x and f rises by 0.41; step 0.1 along y and it rises by 0.63; step 0.1 along both and it rises by 1.04.",
        "To first order the two partials simply add. This curve is the diagonal slice, and the tangent reads 10, which is 4 plus 6.",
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
        "A 7-billion-parameter model is a function of 7 billion inputs. Its partial derivative with respect to one weight is the slope of one slice, with the other 6,999,999,999 held still.",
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
        "The last lesson left f(x, y) = x² + 3y² with two partials at the point (2, 1): 4 along x and 6 along y.",
        "Write them side by side as [4, 6] and you have the <strong>gradient</strong>. The plane here is the input space, not the graph of f, and the arrow lives in it: one component per input.",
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
        "Nothing new has been computed. The first component is the slope of the x slice, the second is the slope of the y slice.",
        "A single plot can only show one slice at a time. This is the x one, and its tangent reads 4 — the gradient's first component and nothing more.",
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
        "Of all the directions you could step from (2, 1), the gradient is the one in which f climbs fastest.",
        "Its length says how fast: the square root of 16 plus 36, which is 7.21 per unit step. The dashed arrow is perpendicular to it, and along that direction f does not change at all.",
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
        "For a unit direction u, the rate of change is the dot product of the gradient with u. Along [1, 0] that is 4, along [0, 1] it is 6.",
        "Along the gradient's own direction [0.55, 0.83] it is 7.21, the largest any direction can give. Along [0.83, -0.55] it is 0, which is the contour running through the point.",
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
        "The gradient changes as you move. At (2, 1) it is [4, 6]; at (-1, 0) it is [-2, 0]; at the origin it is [0, 0].",
        "It also says nothing about how far the hill keeps going. Here the tangent at -2 falls at 4 per unit, but the ground stops falling at 0 and climbs after that.",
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
        "Where the gradient is the zero vector, every slice through the point is flat. That is a minimum, a maximum, or a saddle, and the gradient cannot tell you which.",
        "Here x³ has slope 0 at the origin and is neither a peak nor a valley. Second derivatives sort this out, two lessons on.",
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
        "The gradient of a loss with respect to a model's weights is a vector the same shape as the model. A 7-billion-parameter model has a 7-billion-component gradient.",
        "That is why optimiser state dominates training memory. Adam keeps two more vectors of that same shape, so weights, gradient and optimiser state together cost four times the weights alone.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "weights", value: 14 },
          { label: "gradient", value: 14 },
          { label: "Adam m", value: 14 },
          { label: "Adam v", value: 14 },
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
        "This curve is a loss as a function of one weight. The weight currently sits at 3.",
        "The derivative there is 6. It is positive, so raising the weight raises the loss. To lower the loss, lower the weight.",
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
        "Subtract a fraction of the derivative from the weight. That fraction is the <strong>learning rate</strong>.",
        "With a learning rate of 0.25: 3 minus 0.25 times 6 is 1.5. One step, and the loss has dropped from 9 to 2.25.",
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
        "At 1.5 the derivative is 3, so the next step is 0.75 and lands at 0.75. Then 0.375, then 0.1875.",
        "The steps shrink on their own, because the derivative shrinks as the curve flattens. Nothing had to be scheduled for that to happen.",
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
        "The derivative is a local fact, so a curve with two valleys traps the walk in whichever one it starts above.",
        "Starting at 2.5 it slides down to the right-hand minimum near 1.47, where the loss is 0.68. The deeper valley near -1.67, where the loss is 0.05, is never found.",
      ],
      state: {
        kind: "graph",
        f: (x) => 0.1 * x * x * x * x - 0.5 * x * x + 0.2 * x + 1,
        domain: [-3, 3],
        yRange: [-0.3, 5.5],
        points: [
          { x: 2.5, label: "start" },
          { x: 2.105 },
          { x: 1.922 },
          { x: 1.811 },
          { x: 1.679, label: "heading for 1.47" },
        ],
        xLabel: "weight",
        yLabel: "loss",
      },
    },
    {
      label: "Too small",
      kind: "Limit",
      body: [
        "Back to the single valley, with the learning rate dropped to 0.02. Each step now multiplies the weight by 0.96.",
        "After ten steps it has moved from 3 to 1.99. The direction was right every time. The progress was not worth the compute.",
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
        "Now a learning rate of 1.1, starting from a weight of 1. The derivative is 2, so the step is 2.2 and the weight lands at -1.2 — past the minimum and further from it than it began.",
        "The next overshoot is worse: 1.44, then -1.728, then 2.0736. Every step is downhill at the moment it is taken, and every step raises the loss.",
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
          { x: 2.0736, label: "4 steps" },
        ],
        xLabel: "weight",
        yLabel: "loss",
      },
    },
    {
      label: "The step that lands exactly",
      kind: "Variation",
      body: [
        "For this particular curve a learning rate of 0.5 is perfect. The derivative at w is 2w, so the step is w, and the weight reaches 0 from anywhere in one move.",
        "That works because the curvature here is a constant 2, and 0.5 is 1 divided by it. Real losses have curvature that changes from place to place and from direction to direction.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        domain: [-3.5, 3.5],
        yRange: [-1, 13],
        points: [
          { x: 3, label: "start" },
          { x: 0, label: "after 1 step" },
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
        "The learning rate is the one hyperparameter that reliably ruins a run by itself. Too small wastes the budget; too large diverges inside the first few hundred steps.",
        "Schedules exist because the right value early is rarely the right value late. Start large to cover ground, decay to settle.",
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
        "That number is the <strong>second derivative</strong>. It measures how fast the slope itself is changing, which is the curvature of the curve.",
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
        "Two valleys with the same minimum at 0. The solid one is 4x², the dashed one is 0.25x².",
        "Their second derivatives are 8 and 0.5. At x = 1.5 the solid curve has climbed to 9 while the dashed one is at 0.56 — sixteen times the curvature, sixteen times the climb.",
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
        "The first derivative is 0 at the bottom of a valley and at the top of a hill. On its own it cannot tell them apart.",
        "The second derivative can. Positive means the slope is increasing and the curve holds water: a minimum. Negative, as here, means a maximum.",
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
        "The point is neither a minimum nor a maximum. The curve passes straight through, changing which way it bends on the way.",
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
        "With two inputs the ambiguity gets worse. For f(x, y) = x² - y² both partials vanish at the origin, but the x slice curves up and the y slice curves down.",
        "Solid is the x slice, dashed is the y slice. The origin is a minimum along one axis and a maximum along the other.",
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
        "On a curve of the form c x² / 2, one gradient step multiplies the distance to the minimum by 1 minus the learning rate times c. The walk converges only while that factor stays between -1 and 1.",
        "So the learning rate has to be below 2 divided by c. For the sharp valley c is 8 and the ceiling is 0.25. For the flat one c is 0.5 and the ceiling is 4.",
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
        "A real loss has both shapes at once, in different directions. One learning rate has to serve all of them, so the sharpest direction sets the ceiling and the flattest directions crawl beneath it.",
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
        "A car's speed over its first two seconds is t² metres per second. How far did it travel?",
        "If the speed were constant you would multiply speed by time. It is not, so the answer is an area: the region between the curve and the axis.",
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
      label: "Two rectangles",
      kind: "Step",
      body: [
        "Chop the two seconds into two one-second blocks and give each block a single speed, read off the curve at the middle of the block: 0.25 and 2.25.",
        "That puts the distance at 2.5 metres. Crude, but it is a real number produced by a real rule.",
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
        "Halve the blocks. The estimate becomes 2.625 metres and the staircase hugs the curve more closely.",
        "Every block still overshoots on one side and undershoots on the other, but by less.",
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
        "Fifty blocks give 2.6664, and by then the staircase and the curve are hard to tell apart.",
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
        "The blocks are now 0.04 seconds wide. The jagged top of the staircase is within a pixel of the curve across most of the range.",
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
        "Let the block width go to zero and the estimates converge on 8/3, which is 2.6667 metres. That limit is the <strong>integral</strong> of t² from 0 to 2.",
        "The rectangles were never the point. They are scaffolding for a limit, in exactly the way the secants were in the derivatives lesson.",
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
      label: "Without the rectangles",
      kind: "Step",
      body: [
        "There is a shortcut. The function t³/3, dashed here, has derivative t², and its values at the two ends differ by 8/3 minus 0.",
        "Same number, no rectangles added up. Why that works is the next lesson.",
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
        "Almost every expectation in machine learning is an integral: an average over a probability density rather than over a finite list. The shaded region here is the chance a standard normal draw lands within one standard deviation, which is 0.68.",
        "Rectangles do not survive the move to high dimensions. Ten slices per axis is 10 blocks in one dimension and 10 to the power 768 in an embedding space.",
        "So these integrals get estimated by sampling. Draw a few hundred points, average, accept the noise. That is what dropout, variational inference and policy gradients all look like underneath.",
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
  summary: "Area and slope turn out to be the same operation, run in opposite directions.",
  video: {
    title: "What does area have to do with slope?",
    href: "https://www.youtube.com/watch?v=FnJqaIESC2s",
  },
  steps: [
    {
      label: "Area, as a function",
      kind: "Concept",
      body: [
        "Fix the left edge of the shaded region at 0 and let the right edge slide. The area is then a function of where that edge sits. Call it A(x).",
        "For f(t) = t² with the edge at 1.5, the shaded area is 1.125.",
      ],
      state: {
        kind: "graph",
        f: (t) => t * t,
        domain: [-0.3, 2.3],
        yRange: [-0.4, 5.5],
        area: [0, 1.5],
        xLabel: "x",
        yLabel: "f(t) = t²",
      },
    },
    {
      label: "Nudge the edge",
      kind: "Step",
      body: [
        "Push the right edge from 1.5 to 1.8. The extra area is a thin strip, 0.3 wide, whose height is about f(1.5) = 2.25.",
        "That estimates the strip at 0.675. Its true area is 0.819, because the curve rises across the strip rather than staying level.",
      ],
      state: {
        kind: "graph",
        f: (t) => t * t,
        domain: [-0.3, 2.3],
        yRange: [-0.4, 5.5],
        area: [1.5, 1.8],
        xLabel: "x",
      },
    },
    {
      label: "Shrink the nudge",
      kind: "Result",
      body: [
        "Narrow the strip and the estimate improves faster than the strip narrows. At width 0.05 the strip is 0.1163 against an estimate of 0.1125. At width 0.01 it is 0.02265 against 0.02250.",
        "So the extra area per unit of width approaches f(1.5) exactly. In other words, A'(x) = f(x).",
        "That is the <strong>fundamental theorem</strong>: the derivative of the area-so-far is the height of the curve.",
      ],
      state: {
        kind: "graph",
        f: (t) => t * t,
        domain: [-0.3, 2.3],
        yRange: [-0.4, 5.5],
        area: [1.5, 1.6],
        xLabel: "x",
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
      label: "Check it",
      kind: "Step",
      body: [
        "The area function for t² is A(x) = x³/3. Differentiate it and you get x², which is f.",
        "The dashed curve is A. Near 0, where f is small, A is almost flat. Past 1.5, where f is large, A climbs steeply. A is the running total of f.",
      ],
      state: {
        kind: "graph",
        f: (t) => t * t,
        g: (t) => (t * t * t) / 3,
        domain: [-0.3, 2.3],
        yRange: [-0.4, 5.5],
        xLabel: "x",
      },
    },
    {
      label: "Which makes areas easy",
      kind: "Result",
      body: [
        "To get the area between 0 and 2, find any function whose derivative is t² and subtract its values at the two ends. That is 8/3 minus 0.",
        "Fifty rectangles gave 2.6664. This gives 2.66667, and nothing was summed.",
      ],
      state: {
        kind: "graph",
        f: (t) => t * t,
        domain: [-0.3, 2.3],
        yRange: [-0.4, 5.5],
        area: [0, 2],
        xLabel: "x",
        yLabel: "f(t) = t²",
      },
    },
    {
      label: "The constant does not matter",
      kind: "Variation",
      body: [
        "Every function of the form x³/3 + C has derivative x². The solid curve is x³/3, the dashed one is x³/3 + 1: same shape, shifted up by 1.",
        "Subtracting the two end values cancels C whatever it was. That is why the constant can be carried along harmlessly and dropped at the last step.",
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
        "Differentiation is cheap and exact: autodiff returns every partial derivative of a model for roughly the cost of one extra forward pass. Integration in high dimensions has no such trick, so expectations get sampled instead.",
        "That asymmetry shapes the field. Models are trained by differentiating and evaluated by sampling.",
      ],
      state: {
        kind: "graph",
        f: (t) => t * t,
        g: (t) => (t * t * t) / 3,
        domain: [-0.3, 2.3],
        yRange: [-0.4, 5.5],
        area: [0, 2],
        xLabel: "x",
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
        "Take cos(x) near x = 0. The crudest approximation is the constant 1: right at one point, useless a step away.",
        "Next, match the derivative. cos'(x) = -sin(x), which is 0 at the origin, so the best straight line is flat and the approximation is still 1.",
        "That is a real answer, not a failure. For cos at 0 the linear term contributes nothing.",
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
        "The second derivative of cos at 0 is -1. Matching it adds a term -x²/2, so the approximation becomes 1 - x²/2.",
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
        "At x = 1 that gives 2.667 against 2.718. At x = 2 it gives 6.33 against 7.39. The same pattern as cos — tight near the centre, loose away from it.",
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
        "The estimates swing either side before settling. An approximation built at 0 is a statement about 0 and its neighbourhood, and the degree-6 curve has left the plot entirely by x = 5.",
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
        "Gradient descent is a first-order Taylor approximation and nothing more. It replaces the loss with its tangent at the current weights and steps along that line.",
        "The dashed line here is the tangent at a weight of 3. Step a little and it stands in well for the curve. Follow it down to 0 and it predicts a loss of -9, which the real curve never reaches.",
        "The learning rate is a statement about how far you trust that line. Second-order methods add the curvature term; trust-region methods make the radius of belief explicit.",
      ],
      state: {
        kind: "graph",
        f: (x) => x * x,
        g: (x) => 6 * x - 9,
        domain: [-1, 5],
        yRange: [-10, 26],
        points: [{ x: 3, label: "current weights" }],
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
        "Here is the smallest thing worth calling a network. An input of 2 is multiplied by w1 = 3 to give a = 6, then by w2 = -1 to give the output y = -6.",
        "The target is -5, and the loss is the squared error. Minus 6 minus minus 5 is -1, and -1 squared is 1.",
        "That left-to-right run is the forward pass. Every intermediate value in it gets kept.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "x", label: "x = 2", sub: "input", x: 0.3, y: 2.4, w: 2.2 },
          { id: "a", label: "a = 6", sub: "a = w1 x", x: 3.2, y: 2.4, w: 2.4 },
          { id: "y", label: "y = -6", sub: "y = w2 a", x: 6.3, y: 2.4, w: 2.4 },
          { id: "L", label: "L = 1", sub: "(y - t)², t = -5", x: 9.4, y: 2.4, w: 2.4 },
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
        "Work backwards. The loss is (y - t)², so dL/dy is 2(y - t), which is -2.",
        "Negative means raising y would lower the loss. Plot the loss against y alone and the tangent at -6 confirms it.",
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
        "y = w2 times a, so dy/dw2 is a, which is 6. Multiply by the -2 already in hand and dL/dw2 is -12.",
        "Plot the loss against w2 with everything else frozen and the curve is (6 w2 + 5)². Its tangent at -1 reads -12. The chain rule and the picture agree.",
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
        "Here is the backward pass on its own, drawn with the loss on the left so the arrows run the way the information does.",
        "One number arrives at each node — how much the loss changes per unit change in that node — and each link multiplies it by one local rate.",
        "Nothing in this picture is more than a multiplication.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "L", label: "loss", sub: "dL/dL = 1", x: 0.3, y: 2.4, w: 2.2 },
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
        "Everything that makes deep networks trainable sits downstream of that one fact. Twenty layers of blame is a product of twenty local rates, and initialisation, normalisation and residual connections exist to keep that product near 1.",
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
