/**
 * The `graph` figure: function plots, tangents, Riemann rectangles, shaded
 * areas and scatters.
 *
 * The scene is read as a shallow stage rather than a sheet of graph paper.
 * A faint grid lies on the floor, the axes are ledges with a lit top face,
 * anything with volume — the area under a curve, a Riemann block, a data
 * point — is built from the shared primitives in `depth.tsx`, and the curve
 * itself sits in front of all of it, knocked out of the background so nothing
 * behind it touches the line.
 *
 * Two things are deliberately left crisp: the curve and every piece of text.
 * A blur under a 1px stroke reads as a mistake, not as depth, so the curve
 * gets its separation from a hard offset rim and a background halo instead of
 * a drop shadow, and the labels sit on solid plaques.
 *
 * ## Colour
 *
 * A graph step routinely shows three distinct things at once — the function,
 * a line held against it, and a region or a staircase — and in one ink they
 * are three identical grey shapes. The roles here are assigned from what the
 * scene structurally *is*, never from the mood of the prose:
 *
 *  - `f` and everything derived from it (its dots, the area under it) is the
 *    subject. It is the only thing every graph step has.
 *  - `g`, the second curve, is whatever `f` is being measured against: a
 *    derivative, a candidate line, a validation curve. That is `compare`.
 *  - The straight overlay is `compare` while it is a secant and `good` once
 *    it is a tangent, because a secant is an average over a stretch and a
 *    tangent is the exact rate at a point. The dash and the slope readout say
 *    the same thing, so the colour is never carrying it alone.
 *  - The Riemann staircase is `compare`: it is the approximation held against
 *    the area it is approximating.
 *
 * `bad` has no home here. Many of these curves are losses, but colouring
 * every loss curve red would put red on a third of the figures and tell the
 * reader nothing. Nothing in a `GraphScene` marks one element as the error
 * rather than the quantity, so nothing claims to be.
 *
 * Text is a fourth thing that must not be mistaken for any of the three. Every
 * label here is either placed where it provably clears both curves or backed
 * with a plate; a label is never left to sit on the line it is naming.
 *
 * ## Movement
 *
 * Every number the figure is drawn from is eased, including the curve itself:
 * a curve is carried as a flat list of (sample index, value) pairs, so the
 * whole polyline tweens and the view can pan and zoom under it at the same
 * time. The sample index travels with the value rather than being implied by
 * position, which is what keeps a scatter a scatter: its samples are isolated
 * indices, they stay isolated through the tween, and the pen never joins them.
 */

import { useRef, useState } from "react";

import { Box3D, Card3D, DEPTH, FILL, Node3D, SceneDefs, SKEW } from "@/components/neuronlab/depth";
import { useEased, useEasedValue } from "@/components/neuronlab/ease";
import { H, MONO, PAD, svgProps, W } from "@/components/neuronlab/frame";
import { C, PLATE } from "@/components/neuronlab/palette";
import type { GraphScene, Role } from "@/data/neuronlab/types";

/**
 * Screen coordinates are rounded before they are written out. `Math.exp` and
 * friends are allowed to differ in their last bit between the engine that
 * renders this page on the server and the one that hydrates it in the browser,
 * and an unrounded path string turns that into a hydration mismatch.
 */
const q = (v: number) => Number(v.toFixed(2));

/** Advance width of the mono font, as a fraction of the font size. */
const CH = 0.6;

/** Samples across the domain. One more point than this is drawn. */
const SAMPLES = 240;

/** Half-width of the central difference behind a tangent's slope readout. */
const NUDGE = 0.0005;

/** The plot rectangle, inside the frame's padding. */
const L = PAD;
const R = W - PAD;
const T = PAD;
const B = H - PAD;

/** Screen offset for `d` units of extrusion, along the shared light direction. */
const skew = (d: number) => ({ dx: (SKEW.dx / DEPTH) * d, dy: (SKEW.dy / DEPTH) * d });

/** Enough digits to be worth reading, never more than the figure can justify. */
function fmt(v: number) {
  if (!Number.isFinite(v)) return "--";
  const a = Math.abs(v);
  if (a === 0) return "0";
  if (a >= 1000) return v.toFixed(0);
  if (a >= 10) return v.toFixed(1);
  if (a >= 0.1) return v.toFixed(2);
  return v.toPrecision(2);
}

/** Gridline spacing on a 1-2-5 ladder, aiming for roughly six lines. */
function gridStep(span: number) {
  if (!Number.isFinite(span) || span <= 0) return 0;
  const raw = span / 6;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const n = raw / mag;
  return (n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10) * mag;
}

/** Every multiple of `step` inside [lo, hi]. */
function ticks(lo: number, hi: number, step: number) {
  const out: number[] = [];
  if (step <= 0) return out;
  const first = Math.ceil(lo / step);
  for (let i = 0; i < 240; i++) {
    const t = (first + i) * step;
    if (t > hi + step * 1e-6) break;
    out.push(t);
  }
  return out;
}

/**
 * A curve as a flat list of `index, value` pairs, ready to be eased.
 *
 * The index is carried rather than implied so that the list stays short where
 * a function is undefined. The machine-learning track draws its scatters by
 * passing an `f` that is a real number only at the measured x values and NaN
 * everywhere else: that produces a handful of isolated indices, the drawing
 * pass sees the holes between them and never joins them up. Do not "fix" this
 * by filling the gaps.
 *
 * A pair of lists of different lengths is a figure that gained or lost parts,
 * which is exactly the case `useEased` snaps rather than inventing a
 * correspondence for.
 */
