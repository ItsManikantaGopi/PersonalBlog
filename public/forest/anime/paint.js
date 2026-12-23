/* The paint box: a colour script for the day, painted trees and rock, storm clouds and beasts.
   Backgrounds are painted, figures are inked: hard two-tone shadow, one bold contour. */
const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mixn = (a, b, k) => a + (b - a) * clamp(k);
const rnd = (n) => {
  const s = Math.sin(n * 127.1 + 31.7) * 43758.5453;
  return s - Math.floor(s);
};
const arr = (h) =>
  typeof h != "string"
    ? h
    : h.length == 4
      ? [1, 2, 3].map((i) => parseInt(h[i] + h[i], 16))
      : [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, k) => {
  a = arr(a);
  b = arr(b);
  return a.map((v, i) => mixn(v, b[i], k));
};
const rgb = (c, a) => {
  c = arr(c);
  return a == null ? `rgb(${c.map(Math.round).join()})` : `rgba(${c.map(Math.round).join()},${a})`;
};
/* how much finer than its nominal size each painting is made; set from the screen in forest.js */
let FINE = 1;
const fine = (w, h, k = 1) => {
  const c = cnv(w * FINE * k, h * FINE * k),
    x = c.getContext("2d");
  x.scale(FINE * k, FINE * k);
  return [c, x];
};
const cnv = (w, h) => {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
};
let t = 0;

/* ---------- colour script: one day, from first light to camp fire. at = which stop ---------- */
const DAY = [
  {
    at: 0,
    top: "#23155e",
    mid: "#e0405c",
    low: "#ffc45a",
    fog: "#e8697a",
    grass: "#27734f",
    lit: "#e8c04a",
    deep: "#10294a",
    path: "#e0a070",
    pathd: "#6a3a58",
    cloud: "#ffb48a",
    cloudd: "#7a2a6a",
    hill: "#8a3570",
    sun: "#fff3bd",
    sx: 0.6,
    sy: 0.84,
    sr: 104,
    ray: 0.5,
    star: 0.35,
    amb: "#ffc9a0",
    ak: 0.16,
  },
  {
    at: 2.6,
    top: "#0838b0",
    mid: "#1c9cf5",
    low: "#b8f6ff",
    fog: "#74d0ee",
    grass: "#1fa862",
    lit: "#c0f04a",
    deep: "#0a4a5a",
    path: "#ecc890",
    pathd: "#8a5a50",
    cloud: "#ffffff",
    cloudd: "#4a80d0",
    hill: "#2f78c8",
    sun: "#ffffff",
    sx: 0.74,
    sy: 0.26,
    sr: 40,
    ray: 0.5,
    star: 0,
    amb: "#ffffff",
    ak: 0,
  },
  {
    at: 5.6,
    top: "#032436",
    mid: "#0a7c86",
    low: "#8affc8",
    fog: "#35b0a0",
    grass: "#13805c",
    lit: "#7cf58c",
    deep: "#07343f",
    path: "#b8d0a0",
    pathd: "#3f6a62",
    cloud: "#b8ffe8",
    cloudd: "#0a4f64",
    hill: "#0f6f78",
    sun: "#eafff4",
    sx: 0.66,
    sy: 0.4,
    sr: 52,
    ray: 0.5,
    star: 0,
    amb: "#c8ffe8",
    ak: 0.12,
  },
  {
    at: 8,
    top: "#3a0c4a",
    mid: "#f0442e",
    low: "#ffd23e",
    fog: "#f5813f",
    grass: "#8a5a2c",
    lit: "#ffc93e",
    deep: "#4a1c3a",
    path: "#f8b868",
    pathd: "#8a3c40",
    cloud: "#ffd98a",
    cloudd: "#b02a4a",
    hill: "#a83048",
    sun: "#fff6c0",
    sx: 0.62,
    sy: 0.78,
    sr: 128,
    ray: 0.6,
    star: 0,
    amb: "#ffc080",
    ak: 0.16,
  },
  {
    at: 9.7,
    top: "#12021c",
    mid: "#8c0c34",
    low: "#ff5a30",
    fog: "#c02c48",
    grass: "#5a2444",
    lit: "#ff6a4a",
    deep: "#260a2a",
    path: "#c8707a",
    pathd: "#501a3c",
    cloud: "#ff7a62",
    cloudd: "#4a0830",
    hill: "#6a1038",
    sun: "#ff3a34",
    sx: 0.52,
    sy: 0.72,
    sr: 190,
    ray: 0.2,
    star: 0.3,
    amb: "#ff9aa0",
    ak: 0.18,
  },
  {
    at: 11,
    top: "#0a0428",
    mid: "#4a18a8",
    low: "#e05cff",
    fog: "#7a3ad0",
    grass: "#2a3a86",
    lit: "#5cc8f0",
    deep: "#160e46",
    path: "#a890e0",
    pathd: "#3c2a7a",
    cloud: "#d08cff",
    cloudd: "#2a0f6a",
    hill: "#3c1a90",
    sun: "#f4e8ff",
    sx: 0.66,
    sy: 0.44,
    sr: 74,
    ray: 0.2,
    star: 0.9,
    amb: "#b8a0ff",
    ak: 0.2,
  },
  {
    at: 12.6,
    top: "#02030f",
    mid: "#0a2468",
    low: "#22c0e0",
    fog: "#1f78b8",
    grass: "#0f5a6a",
    lit: "#46e0c0",
    deep: "#061a3a",
    path: "#90b8d0",
    pathd: "#26446e",
    cloud: "#5aa0e8",
    cloudd: "#0c2360",
    hill: "#123a80",
    sun: "#fbfaea",
    sx: 0.66,
    sy: 0.5,
    sr: 150,
    ray: 0.1,
    star: 1,
    amb: "#90b0ff",
    ak: 0.2,
  },
];
const HEXES = [
    "top",
    "mid",
    "low",
    "fog",
    "grass",
    "lit",
    "deep",
    "path",
    "pathd",
    "cloud",
    "cloudd",
    "hill",
    "sun",
    "amb",
  ],
  NUMS = ["sx", "sy", "sr", "ray", "star", "ak"];
function light(si) {
  let i = 0;
  while (i < DAY.length - 2 && DAY[i + 1].at < si) i++;
  const a = DAY[i],
    b = DAY[i + 1],
    k = clamp((si - a.at) / (b.at - a.at)),
    o = {};
  for (const n of HEXES) o[n] = mix(a[n], b[n], k);
  for (const n of NUMS) o[n] = mixn(a[n], b[n], k);
  return o;
}
const shadeBy = (c, L) => {
  c = arr(c);
  return c.map((v, i) => mixn(v, (v * L.amb[i]) / 255, L.ak));
};

/* A canvas whose plain #colours are washed with the light of the moment, so houses, people
   and animals all sit in the same evening. */
