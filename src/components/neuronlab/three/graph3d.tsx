import { useMemo, useRef, useState } from "react";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { useEased } from "@/components/neuronlab/ease";
import { C, PLATE } from "@/components/neuronlab/palette";
import { Stage, solid, usePalette, type Label } from "@/components/neuronlab/three/stage";
import type { GraphScene } from "@/data/neuronlab/types";

/**
 * A function plot as a shallow solid. The plot plane stands up as a back wall
 * and everything with area comes forward off it, toward the reader.
 *
 * What depth is worth here is narrow, and worth saying plainly. A function of
 * one variable is a 2D object: the curve gains nothing from a third axis and
 * is given none. Two things do gain. The area under a curve becomes a slab
 * with a visible side, which is what an integral is. A Riemann block becomes a
 * box with space behind it, so fifty of them stay fifty objects instead of
 * collapsing into one grey wash. Every other graph step is the flat figure
 * seen at an angle, which is the honest way to show a flat thing.
 *
 * The thickness every solid gets is the same number and means nothing. It is
 * material, not data.
 */

/** The plot box in world units. Everything is laid out inside it. */
const SPAN_X = 9.8;
const SPAN_Y = 5.8;

/** Thickness of every solid. Constant on purpose: see the note above. */
const D = 0.92;

const SAMPLES = 220;

/** Below this gap the two ruler points are the same point and the line
 *  through them is the tangent rather than a chord. */
const TOUCHING = 2e-3;

/** What the pointer is resting on, if anything. */
type Hover =
  { k: "curve"; x: number } | { k: "block"; i: number } | { k: "point"; i: number } | null;

export function Graph3D({ scene }: { scene: GraphScene }) {
  const [x0, x1] = scene.domain ?? [-4, 4];
  const [y0, y1] = useMemo(() => yBounds(scene, x0, x1), [scene, x0, x1]);

  /**
   * A new plot box is a new picture, so the figure is rebuilt rather than
   * eased into. Easing a tangent across a change of axes would send it sliding
   * between two positions that are not the same place.
   */
  return <Plot key={`${x0},${x1},${y0},${y1}`} scene={scene} box={[x0, x1, y0, y1]} />;
}