function trace(fn: (x: number) => number, x0: number, x1: number, y0: number, y1: number) {
  const out: number[] = [];
  for (let i = 0; i <= SAMPLES; i++) {
    const y = fn(x0 + ((x1 - x0) * i) / SAMPLES);
    // The range guard is generous: it drops an asymptote running off to
    // infinity without clipping a curve that merely leaves the frame.
    if (!Number.isFinite(y) || y < y0 - 20 || y > y1 + 20) continue;
    out.push(i, y);
  }
  return out;
}

type Box = { x: number; y: number; w: number; h: number };
type Seg = [number, number, number, number];

const overlaps = (a: Box, b: Box) =>
  a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** Does a line segment pass through a box? Endpoints inside count. */
function hits(box: Box, [ax, ay, bx, by]: Seg) {
  const inside = (x: number, y: number) =>
    x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h;
  if (inside(ax, ay) || inside(bx, by)) return true;
  if (Math.max(ax, bx) < box.x || Math.min(ax, bx) > box.x + box.w) return false;
  if (Math.max(ay, by) < box.y || Math.min(ay, by) > box.y + box.h) return false;
  // Both endpoints outside and the bounding boxes overlap: test the sides.
  const cross = (x1: number, y1: number, x2: number, y2: number) => {
    const d1 = (bx - ax) * (y1 - ay) - (by - ay) * (x1 - ax);
    const d2 = (bx - ax) * (y2 - ay) - (by - ay) * (x2 - ax);
    const d3 = (x2 - x1) * (ay - y1) - (y2 - y1) * (ax - x1);
    const d4 = (x2 - x1) * (by - y1) - (y2 - y1) * (bx - x1);
    return d1 * d2 < 0 && d3 * d4 < 0;
  };
  const { x, y, w, h } = box;
  return (
    cross(x, y, x + w, y) ||
    cross(x + w, y, x + w, y + h) ||
    cross(x + w, y + h, x, y + h) ||
    cross(x, y + h, x, y)
  );
}

/** Clips a segment to the plot rectangle. Liang-Barsky. */
function clipToPlot(ax: number, ay: number, bx: number, by: number): Seg | null {
  let t0 = 0;
  let t1 = 1;
  const dx = bx - ax;
  const dy = by - ay;
  const test = (p: number, q: number) => {
    if (p === 0) return q >= 0;
    const r = q / p;
    if (p < 0) {
      if (r > t1) return false;
      if (r > t0) t0 = r;
    } else {
      if (r < t0) return false;
      if (r < t1) t1 = r;
    }
    return true;
  };
  if (!test(-dx, ax - L) || !test(dx, R - ax) || !test(-dy, ay - T) || !test(dy, B - ay))
    return null;
  return [q(ax + t0 * dx), q(ay + t0 * dy), q(ax + t1 * dx), q(ay + t1 * dy)];
}

/**
 * A readout resting on the figure: a card lifted off the plane with the number
 * on it. The card is backed with the figure's own backdrop before the lit face
 * goes on, so the text always has something solid under it wherever the card
 * lands — over the curve, over a shaded region, over the grid.
 */
function Plaque({
  x,
  y,
  text,
  colour,
  size = 14,
  align = "left",
}: {
  /** The anchor the card is placed beside, before clamping into the frame. */
  x: number;
  /** Baseline the card sits above. */
  y: number;
  text: string;
  /** The role colour of whatever the readout describes. */
  colour: string;
  size?: number;
  /** Which side of `x` the card sits on. */
  align?: "left" | "right";
}) {
  const box = plaqueBox(x, y, text, size, align);
  return (
    <g>
      <rect x={box.x} y={box.y} width={box.w} height={box.h} rx="2" fill={PLATE} />
      <Card3D x={box.x} y={box.y} w={box.w} h={box.h} emphasis />
      <text
        x={box.x + 8}
        y={box.y + box.h / 2 + size * 0.36}
        fontFamily={MONO}
        fontSize={size}
        fill={colour}
      >
        {text}
      </text>
    </g>
  );
}

/** Where a `Plaque` will land, so other text can be kept off it. */
function plaqueBox(x: number, y: number, text: string, size: number, align: "left" | "right"): Box {
  const w = text.length * size * CH + 16;
  const h = size + 13;
  return {
    x: q(Math.min(Math.max(align === "left" ? x : x - w, 6), W - 6 - w)),
    y: q(Math.min(Math.max(y - h, 6), H - 6 - h)),
    w,
    h,
  };
}

/**
 * A small label beside a data point.
 *
 * Normally it gets a knockout halo rather than a card: a card here would be
 * larger than the thing it names. The halo is a plate cut to the shape of the
 * glyphs, which is what lets these sit over a grid or a shaded region. Where
 * the label has to cross a filled solid, `plate` puts a flat card behind it
 * as well, because a halo against a lit face leaves the letters fighting the
 * fill.
 */
