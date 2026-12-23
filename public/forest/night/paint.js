/* The paint box: a colour script for the day, painted trees, clouds, flowers and animals.
   Leaves are painted the way film backgrounds do it: volumes, not single leaves, in four flat
   tones laid side by side, sunlight on the yellow side and shadow on the blue side. */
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

/* ---------- colour script: one night, from first stars to the last fire. at = which stop ---------- */
const DAY = [
  {
    at: 0,
    top: "#030c1c",
    mid: "#0b3f4c",
    low: "#3fa58c",
    fog: "#1d6a66",
    grass: "#1f6a4a",
    lit: "#58c47c",
    deep: "#0b3236",
    path: "#a9b79a",
    pathd: "#4a665c",
    bank: "#04090b",
    cloud: "#5fa89c",
    cloudd: "#12404a",
    hill: "#1a6064",
    sun: "#fdf6dc",
    sx: 0.7,
    sy: 0.42,
    ray: 0.34,
    star: 0.85,
    amb: "#8fc4bc",
    ak: 0.42,
  },
  {
    at: 3,
    top: "#040b26",
    mid: "#0d3a72",
    low: "#3f9ec0",
    fog: "#1f6490",
    grass: "#1b6a62",
    lit: "#4cc6a4",
    deep: "#0a2f46",
    path: "#a4b8c4",
    pathd: "#42607a",
    bank: "#040810",
    cloud: "#5f9ccc",
    cloudd: "#143a6c",
    hill: "#1b5488",
    sun: "#fdf6dc",
    sx: 0.72,
    sy: 0.34,
    ray: 0.34,
    star: 0.9,
    amb: "#8ab4dc",
    ak: 0.44,
  },
  {
    at: 6,
    top: "#07082c",
    mid: "#24358c",
    low: "#5fa0e0",
    fog: "#34599e",
    grass: "#215a74",
    lit: "#56b4c8",
    deep: "#122a52",
    path: "#a8b0d0",
    pathd: "#465888",
    bank: "#050712",
    cloud: "#7f94dc",
    cloudd: "#252f7a",
    hill: "#2d479a",
    sun: "#fff8e4",
    sx: 0.66,
    sy: 0.3,
    ray: 0.32,
    star: 1,
    amb: "#94a8e4",
    ak: 0.44,
  },
  {
    at: 8.4,
    top: "#0f0630",
    mid: "#4a2a94",
    low: "#c07ad8",
    fog: "#63449e",
    grass: "#3a4a7c",
    lit: "#8a94dc",
    deep: "#1f1f52",
    path: "#b8a8d4",
    pathd: "#584a86",
    bank: "#080512",
    cloud: "#a884dc",
    cloudd: "#3f2578",
    hill: "#4d3596",
    sun: "#fff4ea",
    sx: 0.64,
    sy: 0.42,
    ray: 0.32,
    star: 0.95,
    amb: "#ae9ae4",
    ak: 0.42,
  },
  {
    at: 10,
    top: "#1a0628",
    mid: "#7a2468",
    low: "#ff8a7a",
    fog: "#8a3f74",
    grass: "#5a3f60",
    lit: "#d08a94",
    deep: "#30183e",
    path: "#d0a0ac",
    pathd: "#6a3f64",
    bank: "#0b040e",
    cloud: "#e08aa4",
    cloudd: "#5c1f5c",
    hill: "#702a6c",
    sun: "#ffe2c4",
    sx: 0.62,
    sy: 0.56,
    ray: 0.3,
    star: 0.8,
    amb: "#d49ab8",
    ak: 0.4,
  },
  {
    at: 12,
    top: "#03071f",
    mid: "#152c6c",
    low: "#3f7cb8",
    fog: "#2c5688",
    grass: "#1f5a62",
    lit: "#5cb09c",
    deep: "#0f2c48",
    path: "#93a8b8",
    pathd: "#44587a",
    bank: "#04070f",
    cloud: "#5f86bd",
    cloudd: "#1a3068",
    hill: "#22427a",
    sun: "#fdf6dc",
    sx: 0.68,
    sy: 0.34,
    ray: 0.24,
    star: 1,
    amb: "#88a4dc",
    ak: 0.46,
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
    "bank",
    "cloud",
    "cloudd",
    "hill",
    "sun",
    "amb",
  ],
  NUMS = ["sx", "sy", "ray", "star", "ak"];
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
          if (!m) wash.memo.set(v, (m = rgb(shadeBy(v, wash.L))));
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
  blossom: ["#c25f97", "#a565b8", "#f08fb8", "#ffc3d9", "#fff3f6"],
  spring: ["#3b9260", "#2f7f8c", "#66bd55", "#aee056", "#eefa9a"],
  summer: ["#1f7553", "#1f6484", "#3aa35a", "#86cf4c", "#e0f478"],
  teal: ["#1d6b6a", "#27568c", "#34998a", "#74cda4", "#d2f7cf"],
  gold: ["#bd6a2b", "#a0506a", "#eca536", "#ffd557", "#fff6b0"],
  maple: ["#a63240", "#76336c", "#e25a3c", "#ff974f", "#ffdc92"],
  plum: ["#4a3f86", "#33357e", "#7a62b4", "#b590d6", "#f3cdec"],
  night: ["#17405c", "#1c2f6b", "#24646f", "#459a8e", "#b0e6cd"],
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

function dab(c, x, y, s, a, col) {
  c.beginPath();
  c.ellipse(x, y, s, s * 0.56, a, 0, 6.283);
  c.fillStyle = col;
  c.fill();
}
/* one volume of leaves, lit from the upper left */
function clump(c, x, y, r, col, seed, s = 6.5, sun = 1) {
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
const WOOD = ["#5b3b3d", "#8b5b47", "#cf9a68"];

const SIZE = {
  oak: [520, 600],
  tall: [420, 760],
  pine: [380, 640],
  bush: [360, 230],
  giant: [680, 1180],
};
function paintTree(kind, set, seed, L) {
  const [w, h] = SIZE[kind],
    [cv, c] = fine(w, h),
    tn = (x) => rgb(shadeBy(x, L)),
    col = LEAF[set].map(tn),
    wd = WOOD.map(tn),
    R = (i) => rnd(seed * 31 + i * 2.7);
  if (kind == "oak") {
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
    c.clearRect(0, h - 6, w, 6);
  } else {
    /* a grandfather tree: rooted wide, crowned like a cloud */
    c.translate(60, 0);
    const g = c.createLinearGradient(130, 0, 430, 0);
    g.addColorStop(0, wd[2]);
    g.addColorStop(0.22, wd[1]);
    g.addColorStop(0.62, wd[0]);
    g.addColorStop(1, tn("#4a3345"));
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
      c.strokeStyle = [wd[0], wd[1], tn("#4a3345"), wd[2]][i % (x < 300 ? 4 : 3)];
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
    a = paintTree(kind, set, seed, L);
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
      md = rgb(mix(L.cloud, L.cloudd, 0.42)),
      lo = rgb(L.cloudd),
      R = (i) => rnd(seed * 17 + i * 3.1);
    const top = (x) => {
        const u = x / w;
        return (
          Math.sin(u * Math.PI) ** 0.8 *
          (170 + 80 * Math.sin(u * 7 + seed * 2) + 46 * Math.sin(u * 15 + seed))
        );
      },
      puff = (n, k0, r0, dx, dy, tone, sq) => {
        c.fillStyle = tone;
        for (let i = 0; i < n; i++) {
          const x = 60 + R(i + k0) * (w - 120),
            H = Math.max(14, top(x)),
            y = h - 60 - R(i + k0 + 500) ** sq * H,
            r = r0 * (0.45 + (0.55 * H) / 280) * (0.6 + R(i + k0 + 900) * 0.6);
          c.beginPath();
          c.arc(x + dx, y + dy, r, 0, 6.283);
          c.fill();
        }
      };
    puff(110, 0, 62, 6, 8, lo, 0.8);
    puff(80, 1000, 48, -6, -8, md, 0.62);
    puff(46, 2000, 40, -14, -26, hi, 0.3);
    puff(26, 2600, 30, 10, 12, md, 0.8);
    puff(60, 3000, 20, -18, -40, hi, 0.2);
    c.globalCompositeOperation = "destination-out";
    const g = c.createLinearGradient(0, h - 120, 0, h - 26);
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(1, "rgba(0,0,0,1)");
    c.fillStyle = g;
    c.fillRect(0, h - 120, w, 120);
    return cv;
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
const FLOWER = ["#ffffff", "#ffd2e3", "#ff9fc0", "#ffe066", "#b9a4ff", "#8fd3ff", "#ff8f6b"];
const tuft = (seed, zone) =>
  bit("g" + seed + "_" + zone, () => {
    const w = 150,
      h = 120,
      [cv, c] = fine(w, h, 1.5),
      L = light(zone),
      R = (i) => rnd(seed * 23 + i * 1.7),
      cols = [L.deep, L.deep, L.grass, L.grass, L.lit].map((v) => rgb(v));
    c.lineCap = "round";
    for (let i = 0; i < 34; i++) {
      const x = 34 + R(i) * 82,
        H = 28 + R(i + 40) * 52,
        b = (x - 75) * 0.5 + (R(i + 80) - 0.5) * 26;
      c.beginPath();
      c.moveTo(x, h);
      c.quadraticCurveTo(x + b * 0.3, h - H * 0.6, x + b, h - H);
      c.strokeStyle = cols[Math.floor(i / 7)];
      c.lineWidth = 4.6 - i * 0.06;
      c.stroke();
    }
    if (seed % 3)
      for (let i = 0; i < 6; i++) {
        const x = 30 + R(i + 200) * 90,
          y = 22 + R(i + 220) * 48,
          f = rgb(shadeBy(FLOWER[(seed + (i % 2) * 2) % 7], L));
        c.beginPath();
        c.moveTo(x, y);
        c.quadraticCurveTo(x + 2, y + 30, 75 + (x - 75) * 0.6, h);
        c.strokeStyle = rgb(L.deep);
        c.lineWidth = 2;
        c.stroke();
        for (let k = 0; k < 5; k++)
          dab(
            c,
            x + Math.cos(k * 1.257 + i) * 6,
            y + Math.sin(k * 1.257 + i) * 5.4,
            5.6,
            k * 1.257 + i,
            f,
          );
        dab(c, x, y, 3.4, 0, rgb(shadeBy("#f6b13c", L)));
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
        rgb(mix(shadeBy(v, L), L.bank, Math.max(0.08, 0.42 - i * 0.08))),
      ),
      wd = WOOD.map((v) => rgb(mix(shadeBy(v, L), L.bank, 0.6)));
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

/* ---------- animals, drawn facing right, feet at 0 ---------- */
const oval = (c, x, y, rx, ry, f, a = 0) => {
  c.beginPath();
  c.ellipse(x, -y, rx, ry, a, 0, 6.283);
  c.fillStyle = f;
  c.fill();
};
const limb2 = (c, x1, y1, r1, x2, y2, r2, f) => taper(c, x1, -y1, r1, x2, -y2, r2, f);
const tri = (c, p, f) => {
  c.beginPath();
  p.forEach((q, i) => (i ? c.lineTo(q[0], -q[1]) : c.moveTo(q[0], -q[1])));
  c.closePath();
  c.fillStyle = f;
  c.fill();
};
const blink = (s) => !still && (t + s) % 3.7 < 0.13;
const eye = (c, x, y, r, s) => {
  if (blink(s)) {
    c.beginPath();
    c.moveTo(x - r, -y);
    c.lineTo(x + r, -y);
    c.strokeStyle = "#2a1a18";
    c.lineWidth = r * 0.6;
    c.stroke();
  } else {
    oval(c, x, y, r, r * 1.25, "#2a1a18");
    oval(c, x - r * 0.25, y + r * 0.45, r * 0.34, r * 0.34, "#ffffff");
  }
};
const under = (c, w) => {
  c.beginPath();
  c.ellipse(0, 2, w, w * 0.16, 0, 0, 6.283);
  c.fillStyle = "rgba(20,50,50,.28)";
  c.fill();
};
const ANIMAL = {
  deer(c, s) {
    /* looks down to graze, then up to see who is coming */
    const up = still ? 1 : clamp(Math.sin(t * 0.55 + s) * 2.2 + 0.6),
      hx = mixn(74, 62, up),
      hy = mixn(24, 128, up),
      b = "#cf8a4e",
      d = "#a5653a",
      l = "#e9b277";
    under(c, 58);
    for (const [x, k] of [
      [-30, d],
      [30, d],
    ]) {
      limb2(c, x + 7, 56, 7, x + 9, 28, 4.4, k);
      limb2(c, x + 9, 28, 4.4, x + 8, 3, 3.6, k);
    }
    tri(
      c,
      [
        [-48, 78],
        [-60, 74],
        [-56, 58],
        [-46, 64],
      ],
      "#fff4e2",
    );
    oval(c, 0, 68, 48, 23, b);
    oval(c, -4, 57, 38, 11, "#f7dfbd");
    oval(c, -4, 76, 40, 13, l);
    for (const [x, k] of [
      [-34, b],
      [28, b],
    ]) {
      limb2(c, x, 58, 9, x + 1, 30, 5, k);
      limb2(c, x + 1, 30, 5, x, 3, 4, k);
      oval(c, x + 1, 3, 5, 3.4, "#4a2f2a");
    }
    limb2(c, 36, 76, 15, hx - 6, hy - 6, 8.5, b);
    limb2(c, 38, 70, 7, hx - 4, hy - 12, 4, "#f7dfbd");
    const a = mixn(-0.75, 0.12, up);
    c.save();
    c.translate(hx, -hy);
    c.rotate(-a);
    for (const m of [-1, 1]) {
      c.save();
      c.translate(-8, -9);
      c.rotate(m * 0.5 - 0.5 + (still ? 0 : Math.sin(t * 3 + s) * 0.06));
      oval(c, 0, 9, 4.6, 12, m < 0 ? d : b);
      oval(c, 0, 8, 2.4, 8, "#f3c3a8");
      c.restore();
    }
    c.strokeStyle = "#8a6246";
    c.lineWidth = 3;
    c.lineCap = "round";
    for (const m of [0, 5]) {
      c.beginPath();
      c.moveTo(-4 + m, -10);
      c.quadraticCurveTo(-14 + m, -26, -6 + m, -42);
      c.moveTo(-9 + m, -26);
      c.lineTo(3 + m, -34);
      c.stroke();
    }
    oval(c, 0, 0, 15, 11.5, b);
    limb2(c, 6, -2, 8, 21, -5, 5.4, b);
    oval(c, 14, -7, 9, 4, "#f7dfbd");
    oval(c, 25, -3, 3.4, 3, "#3b2422");
    eye(c, 4, 3, 2.8, s);
    c.restore();
    for (let i = 0; i < 8; i++) oval(c, -34 + i * 8.6, 78 + (i % 2) * 7, 2.8, 2.3, "#fff0d2");
  },
  fox(c, s) {
    const w = still ? 0 : Math.sin(t * 2.1 + s) * 0.16,
      o = "#ee7f36",
      d = "#c95a28";
    under(c, 36);
    c.save();
    c.translate(-20, -10);
    c.rotate(-w);
    c.beginPath();
    c.moveTo(0, 4);
    c.bezierCurveTo(-46, 6, -58, -34, -34, -58);
    c.bezierCurveTo(-30, -34, -14, -28, 6, -14);
    c.fillStyle = o;
    c.fill();
    c.beginPath();
    c.moveTo(-46, -32);
    c.bezierCurveTo(-48, -44, -44, -52, -34, -58);
    c.bezierCurveTo(-32, -46, -30, -40, -24, -34);
    c.fillStyle = "#fff5e6";
    c.fill();
    c.restore();
    c.beginPath();
    c.moveTo(-26, 0);
    c.bezierCurveTo(-32, -40, -8, -62, 8, -62);
    c.bezierCurveTo(24, -58, 24, -20, 20, 0);
    c.closePath();
    c.fillStyle = o;
    c.fill();
    c.beginPath();
    c.moveTo(4, -56);
    c.bezierCurveTo(24, -52, 22, -26, 14, -14);
    c.bezierCurveTo(2, -26, 0, -44, 4, -56);
    c.fillStyle = "#fff5e6";
    c.fill();
    limb2(c, 12, 26, 5.5, 14, 4, 4.4, d);
    limb2(c, 18, 26, 5, 20, 4, 4.4, "#5b332d");
    oval(c, -10, 5, 17, 7, d);
    const h = still ? 0 : Math.sin(t * 0.8 + s) * 0.07;
    c.save();
    c.translate(10, -70);
    c.rotate(h);
    tri(
      c,
      [
        [-18, 8],
        [-17, 34],
        [-2, 16],
      ],
      d,
    );
    tri(
      c,
      [
        [4, 16],
        [16, 34],
        [19, 8],
      ],
      o,
    );
    tri(
      c,
      [
        [7, 16],
        [15, 27],
        [16, 10],
      ],
      "#5b332d",
    );
    tri(
      c,
      [
        [-15, 12],
        [-15, 26],
        [-6, 16],
      ],
      "#5b332d",
    );
    oval(c, 0, 4, 21, 16.5, o);
    c.beginPath();
    c.moveTo(-20, -2);
    c.quadraticCurveTo(-6, 2, 1, 3);
    c.quadraticCurveTo(12, 2, 21, -4);
    c.quadraticCurveTo(14, 13, 3, 15);
    c.quadraticCurveTo(-12, 13, -20, -2);
    c.fillStyle = "#fff5e6";
    c.fill();
    oval(c, 3, -7, 3.4, 2.8, "#2a1a18");
    eye(c, -8, 4, 2.7, s);
    eye(c, 12, 4, 2.7, s);
    c.restore();
  },
  rabbit(c, s) {
    const p = still ? 0 : (t * 0.55 + s) % 3,
      j = p < 1 ? Math.sin(p * Math.PI) : 0,
      w = "#fbf3ea",
      d = "#dcc9bd",
      X = p < 1 ? p * 26 : p < 2 ? 26 : 26 * (3 - p);
    under(c, 19 - j * 5);
    c.save();
    c.translate(X - 13, -j * 17);
    c.rotate(-j * 0.16);
    oval(c, -13, 9, 6, 6, "#ffffff");
    oval(c, -2, 12, 16, 12.5, w);
    oval(c, -7, 5, 10, 5, d);
    limb2(c, 9, 9, 4, 11, 2, 3, w);
    for (const m of [0, 6]) {
      c.save();
      c.translate(8 + m, -30);
      c.rotate((m ? 0.12 : -0.2) + (still ? 0 : Math.sin(t * 2 + s + m) * 0.06));
      oval(c, 0, 9, 3.4, 12, m ? w : d);
      oval(c, 0, 8, 1.6, 8, "#f6b3b6");
      c.restore();
    }
    oval(c, 11, 25, 10, 9, w);
    oval(c, 20, 23, 1.8, 1.4, "#e58a92");
    oval(c, 12, 21, 3.4, 2, "#fbc7c4");
    eye(c, 14, 27, 1.9, s);
    c.restore();
  },
  bear(c, s) {
    const br = still ? 0 : Math.sin(t * 1.3 + s) * 1.4,
      b = "#7a5548",
      d = "#5a3c38",
      l = "#9b7058";
    under(c, 58);
    oval(c, 0, 42, 46, 44 + br, b);
    oval(c, -8, 58 + br, 30, 24, l);
    oval(c, 6, 38, 28, 29, "#d8b08c");
    for (const m of [-1, 1]) {
      oval(c, m * 30, 9, 19, 11, d);
      oval(c, m * 33, 8, 8, 6, "#d8b08c");
    }
    const w = still ? 0 : Math.max(0, Math.sin(t * 0.7 + s)) * (0.5 + 0.5 * Math.sin(t * 7));
    limb2(c, -36, 62, 12, -44, 32, 10, d);
    limb2(c, 36, 62, 12, 52, 78 + w * 14, 10, b);
    c.save();
    c.translate(2, -(102 + br));
    oval(c, -21, 20, 10, 10, d);
    oval(c, 21, 20, 10, 10, b);
    oval(c, 21, 20, 5, 5, "#d8b08c");
    oval(c, -21, 20, 5, 5, "#d8b08c");
    oval(c, 0, 0, 30, 26, b);
    oval(c, -7, 9, 19, 12, l);
    oval(c, 1, -8, 14, 10, "#ecd0ae");
    oval(c, 1, -3, 5, 3.6, "#2a1a18");
    eye(c, -11, 3, 3, s);
    eye(c, 13, 3, 3, s);
    oval(c, -18, -7, 5, 3, "#e79a86");
    oval(c, 20, -7, 5, 3, "#e79a86");
    c.restore();
  },
  owl(c, s) {
    const b = "#8f6f86",
      d = "#6a5070",
      h = still ? 0 : Math.round(Math.sin(t * 0.5 + s)) * 4;
    oval(c, 0, 22, 17, 22, b);
    oval(c, 2, 18, 11, 16, "#efe0d6");
    for (let i = 0; i < 6; i++) oval(c, -4 + (i % 3) * 6, 12 + (i > 2) * 9, 2, 1.6, "#b99cae");
    oval(c, -14, 22, 6, 16, d, 0.15);
    oval(c, 14, 22, 6, 16, d, -0.15);
    tri(
      c,
      [
        [-14, 48],
        [-17, 62],
        [-3, 53],
      ],
      d,
    );
    tri(
      c,
      [
        [14, 48],
        [17, 62],
        [3, 53],
      ],
      d,
    );
    oval(c, 0, 44, 17, 13, b);
    for (const m of [-1, 1]) {
      oval(c, m * 7 + h * 0.3, 45, 7.6, 7.6, "#fff3dc");
      if (blink(s)) oval(c, m * 7 + h * 0.3, 45, 6, 1.4, "#4a3550");
      else {
        oval(c, m * 7 + h * 0.5, 45, 4.6, 4.8, "#ffb53d");
        oval(c, m * 7 + h * 0.5, 45, 2.7, 3, "#1f1422");
      }
    }
    tri(
      c,
      [
        [-2.4, 42],
        [2.4, 42],
        [0, 36],
      ],
      "#f2a03c",
    );
    for (const m of [-5, 5]) oval(c, m, 1, 4, 2, "#f2a03c");
  },
  bird(c, s, fly = 0) {
    const col = [
        ["#4a9fe0", "#2d73b8", "#fff1df"],
        ["#ffd257", "#e0a22e", "#fff8e0"],
        ["#f27c6a", "#c9503f", "#ffe6d6"],
        ["#7cc97a", "#4d9b5a", "#f6ffe6"],
      ][Math.floor(s) % 4],
      hop = fly || still ? 0 : Math.abs(Math.sin(t * 2.4 + s)) ** 8 * 4;
    c.save();
    c.translate(0, -hop - 2);
    tri(
      c,
      [
        [-9, 9],
        [-24, 13],
        [-23, 6],
      ],
      col[1],
    );
    oval(c, 0, 9, 11, 8, col[0], -0.12);
    oval(c, 3, 6, 7.4, 5, col[2]);
    oval(c, 9, 17, 7, 6.6, col[0]);
    tri(
      c,
      [
        [15, 18],
        [22, 16],
        [15, 14],
      ],
      "#f2a03c",
    );
    eye(c, 11, 18, 1.5, s);
    if (fly) {
      const w = Math.sin(t * 17 + s);
      tri(
        c,
        [
          [-6, 12],
          [4, 12],
          [-8, 12 + w * 25],
        ],
        col[1],
      );
    } else {
      oval(c, -3, 10, 7.4, 4.4, col[1], -0.25);
      c.strokeStyle = "#b8794a";
      c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(-1, 0);
      c.lineTo(-1, 3 + hop);
      c.moveTo(4, 0);
      c.lineTo(4, 3 + hop);
      c.stroke();
    }
    c.restore();
  },
  butterfly(c, s) {
    const w = 0.25 + Math.abs(still ? 0.7 : Math.sin(t * 7.5 + s)) * 0.75,
      col = ["#ffb347", "#7fd0ff", "#ff9fc6", "#fff3a8"][Math.floor(s) % 4];
    for (const m of [-1, 1]) {
      oval(c, m * 6.4 * w, 3.6, 6.6 * w, 7, col, m * 0.5);
      oval(c, m * 5 * w, -4.6, 4.8 * w, 5, col, -m * 0.4);
      oval(c, m * 7 * w, 4, 2.4 * w, 2.8, "#ffffff");
    }
    oval(c, 0, 0, 1.3, 6, "#4a3340");
  },
};
/* a white bird far up, wings beating slowly */
function crane(c, x, y, s, ph, col) {
  const w = Math.sin(ph) * 0.75;
  c.strokeStyle = col;
  c.lineCap = "round";
  c.lineWidth = s * 0.13;
  c.beginPath();
  c.moveTo(x - s, y - w * s * 0.55 - s * 0.1);
  c.quadraticCurveTo(x - s * 0.45, y - s * 0.3 - w * s * 0.5, x, y);
  c.quadraticCurveTo(x + s * 0.45, y - s * 0.3 - w * s * 0.5, x + s, y - w * s * 0.55 - s * 0.1);
  c.stroke();
  c.lineWidth = s * 0.16;
  c.beginPath();
  c.moveTo(x - s * 0.1, y + s * 0.05);
  c.lineTo(x + s * 0.34, y - s * 0.06);
  c.stroke();
}
