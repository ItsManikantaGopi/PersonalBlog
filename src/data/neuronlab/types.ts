/**
 * NeuronLab lesson model.
 *
 * A lesson is a short sequence of steps. Each step carries its own prose and
 * its own scene state; the scene is a pure function of the current step, so
 * moving back and forth is always consistent.
 */

/**
 * What a part of a figure MEANS, as opposed to what it looks like.
 *
 * A renderer is handed geometry and has no way to know which element the step
 * is discussing, or whether a tall bar is good news. Three separate attempts
 * to colour the figures by meaning each ran into the same wall and fell back
 * to matching words printed on the figure, which works until a lesson says
 * something like "would have been better" and the colour contradicts it.
 *
 * So the lesson states it. A step says which part it is about, and the
 * renderer colours accordingly in whichever view the reader has open.
 *
 * Deliberately a small vocabulary. A figure that needs more than two roles at
 * once is usually a figure trying to make more than one point.
 *
 *  - `subject`  the thing this step is about
 *  - `compare`  what it is being measured against
 *  - `bad`      a loss, an error, a cost, a branch not taken
 *  - `good`     a gain, a correct result, the branch kept
 *  - `muted`    context the reader should see past
 *
 * `bad` and `good` are only honest where the step's own words already say
 * which is which. Colour must never be the only thing carrying the meaning.
 */
export type Role = "subject" | "compare" | "bad" | "good" | "muted";

/** A 2D vector in maths coordinates (y points up). */
export type Vec = [number, number];

/** A 2x2 matrix written in reading order: [a b; c d]. */
export type Mat = [number, number, number, number];

export type VectorKind = "primary" | "secondary" | "ghost" | "basis" | "result";

export type PlaneVector = {
  v: Vec;
  label?: string;
  kind?: VectorKind;
  /** Whether the step's matrix applies to this vector. Defaults to true. */
  transform?: boolean;
  role?: Role;
};

/** Everything a plane figure can show. Each step sets only what it needs. */
export type PlaneScene = {
  /** Optional because the plane is the default scene. */
  kind?: "plane";
  /** Transformation applied to the grid and to vectors that opt in. */
  matrix?: Mat;
  grid?: "on" | "faint" | "off";
  vectors?: PlaneVector[];
  /** Shade the span of these vectors: one vector gives a line, two a plane. */
  span?: Vec[];
  /** Shade the image of the unit square — the determinant. */
  unitSquare?: boolean;
  /** Drop a perpendicular from `of` onto the line through `onto`. */
  projection?: { of: Vec; onto: Vec };
  /** Draw the lines that the transformation leaves in place. */
  eigenLines?: Vec[];
  /** Data points, drawn as dots rather than arrows. For clouds and scatters. */
  points?: { at: Vec; label?: string }[];
  /** Half-width of the visible plane, in units. Defaults to 5. */
  range?: number;
};

/** A function plot: derivatives, integrals, loss curves. */
export type GraphScene = {
  kind: "graph";
  /** The curve to draw. */
  f: (x: number) => number;
  /** A second curve, drawn fainter — a derivative, or a comparison. */
  g?: (x: number) => number;
  domain?: [number, number];
  yRange?: [number, number];
  /** Draw the tangent line at this x. */
  tangentAt?: number;
  /** Draw the secant line between these two x values. */
  secant?: [number, number];
  /** Shade the area under the curve between these two x values. */
  area?: [number, number];
  /** Rectangles approximating that area, for the Riemann-sum picture. */
  rects?: { from: number; to: number; count: number };
  points?: { x: number; label?: string; role?: Role }[];
  /**
   * Drop a line from each point straight down (or up) to `g`, the gap the
   * point misses that line by. Needs `g`; without it there is nothing to
   * measure against and nothing is drawn.
   */
  residuals?: boolean;
  /** What the curve itself means, where a step is contrasting two of them. */
  role?: Role;
  xLabel?: string;
  yLabel?: string;
};

/** Bars: distributions, histograms, token counts, benchmark results. */
export type BarsScene = {
  kind: "bars";
  bars: { label: string; value: number; muted?: boolean; role?: Role }[];
  yMax?: number;
  /**
   * Where the value axis starts. Defaults to 0, or to the lowest value when
   * one is negative.
   *
   * Set it above 0 to show a spread that is small next to the values
   * carrying it: three accuracies of 90.1, 89.4 and 91.0 are three
   * indistinguishable bars on an axis from 0, and the difference is the
   * whole point of the step. A cut axis exaggerates, so the figure says so
   * on its face rather than leaving the reader to check.
   */
  yMin?: number;
  yLabel?: string;
  /** Draw a horizontal reference line at this value. */
  rule?: { at: number; label: string };
};