function Tag({
  box,
  text,
  colour = C.neutral,
  anchor = "start",
  faint = false,
  plate = false,
}: {
  box: Box;
  text: string;
  colour?: string;
  anchor?: "start" | "end";
  /** For an axis name, which should sit behind the figure's own content. */
  faint?: boolean;
  plate?: boolean;
}) {
  const size = 13;
  return (
    <g>
      {plate && (
        <rect
          x={box.x - 3}
          y={box.y - 1}
          width={box.w + 6}
          height={box.h + 2}
          rx="2"
          fill={PLATE}
          opacity="0.92"
        />
      )}
      <text
        x={anchor === "end" ? box.x + box.w : box.x}
        y={box.y + size}
        textAnchor={anchor}
        fontFamily={MONO}
        fontSize={size}
        fill={colour}
        fillOpacity={faint ? 0.72 : 1}
        stroke={PLATE}
        strokeWidth="4.5"
        strokeLinejoin="round"
        paintOrder="stroke"
      >
        {text}
      </text>
    </g>
  );
}

/** The box a 13px mono label of this length occupies at a given corner. */
function tagBox(x: number, y: number, text: string, anchor: "start" | "end"): Box {
  const w = text.length * 13 * CH;
  const left = anchor === "end" ? x - w : x;
  return {
    x: q(Math.min(Math.max(left, 4), W - 4 - w)),
    y: q(Math.min(Math.max(y, 6), H - 20)),
    w,
    h: 15,
  };
}

/** A dot with a hue. `Node3D`'s glass takes its shading from the backdrop, so
 *  the colour goes under it as a disc and reads through the gradient. */
function Dot({
  cx,
  cy,
  r,
  colour,
  active = false,
}: {
  cx: number;
  cy: number;
  r: number;
  colour: string;
  active?: boolean;
}) {
  return (
    <g style={{ color: colour }}>
      <circle cx={cx} cy={cy} r={r} fill={colour} opacity={active ? 0.8 : 0.6} />
      <Node3D cx={cx} cy={cy} r={r} active={active} />
    </g>
  );
}