const wash = { on: false, L: null, memo: new Map() };
function washable(ctx) {
  for (const p of ["fillStyle", "strokeStyle"]) {
    const d = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, p);
    Object.defineProperty(ctx, p, {
      configurable: true,
      get() {
        return d.get.call(this);
      },
      set(v) {
        if (wash.on && typeof v == "string" && v[0] == "#" && v.length < 8) {
          let m = wash.memo.get(v);
          if (!m) wash.memo.set(v, (m = rgb(shadeBy(wash.map ? wash.map(v) : v, wash.L))));
          v = m;
        }
        d.set.call(this, v);
      },
    });
  }
  return ctx;
}

/* ---------- foliage: deepest shade, blue bounce, body, sunlit, sparkle ---------- */
const LEAF = {
  blossom: ["#5c1450", "#6a2a8a", "#d83a7c", "#ff7fae", "#ffe0ea"],
  spring: ["#0c4a4c", "#14507e", "#1f9a5a", "#7fdc3e", "#f0ff8a"],
  summer: ["#073a3c", "#0d3f6a", "#127a50", "#3ec04c", "#c6f55a"],
  teal: ["#062f44", "#143a80", "#0e7476", "#2cc8a4", "#b8ffd8"],
  gold: ["#6a2224", "#7a2050", "#d8762a", "#ffb42e", "#fff08a"],
  maple: ["#4c0c2c", "#4a1460", "#c4282e", "#ff5a34", "#ffc45a"],
  plum: ["#1f1050", "#141a6a", "#5a2cae", "#a45cf0", "#f4b8ff"],
  night: ["#041a38", "#0c1656", "#0c4668", "#1f94a4", "#96ffe4"],
};
/* which trees grow where along the trail */
const GROVE = [
  ["blossom", "spring", "blossom", "spring"],
  ["blossom", "spring", "blossom", "spring"],
  ["spring", "blossom", "summer", "spring"],
  ["spring", "summer", "spring", "teal"],
  ["summer", "spring", "teal", "summer"],
  ["summer", "teal", "summer", "spring"],
  ["teal", "summer", "teal", "gold"],
  ["summer", "gold", "teal", "gold"],
  ["gold", "maple", "gold", "summer"],
  ["maple", "gold", "maple", "plum"],
  ["maple", "plum", "gold", "plum"],
  ["plum", "night", "plum", "teal"],
  ["night", "teal", "plum", "night"],
  ["night", "teal", "night", "plum"],
  ["night", "teal", "night", "plum"],
];

/* a leaf is a blade: two curves and a point */
function dab(c, x, y, s, a, col) {
  const u = Math.cos(a) * s * 1.25,
    v = Math.sin(a) * s * 1.25,
    k = 0.62;
  c.beginPath();
  c.moveTo(x - u, y - v);
  c.quadraticCurveTo(x - v * k, y + u * k, x + u, y + v);
  c.quadraticCurveTo(x + v * k, y - u * k, x - u, y - v);
  c.fillStyle = col;
  c.fill();
}
/* one volume of leaves, lit from the upper left */
function clump(c, x, y, r, col, seed, s = 6.5, sun = 1) {
  if (wash.map) s *= 1.4;
  const R = (i) => rnd(seed * 13.7 + i * 1.31),
    bump = (a) => 0.9 + 0.13 * Math.sin(a * 3 + seed * 2.1) + 0.09 * Math.sin(a * 5 + seed);
  /* leaves hang down and to the right, with a little disorder */
  const ring = (n, ox, oy, lo, hi, tone, sz, k, sq = 1) => {
    for (let i = 0; i < n; i++) {
      const a = R(i + k) * 6.283,
        d = (Math.sqrt(R(i + k + 400)) * (hi - lo) + lo) * bump(a);
      dab(
        c,
        x + ox * r + Math.cos(a) * d * r,
        y + oy * r + Math.sin(a) * d * r * sq,
        sz * (0.65 + R(i + k + 800) * 0.75),
        0.5 + (R(i + k + 900) - 0.5) * 1.7,
        tone,
      );
    }
  };
  c.beginPath();
  for (let i = 0; i <= 26; i++) {
    const a = (i / 26) * 6.283,
      d = r * 0.88 * bump(a);
    c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
  }
  c.fillStyle = col[0];
  c.fill();
  const n = (r * r) / (s * s);
  ring(Math.round((r / s) * 7), 0, 0, 0.84, 1.1, col[0], s, 0);
  ring(Math.round(n * 0.2), 0.2, 0.3, 0, 0.62, col[1], s, 50);
  ring(Math.round(n * (0.5 + 0.45 * sun)), -0.12, -0.14, 0, 0.84, col[2], s, 100);
  /* sunlight falls in a few broken patches on the shoulder, never a neat bullseye */
  for (let j = 0; j < 4; j++) {
    const a = 3.5 + (R(j + 70) - 0.5) * 2.1,
      d = 0.3 + R(j + 75) * 0.38,
      px = Math.cos(a) * d,
      py = Math.sin(a) * d;
    ring(
      Math.round(n * 0.22 * sun * (0.6 + R(j) * 0.8)),
      px,
      py,
      0,
      0.4,
      col[3],
      s,
      200 + j * 40,
      0.62,
    );
    if (j < 3)
      ring(
        Math.round(n * 0.05 * sun),
        px - 0.06,
        py - 0.1,
        0,
        0.2,
        col[4],
        s * 0.75,
        420 + j * 30,
        0.6,
      );
  }
  ring(Math.round((r / s) * 1.5), -0.05, -0.05, 1.0, 1.24, col[2], s * 0.7, 350);
}
/* how much sun a clump gets from its place in the crown */
const lit3 = (x, y, w, h) => clamp(1.12 - (x / w) * 0.62 - (y / h) * 0.5, 0.22, 1);
function bark(c, pts, w1, w2, tones, seed) {
  /* a limb along a curve, in rough strokes */
  const [a, b, d, e] = pts,
    at = (k) => {
      const u = 1 - k;
      return [
        u * u * u * a[0] + 3 * u * u * k * b[0] + 3 * u * k * k * d[0] + k * k * k * e[0],
        u * u * u * a[1] + 3 * u * u * k * b[1] + 3 * u * k * k * d[1] + k * k * k * e[1],
      ];
    };
  c.lineCap = "round";
  for (const [tone, off, sc] of [
    [tones[0], 0, 1],
    [tones[1], -0.12, 0.7],
    [tones[2], -0.27, 0.24],
  ])
    for (let i = 0; i < 16; i++) {
      const p = at(i / 16),
        q = at((i + 1.15) / 16),
        w = mixn(w1, w2, i / 16);
      c.beginPath();
      c.moveTo(p[0] + w * off, p[1]);
      c.lineTo(q[0] + w * off, q[1]);
      c.strokeStyle = tone;
      c.lineWidth = Math.max(1, w * sc * (sc < 0.5 ? 0.5 + rnd(seed + i) * 0.9 : 1));
      c.stroke();
    }
}
const WOOD = ["#2a1730", "#5a3344", "#c07a5a"];

