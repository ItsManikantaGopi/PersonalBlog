import { Plane } from "@/components/neuronlab/plane";
import type { BarsScene, FlowScene, GraphScene, NetworkScene, Scene } from "@/data/neuronlab/types";

const W = 680;
const H = 520;
const PAD = 54;

/** Picks the right figure for a step. The plane is the default. */
export function SceneView({ scene }: { scene: Scene }) {
  switch (scene.kind) {
    case "graph":
      return <Graph scene={scene} />;
    case "bars":
      return <Bars scene={scene} />;
    case "network":
      return <Network scene={scene} />;
    case "flow":
      return <Flow scene={scene} />;
    default:
      return <Plane state={scene} />;
  }
}

const svgProps = {
  viewBox: `0 0 ${W} ${H}`,
  className: "h-auto w-full text-foreground",
  role: "img" as const,
};
const MONO = "var(--font-mono)";

function Graph({ scene }: { scene: GraphScene }) {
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

  const rects: React.ReactElement[] = [];
  if (scene.rects) {
    const { from, to, count } = scene.rects;
    const w = (to - from) / count;
    for (let i = 0; i < count; i++) {
      const left = from + i * w;
      const h = scene.f(left + w / 2);
      rects.push(
        <rect
          key={i}
          x={sx(left)}
          y={sy(Math.max(h, 0))}
          width={Math.max(0, sx(left + w) - sx(left) - 1)}
          height={Math.abs(sy(h) - sy(0))}
          fill="currentColor"
          opacity="0.14"
          stroke="currentColor"
          strokeWidth="0.75"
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

  const tangent = scene.tangentAt;
  const h = 0.0005;

  return (
    <svg {...svgProps}>
      <defs>
        <pattern
          id="nl-hatch-g"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        </pattern>
      </defs>

      {areaPath && <path d={areaPath} fill="url(#nl-hatch-g)" opacity="0.5" />}
      {rects}

      <line
        x1={PAD}
        y1={sy(0)}
        x2={W - PAD}
        y2={sy(0)}
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.8"
      />
      <line
        x1={sx(0)}
        y1={PAD}
        x2={sx(0)}
        y2={H - PAD}
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.8"
      />

      {scene.g && (
        <path
          d={path(scene.g)}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeDasharray="5 4"
          opacity="0.5"
        />
      )}
      <path d={path(scene.f)} fill="none" stroke="currentColor" strokeWidth="2.1" />

      {scene.secant && (
        <line
          x1={sx(scene.secant[0])}
          y1={sy(scene.f(scene.secant[0]))}
          x2={sx(scene.secant[1])}
          y2={sy(scene.f(scene.secant[1]))}
          stroke="currentColor"
          strokeWidth="1.4"
          strokeDasharray="6 4"
          opacity="0.85"
        />
      )}

      {tangent !== undefined &&
        (() => {
          const slope = (scene.f(tangent + h) - scene.f(tangent - h)) / (2 * h);
          const y = scene.f(tangent);
          const dx = (x1 - x0) / 3;
          return (
            <g>
              <line
                x1={sx(tangent - dx)}
                y1={sy(y - slope * dx)}
                x2={sx(tangent + dx)}
                y2={sy(y + slope * dx)}
                stroke="currentColor"
                strokeWidth="1.5"
                opacity="0.9"
              />
              <circle cx={sx(tangent)} cy={sy(y)} r="4" fill="currentColor" />
              <text
                x={sx(tangent) + 12}
                y={sy(y) - 12}
                fontFamily={MONO}
                fontSize="14"
                fill="currentColor"
              >
                slope {slope.toFixed(2)}
              </text>
            </g>
          );
        })()}

      {scene.points?.map((p, i) => (
        <g key={i}>
          <circle cx={sx(p.x)} cy={sy(scene.f(p.x))} r="4" fill="currentColor" />
          {p.label && (
            <text
              x={sx(p.x) + 10}
              y={sy(scene.f(p.x)) - 10}
              fontFamily={MONO}
              fontSize="13"
              fill="currentColor"
            >
              {p.label}
            </text>
          )}
        </g>
      ))}

      {scene.xLabel && (
        <text
          x={W - PAD}
          y={sy(0) + 24}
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
          x={sx(0) + 10}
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

function Bars({ scene }: { scene: BarsScene }) {
  const max = (scene.yMax ?? Math.max(...scene.bars.map((b) => b.value)) * 1.15) || 1;
  const n = scene.bars.length;
  const slot = (W - PAD * 2) / n;
  const bw = Math.min(slot * 0.62, 68);
  const base = H - PAD - 18;
  const sy = (v: number) => base - (v / max) * (H - PAD * 2 - 18);

  return (
    <svg {...svgProps}>
      <line
        x1={PAD - 10}
        y1={base}
        x2={W - PAD + 10}
        y2={base}
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.8"
      />
      {scene.rule && (
        <g>
          <line
            x1={PAD - 10}
            y1={sy(scene.rule.at)}
            x2={W - PAD + 10}
            y2={sy(scene.rule.at)}
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="6 5"
            opacity="0.6"
          />
          <text
            x={W - PAD + 8}
            y={sy(scene.rule.at) - 8}
            textAnchor="end"
            fontFamily={MONO}
            fontSize="12"
            fill="currentColor"
            opacity="0.75"
          >
            {scene.rule.label}
          </text>
        </g>
      )}
      {scene.bars.map((b, i) => {
        const cx = PAD + slot * i + slot / 2;
        return (
          <g key={b.label} opacity={b.muted ? 0.35 : 1}>
            <rect
              x={cx - bw / 2}
              y={sy(b.value)}
              width={bw}
              height={Math.max(1, base - sy(b.value))}
              fill="currentColor"
              fillOpacity={b.muted ? 0.12 : 0.28}
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <text
              x={cx}
              y={sy(b.value) - 9}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="13"
              fill="currentColor"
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
              opacity="0.75"
            >
              {b.label}
            </text>
          </g>
        );
      })}
      {scene.yLabel && (
        <text
          x={PAD - 10}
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

function Network({ scene }: { scene: NetworkScene }) {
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

function Flow({ scene }: { scene: FlowScene }) {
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
