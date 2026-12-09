import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useEased, useEasedValue } from "@/components/neuronlab/ease";
import { C, PLATE } from "@/components/neuronlab/palette";
import { ASPECT, Stage, usePalette, type Label } from "@/components/neuronlab/three/stage";
import type { NetworkScene } from "@/data/neuronlab/types";

/**
 * A network as a stack of layers standing one behind another.
 *
 * The 2D figure draws the layers as columns side by side, which is the same
 * information arranged less truthfully: a network is a sequence in depth, and
 * the only reason to flatten it is that paper is flat. Here the layers recede
 * from the reader, the neurons are balls sitting on them, and the weights are
 * lines running through the space between.
 *
 * Two things follow from the depth being real rather than drawn:
 *
 *  - A layer wider than four units wraps into a second column, so its neurons
 *    occupy a sheet rather than a line. The bundle between two such layers is
 *    then a volume the reader can orbit and look through, which is the whole
 *    argument for showing this in 3D. Layers of four or fewer stay a single
 *    vertical column, matching the 2D figure and the prose that calls one of
 *    them "the top neuron".
 *  - Nothing fakes depth. The 2D renderer has to fade steep edges to suggest
 *    that they pass behind; here they do pass behind, and perspective sorts it.
 *
 * What the scene does NOT carry: weight sign, activation values, and any mark
 * of a backward pass. `NetworkScene` is layer widths, labels, an active set, a
 * focus and a dim flag, so a negative weight and a positive one are the same
 * datum here, a neuron has no number to show, and backpropagation's figures
 * are indistinguishable from the forward ones. All three would need a field
 * that does not exist. Inventing the colours anyway would be decoration
 * claiming to be a measurement.
 */

/** Neuron radius. One size everywhere: a bigger ball would have to mean something. */
const R = 0.42;
const ROW_GAP = 1.4;
const COL_GAP = 2.0;
/** Above this many neurons a layer wraps into a second column. */
const ROWS_MAX = 4;
/** How far a layer plane reaches past its outermost neuron. */
const PANEL_PAD = 0.95;
/** Front-to-back extent the whole stack is fitted into. */
const DEPTH_SPAN = 13;

/**
 * The stage's camera screen axes, in world space.
 *
 * The stage starts its orbit at a fixed pose and owns the camera, so the only
 * way to frame a figure from out here is to know where that camera looks from.
 * These are the right and up vectors for its opening theta and phi. If the
 * stage ever changes its default pose the figure is merely framed loosely, not
 * broken, which is why this is worth the coupling: the alternative is a
 * hand-tuned radius per lesson that is wrong for every lesson but one.
 */
const RIGHT: Vec3 = [0.7518, 0, -0.6594];
const UP: Vec3 = [-0.3108, 0.882, -0.3543];
const TAN_HALF_FOV = Math.tan((38 * Math.PI) / 360);

type Vec3 = [number, number, number];
type Pt = { x: number; y: number; z: number };

