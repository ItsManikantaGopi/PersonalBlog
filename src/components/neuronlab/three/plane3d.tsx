import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useEased } from "@/components/neuronlab/ease";
import { C, PLATE } from "@/components/neuronlab/palette";
import { Stage, solid, usePalette, type Label } from "@/components/neuronlab/three/stage";
import type { Mat, PlaneScene, Vec, VectorKind } from "@/data/neuronlab/types";

/**
 * The plane, as a sheet of space you are looking across.
 *
 * The maths in these lessons is two-dimensional and stays that way: nothing
 * here invents a third coordinate the lesson does not have. What the third
 * dimension buys is a point of view. The sheet is tilted away from the reader
 * like a drafting board, so a transformation is a surface visibly shearing
 * rather than lines sliding about inside a flat frame, and the things standing
 * on that surface — arrows, the unit square — are solids with a lit side and a
 * dark side.
 *
 * The mapping is fixed: maths (x, y) becomes (x, 0, -y) before the board is
 * tilted, so the board's own normal is the direction i x j points. That single
 * choice is what makes the determinant's sign visible. A transformation with a
 * positive determinant keeps i x j on the near side and the unit square's slab
 * rises out of the sheet towards the reader; a negative one turns the plane
 * over and the slab sinks through to the far side. Nothing is special-cased
 * for the flip: the geometry does it.
 */

const IDENTITY: Mat = [1, 0, 0, 1];

/**
 * How far the board leans back from flat.
 *
 * The stage's camera sits about 28 degrees above the horizon and is not ours
 * to move. Laid flat, the plane would be seen at a glancing angle and a unit
 * square would read as a sliver. Leaning it back towards the camera brings it
 * to roughly 40 degrees off face-on: still unmistakably a surface in space,
 * but with its squares readable as squares.
 */
const TILT = 0.58;
const CT = Math.cos(TILT);
const ST = Math.sin(TILT);
const LEAN = new THREE.Matrix4().makeRotationX(TILT);

/** The frame half-width, in maths units, that the sizes below were chosen
 *  against. Every world size is scaled by the step's own reach over this, so a
 *  zoomed-in figure does not come out with fat arrows. */
const NOMINAL = 4.3;

/** Thickness of the slab that stands for the unit square, before scaling. It
 *  is not a measurement: the slab's FOOTPRINT is the determinant, and a
 *  thickness that varied too would read as a second number. */
const SLAB = 0.4;

/** Below this |determinant| the slab's thickness tapers to nothing, so a
 *  collapse flattens into the sheet and a flip passes smoothly through flat
 *  rather than snapping from one side to the other. */
const FLAT = 0.3;

const apply = (m: Mat, [x, y]: Vec): Vec => [m[0] * x + m[1] * y, m[2] * x + m[3] * y];

type P3 = [number, number, number];

/** maths coordinates to world, on the tilted board. `h` lifts an object off
 *  the sheet along its normal. */
function at(v: Vec, h = 0): P3 {
  const z = -v[1];
  return [v[0], h * CT - z * ST, h * ST + z * CT];
}

const UP = new THREE.Vector3(0, 1, 0);
const _dir = new THREE.Vector3();
const _rot = new THREE.Quaternion();

/** The rotation that turns a cylinder or cone, which three.js builds along
 *  +y, to point down `d`. */
function orient(d: P3): [number, number, number, number] {
  _dir.set(d[0], d[1], d[2]);
  if (_dir.lengthSq() < 1e-12) return [0, 0, 0, 1];
  _rot.setFromUnitVectors(UP, _dir.normalize());
  return [_rot.x, _rot.y, _rot.z, _rot.w];
}

const sub = (a: P3, b: P3): P3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len3 = (a: P3) => Math.hypot(a[0], a[1], a[2]);
const mid = (a: P3, b: P3): P3 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];

/**
 * Visual weight per kind of vector, lightest first, in units of the nominal
 * frame. The ordering matches the 2D figure's, so a reader who flips the view
 * sees the same arrow get heavier for the same reason.
 */
const WEIGHT: Record<
  Exclude<VectorKind, "ghost">,
  { r0: number; r1: number; hw: number; hl: number }
