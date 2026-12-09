/**
 * Flow scenes: boxes and arrows — pipelines, serving paths, training loops.
 *
 * The figure reads as a surface with cards resting on it. It is drawn back to
 * front: first the connectors, each lying just above the surface on the close
 * shadow it casts there, then an invisible band along each one for the pointer
 * to find, then the labels that hang off them, and last the cards, which sit
 * above all of it on a shadow of their own (`Card3D`). Nothing passes under a
 * card: every edge stops short of the card it points at, so the join stays
 * visible now that the card faces are translucent.
 *
 * Pointing at a card or a connector lights its path and drops the rest of the
 * pipeline back. Cards are the tab stops, so the same highlight is reachable
 * from the keyboard. Only opacity and stroke width move, never geometry.
 *
 * Shading comes from `depth.tsx` and `currentColor`, so a part of the figure
 * is tinted by setting `color` on the group that holds it. The card faces are
 * gradients defined in `<defs>`, and a gradient stop resolves `currentColor`
 * against the gradient element rather than the shape using it, so a tinted
 * card keeps its neutral translucent face and takes the colour on its outline.
 * That is the behaviour wanted here: text on a card stays on the same dark
 * panel it has always been on.
 */
import { useState } from "react";

import { Card3D, FX, SceneDefs } from "@/components/neuronlab/depth";
import { H, MONO, PAD, svgProps, W } from "@/components/neuronlab/frame";
import { C, PLATE } from "@/components/neuronlab/palette";
import type { FlowScene } from "@/data/neuronlab/types";

type Node = FlowScene["nodes"][number];
type Edge = FlowScene["edges"][number];
type Pt = { x: number; y: number };
type Box = { x: number; y: number; w: number; h: number; cx: number; cy: number };

/** A colour for one part of the figure, or null to leave it monochrome. */
type Tone = string | null;

/**
 * What a card has to say about itself for the figure to colour it.
 *
 * A flow scene carries no role: the step's prose never reaches this renderer,
 * so the only honest signal is the wording the figure already puts on its own
 * cards. These two lists are matched whole-word against a card's label and
 * sub, and they are short because every entry was checked against all 98 flow
 * scenes in the lessons. A word that fired anywhere it did not mean failure
 * was dropped rather than special-cased.
 *
 * Most pipelines contain none of these words and stay monochrome, which is the
 * right answer for a pipeline: a diagram where every box is a different colour
 * says less than one where none of them is.
 */
const FAILS = [
  "wrong",
  "stale",
  "leaked",
  "died",
  "idle",
  "discarded",
  "invented",
  "not real",
  "not a version",
] as const;

/** The counterpart wording, for the branch a figure says it kept. */
const KEPT = ["taken", "real", "a version", "right"] as const;

/** How far the rest of the figure drops back while one path is highlighted. */
const DIM = 0.2;

/** Half-width of the invisible band that makes a thin connector hoverable. */
const GRAB = 7;

/** Where an edge label sits: its baseline, and the plate box around it. */
type LabelAt = { x: number; y: number; w: number; plate: boolean };

