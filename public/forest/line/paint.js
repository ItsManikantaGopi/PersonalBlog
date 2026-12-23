/* Small helpers, and the animals: dark shapes, blue shadow, one thin light line. */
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
const cnv = (w, h) => {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
};
let t = 0,
  thin = 2;

/* ---------- beasts, facing right, feet at 0. Two passes, ink then colour, like the fighter ---------- */
let inked = 0;
const bf = (c, f) => {
  if (inked) {
    c.fillStyle = c.strokeStyle = OUT;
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
    const b = "#313445",
      d = "#1f2232",
      l = "#646775",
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
      "#9fa2af",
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
    const b = "#404353",
      d = "#26293a",
      l = "#7b7e8c",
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
      "#d4d1c8",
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
    for (const [w, f] of inked ? [[5.4, OUT]] : [[3.4, "#2c2f3f"]])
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
    const b = "#e3e1d7",
      d = "#8c8f9c",
      rd = "#5a5d6c";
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
        i % 2 ? "#c5c3ba" : b,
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
    const b = "#282b3c",
      l = "#575a69";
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
        "#1f2232",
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
      "#171a2b",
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
        "#1f2232",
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
  ANIMAL[k] = (c, s, en = "#ff5a4a", a) => {
    inked = thin;
    BEAST[k](c, s, en, a);
    inked = 0;
    BEAST[k](c, s, en, a);
  };
