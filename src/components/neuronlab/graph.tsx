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
 */

import { Box3D, Card3D, DEPTH, FILL, Node3D, SceneDefs, SKEW } from "@/components/neuronlab/depth";
import { H, MONO, PAD, svgProps, W } from "@/components/neuronlab/frame";
import type { GraphScene } from "@/data/neuronlab/types";

/** Advance width of the mono font, as a fraction of the font size. */
const CH = 0.6;

/** The figure's own backdrop, for knocking the curve out of what's behind it. */
const BACKDROP = "var(--color-card)";

/** Screen offset for `d` units of extrusion, along the shared light direction. */
const skew = (d: number) => ({ dx: (SKEW.dx / DEPTH) * d, dy: (SKEW.dy / DEPTH) * d });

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
 * A readout resting on the figure: a card lifted off the plane with the number
 * on it. The card is backed with the figure's own backdrop before the lit face
 * goes on, so the contrast between text and card is the same whichever way the
 * theme is pointing — a bare translucent face would leave dark text on a dark
 * wash in one of them.
 */
function Plaque({
  x,
  y,
  text,
  size = 14,
  align = "left",
}: {
  /** The anchor the card is placed beside, before clamping into the frame. */
  x: number;
  /** Baseline the card sits above. */
  y: number;
  text: string;
  size?: number;
  /** Which side of `x` the card sits on. */
  align?: "left" | "right";
}) {
  const w = text.length * size * CH + 16;
  const h = size + 13;
  const left = Math.min(Math.max(align === "left" ? x : x - w, 6), W - 6 - w);
  const top = Math.min(Math.max(y - h, 6), H - 6 - h);
  return (
    <g>
      <rect x={left} y={top} width={w} height={h} rx="2" fill={BACKDROP} />
      <Card3D x={left} y={top} w={w} h={h} emphasis />
      <text
        x={left + 8}
        y={top + h / 2 + size * 0.36}
        fontFamily={MONO}
        fontSize={size}
        fill="currentColor"
      >
        {text}
      </text>
    </g>
  );
}

/**
 * A small label beside a data point. It gets a knockout halo rather than a
 * card: a card here would be larger than the thing it names and would sit on
 * top of the curve it is pointing at.
 */
function Tag({ x, y, text }: { x: number; y: number; text: string }) {
  const size = 13;
  const left = Math.min(Math.max(x, 4), W - 6 - text.length * size * CH);
  const top = Math.min(Math.max(y, PAD * 0.4), H - 10);
  return (
    <text
      x={left}
      y={top}
      fontFamily={MONO}
      fontSize={size}
      fill="currentColor"
      stroke={BACKDROP}
      strokeWidth="4"
      strokeLinejoin="round"
      paintOrder="stroke"
    >
      {text}
    </text>
  );
}