function says(text: string, words: readonly string[]) {
  const t = ` ${text
    .toLowerCase()
    .replace(/[^a-z0-9+]+/g, " ")
    .trim()} `;
  return words.some((w) => t.includes(` ${w} `));
}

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
  /** The edge returns to a card the flow has already passed: a loop. */
  back: boolean;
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
        back: false,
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
      back: false,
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
        back: true,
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
      back: true,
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
    back: false,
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

  // Pointing at one part of the figure lights its path and drops the rest
  // back. On a dense scene such as `attention`, seven cards and eight edges,
  // tracing a route by pointing at it beats reading it off the geometry.
  // Nothing in the layout moves: only opacity and stroke width.
  const stamp = scene.nodes.map((n) => n.id).join(",");
  const [held, setHeld] = useState<{ stamp: string; at: string | null }>({ stamp, at: null });
  // A step swaps the whole diagram out, so a highlight held over from the last
  // one would land on whatever card happened to reuse the id.
  const active = held.stamp === stamp ? held.at : null;
  const hold = (at: string | null) => setHeld({ stamp, at });

  const words = (n: Node) => `${n.label} ${n.sub ?? ""}`;

  // Good and bad only earn their place where the figure draws a contrast, so
  // they are unlocked together by one card naming a failure. A lone green box
  // in a pipeline is decoration; a green branch beside a red one is the point.
  const failing = scene.nodes.some((n) => says(words(n), FAILS));

  // No card is coloured by what its neighbours say. An earlier pass spread
  // `bad` to every dashed card in a figure that named a failure, which drew
  // `decision-trees` step 4 with a red box reading "would have been better",
  // the colour flatly contradicting the words on it. Dashed means off the main
  // path, and off the main path is sometimes a mistake and sometimes only a
  // road not taken; the figure cannot tell you which unless it says so.
  const nodeTone = (n: Node): Tone => {
    // A card that states its role is taken at its word, and the word lists
    // below are only for the lessons that state nothing.
    //
    // The lists were always a stand-in. They read the English on the card and
    // guess, so they are both deaf and over-eager: tool-calling step 5 names
    // four failures and the list fires on two of them ("wrong tool", "invented
    // arg") while missing "same call, x5" and "error text", so a figure about
    // four ways of failing drew two of them as ordinary steps. No word list
    // fixes that in general, because the next lesson will word it differently
    // again. A lesson saying which card is the failure is the only thing that
    // can be right every time.
    if (n.role) return C[n.role];
    if (says(words(n), FAILS)) return C.bad;
    if (failing && says(words(n), KEPT)) return C.good;
    return n.dashed ? C.muted : null;
  };

  const edgeTone = (e: Edge, r: Route): Tone => {
    // An edge that states its own role outranks all of this, including the
    // loop rule: a lesson that bothers to say what an arrow means knows more
    // than the shape of the arrow does.
    if (e.role) return C[e.role];
    // A loop is the one relationship that is not "and then": the figure went
    // to the trouble of drawing a way back, which is what the step is about.
    if (r.back) return C.subject;
    // A branch belongs to the card it serves, so it is drawn in that card's
    // colour. Only dashed edges take one: a solid edge is the main path.
    if (!e.dashed) return null;
    const a = byId.get(e.from);
    const b = byId.get(e.to);
    return (a && nodeTone(a)) ?? (b && nodeTone(b)) ?? C.muted;
  };

  const boxes = scene.nodes.map(box);
  const placed: LabelAt[] = [];
  const hits = (a: LabelAt, b: Box) =>
    a.x + a.w / 2 > b.x && a.x - a.w / 2 < b.x + b.w && a.y + 3.5 > b.y && a.y - 10.5 < b.y + b.h;

  /**
   * Place an edge's label, which is harder than hanging it off the middle of
   * the line.
   *
   * Cards can be eight pixels apart, and a label wider than the gap runs
   * straight over the two it joins: `model-serving` step 3 read "the
   * bottleneck" across the face of both cards. Where that happens the label
   * steps clear of them, on whichever side has room.
   *
   * Two labels landing on each other is the other way this goes wrong. In
   * `tokens` step 7 the arrows out of `decoder` put "text" and "wait" in the
   * same place, and a reader cannot tell which word belongs to which arrow.
   * The later one slides along its own edge until it is clear.
   *
   * Anything that had to be moved keeps a plate, so the letters end up on the
   * panel rather than on whatever they were moved over.
   */
  const place = (text: string, r: Route, coloured: boolean): LabelAt => {
    const at: LabelAt = {
      x: r.label.x,
      w: text.length * 6.7 + 8,
      y: r.labelUnder ? r.label.y + 21 : r.label.y - 11,
      plate: r.steep || coloured,
    };

    const over = boxes.filter((b) => hits(at, b));
    if (over.length > 0) {
      const above = Math.min(...over.map((b) => b.y)) - 7;
      const below = Math.max(...over.map((b) => b.y + b.h)) + 17;
      at.y = above >= 14 ? above : Math.min(below, H - 6);
      at.plate = true;
    }

    const away = r.tip.y >= at.y ? 1 : -1;
    const clash = (o: LabelAt) =>
      at.x + at.w / 2 > o.x - o.w / 2 &&
      at.x - at.w / 2 < o.x + o.w / 2 &&
      Math.abs(at.y - o.y) < 15;
    for (let step = 0; step < 3 && placed.some(clash); step++) {
      at.y += away * 16;
      at.plate = true;
    }

    placed.push(at);
    return at;
  };

  const wires: { e: Edge; r: Route; tone: Tone; at: LabelAt | null }[] = [];
  for (const e of scene.edges) {
    const a = byId.get(e.from);
    const b = byId.get(e.to);
    if (!a || !b) continue;
    const r = route(box(a), box(b));
    const tone = edgeTone(e, r);
    wires.push({ e, r, tone, at: e.label ? place(e.label, r, !!tone && tone !== C.muted) : null });
  }

  const litNodes = new Set<string>();
  const litEdges = new Set<number>();
  const pointedEdge = active?.startsWith("e:") ? Number(active.slice(2)) : -1;
  const pointed = wires[pointedEdge];
  if (pointed) {
    litEdges.add(pointedEdge);
    litNodes.add(pointed.e.from).add(pointed.e.to);
  } else if (active) {
    litNodes.add(active);
    wires.forEach(({ e }, i) => {
      if (e.from !== active && e.to !== active) return;
      litEdges.add(i);
      litNodes.add(e.from).add(e.to);
    });
  }
  const nodeLit = (id: string) => !active || litNodes.has(id);
  const edgeLit = (i: number) => !active || litEdges.has(i);

  return (
    <svg {...svgProps} onPointerLeave={() => hold(null)}>
      <SceneDefs />

      {/* 1. the connectors, each lying just above the surface on its own
             shadow — the same close shadow the cards above them use. A dashed
             line that carries a colour is already marked out as different and
             does not also need to be faint. */}
      {wires.map(({ e, r, tone }, i) => (
        <g
          key={i}
          filter={FX.lift}
          opacity={
            (!e.dashed ? 0.92 : tone && tone !== C.muted ? 0.82 : 0.55) * (edgeLit(i) ? 1 : DIM)
          }
          style={tone ? { color: tone } : undefined}
        >
          <path
            d={r.d}
            fill="none"
            stroke="currentColor"
            strokeWidth={(e.dashed ? 1.2 : 1.5) * (active && litEdges.has(i) ? 1.5 : 1)}
            strokeLinecap="round"
            strokeDasharray={e.dashed ? "5 4" : undefined}
          />
          <polygon points={headPoints(r)} fill="currentColor" />
        </g>
      ))}

      {/* 2. an invisible band along each connector. A 1.2px dashed line is too
             thin to point at, so the thing the pointer actually meets is this,
             and it sits under the cards so a card always wins where they
             overlap. */}
      {wires.map(({ r }, i) => (
        <path
          key={i}
          d={r.d}
          fill="none"
          stroke="transparent"
          strokeWidth={GRAB * 2}
          pointerEvents="stroke"
          onPointerEnter={() => hold(`e:${i}`)}
        />
      ))}

      {/* 3. edge labels, set clear of the line. A plate the colour of the panel
             goes behind a label wherever the line climbs steeply past it, and
             behind every coloured one too: a tinted line reads as a filled
             shape where it passes close, and the words have to win. A muted
             line keeps a full-strength label: greying scaffolding is worth
             doing to its geometry, not to the one part that has to be read.
             Labels take no pointer events, so the band underneath still gets
             the hover where the two sit on top of each other. */}
      {wires.map(({ e, tone, at }, i) => {
        if (!e.label || !at) return null;
        const ink = tone === C.muted ? null : tone;
        const lit = edgeLit(i);
        return (
          <g key={i} opacity={lit ? 1 : DIM} pointerEvents="none">
            {(at.plate || (active && lit)) && (
              <rect
                x={at.x - at.w / 2}
                y={at.y - 10.5}
                width={at.w}
                height={14}
                rx="2"
                fill={PLATE}
              />
            )}
            <text
              x={at.x}
              y={at.y}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="11.5"
              fill={ink ?? "currentColor"}
              opacity={ink || (active && lit) ? 1 : 0.8}
            >
              {e.label}
            </text>
          </g>
        );
      })}

      {/* 4. the cards, above everything, each on its own shadow. They are the
             figure's hit targets and its tab stops: focusing one lights the
             same path hovering it does, so the highlight is reachable without
             a pointer. */}
      {scene.nodes.map((n) => {
        const b = box(n);
        const tone = nodeTone(n);
        const ink = tone === C.muted ? null : tone;
        const lit = nodeLit(n.id);
        return (
          <g
            key={n.id}
            opacity={lit ? 1 : DIM}
            tabIndex={0}
            aria-label={n.sub ? `${n.label}, ${n.sub}` : n.label}
            onPointerEnter={() => hold(n.id)}
            onFocus={() => hold(n.id)}
            onBlur={() => hold(null)}
          >
            <g style={tone ? { color: tone } : undefined}>
              <Card3D x={b.x} y={b.y} w={b.w} h={b.h} dashed={n.dashed === true} />
            </g>
            <text
              x={b.cx}
              y={b.cy + (n.sub ? -3 : 5)}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="13"
              fill={ink ?? "currentColor"}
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
                fill={ink ?? "currentColor"}
                // A sub line is set back from its label by being dimmer. A
                // coloured one is already set apart by being coloured, and
                // dimming it as well measured 4.0:1 against the card face,
                // under the 4.5 that 11px text needs. Two points of
                // separation are enough when one of them costs legibility.
                opacity={ink ? 0.85 : 0.7}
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
