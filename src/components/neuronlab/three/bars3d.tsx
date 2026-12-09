import { useMemo } from "react";
import { useEased } from "@/components/neuronlab/ease";
import { C } from "@/components/neuronlab/palette";
import { Stage, solid, usePalette, type Label } from "@/components/neuronlab/three/stage";
import type { BarsScene } from "@/data/neuronlab/types";

/**
 * Bars as real blocks standing on a floor.
 *
 * The reference implementation for the 3D figures: it shows the shape every
 * renderer here takes — read the same scene the 2D figure reads, lay it out in
 * world units, and hand the stage a flat list of labels.
 *
 * Height is the only channel carrying data. Width and depth are constant,
 * because a block whose volume varied would read as a second measurement and
 * there is only one number per bar.
 */
const SPAN = 9;
const DEPTH = 1.15;
const TALL = 4.8;

export function Bars3D({ scene }: { scene: BarsScene }) {
  const pal = usePalette();

  const max = useMemo(() => {
    const m = scene.yMax ?? Math.max(...scene.bars.map((b) => b.value)) * 1.12;
    return m > 0 ? m : 1;
  }, [scene]);

  const slot = SPAN / scene.bars.length;
  const w = Math.min(slot * 0.6, 1.05);
  const x0 = -SPAN / 2 + slot / 2;

  // The heights grow and shrink into place rather than appearing at the new
  // value, so a bar that halves is seen halving. The rule line travels with
  // them, or it would cut the bars at the wrong place mid-transition.
  const heights = useEased(
    scene.bars.map((b) => Math.max((Math.min(b.value, max) / max) * TALL, 0.01)),
  );
  const ruleY = useEased([scene.rule ? (Math.min(scene.rule.at, max) / max) * TALL : 0]);
  const h = (i: number) => heights[i] ?? 0.01;

  const labels = useMemo<Label[]>(() => {
    const out: Label[] = [];
    scene.bars.forEach((b, i) => {
      const x = x0 + i * slot;
      out.push({ at: [x, h(i) + 0.34, 0], text: fmt(b.value), muted: b.muted ?? false });
      out.push({ at: [x, -0.1, DEPTH / 2 + 0.1], text: b.label, muted: true, offset: [0, 16] });
    });
    if (scene.rule) {
      out.push({
        at: [SPAN / 2 + 0.2, ruleY[0] ?? 0, 0],
        text: scene.rule.label,
        muted: true,
        offset: [34, -8],
      });
    }
    if (scene.yLabel !== undefined) {
      out.push({ at: [-SPAN / 2, TALL + 0.7, 0], text: scene.yLabel, muted: true });
    }
    return out;
    // `heights` and `ruleY` change on every frame of a transition, and the
    // labels ride on top of the geometry they describe: leaving them out of
    // these dependencies pins a value label to where the bar started and lets
    // it snap at the end, while the bar itself eases underneath it.
  }, [scene, heights, ruleY, slot, x0]);

  // Aimed at the middle of the blocks rather than the floor, so the tallest
  // one and its value label both sit inside the frame.
  return (
    <Stage radius={15.5} target={[0, TALL * 0.42, 0]} labels={labels}>
      {/* The floor the blocks stand on, and a grid so their depth is legible. */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[SPAN + 2.6, DEPTH + 3.4]} />
        <meshStandardMaterial color={pal.bg} roughness={0.95} metalness={0} />
      </mesh>
      <gridHelper
        args={[SPAN + 2.6, 12, pal.dim, pal.dim]}
        material-opacity={0.14}
        material-transparent
      />

      {/* A muted bar is context the reader should see past; the rest are the
          measurement itself and carry the subject colour. */}
      {scene.bars.map((b, i) => {
        const bh = h(i);
        return (
          <mesh key={b.label} position={[x0 + i * slot, bh / 2, 0]}>
            <boxGeometry args={[w, bh, DEPTH]} />
            {/* Stated role wins over muted, and over the flat default, so the
                colour agrees with what the lesson's own words claim. */}
            {solid(b.role ? C[b.role] : b.muted ? pal.dim : C.subject, {
              opacity: b.muted && !b.role ? 0.38 : 1,
            })}
          </mesh>
        );
      })}

      {/* A threshold is a plane the blocks pass through, not a line over them —
          which is the whole point of showing it: you see which ones break it. */}
      {scene.rule && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, ruleY[0] ?? 0, 0]}>
          <planeGeometry args={[SPAN + 1.2, DEPTH + 1.8]} />
          <meshBasicMaterial color={C.compare} transparent opacity={0.22} side={2} />
        </mesh>
      )}
    </Stage>
  );
}

/** Keeps a long number from becoming a wall of digits over a short bar. */
function fmt(v: number): string {
  const a = Math.abs(v);
  if (a >= 1e9) return `${(v / 1e9).toFixed(1)}B`;
  if (a >= 1e6) return `${(v / 1e6).toFixed(1)}M`;
  if (a >= 1e4) return `${(v / 1e3).toFixed(0)}k`;
  return String(v);
}
