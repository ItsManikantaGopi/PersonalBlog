import { H, MONO, PAD, svgProps, W } from "@/components/neuronlab/frame";
import type { BarsScene } from "@/data/neuronlab/types";

export function Bars({ scene }: { scene: BarsScene }) {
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