export function Graph({ scene }: { scene: GraphScene }) {
  /** Where the reader is pointing, as a fraction of the plot width. Kept as a
   *  fraction so it survives a step that changes the domain. */
  const [probeT, setProbeT] = useState<number | null>(null);
  const [probePy, setProbePy] = useState<number | null>(null);
  const [focused, setFocused] = useState(false);
  /** Where the reader has put the far end of the secant, if they have. */
  const [grab, setGrab] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const [dx0, dx1] = scene.domain ?? [-4, 4];

  /** Only sampled when the scene has not said what the y range is. */
  const autoRange = (): [number, number] => {
    const seen: number[] = [];
    for (let i = 0; i <= SAMPLES; i++) {
      const v = scene.f(dx0 + ((dx1 - dx0) * i) / SAMPLES);
      if (Number.isFinite(v)) seen.push(v);
    }
    return [Math.min(...seen, 0) - 0.5, Math.max(...seen, 0) + 0.5];
  };
  const [dy0, dy1] = scene.yRange ?? autoRange();

  /**
   * The straight overlay, carried as an anchor and the gap to its far point.
   * A tangent is the same object with the gap closed, and writing it that way
   * is the whole reason the secant can pivot into the tangent instead of
   * being swapped for it. Watching that happen is the limit.
   */
  const anchorX = scene.secant ? scene.secant[0] : scene.tangentAt;
  const farX = scene.secant ? scene.secant[1] : scene.tangentAt;
  const chordTarget = anchorX === undefined || farX === undefined ? [] : [anchorX, farX - anchorX];

  // A step change always wins over whatever the reader was holding.
  const chordKey = chordTarget.join(",");
  const lastChord = useRef(chordKey);
  if (lastChord.current !== chordKey) {
    lastChord.current = chordKey;
    if (grab !== null) setGrab(null);
  }
  const held = scene.secant !== undefined && grab !== null;
  const liveTarget = held && anchorX !== undefined ? [anchorX, grab - anchorX] : chordTarget;

  // A region and a staircase keep their last geometry while they fade out, so
  // the rectangles dissolve into the area they were approximating rather than
  // collapsing to a point on the way.
  const lastArea = useRef<[number, number]>([dx0, dx1]);
  if (scene.area) lastArea.current = scene.area;
  const lastRects = useRef<[number, number, number]>([dx0, dx1, 1]);
  if (scene.rects) lastRects.current = [scene.rects.from, scene.rects.to, scene.rects.count];

  // A point whose value is undefined drops out, so the label and the stated
  // role travel alongside rather than being looked up by the scene's index.
  const dotTarget: number[] = [];
  const dotLabels: (string | undefined)[] = [];
  const dotRoles: (Role | undefined)[] = [];
  for (const p of scene.points ?? []) {
    // The scene's own dot at the secant's far end travels with it when held.
    const px = held && farX !== undefined && Math.abs(p.x - farX) < 1e-9 ? grab : p.x;
    const y = scene.f(px);
    if (!Number.isFinite(y)) continue;
    dotTarget.push(px, y);
    dotLabels.push(p.label);
    dotRoles.push(p.role);
  }

  // Dragging has to track the pointer, so the same easing runs short.
  const ms = dragging ? 70 : 460;

  const view = useEased([dx0, dx1, dy0, dy1]);
  const fTrace = useEased(trace(scene.f, dx0, dx1, dy0, dy1));
  const gTrace = useEased(scene.g ? trace(scene.g, dx0, dx1, dy0, dy1) : []);
  const chord = useEased(liveTarget, ms);
  const areaSpan = useEased(lastArea.current);
  const areaOn = useEasedValue(scene.area ? 1 : 0);
  const rectSpan = useEased(lastRects.current);
  const rectOn = useEasedValue(scene.rects ? 1 : 0);
  const dots = useEased(dotTarget, ms);

  const x0 = view[0] ?? dx0;
  const x1 = view[1] ?? dx1;
  const y0 = view[2] ?? dy0;
  const y1 = view[3] ?? dy1;

  const sx = (x: number) => L + ((x - x0) / (x1 - x0)) * (R - L);
  const sy = (y: number) => B - ((y - y0) / (y1 - y0)) * (B - T);
  const toData = (px: number) => x0 + ((px - L) / (R - L)) * (x1 - x0);

  /** An eased curve, back as points in scene coordinates. */
  const unpack = (flat: number[]) => {
    const out: { i: number; x: number; y: number }[] = [];
    for (let k = 0; k + 1 < flat.length; k += 2) {
      const i = flat[k]!;
      out.push({ i, x: x0 + ((x1 - x0) * i) / SAMPLES, y: flat[k + 1]! });
    }
    return out;
  };
  const fPts = unpack(fTrace);
  const gPts = unpack(gTrace);

  /**
   * What the curve means. A lesson may now say so outright; where it has not,
   * the curve is what the step is about, which is true of every graph scene
   * in the course today.
   */
  const fColour = C[scene.role ?? "subject"];

  /**
   * Whether `f` draws a line at all. Where it does not, the figure is a
   * scatter and the dots are the measurements. A named dot on a scatter is
   * then not a measurement. It is something laid over the data, such as a
   * cluster centre, so it takes the colour of the thing being compared to
   * the data rather than the colour of the data itself.
   *
   * A point that states its own role is taken at its word; the inference is
   * only the fallback for the points that do not.
   */
  const joined = fPts.some((p, k) => k > 0 && p.i - fPts[k - 1]!.i <= 1.0001);
  const dotColour = (i: number) => {
    const stated = dotRoles[i];
    if (stated) return C[stated];
    return !joined && dotLabels[i] ? C.compare : fColour;
  };

  /** The pen lifts wherever a sample index was skipped. */
  const line = (pts: { i: number; x: number; y: number }[]) => {
    const parts: string[] = [];
    let prev = -99;
    for (const p of pts) {
      parts.push(`${p.i - prev > 1.0001 ? "M" : "L"}${q(sx(p.x))},${q(sy(p.y))}`);
      prev = p.i;
    }
    return parts.join(" ");
  };

  /** Everything a label has to keep off, in screen coordinates. */
  const strokes: Seg[] = [];
  const collect = (pts: { i: number; x: number; y: number }[]) => {
    for (let k = 1; k < pts.length; k++) {
      const a = pts[k - 1]!;
      const b = pts[k]!;
      if (b.i - a.i > 1.0001) continue;
      strokes.push([sx(a.x), sy(a.y), sx(b.x), sy(b.y)]);
    }
  };
  collect(fPts);
  collect(gPts);

  /**
   * The drawn curve's height at an x, by interpolation along the samples
   * rather than by calling `f` again. Regions and rectangles built from this
   * always meet the line the reader can see, even while it is still moving.
   */
  const yAt = (x: number) => {
    for (let k = 1; k < fPts.length; k++) {
      const a = fPts[k - 1]!;
      const b = fPts[k]!;
      if (b.i - a.i > 1.0001) continue;
      if (x >= Math.min(a.x, b.x) && x <= Math.max(a.x, b.x)) {
        const t = b.x === a.x ? 0 : (x - a.x) / (b.x - a.x);
        return a.y + (b.y - a.y) * t;
      }
    }
    return Number.NaN;
  };

  /** A curve: knocked out of the backdrop, given an extruded rim, then drawn. */
  const curve = (d: string, colour: string, { dashed = false }: { dashed?: boolean } = {}) => {
    if (!d) return null;
    const rim = skew(dashed ? 2.5 : 3);
    return (
      <g>
        <path
          d={d}
          fill="none"
          stroke={PLATE}
          strokeWidth={dashed ? 5 : 6.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={d}
          fill="none"
          stroke={colour}
          strokeWidth={dashed ? 1 : 1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={dashed ? 0.22 : 0.38}
          strokeDasharray={dashed ? "5 4" : undefined}
          transform={`translate(${rim.dx.toFixed(2)} ${rim.dy.toFixed(2)})`}
        />
        <path
          d={d}
          fill="none"
          stroke={colour}
          strokeWidth={dashed ? 1.5 : 2.1}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={dashed ? 0.9 : 1}
          strokeDasharray={dashed ? "5 4" : undefined}
        />
      </g>
    );
  };

  const axisY = sy(0);
  const axisX = sx(0);
  const rail = skew(5);

  // The region under the curve, built from the drawn samples so its upper
  // edge is the curve rather than a second opinion about where the curve is.
  const areaLo = Math.min(areaSpan[0] ?? 0, areaSpan[1] ?? 0);
  const areaHi = Math.max(areaSpan[0] ?? 0, areaSpan[1] ?? 0);
  let areaPath = "";
  if (areaOn > 0.01) {
    const yLo = yAt(areaLo);
    const yHi = yAt(areaHi);
    if (Number.isFinite(yLo) && Number.isFinite(yHi)) {
      const d = [`M${q(sx(areaLo))},${q(axisY)}`, `L${q(sx(areaLo))},${q(sy(yLo))}`];
      for (const p of fPts)
        if (p.x > areaLo && p.x < areaHi) d.push(`L${q(sx(p.x))},${q(sy(p.y))}`);
      d.push(`L${q(sx(areaHi))},${q(sy(yHi))}`, `L${q(sx(areaHi))},${q(axisY)}`, "Z");
      areaPath = d.join(" ");
    }
  }
  const slab = skew(7);

  /**
   * Riemann blocks. The extrusion shrinks with the block, so fifty of them
   * stay fifty readable blocks instead of turning into one grey smear, and the
   * outlines drop away once there are too many to hold a 1px line each.
   *
   * The block count is eased rather than snapped, which is a deliberate
   * exception to the array-length rule. Nothing here claims that block 2 of 4
   * became block 2 of 50. The count itself is the quantity the lesson varies,
   * every frame in between is an honest Riemann sum of the same function over
   * the same interval, and "halve the blocks again" is the step's entire
   * content. Snapping would hide exactly what the reader came to see.
   */
  const blocks: { x: number; y: number; w: number; h: number; mid: number; value: number }[] = [];
  let blockDepth = 2.5;
  let blockOutline = true;
  const rectFrom = rectSpan[0] ?? 0;
  const rectTo = rectSpan[1] ?? 0;
  const rectCount = Math.max(1, Math.round(rectSpan[2] ?? 1));
  if (rectOn > 0.01) {
    const w = (rectTo - rectFrom) / rectCount;
    const pxW = Math.abs(sx(rectFrom + w) - sx(rectFrom));
    const gap = pxW > 26 ? 1 : 0.6;
    blockDepth = Math.max(2.5, Math.min(DEPTH, pxW * 0.5));
    blockOutline = rectCount <= 16;
    for (let i = 0; i < rectCount; i++) {
      const left = rectFrom + i * w;
      const value = yAt(left + w / 2);
      if (!Number.isFinite(value)) continue;
      blocks.push({
        x: q(sx(left)),
        y: q(sy(Math.max(value, 0))),
        w: q(Math.max(0, sx(left + w) - sx(left) - gap)),
        h: q(Math.abs(sy(value) - axisY)),
        mid: left + w / 2,
        value,
      });
    }
  }

  // --- what the reader is pointing at ------------------------------------
  const probeX = probeT === null ? null : x0 + (x1 - x0) * probeT;
  const probeScreenX = probeX === null ? null : sx(probeX);
  let hoverDot = -1;
  let hoverBlock = -1;
  if (probeScreenX !== null) {
    let best = 20;
    for (let i = 0; i * 2 + 1 < dots.length; i++) {
      const d = Math.abs(sx(dots[i * 2]!) - probeScreenX);
      const dy = probePy === null ? 0 : Math.abs(sy(dots[i * 2 + 1]!) - probePy);
      if (d < best && dy < 40) {
        best = d;
        hoverDot = i;
      }
    }
    if (hoverDot < 0) {
      hoverBlock = blocks.findIndex(
        (b) => probeScreenX >= b.x - 1 && probeScreenX <= b.x + b.w + 1,
      );
    }
  }

  let readout: string | null = null;
  let probeY: number | null = null;
  if (probeX !== null) {
    if (hoverDot >= 0) {
      readout = `${fmt(dots[hoverDot * 2]!)}, ${fmt(dots[hoverDot * 2 + 1]!)}`;
      probeY = dots[hoverDot * 2 + 1]!;
    } else if (hoverBlock >= 0) {
      readout = `block ${hoverBlock + 1}/${rectCount}   h ${fmt(blocks[hoverBlock]!.value)}`;
    } else {
      const y = yAt(probeX);
      probeY = Number.isFinite(y) ? y : null;
      readout = probeY === null ? `x ${fmt(probeX)}` : `x ${fmt(probeX)}   y ${fmt(probeY)}`;
    }
  }

  const moveProbe = (clientX: number, clientY: number) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return null;
    const vx = ((clientX - rect.left) / rect.width) * W;
    const vy = ((clientY - rect.top) / rect.height) * H;
    const t = Math.min(1, Math.max(0, (vx - L) / (R - L)));
    setProbeT(t);
    setProbePy(vy);
    return toData(L + t * (R - L));
  };

  const nudgeProbe = (by: number) => {
    setProbePy(null);
    setProbeT((t) => Math.min(1, Math.max(0, (t ?? 0.5) + by)));
  };

  // --- the straight overlay ----------------------------------------------
  const chordAt = chord[0];
  const chordGap = chord[1];
  const chordY = chordAt === undefined ? Number.NaN : scene.f(chordAt);
  const settled = chordGap === 0;
  const chordColour = settled ? C.good : C.compare;
  let chordSeg: Seg | null = null;
  let chordSlope = Number.NaN;
  if (chordAt !== undefined && chordGap !== undefined && Number.isFinite(chordY)) {
    chordSlope = settled
      ? (scene.f(chordAt + NUDGE) - scene.f(chordAt - NUDGE)) / (2 * NUDGE)
      : (scene.f(chordAt + chordGap) - chordY) / chordGap;
    if (Number.isFinite(chordSlope)) {
      // The line runs past both of its points by a third of the view, so a
      // secant reads as a line through the curve rather than as a chord that
      // has to grow a pair of tails the moment it becomes a tangent.
      const reach = (x1 - x0) / 3;
      const from = Math.min(chordAt, chordAt + chordGap) - reach;
      const to = Math.max(chordAt, chordAt + chordGap) + reach;
      const at = (x: number) => sy(chordY + chordSlope * (x - chordAt));
      chordSeg = clipToPlot(sx(from), at(from), sx(to), at(to));
    }
  }

  const slopeText = `slope ${chordSlope.toFixed(2)}`;
  const slopeAlign = chordSlope > 0 ? "right" : "left";
  const slopeBox =
    chordSeg === null || chordAt === undefined
      ? null
      : plaqueBox(
          sx(chordAt) + (chordSlope > 0 ? -16 : 16),
          sy(chordY) - 18,
          slopeText,
          14,
          slopeAlign,
        );

  // An axis name sits beside its axis. Where x = 0 or y = 0 falls outside the
  // view there is no axis to hang it off, so it is clamped back into the plot
  // rather than drawn off the side of the card, which is where a domain of
  // [14, 34] used to put it.
  const xLabelBox = scene.xLabel
    ? tagBox(R, Math.min(Math.max(axisY + 10, T + 6), H - 22), scene.xLabel, "end")
    : null;
  const yLabelBox = scene.yLabel
    ? tagBox(Math.min(Math.max(axisX + 10, L), R), T - 24, scene.yLabel, "start")
    : null;

  // --- label placement ----------------------------------------------------
  // Every label is tried in turn at the corners around the thing it names and
  // settles on the first position that touches neither curve nor another
  // label. This is the bug the reader screenshotted: a name drawn straight
  // through the line it belongs to.
  const taken: Box[] = [];
  if (slopeBox) taken.push(slopeBox);
  if (xLabelBox) taken.push(xLabelBox);
  if (yLabelBox) taken.push(yLabelBox);

  const place = (cx: number, cy: number, text: string) => {
    const offsets: [number, number, "start" | "end"][] = [
      [11, -24, "start"],
      [-11, -24, "end"],
      [11, 11, "start"],
      [-11, 11, "end"],
      [11, -46, "start"],
      [-11, -46, "end"],
      [11, 33, "start"],
      [-11, 33, "end"],
    ];
    const grown = (b: Box): Box => ({ x: b.x - 3, y: b.y - 2, w: b.w + 6, h: b.h + 4 });
    const clear = (b: Box) => !taken.some((t) => overlaps(grown(b), t));
    let fallback: { box: Box; anchor: "start" | "end" } | null = null;
    let fewest = Infinity;
    for (const [ox, oy, anchor] of offsets) {
      const box = tagBox(cx + ox, cy + oy, text, anchor);
      let score = 0;
      for (const s of strokes) if (hits(grown(box), s)) score++;
      // Landing on another label is the one failure that cannot be read
      // around: the two runs of glyphs interleave and neither survives. It
      // outweighs any number of crossed strokes, which the halo can take.
      for (const t of taken) if (overlaps(grown(box), t)) score += 50;
      if (score === 0) return { box, anchor };
      if (score < fewest) {
        fewest = score;
        fallback = { box, anchor };
      }
    }
    // Every corner was occupied. Walk the best one away from the pile until
    // it stands alone, even at the cost of sitting further from its point.
    // Both axes, because a column of labels can block every row above and
    // below a point while the space beside it is empty.
    const best = fallback!;
    if (clear(best.box)) return best;
    for (let n = 1; n <= 10; n++) {
      const dy = 19 * Math.ceil(n / 2) * (n % 2 ? 1 : -1);
      for (const anchor of [best.anchor, best.anchor === "end" ? "start" : "end"] as const) {
        const moved = tagBox(anchor === "end" ? cx - 11 : cx + 11, best.box.y + dy, text, anchor);
        if (clear(moved)) return { box: moved, anchor };
      }
    }
    return best;
  };

  /** Does a curve run through this box? */
  const crossed = (box: Box) => strokes.some((seg) => hits(box, seg));

  /** A label that lands on a solid gets a card as well as its halo. */
  const onSolid = (box: Box) => {
    if (blocks.some((b) => overlaps(box, b))) return true;
    if (!areaPath) return false;
    const cx = box.x + box.w / 2;
    if (toData(cx) < areaLo || toData(cx) > areaHi) return false;
    const top = sy(yAt(toData(cx)));
    return Number.isFinite(top) && box.y + box.h > top && box.y < axisY;
  };

  return (
    <svg
      {...svgProps}
      ref={svgRef}
      tabIndex={0}
      aria-label={`Figure. ${readout ?? "Use the arrow keys to read values along the curve."}`}
      className={`${svgProps.className} cursor-crosshair outline-none`}
      onPointerMove={(e) => {
        const x = moveProbe(e.clientX, e.clientY);
        if (dragging && x !== null) setGrab(Math.min(Math.max(x, x0), x1));
      }}
      onPointerLeave={() => {
        setProbeT(null);
        setProbePy(null);
        setDragging(false);
      }}
      onPointerUp={() => setDragging(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => {
        setFocused(false);
        setProbeT(null);
      }}
      onKeyDown={(e) => {
        const fine = e.shiftKey ? 0.25 : 1;
        if (e.key === "ArrowRight") nudgeProbe((fine * 1) / 60);
        else if (e.key === "ArrowLeft") nudgeProbe((-fine * 1) / 60);
        else if (e.key === "Home") nudgeProbe(-1);
        else if (e.key === "End") nudgeProbe(1);
        else if (e.key === "Escape") setProbeT(null);
        else return;
        e.preventDefault();
        // The lesson moves between steps on the same arrow keys, from a
        // listener on `window`. While the figure holds focus the arrows read
        // the figure, so the event stops here.
        e.stopPropagation();
      }}
    >
      <SceneDefs />
      <defs>
        {/* The region belongs to the curve above it, so it is shaded in the
            curve's own colour rather than in neutral glass. */}
        <linearGradient id="nl-graph-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={fColour} stopOpacity="0.34" />
          <stop offset="100%" stopColor={fColour} stopOpacity="0.03" />
        </linearGradient>
      </defs>

      {/* The surface the pointer is read against. It has to be painted to be
          hit-tested, so it is painted in nothing. */}
      <rect x={L} y={T} width={R - L} height={B - T} fill="transparent" />

      {/* The floor. Faint enough that the curve always wins. */}
      <g stroke={C.muted} strokeWidth="1" opacity="0.22">
        {ticks(x0, x1, gridStep(x1 - x0)).map((t) => (
          <line key={`gx${t}`} x1={q(sx(t))} y1={T} x2={q(sx(t))} y2={B} />
        ))}
        {ticks(y0, y1, gridStep(y1 - y0)).map((t) => (
          <line key={`gy${t}`} x1={L} y1={q(sy(t))} x2={R} y2={q(sy(t))} />
        ))}
      </g>

      {/* The area under the curve: a slab with thickness, not a hatched patch.
          The back copy, offset along the light direction, is the rim of the
          solid; the front face fades out towards the baseline. */}
      {areaPath && (
        <g opacity={areaOn}>
          <path
            d={areaPath}
            fill={fColour}
            opacity="0.1"
            transform={`translate(${slab.dx.toFixed(2)} ${slab.dy.toFixed(2)})`}
          />
          <path d={areaPath} fill="url(#nl-graph-area)" />
          <path
            d={areaPath}
            fill="none"
            stroke={fColour}
            strokeWidth="1"
            opacity="0.5"
            strokeLinejoin="round"
          />
        </g>
      )}

      {blocks.length > 0 && (
        <g opacity={rectOn}>
          {blocks.map((b, i) => (
            <Box3D
              key={i}
              x={b.x}
              y={b.y}
              w={b.w}
              h={b.h}
              depth={blockDepth}
              outline={blockOutline}
            />
          ))}
          {/* One path over the block tops. At fifty blocks the per-block
              outlines are gone and this is the only thing left saying where
              the staircase is, which is what the step compares to the curve. */}
          <path
            d={blocks
              .map((b, i) => `${i === 0 ? "M" : "L"}${b.x},${b.y} L${b.x + b.w},${b.y}`)
              .join(" ")}
            fill="none"
            stroke={C.compare}
            strokeWidth="1.4"
            strokeLinejoin="round"
            opacity="0.85"
          />
          {hoverBlock >= 0 && (
            <rect
              x={blocks[hoverBlock]!.x}
              y={blocks[hoverBlock]!.y}
              width={blocks[hoverBlock]!.w}
              height={blocks[hoverBlock]!.h}
              fill={C.compare}
              opacity="0.22"
            />
          )}
        </g>
      )}

      {/* The axes are ledges: a lit top face, then the crisp front edge. */}
      <g>
        <polygon
          points={`${L},${q(axisY)} ${L + rail.dx},${q(axisY + rail.dy)} ${R + rail.dx},${q(axisY + rail.dy)} ${R},${q(axisY)}`}
          fill={FILL.top}
          opacity="0.6"
        />
        <polygon
          points={`${q(axisX)},${T} ${q(axisX + rail.dx)},${T + rail.dy} ${q(axisX + rail.dx)},${B + rail.dy} ${q(axisX)},${B}`}
          fill={FILL.side}
          opacity="0.9"
        />
        <line
          x1={L}
          y1={axisY}
          x2={R}
          y2={axisY}
          stroke={C.neutral}
          strokeWidth="1.2"
          opacity="0.8"
        />
        <line
          x1={axisX}
          y1={T}
          x2={axisX}
          y2={B}
          stroke={C.neutral}
          strokeWidth="1.2"
          opacity="0.8"
        />
      </g>

      {gPts.length > 0 && curve(line(gPts), C.compare, { dashed: true })}
      {curve(line(fPts), fColour)}

      {/* The reader's own reading: a guide down the plot and the point it
          lands on. Drawn under the labels so it never breaks one up. */}
      {probeScreenX !== null && (
        <g>
          <line
            x1={probeScreenX}
            y1={T}
            x2={probeScreenX}
            y2={B}
            stroke={C.muted}
            strokeWidth="1"
            strokeDasharray="3 4"
            opacity="0.75"
          />
          {probeY !== null && hoverDot < 0 && (
            <>
              <circle cx={probeScreenX} cy={sy(probeY)} r="5.5" fill={PLATE} />
              <circle cx={probeScreenX} cy={sy(probeY)} r="3.5" fill={fColour} />
            </>
          )}
        </g>
      )}

      {chordSeg && chordAt !== undefined && (
        <g>
          <line
            x1={chordSeg[0]}
            y1={chordSeg[1]}
            x2={chordSeg[2]}
            y2={chordSeg[3]}
            stroke={PLATE}
            strokeWidth="5"
          />
          <line
            x1={chordSeg[0]}
            y1={chordSeg[1]}
            x2={chordSeg[2]}
            y2={chordSeg[3]}
            stroke={chordColour}
            strokeWidth={settled ? 1.8 : 1.6}
            strokeDasharray={settled ? undefined : "6 4"}
            opacity="0.95"
          />
          <Dot cx={q(sx(chordAt))} cy={q(sy(chordY))} r={6} colour={chordColour} active />
        </g>
      )}

      {/* Residuals: the gap each measurement misses the line by, drawn as the
          vertical it is. The step that introduces them says "eight points,
          eight residuals, some positive and some negative", and before this
          the figure showed a scatter and a line and left the gaps to the
          reader's imagination. Drawn under the dots so a dot is never cut in
          half by its own residual, and coloured by sign, because "some
          positive and some negative" is the half of the sentence a single
          colour throws away. */}
      {scene.residuals === true &&
        scene.g !== undefined &&
        dotLabels.map((_, i) => {
          const px = dots[i * 2];
          const py = dots[i * 2 + 1];
          if (px === undefined || py === undefined) return null;
          const gy = scene.g!(px);
          if (!Number.isFinite(gy)) return null;
          return (
            <line
              key={`res${i}`}
              x1={q(sx(px))}
              y1={q(sy(py))}
              x2={q(sx(px))}
              y2={q(sy(gy))}
              stroke={py >= gy ? C.good : C.bad}
              strokeWidth="1.4"
              opacity="0.72"
            />
          );
        })}

      {/* The dots are values of `f`, so they carry its colour. On a scatter
          step they are the only thing carrying it: the curve through them is
          undefined everywhere between the measurements and draws nothing. */}
      {dotLabels.map((label, i) => {
        const px = dots[i * 2];
        const py = dots[i * 2 + 1];
        if (px === undefined || py === undefined) return null;
        return (
          <Dot
            key={i}
            cx={q(sx(px))}
            cy={q(sy(py))}
            r={hoverDot === i ? 6 : 5}
            colour={dotColour(i)}
            active={hoverDot === i}
          />
        );
      })}

      {/* The secant's far end is a handle: sliding it in is the limit, and the
          reader doing it themselves beats watching it happen. */}
      {held || (scene.secant && chordAt !== undefined && chordGap !== undefined) ? (
        <g
          tabIndex={0}
          role="slider"
          aria-label="Far end of the secant"
          aria-valuenow={Number(((chordAt ?? 0) + (chordGap ?? 0)).toFixed(3))}
          aria-valuemin={x0}
          aria-valuemax={x1}
          className="cursor-ew-resize outline-none"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            setDragging(true);
            setGrab((chordAt ?? 0) + (chordGap ?? 0));
          }}
          onKeyDown={(e) => {
            const base = grab ?? (chordAt ?? 0) + (chordGap ?? 0);
            const by = ((x1 - x0) / 60) * (e.shiftKey ? 0.25 : 1);
            if (e.key === "ArrowRight") setGrab(Math.min(x1, base + by));
            else if (e.key === "ArrowLeft") setGrab(Math.max(x0, base - by));
            else return;
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          <circle
            cx={q(sx((chordAt ?? 0) + (chordGap ?? 0)))}
            cy={q(sy(scene.f((chordAt ?? 0) + (chordGap ?? 0))))}
            r="14"
            fill="transparent"
          />
          <circle
            cx={q(sx((chordAt ?? 0) + (chordGap ?? 0)))}
            cy={q(sy(scene.f((chordAt ?? 0) + (chordGap ?? 0))))}
            r={dragging ? 10 : 9}
            fill="none"
            stroke={C.compare}
            strokeWidth="1"
            strokeDasharray="3 3"
            opacity={dragging ? 0.95 : 0.6}
          />
        </g>
      ) : null}

      {/* Text last, over every solid, each piece placed clear of the lines. */}
      {slopeBox && chordSeg && chordAt !== undefined && (
        <Plaque
          x={sx(chordAt) + (chordSlope > 0 ? -16 : 16)}
          y={sy(chordY) - 18}
          text={slopeText}
          colour={chordColour}
          align={slopeAlign}
        />
      )}

      {dotLabels.map((label, i) => {
        const px = dots[i * 2];
        const py = dots[i * 2 + 1];
        if (px === undefined || py === undefined || !label) return null;
        const spot = place(sx(px), sy(py), label);
        taken.push(spot.box);
        return (
          <Tag
            key={i}
            box={spot.box}
            anchor={spot.anchor}
            text={label}
            colour={dotColour(i)}
            plate={onSolid(spot.box)}
          />
        );
      })}

      {/* An axis name has a fixed home by its axis, so where a curve runs
          through that corner it gets a card rather than being moved somewhere
          that no longer says which axis it names. */}
      {xLabelBox && (
        <Tag box={xLabelBox} anchor="end" text={scene.xLabel!} faint plate={crossed(xLabelBox)} />
      )}
      {yLabelBox && <Tag box={yLabelBox} text={scene.yLabel!} faint plate={crossed(yLabelBox)} />}

      {/* The reading sits at a fixed height so it never jitters as the
          pointer moves, and steps down past anything already written there
          rather than printing through it. */}
      {readout &&
        (() => {
          const x = (probeScreenX ?? L) + 12;
          let y = T + 34;
          for (let n = 0; n < 6; n++) {
            const box = plaqueBox(x, y, readout, 13, "left");
            if (!taken.some((t) => overlaps(box, t))) break;
            y += 32;
          }
          return (
            <Plaque
              x={x}
              y={y}
              text={readout}
              colour={hoverBlock >= 0 ? C.compare : fColour}
              size={13}
            />
          );
        })()}

      {focused && (
        <rect
          x={L - 6}
          y={T - 6}
          width={R - L + 12}
          height={B - T + 12}
          fill="none"
          stroke={C.muted}
          strokeWidth="1"
          strokeDasharray="4 4"
          opacity="0.7"
        />
      )}
    </svg>
  );
}