export function Network3D({ scene }: { scene: NetworkScene }) {
  const pal = usePalette();
  const focus = scene.focus;

  /** The neuron under the pointer, as a flat index across all layers. */
  const [hover, setHover] = useState<number | null>(null);
  const [touched, setTouched] = useState(false);
  /** The label elements, so they can be nudged apart without a re-render. */
  const chips = useRef<(HTMLSpanElement | null)[]>([]);

  const layout = useMemo(() => {
    const count = scene.layers.length;
    const gap = Math.min(5.4, Math.max(3.2, DEPTH_SPAN / Math.max(1, count - 1)));
    const front = ((count - 1) * gap) / 2;

    const layers = scene.layers.map((n, li) => {
      const cols = Math.max(1, Math.ceil(n / ROWS_MAX));
      const rows = Math.ceil(n / cols);
      const z = front - li * gap;
      const nodes: Pt[] = [];
      for (let i = 0; i < n; i++) {
        const col = Math.floor(i / rows);
        const row = i % rows;
        // Each column is centred on its own, so a half-full second column
        // sits beside the middle of the first rather than hanging off the top.
        const height = Math.min(rows, n - col * rows);
        nodes.push({
          x: (col - (cols - 1) / 2) * COL_GAP,
          y: ((height - 1) / 2 - row) * ROW_GAP,
          z,
        });
      }
      return {
        z,
        nodes,
        halfW: ((cols - 1) / 2) * COL_GAP + R + PANEL_PAD,
        halfH: ((rows - 1) / 2) * ROW_GAP + R + PANEL_PAD,
      };
    });

    return { gap, span: (count - 1) * gap, layers };
  }, [scene.layers]);

  const offsets = useMemo(() => {
    let run = 0;
    return scene.layers.map((n) => {
      const at = run;
      run += n;
      return at;
    });
  }, [scene.layers]);
  const total = scene.layers.reduce((a, b) => a + b, 0);
  const flat = (li: number, ni: number) => (offsets[li] ?? 0) + ni;

  /**
   * Four per-neuron channels in one eased array: firing, being the focus,
   * feeding the focus, and being context the focus pushes back.
   *
   * One array rather than four hooks because they have to move together — a
   * neuron that stops firing as the step advances is also, in the same breath,
   * being dimmed. The array's length changes only when the layer widths do,
   * which is exactly when a snap is the honest answer.
   */
  const targets = useMemo(() => {
    const out = new Array<number>(total * 4).fill(0);
    scene.layers.forEach((n, li) => {
      for (let ni = 0; ni < n; ni++) {
        const i = (offsets[li] ?? 0) + ni;
        const firing = scene.active?.some(([a, b]) => a === li && b === ni) ?? false;
        const isFocus = Boolean(focus && focus[0] === li && focus[1] === ni);
        const feeds = Boolean(focus && li === focus[0] - 1);
        out[i] = firing ? 1 : 0;
        out[total + i] = isFocus ? 1 : 0;
        out[total * 2 + i] = feeds ? 1 : 0;
        // Matches the 2D figure: a focus dims everything outside the story
        // instead of only brightening what is inside it, which is what makes
        // "one neuron is one row" visible rather than inferred.
        out[total * 3 + i] = focus && !firing && !isFocus && !feeds ? 1 : 0;
      }
    });
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene, offsets, total]);

  const ch = useEased(targets);
  const at = (band: number, li: number, ni: number) => ch[band * total + flat(li, ni)] ?? 0;

  /**
   * Hover is the same idea as `focus`, borrowed for as long as the pointer
   * rests on a neuron: the one pointed at becomes the subject, what it
   * connects to becomes the comparison, everything else recedes. It eases far
   * faster than a step does, because a step is an argument and this is a
   * glance. The two never fight: hover is applied on top of whatever the step
   * already said, and leaving the neuron puts it back.
   */
  const linked = useMemo(() => {
    const out = new Array<number>(total * 2).fill(0);
    if (hover === null) return out;
    out[hover] = 1;
    const li = layerOf(offsets, hover);
    const mark = (lj: number) => {
      const n = scene.layers[lj];
      if (n === undefined) return;
      for (let k = 0; k < n; k++) out[total + (offsets[lj] ?? 0) + k] = 1;
    };
    if (li > 0) mark(li - 1);
    if (li + 1 < scene.layers.length) mark(li + 1);
    out[total + hover] = 0;
    return out;
  }, [hover, offsets, scene.layers, total]);

  const hv = useEased(linked, 170);
  const hoverOn = useEasedValue(hover === null ? 0 : 1, 170);
  const self = (i: number) => hv[i] ?? 0;
  const near = (i: number) => hv[total + i] ?? 0;

  /** Edges that are not part of the focused fan, as one line buffer. */
  const wires = useMemo(() => {
    const spans: { li: number; si: number; ti: number; near: number }[] = [];
    const pos: number[] = [];
    for (let li = 0; li < layout.layers.length - 1; li++) {
      const from = layout.layers[li]!.nodes;
      const to = layout.layers[li + 1]!.nodes;
      let widest = 1e-6;
      for (const a of from) {
        for (const b of to) widest = Math.max(widest, Math.hypot(b.x - a.x, b.y - a.y));
      }
      for (let si = 0; si < from.length; si++) {
        for (let ti = 0; ti < to.length; ti++) {
          if (focus && focus[0] === li + 1 && focus[1] === ti) continue;
          const a = from[si]!;
          const b = to[ti]!;
          const [p, q] = trim(a, b);
          pos.push(p.x, p.y, p.z, q.x, q.y, q.z);
          spans.push({ li, si, ti, near: 1 - Math.hypot(b.x - a.x, b.y - a.y) / widest });
        }
      }
    }
    return { spans, positions: new Float32Array(pos) };
  }, [layout, focus]);

  /**
   * Edge brightness, carried as a per-vertex alpha so that one buffer can hold
   * the whole bundle and still fade each line separately.
   *
   * It has to be alpha and not a colour mixed toward the card. Mixing works
   * against the background and nowhere else: a 20%-of-grey line is a DARK line,
   * and where it crosses a pale neuron it reads as a scratch across the ball
   * rather than as a wire passing in front. Alpha fades against whatever is
   * actually behind it.
   */
  const wireColours = ((): Float32Array => {
    const base = focus ? 0.14 : scene.dimEdges ? 0.2 : 0.42;
    const arc = new THREE.Color();
    const out = new Float32Array(wires.spans.length * 8);
    wires.spans.forEach((e, i) => {
      // Live on its target: the bundle that just delivered the signal is the
      // one that lights, so stepping forward moves a bright band through the
      // stack instead of relighting the whole thing at once.
      const live = at(0, e.li + 1, e.ti);
      const touch = Math.max(self(flat(e.li, e.si)), self(flat(e.li + 1, e.ti)));
      let lit = base * (0.62 + 0.38 * e.near) + 0.55 * live;
      lit = lit * (1 - 0.8 * hoverOn * (1 - touch)) + 0.85 * touch;
      arc.setStyle(mix(pal.dim, C.subject, Math.max(live, touch)));
      for (let k = 0; k < 2; k++) {
        out[i * 8 + k * 4] = arc.r;
        out[i * 8 + k * 4 + 1] = arc.g;
        out[i * 8 + k * 4 + 2] = arc.b;
        out[i * 8 + k * 4 + 3] = Math.min(1, lit);
      }
    });
    return out;
  })();

  /** The focused fan, as lit rods rather than hairlines: the step is about it. */
  const fan = useMemo(() => {
    if (!focus || focus[0] < 1 || focus[0] >= layout.layers.length) return [];
    const from = layout.layers[focus[0] - 1]!.nodes;
    const target = layout.layers[focus[0]]!.nodes[focus[1]];
    if (!target) return [];
    const up = new THREE.Vector3(0, 1, 0);
    const dir = new THREE.Vector3();
    return from.map((a, si) => {
      const [p, q] = trim(a, target);
      dir.set(q.x - p.x, q.y - p.y, q.z - p.z);
      const len = dir.length() || 1;
      const rot = new THREE.Quaternion().setFromUnitVectors(up, dir.clone().normalize());
      return {
        si,
        len,
        mid: [(p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2] as Vec3,
        rot: [rot.x, rot.y, rot.z, rot.w] as [number, number, number, number],
      };
    });
  }, [layout, focus]);

  const tallest = Math.max(...layout.layers.map((l) => l.halfH));
  const widest = Math.max(...layout.layers.map((l) => l.halfW));
  const floor = {
    y: -tallest - 0.75,
    halfX: widest + 1.2,
    halfZ: layout.span / 2 + 1.4,
  };
  /**
   * The orbit hint hangs under the nearest layer's own name.
   *
   * Sharing that anchor is what keeps the two apart: they project to the same
   * point and are then separated by a fixed number of pixels, so the hint
   * cannot drift sideways into the name however deep the stack is. Anchoring
   * it anywhere else put it straight through "tokens" on the five-layer
   * figure.
   */
  const front = layout.layers[0]!;
  const hintAt = useMemo<Vec3>(() => [0, -front.halfH - 0.2, front.z], [front.halfH, front.z]);

  /** The layer outlines and the ground, as one static buffer of lines. */
  const rules = useMemo(() => {
    const pos: number[] = [];
    const rect = (hw: number, hh: number, z: number) => {
      const c: [number, number][] = [
        [-hw, -hh],
        [hw, -hh],
        [hw, hh],
        [-hw, hh],
      ];
      for (let i = 0; i < 4; i++) {
        const a = c[i]!;
        const b = c[(i + 1) % 4]!;
        pos.push(a[0], a[1], z, b[0], b[1], z);
      }
    };
    for (const l of layout.layers) rect(l.halfW, l.halfH, l.z);

    // A ground sized to the stack's own footprint. A square helper grid would
    // run far wider than the figure and pull the composition off-centre.
    const step = 1.15;
    const nx = Math.round(floor.halfX / step);
    const nz = Math.round(floor.halfZ / step);
    for (let i = -nx; i <= nx; i++) {
      const x = (i / nx) * floor.halfX;
      pos.push(x, floor.y, -floor.halfZ, x, floor.y, floor.halfZ);
    }
    for (let i = -nz; i <= nz; i++) {
      const z = (i / nz) * floor.halfZ;
      pos.push(-floor.halfX, floor.y, z, floor.halfX, floor.y, z);
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(pos), 3));
    // The panel outlines carry more weight than the ground, so they are split
    // into two draw groups rather than averaged into one grey.
    const panelVerts = layout.layers.length * 8;
    g.addGroup(0, panelVerts, 0);
    g.addGroup(panelVerts, pos.length / 3 - panelVerts, 1);
    return g;
  }, [layout, floor.y, floor.halfX, floor.halfZ]);
  useEffect(() => () => rules.dispose(), [rules]);

  /**
   * Frame the figure from its own size rather than from a constant.
   *
   * Lessons run from two layers of four to five layers of six, and a radius
   * tuned for one of those puts the other through the edge of the card. The
   * content's corners are projected onto the camera's screen axes and the
   * camera is pushed back until they fit, with the target dropped so the
   * result sits in the middle. Only the height of the target moves: the stack
   * is symmetric about the other two axes, so its projected centre is already
   * on them, and keeping the pivot on the axis keeps orbiting predictable.
   */
  const frame = useMemo(() => {
    let lo = Infinity;
    let hi = -Infinity;
    let wide = 0;
    const see = (p: Vec3) => {
      const y = p[0] * UP[0] + p[1] * UP[1] + p[2] * UP[2];
      const x = p[0] * RIGHT[0] + p[1] * RIGHT[1] + p[2] * RIGHT[2];
      lo = Math.min(lo, y);
      hi = Math.max(hi, y);
      wide = Math.max(wide, Math.abs(x));
    };
    for (const l of layout.layers) {
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) see([sx * l.halfW, sy * l.halfH, l.z]);
    }
    // The ground, and a little under it for the layer names.
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) see([sx * floor.halfX, floor.y - 0.7, sz * floor.halfZ]);
    }
    see(hintAt);

    // Labels are pushed clear of their anchor in pixels, which this fit knows
    // nothing about: the hint hangs below its layer's name and the hover
    // caption rides above a neuron. A tenth of the figure's height at each end
    // covers both without having to know the card's size.
    const slack = (hi - lo) * 0.1;
    lo -= slack;
    hi += slack;

    const halfY = (hi - lo) / 2;
    return {
      y: (lo + hi) / 2 / UP[1],
      radius: Math.max(9, 1.05 * Math.max(halfY / TAN_HALF_FOV, wide / (TAN_HALF_FOV * ASPECT))),
    };
  }, [layout, floor.y, floor.halfX, floor.halfZ, hintAt]);

  /**
   * One label per layer, one for whatever the pointer is on, and a hint.
   *
   * Labels are HTML over the canvas and can never be hidden by the geometry,
   * so a name on every neuron would bury the figure in its own captions, and
   * any label can land on a bright sphere once the reader turns the figure.
   * Three decisions follow.
   *
   * Per-neuron names are cut. Which neuron is firing, which is the focus and
   * which layer feeds it are carried by colour and by the step's prose,
   * exactly as in the 2D figure, which also labels only the layers. Naming
   * thirty units on the transformer figure would be thirty captions over a
   * figure that has none of their values to show in the first place. Empty
   * layer labels are dropped rather than left as blank rows: several steps
   * pass "" on purpose.
   *
   * Every label that survives gets a plate of the card's colour behind it,
   * because grey text on an amber ball is the exact failure the reader
   * reported.
   *
   * And the survivors are pulled apart every frame (see `Declutter`). The
   * layer names differ only in depth, so turning the stack edge-on projects
   * all of them onto one point and prints them through each other. Cutting
   * labels reduces how often that happens; it cannot prevent it, because the
   * reader chooses the angle.
   */
  const labels = useMemo<Label[]>(() => {
    const out: Label[] = [];
    const chip = (text: string, lit = false) => (
      <Chip nodes={chips} index={out.length} lit={lit}>
        {text}
      </Chip>
    );

    // The pointer's caption goes first so the separation pass treats it as
    // fixed and moves the layer names around it. It is the one label that has
    // to stay attached to the thing it names.
    if (hover !== null) {
      const li = layerOf(offsets, hover);
      const ni = hover - (offsets[li] ?? 0);
      const node = layout.layers[li]?.nodes[ni];
      if (node) {
        const into = li > 0 ? (scene.layers[li - 1] ?? 0) : 0;
        const outOf = li + 1 < scene.layers.length ? (scene.layers[li + 1] ?? 0) : 0;
        out.push({
          at: [node.x, node.y + R, node.z],
          // The counts, not a value: a neuron in this scene has no number
          // attached to it, and the one thing the figure does know about it is
          // how many edges it is on, which is what the fan is showing.
          text: chip(`unit ${ni + 1} · ${into} in, ${outOf} out`, true),
          offset: [0, -26],
        });
      }
    }

    layout.layers.forEach((l, li) => {
      const text = scene.layerLabels?.[li];
      if (!text) return;
      out.push({ at: [0, -l.halfH - 0.2, l.z], text: chip(text), offset: [0, 18] });
    });

    if (!touched) {
      out.push({ at: hintAt, text: chip("drag to turn · point at a neuron"), offset: [0, 44] });
    }
    return out;
  }, [layout, scene.layerLabels, scene.layers, hover, offsets, touched, hintAt]);

  return (
    <Stage radius={frame.radius} target={[0, frame.y, 0]} labels={labels}>
      <Declutter labels={labels} nodes={chips} />
      {/* The planes themselves: barely there, and never writing depth, so the
          layers behind them stay visible through the whole stack. They are
          also taken out of the raycast, or the nearest one would swallow every
          hover meant for a neuron behind it. */}
      {layout.layers.map((l, li) => (
        <mesh key={li} position={[0, 0, l.z]} raycast={() => null}>
          <planeGeometry args={[l.halfW * 2, l.halfH * 2]} />
          <meshBasicMaterial
            color={pal.dim}
            transparent
            opacity={0.055}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}

      <lineSegments geometry={rules} raycast={() => null}>
        <lineBasicMaterial attach="material-0" color={mix(pal.bg, pal.dim, 0.5)} />
        <lineBasicMaterial attach="material-1" color={mix(pal.bg, pal.dim, 0.22)} />
      </lineSegments>

      <Wires positions={wires.positions} colours={wireColours} />

      {fan.map((rod) => {
        const touch = focus
          ? Math.max(self(flat(focus[0] - 1, rod.si)), self(flat(focus[0], focus[1])))
          : 0;
        const tone = mix(C.subject, pal.bg, 0.65 * hoverOn * (1 - touch));
        return (
          <mesh key={rod.si} position={rod.mid} quaternion={rod.rot} raycast={() => null}>
            <cylinderGeometry args={[0.05, 0.05, rod.len, 8]} />
            <meshStandardMaterial
              color={tone}
              roughness={0.45}
              metalness={0.04}
              emissive={tone}
              emissiveIntensity={0.35}
            />
          </mesh>
        );
      })}

      {layout.layers.map((l, li) =>
        l.nodes.map((p, ni) => {
          const i = flat(li, ni);
          const firing = at(0, li, ni);
          const isFocus = at(1, li, ni);
          const feeds = at(2, li, ni);
          const back = at(3, li, ni);

          // Order matters. Firing first, then the feeding layer, so a lit
          // input to the focused neuron reads as what-feeds-it rather than as
          // one more firing unit; then the focus itself, which outranks both.
          // Hover goes on last, over whatever the step had already said.
          let tone = mix(pal.dim, C.subject, firing);
          tone = mix(tone, C.compare, feeds);
          tone = mix(tone, C.subject, isFocus);
          tone = mix(tone, pal.bg, 0.6 * back);
          tone = mix(tone, pal.bg, 0.62 * hoverOn * (1 - self(i)) * (1 - near(i)));
          tone = mix(tone, C.compare, near(i));
          tone = mix(tone, C.subject, self(i));

          // Firing has to carry on its own in the one case where colour cannot
          // say it: a unit that is both firing and feeding the focus is
          // compare-coloured like the rest of its layer, and only the glow and
          // the size are left to mark it out.
          const glow = 0.38 * firing + 0.22 * isFocus + 0.3 * self(i);
          const grow = 1 + 0.2 * firing + 0.1 * isFocus + 0.14 * self(i);

          return (
            <mesh
              key={`${li}-${ni}`}
              position={[p.x, p.y, p.z]}
              scale={grow}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHover(i);
                setTouched(true);
              }}
              onPointerOut={() => setHover((h) => (h === i ? null : h))}
            >
              <sphereGeometry args={[R, 28, 20]} />
              <meshStandardMaterial
                color={tone}
                roughness={0.42}
                metalness={0.04}
                emissive={tone}
                emissiveIntensity={glow}
              />
            </mesh>
          );
        }),
      )}
    </Stage>
  );
}