const SIZE = {
  oak: [520, 600],
  tall: [420, 760],
  pine: [380, 640],
  bush: [360, 230],
  giant: [680, 1180],
  rock: [340, 260],
  spire: [360, 760],
  twist: [520, 640],
};
function paintTree(kind, set, seed, L) {
  const [w, h] = SIZE[kind],
    [cv, c] = fine(w, h),
    tn = (x) => rgb(shadeBy(wash.map ? wash.map(x) : x, L)),
    col = (LEAF[set] || LEAF.night).map(tn),
    wd = WOOD.map(tn),
    R = (i) => rnd(seed * 31 + i * 2.7);
  if (kind == "rock" || kind == "spire") {
    /* broken stone: lit face, dark face, cracks */
    const st = ["#1d1836", "#3c3560", "#8478ae", "#d0c0e4"].map(tn),
      n = kind == "rock" ? 3 : 4,
      X = kind == "rock" ? [90, 250, 175] : [70, 300, 130, 215],
      Hh = kind == "rock" ? [120, 100, 215] : [210, 170, 500, 720],
      Ww = kind == "rock" ? [86, 84, 120] : [70, 62, 96, 104];
    for (let i = 0; i < n; i++) {
      const x = X[i] + (R(i) - 0.5) * 20,
        H = Hh[i] * (0.86 + R(i + 5) * 0.14),
        W2 = Ww[i],
        tp = x + (R(i + 9) - 0.5) * W2 * 0.7,
        L1 = [x - W2, h],
        L2 = [x - W2 * 0.82, h - H * 0.42],
        L3 = [x - W2 * 0.5, h - H * 0.72],
        T1 = [tp - W2 * 0.16, h - H],
        T2 = [tp + W2 * 0.2, h - H * 0.95],
        R3 = [x + W2 * 0.56, h - H * 0.62],
        R2 = [x + W2 * 0.84, h - H * 0.3],
        R1 = [x + W2, h],
        m1 = [x + W2 * 0.06, h - H * 0.66],
        m2 = [x - W2 * 0.12, h - H * 0.32],
        m3 = [x + W2 * 0.14, h];
      const f = (p, k) => {
        c.beginPath();
        p.forEach((q, j) => (j ? c.lineTo(...q) : c.moveTo(...q)));
        c.closePath();
        c.fillStyle = k;
        c.fill();
      };
      f([L1, L2, L3, T1, T2, R3, R2, R1], st[1]);
      f([L1, L2, L3, T1, m1, m2, [x - W2 * 0.4, h]], st[2]);
      f([L2, L3, T1, [tp - W2 * 0.04, h - H * 0.84], [x - W2 * 0.4, h - H * 0.56]], st[3]);
      f([T2, R3, R2, R1, m3, [x + W2 * 0.4, h - H * 0.3], [x + W2 * 0.26, h - H * 0.6]], st[0]);
      c.strokeStyle = st[0];
      c.lineWidth = 3;
      c.lineJoin = "miter";
      for (let j = 0; j < 5; j++) {
        const a = x + (R(i * 7 + j) - 0.6) * W2 * 1.1,
          b = h - H * (0.12 + R(i * 9 + j) * 0.6);
        c.beginPath();
        c.moveTo(a, b);
        c.lineTo(a + 9 - R(j) * 16, b + 16);
        c.lineTo(a - 3 + R(j + 3) * 12, b + 36 + R(j) * 20);
        c.stroke();
      }
    }
  } else if (kind == "twist") {
    /* a dead tree, all elbows */
    const m = w / 2,
      br = (x, y, a, l, q, k) => {
        if (k > 5 || l < 14) return;
        const e = a + (R(k * 13 + x) - 0.5) * 0.9,
          x1 = x + Math.cos(a) * l * 0.5,
          y1 = y + Math.sin(a) * l * 0.5,
          x2 = x1 + Math.cos(e) * l * 0.5,
          y2 = y1 + Math.sin(e) * l * 0.5;
        if (x2 < 16 || x2 > w - 16 || y2 < 16) return;
        bark(
          c,
          [
            [x, y],
            [x1, y1],
            [x1, y1],
            [x2, y2],
          ],
          q,
          q * 0.62,
          wd,
          x + k,
        );
        br(x2, y2, e - 0.35 - R(k + x) * 0.5, l * 0.74, q * 0.6, k + 1);
        br(x2, y2, e + 0.3 + R(k + y) * 0.55, l * 0.7, q * 0.56, k + 1);
        if (R(x + y) > 0.5) br(x1, y1, a + (R(x) > 0.5 ? 1 : -1) * 1.1, l * 0.5, q * 0.4, k + 2);
      };
    br(m, h, -1.62 + (seed % 2) * 0.16, 230, 46, 0);
    for (const s of [-1, 1]) {
      c.beginPath();
      c.moveTo(m + s * 14, h - 60);
      c.lineTo(m + s * 66, h);
      c.lineTo(m, h);
      c.fillStyle = wd[s < 0 ? 1 : 0];
      c.fill();
    }
  } else if (kind == "oak") {
    const m = w / 2,
      lean = (R(1) - 0.5) * 46;
    bark(
      c,
      [
        [m, h],
        [m - 14, h - 120],
        [m + lean, h - 170],
        [m + lean * 0.6, h - 330],
      ],
      46,
      24,
      wd,
      seed,
    );
    for (const s of [-1, 1]) {
      bark(
        c,
        [
          [m + lean * 0.5, h - 170],
          [m + s * 40, h - 230],
          [m + s * 90, h - 250],
          [m + s * 130, h - 330],
        ],
        20,
        8,
        wd,
        seed + s,
      );
      c.beginPath();
      c.moveTo(m + s * 16, h - 40);
      c.quadraticCurveTo(m + s * 34, h - 8, m + s * 62, h);
      c.lineTo(m, h);
      c.fillStyle = wd[s < 0 ? 1 : 0];
      c.fill();
    }
    const cl = [
      [10, 104, 66],
      [-70, 116, 60],
      [84, 124, 62],
      [-20, 150, 92],
      [-136, 168, 58],
      [140, 180, 60],
      [62, 182, 82],
      [-92, 200, 80],
      [-186, 232, 46],
      [186, 244, 46],
      [124, 238, 64],
      [-6, 236, 86],
      [-146, 262, 60],
      [66, 278, 68],
      [-70, 288, 72],
      [150, 296, 48],
      [-124, 322, 44],
      [14, 322, 52],
      [98, 334, 42],
    ];
    cl.forEach((o, i) =>
      clump(
        c,
        m + o[0] + (R(i + 3) - 0.5) * 26,
        o[1] + (R(i + 20) - 0.5) * 20,
        o[2] * (0.88 + R(i + 40) * 0.24),
        col,
        seed * 7 + i,
        6.5,
        lit3(o[0] + 190, o[1] - 80, 400, 300),
      ),
    );
  } else if (kind == "tall") {
    const m = w / 2;
    bark(
      c,
      [
        [m, h],
        [m + 10, h - 200],
        [m - 16, h - 380],
        [m + 4, h - 620],
      ],
      34,
      13,
      wd,
      seed,
    );
    for (let i = 0; i < 5; i++) {
      const s = i % 2 ? 1 : -1,
        y = h - 270 - i * 74;
      bark(
        c,
        [
          [m, y],
          [m + s * 30, y - 26],
          [m + s * 62, y - 34],
          [m + s * (96 - i * 8), y - 60],
        ],
        12,
        5,
        wd,
        seed + i,
      );
    }
    const cl = [
      [4, 74, 46],
      [-34, 118, 56],
      [44, 130, 54],
      [-78, 178, 48],
      [6, 184, 66],
      [82, 200, 50],
      [-50, 238, 62],
      [54, 262, 62],
      [-112, 270, 42],
      [116, 292, 40],
      [-8, 312, 64],
      [-80, 336, 52],
      [82, 350, 50],
      [-28, 388, 46],
      [42, 402, 42],
    ];
    cl.forEach((o, i) =>
      clump(
        c,
        m + o[0] + (R(i + 3) - 0.5) * 24,
        o[1] + (R(i + 20) - 0.5) * 18,
        o[2] * (0.88 + R(i + 40) * 0.24),
        col,
        seed * 5 + i,
        6,
        lit3(o[0] + 120, o[1] - 60, 250, 380),
      ),
    );
  } else if (kind == "pine") {
    const m = w / 2;
    bark(
      c,
      [
        [m, h],
        [m, h - 100],
        [m, h - 200],
        [m, 60],
      ],
      26,
      5,
      wd,
      seed,
    );
    for (let i = 0; i < 11; i++) {
      const y = h - 92 - i * 46,
        hw = (158 - i * 13.2) * (0.94 + R(i) * 0.14);
      for (const [tone, sc, dy, n] of [
        [col[0], 1, 0, 40],
        [col[1], 0.8, 8, 9],
        [col[2], 0.9, -9, 32],
        [col[3], 0.74, -18, 17],
        [col[4], 0.56, -24, 5],
      ])
        for (let j = 0; j < n; j++) {
          const u = R(i * 50 + j + n * 7) * 2 - 1,
            v = tone == col[3] || tone == col[4] ? u - 0.25 : u,
            X = v * hw * sc,
            k = Math.abs(v);
          dab(
            c,
            m + X,
            y + dy + k * k * 34 - (1 - k) * 34 + R(j + i * 9) * 12,
            13 - i * 0.5,
            (v < 0 ? -1 : 1) * -0.5 + (v < 0 ? Math.PI : 0) + v * 0.25,
            tone,
          );
        }
    }
    clump(c, m, 62, 20, col, seed, 5);
  } else if (kind == "bush") {
    [
      [90, 150, 56],
      [262, 152, 54],
      [176, 112, 70],
      [130, 172, 48],
      [222, 176, 50],
      [50, 186, 34],
      [312, 188, 32],
    ].forEach((o, i) =>
      clump(c, o[0], o[1], o[2], col, seed * 3 + i, 6, lit3(o[0] - 40, o[1] - 90, 300, 130)),
    );
    if (seed % 2)
      for (let i = 0; i < 26; i++) {
        const x = 46 + R(i) * 268,
          y = 76 + R(i + 60) * 120,
          f = tn(["#fff6fb", "#ffd3e4", "#ffe58a"][i % 3]);
        for (let k = 0; k < 5; k++)
          dab(c, x + Math.cos(k * 1.257) * 4.4, y + Math.sin(k * 1.257) * 4.4, 3.8, k * 1.257, f);
        dab(c, x, y, 2.3, 0, tn("#f2a03c"));
      }
  } else {
    /* a grandfather tree: rooted wide, crowned like a cloud */
    c.translate(60, 0);
    const g = c.createLinearGradient(130, 0, 430, 0);
    g.addColorStop(0, wd[2]);
    g.addColorStop(0.22, wd[1]);
    g.addColorStop(0.62, wd[0]);
    g.addColorStop(1, tn("#1c0f28"));
    c.beginPath();
    c.moveTo(24, h);
    c.bezierCurveTo(150, h - 50, 172, h - 170, 186, h - 330);
    c.lineTo(222, 240);
    c.lineTo(350, 240);
    c.bezierCurveTo(362, h - 500, 376, h - 300, 402, h - 190);
    c.bezierCurveTo(424, h - 70, 470, h - 26, 548, h);
    c.closePath();
    c.fillStyle = g;
    c.fill();
    c.save();
    c.clip();
    for (let i = 0; i < 90; i++) {
      const x = 60 + R(i) * 440,
        y = 220 + R(i + 100) * (h - 220),
        l = 40 + R(i + 200) * 90;
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(
        x + (R(i + 300) - 0.5) * 26,
        y + l / 2,
        x + (R(i + 400) - 0.5) * 14,
        y + l,
      );
      c.strokeStyle = [wd[0], wd[1], tn("#1c0f28"), wd[2]][i % (x < 300 ? 4 : 3)];
      c.lineWidth = 3 + R(i + 500) * 8;
      c.globalAlpha = 0.5;
      c.stroke();
    }
    c.globalAlpha = 1;
    for (let i = 0; i < 130; i++) {
      const k = R(i + 9),
        x = 60 + k * 170 + R(i) * 60,
        y = h - 14 - R(i + 77) * 330 * (1 - k * 0.4);
      dab(c, x, y, 5 + R(i + 3) * 5, R(i) * 3, tn(["#4d9a52", "#8cc653", "#357a50"][i % 3]));
    }
    c.restore();
    for (const s of [-1, 1])
      for (let j = 0; j < 2; j++) {
        const y = 470 + j * 150 + R(j + s) * 50,
          X = 285 + s * (200 - j * 30);
        bark(
          c,
          [
            [285 + s * 60, y],
            [285 + s * 110, y - 20],
            [285 + s * 150, y - 50],
            [X, y - 80],
          ],
          28,
          9,
          wd,
          seed + j,
        );
        clump(c, X + s * 14, y - 88, 56, col, seed + j * 5 + s, 7, lit3(X, 100, 560, 400));
        clump(c, X - s * 34, y - 112, 48, col, seed + j * 9 + s, 7, lit3(X, 60, 560, 400));
      }
    [
      [280, 70, 62],
      [180, 104, 70],
      [386, 108, 68],
      [286, 150, 96],
      [96, 176, 72],
      [474, 184, 70],
      [190, 216, 92],
      [390, 222, 90],
      [40, 262, 64],
      [528, 270, 62],
      [288, 262, 92],
      [118, 306, 78],
      [456, 314, 76],
      [216, 346, 74],
      [360, 352, 72],
      [50, 348, 50],
      [520, 356, 48],
      [286, 400, 58],
    ].forEach((o, i) =>
      clump(c, o[0], o[1], o[2], col, seed * 11 + i, 7.5, lit3(o[0] + 20, o[1] - 50, 600, 420)),
    );
  }
  return cv;
}

