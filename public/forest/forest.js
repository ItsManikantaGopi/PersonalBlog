/* The trail: a 2D canvas painted back to front with simple perspective. */
const $ = (i) => document.getElementById(i);
const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
const GAP = 1500,
  PX = 0.56,
  F = 430,
  EY = 210,
  BALL = 520,
  KID = 415,
  SITE = 585,
  R = 27;
const LAST = PLACES.length - 1,
  END = LAST * GAP;
const SERIF = "Newsreader,Georgia,serif";
const cv = $("c");
let g = cv.getContext("2d");
const paint = (x, fn) => {
  const keep = g;
  g = x;
  U = 0;
  V = 640;
  try {
    fn();
  } finally {
    g = keep;
  }
};
let W,
  H,
  D,
  K,
  hor,
  pos = 0,
  camX = 0,
  t = 0,
  cur = -1,
  hits = [],
  hover = null,
  flash = 0,
  stage = 0,
  slow = 0,
  cap = 2;

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mixn = (a, b, k) => a + (b - a) * clamp(k);
const rnd = (n) => {
  const s = Math.sin(n * 127.1 + 31.7) * 43758.5453;
  return s - Math.floor(s);
};
const rgb = (c) => `rgb(${c.map(Math.round).join()})`;
const mix = (a, b, k) => a.map((v, i) => mixn(v, b[i], k));
const cx = (z) => 185 * Math.sin(z / 395) + 85 * Math.sin(z / 171 + 1) - 71; /* the winding trail */
const FOG = [44, 58, 50],
  NIGHT = [7, 11, 9],
  CREAM = [243, 236, 214];
const site = (i) => ({ z: i * GAP + SITE, sg: i % 2 ? 1 : -1 });
const off = (p) => Math.max(150, Math.min(350, W / 2 / ((F / SITE) * K) - (p.w || 200) / 2 + 105));

/* ---------- pictures: logos, room objects, trees ---------- */
const svgURI = (s) => "data:image/svg+xml," + encodeURIComponent(s);
const xml = (h) => {
  const d = document.createElement("div");
  d.innerHTML = h;
  return new XMLSerializer().serializeToString(d.firstElementChild);
};
const objSVG = (o) =>
  xml(
    `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="120" viewBox="0 0 120 80"><style>*{stroke:#1c211d;stroke-width:1.8;fill:none;stroke-linejoin:round}.f,.f *{fill:#aab2a4}.d,.d *{fill:#4d574f}.r{fill:#e8442a}.rk{stroke:#e8442a;stroke-width:3.4}.k{fill:none}.n{fill:none}</style>${OBJ[o]}</svg>`,
  );
const pic = {};
for (const p of PLACES)
  for (const r of p.rooms || []) {
    r.src = svgURI(LOGO[r.n] || objSVG(r.o));
    const m = new Image();
    m.src = r.src;
    pic[r.n] = m;
  }
const roomOf = {};
PLACES.forEach((p, i) => (p.rooms || []).forEach((r) => (roomOf[r.n] = i)));

const LV = 8,
  trees = {};
function sprite(kind, seed, lv) {
  const id = kind + "_" + seed + "_" + lv;
  if (trees[id]) return trees[id];
  const w = kind == "trunk" ? 260 : 360,
    h = kind == "trunk" ? 980 : kind == "bush" ? 220 : 520,
    c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const x = c.getContext("2d"),
    k = lv / (LV - 1),
    base = rgb(mix(NIGHT, FOG, k * 0.92)),
    lit = rgb(mix([34, 46, 39], [58, 74, 64], k)),
    rim = rgb(mix([92, 112, 98], [66, 84, 73], k)),
    dark = rgb(mix([3, 5, 4], [36, 48, 41], k));
  const blob = (X, Y, r, f) => {
    x.beginPath();
    x.arc(X, Y, r, 0, 7);
    x.fillStyle = f;
    x.fill();
  };
  x.lineCap = "round";
  x.lineJoin = "round";
  if (kind == "pine") {
    x.fillStyle = dark;
    x.fillRect(w / 2 - 8, h - 90, 16, 90);
    for (let i = 0; i < 7; i++) {
      const y = h - 46 - i * 62,
        hw = 150 - i * 19 + rnd(seed * 9 + i) * 12,
        top = y - 128;
      const side = (s) => {
        x.beginPath();
        x.moveTo(w / 2, top);
        x.quadraticCurveTo(w / 2 + s * hw * 0.3, y - 46, w / 2 + s * hw, y);
        for (let j = 1; j <= 5; j++) x.lineTo(w / 2 + s * hw * (1 - j / 5), y + (j % 2 ? -13 : 4));
        x.closePath();
      };
      side(-1);
      x.fillStyle = lit;
      x.fill();
      side(1);
      x.fillStyle = base;
      x.fill();
      x.beginPath();
      x.moveTo(w / 2, top);
      x.quadraticCurveTo(w / 2 - hw * 0.3, y - 46, w / 2 - hw, y);
      x.strokeStyle = rim;
      x.lineWidth = 1.6;
      x.stroke();
    }
  } else if (kind == "oak") {
    x.strokeStyle = dark;
    x.lineWidth = 24;
    x.beginPath();
    x.moveTo(w / 2, h);
    x.quadraticCurveTo(w / 2 - 8, h - 140, w / 2 + 4, h - 240);
    x.stroke();
    x.lineWidth = 11;
    x.beginPath();
    x.moveTo(w / 2, h - 150);
    x.lineTo(w / 2 + 70, h - 250);
    x.moveTo(w / 2, h - 170);
    x.lineTo(w / 2 - 74, h - 260);
    x.stroke();
    const b = [];
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * 6.28;
      b.push([w / 2 + Math.cos(a) * 88, 190 + Math.sin(a) * 78, 66 + rnd(seed * 7 + i) * 22]);
    }
    b.push([w / 2, 180, 96]);
    b.forEach((o) => blob(o[0], o[1], o[2] + 1.6, rim));
    b.forEach((o) => blob(o[0], o[1], o[2], base));
    b.forEach((o) => blob(o[0] - o[2] * 0.2, o[1] - o[2] * 0.22, o[2] * 0.66, lit));
    b.forEach((o) => blob(o[0] + 6, o[1] + 10, o[2] * 0.56, base));
  } else if (kind == "trunk") {
    const q = x.createLinearGradient(16, 0, 210, 0);
    q.addColorStop(0, dark);
    q.addColorStop(0.37, lit);
    q.addColorStop(0.42, rim);
    q.addColorStop(0.5, lit);
    q.addColorStop(0.55, base);
    q.addColorStop(1, dark);
    x.fillStyle = q;
    x.beginPath();
    x.moveTo(20, h);
    x.quadraticCurveTo(88, h - 60, 92, h - 210);
    x.lineTo(102, 0);
    x.lineTo(166, 0);
    x.quadraticCurveTo(160, h - 300, 172, h - 190);
    x.quadraticCurveTo(182, h - 50, 246, h);
    x.closePath();
    x.fill();
    x.strokeStyle = dark;
    x.lineWidth = 3;
    for (let i = 0; i < 15; i++) {
      const X = 104 + rnd(seed + i) * 52,
        Y = rnd(seed * 3 + i) * h * 0.85;
      x.beginPath();
      x.moveTo(X, Y);
      x.quadraticCurveTo(X + 7, Y + 50, X - 2, Y + 105);
      x.stroke();
    }
    x.strokeStyle = base;
    x.lineWidth = 13;
    for (let i = 0; i < 3; i++) {
      const Y = 120 + i * 190 + rnd(seed + i) * 60,
        s = i % 2 ? 1 : -1;
      x.beginPath();
      x.moveTo(132 + s * 24, Y);
      x.quadraticCurveTo(132 + s * 74, Y - 14, 132 + s * 122, Y - 74);
      x.stroke();
    }
  } else {
    for (let i = 0; i < 8; i++) {
      const X = 60 + i * 34,
        r = 34 + rnd(seed * 5 + i) * 34;
      blob(X, h - r * 0.8, r + 1.4, rim);
      blob(X, h - r * 0.8, r, i % 2 ? base : lit);
    }
    x.clearRect(0, h - 3, w, 3);
  }
  return (trees[id] = c);
}

const KIND = { pine: [230, 1], oak: [225, 1.1], trunk: [1, 1], bush: [62, 1] },
  world = [];
for (let z = 200, n = 0; z < END + 3600; z += 25, n++) {
  const deep = clamp(z / END),
    sg = n % 2 ? 1 : -1,
    a = rnd(n),
    o = 175 + rnd(n + 500) ** 1.5 * 900;
  const kind = a < 0.13 ? "bush" : a < 0.13 + 0.5 * deep ? "trunk" : a < 0.72 ? "pine" : "oak";
  const h =
    kind == "bush"
      ? 52 + rnd(n + 9) * 30
      : kind == "trunk"
        ? 950 + rnd(n + 9) * 500
        : (200 + rnd(n + 9) * 170) * (1 + deep * 0.55);
  world.push({ z, sg, o, kind, h, s: 1 + (n % 3) });
}
/* a site keeps a clearing around the house and a clear view from the trail */
for (const w of world)
  for (let i = 1; i <= LAST; i++) {
    const s = site(i),
      d = s.z - w.z;
    if (w.sg == s.sg && d > -130 && d < 610 && w.o < 740) w.off = 1;
  }
/* and at the very end the trees stand back so the stars show */
const trail = world.filter((w) => !w.off);

/* ---------- drawing kit, y goes up ---------- */
let U = 0,
  V = 640;
const path = (p, f, s, w = 1.4) => {
  g.beginPath();
  p.forEach((a, i) => (i ? g.lineTo(a[0], -a[1]) : g.moveTo(a[0], -a[1])));
  g.closePath();
  if (f) {
    g.fillStyle = f;
    g.fill();
  }
  if (s) {
    g.strokeStyle = s;
    g.lineWidth = w;
    g.stroke();
  }
};
const rect = (x, y, w, h, f, s, l) =>
  path(
    [
      [x, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h],
    ],
    f,
    s,
    l,
  );
