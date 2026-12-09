import { useMemo, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { H, PAD, W } from "@/components/neuronlab/frame";
import { C, PLATE, fade } from "@/components/neuronlab/palette";
import { ASPECT, Stage, solid, usePalette, type Label } from "@/components/neuronlab/three/stage";
import type { FlowScene, Role } from "@/data/neuronlab/types";

/**
 * A pipeline as a physical object: the cards are slabs standing on a board,
 * and the connectors are routed across that board between them.
 *
 * The figure is deliberately shallow, and that is a finding rather than a
 * shortcut. A pipeline is a graph of boxes and arrows, which is a flat thing,
 * and the 2D figure gets two properties free that it cannot do without: every
 * card is the same size, so cards are comparable, and every arrow lies in the
 * plane being read. Spending depth on anything else loses one of them. Every
 * steeper arrangement tried here lost one, and was visibly worse than the SVG
 * it was meant to improve on. So the layout is the 2D one, kept whole, laid on
 * a board that is turned to face the camera and tilted up toward it. All of
 * the 2D renderer's routing survives unchanged.
 *
 * What the depth earns on its own is modest and worth saying plainly. The
 * cards are real slabs with lit tops and shaded sides, so the pipeline reads
 * as an object rather than as ink. Rows become depth, which is the one place
 * the layering means something: in `supervised-learning` the training path
 * genuinely sits behind the serving path, and in `monitoring-and-drift` the
 * retrain card genuinely sits in front of the loop it feeds. And a loop back
 * across its own lane gets a lane of its own behind the pipeline, where in 2D
 * it has to be squeezed under the row it returns across.
 *
 * What earns more is the pointer. Point at a card and it lights up with the
 * edges into and out of it while the rest of the pipeline recedes; point at a
 * connector and the whole run from one card to the other lights up. Tracing
 * one path through a crowded pipeline by pointing at it is something a printed
 * figure cannot do at all, and on a dense scene it is the difference between a
 * diagram you decode and one you read. On this scene type it is a better
 * argument for the 3D view than the depth is.
 */

/** Card thickness. Enough for a lit top and a shaded side, no more: a tall
 *  block would read as a quantity, and a card is not a quantity. */
const SLAB = 0.5;

/** Connectors run at the middle of a slab's side, so an arrow meets the card
 *  face rather than the board at its foot. */
const WIRE_Y = 0.26;
const WIRE_R = 0.075;

/** Dash length and gap, in world units, for a provisional connector. */
const DASH = 0.34;
const DASH_GAP = 0.3;

/**
 * The stage's opening pose, written out as the camera basis it produces.
 *
 * Used only to scale and centre the board so a figure fills the frame. The
 * camera itself stays the stage's, and a reader who orbits away from this
 * pose loses nothing: by then they are looking from somewhere they chose.
 */
const RADIUS = 24;
const TARGET_Y = 0.34;
const CAM_X: Vec3 = [0.75182, 0, -0.65937];
const CAM_Y: Vec3 = [-0.31078, 0.88195, -0.35435];
const CAM_Z: Vec3 = [0.58153, 0.47133, 0.66306];
const HALF_FOV = Math.tan((38 * Math.PI) / 360);
/** How much of the frame the geometry takes. The rest is for the label
 *  plates, which are sized in pixels and overhang whatever they name. */
const FILL_X = 0.9;
const FILL_Y = 0.86;

/**
 * The surface the pipeline sits on, and the single most consequential choice
 * in this file. Both of its angles were found by rendering and looking.
 *
 * It is turned to face the camera's azimuth, so a row of cards runs level
 * across the frame at constant depth. Laid out square to the world instead,
 * the pipeline runs diagonally and, worse, runs away from the camera: on the
 * six-card chain in `model-serving` the far card came out two thirds the size
 * of the near one, which destroys the one property a flow figure depends on,
 * that every card is the same size.
 *
 * It is also tilted up toward the camera. The stage's eye sits 27 degrees
 * above the horizon, so a true ground plane is seen almost edge on: a card
 * 136 by 89 in the 2D figure came out 136 by 42, a strip rather than a card,
 * and the whole pipeline collapsed into a thin band. Tilting the surface
 * until a step back across it keeps 0.84 of its length on screen restores the
 * cards' proportions, and leaves the figure a shallow object on a gently
 * raised board rather than a plan of one.
 *
 * SQUASH is therefore a legibility budget, not a style. Flatter and the
 * figure is 2D with extra steps; steeper and the near row is half again the
 * size of the far one and the cards stop being comparable.
 */
const SQUASH = 0.84;
const LEAN = Math.sqrt(1 - SQUASH * SQUASH);

/** Page +x, the extrusion the cards stand out along, and page +y. */
const AX: Vec3 = CAM_X;
const AY: Vec3 = [
  LEAN * CAM_Y[0] + SQUASH * CAM_Z[0],
  LEAN * CAM_Y[1] + SQUASH * CAM_Z[1],
  LEAN * CAM_Y[2] + SQUASH * CAM_Z[2],
];
const AZ: Vec3 = [
  -SQUASH * CAM_Y[0] + LEAN * CAM_Z[0],
  -SQUASH * CAM_Y[1] + LEAN * CAM_Z[1],
  -SQUASH * CAM_Y[2] + LEAN * CAM_Z[2],
];

/** Figure coordinates (page x, height above the board, page y) into world. */
function place(x: number, y: number, z: number): [number, number, number] {
  return [
    x * AX[0] + y * AY[0] + z * AZ[0],
    x * AX[1] + y * AY[1] + z * AZ[1],
    x * AX[2] + y * AY[2] + z * AZ[2],
  ];
}

/** The same transform for the geometry, which is built page-aligned and
 *  turned once as a whole. */
const BOARD = new THREE.Quaternion().setFromRotationMatrix(
  new THREE.Matrix4().makeBasis(
    new THREE.Vector3(...AX),
    new THREE.Vector3(...AY),
    new THREE.Vector3(...AZ),
  ),
);

/** Routing constants, in the 2D renderer's pixels, so both figures route the
 *  same way. The fit scale converts them along with everything else. */
const STANDOFF = 2.5;
const LANE_GAP = 36;

type Vec3 = readonly [number, number, number];
type Node = FlowScene["nodes"][number];
type Edge = FlowScene["edges"][number];
type Pt = { x: number; y: number };
type Box = { x: number; y: number; w: number; h: number; cx: number; cy: number };

type Wire = {
  /** Cubic control points. A straight run puts its handles on the line. */
  c: [Pt, Pt, Pt, Pt];
  /** Where the arrow lands, just off the target card. */
  tip: Pt;
  /** Unit vector the arrow points along, in page coordinates. */
  dir: Pt;
  head: number;
  label: Pt;
};

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

/** The point halfway along a cubic, where an edge label hangs. */
function midOf(p0: Pt, c1: Pt, c2: Pt, p3: Pt): Pt {
  return {
    x: (p0.x + 3 * c1.x + 3 * c2.x + p3.x) / 8,
    y: (p0.y + 3 * c1.y + 3 * c2.y + p3.y) / 8,
  };
}

function lane(start: Pt, end: Pt, at: number): [Pt, Pt, Pt, Pt] {
  return [start, { x: start.x, y: at }, { x: end.x, y: at }, end];
}

/**
 * Where across a card's face an edge leaves and arrives, from -1 to 1.
 *
 * Three edges leaving one card all start at the middle of its face in 2D and
 * overlap for the first stretch; drawn as round pipes on a board they merge
 * into a blob that, in `tool-calling`'s failure figure, read as an arrow
 * pointing the wrong way. The face has depth here, so they can be spread
 * across it and stay separate from the first millimetre.
 */
type Fan = { out: number; in: number };

function fanOut(
  edges: { from: string; to: string }[],
  boxes: Map<string, Box>,
  pick: "from" | "to",
): Map<number, number> {
  const groups = new Map<string, number[]>();
  edges.forEach((e, i) => {
    const a = boxes.get(e.from);
    const b = boxes.get(e.to);
    if (!a || !b || b.x - (a.x + a.w) < 0) return;
    const key = pick === "from" ? e.from : e.to;
    const g = groups.get(key);
    if (g) g.push(i);
    else groups.set(key, [i]);
  });

  const out = new Map<number, number>();
  for (const g of groups.values()) {
    if (g.length < 2) continue;
    // Keep the order the cards sit in, so the fan never crosses itself.
    const other = pick === "from" ? "to" : "from";
    g.sort((p, q) => {
      const bp = boxes.get(edges[p]?.[other] ?? "");
      const bq = boxes.get(edges[q]?.[other] ?? "");
      return (bp?.cy ?? 0) - (bq?.cy ?? 0);
    });
    g.forEach((i, n) => out.set(i, (n / (g.length - 1)) * 2 - 1));
  }
  return out;
}

/**
 * Route one edge between two cards, in page coordinates.
 *
 * The forward and cross-lane cases are the 2D renderer's, unchanged, because
 * they were already right: a forward edge leaves the source's downstream face
 * and arrives horizontally into the target, and an edge between two lanes
 * crosses the gap between them and arrives on the face that looks back.
 *
 * The case that differs is a loop back across the lane it started in. In 2D
 * that has to dip below the row and climb into the card's underside, in
 * whatever space is left between the row and the bottom of the frame. Here it
 * is given a lane of its own on the far side of the pipeline, so forward
 * traffic and return traffic sit at different depths and never share space.
 */
function route(a: Box, b: Box, back: number, front: number, fan: Fan): Wire {
  const ahead = b.x - (a.x + a.w);
  const behind = a.x - (b.x + b.w);

  if (ahead >= 0) {
    const head = clamp(ahead * 0.55, 4.5, 9);
    const start = { x: a.x + a.w + STANDOFF, y: a.cy + fan.out * 0.3 * a.h };
    const tip = { x: b.x - STANDOFF, y: b.cy + fan.in * 0.3 * b.h };
    const end = { x: tip.x - head, y: tip.y };
    const span = end.x - start.x;
    // Handles stay inside half the span. Pulled further, the curve bows back
    // past where it started and ends up under the card it just left.
    const k =
      Math.abs(start.y - end.y) < 1.5 ? span / 3 : Math.min(0.5 * span, clamp(0.45 * span, 20, 90));
    const c: [Pt, Pt, Pt, Pt] = [
      start,
      { x: start.x + k, y: start.y },
      { x: end.x - k, y: end.y },
      end,
    ];
    return { c, tip, dir: { x: 1, y: 0 }, head, label: midOf(c[0], c[1], c[2], c[3]) };
  }

  const head = 8;

  if (behind >= 0) {
    const over = b.y + b.h + 6 < a.y;
    const under = b.y > a.y + a.h + 6;
    if (over || under) {
      // Leave the face that looks toward the target, arrive on the face that
      // looks back at the source: two loops sharing a card never collide.
      const sign = under ? 1 : -1;
      const start = { x: a.cx - 0.22 * a.w, y: under ? a.y + a.h + STANDOFF : a.y - STANDOFF };
      const tip = { x: b.cx + 0.22 * b.w, y: under ? b.y - STANDOFF : b.y + b.h + STANDOFF };
      const end = { x: tip.x, y: tip.y - sign * head };
      const at = under ? (a.y + a.h + b.y) / 2 : (b.y + b.h + a.y) / 2;
      const c = lane(start, end, at);
      return { c, tip, dir: { x: 0, y: sign }, head, label: midOf(c[0], c[1], c[2], c[3]) };
    }

    // Same lane. Take whichever side of the pipeline this card already faces,
    // so the return path reaches its lane without crossing another row.
    const goBack = a.y - back <= front - (a.y + a.h);
    const at = goBack ? back : front;
    const sign = goBack ? 1 : -1;
    const start = { x: a.cx + 0.2 * a.w, y: goBack ? a.y - STANDOFF : a.y + a.h + STANDOFF };
    const tip = { x: b.cx - 0.2 * b.w, y: goBack ? b.y - STANDOFF : b.y + b.h + STANDOFF };
    const end = { x: tip.x, y: tip.y - sign * head };
    const c = lane(start, end, at);
    return { c, tip, dir: { x: 0, y: sign }, head, label: midOf(c[0], c[1], c[2], c[3]) };
  }

  // The two cards share columns: cross straight from one face to the other.
  const down = b.cy >= a.cy;
  const sign = down ? 1 : -1;
  const start = { x: a.cx, y: down ? a.y + a.h + STANDOFF : a.y - STANDOFF };
  const tip = { x: b.cx, y: down ? b.y - STANDOFF : b.y + b.h + STANDOFF };
  const end = { x: tip.x, y: tip.y - sign * head };
  const c = lane(start, end, (start.y + end.y) / 2);
  return { c, tip, dir: { x: 0, y: sign }, head, label: midOf(c[0], c[1], c[2], c[3]) };
}

type Slab = {
  id: string;
  label: string;
  sub?: string | undefined;
  dashed: boolean;
  /** What the lesson says this is, when it says. */
  role?: Role | undefined;
  at: [number, number, number];
  /** The same point in world coordinates. Labels live outside the turned
   *  group, so they cannot inherit its rotation. */
  labelAt: [number, number, number];
  size: [number, number];
};

type Dash = { at: [number, number, number]; q: THREE.Quaternion; len: number };

type Wire3 = {
  key: string;
  from: string;
  to: string;
  dashed: boolean;
  /** What the lesson says this is, when it says. */
  role?: Role | undefined;
  label?: string | undefined;
  labelAt: [number, number, number];
  tube?: THREE.TubeGeometry | undefined;
  dashes: Dash[];
  pick: THREE.TubeGeometry;
  head: { at: [number, number, number]; q: THREE.Quaternion; size: number };
};

type Built = {
  slabs: Slab[];
  wires: Wire3[];
  board: { at: [number, number, number]; size: [number, number] };
  grid: Float32Array;
};

const UP_AXIS = new THREE.Vector3(0, 1, 0);

/** Keeps a mesh out of the pointer's way without hiding it. */
const noHit = () => null;

/** A point the figure must keep inside the frame. x and z are in the 2D
 *  renderer's page pixels, y is already in world units above the board. */
type Mark = { x: number; z: number; y: number };

/**
 * Scale and centre the board so the figure fills the frame.
 *
 * Worth doing from where the figure actually lands rather than from the
 * scene's declared extent, because the view is a perspective one over a
 * surface that recedes: the near edge of a deep figure is a third closer than
 * the far edge, so a flat estimate of where a card lands is wrong by enough
 * to push it off the side of the frame.
 *
 * So the real projection is used, and solved by iteration: measure where the
 * figure lands, slide it back to the middle, rescale it to fill the frame,
 * repeat. It settles in two or three passes.
 */
function fit(marks: Mark[]) {
  const px = RADIUS * CAM_Z[0];
  const py = TARGET_Y + RADIUS * CAM_Z[1];
  const pz = RADIUS * CAM_Z[2];

  let k = 0.03;
  let ox = marks.reduce((s, m) => s + m.x, 0) / marks.length;
  let oz = marks.reduce((s, m) => s + m.z, 0) / marks.length;

  const ndc = (m: Mark): [number, number] => {
    const w = place((m.x - ox) * k, m.y, (m.z - oz) * k);
    const rx = w[0] - px;
    const ry = w[1] - py;
    const rz = w[2] - pz;
    const d = -(rx * CAM_Z[0] + ry * CAM_Z[1] + rz * CAM_Z[2]);
    const sx = rx * CAM_X[0] + ry * CAM_X[1] + rz * CAM_X[2];
    const sy = rx * CAM_Y[0] + ry * CAM_Y[1] + rz * CAM_Y[2];
    return [sx / (d * HALF_FOV * ASPECT), sy / (d * HALF_FOV)];
  };

  for (let pass = 0; pass < 5; pass++) {
    let x0 = Infinity;
    let x1 = -Infinity;
    let y0 = Infinity;
    let y1 = -Infinity;
    for (const m of marks) {
      const [nx, ny] = ndc(m);
      x0 = Math.min(x0, nx);
      x1 = Math.max(x1, nx);
      y0 = Math.min(y0, ny);
      y1 = Math.max(y1, ny);
    }

    // Slide the figure across the board until its middle is the frame's. One
    // world unit of board moves the picture by a different amount in each
    // direction, so the two are measured rather than assumed.
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    const o: Mark = { x: ox, z: oz, y: 0 };
    const [bx, by] = ndc(o);
    const [ax, ay] = ndc({ x: ox + 1 / k, z: oz, y: 0 });
    const [zx, zy] = ndc({ x: ox, z: oz + 1 / k, y: 0 });
    const a = ax - bx;
    const b = zx - bx;
    const c = ay - by;
    const d = zy - by;
    const det = a * d - b * c;
    if (Math.abs(det) > 1e-9) {
      ox -= (-cx * d + b * cy) / det / k;
      oz -= (-a * cy + c * cx) / det / k;
    }

    x0 = Infinity;
    x1 = -Infinity;
    y0 = Infinity;
    y1 = -Infinity;
    for (const m of marks) {
      const [nx, ny] = ndc(m);
      x0 = Math.min(x0, nx);
      x1 = Math.max(x1, nx);
      y0 = Math.min(y0, ny);
      y1 = Math.max(y1, ny);
    }
    const over = Math.max((x1 - x0) / 2 / FILL_X, (y1 - y0) / 2 / FILL_Y);
    if (over > 1e-6) k /= over;
  }

  return { k, ox, oz };
}

function build(scene: FlowScene): Built {
  const [ex, ey] = scene.extent ?? [12, 6];
  const ux = (W - PAD) / ex;
  const uy = (H - PAD) / ey;
  const boxOf = (n: Node): Box => {
    const w = (n.w ?? 2.6) * ux;
    const h = 1.15 * uy;
    const x = PAD / 2 + n.x * ux;
    const y = PAD / 2 + n.y * uy;
    return { x, y, w, h, cx: x + w / 2, cy: y + h / 2 };
  };

  const boxes = new Map(scene.nodes.map((n) => [n.id, boxOf(n)]));
  const all = [...boxes.values()];
  const back = Math.min(...all.map((b) => b.y)) - LANE_GAP;
  const front = Math.max(...all.map((b) => b.y + b.h)) + LANE_GAP;

  const leaving = fanOut(scene.edges, boxes, "from");
  const arriving = fanOut(scene.edges, boxes, "to");
  const routed: { e: Edge; r: Wire }[] = [];
  scene.edges.forEach((e, i) => {
    const a = boxes.get(e.from);
    const b = boxes.get(e.to);
    if (!a || !b) return;
    const fan = { out: leaving.get(i) ?? 0, in: arriving.get(i) ?? 0 };
    routed.push({ e, r: route(a, b, back, front, fan) });
  });

  const marks: Mark[] = [];
  for (const b of all) {
    for (const y of [0, SLAB]) {
      marks.push({ x: b.x, z: b.y, y }, { x: b.x + b.w, z: b.y, y });
      marks.push({ x: b.x, z: b.y + b.h, y }, { x: b.x + b.w, z: b.y + b.h, y });
    }
    marks.push({ x: b.cx, z: b.cy, y: SLAB + 0.05 });
  }
  for (const { e, r } of routed) {
    for (const p of r.c) marks.push({ x: p.x, z: p.y, y: WIRE_Y });
    marks.push({ x: r.tip.x, z: r.tip.y, y: WIRE_Y });
    if (e.label !== undefined) marks.push({ x: r.label.x, z: r.label.y, y: WIRE_Y + 0.5 });
  }
  const { k, ox, oz } = fit(marks);

  const wx = (px: number) => (px - ox) * k;
  const wz = (py: number) => (py - oz) * k;
  const v3 = (p: Pt, y: number) => new THREE.Vector3(wx(p.x), y, wz(p.y));
  const world = (px: number, y: number, py: number) => place(wx(px), y, wz(py));

  const slabs: Slab[] = scene.nodes.map((n) => {
    const b = boxes.get(n.id) as Box;
    return {
      id: n.id,
      label: n.label,
      sub: n.sub,
      dashed: n.dashed === true,
      role: n.role,
      at: [wx(b.cx), SLAB / 2, wz(b.cy)],
      labelAt: world(b.cx, SLAB + 0.05, b.cy),
      size: [b.w * k, b.h * k],
    };
  });

  const wires: Wire3[] = routed.map(({ e, r }, i) => {
    const curve = new THREE.CubicBezierCurve3(
      v3(r.c[0], WIRE_Y),
      v3(r.c[1], WIRE_Y),
      v3(r.c[2], WIRE_Y),
      v3(r.c[3], WIRE_Y),
    );
    const dashes: Dash[] = [];
    if (e.dashed === true) {
      const len = curve.getLength();
      for (let s = 0; s + DASH * 0.6 < len; s += DASH + DASH_GAP) {
        const p = curve.getPointAt(s / len);
        const q = curve.getPointAt(Math.min((s + DASH) / len, 1));
        const seg = q.clone().sub(p);
        dashes.push({
          at: [(p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2],
          q: new THREE.Quaternion().setFromUnitVectors(UP_AXIS, seg.clone().normalize()),
          len: seg.length(),
        });
      }
    }
    const head = r.head * k;
    const dir = new THREE.Vector3(r.dir.x, 0, r.dir.y);
    return {
      key: `${e.from}>${e.to}>${i}`,
      from: e.from,
      to: e.to,
      dashed: e.dashed === true,
      role: e.role,
      label: e.label,
      labelAt: world(r.label.x, WIRE_Y + 0.5, r.label.y),
      tube: e.dashed === true ? undefined : new THREE.TubeGeometry(curve, 26, WIRE_R, 8, false),
      dashes,
      // A fat invisible sleeve, so a connector can be pointed at without
      // asking the reader to hit a line two pixels wide.
      pick: new THREE.TubeGeometry(curve, 18, 0.3, 5, false),
      head: {
        at: [wx(r.tip.x) - dir.x * head * 0.5, WIRE_Y, wz(r.tip.y) - dir.z * head * 0.5],
        q: new THREE.Quaternion().setFromUnitVectors(UP_AXIS, dir),
        size: head,
      },
    };
  });

  let fx0 = Infinity;
  let fx1 = -Infinity;
  let fz0 = Infinity;
  let fz1 = -Infinity;
  for (const s of slabs) {
    fx0 = Math.min(fx0, s.at[0] - s.size[0] / 2);
    fx1 = Math.max(fx1, s.at[0] + s.size[0] / 2);
    fz0 = Math.min(fz0, s.at[2] - s.size[1] / 2);
    fz1 = Math.max(fz1, s.at[2] + s.size[1] / 2);
  }
  // The board has to reach past the connectors too, or a loop routed behind
  // the pipeline runs off its back edge.
  for (const { r } of routed) {
    for (const p of r.c) {
      fx0 = Math.min(fx0, wx(p.x));
      fx1 = Math.max(fx1, wx(p.x));
      fz0 = Math.min(fz0, wz(p.y));
      fz1 = Math.max(fz1, wz(p.y));
    }
  }
  const fw = fx1 - fx0 + 2.4;
  const fd = fz1 - fz0 + 2.4;
  const fcx = (fx0 + fx1) / 2;
  const fcz = (fz0 + fz1) / 2;

  const cell = Math.max(fw, fd) / 15;
  const lines: number[] = [];
  for (let x = -fw / 2; x <= fw / 2 + 1e-6; x += cell) {
    lines.push(fcx + x, 0, fcz - fd / 2, fcx + x, 0, fcz + fd / 2);
  }
  for (let z = -fd / 2; z <= fd / 2 + 1e-6; z += cell) {
    lines.push(fcx - fw / 2, 0, fcz + z, fcx + fw / 2, 0, fcz + z);
  }

  return {
    slabs,
    wires,
    board: { at: [fcx, -0.014, fcz], size: [fw, fd] },
    grid: new Float32Array(lines),
  };
}

/** A label always carries the card's own colour behind it. Text in these
 *  figures lives in an overlay that geometry cannot occlude, so without a
 *  backing it lands on whatever happens to be in front of it. */
function plate(main: string, sub: string | undefined, dim: boolean) {
  return (
    <span
      className="inline-block rounded-[3px] px-[5px] py-[3px] text-center"
      style={{ backgroundColor: PLATE, opacity: dim ? 0.5 : 0.95 }}
    >
      <span className="block">{main}</span>
      {sub !== undefined && <span className="block pt-[3px] text-[10px] opacity-65">{sub}</span>}
    </span>
  );
}

/** What that plate measures on screen. The face is monospaced, so its width
 *  follows from the character count rather than needing to be read back. */
function plateSize(main: string, sub: string | undefined) {
  const w = Math.max(main.length * 6.65, (sub?.length ?? 0) * 6.05) + 12;
  return { w, h: sub === undefined ? 19 : 33 };
}

/**
 * Push apart any two labels that land on each other, every frame.
 *
 * Labels are HTML in an overlay, so nothing in the scene can hide one and two
 * that meet print through each other character by character. Worse, the
 * camera orbits: cards a comfortable distance apart in the opening pose can
 * project to within a few pixels from somewhere else, so this cannot be
 * resolved once when the figure is built.
 *
 * Crowded labels are moved vertically rather than sideways, because the one
 * thing a reader must not lose is which card a label belongs to, and the
 * cards are laid out along the horizontal. The nudge is capped for the same
 * reason: past about two line heights a label has stopped naming anything, so
 * the crowding is better left visible than hidden by a label that has
 * wandered off.
 */
function Spread({ labels, boxes }: { labels: Label[]; boxes: { w: number; h: number }[] }) {
  const { camera, size } = useThree();
  const v = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const n = labels.length;
    const sx: number[] = new Array(n);
    const sy: number[] = new Array(n);
    const on: boolean[] = new Array(n);

    for (let i = 0; i < n; i++) {
      const l = labels[i];
      const o = l?.offset;
      if (!l || !o) {
        on[i] = false;
        continue;
      }
      v.set(l.at[0], l.at[1], l.at[2]).project(camera);
      sx[i] = ((v.x + 1) / 2) * size.width;
      sy[i] = ((-v.y + 1) / 2) * size.height;
      on[i] = v.z <= 1;
      o[0] = 0;
      o[1] = 0;
    }

    for (let pass = 0; pass < 4; pass++) {
      for (let i = 0; i < n; i++) {
        if (!on[i]) continue;
        for (let j = i + 1; j < n; j++) {
          if (!on[j]) continue;
          const a = labels[i]?.offset;
          const bo = labels[j]?.offset;
          const bi = boxes[i];
          const bj = boxes[j];
          if (!a || !bo || !bi || !bj) continue;
          const dx = (sx[i] as number) + a[0] - ((sx[j] as number) + bo[0]);
          const dy = (sy[i] as number) + a[1] - ((sy[j] as number) + bo[1]);
          const needX = (bi.w + bj.w) / 2 + 3;
          const needY = (bi.h + bj.h) / 2 + 3;
          if (Math.abs(dx) >= needX || Math.abs(dy) >= needY) continue;
          const push = (needY - Math.abs(dy)) / 2 + 0.5;
          const up = dy <= 0 ? -1 : 1;
          a[1] += up * push;
          bo[1] -= up * push;
        }
      }
    }

    for (let i = 0; i < n; i++) {
      const o = labels[i]?.offset;
      if (o) o[1] = Math.max(-28, Math.min(28, o[1]));
    }
  });

  return null;
}