> = {
  basis: { r0: 0.055, r1: 0.036, hw: 0.135, hl: 0.38 },
  secondary: { r0: 0.064, r1: 0.042, hw: 0.152, hl: 0.42 },
  primary: { r0: 0.078, r1: 0.052, hw: 0.175, hl: 0.46 },
  result: { r0: 0.092, r1: 0.062, hw: 0.205, hl: 0.52 },
};

/**
 * Every number in the scene that can move between steps, in a fixed order.
 *
 * One eased array rather than one per feature: the length changes exactly when
 * the figure gains or loses a part, which is the case `useEased` is meant to
 * snap through, and while the length holds every value tweens together, so a
 * vector and the grid it sits on never disagree mid-transition.
 */
function pack(s: PlaneScene): number[] {
  const n: number[] = [...(s.matrix ?? IDENTITY)];
  s.vectors?.forEach((v) => n.push(v.v[0], v.v[1]));
  s.points?.forEach((p) => n.push(p.at[0], p.at[1]));
  s.eigenLines?.forEach((e) => n.push(e[0], e[1]));
  s.span?.forEach((e) => n.push(e[0], e[1]));
  if (s.projection) {
    n.push(s.projection.of[0], s.projection.of[1], s.projection.onto[0], s.projection.onto[1]);
  }
  return n;
}

const num = (v: number) => (Math.abs(v) < 0.005 ? "0" : v.toFixed(2).replace(/\.?0+$/, ""));

