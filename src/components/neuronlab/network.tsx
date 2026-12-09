/**
 * The `network` figure: layered neurons, drawn as objects rather than circles.
 *
 * The scene is read as a row of standing panels, one per layer, with a sphere
 * mounted on each panel and struts running between them. The solids are shaded
 * from `currentColor` through opacity and from the one light direction in
 * depth.tsx; colour is added on top of that shading, never instead of it.
 *
 * Three things keep a dense layer pair from turning to mud:
 *
 *  - Edges are trimmed to the node rims, so no line ever runs under a sphere.
 *    A strut visibly attaches to a ball instead of disappearing into it.
 *  - Within a layer pair, the steeper an edge the further back it sits: it is
 *    drawn earlier, thinner and fainter. The bundle then reads as a ruled
 *    surface with near struts crossing in front of far ones, which is what a
 *    flat hatch of equal lines can never do.
 *  - Nothing in the bulk of the edges carries a shadow. Only the focused fan
 *    is drawn as a lit rod, so `focus` stays obvious at a glance.
 *
 * Two colours carry the roles, and only ever two at once:
 *
 *  - `C.subject` is the neuron the step is about and the fan of edges arriving
 *    at it. Without a `focus` it is whatever is firing.
 *  - `C.compare` is what feeds that neuron: the explicitly active neurons in
 *    another layer, and more faintly the whole layer the fan reaches back to.
 *
 * Everything else stays neutral, and `focus` pushes the uninvolved layers to
 * `C.muted` so that "one neuron is one row" is seen rather than inferred.
 *
 * What the scene type cannot say, and so is not drawn: a weight's value or
 * sign, a neuron's activation, and whether a step runs forward or backward.
 * `NetworkScene` carries none of them, so there is nothing here to key
 * `C.bad` and `C.good` off, and the readout below reports what the figure
 * does know rather than a number nobody supplied.
 *
 * Every role is an eased level rather than a flag, so a step is watched rather
 * than cut to: in a lesson that walks a signal forward, one layer's neurons
 * fall as the next layer's rise, and that crossover is the content.
 *
 * Pointing at a neuron is a transient `focus`, running through the same
 * levels: its struts light in both directions, the rest of the figure recedes,
 * and a plated readout names it. The reader can isolate one row of a weight
 * matrix from a wall of struts by pointing at it, which is the whole reason a
 * fully connected layer is worth drawing at all.
 *
 * Draw order is strictly back to front: panels, then edges, then the lit fan,
 * then the spheres, then labels, then the (invisible) hit areas, then the
 * readout. No z-index tricks.
 */
import { useCallback, useRef, useState } from "react";
import { Box3D, Node3D, SceneDefs } from "@/components/neuronlab/depth";
import { useEased, useEasedValue } from "@/components/neuronlab/ease";
import { H, MONO, PAD, svgProps, W } from "@/components/neuronlab/frame";
import { C, fade, PLATE } from "@/components/neuronlab/palette";
import type { NetworkScene } from "@/data/neuronlab/types";

/** Node radius. One size for every layer: a bigger ball would have to mean something. */
const R = 13;
/** Half the width of a layer panel, and how far it reaches past the end spheres. */
const PANEL_HALF = R + 9;
const PANEL_PAD = 12;
/**
 * Tallest a layer may be. Twenty units shorter than the drawing area so the
 * widest layer in the lessons (eight neurons) still clears its label once the
 * spheres have shadows under them.
 */
const SPAN_MAX = H - PAD * 2 - 20;

const LABEL_SIZE = 12;
const READ_SIZE = 11.5;
/** Advance width of one monospace character, as a fraction of the font size. */
const CH = 0.6;

/** Core brightness of a neuron that is merely the focus, against one that fires. */
const FOCUS_LEVEL = 0.55;
/** How much of the feeding layer is tinted when it is not explicitly active. */
const SOURCE_LEVEL = 0.45;

/**
 * Pointing has to answer under the hand, so it runs far shorter than a step.
 * The step transition stays at the shared default: that one is being watched,
 * this one is being used.
 */
const PROBE_MS = 170;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** What the reader is pointing at, or has walked to with the arrow keys. */
type Probe =
  | { kind: "node"; li: number; ni: number }
  | { kind: "edge"; li: number; ai: number; bi: number }
  | null;

/** What the readout plate says, and where it points. */
type Note = { at: [number, number]; lines: string[]; tint: string };

