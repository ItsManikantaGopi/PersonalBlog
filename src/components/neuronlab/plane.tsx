/**
 * The plane: the 2D vector figure.
 *
 * The maths here is genuinely two-dimensional, so the coordinate system is
 * never tilted or rotated — that would misrepresent it. What the depth buys is
 * a lit sheet seen face on: the grid is drawn into the surface and recedes
 * with distance from the origin, filled regions are translucent panes lying on
 * that surface, vectors are tapered solids that sit above it and cast a
 * shadow, and points are spheres resting on it.
 *
 * The sheet itself — grid, axes, grooves, the unit tile — is drawn in
 * `currentColor` and shaded through opacity alone, so it follows the page.
 * The arrows are not: each one is coloured by the part it plays in the step it
 * appears in, because a step that shows `v`, `2v` and `-v` as three white
 * arrows makes the reader work out which label belongs to which from position
 * alone. See `roleOf` for how the parts are read off the scene.
 *
 * Every label is drawn last, over everything, on a plate of the card's own
 * colour, clamped inside the frame, and pushed clear of any label already
 * placed. Labels used to be emitted next to their own arrow, which put them
 * under any arrow drawn afterwards, let long ones run off the right-hand edge,
 * and let two of them land on the same few pixels.
 *
 * The figure answers the pointer and the keyboard: hover or tab an arrow and
 * it keeps its colour while the others fall back, and the strip along the
 * bottom gives its exact numbers. The strip is always there, so nothing on the
 * page moves when a reader reaches an arrow.
 */

import { useEffect, useId, useRef, useState } from "react";
import { Contact, FILL, FX, Node3D, SceneDefs } from "@/components/neuronlab/depth";
import { useEased, useEasedValue } from "@/components/neuronlab/ease";
import { H, MONO, svgProps, W } from "@/components/neuronlab/frame";
import { C, PLATE } from "@/components/neuronlab/palette";
import type { Mat, PlaneScene, PlaneVector, Vec, VectorKind } from "@/data/neuronlab/types";

const IDENTITY: Mat = [1, 0, 0, 1];

/** A point in svg coordinates, as opposed to a `Vec` in maths coordinates. */
type Pt = [number, number];

const apply = (m: Mat, [x, y]: Vec): Vec => [m[0] * x + m[1] * y, m[2] * x + m[3] * y];
const lerpMat = (a: Mat, b: Mat, t: number): Mat =>
  [0, 1, 2, 3].map((i) => a[i]! + (b[i]! - a[i]!) * t) as unknown as Mat;

/**
 * Where the light comes from, in screen terms: front-left and above. The same
 * direction SKEW encodes for the extruded solids elsewhere, written as a unit
 * vector so one edge of a shape can be tested against it.
 */
const LIGHT: Pt = [-0.45, -0.89];

/**
 * Eases the grid from its previous shape to the new one whenever the step
 * changes, so a transformation is seen happening rather than jumping.
 */
function useEasedMatrix(target: Mat): Mat {
  const [current, setCurrent] = useState<Mat>(target);
  const from = useRef<Mat>(target);
  const raf = useRef<number | undefined>(undefined);
  const key = target.join(",");

  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    const b = target;
    if (a.join(",") === b.join(",")) return;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 480);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setCurrent(lerpMat(a, b, eased));
      if (t < 1) raf.current = requestAnimationFrame(tick);
      else from.current = b;
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current !== undefined) cancelAnimationFrame(raf.current);
      from.current = current;
    };
    // `key` stands in for the matrix value; `current` is read, not tracked.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return current;
}

/**
 * How much of its ink a mark keeps at `d` pixels from the origin. The sheet is
 * lit from the middle outwards, so the far reaches of the grid sit back.
 * `soft` is the distance at which a mark has faded roughly halfway.
 */
const fog = (d: number, soft: number) => 0.15 + 0.85 / (1 + Math.pow(d / soft, 1.5));

/** Opacity stops along a straight mark, sampled from `fog` at five places. */
function fogStops(a: Pt, b: Pt, base: number, soft: number) {
  const n = 4;
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const x = a[0] + (b[0] - a[0]) * t;
    const y = a[1] + (b[1] - a[1]) * t;
    return { t, op: base * fog(Math.hypot(x - W / 2, y - H / 2), soft) };
  });
}

/**
 * Visual weight of each kind of vector, lightest first. `ghost` is not a
 * solid at all: it is the only kind drawn as an outline.
 *
 * The bodies are close to opaque. They used to be around half, which worked
 * while every arrow was white and the translucency read as depth; now that a
 * colour is what tells one arrow from another, a half-opaque arrow lying over
 * another one mixes the two into a third colour that means nothing. Weight is
 * still carried by width, by the lit edge, and by the result's outline.
 */
