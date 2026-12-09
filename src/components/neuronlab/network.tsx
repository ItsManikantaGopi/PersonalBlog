import { H, MONO, PAD, svgProps, W } from "@/components/neuronlab/frame";
import type { NetworkScene } from "@/data/neuronlab/types";

export function Network({ scene }: { scene: NetworkScene }) {
  const cols = scene.layers.length;
  const gap = (W - PAD * 2) / Math.max(1, cols - 1);
  const r = 13;
  const pos = (li: number, ni: number): [number, number] => {
    const count = scene.layers[li]!;
    const span = Math.min(H - PAD * 2, count * 56);
    const top = H / 2 - span / 2;
    const step = count > 1 ? span / (count - 1) : 0;
    return [PAD + gap * li, count > 1 ? top + step * ni : H / 2];
  };
  const isActive = (li: number, ni: number) => scene.active?.some(([a, b]) => a === li && b === ni);

  const edges: React.ReactElement[] = [];
  for (let li = 0; li < cols - 1; li++) {
    for (let a = 0; a < scene.layers[li]!; a++) {
      for (let b = 0; b < scene.layers[li + 1]!; b++) {
        const lit = scene.focus && scene.focus[0] === li + 1 && scene.focus[1] === b;
        const [x1, y1] = pos(li, a);
        const [x2, y2] = pos(li + 1, b);
        edges.push(
          <line
            key={`${li}-${a}-${b}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth={lit ? 1.6 : 0.7}
            opacity={lit ? 0.95 : scene.focus || scene.dimEdges ? 0.1 : 0.26}
          />,
        );
      }
    }
  }

  return (
    <svg {...svgProps}>
      <g>{edges}</g>
      {scene.layers.map((count, li) =>
        Array.from({ length: count }, (_, ni) => {
          const [x, y] = pos(li, ni);
          const on = isActive(li, ni);
          return (
            <circle
              key={`${li}-${ni}`}
              cx={x}
              cy={y}
              r={r}
              fill={on ? "currentColor" : "var(--color-background)"}
              stroke="currentColor"
              strokeWidth="1.4"
              opacity={on ? 1 : 0.85}
            />
          );
        }),
      )}
      {scene.layerLabels?.map((l, i) => (
        <text
          key={l}
          x={pos(i, 0)[0]}
          y={H - 16}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="12"
          fill="currentColor"
          opacity="0.72"
        >
          {l}
        </text>
      ))}
    </svg>
  );
}