function Plot({ scene, box }: { scene: GraphScene; box: [number, number, number, number] }) {
  const pal = usePalette();
  const [x0, x1, y0, y1] = box;
  const [hover, setHover] = useState<Hover>(null);

  const wx = (x: number) => ((x - x0) / (x1 - x0) - 0.5) * SPAN_X;
  const wy = (y: number) => ((y - y0) / (y1 - y0)) * SPAN_Y;
  const dp = decimals(x1 - x0);
  const dv = decimals(y1 - y0);

  /** Where the x-axis sits, clamped so it stays inside the box when the
   *  range does not contain zero. */
  const axisY = Math.min(Math.max(wy(0), 0), SPAN_Y);
  const hasYAxis = 0 > x0 && 0 < x1;

  /**
   * The ruler is the secant or the tangent, held as the two x values it passes
   * through. Easing those rather than the line's endpoints keeps it a real
   * line through the curve at every moment of the transition: the far point
   * slides along the curve, and when it arrives the chord has become the
   * tangent. That transition is the whole of the derivatives lesson.
   */
  const rulerTarget =
    scene.tangentAt !== undefined
      ? ([scene.tangentAt, scene.tangentAt] as const)
      : scene.secant
        ? ([scene.secant[0], scene.secant[1]] as const)
        : null;

  // A step with no ruler keeps the last pair, so the line fades out where it
  // was instead of travelling to the origin on its way off.
  const held = useRef<[number, number]>([x0, x1]);
  if (rulerTarget) held.current = [rulerTarget[0], rulerTarget[1]];
  const ruler = useEased(held.current);

  const pointTarget = useMemo(() => {
    const xs = scene.points?.map((p) => p.x) ?? [];
    return [...xs, ...xs.map((x) => wy(clamp(scene.f(x), y0, y1)))];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene, y0, y1]);
  const pts = useEased(pointTarget);

  // One array so the length never changes and every appearance is a fade
  // rather than a pop: ruler, area slab, Riemann blocks, second curve.
  const [rulerOn = 0, areaOn = 0, rectsOn = 0, gOn = 0] = useEased([
    rulerTarget ? 1 : 0,
    scene.area ? 1 : 0,
    scene.rects ? 1 : 0,
    scene.g ? 1 : 0,
  ]);

  const curves = useMemo(
    () => tubes(scene.f, x0, x1, y0, y1, 0.058, D / 2),
    [scene, x0, x1, y0, y1],
  );
  /** A fat invisible copy of the curve, so the pointer can catch a 1px line. */
  const grab = useMemo(() => tubes(scene.f, x0, x1, y0, y1, 0.3, D / 2), [scene, x0, x1, y0, y1]);
  const compare = useMemo(
    () => (scene.g ? tubes(scene.g, x0, x1, y0, y1, 0.042, -D / 2 - 0.14) : []),
    [scene, x0, x1, y0, y1],
  );

  /** The area under the curve, extruded into a slab standing on the axis. */
  const slab = useMemo(() => {
    if (!scene.area) return null;
    const [a, b] = scene.area;
    const shape = new THREE.Shape();
    shape.moveTo(wx(a), axisY);
    for (let i = 0; i <= 160; i++) {
      const x = a + ((b - a) * i) / 160;
      const y = scene.f(x);
      shape.lineTo(wx(x), Number.isFinite(y) ? wy(clamp(y, y0, y1)) : axisY);
    }
    shape.lineTo(wx(b), axisY);
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, { depth: D, bevelEnabled: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene, x0, x1, y0, y1, axisY]);

  /**
   * Riemann blocks, each the height the curve has at the middle of its slice.
   * A gap is left between them so the reader can see past the front row: that
   * is the one thing this figure has that the flat one does not.
   */
  const blocks = useMemo(() => {
    if (!scene.rects) return [];
    const { from, to, count } = scene.rects;
    const step = (to - from) / count;
    const w = Math.abs(wx(from + step) - wx(from));
    const out: { x: number; y: number; w: number; h: number; top: number; v: number }[] = [];
    for (let i = 0; i < count; i++) {
      const left = from + i * step;
      const v = scene.f(left + step / 2);
      if (!Number.isFinite(v)) continue;
      const top = wy(clamp(v, y0, y1));
      out.push({
        x: (wx(left) + wx(left + step)) / 2,
        y: (top + axisY) / 2,
        w: Math.max(w - Math.min(0.07, w * 0.14), 0.02),
        h: Math.max(Math.abs(top - axisY), 0.01),
        top,
        v,
      });
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene, x0, x1, y0, y1, axisY]);

  const grid = useMemo(() => gridLines(x0, x1, y0, y1), [x0, x1, y0, y1]);
  const axes = useMemo(() => {
    const v = [-SPAN_X / 2, axisY, 0, SPAN_X / 2, axisY, 0];
    if (hasYAxis) v.push(wx(0), 0, 0, wx(0), SPAN_Y, 0);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
    return g;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [axisY, hasYAxis, x0, x1]);
  const unitBox = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const ball = useMemo(() => new THREE.SphereGeometry(0.13, 20, 14), []);
  // Unit-height, so one geometry serves every residual: the mesh scales it.
  const rod = useMemo(() => new THREE.BoxGeometry(0.055, 1, 0.055), []);

  // The ruler, as a line through the two eased x values, clipped to the box.
  const [ra, rb] = [ruler[0] ?? x0, ruler[1] ?? x1];
  const gap = rb - ra;
  const fa = scene.f(ra);
  const slope = Math.abs(gap) < TOUCHING ? derivative(scene.f, ra) : (scene.f(rb) - fa) / gap;
  /** How far the ruler runs either side of where it touches. Matched to the
   *  flat figure, and widened when the two points it joins are further apart
   *  than that, so a secant always reaches both of them. */
  const reach = Math.max((x1 - x0) / 3, Math.abs(gap) * 1.2);
  const bar =
    Number.isFinite(fa) && Number.isFinite(slope)
      ? clipToBox(wx, wy, x0, x1, ra, fa, slope, y0, y1, reach)
      : null;

  /** The ruler is a third object whenever a comparison curve is already using
   *  the compare colour. */
  const rulerColour = scene.g ? C.third : C.compare;

  /** Where the pointer is resting, as a world position and a line of text. */
  const readout = useMemo(() => {
    if (!hover) return null;
    if (hover.k === "block") {
      const b = blocks[hover.i];
      if (!b) return null;
      return { at: [b.x, b.top, D / 2] as [number, number, number], text: b.v.toFixed(dv) };
    }
    if (hover.k === "point") {
      const p = scene.points?.[hover.i];
      if (!p) return null;
      const v = scene.f(p.x);
      if (!Number.isFinite(v)) return null;
      return {
        at: [wx(p.x), wy(clamp(v, y0, y1)), D / 2] as [number, number, number],
        text: `${p.x.toFixed(dp)}, ${v.toFixed(dv)}`,
      };
    }
    const v = scene.f(hover.x);
    if (!Number.isFinite(v) || v < y0 || v > y1) return null;
    return {
      at: [wx(hover.x), wy(v), D / 2] as [number, number, number],
      text: `${hover.x.toFixed(dp)}, ${v.toFixed(dv)}`,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hover, blocks, scene, y0, y1, dp, dv]);

  /**
   * The labels, each with what the deconflicter needs to keep it off its
   * neighbours: the text's own length, which side of the anchor it sits on,
   * the nudge it would like, and how hard it is to move.
   */
  const { labels, slots } = useMemo(() => {
    const out: Label[] = [];
    const place: Slot[] = [];
    const add = (l: Label, text: string, rank: number, anchor: Slot["anchor"] = "centre") => {
      out.push(l);
      place.push({ chars: text.length, anchor, base: l.offset ?? [0, 0], rank });
    };

    // The axis names are the first to give way: they name the whole figure
    // rather than a point in it, so a reader can find them anywhere. The x one
    // goes under its axis, where marked points never collect, unless the axis
    // is already at the foot of the plot and under it is off the frame.
    if (scene.xLabel) {
      add(
        {
          at: [SPAN_X / 2, axisY, 0],
          text: plate(scene.xLabel, { muted: true, align: "right" }),
          offset: [-6, axisY < 0.4 ? -13 : 15],
        },
        scene.xLabel,
        0,
        "right",
      );
    }
    if (scene.yLabel) {
      add(
        {
          at: [hasYAxis ? wx(0) : -SPAN_X / 2, SPAN_Y, 0],
          text: plate(scene.yLabel, { muted: true, align: "left" }),
          offset: [6, -12],
        },
        scene.yLabel,
        0,
        "left",
      );
    }

    const n = scene.points?.length ?? 0;
    scene.points?.forEach((p, i) => {
      if (!p.label) return;
      const px = pts[i] ?? p.x;
      const v = scene.f(px);
      const py = Number.isFinite(v) ? wy(clamp(v, y0, y1)) : (pts[n + i] ?? axisY);
      add({ at: [wx(px), py, D / 2], text: plate(p.label), offset: [0, -20] }, p.label, 1);
    });

    if (rulerTarget && Number.isFinite(slope)) {
      const py = Number.isFinite(fa) ? wy(clamp(fa, y0, y1)) : axisY;
      const text = `slope ${slope.toFixed(2)}`;
      add(
        {
          at: [wx(ra), py, D / 2],
          // Placed on the side the curve is leaving, so the readout never lands
          // on the line it is describing.
          offset: slope > 0 ? [-48, -22] : [48, -22],
          text: plate(text),
        },
        text,
        2,
      );
    }

    // The pointer readout answers a question the reader is asking right now,
    // so nothing else gets to push it out of the way.
    if (readout) {
      add({ at: readout.at, text: plate(readout.text), offset: [0, -22] }, readout.text, 3);
    }
    return { labels: out, slots: place };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene, pts, ra, fa, slope, axisY, hasYAxis, y0, y1, readout]);

  /** Domain position of a pointer hit, for the readout along the curve. */
  const atPointer = (e: ThreeEvent<PointerEvent>) => {
    const x = clamp(x0 + (e.point.x / SPAN_X + 0.5) * (x1 - x0), x0, x1);
    setHover({ k: "curve", x });
  };

  return (
    <div className="relative">
      <Stage radius={14.1} target={[0, SPAN_Y * 0.47, 0]} labels={labels}>
        <Deconflict labels={labels} slots={slots} />
        {/* The plot plane, stood up behind the figure. The grid belongs to it,
            which is what makes the slab in front read as coming toward you. */}
        <lineSegments geometry={grid} position={[0, 0, -D / 2 - 0.02]}>
          <lineBasicMaterial color={pal.dim} transparent opacity={0.17} />
        </lineSegments>

        {/* A ground for the solids to stand on, and only when there are any.
            A horizontal plate seen from above covers a wide band of whatever
            is behind it, so a figure that is only a curve is better off
            without one. Its depth matches the solids exactly, which keeps the
            curve on its front edge rather than behind it. */}
        {(scene.area || scene.rects) && (
          <mesh position={[0, axisY - 0.03, 0]}>
            <boxGeometry args={[SPAN_X + 0.6, 0.05, D]} />
            <meshStandardMaterial color={pal.bg} roughness={0.95} metalness={0} />
          </mesh>
        )}
        {/* Both axes are drawn on the plot plane with the grid rather than
            built as solids. A lit bar standing in the scene reads as another
            object in the figure; a line reads as an axis. */}
        <lineSegments geometry={axes} position={[0, 0, -D / 2 - 0.01]}>
          <lineBasicMaterial color={pal.dim} transparent opacity={0.65} />
        </lineSegments>

        {slab && areaOn > 0.01 && (
          <mesh
            geometry={slab}
            position={[0, 0, -D / 2]}
            onPointerMove={atPointer}
            onPointerOut={() => setHover(null)}
          >
            {solid(C[scene.role ?? "subject"], { opacity: 0.52 * areaOn })}
          </mesh>
        )}

        {rectsOn > 0.01 &&
          blocks.map((b, i) => (
            <mesh
              key={i}
              geometry={unitBox}
              position={[b.x, b.y, 0]}
              scale={[b.w, b.h, D]}
              onPointerOver={() => setHover({ k: "block", i })}
              onPointerOut={() => setHover(null)}
            >
              {solid(C.compare, settled(rectsOn))}
            </mesh>
          ))}

        {/* The comparison curve sits at the back of the slab's depth, so it is
            read as the thing behind rather than the thing being discussed. */}
        {gOn > 0.01 &&
          compare.map((g, i) => (
            <mesh key={i} geometry={g}>
              {solid(C.compare, settled(gOn))}
            </mesh>
          ))}

        {curves.map((g, i) => (
          <mesh key={i} geometry={g}>
            {solid(C[scene.role ?? "subject"])}
          </mesh>
        ))}
        {grab.map((g, i) => (
          <mesh key={i} geometry={g} onPointerMove={atPointer} onPointerOut={() => setHover(null)}>
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
        ))}

        {bar && rulerOn > 0.01 && (
          <mesh
            position={[bar.cx, bar.cy, D / 2 + 0.14]}
            rotation={[0, 0, bar.angle]}
            scale={[bar.len, 0.062, 0.24]}
            geometry={unitBox}
          >
            {solid(rulerColour, settled(rulerOn))}
          </mesh>
        )}
        {bar && rulerOn > 0.01 && Number.isFinite(fa) && (
          <mesh
            geometry={ball}
            position={[wx(ra), wy(clamp(fa, y0, y1)), D / 2 + 0.16]}
            scale={1.05}
          >
            {solid(rulerColour, settled(rulerOn))}
          </mesh>
        )}

        {/* Residuals, drawn as real rods so the gap has thickness from any
            angle. Same rule as the flat view: green above the line, red
            below, because the step is about the signs as much as the sizes. */}
        {scene.residuals === true &&
          scene.g !== undefined &&
          scene.points?.map((p, i) => {
            const n = scene.points?.length ?? 0;
            const px = pts[i] ?? p.x;
            const v = scene.f(px);
            if (!Number.isFinite(v)) return null;
            const gv = scene.g!(px);
            if (!Number.isFinite(gv)) return null;
            const a = wy(clamp(v, y0, y1));
            const bq = wy(clamp(gv, y0, y1));
            const h = Math.abs(a - bq);
            if (h < 0.001) return null;
            return (
              <mesh
                key={`res${i}`}
                position={[wx(px), (a + bq) / 2, D / 2]}
                scale={[1, h, 1]}
                geometry={rod}
              >
                {solid(v >= gv ? C.good : C.bad, { opacity: 0.8 })}
              </mesh>
            );
          })}

        {/* Data points keep the subject colour when there is no curve to carry
            it — a scatter is the function. Markers on a drawn curve are plain
            positions and stay neutral. */}
        {scene.points?.map((p, i) => {
          const n = scene.points?.length ?? 0;
          const px = pts[i] ?? p.x;
          const v = scene.f(px);
          const py = Number.isFinite(v) ? wy(clamp(v, y0, y1)) : (pts[n + i] ?? axisY);
          return (
            <mesh
              key={i}
              geometry={ball}
              position={[wx(px), py, D / 2 + 0.16]}
              onPointerOver={() => setHover({ k: "point", i })}
              onPointerOut={() => setHover(null)}
            >
              {/* A point that states its role is taken at its word. The 2D
                  graph has honoured this since roles landed; without it here
                  the same dot changes colour when the reader toggles 3D. */}
              {solid(p.role ? C[p.role] : curves.length === 0 ? C.subject : C.neutral)}
            </mesh>
          );
        })}

        {readout && (
          <mesh geometry={ball} position={readout.at} scale={0.78}>
            {solid(C.neutral)}
          </mesh>
        )}
      </Stage>

      {/* Nothing else on the page says the figure can be turned. Absolutely
          positioned so it cannot move the figure when it appears. */}
      {/* Top right, because the y-axis name sits top left and the x-axis name
          bottom right. Absolutely positioned so it cannot move the figure. */}
      <p className="fig-label pointer-events-none absolute right-0 top-0 select-none opacity-45">
        drag to turn · hover to read
      </p>
    </div>
  );
}

/** What the deconflicter knows about one label. */
type Slot = {
  chars: number;
  anchor: "left" | "right" | "centre";
  base: [number, number];
  /** Higher keeps its place; lower gives way. */
  rank: number;
};

/** Mono advance width and line box of the stage's label text, including the
 *  plate's padding, in CSS pixels. */
const GLYPH = 6.63;
const LINE = 19;

/** Where a label is allowed to go when its own place is taken, nearest first. */
const ROWS = [0, -1, 1, -2, 2, -3, 3, -4, 4, -5, 5, -6, 6];
const SIDEWAYS = [0, -72, 72, -144, 144];

/**
 * Keeps two labels from printing on top of each other.
 *
 * It has to run every frame rather than once, because the reader can orbit:
 * two anchors that project a long way apart from the starting pose can land on
 * the same pixel a drag later, and a layout decided at build time would have
 * no idea. Labels are HTML over the canvas and nothing in the scene can cover
 * them, so a collision is never hidden. It is two glyph runs interleaved.
 *
 * The resolved nudge is written back into each label object, which the stage's
 * projector reads on the same frame. That is the one piece of shared mutable
 * state here and it is deliberate: the alternative is a React render on every
 * frame the camera moves.
 *
 * Mounted as the first child of the stage so its frame callback is registered
 * before the projector's, and therefore runs first.
 */
function Deconflict({ labels, slots }: { labels: Label[]; slots: Slot[] }) {
  const { camera, size } = useThree();
  const v = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const order = slots.map((_, i) => i).sort((a, b) => slots[b]!.rank - slots[a]!.rank || a - b);
    const taken: { l: number; r: number; t: number; b: number }[] = [];

    for (const i of order) {
      const label = labels[i];
      const slot = slots[i];
      if (!label || !slot) continue;

      v.set(label.at[0], label.at[1], label.at[2]).project(camera);
      if (v.z > 1) continue;
      const cx = ((v.x + 1) / 2) * size.width;
      const cy = ((-v.y + 1) / 2) * size.height;
      const w = slot.chars * GLYPH + 10;
      const x = cx + slot.base[0];
      const left = slot.anchor === "right" ? x - w : slot.anchor === "left" ? x : x - w / 2;

      // Candidate nudges, nearest to what the label asked for first: up and
      // down a line at a time, then sideways. The first clear one wins; if a
      // crowded figure leaves none clear, the least bad one does, because a
      // label overlapping by a few pixels is still readable and one printed
      // squarely on top of another is not.
      let chosen = slot.base;
      let chosenBox = null as null | { l: number; r: number; t: number; b: number };
      let least = Infinity;
      outer: for (const side of SIDEWAYS) {
        for (const step of ROWS) {
          const ox = slot.base[0] + side;
          const oy = slot.base[1] + step * (LINE + 2);
          const b = {
            l: left + side,
            r: left + side + w,
            t: cy + oy - LINE / 2,
            b: cy + oy + LINE / 2,
          };
          // Anything outside the canvas is cut off by the overlay's clip, so
          // leaving the frame costs more than brushing another label.
          const inside =
            Math.max(0, Math.min(b.r, size.width) - Math.max(b.l, 0)) *
            Math.max(0, Math.min(b.b, size.height) - Math.max(b.t, 0));
          let cost = (w * LINE - inside) * 4;
          for (const o of taken) {
            const ow = Math.min(o.r, b.r) - Math.max(o.l, b.l);
            const oh = Math.min(o.b, b.b) - Math.max(o.t, b.t);
            if (ow > 0 && oh > 0) cost += ow * oh;
          }
          if (cost < least) {
            least = cost;
            chosen = [ox, oy];
            chosenBox = b;
          }
          if (cost === 0) break outer;
        }
      }
      if (chosenBox) taken.push(chosenBox);
      label.offset = chosen;
    }
  });

  return null;
}

/**
 * A label that has to sit over filled geometry gets the card's own colour
 * behind it.
 *
 * In 3D the text is HTML on top of the canvas and nothing in the scene can
 * ever cover it, so a label will land on a bright curve or a shaded slab
 * sooner or later. The plate is the background's own colour, so it shows only
 * where it is needed and is invisible everywhere else.
 */
function plate(text: string, opts: { muted?: boolean; align?: "left" | "right" } = {}) {
  // The stage centres every label on its anchor. Shifting by half the span's
  // own width puts one of its edges there instead, which is what keeps an
  // axis name of any length off the edge of the frame.
  const shift =
    opts.align === "right"
      ? "translateX(-50%)"
      : opts.align === "left"
        ? "translateX(50%)"
        : undefined;
  return (
    <span
      style={{
        background: PLATE,
        padding: "2px 5px",
        display: "inline-block",
        ...(shift ? { transform: shift } : {}),
      }}
      className={opts.muted ? "text-muted-foreground" : undefined}
    >
      {text}
    </span>
  );
}

/** A fade that is finished stops being translucent, so a settled figure is
 *  drawn as solids and never sorts badly against itself. */
function settled(v: number): { opacity?: number } {
  return v > 0.995 ? {} : { opacity: v };
}

function clamp(v: number, lo: number, hi: number) {
  return Math.min(Math.max(v, lo), hi);
}

/** Enough decimals to tell two neighbouring values apart on this axis, and no
 *  more: a likelihood runs to 0.0021 and a latency to 41. */
function decimals(span: number): number {
  if (!Number.isFinite(span) || span <= 0) return 2;
  return Math.max(0, Math.min(6, Math.ceil(-Math.log10(span)) + 2));
}

/** Symmetric difference, matching what the flat figure reports. */
function derivative(f: (x: number) => number, at: number) {
  const h = 5e-4;
  return (f(at + h) - f(at - h)) / (2 * h);
}

function yBounds(scene: GraphScene, x0: number, x1: number): [number, number] {
  if (scene.yRange) return scene.yRange;
  const ys: number[] = [];
  for (let i = 0; i <= SAMPLES; i++) {
    const v = scene.f(x0 + ((x1 - x0) * i) / SAMPLES);
    if (Number.isFinite(v)) ys.push(v);
  }
  return [Math.min(...ys, 0) - 0.5, Math.max(...ys, 0) + 0.5];
}

/**
 * The curve, as one tube per unbroken run of samples.
 *
 * The pen lifts on every non-finite sample and on everything outside the box.
 * Both matter: the machine-learning lessons draw scatters by passing an `f`
 * that is a number only at the measured points, and an interpolating
 * polynomial leaves the top of the frame and would otherwise keep going into
 * the middle of the room.
 */
function tubes(
  f: (x: number) => number,
  x0: number,
  x1: number,
  y0: number,
  y1: number,
  radius: number,
  z: number,
): THREE.TubeGeometry[] {
  const runs: THREE.Vector3[][] = [];
  let run: THREE.Vector3[] = [];
  for (let i = 0; i <= SAMPLES; i++) {
    const x = x0 + ((x1 - x0) * i) / SAMPLES;
    const y = f(x);
    if (!Number.isFinite(y) || y < y0 || y > y1) {
      if (run.length > 1) runs.push(run);
      run = [];
      continue;
    }
    run.push(
      new THREE.Vector3(((x - x0) / (x1 - x0) - 0.5) * SPAN_X, ((y - y0) / (y1 - y0)) * SPAN_Y, z),
    );
  }
  if (run.length > 1) runs.push(run);
  return runs.map(
    (p) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), p.length, radius, 7, false),
  );
}