const SOLID: Record<
  Exclude<VectorKind, "ghost">,
  {
    /** Half-width of the shaft at the tail, and where the head begins. */
    w0: number;
    w1: number;
    /** Half-width and length of the head. */
    hw: number;
    hl: number;
    /** Opacity of the body, and of the lit edge of its silhouette. */
    body: number;
    edge: number;
    /** A crisp outline all the way round: only the result vector gets one. */
    outline: number;
    group: number;
  }
> = {
  basis: { w0: 2, w1: 1.3, hw: 4.6, hl: 13, body: 0.84, edge: 0.95, outline: 0, group: 1 },
  secondary: {
    w0: 2.5,
    w1: 1.6,
    hw: 5.2,
    hl: 14.5,
    body: 0.86,
    edge: 0.9,
    outline: 0,
    group: 1,
  },
  primary: { w0: 3.1, w1: 2, hw: 6.2, hl: 16, body: 0.9, edge: 1, outline: 0, group: 1 },
  result: { w0: 3.6, w1: 2.4, hw: 7, hl: 17.5, body: 0.94, edge: 1, outline: 0.95, group: 1 },
};

/** The kinds a step builds towards: its answer, or its one arrow under discussion. */
const LEADS: ReadonlySet<VectorKind> = new Set<VectorKind>(["primary", "result"]);

/**
 * Which colour each arrow in a step gets.
 *
 * `kind` already records what an arrow is for: the lessons set `result` on the
 * sum, the image, the answer, and `basis` or `secondary` on the things that
 * answer is built out of. So a lead is the `subject`, the arrows it is built
 * from are `compare`, and a second of those takes `third`, which is what
 * stops `i` and `j`, or `v` and `w`, coming out the same colour. Ghosts are
 * positions the figure is only remembering, so they are `muted` however many
 * of them there are.
 *
 * Arrows sharing a kind AND a label are one thing said several times, like
 * the three arrows all marked `x2` in eigenvectors, and get one colour between
 * them, because colouring peers differently would claim a distinction the
 * lesson does not make.
 *
 * What the mapping deliberately does NOT do is promote anything to `subject`
 * when a step has no lead. A reader clicks through a lesson, and `i` turning
 * from amber to cyan at the step where an answer arrives would read as `i`
 * having changed. Steps that are genuinely about two equal arrows, or about
 * the span they make, come out cyan and violet and have no amber in them,
 * which is the truth about those steps.
 */
function roleOf(vectors: PlaneVector[]): string[] {
  const key = (v: PlaneVector) => `${v.kind ?? "primary"}|${v.label ?? ""}`;
  const colour = new Map<string, string>();
  const support = [C.compare, C.third];
  let next = 0;

  for (const v of vectors) {
    const kind = v.kind ?? "primary";
    // A vector that states its role is not inferred about, and must not eat a
    // support colour either, or the arrows that ARE inferred shift along.
    if (v.role || kind === "ghost" || colour.has(key(v))) continue;
    if (LEADS.has(kind)) colour.set(key(v), C.subject);
    else colour.set(key(v), support[Math.min(next++, support.length - 1)]!);
  }

  // A lesson that says what an arrow is for is taken at its word. The
  // inference below is the fallback for the lessons that say nothing, which is
  // still most of them. It is also what makes the 2D and 3D views agree: they
  // infer differently, so a stated role is the only way the same arrow is the
  // same colour in both.
  return vectors.map((v) =>
    v.role
      ? C[v.role]
      : (v.kind ?? "primary") === "ghost"
        ? C.muted
        : (colour.get(key(v)) ?? C.neutral),
  );
}

/** JetBrains Mono advances exactly 0.6em per character, which is what makes a
 *  label's width knowable without measuring it in the DOM. */
const ADVANCE = 0.6;

/** A label, placed. The box is what collision detection works on. */
type Box = {
  text: string;
  colour: string;
  size: number;
  left: number;
  top: number;
  w: number;
  h: number;
};

const GAP = 5;

/**
 * Where a label sits: to one side of the point it names, on the side there is
 * room for, pulled inside the frame if even that overruns.
 *
 * Taking the far side when the near one will not fit matters more than it
 * sounds. A long label on an arrow near the right-hand edge used to be clamped
 * back over its own arrowhead, hiding the tip. In a figure about where a
 * vector landed, that is the only part that matters.
 */
function place(
  text: string,
  colour: string,
  size: number,
  x: number,
  y: number,
  prefersRight: boolean,
  nudge = NUDGE,
): Box {
  const w = text.length * size * ADVANCE;
  const h = size + 6;
  const roomRight = x + nudge + w <= W - GAP;
  const roomLeft = x - nudge - w >= GAP;
  const right = prefersRight ? roomRight || !roomLeft : roomRight && !roomLeft;
  const want = right ? x + nudge : x - nudge - w;
  return {
    text,
    colour,
    size,
    w,
    h,
    left: Math.max(GAP + 1, Math.min(want, W - w - GAP - 1)),
    top: Math.max(GAP, Math.min(y - size * 0.78 - 3, H - h - GAP)),
  };
}