/* the ink line around a painting */
function contour(src, r) {
  const w = src.width,
    h = src.height,
    k = cnv(w, h),
    x = k.getContext("2d"),
    o = cnv(w, h),
    y = o.getContext("2d");
  x.drawImage(src, 0, 0);
  x.globalCompositeOperation = "source-in";
  x.fillStyle = INK;
  x.fillRect(0, 0, w, h);
  for (let i = 0; i < 8; i++) y.drawImage(k, Math.cos(i * 0.7854) * r, Math.sin(i * 0.7854) * r);
  y.drawImage(src, 0, 0);
  return o;
}

/* Painted once per grove, then thinned with haze for the distance. */
const HAZE = [0, 0.2, 0.4, 0.58, 0.74],
  SCALE = [1, 0.72, 0.5, 0.32, 0.2],
  store = new Map(),
  queue = [];
function haze(src, k, fog, sc) {
  const c = cnv(src.width * sc, src.height * sc),
    x = c.getContext("2d");
  x.drawImage(src, 0, 0, c.width, c.height);
  if (k) {
    x.globalCompositeOperation = "source-atop";
    x.fillStyle = rgb(fog, k);
    x.fillRect(0, 0, c.width, c.height);
  }
  return c;
}
function make(key, kind, set, seed, zone) {
  const L = light(Math.max(0, zone - 0.4)),
    a = contour(paintTree(kind, set, seed, L), 3.4 * FINE);
  store.set(key, { zone, lv: HAZE.map((k, i) => haze(a, k, L.fog, SCALE[i])) });
}
function treeSprite(w, lv) {
  let s = store.get(w.key);
  if (s) return s.lv[lv];
  if (!queue.some((q) => q[0] == w.key)) queue.push([w.key, w.kind, w.set, w.seed, w.zone]);
  return null;
}
/* paint a little in the quiet moments, nearest first; forget groves far behind or ahead */
function paintAhead(budget, zone) {
  const t0 = performance.now();
  while (queue.length && performance.now() - t0 < budget) {
    queue.sort((a, b) => Math.abs(a[4] - zone) - Math.abs(b[4] - zone));
    const q = queue.shift();
    if (!store.has(q[0])) make(...q);
  }
  if (store.size > 40)
    for (const [k, v] of store) if (v.zone < zone - 3 || v.zone > zone + 4) store.delete(k);
}