/** Gridline spacing on a 1-2-5 ladder, aiming for roughly six lines. */
function gridStep(span: number) {
  if (!Number.isFinite(span) || span <= 0) return 0;
  const raw = span / 6;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const n = raw / mag;
  return (n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10) * mag;
}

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

function gridLines(x0: number, x1: number, y0: number, y1: number): THREE.BufferGeometry {
  const v: number[] = [];
  for (const t of ticks(x0, x1, gridStep(x1 - x0))) {
    const x = ((t - x0) / (x1 - x0) - 0.5) * SPAN_X;
    v.push(x, 0, 0, x, SPAN_Y, 0);
  }
  for (const t of ticks(y0, y1, gridStep(y1 - y0))) {
    const y = ((t - y0) / (y1 - y0)) * SPAN_Y;
    v.push(-SPAN_X / 2, y, 0, SPAN_X / 2, y, 0);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
  return g;
}

/**
 * The straight line of slope `slope` through (at, value), trimmed to the plot
 * box and returned as the placement of one bar.
 *
 * Trimming has to happen in world space and after easing: a tangent on a steep
 * part of a curve leaves the top of the frame within half a unit, and an
 * untrimmed bar would run out past the edge of the figure.
 */
function clipToBox(
  wx: (x: number) => number,
  wy: (y: number) => number,
  x0: number,
  x1: number,
  at: number,
  value: number,
  slope: number,
  y0: number,
  y1: number,
  reach: number,
): { cx: number; cy: number; angle: number; len: number } | null {
  let ax = Math.max(x0, at - reach);
  let bx = Math.min(x1, at + reach);
  if (Math.abs(slope) > 1e-9) {
    const lo = at + (y0 - value) / slope;
    const hi = at + (y1 - value) / slope;
    ax = Math.max(ax, Math.min(lo, hi));
    bx = Math.min(bx, Math.max(lo, hi));
  }
  if (!(bx > ax)) return null;
  const p = [wx(ax), wy(value + slope * (ax - at))] as const;
  const q = [wx(bx), wy(value + slope * (bx - at))] as const;
  const dx = q[0] - p[0];
  const dy = q[1] - p[1];
  const len = Math.hypot(dx, dy);
  if (!Number.isFinite(len) || len < 1e-4) return null;
  return { cx: (p[0] + q[0]) / 2, cy: (p[1] + q[1]) / 2, angle: Math.atan2(dy, dx), len };
}
