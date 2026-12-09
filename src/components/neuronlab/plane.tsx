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
 * Shading comes from `currentColor` through opacity only, following the house
 * convention from depth.tsx: a lit face is MORE opaque, a face turned away is
 * less. That inverts correctly between the light and dark themes, which a
 * baked-in colour would not.
 */

import { useEffect, useId, useRef, useState } from "react";
import { Contact, FILL, FX, Node3D, SceneDefs } from "@/components/neuronlab/depth";
import { H, MONO, svgProps, W } from "@/components/neuronlab/frame";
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

/** Visual weight of each kind of vector, lightest first. `ghost` is not a
 *  solid at all: it is the only kind drawn as an outline. */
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
  basis: { w0: 2, w1: 1.3, hw: 4.6, hl: 13, body: 0.6, edge: 0.95, outline: 0, group: 0.95 },
  secondary: {
    w0: 2.5,
    w1: 1.6,
    hw: 5.2,
    hl: 14.5,
    body: 0.46,
    edge: 0.82,
    outline: 0,
    group: 0.9,
  },
  primary: { w0: 3.1, w1: 2, hw: 6.2, hl: 16, body: 0.62, edge: 1, outline: 0, group: 1 },
  result: { w0: 3.6, w1: 2.4, hw: 7, hl: 17.5, body: 0.74, edge: 1, outline: 0.95, group: 1 },
};

export function Plane({ state }: { state: PlaneScene }) {
  const range = state.range ?? 5;
  const unit = Math.min(W, H) / (range * 2 + 1.2);
  const matrix = useEasedMatrix(state.matrix ?? IDENTITY);
  // Grid gradients carry the line's own screen coordinates, so their ids have
  // to be unique per mounted figure.
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");

  // maths coords -> svg coords
  const px = ([x, y]: Vec): Pt => [W / 2 + x * unit, H / 2 - y * unit];
  const at = (v: Vec, transform = true): Pt => px(transform ? apply(matrix, v) : v);

  const gridMode = state.grid ?? "on";
  const gradients: React.ReactElement[] = [];
  const lines: React.ReactElement[] = [];

  if (gridMode !== "off") {
    const faint = gridMode === "faint";
    for (let k = -range; k <= range; k++) {
      const axis = k === 0;
      // A linear map keeps lines straight, so each grid line is still two
      // transformed endpoints. The gradient along it does the receding.
      const ends: [Vec, Vec][] = [
        [
          [k, -range],
          [k, range],
        ],
        [
          [-range, k],
          [range, k],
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

  return (
    <svg {...svgProps}>
      <SceneDefs />
      <defs>
        {gradients}
        <marker
          id="nl-pl-head"
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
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
      {state.span?.length === 1 && (
        <Groove
          a={at([state.span[0]![0] * -range * 2, state.span[0]![1] * -range * 2])}
          b={at([state.span[0]![0] * range * 2, state.span[0]![1] * range * 2])}
          dash="6 5"
          opacity={0.58}
        />
      )}
      {state.span && state.span.length > 1 && (
        <g>
          <rect x="0" y="0" width={W} height={H} fill="url(#nl-pl-pane)" />
          <rect x="0" y="0" width={W} height={H} fill="url(#nl-pl-hatch)" opacity="0.06" />
        </g>
      )}

      {/* The image of the unit square: its area is the determinant. */}
      {state.unitSquare && <Tile corners={square} det={det} />}

      {state.eigenLines?.map((v, i) => (
        <Groove
          key={`eig${i}`}
          a={at([v[0] * -range * 2, v[1] * -range * 2], false)}
          b={at([v[0] * range * 2, v[1] * range * 2], false)}
          dash="7 4"
          opacity={0.62}
        />
      ))}

      {state.points?.map((p, i) => {
        const [cx, cy] = at(p.at);
        return (
          <g key={`pt${i}`}>
            <Contact cx={cx} cy={cy + 5} rx={5.4} />
            <Node3D cx={cx} cy={cy} r={6} />
            {p.label && (
              <text
                x={cx + 12}
                y={cy - 11}
                fontFamily={MONO}
                fontSize="13"
                fill="currentColor"
                opacity="0.75"
              >
                {p.label}
              </text>
            )}
          </g>
        );
      })}

      {state.projection && <Projection {...state.projection} at={at} />}

      {state.vectors?.map((vec, i) => (
        <Arrow key={`${vec.label ?? "v"}${i}`} vec={vec} at={at} />
      ))}
    </svg>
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
 * A vector: a tapered solid with a lit silhouette edge, lifted off the sheet
 * on a shadow. The five kinds are ordered by weight — ghost, basis, secondary,
 * primary, result — and the result is the only one with a full outline, so the
 * basis vectors and the answer stay tellable apart at a glance.
 */
function Arrow({ vec, at }: { vec: PlaneVector; at: (v: Vec, t?: boolean) => Pt }) {
  const kind = vec.kind ?? "primary";
  const [ox, oy] = at([0, 0], vec.transform ?? true);
  const [x, y] = at(vec.v, vec.transform ?? true);
  const len = Math.hypot(x - ox, y - oy);
  const visible = len > 4;

  const label = vec.label && (
    <text
      x={x + (x >= ox ? 12 : -12)}
      y={y + (y <= oy ? -10 : 18)}
      textAnchor={x >= ox ? "start" : "end"}
      fontFamily={MONO}
      fontSize="15"
      fill="currentColor"
    >
      {vec.label}
    </text>
  );

  // A ghost is not a solid: it is a position the figure is remembering, so it
  // stays an outline. Several lessons call these "the dashed arrow".
  if (kind === "ghost") {
    return (
      <g opacity="0.44">
        {visible && (
          <line
            x1={ox}
            y1={oy}
            x2={x}
            y2={y}
            stroke="currentColor"
            strokeWidth="1.25"
            strokeDasharray="4 4"
            markerEnd="url(#nl-pl-head)"
          />
        )}
        {label}
      </g>
    );
  }

  const s = SOLID[kind];
  if (!visible) return <g opacity={s.group}>{label}</g>;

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
    <g opacity={s.group}>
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
      {label}
    </g>
  );
}

/**
 * The perpendicular dropped from `of` onto the line through `onto`. The drop
 * stays a dashed construction line — the lessons call it that by name — and
 * the foot is a sphere resting where it lands.
 */
function Projection({ of, onto, at }: { of: Vec; onto: Vec; at: (v: Vec, t?: boolean) => Pt }) {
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
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 4"
        opacity="0.6"
      />
      {blen > 14 && (
        <path
          d={`M ${fx + ax},${fy + ay} L ${fx + ax + bx},${fy + ay + by} L ${fx + bx},${fy + by}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.45"
        />
      )}
      <Contact cx={fx} cy={fy + 4} rx={4.4} />
      <Node3D cx={fx} cy={fy} r={5} active />
    </g>
  );
}
