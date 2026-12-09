/**
 * Shared depth primitives for NeuronLab figures.
 *
 * The figures are meant to read as solid objects rather than line drawings.
 * Every surface gets a lit face, a shaded side and a contact shadow, and all
 * of them are driven from the one light direction declared here, so the whole
 * page agrees about where the light is coming from.
 *
 * Everything is shaded from `currentColor` through opacity, never from a hue,
 * because the site is monochrome and inverts between light and dark themes.
 * A gradient with a baked-in colour would survive one theme and ruin the other.
 *
 * This file is the contract the per-scene renderers share.
 *
 * A known limitation, found independently by four people reworking the four
 * figure types and measured afterwards: the drop shadows below do almost
 * nothing on this site. `FX.lift`, `FX.float` and `Contact` all flood pure
 * black, the page background is `oklch(0 0 0)` and the figure card is
 * `oklch(0.16 0 0)`, so there is very little left to darken. Disabling every
 * filter on a representative figure changes 0.105% of its pixels. They earn
 * their keep only at an object's rim, and would earn it properly on a light
 * background.
 *
 * The depth you actually see here comes from the gradients, the geometry and
 * the lit edges, not from shadow — which is the right answer for a dark page,
 * where volume reads from light rather than from shade. Two related quirks
 * follow from the same cause and only matter if a light theme ever ships:
 * `Node3D`'s specular highlight is `currentColor`, so under inversion it
 * becomes a dimple rather than a highlight, and `nl-top` makes the top face
 * the darkest surface rather than the lightest.
 *
 * Left as it is deliberately. Every renderer has been tuned against these
 * exact values, and rewriting them for a tenth of a percent of pixels would
 * churn all five for no visible gain. Revisit together with a light theme.
 */

/** Screen offset of one unit of extrusion. Up and to the right: the light sits
 *  front-left, so the lit top face is visible and the right side falls away. */
export const SKEW = { dx: 9, dy: -7 } as const;

/** Default extrusion in scene units. */
export const DEPTH = 13;

/** Gradient and filter ids, so a renderer never hand-writes a url(#...). */
export const FILL = {
  face: "url(#nl-face)",
  faceMuted: "url(#nl-face-muted)",
  side: "url(#nl-side)",
  top: "url(#nl-top)",
  sphere: "url(#nl-sphere)",
  sheet: "url(#nl-sheet)",
} as const;

export const FX = {
  lift: "url(#nl-lift)",
  float: "url(#nl-float)",
} as const;

/**
 * Put exactly one of these inside every <svg> that uses the helpers below.
 * The ids are global to the document; repeating them across figures is
 * harmless because each definition is identical.
 */
export function SceneDefs() {
  return (
    <defs>
      {/* Front face: lit at the top-left, falling away to the bottom-right. */}
      <linearGradient id="nl-face" x1="0" y1="0" x2="0.35" y2="1">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.30" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.14" />
      </linearGradient>
      <linearGradient id="nl-face-muted" x1="0" y1="0" x2="0.35" y2="1">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.13" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.06" />
      </linearGradient>
      {/* Top face catches the most light. */}
      <linearGradient id="nl-top" x1="0" y1="1" x2="0.6" y2="0">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.46" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.28" />
      </linearGradient>
      {/* Right side turns away from the light. */}
      <linearGradient id="nl-side" x1="0" y1="0" x2="1" y2="0.4">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.20" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.07" />
      </linearGradient>
      {/* Area fills under a curve: solid at the curve, gone at the baseline. */}
      <linearGradient id="nl-sheet" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.02" />
      </linearGradient>
      {/* Sphere shading for a node, highlight offset toward the light. */}
      <radialGradient id="nl-sphere" cx="0.34" cy="0.3" r="0.78">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.72" />
        <stop offset="55%" stopColor="currentColor" stopOpacity="0.30" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.12" />
      </radialGradient>

      {/* A close shadow, for something resting just above the surface. */}
      <filter id="nl-lift" x="-30%" y="-30%" width="170%" height="170%">
        <feDropShadow dx="2.5" dy="4" stdDeviation="3.5" floodColor="#000" floodOpacity="0.42" />
      </filter>
      {/* A wider one, for something genuinely above the plane. */}
      <filter id="nl-float" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="4" dy="9" stdDeviation="8" floodColor="#000" floodOpacity="0.46" />
      </filter>
    </defs>
  );
}