/** How far to one side of its mark a label starts. Wide enough that the
 *  label clears the small reserve `tipGuard` puts around that mark. */
const NUDGE = 14;

const hits = (a: Box, b: Box) =>
  a.left - GAP < b.left + b.w + GAP &&
  b.left - GAP < a.left + a.w + GAP &&
  a.top < b.top + b.h + 2 &&
  b.top < a.top + a.h + 2;

/**
 * A small patch of frame kept clear around an arrowhead or a dot.
 *
 * Pushing a label off another label can park it straight on top of a third
 * arrow's head, and in a step where two vectors have nearly collapsed onto
 * each other, which is the whole point of the degenerate steps, that is the
 * one place it must not land. Reserving the heads sends it one line further
 * down instead. It is narrow enough that a label still sits beside its own
 * mark rather than being pushed off it.
 */
const tipGuard = ([x, y]: Pt): Box => ({
  text: "",
  colour: "",
  size: 0,
  left: x - 3,
  top: y - 5,
  w: 6,
  h: 10,
});

/**
 * Pushes labels off each other, in the order they were asked for.
 *
 * Two arrows ending near the same place, or two long labels both clamped
 * against the right-hand edge, otherwise print on top of one another and
 * neither can be read. Moving the later one vertically keeps it pointing at
 * roughly the right arrow, which sliding it sideways would not.
 *
 * `taken` is space already spoken for by something that is not a label and
 * will not move: the readout strip along the bottom, and a guard around every
 * arrowhead and dot.
 */
function settle(wanted: Box[], taken: Box[] = []): Box[] {
  const placed: Box[] = [...taken];
  for (const want of wanted) {
    const box = { ...want };
    for (let i = 0; i < 16; i++) {
      const clash = placed.find((p) => hits(p, box));
      if (!clash) break;
      const below = clash.top + clash.h + 3;
      const above = clash.top - box.h - 3;
      box.top = below + box.h <= H - GAP ? below : Math.max(GAP, above);
    }
    placed.push(box);
  }
  return placed.slice(taken.length);
}

/**
 * A label with a plate behind it.
 *
 * The plate is the card's own colour rather than a nudge to somewhere clear:
 * where a label can land is a function of the data, so there is no offset that
 * works for every step, and `v` sitting halfway along `2v` is a position the
 * maths insists on. It is nearly opaque, because the label's colour is the
 * same colour as the arrow it names: leave the arrow showing through and the
 * text disappears into it, which is the complaint this whole pass is about.
 */
function Tag({ box, dim }: { box: Box; dim: boolean }) {
  return (
    <g opacity={dim ? 0.3 : 1}>
      <rect
        x={box.left - GAP}
        y={box.top}
        width={box.w + GAP * 2}
        height={box.h}
        rx="3.5"
        fill={PLATE}
        opacity="0.94"
      />
      <text
        x={box.left}
        y={box.top + 3 + box.size * 0.78}
        fontFamily={MONO}
        fontSize={box.size}
        fill={box.colour}
      >
        {box.text}
      </text>
    </g>
  );
}

/** Numbers as a reader would write them: no trailing zeros, no false precision. */
const fmt = (n: number) =>
  Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
const comps = (v: Vec) => `[${fmt(v[0])}, ${fmt(v[1])}]`;

/** A dot is a place in the plane, not an arrow, so it reports where it is and
 *  nothing else. */
const pointReadout = (p: { at: Vec; label?: string }) =>
  `${p.label ? `${p.label}   ` : ""}${comps(p.at)}`;

/** A direction stretched to `k` units, for drawing the line it spans. */
const scaled = ([x, y]: Vec, k: number): Vec => [x * k, y * k];

/** The colour of the arrow a projection falls from, if the step drew one. */
function shadowOf(drawn: Drawn[], of: Vec): string {
  return drawn.find((d) => d.vec.v[0] === of[0] && d.vec.v[1] === of[1])?.colour ?? C.neutral;
}

/** Everything the renderer needs to know about one arrow, worked out once so
 *  the body pass and the label pass agree about where it is. */
type Drawn = {
  vec: PlaneVector;
  colour: string;
  tail: Pt;
  tip: Pt;
  len: number;
};

/**
 * The line the readout shows for one arrow: its exact components, where the
 * step's matrix sends them if it sends them anywhere, and its length.
 *
 * Exact means the numbers the lesson wrote down, not the eased ones mid-step.
 * A readout that counts up while the arrow travels is a stopwatch, not a fact.
 */