/**
 * A label on a plate of the card's own colour, so it stays readable wherever
 * the geometry happens to be once the reader turns the figure.
 *
 * It hands its element to the figure so `Declutter` can move it. The stage
 * positions the box this sits in; the nudge goes on this span, one level in,
 * so the two never write the same style property.
 */
function Chip({
  children,
  nodes,
  index,
  lit = false,
}: {
  children: React.ReactNode;
  nodes: React.RefObject<(HTMLSpanElement | null)[]>;
  index: number;
  lit?: boolean;
}) {
  return (
    <span
      ref={(el) => {
        nodes.current[index] = el;
      }}
      className={`inline-block px-1 py-0.5 ${lit ? "text-foreground" : "text-muted-foreground"}`}
      style={{ background: PLATE }}
    >
      {children}
    </span>
  );
}

/** Half a line of clear air between two labels. */
const LABEL_GAP = 3;

/**
 * Keeps two labels from printing through each other.
 *
 * The layer names sit on the stack's axis at different depths, which is the
 * one arrangement a camera can collapse completely: look down the stack and
 * every one of them projects to the same point, and five names overprint into
 * nonsense. The reader can reach that pose by dragging, so this cannot be
 * solved by choosing better anchors — only by measuring where the labels
 * actually land and pushing them apart.
 *
 * Earlier labels win and later ones move down, so the order the figure builds
 * them in is a priority order: the pointer's caption first, then the layers
 * front to back.
 *
 * It writes to the DOM from inside the frame loop rather than through state,
 * for the same reason the stage's own projector does: the camera moves every
 * frame of a drag, and re-rendering a hundred-odd meshes to move a caption
 * three pixels is not a trade worth making.
 */