export function Plane3D({ scene }: { scene: PlaneScene }) {
  const pal = usePalette();
  const range = scene.range ?? 5;
  const [hot, setHot] = useState<{ id: string; text: string } | null>(null);

  const target = useMemo(() => pack(scene), [scene]);
  const tween = useEased(target);
  // The render straight after a step change still holds the previous array;
  // when its shape no longer matches, read the step's own values instead.
  const nums = tween.length === target.length ? tween : target;

  let cursor = 0;
  const grab = (k: number): number[] => nums.slice(cursor, (cursor += k));

  const m = grab(4) as Mat;
  const vectors = (scene.vectors ?? []).map((v) => {
    const [x, y] = grab(2);
    return { ...v, v: [x ?? 0, y ?? 0] as Vec };
  });
  const points = (scene.points ?? []).map((p) => {
    const [x, y] = grab(2);
    return { ...p, at: [x ?? 0, y ?? 0] as Vec };
  });
  const eigenLines = (scene.eigenLines ?? []).map(() => {
    const [x, y] = grab(2);
    return [x ?? 0, y ?? 0] as Vec;
  });
  const spans = (scene.span ?? []).map(() => {
    const [x, y] = grab(2);
    return [x ?? 0, y ?? 0] as Vec;
  });
  const projection = scene.projection
    ? (() => {
        const [a, b, c, d] = grab(4);
        return { of: [a ?? 0, b ?? 0] as Vec, onto: [c ?? 0, d ?? 0] as Vec };
      })()
    : undefined;

  const det = m[0] * m[3] - m[1] * m[2];

  // The two colours a reader has to tell apart are the first and second basis
  // vectors: they are the matrix's two columns, and every transformation
  // lesson asks where each of them landed. The other kinds take their role
  // from what the step is doing with them.
  let seenBasis = 0;
  const colours = vectors.map((v) => {
    // Stated role wins, which is also what keeps this view agreeing with the
    // 2D one: the two infer differently, so without it the same arrow can be
    // amber flat and violet in space.
    if (v.role) return C[v.role];
    const kind = v.kind ?? "primary";
    if (kind === "ghost") return C.muted;
    if (kind === "basis") return seenBasis++ === 0 ? C.subject : C.compare;
    if (kind === "secondary") return C.compare;
    if (kind === "result") return C.third;
    return C.subject;
  });

  // A flip is a real loss of orientation, which is the one thing in this
  // figure that earns the bad colour. Everything else here is plain geometry.
  const flipped = det < -0.02;
  const slabColour = flipped ? C.bad : pal.fg;

  // How far out the content reaches, and where its middle is, so the camera
  // frames the content rather than the grid: a transformation can throw the
  // grid far outside the frame and chasing it would shrink the unit square to
  // nothing. Taken from the step's own values, not the eased ones, because
  // recomputing it mid transition would walk the camera and undo the reader's
  // own zoom.
  const view = useMemo(() => {
    const mt = scene.matrix ?? IDENTITY;
    let r = 0;
    // The content's bounding box, started at the origin so that the origin is
    // always inside it. Every one of these lessons is anchored on it.
    const bx = [0, 0];
    const by = [0, 0];
    const see = (v: Vec) => {
      r = Math.max(r, Math.abs(v[0]), Math.abs(v[1]));
      bx[0] = Math.min(bx[0]!, v[0]);
      bx[1] = Math.max(bx[1]!, v[0]);
      by[0] = Math.min(by[0]!, v[1]);
      by[1] = Math.max(by[1]!, v[1]);
    };
    scene.vectors?.forEach((v) => see(v.transform === false ? v.v : apply(mt, v.v)));
    scene.points?.forEach((p) => see(apply(mt, p.at)));
    if (scene.unitSquare) {
      see(apply(mt, [1, 0]));
      see(apply(mt, [0, 1]));
      see(apply(mt, [1, 1]));
    }
    if (scene.projection) see(apply(mt, scene.projection.of));
    // Spans and eigenlines run off to infinity, so they set no frame. A step
    // with nothing on the sheet at all shows a readable patch of grid.
    if (r === 0) r = range * 0.62;
    const reach = Math.max(3, Math.min(r * 1.2 + 0.7, range * 1.5));

    // Most figures put their content in one quadrant. Drifting the camera half
    // way towards the middle of it uses the frame rather than leaving a third
    // of it empty, while keeping the origin comfortably inside.
    const centre: Vec = [((bx[0]! + bx[1]!) / 2) * 0.5, ((by[0]! + by[1]!) / 2) * 0.5];

    // How much of the source lattice to draw. Enough that its image still
    // covers the frame, so the reader never sees the sheet simply stop in
    // mid-air; capped, because a near-singular matrix would ask for a
    // thousand lines to cover a frame it has already collapsed into a line.
    const f = mt[0] ** 2 + mt[1] ** 2 + mt[2] ** 2 + mt[3] ** 2;
    const sMax = Math.sqrt(
      (f + Math.sqrt(Math.max(0, f * f - 4 * (mt[0] * mt[3] - mt[1] * mt[2]) ** 2))) / 2,
    );
    const sMin = Math.abs(mt[0] * mt[3] - mt[1] * mt[2]) / (sMax || 1);
    const lattice = Math.min(60, Math.max(range, Math.ceil((reach * 2.2) / Math.max(sMin, 0.3))));

    return { reach, centre, lattice };
  }, [scene, range]);

  const { reach, centre, lattice } = view;
  const radius = reach * 2.9 + 1.4;
  // Every world size in this figure is quoted against NOMINAL and scaled here,
  // so an arrow is the same weight on screen whatever the step is zoomed to.
  const u = reach / NOMINAL;
  const thickness = SLAB * u * Math.max(-1, Math.min(1, det / FLAT));

  // When the slab is standing on the sheet, the arrows ride on its top face
  // rather than inside it. The 2D figure draws the tile first and the vectors
  // over it for the same reason: i and j define the square and must not be
  // swallowed by it. A slab that has flipped through to the far side leaves
  // them where they were.
  const deck = thickness > 0 ? thickness + 0.03 * u : 0;

  const anchors: Anchor[] = [];
  const anchor = (p: P3, clear: P3, text: string, colour: string) =>
    anchors.push({ at: p, clear, text, colour, w: text.length * 6.7 + 12, offset: [0, 0] });

  vectors.forEach((vec, i) => {
    if (!vec.label) return;
    const tip = vec.transform === false ? vec.v : apply(m, vec.v);
    const l = Math.hypot(tip[0], tip[1]) || 1;
    // Just clear of the head, not a fixed distance: on a short arrow a fixed
    // push leaves the word stranded away from the thing it names.
    const out = Math.min(0.75, 0.3 + l * 0.12) * u;
    const beyond: Vec = [tip[0] + (tip[0] / l) * out, tip[1] + (tip[1] / l) * out];
    anchor(at(beyond, deck + 0.4 * u), at(tip, deck), vec.label, colours[i] ?? C.subject);
  });

  points.forEach((p) => {
    if (p.label) {
      anchor(at(apply(m, p.at), 0.45 * u), at(apply(m, p.at), 0.13 * u), p.label, C.subject);
    }
  });

  const labels: Label[] = anchors.map((a) => ({
    at: a.at,
    offset: a.offset,
    text: (
      <span
        // Text is HTML over the canvas and nothing in the scene can occlude it,
        // so a label that lands on a bright shaft would be unreadable. The
        // card's own colour behind it keeps the three layers — word, arrow,
        // grid — separate however the reader has swung the camera.
        style={{ background: PLATE, color: a.colour, padding: "1px 5px", borderRadius: 3 }}
      >
        {a.text}
      </span>
    ),
  }));

  const area = flipped
    ? `area x${num(Math.abs(det))} · flipped`
    : Math.abs(det) < 0.02
      ? "area 0 · collapsed"
      : `area x${num(det)}`;

  return (
    <div className="relative">
      <Stage radius={radius} target={at(centre, 0.25 * u)} labels={labels}>
        <Declutter anchors={anchors} />

        <Sheet m={m} lattice={lattice} mode={scene.grid ?? "on"} fg={pal.fg}>
          {scene.unitSquare && (
            <Slab
              thickness={thickness}
              colour={slabColour}
              hot={hot?.id === "slab"}
              onOver={() => setHot({ id: "slab", text: `unit square → ${area}` })}
              onOut={() => setHot(null)}
            />
          )}
        </Sheet>

        {/* A spanned subspace is part of the sheet rather than an object on it,
            so it is drawn in the sheet's own colour: a groove for a line, a
            wash for the whole plane. */}
        {spans.length === 1 && spans[0] && (
          <Groove dir={apply(m, spans[0])} reach={reach} u={u} colour={pal.fg} opacity={0.5} />
        )}
        {spans.length > 1 && (
          <mesh position={at([0, 0], 0.004)} rotation={[-Math.PI / 2 + TILT, 0, 0]}>
            <planeGeometry args={[reach * 2.6, reach * 2.6]} />
            <meshBasicMaterial color={pal.fg} transparent opacity={0.055} depthWrite={false} />
          </mesh>
        )}

        {/* Eigenlines are deliberately NOT transformed: they are the directions
            the transformation leaves alone, and the point is watching the grid
            shear past while they hold still. They are the one thing in these
            lessons that survives a transformation intact, which is what earns
            them the good colour, and it keeps them clear of the vectors
            measured against them, which are `compare`. */}
        {eigenLines.map((e, i) => (
          <Groove key={`eig${i}`} dir={e} reach={reach} u={u} colour={C.good} opacity={0.8} />
        ))}

        {scene.unitSquare && <Rim m={m} u={u} colour={slabColour} hot={hot?.id === "slab"} />}

        {points.map((p, i) => (
          <mesh key={`pt${i}`} position={at(apply(m, p.at), 0.13 * u)}>
            <sphereGeometry args={[0.13 * u, 20, 14]} />
            {solid(C.subject)}
          </mesh>
        ))}

        {projection && (
          <Projection
            of={apply(m, projection.of)}
            onto={apply(m, projection.onto)}
            u={u}
            colour={projectionColour(scene, projection.of, colours)}
          />
        )}

        {vectors.map((vec, i) => {
          const tip = vec.transform === false ? vec.v : apply(m, vec.v);
          const id = `v${i}`;
          return (
            <Arrow
              key={id}
              to={tip}
              u={u}
              deck={deck}
              kind={vec.kind ?? "primary"}
              colour={colours[i] ?? C.subject}
              hot={hot?.id === id}
              onOver={() =>
                setHot({ id, text: `${vec.label ?? "vector"} = [${num(tip[0])}, ${num(tip[1])}]` })
              }
              onOut={() => setHot(null)}
            />
          );
        })}
      </Stage>

      {/* Two readouts over the canvas, both absolutely placed so nothing they
          say can move the figure. The top line names what the slab is showing;
          the bottom one says the figure can be handled at all, which nothing
          else on the page would tell the reader. */}
      <div className="pointer-events-none absolute inset-0 font-mono text-[11px] leading-tight">
        {scene.unitSquare && (
          <div className="absolute left-3 top-3" style={{ color: slabColour }}>
            det {num(det)}
            <span className="text-muted-foreground"> · {area}</span>
          </div>
        )}
        {hot && (
          <div
            className="absolute left-3"
            style={{
              top: scene.unitSquare ? 30 : 12,
              color: hot.id === "slab" ? slabColour : pal.fg,
            }}
          >
            {hot.text}
          </div>
        )}
        <div
          className="absolute bottom-3 right-3 text-[10px] text-muted-foreground"
          style={{ opacity: 0.55 }}
        >
          drag to turn · scroll to zoom · hover for values
        </div>
      </div>
    </div>
  );
}