export function Graph({ scene }: { scene: GraphScene }) {
  const [x0, x1] = scene.domain ?? [-4, 4];
  const samples = 240;
  const ys: number[] = [];
  for (let i = 0; i <= samples; i++) {
    const v = scene.f(x0 + ((x1 - x0) * i) / samples);
    if (Number.isFinite(v)) ys.push(v);
  }
  const [y0, y1] = scene.yRange ?? [Math.min(...ys, 0) - 0.5, Math.max(...ys, 0) + 0.5];

  const sx = (x: number) => PAD + ((x - x0) / (x1 - x0)) * (W - PAD * 2);
  const sy = (y: number) => H - PAD - ((y - y0) / (y1 - y0)) * (H - PAD * 2);

  /**
   * The pen lifts on every non-finite sample. The machine-learning track draws
   * its scatters by passing an `f` that is a real number only at the measured
   * x values and NaN everywhere else: the curve then draws nothing while
   * `points` still land on the data. Do not "fix" this by skipping the gap.
   */
  const path = (fn: (x: number) => number) => {
    const parts: string[] = [];
    let pen = false;
    for (let i = 0; i <= samples; i++) {
      const x = x0 + ((x1 - x0) * i) / samples;
      const y = fn(x);
      if (!Number.isFinite(y) || y < y0 - 20 || y > y1 + 20) {
        pen = false;
        continue;
      }
      parts.push(`${pen ? "L" : "M"}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
      pen = true;
    }
    return parts.join(" ");
  };

  /** A curve: knocked out of the backdrop, given an extruded rim, then drawn. */
  const curve = (d: string, { dashed = false }: { dashed?: boolean } = {}) => {
    if (!d) return null;
    const rim = skew(dashed ? 2.5 : 3);
    return (
      <g>
        <path
          d={d}
          fill="none"
          stroke={BACKDROP}
          strokeWidth={dashed ? 5 : 6.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth={dashed ? 1 : 1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={dashed ? 0.18 : 0.34}
          strokeDasharray={dashed ? "5 4" : undefined}
          transform={`translate(${rim.dx.toFixed(2)} ${rim.dy.toFixed(2)})`}
        />
        <path
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth={dashed ? 1.3 : 2.1}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={dashed ? 0.5 : 1}
          strokeDasharray={dashed ? "5 4" : undefined}
        />
      </g>
    );
  };

  /** A straight overlay — secant or tangent — read over whatever is beneath. */
  const ruler = (
    x1p: number,
    y1p: number,
    x2p: number,
    y2p: number,
    { dashed = false }: { dashed?: boolean } = {},
  ) => (
    <g>
      <line x1={x1p} y1={y1p} x2={x2p} y2={y2p} stroke={BACKDROP} strokeWidth="5" />
      <line
        x1={x1p}
        y1={y1p}
        x2={x2p}
        y2={y2p}
        stroke="currentColor"
        strokeWidth={dashed ? 1.4 : 1.5}
        strokeDasharray={dashed ? "6 4" : undefined}
        opacity={dashed ? 0.85 : 0.9}
      />
    </g>
  );

  /**
   * Riemann blocks. The extrusion shrinks with the block, so fifty of them
   * stay fifty readable blocks instead of turning into one grey smear, and the
   * outlines drop away once there are too many to hold a 1px line each.
   */
  const rects: React.ReactElement[] = [];
  if (scene.rects) {
    const { from, to, count } = scene.rects;
    const w = (to - from) / count;
    const pxW = Math.abs(sx(from + w) - sx(from));
    const gap = pxW > 26 ? 1 : 0.6;
    const depth = Math.max(2.5, Math.min(DEPTH, pxW * 0.5));
    const outline = count <= 16;
    for (let i = 0; i < count; i++) {
      const left = from + i * w;
      const h = scene.f(left + w / 2);
      if (!Number.isFinite(h)) continue;
      rects.push(
        <Box3D
          key={i}
          x={sx(left)}
          y={sy(Math.max(h, 0))}
          w={Math.max(0, sx(left + w) - sx(left) - gap)}
          h={Math.abs(sy(h) - sy(0))}
          depth={depth}
          outline={outline}
        />,
      );
    }
  }

  let areaPath = "";
  if (scene.area) {
    const [a, b] = scene.area;
    const pts: string[] = [`M${sx(a)},${sy(0)}`];
    for (let i = 0; i <= 120; i++) {
      const x = a + ((b - a) * i) / 120;
      pts.push(`L${sx(x)},${sy(scene.f(x))}`);
    }
    pts.push(`L${sx(b)},${sy(0)}`, "Z");
    areaPath = pts.join(" ");
  }
  const slab = skew(7);

  const tangent = scene.tangentAt;
  const h = 0.0005;

  const axisY = sy(0);
  const axisX = sx(0);
  const rail = skew(5);

  return (
    <svg {...svgProps}>
      <SceneDefs />

      {/* The floor. Faint enough that the curve always wins. */}
      <g stroke="currentColor" strokeWidth="1" opacity="0.1">
        {ticks(x0, x1, gridStep(x1 - x0)).map((t) => (
          <line key={`gx${t}`} x1={sx(t)} y1={PAD} x2={sx(t)} y2={H - PAD} />
        ))}
        {ticks(y0, y1, gridStep(y1 - y0)).map((t) => (
          <line key={`gy${t}`} x1={PAD} y1={sy(t)} x2={W - PAD} y2={sy(t)} />
        ))}
      </g>

      {/* The area under the curve: a slab with thickness, not a hatched patch.
          The back copy, offset along the light direction, is the rim of the
          solid; the front face fades out towards the baseline. */}
      {areaPath && (
        <g>
          <path
            d={areaPath}
            fill={FILL.side}
            transform={`translate(${slab.dx.toFixed(2)} ${slab.dy.toFixed(2)})`}
          />
          <path d={areaPath} fill={FILL.sheet} />
          <path
            d={areaPath}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.35"
            strokeLinejoin="round"
          />
        </g>
      )}

      {rects}

      {/* The axes are ledges: a lit top face, then the crisp front edge. */}
      <g>
        <polygon
          points={`${PAD},${axisY} ${PAD + rail.dx},${axisY + rail.dy} ${W - PAD + rail.dx},${axisY + rail.dy} ${W - PAD},${axisY}`}
          fill={FILL.top}
          opacity="0.6"
        />
        <polygon
          points={`${axisX},${PAD} ${axisX + rail.dx},${PAD + rail.dy} ${axisX + rail.dx},${H - PAD + rail.dy} ${axisX},${H - PAD}`}
          fill={FILL.side}
          opacity="0.9"
        />
        <line
          x1={PAD}
          y1={axisY}
          x2={W - PAD}
          y2={axisY}
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.8"
        />
        <line
          x1={axisX}
          y1={PAD}
          x2={axisX}
          y2={H - PAD}
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.8"
        />
      </g>

      {scene.g && curve(path(scene.g), { dashed: true })}
      {curve(path(scene.f))}

      {scene.secant &&
        ruler(
          sx(scene.secant[0]),
          sy(scene.f(scene.secant[0])),
          sx(scene.secant[1]),
          sy(scene.f(scene.secant[1])),
          { dashed: true },
        )}

      {tangent !== undefined &&
        (() => {
          const slope = (scene.f(tangent + h) - scene.f(tangent - h)) / (2 * h);
          const y = scene.f(tangent);
          const dx = (x1 - x0) / 3;
          return (
            <g>
              {ruler(sx(tangent - dx), sy(y - slope * dx), sx(tangent + dx), sy(y + slope * dx))}
              <Node3D cx={sx(tangent)} cy={sy(y)} r={6} active />
              {/* The readout goes on the side the curve is leaving, so it
                  never sits on top of the line it is describing. */}
              <Plaque
                x={sx(tangent) + (slope > 0 ? -16 : 16)}
                y={sy(y) - 18}
                text={`slope ${slope.toFixed(2)}`}
                align={slope > 0 ? "right" : "left"}
              />
            </g>
          );
        })()}

      {scene.points?.map((p, i) => {
        const y = scene.f(p.x);
        if (!Number.isFinite(y)) return null;
        return (
          <g key={i}>
            <Node3D cx={sx(p.x)} cy={sy(y)} r={5} />
            {p.label && <Tag x={sx(p.x) + 11} y={sy(y) - 11} text={p.label} />}
          </g>
        );
      })}

      {scene.xLabel && (
        <text
          x={W - PAD}
          y={axisY + 24}
          textAnchor="end"
          fontFamily={MONO}
          fontSize="13"
          fill="currentColor"
          opacity="0.7"
        >
          {scene.xLabel}
        </text>
      )}
      {scene.yLabel && (
        <text
          x={axisX + 10}
          y={PAD - 10}
          fontFamily={MONO}
          fontSize="13"
          fill="currentColor"
          opacity="0.7"
        >
          {scene.yLabel}
        </text>
      )}
    </svg>
  );
}