/* ---------- clouds, far woods, flowers ---------- */
const bits = new Map(),
  bit = (key, fn) => {
    let b = bits.get(key);
    if (!b) {
      b = fn();
      bits.set(key, b);
      if (bits.size > 90) bits.delete(bits.keys().next().value);
    }
    return b;
  };
/* a heaped summer cloud: shade first, light on the shoulders */
const cloud = (seed, zone) =>
  bit("c" + seed + "_" + zone, () => {
    const w = 900,
      h = 380,
      [cv, c] = fine(w, h),
      L = light(zone),
      hi = rgb(L.cloud),
      md = rgb(mix(L.cloud, L.cloudd, 0.4)),
      lo = rgb(L.cloudd),
      R = (i) => rnd(seed * 17 + i * 3.1);
    /* three hard steps of light over one heap of great round shoulders */
    const top = (x) => {
        const u = x / w;
        return (
          Math.sin(u * Math.PI) ** 0.7 *
          (150 + 90 * Math.sin(u * 7 + seed * 2) + 40 * Math.sin(u * 13 + seed))
        );
      },
      B = [];
    for (let i = 0; i < 46; i++) {
      const x = 70 + R(i) * (w - 140),
        H = Math.max(20, top(x));
      B.push([
        x,
        h - 70 - R(i + 500) ** 0.55 * H * 0.86,
        (26 + (50 * H) / 280) * (0.7 + R(i + 900) * 0.55),
      ]);
    }
    B.sort((a, b) => a[1] - b[1]);
    const lay = (f, dx, dy, k, lim = 0) => {
      c.fillStyle = f;
      for (const [x, y, r] of B)
        if (!lim || y < h - 60 - lim * top(x)) {
          c.beginPath();
          c.arc(x + dx * r, y + dy * r, r * k, 0, 6.283);
          c.fill();
        }
    };
    lay(lo, 0, 0, 1);
    c.globalCompositeOperation = "source-atop";
    lay(md, -0.2, -0.26, 0.92);
    lay(hi, -0.32, -0.42, 0.78, 0.22);
    if (!wash.map) lay(rgb(mix(L.cloud, "#ffffff", 0.45)), -0.5, -0.62, 0.46, 0.55);
    c.globalCompositeOperation = "destination-out";
    const g = c.createLinearGradient(0, h - 120, 0, h - 26);
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(1, "rgba(0,0,0,1)");
    c.fillStyle = g;
    c.fillRect(0, h - 120, w, 120);
    return wash.map ? contour(cv, 2 * FINE) : cv;
  });
const woods = (zone, row) =>
  bit("w" + zone + "_" + row, () => {
    const w = 1500,
      h = 210,
      [cv, c] = fine(w, h, 0.8),
      L = light(Math.max(0, zone - 0.3)),
      k = row ? 0.52 : 0.74,
      sets = GROVE[clamp(zone + 1, 0, 14)];
    for (let i = 0; i < 58; i++) {
      const x = i * 27,
        r = 34 + rnd(i + row * 80 + zone) * 34,
        col = LEAF[sets[Math.floor(rnd(i * 3 + row) * 4)]].map((v) =>
          rgb(mix(shadeBy(v, L), L.fog, k)),
        );
      for (const X of [x, x - w, x + w])
        if (X > -90 && X < w + 90) clump(c, X, h - 34 - r * 0.8 - rnd(i + 5) * 36, r, col, i, 7);
    }
    c.fillStyle = rgb(mix(L.deep, L.fog, k));
    c.fillRect(0, h - 50, w, 50);
    return cv;
  });