/** The drop belongs to the vector it falls from, so it takes that vector's
 *  colour when the step draws one. */
function projectionColour(scene: PlaneScene, of: Vec, colours: string[]): string {
  const i = (scene.vectors ?? []).findIndex((v) => v.v[0] === of[0] && v.v[1] === of[1]);
  return (i >= 0 ? colours[i] : undefined) ?? C.subject;
}

/**
 * A label's anchor, before it becomes a `Label`.
 *
 * `offset` is the live tuple handed to the stage. `Declutter` writes into it in
 * place every frame and the stage's projector reads it on the same frame, so
 * separating two labels costs no React render, which matters: the reader can
 * swing the camera, and two labels that were far apart a moment ago can land
 * on the same pixel.
 */
type Anchor = {
  at: P3;
  /** The thing the label names. It is pushed clear of this point on screen, so
   *  a word never sits on the arrowhead it belongs to. */
  clear: P3;
  text: string;
  colour: string;
  w: number;
  offset: [number, number];
};

/** Shortest gap between two label baselines, in pixels. Below this their glyph
 *  runs start printing through each other and both become unreadable. */
const LINE = 15;

/**
 * Keeps the labels apart and inside the frame, every frame.
 *
 * This has to run against the live camera rather than once when the figure is
 * built. Nothing in the scene can occlude a label, because they are HTML over
 * the canvas, so two that project to the same point do not hide one another,
 * they interleave character by character. The lessons that matter most are
 * exactly the ones that cause it: when a transformation collapses, every
 * vector becomes parallel and every label piles onto the same line.
 *
 * It runs before the stage's own projector because the stage renders its
 * children first; and were that order ever to change, the worst case is a
 * label one frame behind the camera, which nobody can see.
 */
