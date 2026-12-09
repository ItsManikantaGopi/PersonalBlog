import { useState } from "react";
import { Contact, SKEW } from "@/components/neuronlab/depth";
import { useEased, useEasedValue } from "@/components/neuronlab/ease";
import { H, MONO, PAD, svgProps, W } from "@/components/neuronlab/frame";
import { C, PLATE } from "@/components/neuronlab/palette";
import type { BarsScene, Role } from "@/data/neuronlab/types";

/**
 * A row of extruded bars standing on a ground plane.
 *
 * Height is the only channel carrying data, as in the 3D view: width and depth
 * are constant, because a bar whose volume varied would read as a second
 * measurement and there is only one number per bar.
 *
 * Four things the figure has to protect:
 *
 *  - A bar's side face reaches `SKEW.dx` to the right of its front face. The
 *    bar width is capped so that face always lands in the gap and never
 *    touches the neighbour — otherwise a deliberately tiny bar (a decode bar
 *    of 1 beside a prefill bar of 1000) would disappear behind the extrusion
 *    of the bar to its left. Those slivers are the point of several lessons.
 *  - Text is drawn in one pass after every box, so no bar can ever cover
 *    another bar's value or label.
 *  - Heights are tweened, so a bar that halves between two steps is seen
 *    halving rather than appearing at its new size.
 *  - Every readout lives inside the viewBox, so pointing at a bar never
 *    changes the height of anything on the page.
 */

/** Screen offset from the front face to the back face. */
const DX = SKEW.dx;
const DY = SKEW.dy;

/** The shortest front face we will draw, so a zero keeps a visible edge. */
const MIN_H = 1.5;

/** Monospace advance width as a fraction of font size, for sizing a plate. */
const ADVANCE = 0.6;

/** Width of a run of monospace text, which SVG cannot measure before layout.
 *  Exact for the figure's font and close enough for anything replacing it. */
const span = (text: string, size: number) => text.length * size * ADVANCE;

/** How far everything else recedes while one bar is being pointed at. */
const RECEDE = 0.4;