function readout(vec: PlaneVector, matrix: Mat): string {
  const moved = (vec.transform ?? true) && matrix.join() !== IDENTITY.join();
  const end = moved ? apply(matrix, vec.v) : vec.v;
  const start = comps(vec.v);
  // Labels like `[1, 1] -> [4, 2]` are already the numbers. Printing the name
  // in front of them says the same thing twice.
  const name = vec.label && !vec.label.includes(start) ? `${vec.label}   ` : "";
  const arrow = moved ? `${start} -> ${comps(end)}` : start;
  return `${name}${arrow}   length ${fmt(Math.round(Math.hypot(end[0], end[1]) * 100) / 100)}`;
}

/**
 * How far the view has to reach, in units, to hold everything the step draws.
 *
 * Never less than the range the scene asked for, so figures that already fit
 * are untouched. It exists because a few steps state a range their own content
 * overflows. `the inverse` sends a vector to [8, 2] inside a range of 5, and
 * the tip the step is about ends up off the right-hand edge. Widening the view is
 * the only honest answer: clipping the arrow hides the thing being shown, and
 * shortening it would be a different vector.
 *
 * Worked from the step's stated numbers, not the eased ones, so the scale does
 * not wobble while the figure is moving.
 */
function fitRange(state: PlaneScene): number {
  const span = Math.min(W, H);
  // Half the frame, in units, is `k * (2r + 1.2)` on each axis.
  const reach = (value: number, k: number) => (Math.abs(value) / k - 1.2) / 2;
  const matrix = state.matrix ?? IDENTITY;
  // Room for the arrowhead and the shadow under it.
  const pad = 0.45;

  let need = state.range ?? 5;
  const consider = ([x, y]: Vec) => {
    need = Math.max(
      need,
      reach(Math.abs(x) + pad, W / (2 * span)),
      reach(Math.abs(y) + pad, H / (2 * span)),
    );
  };
  for (const v of state.vectors ?? []) {
    consider((v.transform ?? true) ? apply(matrix, v.v) : v.v);
  }
  for (const p of state.points ?? []) consider(p.at);
  return need;
}