type Edge = {
  key: string;
  /** Index of the layer the strut leaves; it arrives at `li + 1`. */
  li: number;
  ai: number;
  bi: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  /** 1 for the flattest strut in its layer pair, 0 for the steepest. */
  near: number;
  /** Per-pair brightness: later pairs sit a little closer to the viewer. */
  light: number;
  /** This strut's weight, when the lesson states one. `undefined` means the
   *  lesson is talking about the shape of the layer rather than its numbers,
   *  and every strut is then drawn alike, which is the honest picture. */
  w?: number | undefined;
  /** Whether this strut lands on the focused neuron. */
  fan: boolean;
};

/** Pull an edge back to the two sphere rims so it never passes under a ball. */
function strut(x1: number, y1: number, x2: number, y2: number) {
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = ((x2 - x1) / len) * R;
  const uy = ((y2 - y1) / len) * R;
  return { x1: x1 + ux, y1: y1 + uy, x2: x2 - ux, y2: y2 - uy };
}

export function Network({ scene }: { scene: NetworkScene }) {
  const [probe, setProbe] = useState<Probe>(null);
  /** The last thing described, so leaving fades the plate out rather than
   *  cutting it at the moment the probe clears. */
  const leaving = useRef<Note | null>(null);

  const cols = scene.layers.length;
  const gap = (W - PAD * 2) / Math.max(1, cols - 1);

  const xy = scene.layers.map((count, li) => {
    const span = Math.min(SPAN_MAX, count * 56);
    const top = H / 2 - span / 2;
    const step = count > 1 ? span / (count - 1) : 0;
    const x = PAD + gap * li;
    return Array.from({ length: count }, (_, ni): [number, number] => [
      x,
      count > 1 ? top + step * ni : H / 2,
    ]);
  });

  const focus = scene.focus;
  // A backward step draws the same neurons and the same struts as a forward
  // one. Without this the figure for backpropagation is pixel-identical to
  // the figure for the forward pass, which is the single most confusing thing
  // the course could do on its hardest page.
  const back = scene.direction === "backward";
  const isActive = (li: number, ni: number) =>
    scene.active?.some(([a, b]) => a === li && b === ni) ?? false;

  /**
   * One entry per neuron, layer by layer, so the eased arrays index the same
   * way the render loop does. `subject` is a level rather than a flag: a
   * neuron that is only the focus sits below one that is actually firing, and
   * the step where it starts firing is then a brightening rather than a cut.
   */
  const subjectTarget: number[] = [];
  const compareTarget: number[] = [];
  const dimTarget: number[] = [];
  /** The same three roles again, as the probe would set them. */
  const probeSelfTarget: number[] = [];
  const probeNearTarget: number[] = [];
  scene.layers.forEach((count, li) => {
    for (let ni = 0; ni < count; ni++) {
      const on = isActive(li, ni);
      const lit = Boolean(focus && focus[0] === li && focus[1] === ni);
      // Which side feeds the focused neuron depends on which way the step
      // runs. On the backward pass the blame arrives from the layer AFTER
      // this one, so lighting the layer before it would point the reader at
      // the wrong half of the figure.
      const feeds = Boolean(focus) && li === focus![0] + (back ? 1 : -1);
      subjectTarget.push(lit ? (on ? 1 : FOCUS_LEVEL) : !focus && on ? 1 : 0);
      compareTarget.push(lit ? 0 : on && focus ? 1 : feeds ? SOURCE_LEVEL : 0);
      dimTarget.push(Boolean(focus) && !on && !lit && !feeds ? 1 : 0);

      let self = 0;
      let near = 0;
      if (probe?.kind === "node") {
        if (probe.li === li && probe.ni === ni) self = 1;
        // Every neuron in an adjacent layer is on the other end of one of the
        // probed neuron's struts, so the whole layer is what it reads or feeds.
        else if (Math.abs(probe.li - li) === 1) near = SOURCE_LEVEL;
      } else if (probe?.kind === "edge") {
        if ((probe.li === li && probe.ai === ni) || (probe.li + 1 === li && probe.bi === ni))
          near = 1;
      }
      probeSelfTarget.push(self);
      probeNearTarget.push(near);
    }
  });

  const edges: Edge[] = [];
  for (let li = 0; li < cols - 1; li++) {
    const from = xy[li]!;
    const to = xy[li + 1]!;
    let steepest = 1;
    for (const a of from) {
      for (const b of to) steepest = Math.max(steepest, Math.abs(b[1] - a[1]));
    }
    const light = cols > 2 ? 0.88 + (0.12 * li) / (cols - 2) : 1;
    for (let ai = 0; ai < from.length; ai++) {
      for (let bi = 0; bi < to.length; bi++) {
        const [x1, y1] = from[ai]!;
        const [x2, y2] = to[bi]!;
        edges.push({
          key: `${li}-${ai}-${bi}`,
          li,
          ai,
          bi,
          ...strut(x1, y1, x2, y2),
          // weights are [layer][to][from], the order a matrix is written in.
          w: scene.weights?.[li]?.[bi]?.[ai],
          near: 1 - Math.abs(y2 - y1) / steepest,
          light,
          fan: Boolean(focus) && focus![0] === li + 1 && focus![1] === bi,
        });
      }
    }
  }
  // Weights are scaled against the largest in the figure rather than an
  // absolute number, so a layer of small weights still reads as a layer of
  // differences instead of a uniform grey.
  let wScale = 0;
  for (const e of edges) if (e.w !== undefined) wScale = Math.max(wScale, Math.abs(e.w));
  if (wScale === 0) wScale = 1;

  // Steep struts first: they are the ones that read as passing behind. The
  // order depends only on `layers`, so an edge keeps its index between steps
  // and the eased arrays below refer to the same strut throughout.
  edges.sort((a, b) => a.near - b.near);

  const probeEdgeTarget = edges.map((e) => {
    if (probe?.kind === "node")
      return (e.li === probe.li && e.ai === probe.ni) ||
        (e.li + 1 === probe.li && e.bi === probe.ni)
        ? 1
        : 0;
    if (probe?.kind === "edge")
      return e.li === probe.li && e.ai === probe.ai && e.bi === probe.bi ? 1 : 0;
    return 0;
  });

  const subjectAmt = useEased(subjectTarget);
  const compareAmt = useEased(compareTarget);
  const dimAmt = useEased(dimTarget);
  const fanAmt = useEased(edges.map((e) => (e.fan ? 1 : 0)));
  const fadeAmt = useEasedValue(focus || scene.dimEdges ? 1 : 0);
  const selfAmt = useEased(probeSelfTarget, PROBE_MS);
  const nearAmt = useEased(probeNearTarget, PROBE_MS);
  const probeEdgeAmt = useEased(probeEdgeTarget, PROBE_MS);
  // How far the probe's reading has taken over from the step's own.
  const probeAmt = useEasedValue(probe ? 1 : 0, PROBE_MS);

  // Flat neuron index, matching the order the targets were pushed in.
  const offsets: number[] = [];
  let seen = 0;
  for (const count of scene.layers) {
    offsets.push(seen);
    seen += count;
  }

  /** The three roles of one neuron, after the probe has had its say. */
  const roles = (li: number, ni: number) => {
    const i = offsets[li]! + ni;
    const self = selfAmt[i] ?? 0;
    const near = nearAmt[i] ?? 0;
    return {
      s: lerp(subjectAmt[i] ?? 0, self, probeAmt),
      c: lerp(compareAmt[i] ?? 0, near, probeAmt),
      d: lerp(dimAmt[i] ?? 0, 1 - Math.min(1, (self + near) / SOURCE_LEVEL), probeAmt),
    };
  };

  /** The strongest claim any neuron in a layer makes on a role, for its label. */
  const layerRole = (li: number) => {
    let s = 0;
    let c = 0;
    for (let ni = 0; ni < scene.layers[li]!; ni++) {
      const r = roles(li, ni);
      s = Math.max(s, r.s);
      c = Math.max(c, r.c);
    }
    return { s, c };
  };

  const layerName = (li: number) => scene.layerLabels?.[li] || `layer ${li + 1}`;

  /** Two lines of plain fact about whatever is being pointed at. */
  const readout = (): Note | null => {
    if (!probe) return null;
    if (probe.kind === "node") {
      const count = scene.layers[probe.li] ?? 0;
      const inDeg = probe.li > 0 ? scene.layers[probe.li - 1]! : 0;
      const outDeg = probe.li < cols - 1 ? scene.layers[probe.li + 1]! : 0;
      const parts = [inDeg ? `${inDeg} in` : "no input", outDeg ? `${outDeg} out` : "no output"];
      if (isActive(probe.li, probe.ni)) parts.push("firing");
      return {
        at: xy[probe.li]![probe.ni]!,
        lines: [`${layerName(probe.li)} · neuron ${probe.ni + 1} of ${count}`, parts.join(" · ")],
        tint: C.subject,
      };
    }
    const a = xy[probe.li]![probe.ai]!;
    const b = xy[probe.li + 1]![probe.bi]!;
    const pair = scene.layers[probe.li]! * scene.layers[probe.li + 1]!;
    const w = scene.weights?.[probe.li]?.[probe.bi]?.[probe.ai];
    return {
      at: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
      lines: [
        `${layerName(probe.li)} ${probe.ai + 1} → ${layerName(probe.li + 1)} ${probe.bi + 1}`,
        w === undefined
          ? `one of this layer's ${pair} weights`
          : `weight ${w > 0 ? "+" : ""}${w.toFixed(2)}${Math.abs(w) < 0.001 ? "" : w < 0 ? " · pushes down" : " · pushes up"}`,
      ],
      tint: C.subject,
    };
  };

  /**
   * Arrow keys walk the probe between neurons. The lesson listens for the same
   * two horizontal keys on `window` to change step, so a handled key is
   * stopped here: while the figure holds the keyboard, the arrows are its own.
   */
  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<SVGSVGElement>) => {
      if (e.key === "Escape") {
        setProbe(null);
        return;
      }
      const step: Record<string, [number, number]> = {
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
        ArrowUp: [0, -1],
        ArrowDown: [0, 1],
      };
      const d = step[e.key];
      if (!d) return;
      e.preventDefault();
      e.stopPropagation();
      setProbe((p) => {
        if (!p || p.kind !== "node") return { kind: "node", li: 0, ni: 0 };
        const li = Math.min(cols - 1, Math.max(0, p.li + d[0]));
        const ni = Math.min(scene.layers[li]! - 1, Math.max(0, p.ni + d[1]));
        return { kind: "node", li, ni };
      });
    },
    [cols, scene.layers],
  );

  const note = readout();
  if (note) leaving.current = note;
  const shown = note ?? leaving.current;
  const described = note
    ? `${scene.layers.length}-layer network; ${note.lines.join(", ")}`
    : `A ${scene.layers.join(" to ")} network. Arrow keys inspect a neuron.`;

  return (
    <svg
      {...svgProps}
      aria-label={described}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerLeave={() => setProbe(null)}
      onBlur={() => setProbe(null)}
      // Arriving with nothing under the pointer still plants a probe, so the
      // arrow keys have something to walk from. A click never overwrites what
      // it clicked: the pointer set that probe before focus ever arrived.
      onFocus={() => setProbe((p) => p ?? { kind: "node", li: 0, ni: 0 })}
    >
      <SceneDefs />

      {/* The panel each layer stands on. Furthest back, so everything else
          lands on top of it — including the spheres' own shadows. Held well
          below the edges in weight: the panels are the stage, not the subject. */}
      <g opacity="0.5">
        {xy.map((col, li) => {
          const top = col[0]![1] - R - PANEL_PAD;
          const bottom = col[col.length - 1]![1] + R + PANEL_PAD;
          return (
            <Box3D
              key={`p${li}`}
              x={col[0]![0] - PANEL_HALF}
              y={top}
              w={PANEL_HALF * 2}
              h={bottom - top}
              depth={8}
              muted
            />
          );
        })}
      </g>

      {edges.map((e, i) => {
        const f = Math.max((fanAmt[i] ?? 0) * (1 - probeAmt), probeEdgeAmt[i] ?? 0);
        const fade = Math.max(fadeAmt, probeAmt);
        // The plain strut hands over to the lit rod as the fan eases in, so
        // the two never stack into a double-width line mid-transition.
        const opacity =
          lerp(0.34 * (0.45 + 0.55 * e.near), 0.12 * (0.62 + 0.38 * e.near), fade) *
          e.light *
          (1 - f);
        // A lesson that states its weights gets them drawn: thickness for how
        // much a connection carries, colour for which way it pushes. Without
        // this the figure draws a wall of identical struts while the prose
        // beside it reads out numbers like 1.4 and -0.8, and the reader is
        // asked to take the difference on trust.
        const mag = e.w === undefined ? 1 : Math.min(Math.abs(e.w) / wScale, 1);
        const wide = e.w === undefined ? 1 : 0.4 + 1.5 * mag;
        return (
          <line
            key={e.key}
            x1={e.x1}
            y1={e.y1}
            x2={e.x2}
            y2={e.y2}
            stroke={e.w !== undefined && e.w < 0 ? C.compare : "currentColor"}
            strokeWidth={(0.62 + 0.5 * e.near) * wide}
            strokeLinecap="round"
            opacity={opacity * (e.w === undefined ? 1 : 0.5 + 1.3 * mag)}
          />
        );
      })}

      {/* The lit fan: a rod per edge — a soft body and a bright core in the
          subject colour, with a neutral hairline on the side facing the light,
          which is the one part that should read as reflection. */}
      {edges.map((e, i) => {
        const f = Math.max((fanAmt[i] ?? 0) * (1 - probeAmt), probeEdgeAmt[i] ?? 0);
        if (f < 0.004) return null;
        const len = Math.hypot(e.x2 - e.x1, e.y2 - e.y1) || 1;
        // Perpendicular to the strut, turned toward the light (up and left).
        const px = (e.y2 - e.y1) / len;
        const py = -(e.x2 - e.x1) / len;
        const sign = px * -0.6 + py * -0.8 >= 0 ? 0.8 : -0.8;
        return (
          <g key={`f${e.key}`} opacity={f}>
            <line
              x1={e.x1}
              y1={e.y1}
              x2={e.x2}
              y2={e.y2}
              stroke={C.subject}
              strokeWidth="3.6"
              strokeLinecap="round"
              opacity="0.28"
            />
            <line
              x1={e.x1}
              y1={e.y1}
              x2={e.x2}
              y2={e.y2}
              stroke={C.subject}
              strokeWidth="1.9"
              strokeLinecap="round"
              opacity="0.95"
            />
            <line
              x1={e.x1 + px * sign}
              y1={e.y1 + py * sign}
              x2={e.x2 + px * sign}
              y2={e.y2 + py * sign}
              stroke="currentColor"
              strokeWidth="0.7"
              strokeLinecap="round"
              opacity="0.4"
            />
          </g>
        );
      })}

      {/* Spheres, left to right and top to bottom, so each one lands on top of
          the shadow its neighbour above-left casts toward it. */}
      {xy.map((col, li) =>
        col.map(([x, y], ni) => {
          const { s, c, d } = roles(li, ni);
          const hot = Math.max(s, c);
          return (
            <g
              key={`${li}-${ni}`}
              opacity={1 - 0.6 * d}
              // Node3D's rim and highlight follow this; its sphere gradient
              // cannot, because `currentColor` in a gradient stop resolves
              // against the gradient, not against whoever references it. The
              // ramp lands exactly on `C.muted` at full dim, and runs rather
              // than switching so nothing flips hue halfway through a probe.
              style={{ color: fade(C.neutral, 0.51 * d) }}
            >
              {/* A lit neuron is brighter all the way through, not just at its
                  rim: the sphere shading composites over a solid core. */}
              {s > 0.004 && <circle cx={x} cy={y} r={R} fill={C.subject} opacity={0.62 * s} />}
              {c > 0.004 && <circle cx={x} cy={y} r={R} fill={C.compare} opacity={0.5 * c} />}
              <Node3D cx={x} cy={y} r={R} active={hot > 0.5} />
              {hot > 0.004 && (
                <circle
                  cx={x}
                  cy={y}
                  r={R}
                  fill="none"
                  stroke={s >= c ? C.subject : C.compare}
                  strokeWidth="1.7"
                  opacity={0.9 * hot}
                />
              )}
            </g>
          );
        }),
      )}

      {/* Labels plated: at eight neurons a layer reaches to within a few units
          of the caption line, and a label that lands on a panel is the one way
          this figure goes unreadable. The plate is the card's own colour, so it
          knocks the geometry out rather than veiling it. */}
      {scene.layerLabels?.map((l, i) => {
        if (!l) return null;
        // A layer takes the role of whichever of its neurons claims it most
        // strongly, so one lit neuron is enough to name the layer it is in.
        // `c` yields to `s` so the two copies never sum past full.
        const role = layerRole(i);
        const s = Math.min(1, role.s / FOCUS_LEVEL);
        const c = Math.min(1, role.c / SOURCE_LEVEL) * (1 - s);
        const w = l.length * LABEL_SIZE * CH + 14;
        const h = LABEL_SIZE + 10;
        const cx = Math.min(Math.max(xy[i]?.[0]?.[0] ?? PAD + gap * i, 6 + w / 2), W - 6 - w / 2);
        const y = H - 16;
        const copy = (fill: string, opacity: number) => (
          <text
            x={cx}
            y={y}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize={LABEL_SIZE}
            fill={fill}
            opacity={opacity}
          >
            {l}
          </text>
        );
        return (
          <g key={`l${i}`} style={{ pointerEvents: "none" }}>
            <rect x={cx - w / 2} y={y - h + 4} width={w} height={h} rx="2" fill={PLATE} />
            {copy("currentColor", 0.78 * (1 - Math.max(s, c)))}
            {s > 0.004 && copy(C.subject, s)}
            {c > 0.004 && copy(C.compare, 0.9 * c)}
          </g>
        );
      })}

      {/* Which way the step runs, when the lesson says. It lives in the empty
          band above the panels: the strip under them already carries the layer
          names, and an arrow drawn there crossed them. The label sits above
          its own rule rather than on it, for the same reason. */}
      {scene.direction !== undefined && (
        <g style={{ pointerEvents: "none" }}>
          <line
            x1={back ? W - PAD : PAD}
            y1={30}
            x2={back ? PAD + 7 : W - PAD - 7}
            y2={30}
            stroke={back ? C.compare : C.subject}
            strokeWidth="1.1"
            opacity="0.42"
          />
          <path
            d={back ? `M${PAD} 30 l9 -4.2 v8.4 z` : `M${W - PAD} 30 l-9 -4.2 v8.4 z`}
            fill={back ? C.compare : C.subject}
            opacity="0.66"
          />
          <text
            x={back ? PAD + 12 : W - PAD - 12}
            y={22}
            textAnchor={back ? "start" : "end"}
            fontFamily={MONO}
            fontSize="10.5"
            fill={back ? C.compare : C.subject}
            opacity="0.72"
          >
            {back ? "blame travels back" : "signal travels forward"}
          </text>
        </g>
      )}

      {/* Hit areas, invisible and on top. Struts first so that a sphere always
          wins where the two overlap. Leaving is handled once on the <svg>, so
          sliding from one target to the next never blinks through "nothing". */}
      <g fill="none" stroke="transparent" strokeWidth="9" style={{ cursor: "pointer" }}>
        {edges.map((e) => (
          <line
            key={`h${e.key}`}
            x1={e.x1}
            y1={e.y1}
            x2={e.x2}
            y2={e.y2}
            onPointerEnter={() => setProbe({ kind: "edge", li: e.li, ai: e.ai, bi: e.bi })}
          />
        ))}
      </g>
      <g fill="transparent" style={{ cursor: "pointer" }}>
        {xy.map((col, li) =>
          col.map(([x, y], ni) => (
            <circle
              key={`hn${li}-${ni}`}
              cx={x}
              cy={y}
              r={R + 5}
              onPointerEnter={() => setProbe({ kind: "node", li, ni })}
            />
          )),
        )}
      </g>

      {/* The readout. Plated for the same reason the layer labels are: it lands
          on struts and, when a neuron sits near the top of the frame, on the
          sphere itself. Drawn last and deaf to the pointer, so it can never
          steal the hover from what it is describing. */}
      {shown && probeAmt > 0.01 && (
        <Readout at={shown.at} lines={shown.lines} tint={shown.tint} opacity={probeAmt} />
      )}
    </svg>
  );
}

