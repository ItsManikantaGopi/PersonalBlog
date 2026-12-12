/**
 * Diagrams for the research pages.
 *
 * Everything is hand-drawn SVG in a single ink colour: white strokes and white
 * type on the black page, inherited through `currentColor`. No fills, no
 * gradients, no second hue — a figure should read like something drawn on
 * paper, and print the same way.
 */

import type { ReactNode } from "react";

const LINE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1,
} as const;

const MONO = "var(--font-mono)";

function Box({
  x,
  y,
  w,
  h,
  label,
  sub,
  dashed,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  dashed?: boolean;
}) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={2}
        {...LINE}
        strokeDasharray={dashed ? "4 4" : undefined}
      />
      <text
        x={cx}
        y={sub ? cy - 2 : cy + 4}
        textAnchor="middle"
        fill="currentColor"
        fontFamily={MONO}
        fontSize={11}
      >
        {label}
      </text>
      {sub ? (
        <text
          x={cx}
          y={cy + 13}
          textAnchor="middle"
          fill="currentColor"
          fontFamily={MONO}
          fontSize={9}
          opacity={0.62}
        >
          {sub}
        </text>
      ) : null}
    </g>
  );
}

function ArrowRight({
  x,
  y,
  len = 36,
  label,
}: {
  x: number;
  y: number;
  len?: number;
  label?: string;
}) {
  return (
    <g>
      <g {...LINE} strokeLinecap="round" strokeLinejoin="round">
        <line x1={x} y1={y} x2={x + len} y2={y} />
        <polyline points={`${x + len - 6},${y - 4} ${x + len},${y} ${x + len - 6},${y + 4}`} />
      </g>
      {label ? (
        <text
          x={x + len / 2}
          y={y - 8}
          textAnchor="middle"
          fill="currentColor"
          fontFamily={MONO}
          fontSize={9}
          opacity={0.62}
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

function ArrowUp({
  x,
  y,
  len = 30,
  label,
}: {
  x: number;
  y: number;
  len?: number;
  label?: string;
}) {
  return (
    <g>
      <g {...LINE} strokeLinecap="round" strokeLinejoin="round">
        <line x1={x} y1={y} x2={x} y2={y - len} />
        <polyline points={`${x - 4},${y - len + 6} ${x},${y - len} ${x + 4},${y - len + 6}`} />
      </g>
      {label ? (
        <text
          x={x + 8}
          y={y - len / 2}
          fill="currentColor"
          fontFamily={MONO}
          fontSize={9}
          opacity={0.62}
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

function Note({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <text x={x} y={y} fill="currentColor" fontFamily={MONO} fontSize={9} opacity={0.62}>
      {children}
    </text>
  );
}

function Canvas({
  height,
  title,
  children,
}: {
  height: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={`0 0 720 ${height}`}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={title}
      className="h-auto w-full min-w-[560px] text-foreground"
    >
      <title>{title}</title>
      {children}
    </svg>
  );
}

/** Numbered figure frame with a mono caption, like a plate in a paper. */
export function Figure({
  n,
  caption,
  children,
}: {
  n: string;
  caption: string;
  children: ReactNode;
}) {
  return (
    <figure className="mt-7 border border-border">
      <div className="overflow-x-auto p-5 md:p-6">{children}</div>
      <figcaption className="fig-label border-t border-border px-5 py-3 md:px-6">
        Fig. {n} — {caption}
      </figcaption>
    </figure>
  );
}

/** How a question gets answered: observe, measure, change the smallest thing, verify. */
export function MethodDiagram() {
  const y = 34;
  const h = 54;
  const w = 150;
  const steps = [
    { x: 0, label: "observe", sub: "what is actually slow" },
    { x: 190, label: "measure", sub: "on real data" },
    { x: 380, label: "change", sub: "the smallest thing" },
    { x: 570, label: "verify", sub: "what moved" },
  ];
  const firstMid = 0 + w / 2;
  const lastMid = 570 + w / 2;
  return (
    <Canvas height={132} title="Method: observe, measure, change the smallest thing, verify">
      {steps.map((step, i) => (
        <g key={step.label}>
          <Box x={step.x} y={y} w={w} h={h} label={step.label} sub={step.sub} />
          {i < steps.length - 1 ? <ArrowRight x={step.x + w + 4} y={y + h / 2} len={32} /> : null}
        </g>
      ))}
      <g {...LINE} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 4">
        <path
          d={`M ${lastMid} ${y + h} L ${lastMid} 122 L ${firstMid} 122 L ${firstMid} ${y + h + 6}`}
        />
        <polyline
          points={`${firstMid - 4},${y + h + 12} ${firstMid},${y + h + 6} ${firstMid + 4},${y + h + 12}`}
        />
      </g>
      <Note x={252} y={112}>
        the finding is whatever survives the second measurement
      </Note>
    </Canvas>
  );
}

/** Compose posters directly instead of screenshotting a browser. */
export function RenderingDiagram() {
  return (
    <Canvas height={170} title="Campaign posters composed without a browser">
      <Box x={0} y={30} w={150} h={54} label="Rails" sub="batch submit, seal" />
      <ArrowRight x={154} y={57} len={32} />
      <Box x={190} y={30} w={150} h={54} label="Asynq queue" sub="on Dragonfly · KEDA" />
      <ArrowRight x={344} y={57} len={32} />
      <Box x={380} y={30} w={160} h={54} label="capture-service" sub="Go · libvips · Pango" />
      <ArrowRight x={544} y={57} len={32} />
      <Box x={580} y={30} w={140} h={54} label="S3 + CDN" sub="name plate 7 ms" />
      <Box
        x={380}
        y={118}
        w={160}
        h={44}
        label="headless Chrome"
        sub="514 ms · 390–605 MB"
        dashed
      />
      <ArrowUp x={460} y={118} len={30} label="replaced" />
      <Note x={0} y={140}>
        load test, KEDA autoscaling:
      </Note>
      <Note x={0} y={156}>
        49,995 posters · 0 failures · 3 min 40 s
      </Note>
    </Canvas>
  );
}

/** Measure contrast first; ask the model once, at the end. */
export function RankingDiagram() {
  const y = 30;
  const h = 54;
  return (
    <Canvas height={158} title="Contrast is measured before the model is asked">
      <Box x={0} y={y} w={160} h={h} label="candidates" sub="fonts × colours" />
      <ArrowRight x={164} y={y + h / 2} len={30} />
      <Box x={194} y={y} w={170} h={h} label="WCAG contrast" sub="real pixels, exact" />
      <ArrowRight x={368} y={y + h / 2} len={30} />
      <Box x={398} y={y} w={150} h={h} label="shortlist" sub="24, diverse" />
      <ArrowRight x={552} y={y + h / 2} len={30} />
      <Box x={582} y={y} w={138} h={h} label="one call" sub="batched vision" />
      <g {...LINE} strokeDasharray="4 4" strokeLinecap="round">
        <line x1={0} y1={112} x2={720} y2={112} />
      </g>
      <Note x={0} y={132}>
        before: one OpenAI o3 call per creative · ~$0.074 · 40–120 s
      </Note>
      <Note x={0} y={150}>
        after: ~$0.0007 · 5–7 s · more readable picks, more colour variety
      </Note>
    </Canvas>
  );
}

/** Convert images on request; let the CDN keep the result. */
export function DeliveryDiagram() {
  return (
    <Canvas height={172} title="WebP converted on request and cached at the edge">
      <Box x={0} y={28} w={160} h={54} label="client" sub="asks for .webp" />
      <ArrowRight x={164} y={55} len={30} />
      <Box x={194} y={28} w={170} h={54} label="CloudFront" sub="caches the result" />
      <ArrowRight x={368} y={55} len={30} label="miss" />
      <Box x={398} y={28} w={170} h={54} label="image service" sub="sharp, on the fly" />
      <ArrowRight x={572} y={55} len={30} />
      <Box x={602} y={28} w={118} h={54} label="~55 KB" sub="was ~200 KB" />
      <Box x={398} y={120} w={170} h={44} label="S3 original" sub="JPG / PNG, untouched" />
      <ArrowUp x={483} y={120} len={34} />
      <Note x={0} y={132}>
        no backfill, no second copy;
      </Note>
      <Note x={0} y={148}>
        rollout: internal → 10% → 100%
      </Note>
      <Note x={0} y={164}>
        ~6.4M requests/day · CDN transfer −60–73%
      </Note>
    </Canvas>
  );
}

/** Capacity follows a signal that represents work, not a guess. */
export function CapacityDiagram() {
  return (
    <Canvas
      height={160}
      title="Queue depth drives workers, workers drive nodes, a cap bounds the blast radius"
    >
      <Box x={0} y={30} w={160} h={54} label="queue depth" sub="the real signal" />
      <ArrowRight x={164} y={57} len={30} />
      <Box x={194} y={30} w={160} h={54} label="KEDA" sub="scales workers" />
      <ArrowRight x={358} y={57} len={30} />
      <Box x={388} y={30} w={170} h={54} label="Karpenter" sub="spot-first pools" />
      <ArrowRight x={562} y={57} len={30} />
      <Box x={592} y={30} w={128} h={54} label="vCPU cap" sub="bounded" />
      <g {...LINE} strokeDasharray="4 4" strokeLinecap="round">
        <line x1={0} y1={112} x2={720} y2={112} />
      </g>
      <Note x={0} y={132}>
        every change checked against Cost Explorer and Savings Plan coverage
      </Note>
      <Note x={0} y={152}>
        ≈$600/day → ≈$405–435/day · EC2 compute ≈$120/day → $35–60/day
      </Note>
    </Canvas>
  );
}

/** A search engine taken apart far enough to be rebuilt. */
export function SearchDiagram() {
  return (
    <Canvas
      height={172}
      title="Search engine internals: analyzer, segments, scoring, fuzzy matching"
    >
      <Box x={0} y={30} w={150} h={54} label="documents" sub="text in" />
      <ArrowRight x={154} y={57} len={30} />
      <Box x={184} y={30} w={160} h={54} label="analyzer" sub="terms + postings" />
      <ArrowRight x={348} y={57} len={30} />
      <Box x={378} y={30} w={170} h={54} label="segments" sub="byte-level format" />
      <ArrowRight x={552} y={57} len={30} />
      <Box x={582} y={30} w={138} h={54} label="BM25" sub="ranked hits" />
      <Box x={378} y={118} w={170} h={44} label="FST + automata" sub="fuzzy terms" />
      <ArrowUp x={463} y={118} len={34} />
      <Note x={0} y={132}>
        written to be broken:
      </Note>
      <Note x={0} y={148}>
        inverted index, BKD trees,
      </Note>
      <Note x={0} y={164}>
        a cluster you can kill a node in
      </Note>
    </Canvas>
  );
}