function Declutter({ anchors }: { anchors: Anchor[] }) {
  const { camera, size } = useThree();
  const v = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const seen: { x: number; y: number; w: number }[] = [];
    const live = anchors
      .map((a) => {
        v.set(a.at[0], a.at[1], a.at[2]).project(camera);
        // Where the stage will put the label with no offset at all. Every
        // offset below is measured from here.
        const ax = ((v.x + 1) / 2) * size.width;
        const ay = ((-v.y + 1) / 2) * size.height;
        const behind = v.z > 1;

        v.set(a.clear[0], a.clear[1], a.clear[2]).project(camera);
        const dx = ax - ((v.x + 1) / 2) * size.width;
        const dy = ay - ((-v.y + 1) / 2) * size.height;
        const d = Math.hypot(dx, dy);

        // A label is centred on its anchor, so an anchor set just past an
        // arrowhead still leaves half the word lying across it. Slide it
        // further out along the same direction until its near EDGE sits where
        // its centre would have, which clears the head from any camera angle.
        const push = d < 0.5 ? 0 : ((a.w / 2 + 8) * Math.abs(dx) + 13 * Math.abs(dy)) / d;
        return {
          a,
          ax,
          ay,
          behind,
          x: d < 0.5 ? ax : ax + (dx / d) * push,
          y: d < 0.5 ? ay : ay + (dy / d) * push,
        };
      })
      .sort((p, q) => p.y - q.y);

    for (const p of live) {
      p.a.offset[0] = 0;
      p.a.offset[1] = 0;
      // A label behind the camera is already hidden by the stage; letting it
      // shove the visible ones about would be worse than leaving it alone.
      if (p.behind) continue;

      const lo = p.a.w / 2 + 6;
      const hi = size.width - p.a.w / 2 - 6;
      const x = Math.min(Math.max(p.x, Math.min(lo, hi)), Math.max(lo, hi));
      const home = Math.min(Math.max(p.y, 12), size.height - 12);
      let y = home;

      const clashes = (cy: number) =>
        seen.some((q) => Math.abs(q.x - x) < (q.w + p.a.w) / 2 && Math.abs(q.y - cy) < LINE);

      // Step down a line at a time past whatever is already there, and if that
      // walks off the bottom of the frame, step up from the anchor instead.
      while (clashes(y) && y < size.height - 12) y += LINE;
      if (clashes(y)) {
        y = home;
        while (clashes(y) && y > 12) y -= LINE;
      }

      seen.push({ x, y, w: p.a.w });
      p.a.offset[0] = x - p.ax;
      p.a.offset[1] = y - p.ay;
    }
  });

  return null;
}

