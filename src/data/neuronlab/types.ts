/**
 * NeuronLab lesson model.
 *
 * A lesson is a short sequence of steps. Each step carries its own prose and
 * its own scene state; the scene is a pure function of the current step, so
 * moving back and forth is always consistent.
 */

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
  points?: { x: number; label?: string }[];
  xLabel?: string;
  yLabel?: string;
};

/** Bars: distributions, histograms, token counts, benchmark results. */
export type BarsScene = {
  kind: "bars";
  bars: { label: string; value: number; muted?: boolean }[];
  yMax?: number;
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
  }[];
  edges: { from: string; to: string; label?: string; dashed?: boolean }[];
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