/** A two-line plate of fact, placed beside its subject and clamped into frame. */
function Readout({
  at,
  lines,
  tint,
  opacity,
}: {
  at: [number, number];
  lines: string[];
  tint: string;
  opacity: number;
}) {
  const w = Math.max(...lines.map((l) => l.length)) * READ_SIZE * CH + 18;
  const h = lines.length * 16 + 12;
  const [x, y] = at;
  // Above the subject by preference; below it when there is no room up there.
  const above = y - R - 10 - h >= 6;
  const top = above ? y - R - 10 - h : y + R + 10;
  const left = Math.min(Math.max(x - w / 2, 6), W - 6 - w);
  return (
    <g style={{ pointerEvents: "none" }} opacity={opacity}>
      <rect x={left} y={top} width={w} height={h} rx="2" fill={PLATE} />
      <rect
        x={left}
        y={top}
        width={w}
        height={h}
        rx="2"
        fill="none"
        stroke={tint}
        strokeWidth="1"
        opacity="0.8"
      />
      {lines.map((l, i) => (
        <text
          key={i}
          x={left + 9}
          y={top + 20 + i * 16}
          fontFamily={MONO}
          fontSize={READ_SIZE}
          fill="currentColor"
          opacity={i === 0 ? 0.95 : 0.65}
        >
          {l}
        </text>
      ))}
    </g>
  );
}