const tuft = (seed, zone) =>
  bit("g" + seed + "_" + zone, () => {
    const w = 150,
      h = 120,
      [cv, c] = fine(w, h, 1.5),
      L = light(zone),
      R = (i) => rnd(seed * 23 + i * 1.7),
      cols = (wash.map ? NIGHT.blades : [L.deep, L.deep, L.grass, L.grass, L.lit]).map((v) =>
        rgb(v),
      );
    c.lineCap = "round";
    for (let i = 0; i < 26; i++) {
      const x = 34 + R(i) * 82,
        H = 34 + R(i + 40) * 62,
        b = (x - 75) * 0.6 + 10 + (R(i + 80) - 0.5) * 26,
        q = 5.4 - i * 0.06;
      c.beginPath();
      c.moveTo(x - q, h);
      c.quadraticCurveTo(x + b * 0.3 - q * 0.5, h - H * 0.6, x + b, h - H);
      c.quadraticCurveTo(x + b * 0.3 + q, h - H * 0.5, x + q, h);
      c.fillStyle = cols[Math.floor(i / 5.4)];
      c.fill();
    }
    /* red spider lilies: all stamens, no softness */
    if (seed % 3 == 1)
      for (let i = 0; i < 2; i++) {
        const x = 48 + i * 50,
          y = 36 + R(i + 220) * 22,
          f = ["#ff2440", "#a80c34"].map((v) => rgb(shadeBy(wash.map ? wash.map(v) : v, L)));
        c.beginPath();
        c.moveTo(x, y);
        c.quadraticCurveTo(x + 3, y + 40, 75 + (x - 75) * 0.6, h);
        c.strokeStyle = rgb(L.deep);
        c.lineWidth = 3;
        c.stroke();
        for (let k = 0; k < 11; k++) {
          const a = -Math.PI + (k / 10) * Math.PI,
            l = 15 + R(k + i) * 6;
          c.beginPath();
          c.moveTo(x, y);
          c.quadraticCurveTo(
            x + Math.cos(a) * l * 1.2,
            y + Math.sin(a) * l * 0.3 - 4,
            x + Math.cos(a) * l,
            y + Math.sin(a) * l * 1.1 - 3,
          );
          c.strokeStyle = f[k % 2];
          c.lineWidth = 3;
          c.stroke();
        }
      }
    if (wash.map) {
      c.globalCompositeOperation = "destination-out";
      const f = c.createLinearGradient(0, h - 26, 0, h);
      f.addColorStop(0, "rgba(0,0,0,0)");
      f.addColorStop(1, "#000");
      c.fillStyle = f;
      c.fillRect(0, h - 26, w, 26);
    }
    return cv;
  });
/* a dark leafy branch that frames the top corners, as if the camera hid in a tree */
const canopy = (zone) =>
  bit("k" + zone, () => {
    const [cv, c] = fine(760, 330),
      L = light(zone),
      sets = GROVE[clamp(zone, 0, 14)],
      col = LEAF[sets[0]].map((v, i) =>
        rgb(mix(shadeBy(v, L), "#0a0711", Math.max(0.12, 0.5 - i * 0.09))),
      ),
      wd = WOOD.map((v) => rgb(mix(shadeBy(v, L), "#0a0711", 0.6)));
    bark(
      c,
      [
        [-10, 40],
        [200, 70],
        [380, 60],
        [620, 130],
      ],
      30,
      8,
      wd,
      3,
    );
    bark(
      c,
      [
        [180, 66],
        [260, 120],
        [300, 150],
        [380, 210],
      ],
      14,
      5,
      wd,
      5,
    );
    [
      [20, 40, 96],
      [120, 20, 90],
      [230, 16, 84],
      [340, 26, 74],
      [60, 130, 70],
      [170, 112, 60],
      [450, 62, 62],
      [540, 100, 52],
      [620, 138, 40],
      [320, 170, 48],
      [386, 214, 36],
      [20, 210, 46],
    ].forEach((o, i) => clump(c, ...o, col, i + 7, 8));
    return cv;
  });

/* ---------- beasts, facing right, feet at 0. Two passes, ink then colour, like the fighter ---------- */
let inked = 0;
const bf = (c, f) => {
  if (inked) {
    c.fillStyle = c.strokeStyle = INK;
    c.lineWidth = inked;
    c.lineJoin = "round";
    c.fill();
    c.stroke();
  } else {
    c.fillStyle = f;
    c.fill();
  }
};
const pg = (c, p, f) => {
  c.beginPath();
  p.forEach((q, i) => (i ? c.lineTo(q[0], -q[1]) : c.moveTo(q[0], -q[1])));
  c.closePath();
  bf(c, f);
};
const lit2 = (c, p, f) => inked || pg(c, p, f),
  blink = (s) => !still && (t + s) % 3.7 < 0.12;
