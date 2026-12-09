import { H, MONO, PAD, svgProps, W } from "@/components/neuronlab/frame";
import type { GraphScene } from "@/data/neuronlab/types";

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