export function Bars({ scene }: { scene: BarsScene }) {
  const values = scene.bars.map((b) => b.value);
  const hi = (scene.yMax ?? Math.max(...values) * 1.15) || 1;
  // The axis floor. 0 unless the lesson says otherwise or a value is negative,
  // so every figure that was right before is unchanged.
  const lo = scene.yMin ?? Math.min(0, ...values);
  const range = hi - lo || 1;
  const n = scene.bars.length;
  const slot = (W - PAD * 2) / n;
  // `slot - DX - 12` keeps the side face inside the gap; the rest is the old
  // proportion, so a two-bar figure looks the same width as it always did.
  const bw = Math.max(10, Math.min(slot * 0.68, slot - DX - 12, 68));

  const base = H - PAD - 18;
  // Headroom above the tallest bar for its top face (DY) and its value.
  const ceiling = PAD + 24;
  const sy = (v: number) => base - Math.min(Math.max((v - lo) / range, 0), 1) * (base - ceiling);
  // Where a bar stands. The zero line when it is on the axis, the floor
  // otherwise, which is what keeps a cut axis standing on the ground.
  const zero = sy(Math.min(Math.max(0, lo), hi));

  // Eased in screen units rather than in the data: a step often changes the
  // scale as well as the numbers, and what the reader is watching is the bar,
  // so each one travels from where it was drawn to where it now belongs.
  // The TOP of each bar is what travels, not its height: a bar that crosses
  // zero changes which end is anchored, and easing the height would make it
  // grow downward out of its own baseline on the way.
  const tops = useEased(scene.bars.map((b) => sy(b.value)));
  const zeroY = useEasedValue(zero);
  // The threshold travels with the bars, or it would cut them at the wrong
  // height for the length of the transition.
  const ruleY = useEasedValue(scene.rule ? sy(scene.rule.at) : base);
  /** True when the value hangs below zero rather than rising from it. */
  const below = (i: number) => (tops[i] ?? zeroY) > zeroY + 0.5;
  // Derived from the DRAWN height, not the raw one. A value too small to see
  // is still drawn MIN_H tall, and a top taken straight from the data would
  // put that bar's label inside it.
  const barTop = (i: number) => (below(i) ? zeroY : zeroY - barH(i));
  const barH = (i: number) => Math.max(MIN_H, Math.abs(zeroY - (tops[i] ?? zeroY)));

  // Which bar the reader is pointing at or has tabbed to, if any.
  const [active, setActive] = useState<number | null>(null);
  const show = (i: number) => () => setActive(i);
  const hide = (i: number) => () => setActive((a) => (a === i ? null : a));

  // The ground the bars stand on, drawn as a parallelogram receding by SKEW.
  const gx0 = PAD - 14;
  const gx1 = W - PAD + 14;

  const left = (i: number) => PAD + slot * i + slot / 2 - bw / 2;
  const mid = (i: number) => left(i) + bw / 2 + DX / 2;

  // Where the readout for the pointed-at bar sits. Kept inside the frame, so
  // the last bar's readout does not run off the right edge. A step with fewer
  // bars can leave the focused index past the end, and then nothing is chosen
  // and the row is drawn as if the reader were pointing at nothing.
  const chosen = active === null ? null : (scene.bars[active] ?? null);
  const recede = (i: number) => (chosen === null || active === i ? 1 : RECEDE);
  const readout = chosen ? `${chosen.label}  ${chosen.value}` : "";
  const readoutHalf = span(readout, 13) / 2 + 6;
  const readoutY = active === null ? 0 : barTop(active) + DY - 10;
  const readoutX = Math.min(
    Math.max(active === null ? 0 : mid(active), gx0 + readoutHalf),
    gx1 + DX - readoutHalf,
  );

  // A neighbour's value that the readout's plate would sit on top of steps
  // aside rather than being shown half covered. It is back as soon as the
  // pointer moves on, and nothing else in the figure moves meanwhile.
  const covered = (i: number) => {
    if (!chosen || i === active) return false;
    if (Math.abs(barTop(i) + DY - 10 - readoutY) > 15) return false;
    return Math.abs(mid(i) - readoutX) < readoutHalf + span(String(scene.bars[i]!.value), 13) / 2;
  };

  // A bar carries the measurement the step is about; a muted one is context
  // the reader is meant to see past. Same reading as the 3D view, so the two
  // never disagree about what a bar means.
  // A bar that states its role is taken at its word. `muted` stays what it
  // always was, a legibility control, so a lesson can still push context back
  // without claiming anything about meaning; a stated role beats it, because
  // saying a bar is the failure is a stronger claim than saying it is quiet.
  const tone = (b: { muted?: boolean; role?: Role }) =>
    b.role ? C[b.role] : b.muted ? C.muted : C.subject;
  const tones = [...new Set(scene.bars.map((b) => tone(b)))];

  return (
    // `svgProps` calls this an image, which is right for a figure that only
    // sits there. The bars can be tabbed through and read one at a time, so
    // this one is a group: an image hides its contents from a screen reader,
    // and that would leave the focus stops announcing nothing.
    <svg {...svgProps} role="group" aria-label={scene.yLabel ?? "Bar chart"}>
      <defs>
        {tones.map((t) => (
          <BarFaces key={t} colour={t} />
        ))}
      </defs>

      {/* Ground plane, back edge first. */}
      <polygon
        points={`${gx0},${base} ${gx1},${base} ${gx1 + DX},${base + DY} ${gx0 + DX},${base + DY}`}
        fill="currentColor"
        fillOpacity="0.055"
      />
      <line
        x1={gx0 + DX}
        y1={base + DY}
        x2={gx1 + DX}
        y2={base + DY}
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.25"
      />

      {/* The reference line is a sheet cutting through the row at one height.
          Its far edge goes behind the bars; the near edge is drawn last so it
          stays readable across them. It is what the bars are measured against,
          so it is the one thing here that is not the subject. */}
      {scene.rule && (
        <g>
          <polygon
            points={`${gx0},${ruleY} ${gx1},${ruleY} ${gx1 + DX},${ruleY + DY} ${gx0 + DX},${ruleY + DY}`}
            fill={C.compare}
            fillOpacity="0.1"
          />
          <line
            x1={gx0 + DX}
            y1={ruleY + DY}
            x2={gx1 + DX}
            y2={ruleY + DY}
            stroke={C.compare}
            strokeWidth="1"
            strokeDasharray="6 5"
            opacity="0.45"
          />
        </g>
      )}

      {/* Bars, left to right: each one paints over the side face of the bar
          behind it, so overlap comes out right without any z ordering. */}
      {scene.bars.map((b, i) => {
        const x = left(i);
        const h = barH(i);
        // A tall bar throws a wide shadow; a sliver lying flat on the ground
        // throws a tight one. Without this the shadow is taller than the bar
        // and a near-zero value reads as a smudge rather than a thin plate.
        const reach = 0.5 + 0.5 * Math.min(1, h / 44);
        return (
          <g key={`bar-${b.label}-${i}`}>
            <Contact
              cx={x + bw / 2 + DX / 2}
              cy={(below(i) ? barTop(i) + h : zeroY) + 1}
              rx={(bw / 2 + DX / 2 + 2) * reach}
            />
            <Prism
              x={x}
              y={barTop(i)}
              w={bw}
              h={h}
              colour={tone(b)}
              opacity={(b.muted ? 0.62 : 1) * recede(i)}
              lit={active === i}
            />
          </g>
        );
      })}

      {/* The near edge of the sheet, over the bars. */}
      {scene.rule && (
        <line
          x1={gx0}
          y1={ruleY}
          x2={gx1}
          y2={ruleY}
          stroke={C.compare}
          strokeWidth="1.2"
          strokeDasharray="6 5"
          opacity="0.9"
        />
      )}

      {/* The front edge of the ground: the baseline every bar stands on. */}
      <line
        x1={gx0}
        y1={zeroY}
        x2={gx1}
        y2={zeroY}
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.8"
      />

      {/* A cut axis makes small differences look large, so the figure admits
          it rather than letting the reader assume the bars start at nothing. */}
      {lo > 0 && (
        <text
          x={gx0}
          y={base + 34}
          fontFamily={MONO}
          fontSize="10.5"
          fill="currentColor"
          opacity="0.5"
        >
          {`axis starts at ${lo}, not 0`}
        </text>
      )}

      {/* Every piece of text last, so no extrusion can sit on top of it. */}
      {scene.bars.map((b, i) => {
        const h = barH(i);
        return (
          <g key={`label-${b.label}-${i}`} opacity={recede(i)}>
            {active === i ? (
              // The readout stands where the value already was, so nothing
              // jumps when it appears. It is the one label that can land on a
              // bar, so it carries the card's colour behind it.
              <Readout x={readoutX} y={readoutY} text={readout} />
            ) : covered(i) ? null : (
              <>
                {/* A bar whose top lands on the threshold had its value struck
                    through by the dashed line. The plate is only drawn when
                    that actually happens, so no other figure gains a box. */}
                {scene.rule !== undefined &&
                  Math.abs((below(i) ? barTop(i) + h + 16 : barTop(i) + DY - 10) - ruleY) < 11 && (
                    <rect
                      x={mid(i) - span(String(b.value), 13) / 2 - 4}
                      y={(below(i) ? barTop(i) + h + 16 : barTop(i) + DY - 10) - 12}
                      width={span(String(b.value), 13) + 8}
                      height={16}
                      rx="2"
                      fill={PLATE}
                    />
                  )}
                <text
                  x={mid(i)}
                  y={below(i) ? barTop(i) + h + 16 : barTop(i) + DY - 10}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize="13"
                  fill="currentColor"
                  opacity={b.muted ? 0.5 : 1}
                >
                  {b.value}
                </text>
              </>
            )}
            <text
              x={mid(i)}
              y={base + 20}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="12"
              fill="currentColor"
              opacity={active === i ? 1 : b.muted ? 0.42 : 0.75}
            >
              {b.label}
            </text>
          </g>
        );
      })}

      {/* The rule's label sits at the right edge, where a tall last bar is
          often already standing, so it gets a plate of the card's own colour
          rather than being read through an extrusion. */}
      {scene.rule && (
        <g>
          <Plate x={gx1 + DX} y={ruleY + DY - 7} text={scene.rule.label} size={12} anchor="end" />
          <text
            x={gx1 + DX}
            y={ruleY + DY - 7}
            textAnchor="end"
            fontFamily={MONO}
            fontSize="12"
            fill={C.compare}
          >
            {scene.rule.label}
          </text>
        </g>
      )}

      {scene.yLabel && (
        <text
          x={gx0}
          y={PAD - 14}
          fontFamily={MONO}
          fontSize="13"
          fill="currentColor"
          opacity="0.7"
        >
          {scene.yLabel}
        </text>
      )}

      {/* One invisible target per bar, over everything so it catches the
          pointer wherever it is in the column. It is the whole column rather
          than the bar because the bars this matters for are the slivers: a
          decode bar of 1 is a few pixels tall and cannot be pointed at. */}
      {scene.bars.map((b, i) => (
        <rect
          key={`hit-${b.label}-${i}`}
          x={PAD + slot * i}
          y={PAD}
          width={slot}
          height={base + 26 - PAD}
          fill="transparent"
          tabIndex={0}
          role="img"
          aria-label={`${b.label}: ${b.value}`}
          onPointerEnter={show(i)}
          onPointerLeave={hide(i)}
          onFocus={show(i)}
          onBlur={hide(i)}
        />
      ))}
    </svg>
  );
}