const slit = (c, x, y, l, col, s) => {
  if (inked || blink(s)) return;
  wash.on = false;
  c.globalCompositeOperation = "lighter";
  const g = c.createRadialGradient(x, -y, 0, x, -y, l * 2.6);
  g.addColorStop(0, rgb(col, 0.8));
  g.addColorStop(1, rgb(col, 0));
  c.fillStyle = g;
  c.fillRect(x - l * 3, -y - l * 3, l * 6, l * 6);
  c.globalCompositeOperation = "source-over";
  pg(
    c,
    [
      [x - l, y + l * 0.5],
      [x + l * 0.2, y - l * 0.45],
      [x + l, y - l * 0.2],
    ],
    rgb(mix(col, "#ffffff", 0.65)),
  );
  wash.on = true;
};
const under = (c, w) => {
  if (!inked) return;
  c.beginPath();
  c.ellipse(0, 1, w, w * 0.13, 0, 0, 6.283);
  c.fillStyle = "rgba(6,3,16,.45)";
  c.fill();
};
const BEAST = {
  wolf(c, s, en) {
    const b = "#2c2850",
      d = "#15122c",
      l = "#6a62b0",
      w = still ? 0 : Math.sin(t * 1.7 + s) * 5,
      q = still ? 0 : Math.sin(t * 0.6 + s) * 4;
    under(c, 78);
    pg(
      c,
      [
        [-44, 60],
        [-26, 56],
        [-28, 38],
        [-38, 28],
        [-30, 4],
        [-22, 0],
        [-40, 0],
        [-46, 28],
      ],
      d,
    );
    pg(
      c,
      [
        [34, 58],
        [50, 58],
        [48, 28],
        [46, 5],
        [56, 0],
        [38, 0],
        [38, 28],
      ],
      d,
    );
    pg(
      c,
      [
        [-54, 74],
        [-82, 66 + w],
        [-112, 40 + w],
        [-98, 44 + w],
        [-104, 26 + w],
        [-86, 36 + w],
        [-84, 22 + w],
        [-68, 46],
        [-54, 52],
      ],
      b,
    );
    lit2(
      c,
      [
        [-54, 74],
        [-82, 66 + w],
        [-112, 40 + w],
        [-84, 52 + w],
        [-56, 62],
      ],
      l,
    );
    pg(
      c,
      [
        [-62, 74],
        [-34, 80],
        [0, 82],
        [20, 94],
        [46, 88],
        [50, 56],
        [34, 42],
        [2, 48],
        [-34, 52],
        [-60, 46],
      ],
      b,
    );
    lit2(
      c,
      [
        [-62, 74],
        [-34, 80],
        [0, 82],
        [20, 94],
        [36, 90],
        [14, 82],
        [-6, 74],
        [-40, 70],
      ],
      l,
    );
    lit2(
      c,
      [
        [50, 56],
        [34, 42],
        [2, 48],
        [-34, 52],
        [-58, 47],
        [-30, 60],
        [8, 58],
        [34, 60],
      ],
      d,
    );
    pg(
      c,
      [
        [-64, 68],
        [-40, 64],
        [-34, 44],
        [-50, 30],
        [-44, 5],
        [-34, 0],
        [-56, 0],
        [-60, 12],
        [-66, 34],
      ],
      b,
    );
    pg(
      c,
      [
        [18, 60],
        [40, 60],
        [36, 30],
        [34, 5],
        [44, 0],
        [24, 0],
        [24, 30],
      ],
      b,
    );
    lit2(
      c,
      [
        [18, 60],
        [26, 60],
        [28, 30],
        [27, 2],
        [24, 2],
        [24, 30],
      ],
      l,
    );
    const y = q;
    pg(
      c,
      [
        [14, 92],
        [24, 104 + y],
        [22, 114 + y],
        [38, 110 + y],
        [40, 132 + y],
        [52, 116 + y],
        [62, 130 + y],
        [68, 110 + y],
        [84, 102 + y],
        [100, 96 + y],
        [100, 88 + y],
        [82, 80 + y],
        [70, 78 + y],
        [64, 66],
        [56, 72],
        [52, 56],
        [42, 66],
        [34, 54],
        [26, 70],
      ],
      b,
    );
    lit2(
      c,
      [
        [14, 92],
        [24, 104 + y],
        [22, 114 + y],
        [38, 110 + y],
        [40, 132 + y],
        [46, 114 + y],
        [40, 100 + y],
        [28, 92],
      ],
      l,
    );
    lit2(
      c,
      [
        [100, 92 + y],
        [80, 90 + y],
        [66, 86 + y],
        [58, 72],
        [70, 78 + y],
        [82, 80 + y],
        [100, 88 + y],
      ],
      "#b8b2dc",
    );
    lit2(
      c,
      [
        [96, 98 + y],
        [102, 96 + y],
        [101, 90 + y],
        [95, 92 + y],
      ],
      INK,
    );
    slit(c, 76, 100 + y, 6.4, en, s);
  },
  stag(c, s, en) {
    const b = "#5c3048",
      d = "#2c1630",
      l = "#c8764e",
      u = still ? 0 : Math.sin(t * 0.7 + s) * 3;
    under(c, 66);
    pg(
      c,
      [
        [-40, 62],
        [-24, 58],
        [-30, 36],
        [-36, 28],
        [-28, 4],
        [-24, 0],
        [-36, 0],
        [-44, 28],
      ],
      d,
    );
    pg(
      c,
      [
        [34, 62],
        [48, 62],
        [44, 32],
        [42, 4],
        [47, 0],
        [36, 0],
        [36, 32],
      ],
      d,
    );
    pg(
      c,
      [
        [-52, 78],
        [-64, 74],
        [-58, 62],
        [-50, 66],
      ],
      "#f0e2d0",
    );
    pg(
      c,
      [
        [-54, 76],
        [-22, 84],
        [18, 86],
        [44, 94],
        [50, 64],
        [24, 54],
        [-20, 58],
        [-52, 52],
      ],
      b,
    );
    lit2(
      c,
      [
        [-54, 76],
        [-22, 84],
        [18, 86],
        [40, 93],
        [18, 78],
        [-24, 74],
        [-50, 66],
      ],
      l,
    );
    lit2(
      c,
      [
        [50, 64],
        [24, 54],
        [-20, 58],
        [-50, 53],
        [-18, 66],
        [22, 64],
        [40, 72],
      ],
      d,
    );
    pg(
      c,
      [
        [-56, 68],
        [-34, 64],
        [-34, 42],
        [-46, 30],
        [-40, 4],
        [-35, 0],
        [-48, 0],
        [-54, 30],
      ],
      b,
    );
    pg(
      c,
      [
        [20, 64],
        [38, 64],
        [34, 32],
        [32, 4],
        [37, 0],
        [26, 0],
        [26, 32],
      ],
      b,
    );
    lit2(
      c,
      [
        [20, 64],
        [27, 64],
        [29, 32],
        [28, 2],
        [26, 2],
        [26, 32],
      ],
      l,
    );
    pg(
      c,
      [
        [16, 88],
        [36, 132 + u],
        [56, 140 + u],
        [62, 116 + u],
        [56, 92],
        [48, 96],
        [50, 78],
        [40, 84],
        [38, 66],
        [28, 76],
      ],
      b,
    );
    lit2(
      c,
      [
        [16, 88],
        [36, 132 + u],
        [46, 136 + u],
        [36, 104],
        [28, 80],
      ],
      l,
    );
    pg(
      c,
      [
        [42, 134 + u],
        [22, 144 + u],
        [40, 124 + u],
      ],
      d,
    );
    pg(
      c,
      [
        [38, 138 + u],
        [54, 146 + u],
        [70, 138 + u],
        [90, 122 + u],
        [88, 113 + u],
        [66, 112 + u],
        [46, 120 + u],
      ],
      b,
    );
    lit2(
      c,
      [
        [38, 138 + u],
        [54, 146 + u],
        [70, 138 + u],
        [84, 126 + u],
        [60, 134 + u],
      ],
      l,
    );
    lit2(
      c,
      [
        [90, 122 + u],
        [88, 113 + u],
        [80, 113 + u],
        [82, 121 + u],
      ],
      INK,
    );
    c.lineJoin = "miter";
    c.lineCap = "butt";
    for (const [w, f] of inked ? [[9.5, INK]] : [[5, "#f4e6c8"]])
      for (const m of [0, 9]) {
        c.beginPath();
        c.moveTo(48 + m, -(142 + u));
        c.lineTo(34 + m, -(164 + u));
        c.lineTo(38 + m * 1.3, -(192 + u));
        c.lineTo(26 + m * 1.4, -(212 + u));
        c.moveTo(35 + m, -(166 + u));
        c.lineTo(16 + m, -(180 + u));
        c.lineTo(14 + m, -(198 + u));
        c.moveTo(37 + m * 1.2, -(186 + u));
        c.lineTo(56 + m, -(204 + u));
        c.moveTo(38 + m, -(158 + u));
        c.lineTo(60 + m, -(172 + u));
        c.strokeStyle = f;
        c.lineWidth = w;
        c.stroke();
      }
    slit(c, 64, 131 + u, 5, en, s);
  },
  fox(c, s, en) {
    const b = "#f6f2ff",
      d = "#a394d8",
      rd = "#ee1f3d";
    under(c, 40);
    for (let i = 0; i < 3; i++) {
      const w = still ? 0 : Math.sin(t * 1.8 + s + i * 1.2) * 7,
        x = -30 - i * 13,
        y = 88 - i * 24;
      pg(
        c,
        [
          [-8, 10],
          [-28, 16],
          [x - 14 + w * 0.4, y * 0.5],
          [x + w, y + 8],
          [x + 16 + w * 0.6, y * 0.62],
          [2, 26],
        ],
        i % 2 ? "#d8ccf4" : b,
      );
      lit2(
        c,
        [
          [x - 6 + w * 0.6, y * 0.74],
          [x + w, y + 8],
          [x + 9 + w * 0.7, y * 0.74],
        ],
        rd,
      );
    }
    pg(
      c,
      [
        [-24, 0],
        [-26, 26],
        [-12, 50],
        [8, 62],
        [24, 46],
        [22, 18],
        [26, 0],
      ],
      b,
    );
    lit2(
      c,
      [
        [-24, 0],
        [-22, 18],
        [-4, 26],
        [4, 8],
        [6, 0],
      ],
      d,
    );
    lit2(
      c,
      [
        [24, 46],
        [22, 18],
        [26, 0],
        [16, 0],
        [12, 26],
        [10, 50],
      ],
      d,
    );
    pg(
      c,
      [
        [-8, 58],
        [-16, 74],
        [-10, 82],
        [-8, 108],
        [6, 90],
        [16, 108],
        [22, 86],
        [34, 76],
        [50, 68],
        [48, 61],
        [30, 54],
        [12, 48],
      ],
      b,
    );
    lit2(
      c,
      [
        [50, 68],
        [48, 61],
        [30, 54],
        [12, 48],
        [2, 54],
        [22, 62],
        [36, 68],
      ],
      d,
    );
    lit2(
      c,
      [
        [-7, 104],
        [4, 91],
        [-5, 88],
      ],
      rd,
    );
    lit2(
      c,
      [
        [14, 104],
        [20, 88],
        [11, 90],
      ],
      rd,
    );
    lit2(
      c,
      [
        [4, 84],
        [9, 76],
        [13, 84],
        [9, 92],
      ],
      rd,
    );
    lit2(
      c,
      [
        [46, 69],
        [51, 68],
        [49, 62],
        [44, 64],
      ],
      INK,
    );
    slit(c, 25, 75, 5.4, en, s);
  },
  crow(c, s, en, fly = 0) {
    const b = "#221d3e",
      l = "#5a52a0";
    if (fly) {
      const w = Math.sin(t * 13 + s);
      pg(
        c,
        [
          [2, 14],
          [-14, 18 + w * 30],
          [-34, 26 + w * 44],
          [-30, 14 + w * 30],
          [-38, 10 + w * 26],
          [-22, 8 + w * 10],
          [-10, 8],
        ],
        "#15122c",
      );
    }
    pg(
      c,
      [
        [-34, 2],
        [-26, 8],
        [-8, 18],
        [2, 27],
        [10, 33],
        [20, 32],
        [36, 26],
        [21, 23],
        [19, 12],
        [8, 3],
        [-8, 2],
        [-20, 4],
      ],
      b,
    );
    lit2(
      c,
      [
        [-8, 18],
        [2, 27],
        [10, 33],
        [17, 32],
        [8, 24],
        [-4, 14],
      ],
      l,
    );
    lit2(
      c,
      [
        [22, 30],
        [36, 26],
        [21, 24],
      ],
      "#0c0a18",
    );
    if (!fly && !inked) {
      pg(
        c,
        [
          [2, 18],
          [-24, 6],
          [-34, 3],
          [-12, 5],
          [6, 9],
        ],
        "#15122c",
      );
      c.fillStyle = INK;
      c.fillRect(-1, -4, 2.4, 4);
      c.fillRect(6, -4, 2.4, 4);
    }
    slit(c, 17, 28, 2.8, en, s);
  },
};
const ANIMAL = {};
for (const k in BEAST)
  ANIMAL[k] = (c, s, en = "#ff3a4a", a) => {
    inked = 5.2;
    BEAST[k](c, s, en, a);
    inked = 0;
    BEAST[k](c, s, en, a);
  };