const line = (a, b, c, d, s = "#8e998f", w = 1.6) => {
  g.beginPath();
  g.moveTo(a, -b);
  g.lineTo(c, -d);
  g.strokeStyle = s;
  g.lineWidth = w;
  g.stroke();
};
const disc = (x, y, r, f, s, a = 0, b = 7) => {
  g.beginPath();
  g.arc(x, -y, r, a, b);
  if (f) {
    g.fillStyle = f;
    g.fill();
  }
  if (s) {
    g.strokeStyle = s;
    g.lineWidth = 1.4;
    g.stroke();
  }
};
const q = (x, y, dz) => {
  const s = V / (V + dz);
  return [U + (x - U) * s, EY + (y - EY) * s];
};
const EDGE = "#8d988f",
  WALL = "#1d2420",
  SIDEL = "#333d36",
  SIDED = "#0e1210";
function box(x, y, w, h, d = 120, f = WALL) {
  const c = [x, y],
    b = [x + w, y],
    e = [x + w, y + h],
    k = [x, y + h],
    A = q(x, y, d),
    B = q(x + w, y, d),
    C = q(x + w, y + h, d),
    L = q(x, y + h, d);
  if (x > U) path([c, A, L, k], SIDEL, EDGE);
  else if (x + w < U) path([b, B, C, e], SIDED, "#5a645c");
  if (y + h < EY) path([k, e, C, L], "#46524a", EDGE);
  path([c, b, e, k], f, EDGE);
}
const glowc = (k) => rgb(mix([26, 32, 28], CREAM, k));

/* rooms as a map: more problems solved, bigger room */
function layout(rooms, w, h, vert = 1.25) {
  const it = rooms.map((r) => ({ r, v: r.s.length ** 0.8 + 1.1 })).sort((a, b) => b.v - a.v),
    out = [];
  (function cut(l, x, y, w, h) {
    if (l.length == 1) {
      out.push({ r: l[0].r, x, y, w, h });
      return;
    }
    const sum = l.reduce((a, b) => a + b.v, 0);
    let s = 0,
      n = 0;
    while (n < l.length - 1 && (s < sum / 2 - l[n].v / 2 || !n)) s += l[n++].v;
    if (w > h * vert) {
      cut(l.slice(0, n), x, y, (w * s) / sum, h);
      cut(l.slice(n), x + (w * s) / sum, y, w * (1 - s / sum), h);
    } else {
      cut(l.slice(0, n), x, y, w, (h * s) / sum);
      cut(l.slice(n), x, y + (h * s) / sum, w, h * (1 - s / sum));
    }
  })(it, 0, 0, w, h);
  return out;
}

/* ---------- a different roof for every house ---------- */
const gable = (w, h, up = 86, o = 20) =>
  path(
    [
      [-w / 2 - o, h],
      [w / 2 + o, h],
      [0, h + up],
    ],
    "#29322c",
    EDGE,
  );
const TOP = {
  School(w, h, k) {
    gable(w, h, 74);
    box(-20, h + 52, 40, 48, 30);
    path(
      [
        [-28, h + 100],
        [28, h + 100],
        [0, h + 138],
      ],
      "#333d36",
      EDGE,
    );
    g.save();
    g.translate(0, -h - 92);
    g.rotate(still ? 0 : Math.sin(t * 2.4) * 0.22 * k);
    path(
      [
        [-10, -16],
        [10, -16],
        [6, 2],
        [-6, 2],
      ],
      glowc(k),
      EDGE,
    );
    g.restore();
  },
  Apps(w, h) {
    for (const [x, y, r] of [
      [-120, 26, 62],
      [120, 30, 60],
      [-58, 74, 66],
      [64, 78, 62],
      [0, 96, 66],
    ]) {
      disc(x, h + y, r, "#24302a", "#6c7a6f");
      disc(x - 10, h + y + 10, r * 0.68, "#33423a");
    }
  },
  Rails(w, h, k) {
    path(
      [
        [-w / 2 - 24, h],
        [w / 2 + 24, h],
        [w / 2 - 4, h + 34],
        [-w / 2 + 4, h + 34],
      ],
      "#29322c",
      EDGE,
    );
    box(-26, h + 34, 52, 62, 40);
    path(
      [
        [-34, h + 96],
        [34, h + 96],
        [0, h + 126],
      ],
      "#333d36",
      EDGE,
    );
    disc(0, h + 66, 20, glowc(k), EDGE);
    line(0, h + 66, 0, h + 80, "#111", 2.4);
    line(0, h + 66, 10, h + 62, "#111", 2.4);
  },
  Messaging(w, h, k) {
    rect(-w / 2 - 8, h, w + 16, 10, "#333d36", EDGE);
    for (const s of [-1, 1]) line(s * 34, h + 10, 0, h + 120, "#a5afa4", 2.4);
    for (let i = 0; i < 4; i++) line(-28 + i * 7, h + 26 + i * 24, 28 - i * 7, h + 26 + i * 24);
    disc(0, h + 124, 6, "#e8442a");
    for (let i = 0; i < 3; i++) {
      const f = ((still ? 0.4 : t * 0.5) + i / 3) % 1;
      g.globalAlpha = (1 - f) * k;
      for (const a of [-0.6, Math.PI - 0.6]) {
        g.beginPath();
        g.arc(0, -h - 124, 14 + f * 60, a, a + 1.2);
        g.strokeStyle = "#f3ecd6";
        g.lineWidth = 2;
        g.stroke();
      }
      g.globalAlpha = 1;
    }
  },
  Data(w, h) {
    for (let i = 0; i < 3; i++) {
      const a = w / 3,
        x = -w / 2 + i * a,
        up = [44, 70, 34][i],
        c = g.createLinearGradient(x, 0, x + a, 0);
      c.addColorStop(0, "#5d6a61");
      c.addColorStop(0.3, "#3c4840");
      c.addColorStop(1, "#131815");
      g.beginPath();
      g.moveTo(x + 4, -h);
      g.lineTo(x + 4, -h - up);
      g.bezierCurveTo(x + 8, -h - up - 38, x + a - 8, -h - up - 38, x + a - 4, -h - up);
      g.lineTo(x + a - 4, -h);
      g.closePath();
      g.fillStyle = c;
      g.fill();
      g.strokeStyle = EDGE;
      g.lineWidth = 1.4;
      g.stroke();
      for (let y = 18; y < up; y += 20) line(x + 4, h + y, x + a - 4, h + y, "#77837a", 1);
    }
  },
  Observatory(w, h, k) {
    const r = w * 0.36,
      c = g.createRadialGradient(-r * 0.4, -h - r * 0.7, 8, 0, -h, r);
    c.addColorStop(0, "#83908595");
    c.addColorStop(1, "#18201b");
    if (k > 0) {
      const b = g.createLinearGradient(60, -h - 110, 190, -h - 400);
      b.addColorStop(0, `rgba(243,236,214,${0.28 * k})`);
      b.addColorStop(1, "rgba(243,236,214,0)");
      path(
        [
          [58, h + 118],
          [150, h + 420],
          [270, h + 370],
          [76, h + 106],
        ],
        b,
      );
    }
    g.save();
    g.translate(18, -h - 58);
    g.rotate(-0.98);
    g.fillStyle = "#d6d2c2";
    g.fillRect(0, -11, 88, 22);
    g.fillStyle = "#6d776f";
    g.fillRect(0, 2, 88, 9);
    g.fillStyle = "#f3ecd6";
    g.fillRect(84, -15, 9, 30);
    g.restore();
    disc(0, h, r, "#2a342e", null, Math.PI, 0);
    disc(0, h, r, c, EDGE, Math.PI, 0);
    g.beginPath();
    g.moveTo(16, -h);
    g.quadraticCurveTo(30, -h - r * 0.6, 20, -h - r * 0.98);
    g.lineTo(52, -h - r * 0.88);
    g.quadraticCurveTo(62, -h - r * 0.4, 48, -h);
    g.fillStyle = "#050706";
    g.fill();
    g.strokeStyle = EDGE;
    g.stroke();
    rect(-w / 2 - 8, h, w + 16, 8, "#46524a", EDGE);
  },
  Cloud(w, h) {
    for (const [x, y, r] of [
      [-96, 88, 30],
      [-50, 112, 38],
      [6, 124, 44],
      [58, 108, 36],
      [98, 88, 28],
    ])
      disc(x, h + y, r, "#a9b3a8");
    rect(-120, h + 62, 240, 26, "#a9b3a8");
    for (const [x, y, r] of [
      [-60, 104, 28],
      [0, 118, 34],
      [52, 102, 26],
    ])
      disc(x, h + y, r, "#d9ddd0");
    for (const x of [-84, -28, 28, 84]) line(x, h, x * 0.86, h + 64, "#a5afa4", 1.6);
  },
  Platform(w, h, k) {
    const x = -w / 2 + 40,
      T = h + 130;
    for (let i = 0; i < 5; i++) {
      line(x - 12, h + i * 26, x + 12, h + i * 26 + 26, "#7b877d");
    }
    rect(x - 12, h, 24, 130, null, EDGE);
    rect(x - 40, T, w * 0.84, 13, "#29322c", EDGE);
    for (let i = 0; i < 12; i++)
      line(
        x - 40 + i * w * 0.07,
        T + (i % 2 ? 13 : 0),
        x - 40 + (i + 1) * w * 0.07,
        T + (i % 2 ? 0 : 13),
        "#7b877d",
        1,
      );
    path(
      [
        [x - 10, T + 13],
        [x + 10, T + 13],
        [x, T + 40],
      ],
      null,
      EDGE,
    );
    const X = still ? 70 : 60 + Math.sin(t * 0.5) * 70;
    line(X, T, X, h + 72, "#cfd4ca", 1.4);
    rect(X - 40, h + 38, 80, 34, "#e8442a", "#ffb09f");
    for (let i = 1; i < 7; i++)
      line(X - 40 + i * 11.4, h + 42, X - 40 + i * 11.4, h + 68, "#a62d19");
  },
  Media(w, h, k) {
    rect(-w / 2 - 10, h, w + 20, 16, "#333d36", EDGE);
    for (let i = 0; i < 17; i++) {
      const v = still ? 1 : 0.5 + 0.5 * Math.sin(t * 5 - i * 0.9);
      disc(-w / 2 + 4 + (i * (w - 8)) / 16, h + 8, 4, glowc(k * (0.3 + 0.7 * v)));
    }
    for (const [x, r, d] of [
      [-62, 46, 1],
      [54, 34, -1],
    ]) {
      g.save();
      g.translate(x, -h - 24 - r);
      g.rotate((d * pos) / 160);
      disc(0, 0, r, "#2a332d", "#cfd2c6");
      for (let i = 0; i < 5; i++)
        disc(
          Math.cos(i * 1.257) * r * 0.58,
          Math.sin(i * 1.257) * r * 0.58,
          r * 0.22,
          "#050706",
          "#8e998f",
        );
      disc(0, 0, r * 0.1, "#e8442a");
      g.restore();
    }
  },
  "AI lab"(w, h, k) {
    const r = w * 0.4;
    disc(0, h, r, "#111915cc", EDGE, Math.PI, 0);
    const n = [
      [-70, 30],
      [-24, 22],
      [30, 28],
      [76, 24],
      [-52, 72],
      [4, 66],
      [54, 74],
      [-20, 108],
      [30, 110],
    ];
    for (let i = 0; i < n.length; i++)
      for (let j = i + 1; j < n.length; j++)
        if (Math.hypot(n[i][0] - n[j][0], n[i][1] - n[j][1]) < 62) {
          const f = still ? 0.5 : 0.5 + 0.5 * Math.sin(t * 2.2 + i * 1.7 + j);
          line(n[i][0], h + n[i][1], n[j][0], h + n[j][1], glowc(0.2 + k * 0.7 * f), 2);
        }
    n.forEach((a, i) => disc(a[0], h + a[1], 7, i == 5 ? "#e8442a" : glowc(0.3 + 0.7 * k), "#111"));
    g.beginPath();
    g.ellipse(0, -h, r * 0.5, r, 0, Math.PI, 0);
    g.strokeStyle = "#5c685f";
    g.lineWidth = 1.2;
    g.stroke();
    disc(0, h, r, null, "#b7c0b5", Math.PI * 1.08, Math.PI * 1.45);
  },
  Library(w, h, k) {
    let y = h;
    for (const [a, b, c] of [
      [w + 18, 20, "#46524a"],
      [w * 0.8, 24, "#6d776f"],
      [w * 0.88, 20, "#e8442a"],
      [w * 0.62, 22, "#a9b3a8"],
    ]) {
      const x = -a / 2 + ((y % 3) - 1) * 8;
      rect(x, y, a, b, c, "#0c100d", 2);
      rect(x + a - 14, y + 3, 14, b - 6, "#e9e2cb", "#0c100d");
      y += b;
    }
    path(
      [
        [-64, y],
        [0, y + 10],
        [0, y + 50],
        [-64, y + 38],
      ],
      glowc(0.3 + k * 0.7),
      "#222",
    );
    path(
      [
        [64, y],
        [0, y + 10],
        [0, y + 50],
        [64, y + 38],
      ],
      glowc(0.2 + k * 0.6),
      "#222",
    );
  },
};

