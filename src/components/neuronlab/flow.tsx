import { H, MONO, PAD, svgProps, W } from "@/components/neuronlab/frame";
import type { FlowScene } from "@/data/neuronlab/types";

export function Flow({ scene }: { scene: FlowScene }) {
  const [ex, ey] = scene.extent ?? [12, 6];
  const ux = (W - PAD) / ex;
  const uy = (H - PAD) / ey;
  const box = (n: FlowScene["nodes"][number]) => {
    const w = (n.w ?? 2.6) * ux;
    const h = 1.15 * uy;
    return { x: PAD / 2 + n.x * ux, y: PAD / 2 + n.y * uy, w, h };
  };
  const byId = new Map(scene.nodes.map((n) => [n.id, n]));

  return (
    <svg {...svgProps}>
      <defs>
        <marker
          id="nl-flow-head"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
        </marker>
      </defs>

      {scene.edges.map((e, i) => {
        const a = byId.get(e.from);
        const b = byId.get(e.to);
        if (!a || !b) return null;
        const ba = box(a);
        const bb = box(b);
        const x1 = ba.x + ba.w;
        const y1 = ba.y + ba.h / 2;
        const x2 = bb.x;
        const y2 = bb.y + bb.h / 2;
        const mid = (x1 + x2) / 2;
        const d =
          Math.abs(y1 - y2) < 2
            ? `M${x1},${y1} L${x2},${y2}`
            : `M${x1},${y1} L${mid},${y1} L${mid},${y2} L${x2},${y2}`;
        return (
          <g key={i} opacity={e.dashed ? 0.5 : 0.9}>
            <path
              d={d}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray={e.dashed ? "5 4" : undefined}
              markerEnd="url(#nl-flow-head)"
            />
            {e.label && (
              <text
                x={mid}
                y={(y1 + y2) / 2 - 8}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="11.5"
                fill="currentColor"
                opacity="0.8"
              >
                {e.label}
              </text>
            )}
          </g>
        );
      })}

      {scene.nodes.map((n) => {
        const b = box(n);
        return (
          <g key={n.id}>
            <rect
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.h}
              fill="var(--color-background)"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeDasharray={n.dashed ? "5 4" : undefined}
            />
            <text
              x={b.x + b.w / 2}
              y={b.y + b.h / 2 + (n.sub ? -3 : 5)}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="13"
              fill="currentColor"
            >
              {n.label}
            </text>
            {n.sub && (
              <text
                x={b.x + b.w / 2}
                y={b.y + b.h / 2 + 15}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="11"
                fill="currentColor"
                opacity="0.65"
              >
                {n.sub}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