/**
 * The sheet itself, and everything the transformation carries with it.
 *
 * The matrix is applied as the group's own transform rather than by moving
 * each line, which is the honest construction: the grid is one surface and the
 * matrix is what is being done to it. Local x and y are the maths coordinates
 * and local z is the sheet's normal, so a child standing out of the sheet
 * still stands out of it after the shear instead of being tipped over.
 */
function Sheet({
  m,
  lattice,
  mode,
  fg,
  children,
}: {
  m: Mat;
  lattice: number;
  mode: "on" | "faint" | "off";
  fg: string;
  children?: React.ReactNode;
}) {
  const group = useRef<THREE.Group>(null);
  const [a, b, c, d] = m;

  useLayoutEffect(() => {
    const g = group.current;
    if (!g) return;
    g.matrixAutoUpdate = false;
    g.matrix.set(a, b, 0, 0, 0, 0, 1, 0, -c, -d, 0, 0, 0, 0, 0, 1);
    g.matrix.premultiply(LEAN);
    g.matrixWorldNeedsUpdate = true;
  }, [a, b, c, d]);

  const { grid, axes } = useMemo(() => {
    const g: number[] = [];
    const x: number[] = [];
    for (let k = -lattice; k <= lattice; k++) {
      const into = k === 0 ? x : g;
      into.push(k, -lattice, 0, k, lattice, 0, -lattice, k, 0, lattice, k, 0);
    }
    return { grid: new Float32Array(g), axes: new Float32Array(x) };
  }, [lattice]);

  return (
    <group ref={group}>
      {/* A faint lit surface under the lines, so the sheet reads as a thing
          with a front and a back rather than a set of floating wires. */}
      <mesh position={[0, 0, -0.012]}>
        <planeGeometry args={[lattice * 2, lattice * 2]} />
        <meshStandardMaterial
          color={fg}
          roughness={0.9}
          metalness={0}
          transparent
          opacity={0.05}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {mode !== "off" && (
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[grid, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color={C.muted} transparent opacity={mode === "faint" ? 0.2 : 0.38} />
        </lineSegments>
      )}

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[axes, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={fg} transparent opacity={0.6} />
      </lineSegments>

      {children}
    </group>
  );
}

/** `solid`, plus a glow for the part the pointer is over. Hover has to change
 *  the object itself and not only the readout, or the reader cannot tell which
 *  of two nearby arrows the words belong to. */
function surface(colour: string, opts: { opacity?: number | undefined; hot?: boolean } = {}) {
  return (
    <meshStandardMaterial
      color={colour}
      roughness={0.5}
      metalness={0.04}
      emissive={colour}
      emissiveIntensity={opts.hot ? 0.55 : 0}
      transparent={opts.opacity !== undefined}
      opacity={opts.opacity ?? 1}
    />
  );
}

/**
 * The image of the unit square, as a solid.
 *
 * Inside the sheet's group this is just the unit cube: the transformation is
 * already being applied around it, so the slab's footprint IS the transformed
 * square, with no second copy of the arithmetic to get wrong. Scaling its
 * normal by a signed thickness is what sends it through to the far side when
 * the determinant turns negative, and it also keeps the solid the right way
 * out: a mirrored transform and a mirrored thickness cancel, so the lit faces
 * stay lit.
 */
function Slab({
  thickness,
  colour,
  hot,
  onOver,
  onOut,
}: {
  thickness: number;
  colour: string;
  hot: boolean;
  onOver: () => void;
  onOut: () => void;
}) {
  return (
    <group scale={[1, 1, thickness]}>
      <mesh position={[0.5, 0.5, 0.5]} onPointerOver={onOver} onPointerOut={onOut}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color={colour}
          roughness={0.42}
          metalness={0.05}
          emissive={colour}
          emissiveIntensity={hot ? 0.35 : 0}
          transparent
          opacity={hot ? 0.48 : 0.32}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

/**
 * The four edges of the transformed unit square, drawn on the sheet.
 *
 * This is what survives a collapse. When the determinant reaches zero the slab
 * has no volume and none of it is left to see, but the four edges fold onto a
 * single segment, which is exactly the picture the lesson wants: the square
 * became a line.
 */
function Rim({ m, u, colour, hot }: { m: Mat; u: number; colour: string; hot: boolean }) {
  const o: Vec = [0, 0];
  const i = apply(m, [1, 0]);
  const j = apply(m, [0, 1]);
  const ij: Vec = [i[0] + j[0], i[1] + j[1]];
  const edges: [Vec, Vec][] = [
    [o, i],
    [i, ij],
    [ij, j],
    [j, o],
  ];
  return (
    <>
      {edges.map(([p, q], k) => (
        // Each edge sits a hair further out than the last: once they are
        // collapsed onto each other, coincident faces would otherwise flicker.
        <Bar
          key={k}
          a={at(p, (0.02 + k * 0.004) * u)}
          b={at(q, (0.02 + k * 0.004) * u)}
          w={(hot ? 0.055 : 0.038) * u}
          colour={colour}
          hot={hot}
        />
      ))}
    </>
  );
}

/** A thin solid between two points. The one primitive every line in this
 *  figure is built from, so they all catch the light the same way. */
function Bar({
  a,
  b,
  w,
  colour,
  opacity,
  hot = false,
}: {
  a: P3;
  b: P3;
  w: number;
  colour: string;
  opacity?: number;
  hot?: boolean;
}) {
  const d = sub(b, a);
  const l = len3(d);
  if (l < 1e-4) return null;
  return (
    <mesh position={mid(a, b)} quaternion={orient(d)}>
      <boxGeometry args={[w, l, w]} />
      {surface(colour, { opacity, hot })}
    </mesh>
  );
}

/** A broken line, for the constructions the lessons call dashed: the drop onto
 *  a projection, and a vector's remembered position. */
function Dashes({
  a,
  b,
  w,
  colour,
  opacity,
  step,
}: {
  a: P3;
  b: P3;
  w: number;
  colour: string;
  opacity?: number;
  step: number;
}) {
  const d = sub(b, a);
  const l = len3(d);
  const n = Math.max(1, Math.round(l / step));
  const out: React.ReactElement[] = [];
  for (let k = 0; k < n; k += 2) {
    const t0 = k / n;
    const t1 = Math.min(1, (k + 1) / n);
    out.push(
      <Bar
        key={k}
        a={[a[0] + d[0] * t0, a[1] + d[1] * t0, a[2] + d[2] * t0]}
        b={[a[0] + d[0] * t1, a[1] + d[1] * t1, a[2] + d[2] * t1]}
        w={w}
        colour={colour}
        {...(opacity === undefined ? {} : { opacity })}
      />,
    );
  }
  return <>{out}</>;
}

/**
 * A line that belongs to the sheet rather than sitting on it: a span, an
 * eigenline. A wide faint bar under a broken bright one, so it reads as a
 * groove cut into the surface the way the 2D figure draws it.
 */
function Groove({
  dir,
  reach,
  u,
  colour,
  opacity,
}: {
  dir: Vec;
  reach: number;
  u: number;
  colour: string;
  opacity: number;
}) {
  const l = Math.hypot(dir[0], dir[1]);
  if (l < 1e-6) return null;
  const far = reach * 1.7;
  const a: Vec = [(-dir[0] / l) * far, (-dir[1] / l) * far];
  const b: Vec = [(dir[0] / l) * far, (dir[1] / l) * far];
  return (
    <>
      <Bar a={at(a, 0.008 * u)} b={at(b, 0.008 * u)} w={0.26 * u} colour={colour} opacity={0.06} />
      <Dashes
        a={at(a, 0.03 * u)}
        b={at(b, 0.03 * u)}
        w={0.05 * u}
        colour={colour}
        opacity={opacity}
        step={0.34 * u}
      />
    </>
  );
}

/**
 * A vector as an object: a tapered shaft with a cone on the end, resting on
 * the sheet at the height where the cone's rim meets it.
 *
 * A ghost is not an object. It is a position the figure is remembering, so it
 * stays a broken line with a small head, in the colour of scaffolding. The
 * lessons that use one call it "the dashed arrow". It also rides a little
 * higher than the solids, because a ghost is very often the same direction as
 * the arrow that replaced it and would otherwise be buried inside it.
 */
function Arrow({
  to,
  u,
  deck,
  kind,
  colour,
  hot,
  onOver,
  onOut,
}: {
  to: Vec;
  u: number;
  /** The height the step's other solids stand at, if any. */
  deck: number;
  kind: VectorKind;
  colour: string;
  hot: boolean;
  onOver: () => void;
  onOut: () => void;
}) {
  const ghost = kind === "ghost";
  const w = WEIGHT[ghost ? "basis" : kind];
  const lift = Math.max((ghost ? 0.3 : w.hw) * u, deck);
  const l = Math.hypot(to[0], to[1]);
  if (l < 0.04) return null;

  const tail = at([0, 0], lift);
  const tip = at(to, lift);
  const d = sub(tip, tail);
  const dl = len3(d) || 1;
  const dir: P3 = [d[0] / dl, d[1] / dl, d[2] / dl];

  const hl = Math.min(w.hl * u, dl * 0.45);
  const hw = Math.min(w.hw * u, hl * 0.62);
  const base: P3 = [tip[0] - dir[0] * hl, tip[1] - dir[1] * hl, tip[2] - dir[2] * hl];
  const q = orient(dir);

  if (ghost) {
    return (
      <group onPointerOver={onOver} onPointerOut={onOut}>
        <Dashes a={tail} b={base} w={0.042 * u} colour={colour} opacity={0.8} step={0.26 * u} />
        <mesh position={mid(base, tip)} quaternion={q}>
          <coneGeometry args={[hw * 0.78, hl, 14]} />
          {surface(colour, { opacity: 0.8, hot })}
        </mesh>
      </group>
    );
  }

  const shaft = dl - hl;
  return (
    <group onPointerOver={onOver} onPointerOut={onOut}>
      {shaft > 0.02 && (
        <mesh position={mid(tail, base)} quaternion={q}>
          <cylinderGeometry args={[w.r1 * u, w.r0 * u, shaft, 14]} />
          {surface(colour, { hot })}
        </mesh>
      )}
      <mesh position={mid(base, tip)} quaternion={q}>
        <coneGeometry args={[hw, hl, 18]} />
        {surface(colour, { hot })}
      </mesh>
    </group>
  );
}

/**
 * The perpendicular dropped from one vector onto the line through another,
 * with the right angle marked and a bead where it lands. The drop is the
 * dashed line the dot-product lesson names; the bead is the foot of the
 * shadow.
 */
function Projection({ of, onto, u, colour }: { of: Vec; onto: Vec; u: number; colour: string }) {
  const normSq = onto[0] * onto[0] + onto[1] * onto[1];
  if (normSq < 1e-6) return null;
  const k = (of[0] * onto[0] + of[1] * onto[1]) / normSq;
  const foot: Vec = [onto[0] * k, onto[1] * k];

  const h = 0.22 * u;
  const al = Math.hypot(onto[0], onto[1]);
  const drop: Vec = [of[0] - foot[0], of[1] - foot[1]];
  const bl = Math.hypot(drop[0], drop[1]);
  const s = 0.34 * u;

  // The far corner of the square mark, where the two directions meeting at the
  // foot have both run out to `s`.
  const corner: Vec = [
    foot[0] + (onto[0] / al) * s + (drop[0] / bl) * s,
    foot[1] + (onto[1] / al) * s + (drop[1] / bl) * s,
  ];

  return (
    <group>
      <Dashes
        a={at(of, h)}
        b={at(foot, h)}
        w={0.04 * u}
        colour={colour}
        opacity={0.85}
        step={0.28 * u}
      />
      {bl > s * 2.4 && (
        <>
          <Bar
            a={at([foot[0] + (onto[0] / al) * s, foot[1] + (onto[1] / al) * s], h)}
            b={at(corner, h)}
            w={0.03 * u}
            colour={colour}
            opacity={0.7}
          />
          <Bar
            a={at([foot[0] + (drop[0] / bl) * s, foot[1] + (drop[1] / bl) * s], h)}
            b={at(corner, h)}
            w={0.03 * u}
            colour={colour}
            opacity={0.7}
          />
        </>
      )}
      <mesh position={at(foot, h)}>
        <sphereGeometry args={[0.15 * u, 20, 14]} />
        {solid(colour)}
      </mesh>
    </group>
  );
}