/* a long serpent that swims through the clouds at dusk */
function serpent(c, x, y, k, col, haze) {
  const N = 46,
    P = [],
    cl = (v) => rgb(mix(v, haze[0], haze[1]));
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    P.push([
      x - i * 15 * k,
      y +
        (Math.sin(t * 0.8 - i * 0.23) * 46 * (0.35 + u * 0.8) + Math.sin(t * 0.37 - i * 0.1) * 34) *
          k,
      (24 * Math.min(1, 0.62 + u * 2) * (1 - u ** 1.7) + 2) * k,
    ]);
  }
  const run = (d, f, oy = 0) => {
    c.strokeStyle = f;
    c.lineCap = "round";
    for (let i = N; i > 0; i--) {
      c.lineWidth = Math.max(1, P[i][2] * d[0] + d[1]);
      c.beginPath();
      c.moveTo(P[i][0], P[i][1] + oy * P[i][2]);
      c.lineTo(P[i - 1][0], P[i - 1][1] + oy * P[i - 1][2]);
      c.stroke();
    }
  };
  const spk = (e, f) => {
    c.fillStyle = f;
    for (let i = 2; i < N - 2; i++) {
      const [a, b, r] = P[i];
      c.beginPath();
      c.moveTo(a + r * 0.5 + e, b - r * 0.7);
      c.lineTo(a - r * 1.0 - e, b - r * 1.5 - e * 1.4 - 3 * k);
      c.lineTo(a - r * 0.5 - e, b - r * 0.6);
      c.fill();
    }
  };
  spk(2.4 * k, INK);
  run([2, 5 * k], INK);
  spk(0, cl("#f4e8ff"));
  run([2, 0], cl(col[0]));
  run([1.1, 0], cl(col[1]), -0.38);
  run([0.5, 0], cl("#ffe6b0"), 0.72);
  const [hx, hy] = P[0],
    a = Math.atan2(P[0][1] - P[3][1], P[0][0] - P[3][0]);
  c.save();
  c.translate(hx, hy);
  c.rotate(a);
  c.scale(k, k);
  for (const p of [6, 0]) {
    inked = p;
    const q = (v) => (p ? INK : cl(v));
    pg(
      c,
      [
        [-6, 12],
        [-30, 34],
        [-52, 38],
        [-32, 22],
        [-60, 20],
        [-34, 8],
        [-58, -4],
        [-30, -6],
        [-44, -24],
        [-8, -14],
      ],
      q("#f4e8ff"),
    );
    pg(
      c,
      [
        [4, 16],
        [-14, 44],
        [-30, 54],
        [-6, 50],
        [14, 22],
      ],
      q("#ffe6b0"),
    );
    pg(
      c,
      [
        [-14, 16],
        [8, 24],
        [28, 18],
        [54, 14],
        [64, 6],
        [60, 0],
        [34, 0],
        [58, -8],
        [40, -16],
        [10, -16],
        [-14, -14],
      ],
      q(col[0]),
    );
    if (!p) {
      pg(
        c,
        [
          [-14, 16],
          [8, 24],
          [28, 18],
          [54, 14],
          [28, 11],
          [0, 12],
        ],
        q(col[1]),
      );
      pg(
        c,
        [
          [36, 0],
          [42, -5],
          [46, -1],
          [51, -6],
          [54, -2],
          [60, 0],
        ],
        "#ffffff",
      );
    }
  }
  inked = 0;
  c.strokeStyle = cl("#ffe6b0");
  c.lineWidth = 2.4;
  c.beginPath();
  const w = Math.sin(t * 2) * 8;
  c.moveTo(56, -8);
  c.quadraticCurveTo(72, -30 + w, 40, -44 + w);
  c.quadraticCurveTo(16, -50, -6, -38 - w);
  c.stroke();
  wash.on = false;
  c.fillStyle = "#ffffff";
  c.beginPath();
  c.moveTo(14, -15);
  c.lineTo(28, -10);
  c.lineTo(20, -8);
  c.fill();
  c.restore();
}