/**
 * An extruded bar.
 *
 * `Box3D` from `depth` draws the same three faces, but its gradients shade
 * from `currentColor`, and a gradient stop resolves `currentColor` against the
 * gradient element rather than against whatever references it — so a bar drawn
 * with `Box3D` cannot be given a colour from the outside. The faces are built
 * here instead, at the same skew and the same relative brightness, so a bar
 * still sits in the same light as every other solid on the page.
 */
function Prism({
  x,
  y,
  w,
  h,
  colour,
  opacity = 1,
  lit = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  colour: string;
  opacity?: number;
  lit?: boolean;
}) {
  const id = faceId(colour);
  return (
    <g opacity={opacity}>
      {/* right side */}
      <polygon
        points={`${x + w},${y} ${x + w + DX},${y + DY} ${x + w + DX},${y + h + DY} ${x + w},${y + h}`}
        fill={`url(#${id}-side)`}
        stroke={colour}
        strokeOpacity={lit ? 0.9 : 0.5}
        strokeWidth="1"
      />
      {/* top */}
      <polygon
        points={`${x},${y} ${x + DX},${y + DY} ${x + w + DX},${y + DY} ${x + w},${y}`}
        fill={`url(#${id}-top)`}
        stroke={colour}
        strokeOpacity={lit ? 0.9 : 0.5}
        strokeWidth="1"
      />
      {/* front */}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={`url(#${id}-front)`}
        stroke={colour}
        strokeOpacity={lit ? 1 : 0.85}
        strokeWidth={lit ? 1.8 : 1}
      />
    </g>
  );
}