function Declutter({
  labels,
  nodes,
}: {
  labels: Label[];
  nodes: React.RefObject<(HTMLSpanElement | null)[]>;
}) {
  const { camera, size } = useThree();
  const v = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const placed: { x: number; y: number; w: number; h: number }[] = [];
    for (let i = 0; i < labels.length; i++) {
      const el = nodes.current[i];
      const l = labels[i];
      if (!el || !l) continue;

      v.set(l.at[0], l.at[1], l.at[2]).project(camera);
      const [ox, oy] = l.offset ?? [0, 0];
      const x = ((v.x + 1) / 2) * size.width + ox;
      const home = ((-v.y + 1) / 2) * size.height + oy;
      const w = el.offsetWidth;
      const h = el.offsetHeight;

      // Drop it until it clears everything already placed. Each pass can push
      // it into something else, so repeat; the list is short and every move is
      // downward, so this always terminates.
      let y = home;
      for (let pass = 0; pass < labels.length; pass++) {
        let hit = false;
        for (const p of placed) {
          if (Math.abs(x - p.x) < (w + p.w) / 2 && Math.abs(y - p.y) < (h + p.h) / 2 + LABEL_GAP) {
            y = p.y + (h + p.h) / 2 + LABEL_GAP;
            hit = true;
          }
        }
        if (!hit) break;
      }

      placed.push({ x, y, w, h });
      el.style.transform = y === home ? "" : `translateY(${Math.round(y - home)}px)`;
    }
  });

  return null;
}

