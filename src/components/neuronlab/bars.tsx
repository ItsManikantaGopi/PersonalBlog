import { Box3D, Contact, SceneDefs, SKEW } from "@/components/neuronlab/depth";
import { H, MONO, PAD, svgProps, W } from "@/components/neuronlab/frame";
import type { BarsScene } from "@/data/neuronlab/types";

/**
 * A row of extruded bars standing on a ground plane.
 *
 * Every bar is a prism from `Box3D`, so they all take the same skew from the
 * one shared light direction: the tops line up, the right sides all fall away
 * the same way, and the row reads as a group of solids rather than outlines.
 *
 * Two things the geometry has to protect:
 *
 *  - A bar's side face reaches `SKEW.dx` to the right of its front face. The
 *    bar width is capped so that face always lands in the gap and never
 *    touches the neighbour — otherwise a deliberately tiny bar (a decode bar
 *    of 1 beside a prefill bar of 1000) would disappear behind the extrusion
 *    of the bar to its left. Those slivers are the point of several lessons.
 *  - Text is drawn in one pass after every box, so no bar can ever cover
 *    another bar's value or label.
 */

/** Screen offset from the front face to the back face. */
const DX = SKEW.dx;
const DY = SKEW.dy;

/** The shortest front face we will draw, so a zero keeps a visible edge. */
const MIN_H = 1.5;

export function Bars({ scene }: { scene: BarsScene }) {
  const max = (scene.yMax ?? Math.max(...scene.bars.map((b) => b.value)) * 1.15) || 1;
  const n = scene.bars.length;
  const slot = (W - PAD * 2) / n;
  // `slot - DX - 12` keeps the side face inside the gap; the rest is the old
  // proportion, so a two-bar figure looks the same width as it always did.
  const bw = Math.max(10, Math.min(slot * 0.68, slot - DX - 12, 68));

  const base = H - PAD - 18;
  // Headroom above the tallest bar for its top face (DY) and its value.
  const ceiling = PAD + 24;
  const sy = (v: number) => base - Math.min(Math.max(v / max, 0), 1) * (base - ceiling);

  // The ground the bars stand on, drawn as a parallelogram receding by SKEW.
  const gx0 = PAD - 14;
  const gx1 = W - PAD + 14;

  const centre = (i: number) => PAD + slot * i + slot / 2 - bw / 2;
  const ruleY = scene.rule ? sy(scene.rule.at) : 0;

  return (
    <svg {...svgProps}>
      <SceneDefs />

      {/* Ground plane, back edge first. */}
      <polygon
        points={`${gx0},${base} ${gx1},${base} ${gx1 + DX},${base + DY} ${gx0 + DX},${base + DY}`}
        fill="currentColor"
        fillOpacity="0.055"
      />
      <line
        x1={gx0 + DX}
        y1={base + DY}
        x2={gx1 + DX}
        y2={base + DY}
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.25"
      />

      {/* The reference line is a sheet cutting through the row at one height.
          Its far edge goes behind the bars; the near edge is drawn last so it
          stays readable across them. */}
      {scene.rule && (
        <g>
          <polygon
            points={`${gx0},${ruleY} ${gx1},${ruleY} ${gx1 + DX},${ruleY + DY} ${gx0 + DX},${ruleY + DY}`}
            fill="currentColor"
            fillOpacity="0.05"
          />
          <line
            x1={gx0 + DX}
            y1={ruleY + DY}
            x2={gx1 + DX}
            y2={ruleY + DY}
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="6 5"
            opacity="0.3"
          />
        </g>
      )}

      {/* Bars, left to right: each one paints over the side face of the bar
          behind it, so overlap comes out right without any z ordering. */}
      {scene.bars.map((b, i) => {
        const x = centre(i);
        const h = Math.max(MIN_H, base - sy(b.value));
        // A tall bar throws a wide shadow; a sliver lying flat on the ground
        // throws a tight one. Without this the shadow is taller than the bar
        // and a near-zero value reads as a smudge rather than a thin plate.
        const reach = 0.5 + 0.5 * Math.min(1, h / 44);
        return (
          <g key={`bar-${b.label}-${i}`}>
            <Contact cx={x + bw / 2 + DX / 2} cy={base + 1} rx={(bw / 2 + DX / 2 + 2) * reach} />
            <Box3D x={x} y={base - h} w={bw} h={h} muted={b.muted ?? false} />
          </g>
        );
      })}

      {/* The near edge of the sheet, over the bars. */}
      {scene.rule && (
        <line
          x1={gx0}
          y1={ruleY}
          x2={gx1}
          y2={ruleY}
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="6 5"
          opacity="0.55"
        />
      )}

      {/* The front edge of the ground: the baseline every bar stands on. */}
      <line
        x1={gx0}
        y1={base}
        x2={gx1}
        y2={base}
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.8"
      />

      {/* Every piece of text last, so no extrusion can sit on top of it. */}
      {scene.bars.map((b, i) => {
        const cx = centre(i) + bw / 2 + DX / 2;
        const h = Math.max(MIN_H, base - sy(b.value));
        return (
          <g key={`label-${b.label}-${i}`}>
            <text
              x={cx}
              y={base - h + DY - 10}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="13"
              fill="currentColor"
              opacity={b.muted ? 0.5 : 1}
            >
              {b.value}
            </text>
            <text
              x={cx}
              y={base + 20}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="12"
              fill="currentColor"
              opacity={b.muted ? 0.42 : 0.75}
            >
              {b.label}
            </text>
          </g>
        );
      })}

      {scene.rule && (
        <text
          x={gx1 + DX}
          y={ruleY + DY - 7}
          textAnchor="end"
          fontFamily={MONO}
          fontSize="12"
          fill="currentColor"
          opacity="0.75"
        >
          {scene.rule.label}
        </text>
      )}

      {scene.yLabel && (
        <text
          x={gx0}
          y={PAD - 14}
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
