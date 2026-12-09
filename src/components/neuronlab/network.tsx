/**
 * The `network` figure: layered neurons, drawn as objects rather than circles.
 *
 * The scene is read as a row of standing panels, one per layer, with a sphere
 * mounted on each panel and struts running between them. Everything is shaded
 * from `currentColor` through opacity and from the one light direction in
 * depth.tsx, so the figure inverts cleanly with the rest of the page.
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
 * Draw order is strictly back to front: panels, then edges, then the focused
 * fan, then the spheres. No z-index tricks, no stacking contexts.
 */
import { Box3D, Node3D, SceneDefs } from "@/components/neuronlab/depth";
import { H, MONO, PAD, svgProps, W } from "@/components/neuronlab/frame";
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

type Edge = {
  key: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  /** 1 for the flattest strut in its layer pair, 0 for the steepest. */
  near: number;
  /** Per-pair brightness: later pairs sit a little closer to the viewer. */
  light: number;
};

/** Pull an edge back to the two sphere rims so it never passes under a ball. */
function strut(x1: number, y1: number, x2: number, y2: number) {
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = ((x2 - x1) / len) * R;
  const uy = ((y2 - y1) / len) * R;
  return { x1: x1 + ux, y1: y1 + uy, x2: x2 - ux, y2: y2 - uy };
}

export function Network({ scene }: { scene: NetworkScene }) {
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
  const isActive = (li: number, ni: number) =>
    scene.active?.some(([a, b]) => a === li && b === ni) ?? false;

  // Edges, split into the bulk and the focused fan so the fan draws on top.
  const bulk: Edge[] = [];
  const fan: Edge[] = [];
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
        const edge: Edge = {
          key: `${li}-${ai}-${bi}`,
          ...strut(x1, y1, x2, y2),
          near: 1 - Math.abs(y2 - y1) / steepest,
          light,
        };
        if (focus && focus[0] === li + 1 && focus[1] === bi) fan.push(edge);
        else bulk.push(edge);
      }
    }
  }
  // Steep struts first: they are the ones that read as passing behind.
  bulk.sort((a, b) => a.near - b.near);

  const faded = Boolean(focus) || Boolean(scene.dimEdges);

  return (
    <svg {...svgProps}>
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

      {bulk.map((e) => (
        <line
          key={e.key}
          x1={e.x1}
          y1={e.y1}
          x2={e.x2}
          y2={e.y2}
          stroke="currentColor"
          strokeWidth={0.62 + 0.5 * e.near}
          strokeLinecap="round"
          opacity={
            (faded ? 0.12 * (0.62 + 0.38 * e.near) : 0.34 * (0.45 + 0.55 * e.near)) * e.light
          }
        />
      ))}

      {/* The focused fan: a lit rod per edge — a soft body, a bright core and a
          hairline highlight on the side facing the light. */}
      {fan.map((e) => {
        const len = Math.hypot(e.x2 - e.x1, e.y2 - e.y1) || 1;
        // Perpendicular to the strut, turned toward the light (up and left).
        const px = (e.y2 - e.y1) / len;
        const py = -(e.x2 - e.x1) / len;
        const sign = px * -0.6 + py * -0.8 >= 0 ? 0.8 : -0.8;
        return (
          <g key={`f${e.key}`}>
            <line
              x1={e.x1}
              y1={e.y1}
              x2={e.x2}
              y2={e.y2}
              stroke="currentColor"
              strokeWidth="3.6"
              strokeLinecap="round"
              opacity="0.2"
            />
            <line
              x1={e.x1}
              y1={e.y1}
              x2={e.x2}
              y2={e.y2}
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              opacity="0.92"
            />
            <line
              x1={e.x1 + px * sign}
              y1={e.y1 + py * sign}
              x2={e.x2 + px * sign}
              y2={e.y2 + py * sign}
              stroke="currentColor"
              strokeWidth="0.7"
              strokeLinecap="round"
              opacity="0.45"
            />
          </g>
        );
      })}

      {/* Spheres last, left to right and top to bottom, so each one lands on
          top of the shadow its neighbour above-left casts toward it. */}
      {xy.map((col, li) =>
        col.map(([x, y], ni) => {
          const on = isActive(li, ni);
          const lit = Boolean(focus && focus[0] === li && focus[1] === ni);
          // With a focus, everything outside the story dims: the fan's source
          // layer, its target neuron and anything explicitly active stay lit.
          const dim = Boolean(focus) && !on && !lit && li !== focus![0] - 1;
          return (
            <g key={`${li}-${ni}`}>
              {/* A lit neuron is brighter all the way through, not just at its
                  rim: the sphere shading composites over a solid core. Firing
                  (`active`) is brighter than merely being the focus. */}
              {(on || lit) && (
                <circle cx={x} cy={y} r={R} fill="currentColor" opacity={on ? 0.62 : 0.34} />
              )}
              <Node3D cx={x} cy={y} r={R} active={on || lit} dim={dim} />
            </g>
          );
        }),
      )}

      {scene.layerLabels?.map((l, i) => (
        <text
          key={`l${i}`}
          x={xy[i]?.[0]?.[0] ?? PAD + gap * i}
          y={H - 16}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="12"
          fill="currentColor"
          opacity="0.78"
        >
          {l}
        </text>
      ))}
    </svg>
  );
}
