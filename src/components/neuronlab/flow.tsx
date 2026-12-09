/**
 * Flow scenes: boxes and arrows — pipelines, serving paths, training loops.
 *
 * The figure reads as a surface with cards resting on it. It is drawn back to
 * front: first the connectors, each lying just above the surface on the close
 * shadow it casts there, then the labels that hang off them, and last the
 * cards, which sit above all of it on a shadow of their own (`Card3D`).
 * Nothing passes under a card: every edge stops short of the card it points
 * at, so the join stays visible now that the card faces are translucent.
 *
 * Shading comes from `depth.tsx` and `currentColor` only — no hue anywhere,
 * because the page inverts between themes.
 */
import { Card3D, FX, SceneDefs } from "@/components/neuronlab/depth";
import { H, MONO, PAD, svgProps, W } from "@/components/neuronlab/frame";
import type { FlowScene } from "@/data/neuronlab/types";

type Node = FlowScene["nodes"][number];
type Edge = FlowScene["edges"][number];
type Pt = { x: number; y: number };
type Box = { x: number; y: number; w: number; h: number; cx: number; cy: number };

/** How far an edge stops short of the card it leaves or meets. */
const STANDOFF = 2.5;

/** How far a loop-back dips below the row it returns across. */
const LOOP_DROP = 46;

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

function curve(p0: Pt, c1: Pt, c2: Pt, p3: Pt) {
  return `M${p0.x},${p0.y} C${c1.x},${c1.y} ${c2.x},${c2.y} ${p3.x},${p3.y}`;
}

/** The point halfway along a cubic — where an edge label hangs. */
function midOf(p0: Pt, c1: Pt, c2: Pt, p3: Pt): Pt {
  return {
    x: (p0.x + 3 * c1.x + 3 * c2.x + p3.x) / 8,
    y: (p0.y + 3 * c1.y + 3 * c2.y + p3.y) / 8,
  };
}

/**
 * Whether the line is climbing where its label sits. A label is set above the
 * line, which is clear of a flat run but lands on a steep one — those get a
 * plate behind them so the line does not cut through the letters.
 */
function steepAt(p0: Pt, c1: Pt, c2: Pt, p3: Pt) {
  const tx = c2.x - c1.x + p3.x - p0.x;
  const ty = c2.y - c1.y + p3.y - p0.y;
  return Math.abs(ty) > 0.7 * Math.abs(tx);
}

type Route = {
  /** The line, stopping at the base of the arrowhead. */
  d: string;
  /** Where the arrow lands, just off the target card. */
  tip: Pt;
  /** Unit vector the arrow points along. */
  dir: Pt;
  /** Arrowhead length. */
  head: number;
  /** Anchor for the edge label: the middle of the line. */
  label: Pt;
  /** Hang the label under the line rather than over it. */
  labelUnder: boolean;
  /** The line runs steeply past its label and needs a plate behind it. */
  steep: boolean;
};

/**
 * Route one edge between two cards.
 *
 * Forward (the common case) runs from the source's right edge to the target's
 * left edge, straight when the two share a row and as a smooth S otherwise,
 * always arriving horizontally so the arrow reads as pointing into the card.
 *
 * A backward edge — a retrain loop, a feedback arrow — cannot use those ports:
 * drawn right-to-left it runs back through the row and buries its own head
 * under the target. It leaves and arrives vertically instead: off the face of
 * the source that looks toward the target, and up or down into the face of the
 * target that looks back toward the source. Within a row it dips below the row
 * and comes back up into the target's underside.
 */