export function Flow3D({ scene }: { scene: FlowScene }) {
  const pal = usePalette();

  // Nothing here is tweened, and the reason is in the data rather than in the
  // effort: consecutive steps of a flow lesson are different graphs, with
  // different node ids and usually a different number of them. No card in one
  // step corresponds to a card in the next, so an interpolation between them
  // would be an invention. `useEased` snaps on a length change for exactly
  // this reason, and here it would snap every time.
  const b = useMemo(() => build(scene), [scene]);

  /** What the pointer is on: a card id, or an edge key. */
  const [hot, setHot] = useState<string | null>(null);

  const gridGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(b.grid, 3));
    return g;
  }, [b]);

  // One unit-height cylinder and one unit-height cone, stretched per instance,
  // so a dashed connector costs one geometry rather than one per dash.
  const dashGeo = useMemo(() => new THREE.CylinderGeometry(WIRE_R, WIRE_R, 1, 7), []);
  const headGeo = useMemo(() => new THREE.ConeGeometry(WIRE_R * 2.4, 1, 12), []);

  // Pointing at a card traces the card, the edges into and out of it and the
  // cards at their far ends. Stopping at the edges would light an arrow that
  // lands on something dimmed, which answers half the question.
  const lit = useMemo(() => {
    if (hot === null) return null;
    const nodes = new Set<string>();
    const edges = new Set<string>();
    for (const w of b.wires) {
      if (w.key === hot) {
        edges.add(w.key);
        nodes.add(w.from);
        nodes.add(w.to);
      }
    }
    if (edges.size === 0) {
      nodes.add(hot);
      for (const w of b.wires) {
        if (w.from === hot || w.to === hot) {
          edges.add(w.key);
          nodes.add(w.from);
          nodes.add(w.to);
        }
      }
    }
    return { nodes, edges };
  }, [b, hot]);

  const nodeDim = (id: string) => lit !== null && !lit.nodes.has(id);
  const edgeDim = (key: string) => lit !== null && !lit.edges.has(key);

  // Anchors, measured sizes and the nudge each label is carrying. These
  // outlive a hover: the nudges are written every frame by `Spread`, and
  // rebuilding them whenever the pointer moved would throw that away.
  const slots = useMemo(() => {
    const out: {
      at: [number, number, number];
      offset: [number, number];
      box: { w: number; h: number };
      edge?: string;
      node?: string;
      main: string;
      sub?: string | undefined;
      dashed: boolean;
    }[] = [];
    for (const w of b.wires) {
      if (w.label === undefined) continue;
      out.push({
        at: w.labelAt,
        offset: [0, 0],
        box: plateSize(w.label, undefined),
        edge: w.key,
        main: w.label,
        dashed: true,
      });
    }
    for (const s of b.slabs) {
      out.push({
        at: s.labelAt,
        offset: [0, 0],
        box: plateSize(s.label, s.sub),
        node: s.id,
        main: s.label,
        sub: s.sub,
        dashed: s.dashed,
      });
    }
    return out;
  }, [b]);

  const boxes = useMemo(() => slots.map((s) => s.box), [slots]);

  const labels = useMemo<Label[]>(
    () =>
      slots.map((s) => {
        const dim = s.edge !== undefined ? edgeDim(s.edge) : nodeDim(s.node as string);
        return {
          at: s.at,
          offset: s.offset,
          text: plate(s.main, s.sub, dim),
          muted: s.edge !== undefined || s.dashed || dim,
        };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [slots, lit],
  );

  const face = fade(C.neutral, 0.68);
  const over = (id: string) => (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    setHot(id);
  };
  const out = (id: string) => () => setHot((h) => (h === id ? null : h));

  return (
    <div className="relative">
      <Stage radius={RADIUS} target={[0, TARGET_Y, 0]} labels={labels}>
        <Spread labels={labels} boxes={boxes} />
        <group quaternion={BOARD}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={b.board.at}>
            <planeGeometry args={b.board.size} />
            <meshStandardMaterial color={pal.bg} roughness={0.95} metalness={0} />
          </mesh>
          <lineSegments geometry={gridGeo}>
            <lineBasicMaterial color={pal.dim} transparent opacity={0.13} />
          </lineSegments>

          {/* Connectors first and low, cards after and above: the same back to
            front order the 2D figure draws in. */}
          {b.wires.map((w) => {
            const dim = edgeDim(w.key);
            // A stated role wins. Without this the 2D flow figure reads a
            // leaked split in red and green and the 3D one reads it in two
            // shades of grey, so the same step teaches in one view only.
            const hue = w.role ? C[w.role] : w.dashed ? C.muted : C.subject;
            const colour = dim ? fade(hue, 0.6) : hue;
            return (
              <group key={w.key}>
                {/* The only part of a connector the pointer can hit: a sleeve
                    wide enough to aim at, where the line itself is two pixels
                    across. The visible pieces are excused from the raycast, or
                    crossing from a dash to the sleeve would read as leaving the
                    connector and the highlight would flicker. The sleeve is
                    hidden by writing no colour rather than by being
                    transparent, because a fully transparent surface is skipped
                    by the pointer along with everything else behind it. */}
                <mesh geometry={w.pick} onPointerOver={over(w.key)} onPointerOut={out(w.key)}>
                  <meshBasicMaterial colorWrite={false} depthWrite={false} />
                </mesh>
                {w.tube && (
                  <mesh geometry={w.tube} raycast={noHit}>
                    {solid(colour)}
                  </mesh>
                )}
                {w.dashes.map((d, i) => (
                  <mesh
                    key={i}
                    geometry={dashGeo}
                    position={d.at}
                    quaternion={d.q}
                    scale={[1, d.len, 1]}
                    raycast={noHit}
                  >
                    {solid(colour, { opacity: 0.9 })}
                  </mesh>
                ))}
                <mesh
                  geometry={headGeo}
                  position={w.head.at}
                  quaternion={w.head.q}
                  scale={[1, w.head.size, 1]}
                  raycast={noHit}
                >
                  {solid(colour)}
                </mesh>
              </group>
            );
          })}

          {/* A dashed card is a step that did not happen, or a stand-in for one.
            It keeps its footprint and loses its substance. */}
          {b.slabs.map((s) => {
            const dim = nodeDim(s.id);
            const base = s.role ? C[s.role] : s.dashed ? fade(C.neutral, 0.86) : face;
            return (
              <mesh key={s.id} position={s.at} onPointerOver={over(s.id)} onPointerOut={out(s.id)}>
                <boxGeometry args={[s.size[0], SLAB, s.size[1]]} />
                {solid(dim ? fade(base, 0.45) : base, {
                  opacity: s.dashed && !s.role ? 0.6 : dim ? 0.75 : 1,
                })}
              </mesh>
            );
          })}
        </group>
      </Stage>

      <div className="fig-label pointer-events-none absolute bottom-0 left-0 opacity-55">
        drag to turn · point at a card to trace its path
      </div>
    </div>
  );
}