/**
 * The edge bundle as one buffer, with the colours written in place.
 *
 * The positions only change when the layer widths do; the colours change on
 * every frame of a transition. Rebuilding the geometry for a colour would
 * throw away and re-upload the vertices thirty times a second for nothing.
 */
function Wires({ positions, colours }: { positions: Float32Array; colours: Float32Array }) {
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const rgba = new Float32Array((positions.length / 3) * 4);
    g.setAttribute("color", new THREE.BufferAttribute(rgba, 4));
    return g;
  }, [positions]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  // No dependency list: the colours are a fresh array on every render of a
  // transition, and this is the cheapest way to let them through.
  useLayoutEffect(() => {
    const attr = geometry.getAttribute("color") as THREE.BufferAttribute;
    if (attr.array.length !== colours.length) return;
    (attr.array as Float32Array).set(colours);
    attr.needsUpdate = true;
  });

  if (positions.length === 0) return null;
  return (
    <lineSegments geometry={geometry} raycast={() => null}>
      {/* Not writing depth, so a bundle of translucent wires does not punch
          holes in the wires behind it. They are still depth-TESTED, so a line
          genuinely behind a neuron stays behind it. */}
      <lineBasicMaterial vertexColors transparent depthWrite={false} />
    </lineSegments>
  );
}