/** The label and value of one bar, on a plate so it can land on geometry. */
function Readout({ x, y, text }: { x: number; y: number; text: string }) {
  return (
    <g>
      <Plate x={x} y={y} text={text} size={13} anchor="middle" />
      {/* Plain foreground rather than the bar's colour: the readout belongs to
          whichever bar is being pointed at, including a muted one, and an
          amber readout over a grey bar would say the wrong thing. */}
      <text x={x} y={y} textAnchor="middle" fontFamily={MONO} fontSize="13" fill="currentColor">
        {text}
      </text>
    </g>
  );
}

/** The card's own colour behind a label that cannot clear the geometry. */
function Plate({
  x,
  y,
  text,
  size,
  anchor,
}: {
  x: number;
  y: number;
  text: string;
  size: number;
  anchor: "middle" | "end";
}) {
  const w = span(text, size) + 10;
  return (
    <rect
      x={anchor === "end" ? x - w + 5 : x - w / 2}
      y={y - size - 2}
      width={w}
      height={size + 5}
      fill={PLATE}
      rx="2"
    />
  );
}

/** Gradient ids are derived from the colour, so two bars of the same role
 *  share one definition and nothing has to be threaded through the tree. */
const faceId = (colour: string) => `nl-bar-${colour.replace("#", "")}`;

/**
 * The three faces of a bar in one colour, lit from the front left: the top
 * catches the most light and the right side turns away from it. Same ratios
 * as the shared `nl-face` set, raised a little because a hue carries less of
 * the card's brightness than white does at the same opacity.
 */
function BarFaces({ colour }: { colour: string }) {
  const id = faceId(colour);
  return (
    <>
      <linearGradient id={`${id}-front`} x1="0" y1="0" x2="0.35" y2="1">
        <stop offset="0%" stopColor={colour} stopOpacity="0.5" />
        <stop offset="100%" stopColor={colour} stopOpacity="0.26" />
      </linearGradient>
      <linearGradient id={`${id}-top`} x1="0" y1="1" x2="0.6" y2="0">
        <stop offset="0%" stopColor={colour} stopOpacity="0.74" />
        <stop offset="100%" stopColor={colour} stopOpacity="0.5" />
      </linearGradient>
      <linearGradient id={`${id}-side`} x1="0" y1="0" x2="1" y2="0.4">
        <stop offset="0%" stopColor={colour} stopOpacity="0.34" />
        <stop offset="100%" stopColor={colour} stopOpacity="0.14" />
      </linearGradient>
    </>
  );
}