export function Plane({ state }: { state: PlaneScene }) {
  const matrix = useEasedMatrix(state.matrix ?? IDENTITY);

  // Everything the scene states as a number is eased, so a step is a movement
  // and not a cut: the arrows travel with the grid rather than snapping on top
  // of a grid that is still sliding. A change in how many numbers there are
  // means the figure gained or lost parts, and `useEased` snaps that, which is
  // the honest answer.
  const vectors = state.vectors ?? [];
  const points = state.points ?? [];
  const spanOf = state.span ?? [];
  const eigenOf = state.eigenLines ?? [];
  const tips = useEased(vectors.flatMap((v) => v.v));
  const dots = useEased(points.flatMap((p) => p.at));
  const spans = useEased(spanOf.flat());
  const eigens = useEased(eigenOf.flat());
  const proj = useEased(state.projection ? [...state.projection.of, ...state.projection.onto] : []);
  const range = useEasedValue(fitRange(state));

  // Which mark the reader is on, by pointer or by keyboard. The figure is
  // deliberately not remounted between steps, so a stale index would survive
  // into a step that has fewer marks: clear it whenever the set changes.
  const [active, setActive] = useState<number | null>(null);
  const signature = [
    ...vectors.map((v) => `${v.label ?? ""}@${v.v.join()}`),
    ...points.map((p) => `${p.label ?? ""}@${p.at.join()}`),
  ].join(";");
  useEffect(() => setActive(null), [signature]);
  const leave = (i: number) => setActive((a) => (a === i ? null : a));

  const unit = Math.min(W, H) / (range * 2 + 1.2);
  // Grid lines are whole units, so the count steps while the scale glides;
  // lines arrive at the edge of the frame as the view pulls back.
  const rings = Math.round(range);
  // Grid gradients carry the line's own screen coordinates, so their ids have
  // to be unique per mounted figure.
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");

  // maths coords -> svg coords
  const px = ([x, y]: Vec): Pt => [W / 2 + x * unit, H / 2 - y * unit];
  const at = (v: Vec, transform = true): Pt => px(transform ? apply(matrix, v) : v);
  const pair = (source: number[], i: number, fallback: Vec): Vec => [
    source[i * 2] ?? fallback[0],
    source[i * 2 + 1] ?? fallback[1],
  ];

  const gridMode = state.grid ?? "on";
  const gradients: React.ReactElement[] = [];
  const lines: React.ReactElement[] = [];

  if (gridMode !== "off") {
    const faint = gridMode === "faint";
    for (let k = -rings; k <= rings; k++) {
      const axis = k === 0;
      // A linear map keeps lines straight, so each grid line is still two
      // transformed endpoints. The gradient along it does the receding.
      const ends: [Vec, Vec][] = [
        [
          [k, -rings],
          [k, rings],
        ],
        [
          [-rings, k],
          [rings, k],
        ],
      ];
      ends.forEach(([a, b], j) => {
        const p0 = at(a);
        const p1 = at(b);
        const id = `nl-pl-${uid}-${j}-${k}`;
        const base = axis ? 0.82 : faint ? 0.15 : 0.3;
        const soft = axis ? 290 : 165;
        const mid = fog(Math.hypot((p0[0] + p1[0]) / 2 - W / 2, (p0[1] + p1[1]) / 2 - H / 2), soft);
        gradients.push(
          <linearGradient
            key={id}
            id={id}
            gradientUnits="userSpaceOnUse"
            x1={p0[0]}
            y1={p0[1]}
            x2={p1[0]}
            y2={p1[1]}
          >
            {fogStops(p0, p1, base, soft).map((s) => (
              <stop
                key={s.t}
                offset={`${s.t * 100}%`}
                stopColor="currentColor"
                stopOpacity={s.op}
              />
            ))}
          </linearGradient>,
        );
        lines.push(
          <line
            key={id}
            x1={p0[0]}
            y1={p0[1]}
            x2={p1[0]}
            y2={p1[1]}
            stroke={`url(#${id})`}
            strokeWidth={(axis ? 1.5 : 0.85) * (0.72 + 0.28 * mid)}
          />,
        );
      });
    }
  }

  // The determinant: how much the transformation scales area. At zero the unit
  // square has no area left to draw, so the tile degenerates to a segment.
  const det = matrix[0] * matrix[3] - matrix[1] * matrix[2];
  const square: Pt[] = [at([0, 0]), at([1, 0]), at([1, 1]), at([0, 1])];

  const colours = roleOf(vectors);
  const drawn: Drawn[] = vectors.map((vec, i) => {
    const transform = vec.transform ?? true;
    const tail = at([0, 0], transform);
    const tip = at(pair(tips, i, vec.v), transform);
    return {
      vec,
      colour: colours[i] ?? C.neutral,
      tail,
      tip,
      len: Math.hypot(tip[0] - tail[0], tip[1] - tail[1]),
    };
  });
  // Longest underneath. Arrows all start at the origin, so a short one drawn
  // first disappears completely under a longer one lying along it. That is
  // exactly the `v` and `2v` case. Reversed, `v` reads as the first stretch of
  // `2v`, which is what the step is claiming.
  const stacked = drawn.map((d, i) => ({ d, i })).sort((a, b) => b.d.len - a.d.len);

  // Labels are laid out together so each one can be pushed clear of the last.
  // Points first: their labels are smaller and sit closest to their mark, so
  // an arrow's label is the one that should give way.
  const pointLabels = points.flatMap((p, i) => {
    if (!p.label) return [];
    const [cx, cy] = at(pair(dots, i, p.at));
    return [place(p.label, C.neutral, 13, cx, cy - 11, true)];
  });
  const vectorLabels = drawn.flatMap((d) => {
    if (!d.vec.label) return [];
    return [
      place(
        d.vec.label,
        d.colour,
        15,
        d.tip[0],
        d.tip[1] + (d.tip[1] <= d.tail[1] ? -10 : 18),
        d.tip[0] >= d.tail[0],
      ),
    ];
  });
  // The readout strip owns the bottom band whether or not it is showing
  // anything, so a label never has to move when the reader reaches an arrow.
  const strip: Box = {
    text: "",
    colour: "",
    size: 0,
    left: GAP,
    top: H - 36,
    w: W - GAP * 2,
    h: 26,
  };
  const boxes = settle(
    [...pointLabels, ...vectorLabels],
    [
      strip,
      ...points.map((p, i) => tipGuard(at(pair(dots, i, p.at)))),
      ...drawn.map((d) => tipGuard(d.tip)),
    ],
  );
  // `settle` keeps order, so the point labels are the head of the list and the
  // vector labels the tail, each lining up with the marks that carry one.
  const withLabel = drawn.map((d, i) => ({ d, i })).filter(({ d }) => d.vec.label);
  const withPointLabel = points
    .map((p, i) => (p.label ? drawn.length + i : -1))
    .filter((i) => i >= 0);
  // Shortest last, so it is on top: a hit area is a fat stroke along the
  // shaft, and `v`'s lies entirely inside `2v`'s. Ordered the other way the
  // short arrow is unreachable by pointer however carefully you aim.
  const touchable = drawn
    .map((d, i) => ({ d, i }))
    .filter(({ d }) => d.len > 4 || d.vec.label)
    .sort((a, b) => b.d.len - a.d.len);
  // Dots share one index space with the arrows, continuing after them, so a
  // scene made only of a cloud of points answers the reader too.
  const marks = points.map((p, i) => ({
    p,
    i: drawn.length + i,
    at: at(pair(dots, i, p.at)),
  }));
  const dimmed = (i: number) => active !== null && active !== i;
  const reading =
    active === null
      ? null
      : active < drawn.length
        ? {
            text: readout(drawn[active]!.vec, state.matrix ?? IDENTITY),
            colour: drawn[active]!.colour,
          }
        : {
            text: pointReadout(points[active - drawn.length]!),
            colour: C.neutral,
          };

  return (
    <svg {...svgProps}>
      <SceneDefs />
      <defs>
        {gradients}
        {/* Only ghosts carry a marker, and a ghost is always muted, so the
            head can take that colour directly. `currentColor` inside a marker
            resolves against the marker, not against whatever referenced it. */}
        <marker
          id="nl-pl-head"
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill={C.muted} />
        </marker>
        {/* The sheet is lit from where the reader is: brightest at the origin,
            falling away towards the edges of the frame. */}
        <radialGradient id="nl-pl-pool" cx="0.5" cy="0.5" r="0.62">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.07" />
          <stop offset="60%" stopColor="currentColor" stopOpacity="0.028" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        {/* A span that covers everything: a pane with no edge in frame. */}
        <radialGradient id="nl-pl-pane" cx="0.5" cy="0.5" r="0.68">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.11" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.025" />
        </radialGradient>
        <pattern
          id="nl-pl-hatch"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="1" opacity="0.45" />
        </pattern>
      </defs>

      <rect x="0" y="0" width={W} height={H} fill="url(#nl-pl-pool)" />

      <g>{lines}</g>

      {/* Span of one vector is a line in the sheet; of two, the whole plane. */}
      {spanOf.length === 1 && (
        <Groove
          a={at(scaled(pair(spans, 0, spanOf[0]!), -range * 2))}
          b={at(scaled(pair(spans, 0, spanOf[0]!), range * 2))}
          dash="6 5"
          opacity={0.58}
        />
      )}
      {spanOf.length > 1 && (
        <g>
          <rect x="0" y="0" width={W} height={H} fill="url(#nl-pl-pane)" />
          <rect x="0" y="0" width={W} height={H} fill="url(#nl-pl-hatch)" opacity="0.06" />
        </g>
      )}

      {/* The image of the unit square: its area is the determinant. */}
      {state.unitSquare && <Tile corners={square} det={det} />}

      {eigenOf.map((v, i) => (
        <Groove
          key={`eig${i}`}
          a={at(scaled(pair(eigens, i, v), -range * 2), false)}
          b={at(scaled(pair(eigens, i, v), range * 2), false)}
          dash="7 4"
          opacity={0.62}
        />
      ))}

      {marks.map(({ at: [cx, cy], i }) => (
        <g key={`pt${i}`}>
          <Contact cx={cx} cy={cy + 5} rx={5.4} />
          <Node3D cx={cx} cy={cy} r={6} active={active === i} dim={dimmed(i)} />
        </g>
      ))}

      {state.projection && (
        <Projection
          of={pair(proj, 0, state.projection.of)}
          onto={pair(proj, 1, state.projection.onto)}
          at={at}
          colour={shadowOf(drawn, state.projection.of)}
        />
      )}

      {stacked.map(({ d, i }) => (
        <ArrowBody key={`arr${i}`} drawn={d} dim={dimmed(i)} active={active === i} />
      ))}

      {/* Labels last, so nothing can be drawn over one. */}
      <g>
        {boxes.slice(0, pointLabels.length).map((box, i) => (
          <Tag key={`ptl${i}`} box={box} dim={dimmed(withPointLabel[i] ?? -1)} />
        ))}
        {boxes.slice(pointLabels.length).map((box, i) => (
          <Tag key={`lbl${i}`} box={box} dim={dimmed(withLabel[i]?.i ?? -1)} />
        ))}
      </g>

      {(touchable.length > 0 || marks.length > 0) && <Strip reading={reading} />}

      {/* The reader's handles. Transparent and last, so they take the pointer
          without covering anything, and wide enough that a thin basis arrow is
          not a two-pixel target. */}
      <g>
        {touchable.map(({ d, i }) => (
          <g
            key={`hit${i}`}
            tabIndex={0}
            aria-label={readout(d.vec, state.matrix ?? IDENTITY)}
            style={{ outline: "none" }}
            onPointerEnter={() => setActive(i)}
            onPointerLeave={() => leave(i)}
            onFocus={() => setActive(i)}
            onBlur={() => leave(i)}
          >
            <line
              x1={d.tail[0]}
              y1={d.tail[1]}
              x2={d.tip[0]}
              y2={d.tip[1]}
              stroke="transparent"
              strokeWidth="26"
              strokeLinecap="round"
              pointerEvents="all"
            />
            <circle cx={d.tip[0]} cy={d.tip[1]} r="14" fill="transparent" pointerEvents="all" />
          </g>
        ))}
        {marks.map(({ p, i, at: [cx, cy] }) => (
          <g
            key={`hitp${i}`}
            tabIndex={0}
            aria-label={pointReadout(p)}
            style={{ outline: "none" }}
            onPointerEnter={() => setActive(i)}
            onPointerLeave={() => leave(i)}
            onFocus={() => setActive(i)}
            onBlur={() => leave(i)}
          >
            <circle cx={cx} cy={cy} r="15" fill="transparent" pointerEvents="all" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/**
 * The readout along the bottom of the frame.
 *
 * It is rendered whether or not an arrow is active, and inside the same fixed
 * viewBox as everything else, so reaching an arrow cannot move anything on the
 * page. Idle, it says how to use the figure, because an interactive diagram
 * that looks exactly like a static one gets treated as a static one.
 */
function Strip({ reading }: { reading: { text: string; colour: string } | null }) {
  const idle = !reading;
  const text = reading ? reading.text : "hover or tab a mark for its numbers";
  const size = idle ? 11 : 13;
  return (
    <g>
      <rect
        x={14}
        y={H - 34}
        width={text.length * size * ADVANCE + 16}
        height={24}
        rx="3.5"
        fill={PLATE}
        opacity={idle ? 0 : 0.94}
      />
      <text
        x={22}
        y={H - 17}
        fontFamily={MONO}
        fontSize={size}
        fill={reading ? reading.colour : C.muted}
        opacity={idle ? 0.75 : 1}
      >
        {text}
      </text>
    </g>
  );
}

/**
 * A line that belongs to the plane rather than sitting on it — a span, an
 * eigenline. It reads as a groove cut into the sheet: a soft widening of the
 * surface either side of a crisp dashed centre.
 */
function Groove({ a, b, dash, opacity }: { a: Pt; b: Pt; dash: string; opacity: number }) {
  const common = { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: "currentColor" };
  return (
    <g>
      <line {...common} strokeWidth="11" opacity="0.042" />
      <line {...common} strokeWidth="4.5" opacity="0.055" />
      <line {...common} strokeWidth="1.2" strokeDasharray={dash} opacity={opacity} />
    </g>
  );
}

/**
 * The image of the unit square, as a physical tile lying on the sheet: a lit
 * top face, a bevelled rim and a contact shadow. When the determinant is zero
 * there is no area left, so it collapses honestly to a bare segment.
 */
function Tile({ corners, det }: { corners: Pt[]; det: number }) {
  const points = corners.map((c) => c.join(",")).join(" ");

  if (Math.abs(det) < 0.015) {
    // Everything has landed on one line: draw the segment it became, which is
    // the pair of corners that ended up furthest apart.
    let a = corners[0]!;
    let b = corners[0]!;
    let best = -1;
    for (const p of corners) {
      for (const q of corners) {
        const d = Math.hypot(p[0] - q[0], p[1] - q[1]);
        if (d > best) {
          best = d;
          a = p;
          b = q;
        }
      }
    }
    return (
      <g>
        <line
          x1={a[0]}
          y1={a[1]}
          x2={b[0]}
          y2={b[1]}
          stroke="currentColor"
          strokeWidth="9"
          opacity="0.09"
        />
        <line
          x1={a[0]}
          y1={a[1]}
          x2={b[0]}
          y2={b[1]}
          stroke="currentColor"
          strokeWidth="3"
          opacity="0.8"
          strokeLinecap="round"
        />
      </g>
    );
  }

  // The bevel: the same quad pulled in towards its own centre.
  const cx = corners.reduce((s, c) => s + c[0], 0) / corners.length;
  const cy = corners.reduce((s, c) => s + c[1], 0) / corners.length;
  const inset = corners
    .map((c) => [cx + (c[0] - cx) * 0.88, cy + (c[1] - cy) * 0.88].join(","))
    .join(" ");

  return (
    <g filter={FX.lift}>
      <polygon
        points={points}
        fill={FILL.face}
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <polygon points={inset} fill="currentColor" fillOpacity="0.09" stroke="none" />
    </g>
  );
}

/**
 * A vector's solid, without its label: a tapered shape with a lit silhouette
 * edge, lifted off the sheet on a shadow. The five kinds are ordered by
 * weight — ghost, basis, secondary, primary, result — and the result is the
 * only one with a full outline, so the basis vectors and the answer stay
 * tellable apart even where they share a colour.
 *
 * `color` on the group is what carries the role: every `currentColor` inside
 * resolves against it, so one attribute tints body, lit edge and shadow
 * together, and the sheet underneath keeps the page's own colour.
 *
 * `active` is the reader's pointer or focus, and it is the only state here: a
 * soft rail of the arrow's own colour behind it. `dim` is every other arrow
 * while one is active. Neither moves anything.
 */
function ArrowBody({ drawn, dim, active }: { drawn: Drawn; dim: boolean; active: boolean }) {
  const { vec, colour, tail, tip, len } = drawn;
  const kind = vec.kind ?? "primary";
  const [ox, oy] = tail;
  const [x, y] = tip;
  if (len <= 4) return null;

  const rail = active && (
    <line
      x1={ox}
      y1={oy}
      x2={x}
      y2={y}
      stroke={colour}
      strokeWidth="16"
      strokeLinecap="round"
      opacity="0.22"
    />
  );

  // A ghost is not a solid: it is a position the figure is remembering, so it
  // stays an outline. Several lessons call these "the dashed arrow".
  if (kind === "ghost") {
    return (
      <g opacity={dim ? 0.3 : 1}>
        {rail}
        <line
          x1={ox}
          y1={oy}
          x2={x}
          y2={y}
          stroke={colour}
          strokeWidth="1.5"
          strokeDasharray="4 4"
          markerEnd="url(#nl-pl-head)"
        />
      </g>
    );
  }

  const s = SOLID[kind];
  const ux = (x - ox) / len;
  const uy = (y - oy) / len;
  // Screen-space normal, and the side of it the light falls on.
  const sign = -uy * LIGHT[0] + ux * LIGHT[1] > 0 ? 1 : -1;
  const nx = -uy * sign;
  const ny = ux * sign;

  const hl = Math.min(s.hl, len * 0.55);
  const hw = Math.min(s.hw, hl * 0.62);
  const w1 = Math.min(s.w1, hw * 0.62);
  const w0 = Math.min(s.w0, hw * 0.8);
  const bx = x - ux * hl;
  const by = y - uy * hl;

  const p = (px0: number, py0: number, off: number): string =>
    `${px0 + nx * off},${py0 + ny * off}`;
  const body = [
    `M ${p(ox, oy, w0)}`,
    `L ${p(bx, by, w1)}`,
    `L ${p(bx, by, hw)}`,
    `L ${x},${y}`,
    `L ${p(bx, by, -hw)}`,
    `L ${p(bx, by, -w1)}`,
    `L ${p(ox, oy, -w0)}`,
    "Z",
  ].join(" ");
  // The lit side of the silhouette, head included.
  const litEdge = [
    `M ${p(ox, oy, w0)}`,
    `L ${p(bx, by, w1)}`,
    `L ${p(bx, by, hw)}`,
    `L ${x},${y}`,
  ].join(" ");

  return (
    <g opacity={dim ? s.group * 0.3 : s.group} style={{ color: colour }}>
      {rail}
      <g filter={FX.lift}>
        <path
          d={body}
          fill="currentColor"
          fillOpacity={s.body}
          stroke={s.outline ? "currentColor" : "none"}
          strokeOpacity={s.outline}
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </g>
      <path
        d={litEdge}
        fill="none"
        stroke="currentColor"
        strokeOpacity={s.edge}
        strokeWidth="1.15"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </g>
  );
}

/**
 * The perpendicular dropped from `of` onto the line through `onto`. The drop
 * stays a dashed construction line — the lessons call it that by name — and
 * the foot is a sphere resting where it lands.
 *
 * The drop takes the colour of the vector it falls from, which says whose
 * shadow this is and keeps it from reading as another dashed ghost arrow. The
 * foot stays ordinary geometry: it is a place on the plane, not a vector.
 */
function Projection({
  of,
  onto,
  at,
  colour,
}: {
  of: Vec;
  onto: Vec;
  at: (v: Vec, t?: boolean) => Pt;
  colour: string;
}) {
  const dot = of[0] * onto[0] + of[1] * onto[1];
  const normSq = onto[0] * onto[0] + onto[1] * onto[1] || 1;
  const k = dot / normSq;
  const foot: Vec = [onto[0] * k, onto[1] * k];
  const [fx, fy] = at(foot);
  const [vx, vy] = at(of);
  const [lx, ly] = at(onto);
  const [ox, oy] = at([0, 0]);

  // The right-angle mark, built from the two directions meeting at the foot.
  const alen = Math.hypot(lx - ox, ly - oy) || 1;
  const blen = Math.hypot(vx - fx, vy - fy) || 1;
  const ax = ((lx - ox) / alen) * 9;
  const ay = ((ly - oy) / alen) * 9;
  const bx = ((vx - fx) / blen) * 9;
  const by = ((vy - fy) / blen) * 9;

  return (
    <g>
      <line
        x1={vx}
        y1={vy}
        x2={fx}
        y2={fy}
        stroke={colour}
        strokeWidth="1.3"
        strokeDasharray="4 4"
        opacity="0.75"
      />
      {blen > 14 && (
        <path
          d={`M ${fx + ax},${fy + ay} L ${fx + ax + bx},${fy + ay + by} L ${fx + bx},${fy + by}`}
          fill="none"
          stroke={colour}
          strokeWidth="1"
          opacity="0.6"
        />
      )}
      <Contact cx={fx} cy={fy + 4} rx={4.4} />
      <Node3D cx={fx} cy={fy} r={5} active />
    </g>
  );
}