/** A layered network: neurons, weights, activations. */
export type NetworkScene = {
  kind: "network";
  /** Neuron count per layer, input first. */
  layers: number[];
  layerLabels?: string[];
  /** Light up these neurons: [layerIndex, neuronIndex]. */
  active?: [number, number][];
  /** Draw only the edges arriving at this neuron: [layerIndex, neuronIndex]. */
  focus?: [number, number];
  /** Fade all edges — useful when the prose is about the neurons. */
  dimEdges?: boolean;
  /**
   * The weights between layers: `weights[l][to][from]`, where layer `l` runs
   * from `layers[l]` to `layers[l + 1]`.
   *
   * Without these a weight is a line and nothing more, so a negative weight
   * and a positive one look identical and there is nothing to show when the
   * reader points at an edge. `the-neuron` names the weights [1.4, 0.5, -0.8,
   * 2.0] in its prose while the figure draws four identical struts; a lesson
   * that supplies them gets the arithmetic shown rather than asserted.
   *
   * Optional, and a figure without them keeps drawing uniform edges. A layer
   * is far too wide to enumerate in most lessons.
   */
  weights?: number[][][];
  /**
   * Which way the signal is moving. Error flowing back is a different thing
   * from an activation flowing forward, and the scene is otherwise identical
   * for both, so a backprop figure cannot be told from a forward one.
   */
  direction?: "forward" | "backward";
};

/** Boxes and arrows: pipelines, serving paths, training loops. */
export type FlowScene = {
  kind: "flow";
  nodes: {
    id: string;
    label: string;
    sub?: string;
    x: number;
    y: number;
    w?: number;
    dashed?: boolean;
    role?: Role;
  }[];
  edges: { from: string; to: string; label?: string; dashed?: boolean; role?: Role }[];
  /** Drawing area in node coordinates. Defaults to 12 x 6. */
  extent?: [number, number];
};

/**
 * A step's figure. The plane is the default, so lessons that only need a plane
 * may leave `kind` out entirely.
 */
export type Scene = PlaneScene | GraphScene | BarsScene | NetworkScene | FlowScene;

export type StepFacts = { rows: [string, string][] };

export type Note = { title: string; text: string };

export type Step = {
  /** Short title for the step rail. */
  label: string;
  /** One-word tag shown above the prose: Concept, Step, Result, Cost, Limit... */
  kind: string;
  /** One or more paragraphs. Inline <strong> and <em> are allowed. */
  body: string[];
  state: Scene;
  facts?: StepFacts;
  note?: Note;
};

/**
 * One textbook problem.
 *
 * Every problem in the course is sized for paper: the numbers are small enough
 * to do in your head or in two lines of working, because a problem you cannot
 * attempt away from the screen is a problem you will not attempt. `solution`
 * is the working, one move per line, in the order you would write it down.
 * `answer` is what you should have at the bottom of the page.
 */
export type Problem = {
  /** The question, in plain words, with its numbers stated. */
  ask: string;
  /**
   * An optional figure for the problem itself, drawn with the same machinery
   * as the lesson's own figures. Use it when the question is about a picture:
   * "which of these is longer", not "compute 3 x 4".
   */
  figure?: Scene;
  /** A nudge towards the first move, for a reader who is stuck. */
  hint?: string;
  /** The working, one move per line. */
  solution: string[];
  /** The result, on its own, so it can be checked at a glance. */
  answer: string;
};

/**
 * The problems for one concept.
 *
 * A set mirrors a step of the lesson: `worked` is the textbook's example, shown
 * with its working open, and `practice` are the ones to try first and reveal
 * after. Keep the worked example and the practice problems the same SHAPE, so
 * the example is a usable model, and vary the numbers rather than the method.
 */
export type PracticeSet = {
  /** The concept drilled here. Usually a step's label. */
  concept: string;
  /** Shown with its working open: this is the model to copy. */
  worked: Problem;
  /** Shown with the working hidden behind a reveal. */
  practice: Problem[];
};

export type Lesson = {
  id: string;
  title: string;
  /** One sentence, shown on the index. */
  summary: string;
  /** True while the lesson is still a placeholder: shown on the index, not linked. */
  draft?: boolean;
  /** The 3Blue1Brown video this lesson pairs with, if there is one. */
  video?: { title: string; href: string };
  steps: Step[];
  /** Problems to work on paper, one set per concept. */
  practice?: PracticeSet[];
};

export type Chapter = {
  id: string;
  title: string;
  /** Lessons that exist. */
  lessons: Lesson[];
};

export type TrackStatus = "ready" | "planned";

export type Track = {
  id: string;
  title: string;
  blurb: string;
  status: TrackStatus;
  chapters: Chapter[];
  /** For planned tracks: the lesson titles that are coming. */
  planned?: string[];
};
