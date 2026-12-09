import { useEffect, useRef, useState } from "react";
import type { Mat, PlaneScene, PlaneVector, Vec, VectorKind } from "@/data/neuronlab/types";

const W = 680;
const H = 520;
const IDENTITY: Mat = [1, 0, 0, 1];

const apply = (m: Mat, [x, y]: Vec): Vec => [m[0] * x + m[1] * y, m[2] * x + m[3] * y];
const lerpMat = (a: Mat, b: Mat, t: number): Mat =>
  [0, 1, 2, 3].map((i) => a[i]! + (b[i]! - a[i]!) * t) as unknown as Mat;

/**
 * Eases the grid from its previous shape to the new one whenever the step
 * changes, so a transformation is seen happening rather than jumping.
 */
function useEasedMatrix(target: Mat): Mat {
  const [current, setCurrent] = useState<Mat>(target);
  const from = useRef<Mat>(target);
  const raf = useRef<number | undefined>(undefined);
  const key = target.join(",");

  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    const b = target;
    if (a.join(",") === b.join(",")) return;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 480);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setCurrent(lerpMat(a, b, eased));
      if (t < 1) raf.current = requestAnimationFrame(tick);
      else from.current = b;
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current !== undefined) cancelAnimationFrame(raf.current);
      from.current = current;
    };
    // `key` stands in for the matrix value; `current` is read, not tracked.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return current;
}

const MONO = "var(--font-mono)";

const STROKE: Record<VectorKind, { width: number; opacity: number; dash?: string }> = {
  primary: { width: 2.25, opacity: 1 },
  secondary: { width: 2, opacity: 0.78 },
  result: { width: 2.25, opacity: 1, dash: "1 0" },
  basis: { width: 1.75, opacity: 0.9 },
  ghost: { width: 1.25, opacity: 0.38, dash: "4 4" },
};

export function Plane({ state }: { state: PlaneScene }) {
  const range = state.range ?? 5;
  const unit = Math.min(W, H) / (range * 2 + 1.2);
  const matrix = useEasedMatrix(state.matrix ?? IDENTITY);

  // maths coords -> svg coords
  const px = ([x, y]: Vec): [number, number] => [W / 2 + x * unit, H / 2 - y * unit];
  const at = (v: Vec, transform = true) => px(transform ? apply(matrix, v) : v);
  const pt = (v: Vec, transform = true) => at(v, transform).join(",");

  const gridMode = state.grid ?? "on";
  const lines: React.ReactElement[] = [];

  if (gridMode !== "off") {
    const faint = gridMode === "faint";
    for (let k = -range; k <= range; k++) {
      const axis = k === 0;
      const common = {
        stroke: "currentColor",
        strokeWidth: axis ? 1.4 : 0.75,
        opacity: axis ? 0.85 : faint ? 0.12 : 0.26,
      };
      lines.push(
        <line
          key={`v${k}`}
          x1={at([k, -range])[0]}
          y1={at([k, -range])[1]}
          x2={at([k, range])[0]}
          y2={at([k, range])[1]}
          {...common}
        />,
        <line
          key={`h${k}`}
          x1={at([-range, k])[0]}
          y1={at([-range, k])[1]}
          x2={at([range, k])[0]}
          y2={at([range, k])[1]}
          {...common}
        />,
      );
    }
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full text-foreground" role="img">
      <defs>
        <marker
          id="nl-head"
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
        </marker>
        <pattern
          id="nl-hatch"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        </pattern>
      </defs>

      <g>{lines}</g>

      {/* Span of one vector is a line; of two, the whole shaded plane. */}
      {state.span?.length === 1 && (
        <line
          x1={at([state.span[0]![0] * -range * 2, state.span[0]![1] * -range * 2])[0]}
          y1={at([state.span[0]![0] * -range * 2, state.span[0]![1] * -range * 2])[1]}
          x2={at([state.span[0]![0] * range * 2, state.span[0]![1] * range * 2])[0]}
          y2={at([state.span[0]![0] * range * 2, state.span[0]![1] * range * 2])[1]}
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="6 5"
          opacity="0.55"
        />
      )}
      {state.span && state.span.length > 1 && (
        <rect x="0" y="0" width={W} height={H} fill="url(#nl-hatch)" opacity="0.1" />
      )}

      {/* The image of the unit square: its area is the determinant. */}
      {state.unitSquare && (
        <polygon
          points={[pt([0, 0]), pt([1, 0]), pt([1, 1]), pt([0, 1])].join(" ")}
          fill="url(#nl-hatch)"
          fillOpacity="0.5"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.75"
        />
      )}

      {state.eigenLines?.map((v, i) => (
        <line
          key={`eig${i}`}
          x1={at([v[0] * -range * 2, v[1] * -range * 2], false)[0]}
          y1={at([v[0] * -range * 2, v[1] * -range * 2], false)[1]}
          x2={at([v[0] * range * 2, v[1] * range * 2], false)[0]}
          y2={at([v[0] * range * 2, v[1] * range * 2], false)[1]}
          stroke="currentColor"
          strokeWidth="1.1"
          strokeDasharray="7 4"
          opacity="0.6"
        />
      ))}

      {state.points?.map((p, i) => {
        const [cx, cy] = at(p.at);
        return (
          <g key={`pt${i}`}>
            <circle cx={cx} cy={cy} r="4.5" fill="currentColor" opacity="0.9" />
            {p.label && (
              <text
                x={cx + 10}
                y={cy - 9}
                fontFamily={MONO}
                fontSize="13"
                fill="currentColor"
                opacity="0.75"
              >
                {p.label}
              </text>
            )}
          </g>
        );
      })}

      {state.projection && <Projection {...state.projection} at={at} />}

      {state.vectors?.map((vec, i) => (
        <Arrow key={`${vec.label ?? "v"}${i}`} vec={vec} at={at} />
      ))}
    </svg>
  );
}

function Arrow({ vec, at }: { vec: PlaneVector; at: (v: Vec, t?: boolean) => [number, number] }) {
  const style = STROKE[vec.kind ?? "primary"];
  const [ox, oy] = at([0, 0], vec.transform ?? true);
  const [x, y] = at(vec.v, vec.transform ?? true);
  const len = Math.hypot(x - ox, y - oy);
  return (
    <g opacity={style.opacity}>
      {len > 4 && (
        <line
          x1={ox}
          y1={oy}
          x2={x}
          y2={y}
          stroke="currentColor"
          strokeWidth={style.width}
          strokeDasharray={style.dash}
          markerEnd="url(#nl-head)"
        />
      )}
      {vec.label && (
        <text
          x={x + (x >= ox ? 12 : -12)}
          y={y + (y <= oy ? -10 : 18)}
          textAnchor={x >= ox ? "start" : "end"}
          fontFamily={MONO}
          fontSize="15"
          fill="currentColor"
        >
          {vec.label}
        </text>
      )}
    </g>
  );
}

function Projection({
  of,
  onto,
  at,
}: {
  of: Vec;
  onto: Vec;
  at: (v: Vec, t?: boolean) => [number, number];
}) {
  const dot = of[0] * onto[0] + of[1] * onto[1];
  const normSq = onto[0] * onto[0] + onto[1] * onto[1] || 1;
  const k = dot / normSq;
  const foot: Vec = [onto[0] * k, onto[1] * k];
  const [fx, fy] = at(foot);
  const [vx, vy] = at(of);
  return (
    <g>
      <line
        x1={vx}
        y1={vy}
        x2={fx}
        y2={fy}
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 4"
        opacity="0.6"
      />
      <circle cx={fx} cy={fy} r="3.5" fill="currentColor" />
    </g>
  );
}