/** Which layer a flat neuron index falls in. */
function layerOf(offsets: number[], i: number): number {
  let li = 0;
  while (li + 1 < offsets.length && (offsets[li + 1] ?? 0) <= i) li++;
  return li;
}

/** Pulls an edge back to the two neuron rims, so it attaches to a ball rather
 *  than disappearing into it. */
function trim(a: Pt, b: Pt): [Pt, Pt] {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dz = b.z - a.z;
  const len = Math.hypot(dx, dy, dz) || 1;
  const k = (R * 1.08) / len;
  return [
    { x: a.x + dx * k, y: a.y + dy * k, z: a.z + dz * k },
    { x: b.x - dx * k, y: b.y - dy * k, z: b.z - dz * k },
  ];
}

/** Blends two `#rrggbb` colours. Used for every brightness in this figure, so
 *  that fading always means moving toward the card rather than toward black. */
function mix(a: string, b: string, t: number): string {
  const u = Math.max(0, Math.min(1, t));
  const x = parseInt(a.slice(1), 16);
  const y = parseInt(b.slice(1), 16);
  const part = (shift: number) => {
    const p = (x >> shift) & 255;
    const q = (y >> shift) & 255;
    return Math.round(p + (q - p) * u);
  };
  return `#${((1 << 24) | (part(16) << 16) | (part(8) << 8) | part(0)).toString(16).slice(1)}`;
}