function house(i, p, lit) {
  const w = p.w,
    h = p.h,
    b = p.b || 16;
  if (p.n == "Apps") {
    path(
      [
        [-34, 0],
        [34, 0],
        [24, b],
        [-24, b],
      ],
      "#2a332c",
      EDGE,
    );
    path(
      [
        [-34, 0],
        [-6, 0],
        [-8, b],
        [-24, b],
      ],
      "#45524a",
    );
    line(70, 0, 58, b, "#a5afa4", 3);
    line(96, 0, 84, b, "#a5afa4", 3);
    for (let y = 14; y < b; y += 17) line(70 - y * 0.11, y, 96 - y * 0.11, y, "#a5afa4", 3);
    path(
      [
        [-w / 2, b],
        [-30, b],
        [-22, b - 58],
      ],
      "#1a211c",
      EDGE,
    );
    path(
      [
        [w / 2, b],
        [30, b],
        [22, b - 58],
      ],
      "#141a16",
      EDGE,
    );
  } else if (p.n == "Cloud") {
    for (let j = 0; j < 7; j++)
      disc(-w / 2 + 14 + (j * (w - 28)) / 6, 34 + (j % 2) * 12, 36, "#8c978c");
    for (let j = 0; j < 6; j++) disc(-w / 2 + 34 + (j * (w - 60)) / 5, 44, 26, "#c9cfc1");
  } else {
    box(-w / 2 - 18, 0, w + 36, 8, 150, "#2c352f");
    box(-w / 2 - 9, 8, w + 18, 8, 140, "#333d36");
  }
  box(-w / 2, b, w, h + 46);
  hits.push({ i, q: rectScreen(-w / 2, b, w, h + 46) });
  /* windows carry the logos; their size follows the work */
  const L = (p.lay = p.lay || layout(p.rooms, w - 16, h - 8));
  L.forEach((o, j) => {
    const x = -w / 2 + 8 + o.x + 3,
      y = b + h + 2 - o.y - o.h + 3 - 2,
      ww = o.w - 6,
      hh = o.h - 6,
      k = clamp(lit * (L.length + 2) - j),
      hot = hover && hover.r == o.r;
    rect(
      x,
      y,
      ww,
      hh,
      hot ? "#fff" : rgb(mix([12, 16, 14], CREAM, k)),
      hot ? "#e8442a" : rgb(mix([96, 108, 99], [255, 250, 232], k)),
      hot ? 4 : 1.4,
    );
    const m = pic[o.r.n];
    if (m.complete && m.naturalWidth && k > 0.05) {
      const s = Math.min((ww * 0.74) / m.naturalWidth, (hh * 0.74) / m.naturalHeight, 0.92),
        a = m.naturalWidth * s,
        c = m.naturalHeight * s;
      g.globalAlpha *= k;
      g.drawImage(m, x + ww / 2 - a / 2, -(y + hh / 2) - c / 2, a, c);
      g.globalAlpha /= k || 1;
    }
    hits.push({ i, r: o.r, q: rectScreen(x, y, ww, hh) });
  });
  rect(-w / 2, b + h, w, 46, "#0d110f", EDGE);
  g.font = `500 32px ${SERIF}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = rgb(mix([170, 178, 168], CREAM, lit));
  g.fillText(p.n, 0, -(b + h + 22));
  TOP[p.n](w, b + h + 46, lit);
}
function rectScreen(x, y, w, h) {
  const m = g.getTransform(),
    a = m.transformPoint({ x, y: -y - h }),
    b = m.transformPoint({ x: x + w, y: -y });
  return [a.x / D, a.y / D, b.x / D, b.y / D];
}

function camp() {
  box(-150, 0, 190, 104, 110);
  path(
    [
      [-168, 100],
      [58, 100],
      [-55, 190],
    ],
    "#29322c",
    EDGE,
  );
  rect(-130, 40, 46, 38, rgb(CREAM), "#fff");
  line(-107, 40, -107, 78, "#5d5238");
  rect(-60, 0, 50, 80, rgb(CREAM), "#fff");
  g.font = `500 28px ${SERIF}`;
  g.textAlign = "center";
  g.fillStyle = "#f3ecd6";
  g.fillText("Camp", -55, -128);
}
function fire(x) {
  const gl = g.createRadialGradient(x, -30, 4, x, -20, 190);
  gl.addColorStop(0, "rgba(255,170,110,.42)");
  gl.addColorStop(1, "rgba(255,120,60,0)");
  g.fillStyle = gl;
  g.fillRect(x - 190, -210, 380, 380);
  line(x - 30, 4, x + 26, 14, "#5b4a38", 9);
  line(x + 30, 4, x - 26, 14, "#46392b", 9);
  for (const [s, c] of [
    [1, "#e8442a"],
    [0.68, "#ff9a4d"],
    [0.36, "#f6e7b8"],
  ]) {
    const f = still ? 0 : Math.sin(t * 9 + s * 7) * 5,
      h = 74 * s;
    g.beginPath();
    g.moveTo(x - 24 * s, -10);
    g.bezierCurveTo(x - 34 * s, -h * 0.5, x - 6 + f, -h * 0.6, x + f, -h - 8);
    g.bezierCurveTo(x + 8 + f, -h * 0.55, x + 32 * s, -h * 0.45, x + 24 * s, -10);
    g.closePath();
    g.fillStyle = c;
    g.fill();
  }
}
function stoneAt(p, near) {
  path(
    [
      [-48, 0],
      [50, 0],
      [44, 92],
      [22, 128],
      [-20, 132],
      [-44, 98],
    ],
    "#26302a",
    "#7d897f",
    2,
  );
  path(
    [
      [-48, 0],
      [-30, 0],
      [-28, 96],
      [-20, 132],
      [-44, 98],
    ],
    "#445149",
  );
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = rgb(mix([150, 160, 150], CREAM, near));
  g.font = `500 34px ${SERIF}`;
  g.fillText(p.stone[0], 5, -92);
  const ws = p.stone[1].split(/, | (?=in |R1|agents|editing|weights)/);
  let f = 19;
  g.font = `500 ${f}px ${SERIF}`;
  const m = Math.max(...ws.map((s) => g.measureText(s).width));
  if (m > 78) g.font = `500 ${(f * 78) / m}px ${SERIF}`;
  ws.forEach((s, i) => g.fillText(s, 5, -62 + i * 21));
  g.beginPath();
  g.ellipse(0, 0, 60, 7, 0, 0, 7);
  g.fillStyle = "#0b100d";
  g.fill();
}

/* ---------- the person: a small skeleton, turned to face any way and drawn as soft flat shapes ---------- */
/* bend a limb of two equal bones from a to b; side says which way the joint points */
function bend(a, b, len, side) {
  const dx = b[0] - a[0],
    dy = b[1] - a[1],
    l = Math.hypot(dx, dy) || 1,
    d = Math.min(l, len * 1.999),
    h = Math.sqrt(Math.max(0, len * len - (d * d) / 4));
  return [
    [
      a[0] + ((dx / l) * d) / 2 - (dy / l) * h * side,
      a[1] + ((dy / l) * d) / 2 + (dx / l) * h * side,
    ],
    [a[0] + (dx / l) * d, a[1] + (dy / l) * d],
  ];
}
/* a limb that tapers from one radius to another */
function taper(c, x1, y1, r1, x2, y2, r2, f) {
  const d = Math.hypot(x2 - x1, y2 - y1),
    a = Math.atan2(y2 - y1, x2 - x1),
    b = d > Math.abs(r1 - r2) ? Math.acos((r1 - r2) / d) : 0;
  c.beginPath();
  c.arc(x1, y1, r1, a + b, a - b + Math.PI * 2);
  c.arc(x2, y2, r2, a - b, a + b);
  c.closePath();
  c.fillStyle = f;
  c.fill();
}
const DRESS = [
  /* from, shirt, its shade, trousers, their shade, shoes */
  [0, "#f1e9d2", "#cfc5a8", "#5f7093", "#4a5876", "#e8442a"],
  [0.1, "#e4e8e0", "#b9c1b7", "#46536b", "#343f54", "#ece5d2"],
  [0.34, "#93a69b", "#718479", "#3e4b63", "#2e394d", "#ece5d2"],
  [0.64, "#6a8375", "#4f6659", "#3a465d", "#2b3548", "#ece5d2"],
  [0.86, "#55695f", "#3e5047", "#364156", "#283143", "#ece5d2"],
];
/* c canvas, h height, gr 0 child to 1 adult, ph step phase, am how much he is walking 0 to 1, yaw 0 away from us, PI towards us */
function person(c, h, gr, ph, am, yaw, o = {}) {
  const L = (a, b) => a + (b - a) * gr,
    ca = Math.cos(yaw),
    sa = Math.sin(yaw),
    kid = gr < 0.1,
    front = ca < 0;
  const [, shirt, shade, trs, trd, shoe] = DRESS.filter((d) => gr >= d[0]).pop(),
    skin = "#b57b54",
    skd = "#925f3e",
    hair = "#2c1f19",
    hrl = "#4d3a2f";
  const R = h * L(0.148, 0.079),
    leg = h * L(0.385, 0.475),
    foot = h * 0.026,
    bob = am * (Math.cos(ph * 2) * 0.5 + 0.5) * h * 0.014 - am * h * 0.012,
    hip = leg + bob;
  const top = h - R * 1.93 - h * 0.012 + bob,
    tor = top - hip,
    shw = h * L(0.108, 0.116),
    hpw = h * L(0.05, 0.047),
    arm = tor * L(1.12, 1.1),
    sway = am * Math.sin(ph) * h * 0.01,
    roll = am * Math.sin(ph) * h * 0.009;
  /* forward, right, up to the screen, looking slightly down */
  const P = (f, r, u) => {
    const d = f * ca - r * sa;
    return [r * ca + f * sa, -(u * 0.977 + d * 0.2), d];
  };
  const limb = (a, b, r1, r2, col, lit) => {
    taper(c, a[0], a[1], r1, b[0], b[1], r2, col);
    taper(c, a[0] - r1 * 0.3, a[1], r1 * 0.56, b[0] - r2 * 0.3, b[1], r2 * 0.56, lit);
  };
  const parts = [],
    add = (d, f) => parts.push([d, f]);
  c.lineCap = c.lineJoin = "round";
  c.beginPath();
  c.ellipse(0, 0, h * 0.15, h * 0.032, 0, 0, 7);
  c.fillStyle = "rgba(0,0,0,.5)";
  c.fill();
  /* legs: planted for half the step, lifted and bent for the other half */
  for (const s of [-1, 1]) {
    const p = ph + (s > 0 ? 0 : Math.PI),
      sw = Math.max(0, -Math.sin(p)),
      S = leg * 0.3 * am,
      H = [0, hip - h * 0.012],
      n = bend(
        H,
        [S * Math.cos(p) - h * 0.006, foot + sw * leg * 0.15 * am],
        (hip - h * 0.012 - foot) * 0.5 * (1 + 0.035 * am) + h * 0.0004,
        1,
      ),
      r = s * hpw + sway,
      w = s * hpw * 0.86 + sway * 0.4;
    const a = P(0, r, H[1]),
      k = P(n[0][0], (r + w) / 2, n[0][1]),
      f = P(n[1][0], w, n[1][1]),
      tip =
        am *
        (0.55 * Math.max(0, Math.sin(p + 0.7 + Math.PI)) - 0.35 * Math.max(0, Math.cos(p) - 0.55)),
      tl = h * L(0.062, 0.066),
      t = P(n[1][0] + tl * Math.cos(tip), w + s * h * 0.008, n[1][1] - tl * Math.sin(tip)),
      hl = P(n[1][0] - h * 0.012, w, n[1][1]);
    const r1 = h * L(0.05, 0.043),
      r2 = h * L(0.037, 0.032),
      r3 = h * L(0.029, 0.025);
    add((a[2] + k[2] + f[2]) / 3 + 0.0001 * s + h * 2, () => {
      const hem = [mixn(k[0], f[0], 0.9), mixn(k[1], f[1], 0.9)];
      taper(c, hl[0], hl[1] + h * 0.012, h * 0.024, t[0], t[1] + h * 0.012, h * 0.019, "#5c5746");
      taper(c, hl[0], hl[1], h * 0.025, t[0], t[1], h * 0.02, shoe);
      if (kid) {
        limb(k, hem, r2 * 0.84, r3, skd, skin);
        taper(
          c,
          mixn(k[0], f[0], 0.72),
          mixn(k[1], f[1], 0.72),
          r3 * 1.1,
          hem[0],
          hem[1],
          r3 * 1.05,
          "#f4efe0",
        );
        limb(a, [mixn(a[0], k[0], 0.93), mixn(a[1], k[1], 0.93)], r1 * 1.08, r2 * 1.35, trd, trs);
      } else {
        taper(c, k[0], k[1], r2, hem[0], hem[1], r3 * 1.12, trd);
        taper(c, a[0], a[1], r1, k[0], k[1], r2, trd);
        taper(c, a[0] - r1 * 0.3, a[1], r1 * 0.56, k[0] - r2 * 0.3, k[1], r2 * 0.56, trs);
        taper(
          c,
          k[0] - r2 * 0.3,
          k[1],
          r2 * 0.56,
          hem[0] - r3 * 0.3,
          hem[1] - r3 * 0.4,
          r3 * 0.62,
          trs,
        );
      }
    });
  }
  /* arms swing against the legs, elbows always a little bent */
  for (const s of [-1, 1]) {
    const p = ph + (s > 0 ? 0 : Math.PI),
      q = -Math.cos(p) * 0.5 * am + 0.04,
      e = 0.22 + am * (0.28 + 0.22 * Math.max(0, -Math.cos(p))),
      up = [0, top - h * 0.03 - s * roll],
      wave = o.wave && s < 0;
    let el = [Math.sin(q) * arm * 0.5, s * (shw + h * 0.012), up[1] - Math.cos(q) * arm * 0.5],
      hd = [
        el[0] + Math.sin(q + e) * arm * 0.47,
        s * (shw + h * 0.002),
        el[2] - Math.cos(q + e) * arm * 0.47,
      ];
    if (wave) {
      const v = still ? 0 : Math.sin(t * 5.2) * h * 0.022;
      el = [h * 0.02, s * (shw + h * L(0.075, 0.085)), up[1] - arm * 0.2];
      hd = [h * 0.04, s * (shw + h * L(0.1, 0.105)) - v, el[2] + arm * 0.5];
    }
    const a = P(0, s * (shw - h * 0.016), up[1]),
      b = P(...el),
      d = P(...hd),
      r1 = h * L(0.036, 0.034),
      r2 = h * L(0.03, 0.027),
      r3 = h * L(0.025, 0.021);
    add(
      wave
        ? -h
        : (a[2] + b[2] + d[2]) / 3 + (s * sa > 0.25 ? h * 0.1 : 0) - (s * sa < -0.25 ? h * 0.1 : 0),
      () => {
        if (kid) {
          limb(b, d, r2 * 0.8, r3 * 0.85, skd, skin);
          limb(a, b, r1 * 0.86, r2 * 0.8, skd, skin);
          limb(a, [mixn(a[0], b[0], 0.62), mixn(a[1], b[1], 0.62)], r1, r1, shade, shirt);
        } else {
          taper(c, b[0], b[1], r2, d[0], d[1], r3, shade);
          taper(c, a[0], a[1], r1, b[0], b[1], r2, shade);
          taper(c, a[0] - r1 * 0.3, a[1], r1 * 0.56, b[0] - r2 * 0.3, b[1], r2 * 0.56, shirt);
          taper(c, b[0] - r2 * 0.3, b[1], r2 * 0.56, d[0] - r3 * 0.3, d[1], r3 * 0.5, shirt);
        }
        const x = d[0] + (d[0] - b[0]) * 0.1,
          y = d[1] + (d[1] - b[1]) * 0.1;
        c.beginPath();
        c.arc(x, y, h * L(0.026, 0.022), 0, 7);
        c.fillStyle = skin;
        c.fill();
      },
    );
  }
  /* body */
  const wd = (w, z) => Math.abs(ca) * w + Math.abs(sa) * z;
  add(0, () => {
    const a = wd(shw, h * 0.064),
      b = wd(shw * L(0.9, 0.86), h * 0.058),
      d = wd(hpw + h * L(0.05, 0.046), h * 0.06),
      yt = -top * 0.977,
      yh = -(hip - h * L(0.03, 0.022)) * 0.977,
      ym = (yt + yh) / 2,
      X = sway * ca * 0.5;
    c.beginPath();
    c.moveTo(-h * 0.03, yt - h * 0.012);
    c.bezierCurveTo(
      -a * 0.7,
      yt - h * 0.006 + roll,
      -a * 1.02,
      yt + h * 0.008 + roll,
      -a * 1.04,
      yt + h * 0.05 + roll,
    );
    c.bezierCurveTo(-b * 1.02, ym, -d * 1.02 + X, yh - h * 0.05, -d + X, yh);
    c.quadraticCurveTo(X, yh + h * 0.018, d + X, yh);
    c.bezierCurveTo(d * 1.02 + X, yh - h * 0.05, b * 1.02, ym, a * 1.04, yt + h * 0.05 - roll);
    c.bezierCurveTo(
      a * 1.02,
      yt + h * 0.008 - roll,
      a * 0.7,
      yt - h * 0.006 - roll,
      h * 0.03,
      yt - h * 0.012,
    );
    c.closePath();
    c.fillStyle = shirt;
    c.fill();
    c.save();
    c.clip();
    c.fillStyle = shade;
    c.beginPath();
    c.moveTo(a * 0.42, yt - h * 0.05);
    c.quadraticCurveTo(a * 0.2, ym, d * 0.5, yh + h * 0.03);
    c.lineTo(h, yh + h * 0.03);
    c.lineTo(h, yt - h * 0.05);
    c.fill();
    if (kid) {
      c.fillStyle = "#e8442a";
      c.fillRect(-h, ym - h * 0.012, h * 2, h * 0.05);
      c.fillStyle = "#c23520";
      c.fillRect(a * 0.32, ym - h * 0.012, h, h * 0.05);
    } else {
      c.fillStyle = shade;
      c.fillRect(-h, yh - h * 0.016, h * 2, h * 0.05);
    }
    if (front && gr > 0.8) {
      c.fillStyle = "#ece5d2";
      c.beginPath();
      c.moveTo(-h * 0.034 + sa * h * 0.03, yt - h * 0.02);
      c.lineTo(h * 0.034 + sa * h * 0.03, yt - h * 0.02);
      c.lineTo(sa * h * 0.05, yt + h * 0.1);
      c.fill();
      c.strokeStyle = shade;
      c.lineWidth = h * 0.007;
      c.beginPath();
      c.moveTo(sa * h * 0.05, yt + h * 0.1);
      c.lineTo(sa * h * 0.05, yh);
      c.stroke();
    }
    c.restore();
    if ((gr > 0.3 && gr < 0.86) || (gr >= 0.86 && !front)) {
      c.beginPath();
      c.ellipse(
        -sa * h * 0.02,
        yt + h * (front ? 0.004 : 0.012),
        wd(h * 0.058, h * 0.05),
        h * (front ? 0.02 : 0.032),
        0,
        0,
        7,
      );
      c.fillStyle = shade;
      c.fill();
      c.beginPath();
      c.ellipse(
        -sa * h * 0.02 - h * 0.006,
        yt + h * (front ? -0.002 : 0.004),
        wd(h * 0.046, h * 0.038),
        h * (front ? 0.013 : 0.021),
        0,
        0,
        7,
      );
      c.fillStyle = shirt;
      c.fill();
    }
  });
  if (o.bag) {
    const bw = shw * 0.74,
      u1 = top - h * 0.035,
      u2 = hip + h * L(0.03, 0.02),
      m = P(-h * 0.078, sway * 0.4, (u1 + u2) / 2),
      H2 = (u1 - u2) * 0.977,
      w = wd(bw, h * 0.042);
    if (front)
      add(-0.01, () => {
        c.strokeStyle = "#b5382a";
        c.lineWidth = h * 0.02;
        for (const s of [-1, 1]) {
          c.beginPath();
          c.moveTo(s * shw * 0.6, -top * 0.977);
          c.quadraticCurveTo(
            s * shw * 0.72,
            -(top - tor * 0.35) * 0.977,
            s * shw * 0.84,
            -(top - tor * 0.62) * 0.977,
          );
          c.stroke();
        }
      });
    add(m[2], () => {
      const x = m[0],
        y = m[1];
      c.beginPath();
      c.arc(x, y - H2 / 2, h * 0.017, Math.PI, 0);
      c.strokeStyle = "#8f2b1f";
      c.lineWidth = h * 0.009;
      c.stroke();
      c.beginPath();
      c.roundRect(x - w, y - H2 / 2, w * 2, H2, [w * 0.62, w * 0.62, w * 0.3, w * 0.3]);
      c.fillStyle = "#c23d2d";
      c.fill();
      c.save();
      c.clip();
      c.fillStyle = "#a03024";
      c.fillRect(x + w * 0.4, y - H2, w, H2 * 2);
      c.restore();
      c.beginPath();
      c.roundRect(x - w * 0.74, y + H2 * 0.02, w * 1.48, H2 * 0.38, w * 0.22);
      c.fillStyle = "#8f2b1f";
      c.fill();
      c.strokeStyle = "#d9604f";
      c.lineWidth = h * 0.006;
      c.beginPath();
      c.moveTo(x - w * 0.52, y + H2 * 0.1);
      c.lineTo(x + w * 0.52, y + H2 * 0.1);
      c.moveTo(x - w * 0.62, y - H2 * 0.2);
      c.lineTo(x + w * 0.62, y - H2 * 0.2);
      c.stroke();
    });
  }
  parts.sort((a, b) => b[0] - a[0]).forEach((p) => p[1]());
  /* neck and head, a touch steadier than the body */
  const n = P(0, 0, top),
    hy = -(top + h * 0.012 + R * 0.95) * 0.977,
    hx = sa * R * 0.12 + sway * ca * 0.3;
  if (front || gr < 0.3) taper(c, 0, n[1] + h * 0.004, h * 0.026, hx, hy + R * 0.5, h * 0.026, skd);
  const ball = (x, y, r, f) => {
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fillStyle = f;
    c.fill();
  };
  c.save();
  c.translate(hx, hy);
  c.rotate(am * Math.sin(ph) * 0.025);
  const ear = (s) => {
    const x = s * ca * R * 0.97;
    ball(x, R * 0.12, R * 0.19, s * ca > 0 ? skd : skin);
  };
  if (!front) {
    if (Math.abs(sa) > 0.3) {
      const s = Math.sign(sa);
      c.beginPath();
      c.ellipse(s * R * 0.1, R * 0.08, R * 0.93, R * 0.96, 0, 0, 7);
      c.fillStyle = skin;
      c.fill();
    }
    ear(-1);
    ear(1);
    c.beginPath();
    c.ellipse(-sa * R * 0.22, -R * 0.06, R * (1.0 - Math.abs(sa) * 0.13), R * 1.0, 0, 0, 7);
    c.fillStyle = hair;
    c.fill();
    c.beginPath();
    c.moveTo(-R * 0.6 - sa * R * 0.2, R * 0.62);
    c.quadraticCurveTo(-sa * R * 0.2, R * 1.12, R * 0.6 - sa * R * 0.2, R * 0.62);
    c.fill();
    c.beginPath();
    c.ellipse(
      -R * 0.24 - sa * R * 0.22,
      -R * 0.34,
      R * 0.52,
      R * 0.42,
      -0.5,
      Math.PI * 0.95,
      Math.PI * 1.72,
    );
    c.strokeStyle = hrl;
    c.lineWidth = R * 0.16;
    c.stroke();
    c.beginPath();
    c.moveTo(-R * 0.1, -R * 1.0);
    c.quadraticCurveTo(R * 0.1, -R * 1.24, R * 0.26, -R * 1.08);
    c.strokeStyle = hair;
    c.lineWidth = R * 0.14;
    c.stroke();
  } else {
    ear(-1);
    ear(1);
    c.beginPath();
    c.ellipse(0, R * 0.04, R * 0.93, R * 1.0, 0, 0, 7);
    c.fillStyle = skin;
    c.fill();
    c.save();
    c.clip();
    c.fillStyle = "rgba(120,72,44,.28)";
    c.beginPath();
    c.ellipse(R * 0.9, R * 0.2, R * 0.6, R * 1.3, 0, 0, 7);
    c.fill();
    c.restore();
    c.beginPath();
    c.moveTo(-R * 1.0, R * 0.02);
    c.bezierCurveTo(-R * 1.12, -R * 1.3, R * 1.12, -R * 1.34, R * 1.0, R * 0.02);
    c.quadraticCurveTo(R * 0.92, -R * 0.34, R * 0.62, -R * 0.46);
    c.quadraticCurveTo(0, -R * 0.32, -R * 0.46, -R * 0.62);
    c.quadraticCurveTo(-R * 0.84, -R * 0.4, -R * 1.0, R * 0.02);
    c.fillStyle = hair;
    c.fill();
    c.beginPath();
    c.moveTo(-R * 0.58, -R * 0.78);
    c.quadraticCurveTo(-R * 0.2, -R * 1.02, R * 0.24, -R * 0.96);
    c.strokeStyle = hrl;
    c.lineWidth = R * 0.12;
    c.stroke();
    const x = sa * R * 0.4,
      bl = !still && t % 4.2 < 0.12 ? 0.12 : 1;
    for (const s of [-1, 1]) {
      c.beginPath();
      c.ellipse(x + s * R * 0.36, R * 0.1, R * 0.1, R * 0.145 * bl, 0, 0, 7);
      c.fillStyle = "#1b120d";
      c.fill();
      if (bl == 1) ball(x + s * R * 0.36 - R * 0.03, R * 0.05, R * 0.034, "#fff");
      c.beginPath();
      c.moveTo(x + s * R * 0.22, -R * 0.17);
      c.quadraticCurveTo(x + s * R * 0.38, -R * 0.25, x + s * R * 0.53, -R * 0.15);
      c.strokeStyle = hair;
      c.lineWidth = R * 0.075;
      c.stroke();
    }
    c.beginPath();
    c.moveTo(x + R * 0.02, R * 0.2);
    c.quadraticCurveTo(x + R * 0.1, R * 0.36, x - R * 0.02, R * 0.37);
    c.strokeStyle = skd;
    c.lineWidth = R * 0.06;
    c.stroke();
    c.beginPath();
    c.arc(x, R * 0.36, R * 0.32, 0.35, Math.PI - 0.35);
    c.strokeStyle = "#6a3322";
    c.lineWidth = R * 0.085;
    c.stroke();
  }
  c.restore();
}
const grown = (i) => clamp((i - 0.3) / (LAST - 3)) ** 0.85;
/* AI grows too: fireflies that start to link up */
const linked = (i) => (i < 2 ? 0 : i < 4 ? 1 : i < 7 ? 2 : i < 10 ? 3 : 4);

/* ---------- the ball: a toy that learns ---------- */
let M = [1, 0, 0, 0, 1, 0, 0, 0, 1];
const spin = (x, y, z, a) => {
  const l = Math.hypot(x, y, z) || 1;
  x /= l;
  y /= l;
  z /= l;
  const c = Math.cos(a),
    s = Math.sin(a),
    o = 1 - c,
    A = [
      c + x * x * o,
      x * y * o - z * s,
      x * z * o + y * s,
      y * x * o + z * s,
      c + y * y * o,
      y * z * o - x * s,
      z * x * o - y * s,
      z * y * o + x * s,
      c + z * z * o,
    ],
    N = [];
  for (let r = 0; r < 3; r++)
    for (let k = 0; k < 3; k++)
      N.push(A[r * 3] * M[k] + A[r * 3 + 1] * M[k + 3] + A[r * 3 + 2] * M[k + 6]);
  M = N;
};
const PHI = 1.618,
  ICO = [];
for (const a of [-1, 1]) for (const b of [-PHI, PHI]) ICO.push([0, a, b], [a, b, 0], [b, 0, a]);
ICO.forEach((v) => {
  const l = Math.hypot(...v);
  v.forEach((c, i) => (v[i] = c / l));
});
const ARC = [];
ICO.forEach((a, i) =>
  ICO.forEach((b, j) => {
    if (j > i && a[0] * b[0] + a[1] * b[1] + a[2] * b[2] > 0.4) {
      const n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
        l = Math.hypot(...n),
        m = a.map((v, k) => v + b[k]),
        e = Math.hypot(...m);
      ARC.push([...n.map((v) => v / l), ...m.map((v) => v / e)]);
    }
  }),
);
const bc = document.createElement("canvas"),
  bg = bc.getContext("2d", { willReadFrequently: true });
function drawBall(c, sx, sy, r, st, dpr = D) {
  const n = Math.ceil(r * dpr) * 2 + 4;
  if (bc.width != n) bc.width = bc.height = n;
  const im = bg.createImageData(n, n),
    d = im.data,
    rr = r * dpr,
    L = [-0.52, 0.69, 0.5],
    hv = [-0.3, 0.4, 0.866],
    aa = 1.7 / rr;
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5 - n / 2) / rr,
        y = -(j + 0.5 - n / 2) / rr,
        m = x * x + y * y;
      if (m > 1.07) continue;
      const l = Math.sqrt(m),
        z = Math.sqrt(Math.max(0, 1 - m)),
        X = M[0] * x + M[3] * y + M[6] * z,
        Y = M[1] * x + M[4] * y + M[7] * z,
        Z = M[2] * x + M[5] * y + M[8] * z;
      let cr = 0,
        ink = 0;
      if (!st) {
        const w = Math.abs(X);
        cr = Math.max(clamp((0.2 - w) / aa + 0.5), clamp((w - 0.9) / aa + 0.5));
        ink = Math.max(
          clamp((0.022 - Math.abs(w - 0.27)) / aa + 0.5),
          clamp((0.02 - Math.abs(w - 0.83)) / aa + 0.5),
        );
      } else {
        let b = -1;
        for (const v of ICO) {
          const e = X * v[0] + Y * v[1] + Z * v[2];
          if (e > b) b = e;
        }
        cr = clamp((b - 0.982) / (aa * 0.22) + 0.5);
        if (cr < 1)
          for (const a of ARC) {
            const e = Math.abs(X * a[0] + Y * a[1] + Z * a[2]);
            if (e < 0.05 && X * a[3] + Y * a[4] + Z * a[5] > 0.84) {
              const u = clamp((0.026 - e) / aa + 0.5);
              if (u > cr) cr = u;
            }
          }
      }
      let P = mixn(st ? 205 : 232, 247, cr),
        G = mixn(st ? 50 : 64, 240, cr),
        B = mixn(st ? 32 : 38, 222, cr);
      P *= 1 - ink * 0.8;
      G *= 1 - ink * 0.7;
      B *= 1 - ink * 0.6;
      const s = 0.16 + 0.95 * clamp((x * L[0] + y * L[1] + z * L[2]) * 0.82 + 0.18) ** 1.15,
        sp = clamp(x * hv[0] + y * hv[1] + z * hv[2]) ** 46 * 150,
        gl = st > 1 ? cr * 70 : 0,
        k = (j * n + i) * 4;
      d[k] = P * s + sp + gl;
      d[k + 1] = G * s + sp + gl;
      d[k + 2] = B * s + sp + gl * 0.8;
      d[k + 3] = 255 * clamp((1 - l) * rr + 0.5);
    }
  bg.putImageData(im, 0, 0);
  const orb = (f) => {
    if (st < 3) return;
    const a = still ? 0.6 : t * 0.8;
    for (let i = 0; i < 2; i++) {
      c.save();
      c.translate(sx, sy);
      c.rotate(i ? 0.5 : -0.45);
      c.beginPath();
      c.ellipse(0, 0, r * 1.62, r * 0.42, 0, f ? 0 : Math.PI, f ? Math.PI : Math.PI * 2);
      c.strokeStyle = "rgba(243,236,214,.75)";
      c.lineWidth = r * 0.045;
      c.stroke();
      if (st > 3)
        for (let j = 0; j < 2; j++) {
          const A = a * (i ? -1 : 1.3) + j * Math.PI + i;
          if (Math.sin(A) > 0 == f) {
            c.beginPath();
            c.arc(Math.cos(A) * r * 1.62, Math.sin(A) * r * 0.42, r * 0.17, 0, 7);
            c.fillStyle = "#f3ecd6";
            c.fill();
            c.beginPath();
            c.arc(Math.cos(A) * r * 1.62 + r * 0.04, Math.sin(A) * r * 0.42, r * 0.07, 0, 7);
            c.fillStyle = "#e8442a";
            c.fill();
          }
        }
      c.restore();
    }
  };
  if (st > 1) {
    const h = c.createRadialGradient(sx, sy, r * 0.8, sx, sy, r * 2.3);
    h.addColorStop(0, `rgba(255,150,120,${0.1 + st * 0.06})`);
    h.addColorStop(1, "rgba(255,120,90,0)");
    c.fillStyle = h;
    c.fillRect(sx - r * 2.4, sy - r * 2.4, r * 4.8, r * 4.8);
  }
  orb(false);
  c.drawImage(bc, sx - n / 2 / dpr, sy - n / 2 / dpr, n / dpr, n / dpr);
  if (st > 1) {
    /* a face that stays upright while the shell rolls */
    c.beginPath();
    c.ellipse(sx, sy - r * 0.08, r * 0.66, r * 0.42, 0, 0, 7);
    c.fillStyle = "#0a0d0b";
    c.fill();
    c.strokeStyle = "#f3ecd6";
    c.lineWidth = r * 0.06;
    c.stroke();
    const bl = !still && (t + 1) % 3.4 < 0.13 ? 0.12 : 1,
      lk = still ? 0 : Math.sin(t * 0.7) * r * 0.1;
    for (const s of [-1, 1]) {
      c.beginPath();
      c.ellipse(sx + s * r * 0.25 + lk, sy - r * 0.1, r * 0.1, r * 0.18 * bl, 0, 0, 7);
      c.fillStyle = "#f3ecd6";
      c.fill();
    }
  }
  orb(true);
}
const ballStage = (i) => (i < 2 ? 0 : i < 4 ? 1 : i < 7 ? 2 : i < 10 ? 3 : 4);

/* ---------- one frame ---------- */
function size() {
  W = innerWidth;
  H = $("stage").clientHeight;
  D = Math.min(devicePixelRatio || 1, cap);
  cv.width = W * D;
  cv.height = H * D;
  K = Math.min(H / 820, Math.max(W / 400, 0.8), 1.45);
  hor = H * 0.405;
  $("track").style.height = END * PX + H + "px";
}
const P = (x, y, z) => {
  const s = (F / (z - pos)) * K;
  return [W / 2 + (x - camX) * s, hor + (EY - y) * s, s];
};
const at = (x, y, z, fn) => {
  const p = P(x, y, z);
  g.save();
  g.translate(p[0], p[1]);
  g.scale(p[2], p[2]);
  fn(p);
  g.restore();
};

function frame(move) {
  g.setTransform(D, 0, 0, D, 0, 0);
  hits = [];
  const camp1 = clamp((pos - END + 900) / 900),
    sky = g.createLinearGradient(0, 0, 0, hor + 20);
  sky.addColorStop(0, "#000");
  sky.addColorStop(0.55, "#070b09");
  sky.addColorStop(1, "#28352d");
  g.fillStyle = sky;
  g.fillRect(0, 0, W, hor + 2);
  for (let i = 0; i < 90; i++) {
    g.fillStyle = `rgba(255,255,245,${(0.2 + 0.5 * rnd(i + 50)) * (0.75 + camp1 * 0.5)})`;
    const z = rnd(i + 77) > 0.88 ? 2 : 1.2;
    g.fillRect((rnd(i) * W * 1.1 - camX * 0.03 + W) % W, rnd(i + 200) * hor * 0.8, z, z);
  }
  const vx = P(cx(pos + 2200), 0, pos + 2200)[0],
    gl = g.createRadialGradient(vx, hor, 0, vx, hor, 420 * K);
  gl.addColorStop(0, "rgba(150,172,154,.55)");
  gl.addColorStop(0.35, "rgba(96,116,102,.28)");
  gl.addColorStop(1, "rgba(60,76,66,0)");
  g.fillStyle = gl;
  g.fillRect(0, 0, W, H);
  const mr = 34 * K,
    mx = W * 0.5 + (vx - W * 0.5) * 0.5 + 90 * K,
    my = hor - (168 - 124 * (1 - clamp(pos / 700))) * K;
  g.beginPath();
  g.arc(mx, my, mr, 0, 7);
  g.fillStyle = "#d9dccd";
  g.fill();
  g.fillStyle = "rgba(80,92,82,.32)";
  for (const [a, b, r] of [
    [-0.3, -0.2, 0.22],
    [0.3, 0.25, 0.28],
    [0.3, -0.42, 0.13],
  ]) {
    g.beginPath();
    g.arc(mx + a * mr, my + b * mr, r * mr, 0, 7);
    g.fill();
  }
  /* far wall of the forest */
  g.beginPath();
  g.moveTo(0, hor + 4);
  for (let x = 0; x <= W + 9; x += 9) {
    const u = Math.floor((x + camX * 0.12) / 9),
      n = Math.abs(x - vx) / W;
    g.lineTo(x, hor - (16 + rnd(u) * 34 + Math.min(n * 130, 74)) * K);
  }
  g.lineTo(W, hor + 4);
  g.fillStyle = "#25312a";
  g.fill();
  const gr = g.createLinearGradient(0, hor, 0, H);
  gr.addColorStop(0, "#2a372f");
  gr.addColorStop(0.16, "#141b17");
  gr.addColorStop(0.6, "#080b09");
  gr.addColorStop(1, "#000");
  g.fillStyle = gr;
  g.fillRect(0, hor, W, H - hor);

  /* trail */
  const zs = [];
  for (let z = pos + 105, s = 22; z < pos + 3000; z += s, s *= 1.05) zs.push(z);
  const half = (z) => 84 + 14 * Math.sin(z / 61) + 7 * Math.sin(z / 23),
    Lf = zs.map((z) => P(cx(z) - half(z), 0, z)),
    Rt = zs.map((z) => P(cx(z) + half(z + 40), 0, z));
  const lane = (a, b, f) => {
    g.beginPath();
    zs.forEach((z, i) => {
      const x = mixn(Lf[i][0], Rt[i][0], a);
      i ? g.lineTo(x, Lf[i][1]) : g.moveTo(x, Lf[i][1]);
    });
    for (let i = zs.length - 1; i >= 0; i--) g.lineTo(mixn(Lf[i][0], Rt[i][0], b), Lf[i][1]);
    g.closePath();
    g.fillStyle = f;
    g.fill();
  };
  const tr = g.createLinearGradient(0, hor, 0, H);
  tr.addColorStop(0, "#8b9c8c");
  tr.addColorStop(0.13, "#5a6a5e");
  tr.addColorStop(0.5, "#39433b");
  tr.addColorStop(1, "#161a17");
  lane(0, 1, tr);
  lane(0.2, 0.4, "rgba(255,255,240,.045)");
  lane(0.62, 0.8, "rgba(0,0,0,.14)");
  for (let z = Math.ceil((pos + 110) / 17) * 17; z < pos + 1300; z += 17) {
    const a = rnd(z),
      p = P(cx(z) + (a - 0.5) * 150, 0, z);
    g.beginPath();
    g.ellipse(p[0], p[1], p[2] * (2 + rnd(z + 3) * 5), p[2] * (1 + rnd(z + 3) * 1.6), 0, 0, 7);
    g.fillStyle = a > 0.5 ? "rgba(190,200,180,.3)" : "rgba(0,0,0,.35)";
    g.fill();
  }

  /* everything that stands up, far to near */
  const far = pos + 3000,
    near = pos + 112,
    it = [];
  for (const w of trail) if (w.z > near && w.z < far) it.push([w.z, 0, w]);
  for (let z = Math.ceil(near / 46) * 46; z < pos + 1150; z += 46)
    for (const s of [-1, 1]) it.push([z + s * 8, 1, s]);
  for (let i = 1; i <= LAST; i++) {
    const z = site(i).z;
    if (z > near + 90 && z < pos + 2700) it.push([z, 2, i]);
    const sz = z - 760;
    if (PLACES[i].stone && sz > near && sz < pos + 2300) it.push([sz, 3, i]);
  }
  if (LAST * GAP + 560 < far) it.push([END + KID + 14, 6, 0]);
  const zb = pos + BALL,
    zk = pos + KID;
  it.push([zb, 4, 0], [zk, 5, 0]);
  it.sort((a, b) => b[0] - a[0]);
  /* on screen always, and out of the doorway when a house is near */
  const keep = (x, z, lim, m) => {
    const hw = W / 2 / ((F / (z - pos)) * K) - m,
      sg = site(nS).sg,
      r = sg * (x - camX),
      top = W < 700 ? lim - 78 : lim;
    return camX + sg * clamp(Math.min(r, mixn(600, top, near01)), -hw, hw);
  };
  const si = pos / GAP;
  /* walker and ball keep to opposite sides of the trail, the walker away from the house */
  const nS = clamp(Math.round(si), 1, LAST),
    near01 = nS < LAST ? clamp(1 - Math.abs(si - nS) / 0.3) : 0,
    end01 = clamp((pos - END + 230) / 200),
    side = Math.tanh((cx(zb) - cx(zk)) / 28 + near01 * site(nS).sg * 1.8);
  const walker = mixn2(
      keep(cx(zk) - side * (44 + 12 * grown(si)), zk, -24, 40),
      endX() + 128,
      end01,
    ),
    sgN = site(nS).sg;
  const b0 = keep(cx(zb) + side * 26, zb, 44, 44),
    ballX = mixn2(
      mixn2(b0, camX + sgN * Math.max(sgN * (b0 - camX), sgN * (walker - camX) + 80), near01),
      endX() - 40,
      end01,
    );
  for (const [z, ty, o] of it) {
    const d = z - pos;
    if (ty == 0) {
      const x = cx(z) + o.sg * o.o,
        p = P(x, 0, z),
        sp = sprite(o.kind, o.s, Math.min(LV - 1, Math.floor((d / 3000) ** 0.72 * LV))),
        h = o.h * p[2],
        w = (sp.width / sp.height) * h;
      if (p[0] + w / 2 < 0 || p[0] - w / 2 > W) continue;
      g.globalAlpha =
        clamp((d - 112) / 130) *
        clamp((3000 - d) / 350) *
        clamp((Math.abs(p[0] - W / 2) / W - 0.05) * 5 + Math.max(0, d - 470) / 120);
      const sway = still ? 0 : Math.sin(t * 0.8 + z) * 0.006;
      g.save();
      g.translate(p[0], p[1] + 3);
      if (o.kind != "trunk") g.transform(1, 0, sway, 1, 0, 0);
      g.drawImage(sp, -w / 2, -h, w, h);
      g.restore();
      g.globalAlpha = 1;
    } else if (ty == 1) {
      const p = P(cx(z) + o * (half(z) + 6 + rnd(z) * 26), 0, z);
      if (p[0] < -30 || p[0] > W + 30) continue;
      g.globalAlpha = clamp((1150 - d) / 400) * clamp((d - 112) / 80);
      g.strokeStyle = rgb(mix([74, 94, 80], [58, 74, 64], d / 1100));
      g.lineWidth = Math.max(1, 2 * p[2]);
      g.beginPath();
      for (let i = -3; i <= 3; i++) {
        const h = (10 + rnd(z + i) * 17) * p[2];
        g.moveTo(p[0] + i * 3 * p[2], p[1]);
        g.quadraticCurveTo(
          p[0] + i * 3 * p[2],
          p[1] - h * 0.6,
          p[0] + (i * 6 + (still ? 0 : Math.sin(t * 1.5 + z) * 2)) * p[2],
          p[1] - h,
        );
      }
      g.stroke();
      if (rnd(z + 70) > 0.93) {
        const s = p[2] * 1.2;
        g.fillStyle = "#d9d2ba";
        g.fillRect(p[0] - 3 * s, p[1] - 14 * s, 6 * s, 14 * s);
        g.beginPath();
        g.arc(p[0], p[1] - 13 * s, 12 * s, Math.PI, 0);
        g.fillStyle = "#e8442a";
        g.fill();
      }
      g.globalAlpha = 1;
    } else if (ty == 2) {
      const p = PLACES[o],
        s = site(o),
        x = cx(z) + s.sg * (o == LAST ? 190 : off(p)),
        lit = clamp((pos - (o * GAP - 620)) / 420);
      g.globalAlpha = clamp((d - 215) / 130) * clamp((2700 - d) / 500);
      if (g.globalAlpha <= 0.01) {
        g.globalAlpha = 1;
        continue;
      }
      if (lit > 0 || d < 2600) {
        const q0 = P(x, 120, z),
          r = 420 * q0[2],
          h = g.createRadialGradient(q0[0], q0[1], 0, q0[0], q0[1], r);
        h.addColorStop(0, `rgba(243,226,180,${0.1 + 0.14 * lit})`);
        h.addColorStop(1, "rgba(243,226,180,0)");
        g.fillStyle = h;
        g.fillRect(q0[0] - r, q0[1] - r, r * 2, r * 2);
      }
      at(x, 0, z, () => {
        U = camX - x;
        V = d;
        o == LAST ? camp() : house(o, p, Math.max(0.16, lit));
      });
      g.globalAlpha = 1;
    } else if (ty == 3) {
      const s = site(o);
      g.globalAlpha = clamp((d - 130) / 120) * clamp((2300 - d) / 500);
      at(cx(z) - s.sg * 172, 0, z, () => stoneAt(PLACES[o], clamp((900 - d) / 300)));
      g.globalAlpha = 1;
    } else if (ty == 6) at(endX() + 26, 0, z, () => fire(0));
    else if (ty == 4) {
      const hop = stage > 2 ? 8 + (still ? 0 : Math.sin(t * 2) * 4) : 0,
        p = P(ballX, R + hop, zb),
        f = P(ballX, 0, zb);
      g.beginPath();
      g.ellipse(f[0], f[1], R * 1.15 * f[2], R * 0.26 * f[2], 0, 0, 7);
      g.fillStyle = "rgba(0,0,0,.6)";
      g.fill();
      drawBall(g, p[0], p[1], R * p[2] * (1 + flash * 0.5), stage);
      if (flash > 0) {
        g.beginPath();
        g.arc(p[0], p[1], R * p[2] * (1.2 + (1 - flash) * 3), 0, 7);
        g.strokeStyle = `rgba(243,236,214,${flash})`;
        g.lineWidth = 3;
        g.stroke();
      }
    } else if (ty == 5) {
      const gr = grown(si),
        hi = clamp(1 - Math.abs(Math.cos(turn) + 1) * 4) * (1 - gait) > 0.5;
      at(walker, 0, zk, () =>
        person(g, mixn(88, 162, gr), gr, walk, gait, turn, {
          wave: hi && (pos < 90 || pos > END - 90),
          bag: si > 0.55 && si < LAST - 0.1,
        }),
      );
    }
  }
  /* fireflies, and the links they learn to make */
  const lk = linked(si),
    fl = [];
  for (let i = 0; i < 52; i++) {
    const z = pos + 170 + ((((i * 97.3 - pos) % 1500) + 1500) % 1500),
      x = cx(z) + (rnd(i) - 0.5) * 1000 + (still ? 0 : Math.sin(t * 0.6 + i) * 24),
      p = P(x, 44 + rnd(i + 9) * 230 + (still ? 0 : Math.sin(t * 0.9 + i * 2) * 14), z),
      a = (still ? 0.7 : 0.55 + 0.45 * Math.sin(t * 2 + i * 1.9)) * clamp(si * 0.5 + 0.15);
    if (p[0] > 0 && p[0] < W) fl.push([p[0], p[1], p[2], a]);
  }
  if (lk) {
    const m = (34 + lk * 21) * K;
    g.lineWidth = 1.1;
    for (let i = 0; i < fl.length; i++) {
      let n = 0;
      for (let j = i + 1; j < fl.length && n < lk; j++) {
        const d = Math.hypot(fl[i][0] - fl[j][0], fl[i][1] - fl[j][1]);
        if (d < m && fl[i][2] < 1.5 && fl[j][2] < 1.5) {
          n++;
          g.beginPath();
          g.moveTo(fl[i][0], fl[i][1]);
          g.lineTo(fl[j][0], fl[j][1]);
          g.strokeStyle = `rgba(255,236,180,${(1 - d / m) * (0.22 + lk * 0.11)})`;
          g.stroke();
        }
      }
    }
  }
  for (const [x, y, s, a] of fl) {
    g.fillStyle = `rgba(246,232,170,${a * 0.14})`;
    g.beginPath();
    g.arc(x, y, Math.min(9 * s + 2, 13), 0, 7);
    g.fill();
    g.fillStyle = `rgba(255,246,205,${a})`;
    g.beginPath();
    g.arc(x, y, Math.min(1.9 * s + 0.6, 3.4), 0, 7);
    g.fill();
  }
}

/* ---------- words over the picture ---------- */
const go = (i) =>
  scrollTo({ top: clamp(i, 0, LAST) * GAP * PX, behavior: still ? "auto" : "smooth" });
$("trail") ||
  document
    .querySelector("#stage")
    .insertAdjacentHTML(
      "beforeend",
      '<nav id="trail" class="ui" aria-label="Stops on the trail">' +
        PLACES.map((p) => `<button aria-label="${p.n}"><span>${p.n}</span></button>`).join("") +
        "</nav>",
    );
const dots = [...$("trail").children];
dots.forEach((b, i) => (b.onclick = () => go(i)));
$("prev").onclick = () => go(cur - 1);
$("next").onclick = () => go(cur + 1);
function arrive(n) {
  cur = n;
  const p = PLACES[n];
  $("words").innerHTML = n
    ? `<h2>${p.h2}</h2>` +
      (p.p ? `<p>${p.p}</p>` : "") +
      (p.links
        ? `<nav aria-label="Contact">${p.links.map((l) => `<a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join("")}</nav>`
        : "")
    : "<h2>Scroll to walk in</h2><p>Each lit house holds problems I have solved. Click a logo to see which.</p>";
  $("me").textContent = p.who;
  $("ai").textContent = p.ai;
  $("era").classList.toggle("on", n > 0);
  $("enter").hidden = !p.rooms;
  $("prev").disabled = !n;
  $("next").disabled = n == LAST;
  dots.forEach((b, i) => {
    b.className = i < n ? "done" : "";
    i == n ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current");
  });
}

/* ---------- pointer, keys, loop ---------- */
const hit = (e) => {
  for (let i = hits.length - 1; i >= 0; i--) {
    const h = hits[i],
      b = h.q;
    if (e.clientX > b[0] && e.clientX < b[2] && e.clientY > b[1] && e.clientY < b[3]) return h;
  }
  return null;
};
cv.addEventListener("pointermove", (e) => {
  hover = e.pointerType == "touch" ? null : hit(e);
  cv.style.cursor = hover ? "pointer" : "";
  if (still) step(0);
});
cv.addEventListener("pointerleave", () => (hover = null));
cv.addEventListener("click", (e) => {
  const h = hit(e);
  if (h) enter(h.i, h.r);
});
$("enter").onclick = () => enter(cur);
addEventListener("keydown", (e) => {
  if ($("dlg").open || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key == "ArrowRight") go(cur + 1);
  if (e.key == "ArrowLeft") go(cur - 1);
  if (e.key == "Enter" && document.activeElement == document.body && PLACES[cur].rooms) enter(cur);
});
let walk = 0,
  gait = 0,
  turn = Math.PI,
  back = 0,
  quiet = 0,
  last = 0;
const mixn2 = (a, b, k) => a + (b - a) * k;
const endX = () => cx(END + SITE) + site(LAST).sg * 190 - site(LAST).sg * 95;
function step(dt) {
  const goal = clamp(scrollY / PX, 0, END),
    was = pos;
  pos = still ? goal : pos + (goal - pos) * (1 - Math.exp(-dt * 7));
  const dz = pos - was;
  if (dt || still) {
    /* he walks at a walking pace, however fast the page is thrown */
    const v = dt ? Math.abs(dz) / dt : 0,
      si = pos / GAP,
      k = 1 - Math.exp(-dt * 6);
    walk += Math.min(v / mixn(26, 40, grown(si)), 8.2) * dt;
    gait += (clamp(v / 90) - gait) * (still ? 1 : k);
    if (Math.abs(dz) > 0.4) {
      back = dz < 0 ? 1 : 0;
      quiet = 0;
    } else quiet += dt;
    if (quiet > 1.4) back = 0;
    const head = Math.atan((cx(pos + KID + 45) - cx(pos + KID - 45)) / 90) * 0.8,
      facing = pos < 40 || pos > END - 40 ? Math.PI : back ? Math.PI + head : head;
    let d = (facing - turn) % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2;
    if (d < -Math.PI) d += Math.PI * 2;
    turn += d * (still ? 1 : 1 - Math.exp(-dt * 5.5));
  }
  if (dz) {
    const vx = (cx(pos + BALL + 4) - cx(pos + BALL - 4)) / 8;
    spin(-1, 0, -vx, ((dz * Math.hypot(1, vx)) / R) * 0.55);
  }
  const n = clamp(Math.round(pos / GAP), 0, LAST),
    s = site(n),
    nr = n ? clamp(1 - Math.abs(pos - n * GAP) / 520) : 0,
    e = nr * nr * (3 - 2 * nr),
    tx = cx(pos + 560) * 0.8 + cx(pos + 250) * 0.2;
  const half = W / 2 / ((F / SITE) * K),
    bx = n ? cx(s.z) + s.sg * (n == LAST ? 190 : off(PLACES[n])) : 0,
    stop =
      n == LAST
        ? bx - s.sg * 95
        : bx - s.sg * Math.max(20, Math.min(235, half - (PLACES[n].w || 0) / 2 - 26));
  const want = mixn(tx, stop, e);
  camX = still || !dt ? want : camX + (want - camX) * (1 - Math.exp(-dt * 6));
  const st = ballStage(pos / GAP);
  if (st != stage) {
    stage = st;
    flash = still ? 0 : 1;
  }
  flash = Math.max(0, flash - dt * 1.3);
  if (n != cur) arrive(n);
  const hz = clamp(pos / 520);
  $("hero").style.opacity = $("stage").classList.contains("in") ? 0 : 1 - hz;
  $("hero").style.transform = `translateY(${-hz * 60}px) scale(${1 + hz * 0.25})`;
  $("hero").style.visibility = hz == 1 ? "hidden" : "";
  frame();
}
/* slow machines get a lighter picture */
const tune = (dt) => {
  slow = dt > 0.03 ? slow + 1 : Math.max(0, slow - 1);
  if (slow > 45 && cap > 1) {
    cap -= 0.5;
    slow = 0;
    size();
  }
};
function loop(ms) {
  const dt = Math.min((ms - last) / 1000, 0.05);
  last = ms;
  t += dt;
  tune(dt);
  if (!$("dlg").open) step(dt);
  if (!still) requestAnimationFrame(loop);
}
addEventListener("resize", () => {
  const a = pos;
  size();
  scrollTo(0, a * PX);
  if (still) step(0);
});
if (still) addEventListener("scroll", () => step(0), { passive: true });
size();
pos = clamp(scrollY / PX, 0, END);
stage = ballStage(pos / GAP);
spin(0.2, 1, 0.3, 0.6);
step(0);
requestAnimationFrame(loop);
Object.values(pic).forEach((m) => m.addEventListener("load", () => still && step(0)));