/**
 * An extruded rectangular prism, drawn from its front face.
 *
 * The front face is the rectangle you ask for; the top and right faces are
 * built from it by SKEW, so a row of boxes sharing a baseline lines up without
 * any per-caller arithmetic. Faces are emitted back to front, so a plain
 * left-to-right render order gives correct overlap.
 */
export function Box3D({
  x,
  y,
  w,
  h,
  depth = DEPTH,
  muted = false,
  outline = true,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  depth?: number;
  muted?: boolean;
  outline?: boolean;
}) {
  const dx = (SKEW.dx / DEPTH) * depth;
  const dy = (SKEW.dy / DEPTH) * depth;
  const stroke = outline ? "currentColor" : "none";
  const op = muted ? 0.3 : 0.55;
  return (
    <g>
      {/* right side */}
      <polygon
        points={`${x + w},${y} ${x + w + dx},${y + dy} ${x + w + dx},${y + h + dy} ${x + w},${y + h}`}
        fill={FILL.side}
        stroke={stroke}
        strokeOpacity={op}
        strokeWidth="1"
      />
      {/* top */}
      <polygon
        points={`${x},${y} ${x + dx},${y + dy} ${x + w + dx},${y + dy} ${x + w},${y}`}
        fill={muted ? FILL.faceMuted : FILL.top}
        stroke={stroke}
        strokeOpacity={op}
        strokeWidth="1"
      />
      {/* front */}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={muted ? FILL.faceMuted : FILL.face}
        stroke={stroke}
        strokeOpacity={muted ? 0.4 : 0.8}
        strokeWidth="1"
      />
    </g>
  );
}

/**
 * A raised card: the flat cousin of Box3D, for flow diagram nodes. It sits
 * above the surface on a shadow rather than being extruded, which keeps text
 * on it readable.
 */
export function Card3D({
  x,
  y,
  w,
  h,
  dashed = false,
  emphasis = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  dashed?: boolean;
  emphasis?: boolean;
}) {
  return (
    <g filter={emphasis ? FX.float : FX.lift}>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="2"
        fill={dashed ? FILL.faceMuted : FILL.face}
        stroke="currentColor"
        strokeOpacity={dashed ? 0.45 : 0.85}
        strokeWidth="1"
        strokeDasharray={dashed ? "4 3" : undefined}
      />
      {/* top highlight, the lit edge of the card */}
      <line
        x1={x + 1}
        y1={y + 0.75}
        x2={x + w - 1}
        y2={y + 0.75}
        stroke="currentColor"
        strokeOpacity={dashed ? 0.18 : 0.42}
        strokeWidth="1.5"
      />
    </g>
  );
}

/** A sphere-shaded node. `active` lifts it off the page and brightens it. */
export function Node3D({
  cx,
  cy,
  r,
  active = false,
  dim = false,
}: {
  cx: number;
  cy: number;
  r: number;
  active?: boolean;
  dim?: boolean;
}) {
  return (
    <g filter={active ? FX.float : FX.lift} opacity={dim ? 0.4 : 1}>
      <circle cx={cx} cy={cy} r={r} fill={FILL.sphere} />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="currentColor"
        strokeOpacity={active ? 0.95 : 0.55}
        strokeWidth={active ? 1.6 : 1}
      />
      {/* specular highlight */}
      <ellipse
        cx={cx - r * 0.3}
        cy={cy - r * 0.34}
        rx={r * 0.3}
        ry={r * 0.22}
        fill="currentColor"
        opacity={active ? 0.5 : 0.3}
      />
    </g>
  );
}

/** The soft contact shadow an object casts on the surface it rests on. */
export function Contact({ cx, cy, rx }: { cx: number; cy: number; rx: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={rx * 0.17} fill="#000" opacity="0.34" />;
}