function route(a: Box, b: Box): Route {
  const ahead = b.x - (a.x + a.w);
  const behind = a.x - (b.x + b.w);

  if (ahead >= 0) {
    const head = clamp(ahead * 0.55, 4.5, 9);
    const start = { x: a.x + a.w + STANDOFF, y: a.cy };
    const tip = { x: b.x - STANDOFF, y: b.cy };
    const end = { x: tip.x - head, y: tip.y };
    if (Math.abs(start.y - end.y) < 1.5) {
      return {
        d: `M${start.x},${start.y} L${end.x},${end.y}`,
        tip,
        dir: { x: 1, y: 0 },
        head,
        label: { x: (start.x + end.x) / 2, y: start.y },
        labelUnder: false,
        steep: false,
      };
    }
    // The handles stay within half the span: pulled out any further the curve
    // bows back past where it started and ends up under the card it just left.
    // In a narrow gap that leaves a symmetric S standing in the gap itself.
    const span = end.x - start.x;
    const k = Math.min(0.5 * span, clamp(0.45 * span, 20, 90));
    const c1 = { x: start.x + k, y: start.y };
    const c2 = { x: end.x - k, y: end.y };
    return {
      d: curve(start, c1, c2, end),
      tip,
      dir: { x: 1, y: 0 },
      head,
      label: midOf(start, c1, c2, end),
      labelUnder: false,
      steep: steepAt(start, c1, c2, end),
    };
  }

  const head = 8;

  if (behind >= 0) {
    // Leave the face that looks toward the target, arrive on the face that
    // looks back at the source: two loops sharing a card never collide.
    const from = a.cx - 0.22 * a.w;
    const to = b.cx + 0.22 * b.w;
    const under = b.y > a.y + a.h + 6;
    const over = b.y + b.h + 6 < a.y;
    if (under || over) {
      const sign = under ? 1 : -1;
      const start = { x: from, y: under ? a.y + a.h + STANDOFF : a.y - STANDOFF };
      const tip = { x: to, y: under ? b.y - STANDOFF : b.y + b.h + STANDOFF };
      const end = { x: tip.x, y: tip.y - sign * head };
      const lane = under ? (a.y + a.h + b.y) / 2 : (b.y + b.h + a.y) / 2;
      const c1 = { x: start.x, y: lane };
      const c2 = { x: end.x, y: lane };
      return {
        d: curve(start, c1, c2, end),
        tip,
        dir: { x: 0, y: sign },
        head,
        label: midOf(start, c1, c2, end),
        labelUnder: false,
        steep: steepAt(start, c1, c2, end),
      };
    }
    // Same row: around and under, back up into the target's underside.
    const floor = Math.max(a.y + a.h, b.y + b.h);
    const lane = Math.max(floor + 18, Math.min(H - 14, floor + LOOP_DROP));
    const start = { x: from, y: a.y + a.h + STANDOFF };
    const tip = { x: to, y: b.y + b.h + STANDOFF };
    const end = { x: tip.x, y: tip.y + head };
    const c1 = { x: start.x, y: lane };
    const c2 = { x: end.x, y: lane };
    return {
      d: curve(start, c1, c2, end),
      tip,
      dir: { x: 0, y: -1 },
      head,
      label: midOf(start, c1, c2, end),
      labelUnder: true,
      steep: false,
    };
  }

  // The two cards share columns: drop straight from one face to the other.
  const down = b.cy >= a.cy;
  const sign = down ? 1 : -1;
  const start = { x: a.cx, y: down ? a.y + a.h + STANDOFF : a.y - STANDOFF };
  const tip = { x: b.cx, y: down ? b.y - STANDOFF : b.y + b.h + STANDOFF };
  const end = { x: tip.x, y: tip.y - sign * head };
  const lane = (start.y + end.y) / 2;
  const c1 = { x: start.x, y: lane };
  const c2 = { x: end.x, y: lane };
  return {
    d: curve(start, c1, c2, end),
    tip,
    dir: { x: 0, y: sign },
    head,
    label: midOf(start, c1, c2, end),
    labelUnder: false,
    steep: steepAt(start, c1, c2, end),
  };
}

/** The arrowhead, as a triangle so it can be sized to the gap it lands in. */
function headPoints({ tip, dir, head }: Route) {
  const half = head * 0.42;
  const bx = tip.x - dir.x * head;
  const by = tip.y - dir.y * head;
  return [
    `${tip.x},${tip.y}`,
    `${bx - dir.y * half},${by + dir.x * half}`,
    `${bx + dir.y * half},${by - dir.x * half}`,
  ].join(" ");
}

export function Flow({ scene }: { scene: FlowScene }) {
  const [ex, ey] = scene.extent ?? [12, 6];
  const ux = (W - PAD) / ex;
  const uy = (H - PAD) / ey;
  const box = (n: Node): Box => {
    const w = (n.w ?? 2.6) * ux;
    const h = 1.15 * uy;
    const x = PAD / 2 + n.x * ux;
    const y = PAD / 2 + n.y * uy;
    return { x, y, w, h, cx: x + w / 2, cy: y + h / 2 };
  };
  const byId = new Map(scene.nodes.map((n) => [n.id, n]));

  const wires: { e: Edge; r: Route }[] = [];
  for (const e of scene.edges) {
    const a = byId.get(e.from);
    const b = byId.get(e.to);
    if (a && b) wires.push({ e, r: route(box(a), box(b)) });
  }

  return (
    <svg {...svgProps}>
      <SceneDefs />

      {/* 1. the connectors, each lying just above the surface on its own
             shadow — the same close shadow the cards above them use */}
      {wires.map(({ e, r }, i) => (
        <g key={i} filter={FX.lift} opacity={e.dashed ? 0.55 : 0.92}>
          <path
            d={r.d}
            fill="none"
            stroke="currentColor"
            strokeWidth={e.dashed ? 1.2 : 1.5}
            strokeLinecap="round"
            strokeDasharray={e.dashed ? "5 4" : undefined}
          />
          <polygon points={headPoints(r)} fill="currentColor" />
        </g>
      ))}

      {/* 2. edge labels, set clear of the line; where the line climbs past the
             label, a plate the colour of the panel keeps it off the letters */}
      {wires.map(({ e, r }, i) => {
        if (!e.label) return null;
        const y = r.labelUnder ? r.label.y + 21 : r.label.y - 11;
        const w = e.label.length * 6.7 + 8;
        return (
          <g key={i}>
            {r.steep && (
              <rect
                x={r.label.x - w / 2}
                y={y - 10.5}
                width={w}
                height={14}
                rx="2"
                fill="var(--color-card)"
              />
            )}
            <text
              x={r.label.x}
              y={y}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="11.5"
              fill="currentColor"
              opacity="0.8"
            >
              {e.label}
            </text>
          </g>
        );
      })}

      {/* 3. the cards, above everything, each on its own shadow */}
      {scene.nodes.map((n) => {
        const b = box(n);
        return (
          <g key={n.id}>
            <Card3D x={b.x} y={b.y} w={b.w} h={b.h} dashed={n.dashed === true} />
            <text
              x={b.cx}
              y={b.cy + (n.sub ? -3 : 5)}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="13"
              fill="currentColor"
            >
              {n.label}
            </text>
            {n.sub && (
              <text
                x={b.cx}
                y={b.cy + 15}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="11"
                fill="currentColor"
                opacity="0.7"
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
