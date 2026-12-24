/* The trail: one long shot, painted back to front on a 2D canvas. */
const $ = (i) => document.getElementById(i);
const GAP = 1200,
  PX = 1.3,
  F = 430,
  EY = 210,
  KID = 415,
  BALL = 436,
  SITE = 585,
  R = 25;
const LAST = PLACES.length - 1,
  END = LAST * GAP;
const FONT = "Newsreader,Georgia,serif";
const cv = $("c");
let g = washable(cv.getContext("2d", { alpha: false }));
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
  cur = -1,
  hits = [],
  hover = null,
  flash = 0,
  stage = 0,
  slow = 0,
  cap = 2,
  L = light(0),
  ambient = -1;
/* The winding trail. It is furthest from each tower exactly where the tower stands, so it never
   runs under a wall or curls in behind one, and he can simply follow it. */
const cx = (z) => 140 * Math.cos(((z - SITE - 60) * Math.PI) / GAP);
const mixn2 = (a, b, k) => a + (b - a) * k;
const site = (i) => ({ z: i * GAP + SITE, sg: i % 2 ? 1 : -1 });
/* Where a tower and the camera stand, measured from the road beside the tower. The wall always keeps
   clear of the road, whatever the screen; the camera then fits him on one side and the tower on the other. */
const ROAD = 104,
  CAMP = 300,
  reach = (z) => W / 2 / ((F / z) * K);
const view = () => Math.abs(cx(SITE) - cx(KID)) + Math.min(170, reach(KID) - 46);
const off = ({ w = 0 }) =>
    Math.max(w / 2 + ROAD + 36, view() + Math.min(235, reach(SITE) - w / 2 - 26)),
  aim = (p) => off(p) - view();

/* ---------- logos and room objects ---------- */
const svgURI = (s) => "data:image/svg+xml," + encodeURIComponent(s);
const xml = (h) => {
  const d = document.createElement("div");
  d.innerHTML = h;
  return new XMLSerializer().serializeToString(d.firstElementChild);
};
const objSVG = (o) =>
  xml(
    `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="120" viewBox="0 0 120 80"><style>*{stroke:#4a3b52;stroke-width:2;fill:none;stroke-linejoin:round}.f,.f *{fill:#ffd98a}.d,.d *{fill:#8fc7e8}.r{fill:#f2664f}.rk{stroke:#f2664f;stroke-width:3.6}.k,.n{fill:none}</style>${OBJ[o]}</svg>`,
  );
const pic = {},
  roomOf = {};
PLACES.forEach((p, i) =>
  (p.rooms || []).forEach((r) => {
    r.src = svgURI(LOGO[r.n] || objSVG(r.o));
    const m = new Image();
    m.src = r.src;
    pic[r.n] = m;
    roomOf[r.n] = i;
  }),
);

/* ---------- planting the forest ---------- */
const world = [],
  KINDS = [
    ["oak", 0],
    ["oak", 1],
    ["tall", 2],
    ["pine", 3],
    ["bush", 1],
    ["oak", 2],
    ["bush", 0],
    ["giant", 0],
  ];
for (let z = 160, n = 0; z < END + 3400; z += 31, n++) {
  const zone = Math.min(14, Math.round(z / GAP)),
    deep = clamp(z / END),
    a = rnd(n),
    v =
      a < 0.15
        ? 4
        : a < 0.22
          ? 6
          : a < 0.25 + deep * 0.1
            ? 7
            : a < 0.48
              ? 3
              : a < 0.64
                ? 2
                : a < 0.78
                  ? 5
                  : a < 0.9
                    ? 0
                    : 1;
  const [kind, si] = KINDS[v],
    sets = GROVE[zone],
    set =
      kind == "pine"
        ? zone < 5
          ? "teal"
          : zone < 8
            ? "summer"
            : zone < 10
              ? "teal"
              : "night"
        : sets[(v + zone) % 4];
  const h =
    { oak: 300, tall: 370, pine: 360, bush: 92, giant: 860 }[kind] *
    (0.82 + rnd(n + 9) * 0.42) *
    (kind == "bush" ? 1 : 1 + deep * 0.25);
  world.push({
    z,
    sg: n % 2 ? 1 : -1,
    o: (kind == "giant" ? 300 : kind == "bush" ? 165 : 215) + rnd(n + 500) ** 1.4 * 900,
    kind,
    set,
    seed: si + zone * 3,
    h,
    zone,
    key: [zone, kind, set, si].join(),
  });
}
/* who lives here: [kind, z, side, how far from the trail, size, facing] */
const LIFE = [];
[
  "rabbit",
  "fox",
  "deer",
  "bear",
  "rabbit",
  "deer",
  "fox",
  "rabbit",
  "deer",
  "fox",
  "deer",
  "bear",
].forEach((k, i) => {
  const sd = -site(i).sg;
  LIFE.push({
    k,
    z: i * GAP + 1035 + (i ? 0 : 60),
    sd,
    o: k == "bear" || k == "deer" ? 226 : 190,
    s: { rabbit: 1.15, fox: 1.12, deer: 1.12, bear: 1.12 }[k],
    f: -sd,
    id: i * 1.7,
  });
  if (i % 2)
    LIFE.push({ k: "rabbit", z: i * GAP + 1085, sd, o: 262, s: 0.95, f: sd, id: i * 2.3 + 1 });
});
[
  [2, "fox"],
  [4, "deer"],
  [6, "rabbit"],
  [8, "bear"],
  [10, "fox"],
  [11, "rabbit"],
].forEach(([i, k]) =>
  LIFE.push({
    k,
    z: i * GAP + SITE + 70,
    sd: -site(i).sg,
    o: 235,
    s: 1.05,
    f: site(i).sg,
    id: i * 3.1,
  }),
);
/* leave clearings around the houses, and a clear view of the animals */
const planted = world.filter((w) => {
  for (let i = 1; i <= LAST; i++) {
    const s = site(i),
      d = s.z - w.z;
    if (w.sg == s.sg && d > -130 && d < 580 && w.o < 760) return false;
  }
  for (const a of LIFE) {
    const d = a.z - w.z;
    if (w.sg == a.sd && d > -30 && d < 420 && w.o < a.o + 190) return false;
  }
  return true;
});

let trail = planted;

/* ---------- drawing kit, y goes up ---------- */
let U = 0,
  V = 640,
  S = null;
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
const line = (a, b, c, d, s, w = 2) => {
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
    g.lineWidth = 2;
    g.stroke();
  }
};
const q = (x, y, dz) => {
  const s = V / (V + dz);
  return [U + (x - U) * s, EY + (y - EY) * s];
};
/* a block with a sunlit left, a shaded right */
function box(x, y, w, h, d, f, dk, lt) {
  const c = [x, y],
    b = [x + w, y],
    e = [x + w, y + h],
    k = [x, y + h],
    A = q(x, y, d),
    B = q(x + w, y, d),
    C = q(x + w, y + h, d),
    T = q(x, y + h, d);
  if (x > U) path([c, A, T, k], lt || dk);
  else if (x + w < U) path([b, B, C, e], dk);
  if (y + h < EY) path([k, e, C, T], lt || f);
  path([c, b, e, k], f);
}
/* rooms as a map: more problems solved, bigger room */
function layout(rooms, w, h, vert = 1.25, pow = 0.8) {
  const it = rooms.map((r) => ({ r, v: r.s.length ** pow + 1.1 })).sort((a, b) => b.v - a.v),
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
/* the name under each logo, or beside it in a wide window: on one, two or three lines, whichever comes out largest */
const NAME = (s) => `500 ${s}px ${FONT}`,
  LEAD = 1.02;
let wide = {};
const span = (s) => (wide[s] = wide[s] || ((g.font = NAME(100)), g.measureText(s).width));
function nameFit(n, w, h) {
  const side = w > h * 1.75 ? Math.min(h * 0.72, w * 0.32) : 0,
    tw = side ? w - side - 24 : w - 11,
    tall = side ? 0.8 : 0.46;
  const a = n.split(/ (?!\/)|(?<=-)(?=[a-z])/),
    sp = n.includes(" ") ? " " : "",
    all = [[n]];
  let best = null;
  for (let i = 1; i < a.length; i++) {
    all.push([a.slice(0, i).join(sp), a.slice(i).join(sp)]);
    for (let j = i + 1; j < a.length; j++)
      all.push([a.slice(0, i).join(sp), a.slice(i, j).join(sp), a.slice(j).join(sp)]);
  }
  for (const l of all) {
    const f = Math.min(21, (tw / Math.max(...l.map(span))) * 100, (h * tall) / l.length / LEAD);
    if (!best || f > best.f + 0.6) best = { f, l, side };
  }
  best.w = Math.max(...best.l.map(span)) / 100;
  return best;
}
/* on the front, use the split of windows that leaves the names and logos the most room */
function front(rooms, w, h) {
  let best = null;
  for (const pow of [0.8, 0.6, 0.4, 0.2, 0])
    for (const v of [0.4, 0.55, 0.7, 0.9, 1.25, 1.7, 2.3]) {
      const l = layout(rooms, w, h, v, pow);
      let f = 99,
        m = 99;
      for (const o of l) {
        o.t = nameFit(o.r.n, o.w - 8, o.h - 8);
        f = Math.min(f, o.t.f);
        m = Math.min(m, o.t.side || Math.min(o.w - 8, o.h - 16 - o.t.f * o.t.l.length * LEAD));
      }
      const q = f * 2 + Math.min(f, 17) * 5 + Math.min(m, 44) * 0.4 + pow * 3;
      if (!best || q > best.q) best = { q, l, f };
    }
  for (const o of best.l) o.t.f = Math.min(o.t.f, best.f * 1.2);
  return best.l;
}

/* ---------- storybook houses: wall, wall shade, roof, roof shade, roof light, trim ---------- */
const STYLE = {
  School: ["#fff0d2", "#dcbf95", "#e4574b", "#b53a40", "#ff8a70", "#8c563f"],
  "Continual Engine": ["#dff3ef", "#a3c9cf", "#1f8a93", "#14626f", "#58bdbb", "#3d5a72"],
  Apps: ["#ffe2a0", "#d9ad62", "#4fae5a", "#2f8050", "#92d667", "#8c563f"],
  Rails: ["#f0a184", "#bd6a5c", "#7d3a55", "#592840", "#b35f75", "#5b3346"],
  Messaging: ["#d6ecff", "#94b9e0", "#3f7fd0", "#2a5aa6", "#7fb6f2", "#365a8c"],
  Data: ["#ffe7b8", "#d7ac74", "#f08c3c", "#bd5f2c", "#ffbd6b", "#93583a"],
  Observatory: ["#e6dcfb", "#ad9ddb", "#6a58c4", "#493b98", "#9f8fe8", "#54488c"],
  Cloud: ["#ffe4ec", "#e0a9c0", "#f07fa6", "#c0567f", "#ffb3cb", "#a05073"],
  Platform: ["#ffd98c", "#d8a04c", "#e86f2e", "#b04c26", "#ff9f58", "#7a4a3a"],
  Media: ["#ffd1c2", "#d98e86", "#c23b5e", "#8e2849", "#f0708a", "#6e2f48"],
  "AI lab": ["#d8f6e4", "#96cdb6", "#2fa37c", "#1f7562", "#7fdcae", "#2f6660"],
  Library: ["#f4dcc0", "#c4a07e", "#a5553c", "#7a3a32", "#d98560", "#6e4436"],
  Camp: ["#e9b27c", "#b87a55", "#d5493f", "#9c3038", "#f58366", "#6e4436"],
};
/* a tiled gable, sun on its left half */
function gable(w, y, up, o = 22) {
  const a = -w / 2 - o,
    b = w / 2 + o;
  path(
    [
      [a, y],
      [b, y],
      [0, y + up],
    ],
    S[2],
  );
  path(
    [
      [0, y + up],
      [b, y],
      [b * 0.2, y],
    ],
    S[3],
  );
  for (let r = 1; r < 5; r++) {
    const k = r / 5,
      Y = y + up * k;
    line(a * (1 - k), Y, 0, Y, S[4], 2.4);
    line(0, Y, b * (1 - k), Y, S[3], 2.4);
  }
  line(a - 4, y - 1, 0, y + up + 2, S[4], 6);
  line(0, y + up + 2, b + 4, y - 1, S[3], 6);
}
function eaves(w, y, h, o = 24) {
  path(
    [
      [-w / 2 - o, y],
      [w / 2 + o, y],
      [w / 2 - 6, y + h],
      [-w / 2 + 6, y + h],
    ],
    S[2],
  );
  path(
    [
      [w * 0.12, y],
      [w / 2 + o, y],
      [w / 2 - 6, y + h],
      [w * 0.06, y + h],
    ],
    S[3],
  );
  for (let r = 1; r < 3; r++)
    line(
      -w / 2 - o + r * 10,
      y + (h * r) / 3,
      w / 2 + o - r * 10,
      y + (h * r) / 3,
      r == 2 ? S[4] : S[3],
      2,
    );
}
const puffs = (l, a, b, c) => {
  l.forEach((p) => disc(...p, a));
  l.forEach((p) => disc(p[0] - 5, p[1] + 7, p[2] * 0.84, b));
  l.forEach((p) => disc(p[0] - p[2] * 0.22, p[1] + p[2] * 0.3, p[2] * 0.46, c));
};
const TOP = {
  School(w, h) {
    gable(w, h, 82);
    box(-22, h + 54, 44, 50, 30, S[0], S[1]);
    path(
      [
        [-32, h + 102],
        [32, h + 102],
        [0, h + 142],
      ],
      S[2],
    );
    path(
      [
        [0, h + 142],
        [32, h + 102],
        [6, h + 102],
      ],
      S[3],
    );
    rect(-14, h + 60, 28, 34, "#6b4a58");
    g.save();
    g.translate(0, -h - 92);
    g.rotate(still ? 0 : Math.sin(t * 1.6) * 0.2);
    path(
      [
        [-9, -15],
        [9, -15],
        [6, 2],
        [-6, 2],
      ],
      "#ffd257",
    );
    disc(0, -17, 3, "#c98a2e");
    g.restore();
  },
  "Continual Engine"(w, h) {
    gable(w, h, 92);
    /* an eye that reads pictures */ g.beginPath();
    g.ellipse(0, -h - 38, 38, 22, 0, 0, 7);
    g.fillStyle = "#ffffff";
    g.fill();
    const lk = still ? 0 : Math.sin(t * 0.6) * 9;
    disc(lk, h + 38, 15, "#f2a03c");
    disc(lk, h + 38, 7.5, "#3a2a40");
    disc(lk - 4, h + 43, 3.4, "#ffffff");
    g.beginPath();
    g.ellipse(0, -h - 38, 38, 22, 0, 0, 7);
    g.strokeStyle = S[5];
    g.lineWidth = 4;
    g.stroke();
  },
  Apps(w, h) {
    puffs(
      [
        [-128, h + 26, 60],
        [128, h + 26, 58],
        [-64, h + 66, 68],
        [70, h + 70, 64],
        [0, h + 92, 70],
      ],
      S[3],
      S[2],
      S[4],
    );
  },
  Rails(w, h) {
    eaves(w, h, 38);
    box(-28, h + 36, 56, 64, 40, S[0], S[1]);
    path(
      [
        [-38, h + 98],
        [38, h + 98],
        [0, h + 134],
      ],
      S[2],
    );
    path(
      [
        [0, h + 134],
        [38, h + 98],
        [8, h + 98],
      ],
      S[3],
    );
    disc(0, h + 68, 21, "#fff8e6", S[5]);
    const a = still ? 1 : t * 0.12;
    line(0, h + 68, Math.sin(a) * 15, h + 68 + Math.cos(a) * 15, "#3a2a40", 2.6);
    line(0, h + 68, Math.sin(a / 12 + 2) * 10, h + 68 + Math.cos(a / 12 + 2) * 10, "#3a2a40", 3);
  },
  Messaging(w, h) {
    eaves(w, h, 26, 16);
    for (const s of [-1, 1]) line(s * 34, h + 26, 0, h + 130, S[5], 4);
    for (let i = 0; i < 4; i++)
      line(-27 + i * 7, h + 40 + i * 23, 27 - i * 7, h + 40 + i * 23, S[5], 2.6);
    disc(0, h + 134, 8, "#f2554a");
    for (let i = 0; i < 3; i++) {
      const f = ((still ? 0.4 : t * 0.3) + i / 3) % 1;
      g.globalAlpha *= 1 - f;
      for (const a of [-0.6, Math.PI - 0.6]) {
        g.beginPath();
        g.arc(0, -h - 134, 16 + f * 62, a, a + 1.2);
        g.strokeStyle = "#ffffff";
        g.lineWidth = 3.4;
        g.stroke();
      }
      g.globalAlpha /= 1 - f || 1;
    }
  },
  Data(w, h) {
    for (let i = 0; i < 3; i++) {
      const a = w / 3,
        x = -w / 2 + i * a,
        up = [44, 72, 34][i];
      for (const [c, l, r] of [
        [S[2], 4, a - 4],
        [S[4], 8, a * 0.34],
        [S[3], a * 0.68, a - 4],
      ]) {
        g.beginPath();
        g.moveTo(x + l, -h);
        g.lineTo(x + l, -h - up);
        g.quadraticCurveTo(
          x + l + 2,
          -h - up - 26 * (c == S[2] ? 1 : 0.6),
          x + (l + r) / 2,
          -h - up - (c == S[2] ? 32 : 26),
        );
        g.quadraticCurveTo(x + r - 2, -h - up - 26 * (c == S[2] ? 1 : 0.6), x + r, -h - up);
        g.lineTo(x + r, -h);
        g.closePath();
        g.fillStyle = c;
        g.fill();
      }
      for (let y = 18; y < up; y += 20) line(x + 4, h + y, x + a - 4, h + y, S[1], 2);
    }
  },
  Observatory(w, h) {
    const r = w * 0.36;
    g.save();
    g.translate(18, -h - 58);
    g.rotate(-0.98);
    g.fillStyle = "#ffe9b8";
    g.fillRect(0, -12, 90, 24);
    g.fillStyle = "#d9a95a";
    g.fillRect(0, 3, 90, 9);
    g.fillStyle = "#fff8e6";
    g.fillRect(84, -16, 10, 32);
    g.restore();
    disc(0, h, r, S[2], null, Math.PI, 0);
    g.save();
    g.beginPath();
    g.arc(0, -h, r, Math.PI, 0);
    g.clip();
    disc(-r * 0.36, h + r * 0.34, r * 0.62, S[4]);
    disc(-r * 0.3, h + r * 0.1, r * 0.72, S[2]);
    disc(r * 1.1, h, r * 0.9, S[3]);
    g.restore();
    g.beginPath();
    g.moveTo(16, -h);
    g.quadraticCurveTo(30, -h - r * 0.6, 20, -h - r * 0.98);
    g.lineTo(52, -h - r * 0.88);
    g.quadraticCurveTo(62, -h - r * 0.4, 48, -h);
    g.fillStyle = "#2b2358";
    g.fill();
    for (const [x, y] of [
      [30, 0.4],
      [42, 0.62],
      [34, 0.8],
    ])
      disc(x, h + r * y, 1.8, "#fff3b0");
    rect(-w / 2 - 10, h, w + 20, 10, S[5]);
  },
  Cloud(w, h) {
    for (const x of [-84, -28, 28, 84]) line(x, h, x * 0.86, h + 74, S[5], 2.4);
    puffs(
      [
        [-100, h + 88, 32],
        [-54, h + 112, 42],
        [6, h + 126, 50],
        [62, h + 108, 40],
        [104, h + 88, 30],
        [0, h + 86, 40],
        [-50, h + 84, 34],
        [54, h + 84, 34],
      ],
      "#c3cdf0",
      "#eef2ff",
      "#ffffff",
    );
  },
  Platform(w, h) {
    const x = -w / 2 + 40,
      T = h + 134;
    for (let i = 0; i < 5; i++) {
      line(x - 12, h + i * 27, x + 12, h + i * 27 + 27, S[3], 3);
    }
    line(x - 12, h, x - 12, T, S[2], 5);
    line(x + 12, h, x + 12, T, S[3], 5);
    rect(x - 42, T, w * 0.84, 14, S[2]);
    for (let i = 0; i < 12; i++)
      line(
        x - 40 + i * w * 0.07,
        T + (i % 2 ? 13 : 1),
        x - 40 + (i + 1) * w * 0.07,
        T + (i % 2 ? 1 : 13),
        S[4],
        2,
      );
    path(
      [
        [x - 13, T + 14],
        [x + 13, T + 14],
        [x, T + 42],
      ],
      S[2],
    );
    const X = still ? 70 : 60 + Math.sin(t * 0.32) * 70;
    line(X, T, X, h + 74, S[5], 2);
    rect(X - 42, h + 38, 84, 36, "#3f9fd6");
    rect(X + 14, h + 38, 28, 36, "#2b76ae");
    for (let i = 1; i < 7; i++)
      line(X - 42 + i * 12, h + 42, X - 42 + i * 12, h + 70, "#7fcdf5", 2);
  },
  Media(w, h) {
    rect(-w / 2 - 12, h, w + 24, 18, S[2]);
    for (let i = 0; i < 17; i++) {
      const v = still ? 1 : 0.5 + 0.5 * Math.sin(t * 3 - i * 0.9);
      disc(-w / 2 + 2 + (i * (w - 4)) / 16, h + 9, 4.6, v > 0.5 ? "#fff3a0" : "#ffb84d");
    }
    for (const [x, r, d, c, e] of [
      [-62, 48, 1, "#5a86d8", "#3a5fae"],
      [56, 35, -1, "#ffc04d", "#d08f2a"],
    ]) {
      g.save();
      g.translate(x, -h - 26 - r);
      g.rotate((d * pos) / 220);
      disc(0, 0, r, c, e);
      for (let i = 0; i < 5; i++)
        disc(
          Math.cos(i * 1.257) * r * 0.58,
          Math.sin(i * 1.257) * r * 0.58,
          r * 0.22,
          "#fff8e6",
          e,
        );
      disc(0, 0, r * 0.12, "#f2554a");
      g.restore();
    }
  },
  "AI lab"(w, h) {
    const r = w * 0.4;
    g.globalAlpha *= 0.8;
    disc(0, h, r, "#cff5ff", null, Math.PI, 0);
    g.globalAlpha /= 0.8;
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
      ],
      col = ["#f2664f", "#ffc04d", "#4fae5a", "#3f9fd6", "#a06ad6"];
    for (let i = 0; i < n.length; i++)
      for (let j = i + 1; j < n.length; j++)
        if (Math.hypot(n[i][0] - n[j][0], n[i][1] - n[j][1]) < 62) {
          const f = still ? 1 : 0.5 + 0.5 * Math.sin(t * 1.6 + i * 1.7 + j);
          line(n[i][0], h + n[i][1], n[j][0], h + n[j][1], f > 0.5 ? "#f2a03c" : "#5aa89a", 2.6);
        }
    n.forEach((a, i) => {
      disc(a[0], h + a[1], 9, col[i % 5]);
      disc(a[0] - 2.6, h + a[1] + 2.8, 2.8, "#ffffff");
    });
    disc(0, h, r, null, "#ffffff", Math.PI, 0);
    g.lineWidth = 6;
    g.beginPath();
    g.arc(0, -h, r * 0.88, Math.PI * 1.1, Math.PI * 1.36);
    g.strokeStyle = "#ffffff";
    g.stroke();
  },
  Library(w, h) {
    let y = h;
    for (const [a, b, c, d] of [
      [w + 20, 24, "#3f7fd0", "#2a5aa6"],
      [w * 0.82, 26, "#4fae5a", "#2f8050"],
      [w * 0.9, 22, "#e4574b", "#b53a40"],
      [w * 0.64, 24, "#ffc04d", "#d08f2a"],
    ]) {
      const x = -a / 2 + ((y % 3) - 1) * 9;
      rect(x, y, a, b, c);
      rect(x, y, a, 6, d);
      rect(x + a - 18, y + 4, 18, b - 8, "#fff3d6");
      rect(x + 14, y, 7, b, "#fff3a0");
      y += b;
    }
    path(
      [
        [-70, y + 2],
        [0, y + 10],
        [0, y + 54],
        [-70, y + 44],
      ],
      "#fffdf2",
    );
    path(
      [
        [70, y + 2],
        [0, y + 10],
        [0, y + 54],
        [70, y + 44],
      ],
      "#eadfc4",
    );
    for (let i = 0; i < 3; i++) {
      line(-58, y + 18 + i * 9, -10, y + 23 + i * 9, "#c9b89a", 2);
      line(58, y + 18 + i * 9, 10, y + 23 + i * 9, "#bba98a", 2);
    }
  },
};
const ivy = (x, y, n, s) => {
  for (let i = 0; i < n; i++) {
    const a = rnd(s + i),
      X = x + (rnd(s + i + 50) - 0.5) * 40,
      Y = y - a * 120,
      r = 5 + rnd(s + i + 90) * 5;
    g.beginPath();
    g.ellipse(X, -Y, r, r * 0.6, a * 5, 0, 7);
    g.fillStyle = ["#2f8a55", "#58b552", "#a4da5c"][i % 3];
    g.fill();
  }
};

function house(i, p) {
  const w = p.w,
    h = p.h,
    b = p.lift || p.b || 18;
  if (p.q < 1) {
    g.scale(p.q, p.q);
  }
  S = STYLE[p.n];
  g.beginPath();
  g.ellipse(w * 0.12, 2, w * 0.66, 22, 0, 0, 7);
  g.fillStyle = "rgba(20,60,60,.3)";
  g.fill();
  if (p.n == "Apps") {
    path(
      [
        [-46, -4],
        [46, -4],
        [26, 40],
        [26, b],
        [-26, b],
        [-24, 40],
      ],
      "#8b5b47",
    );
    path(
      [
        [10, -4],
        [46, -4],
        [26, 40],
        [26, b],
        [8, b],
      ],
      "#5b3b3d",
    );
    path(
      [
        [-46, -4],
        [-26, -4],
        [-16, 40],
        [-18, b],
        [-26, b],
        [-24, 40],
      ],
      "#cf9a68",
    );
    line(72, 0, 60, b, "#c98f5a", 5);
    line(98, 0, 86, b, "#a5653a", 5);
    for (let y = 14; y < b; y += 17) line(71 - y * 0.11, y, 97 - y * 0.11, y, "#c98f5a", 4);
    path(
      [
        [-w / 2, b],
        [-26, b],
        [-18, b - 54],
      ],
      "#8b5b47",
    );
    path(
      [
        [w / 2, b],
        [26, b],
        [18, b - 54],
      ],
      "#5b3b3d",
    );
  } else if (p.n == "Cloud") {
    const l = [];
    for (let j = 0; j < 7; j++) l.push([-w / 2 + 8 + (j * (w - 16)) / 6, 36 + (j % 2) * 12, 40]);
    puffs(l, "#b9c6ee", "#e9efff", "#ffffff");
  } else {
    box(-w / 2 - 14, 0, w + 28, b, 130, "#b9b4c0", "#8a8598", "#d9d5dc");
    for (let j = 0; j < 9; j++)
      line(
        -w / 2 - 14 + (j * (w + 28)) / 9 + (j % 2) * 9,
        2,
        -w / 2 - 14 + (j * (w + 28)) / 9 + (j % 2) * 9,
        b - 3,
        "#9a95a6",
        2,
      );
  }
  box(-w / 2, b, w, h + 48, 110, S[0], S[1], S[0]);
  for (let y = b + 18; y < b + h; y += 18) line(-w / 2, y, w / 2, y, S[1], 1);
  hits.push({ i, q: rectScreen(-w / 2, b, w, h + 48) });
  /* the windows carry the logos and stay bright at any hour */
  (p.lay = p.lay || front(p.rooms, w - 16, h - 8)).forEach((o) => {
    const x = -w / 2 + 8 + o.x + 3.5,
      y = b + h + 1 - o.y - o.h + 3,
      ww = o.w - 7,
      hh = o.h - 7,
      hot = hover && hover.r == o.r;
    rect(x - 3, y - 3, ww + 6, hh + 6, hot ? "#f2554a" : S[5]);
    wash.on = false;
    rect(x, y, ww, hh, "#fffaf0");
    path(
      [
        [x, y],
        [x + ww, y],
        [x + ww, y + hh * 0.5],
      ],
      "#fff0d0",
    );
    const m = pic[o.r.n],
      q = o.t,
      th = q.f * LEAD * q.l.length,
      pad = Math.min(8, hh * 0.07),
      lh = hh - th - pad * 2.4,
      bx = q.side || ww * 0.72,
      by = q.side || lh * 0.94;
    let a = q.side,
      c = 0;
    if (m.complete && m.naturalWidth) {
      const s = Math.min(bx / m.naturalWidth, by / m.naturalHeight, 0.92);
      a = m.naturalWidth * s;
      c = m.naturalHeight * s;
    }
    const lx = q.side ? x + (ww - a - 9 - q.w * q.f) / 2 : x + ww / 2 - a / 2,
      ly = q.side ? y + hh / 2 : y + hh - pad - lh / 2;
    if (c) g.drawImage(m, lx, -ly - c / 2, a, c);
    g.font = NAME(q.f);
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = "#33304f";
    q.l.forEach((s, j) =>
      g.fillText(
        s,
        q.side ? lx + a + 9 + (q.w * q.f) / 2 : x + ww / 2,
        -((q.side ? y + hh / 2 - th / 2 : y + pad * 0.8) + th - (j + 0.5) * q.f * LEAD),
      ),
    );
    wash.on = true;
    hits.push({ i, r: o.r, q: rectScreen(x, y, ww, hh) });
  });
  if (p.n != "Cloud") {
    ivy(-w / 2 - 8, b + h * 0.8, 26, i * 9);
    ivy(w / 2 + 10, b + h * 0.5, 16, i * 9 + 40);
  }
  rect(-w / 2 - 6, b + h, w + 12, 48, S[5]);
  rect(-w / 2 - 6, b + h + 43, w + 12, 5, S[4]);
  wash.on = false;
  let f = 34;
  g.font = `500 ${f}px ${FONT}`;
  const tw = g.measureText(p.n).width;
  if (tw > w - 14) g.font = `500 ${(f * (w - 14)) / tw}px ${FONT}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = "#fffaf0";
  g.fillText(p.n, 0, -(b + h + 23));
  wash.on = true;
  {
    const k = p.k || 1;
    g.save();
    g.translate(0, -b - h - 48);
    if (/Apps|Cloud/.test(p.n)) g.scale(1, k);
    else g.scale(k, k);
    TOP[p.n](/Apps|Cloud|Obs|AI/.test(p.n) ? w : w / k, 0);
    g.restore();
  }
}
function rectScreen(x, y, w, h) {
  const m = g.getTransform(),
    a = m.transformPoint({ x, y: -y - h }),
    b = m.transformPoint({ x: x + w, y: -y });
  return [a.x / D, a.y / D, b.x / D, b.y / D];
}
function camp() {
  S = STYLE.Camp;
  g.save();
  g.translate(8, 0);
  hut = rectScreen(-110, 0, 220, 190);
  box(-95, 0, 190, 106, 110, S[0], S[1], S[0]);
  for (let y = 16; y < 104; y += 16) line(-95, y, 95, y, S[1], 3);
  gable(190, 104, 92, 18);
  wash.on = false;
  rect(-78, 38, 50, 42, "#fff0b8");
  line(-53, 38, -53, 80, S[5], 4);
  line(-78, 59, -28, 59, S[5], 4);
  rect(-6, 0, 52, 82, "#ffd98a");
  disc(38, 40, 3, S[5]);
  g.font = `500 28px ${FONT}`;
  g.textAlign = "center";
  g.fillStyle = "#fffaf0";
  g.fillText("Camp", 0, -124);
  wash.on = true;
  g.restore();
}
function fire(x) {
  const gl = g.createRadialGradient(x, -30, 4, x, -20, 230);
  gl.addColorStop(0, "rgba(255,190,110,.6)");
  gl.addColorStop(1, "rgba(255,130,60,0)");
  g.globalCompositeOperation = "screen";
  g.fillStyle = gl;
  g.fillRect(x - 230, -250, 460, 460);
  g.globalCompositeOperation = "source-over";
  line(x - 32, 4, x + 28, 15, "#8b5b47", 11);
  line(x + 32, 4, x - 28, 15, "#5b3b3d", 11);
  wash.on = false;
  for (const [s, c] of [
    [1, "#f2553a"],
    [0.7, "#ff9c3f"],
    [0.38, "#fff0a8"],
  ]) {
    const f = still ? 0 : Math.sin(t * 6 + s * 7) * 5,
      h = 82 * s;
    g.beginPath();
    g.moveTo(x - 26 * s, -10);
    g.bezierCurveTo(x - 38 * s, -h * 0.5, x - 6 + f, -h * 0.6, x + f, -h - 8);
    g.bezierCurveTo(x + 8 + f, -h * 0.55, x + 36 * s, -h * 0.45, x + 26 * s, -10);
    g.closePath();
    g.fillStyle = c;
    g.fill();
  }
  wash.on = true;
}
function sign(p, near, d, i) {
  /* a stone for each moment in AI, with a bird on it by day and an owl by night */
  g.beginPath();
  g.ellipse(8, 0, 66, 10, 0, 0, 7);
  g.fillStyle = "rgba(20,60,60,.3)";
  g.fill();
  path(
    [
      [-50, 0],
      [52, 0],
      [46, 92],
      [24, 128],
      [-20, 132],
      [-46, 98],
    ],
    "#a9b2c4",
  );
  path(
    [
      [-50, 0],
      [-26, 0],
      [-24, 94],
      [-20, 132],
      [-46, 98],
    ],
    "#d5dbe6",
  );
  path(
    [
      [52, 0],
      [46, 92],
      [24, 128],
      [30, 80],
      [34, 0],
    ],
    "#7f8aa3",
  );
  for (let j = 0; j < 14; j++) {
    g.beginPath();
    g.ellipse(
      -46 + rnd(i * 9 + j) * 60,
      -rnd(i * 5 + j) * 24 - (j % 4 ? 0 : 96),
      9,
      5,
      rnd(j) * 3,
      0,
      7,
    );
    g.fillStyle = j % 2 ? "#5fae55" : "#a4da5c";
    g.fill();
  }
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = "#33304f";
  g.font = `500 34px ${FONT}`;
  g.fillText(p.stone[0], 3, -90);
  const ws = p.stone[1].split(/, | (?=in |R1|agents|editing|weights|parts)/);
  let f = 17;
  g.font = `500 ${f}px ${FONT}`;
  const m = Math.max(...ws.map((s) => g.measureText(s).width));
  if (m > 82) g.font = `500 ${(f * 82) / m}px ${FONT}`;
  ws.forEach((s, j) => g.fillText(s, 3, -60 + j * 20));
  g.save();
  if (i > 9) {
    g.translate(0, -130);
    ANIMAL.owl(g, i);
  } else {
    const go = still ? 0 : clamp((560 - d) / 330);
    g.translate(go * 170 * (i % 2 ? -1 : 1), -131 - go * go * 260);
    g.scale((i % 2 ? -1 : 1) * 1.35, 1.35);
    ANIMAL.bird(g, i, go > 0 ? 1 : 0);
  }
  g.restore();
}
const grown = (i) => clamp((i - 0.3) / (LAST - 3)) ** 0.85;
const linked = (i) => (i < 9.5 ? 0 : i < 11 ? 2 : 4);

/* ---------- one frame ---------- */
/* measured after the words change, so the grass always sits just above them */
const ROOF = {
    School: 142,
    "Continual Engine": 94,
    Apps: 164,
    Rails: 136,
    Messaging: 160,
    Data: 106,
    Observatory: 150,
    Cloud: 178,
    Platform: 178,
    Media: 124,
    "AI lab": 142,
    Library: 152,
  },
  roofOf = (p) => ROOF[p.n];
/* Words never sit on a picture. Each house has to end below whatever is written above it, on any
   screen: first the roof gets lower, then the walls, and as a last resort the whole house. */
const SIGN = 48,
  topOf = (p) => (p.lift + p.h + SIGN + roofOf(p) * p.k) * p.q;
let words = [],
  hut = null;
function fit() {
  const s = (F / SITE) * K,
    base = hor + EY * s,
    box = (e) => e.getBoundingClientRect(),
    keep = [$("me").textContent, $("ai").textContent],
    bar = [...document.querySelectorAll("#switch, #trail")].filter((e) => e.offsetWidth);
  PLACES.forEach((p, i) => {
    if (!p.w) return;
    $("me").textContent = p.who;
    $("ai").textContent = p.ai;
    const x = W / 2 + site(i).sg * aim(p) * s,
      r = (p.w / 2 + 40) * s;
    let low = 12;
    for (const e of [...bar, ...$("era").children]) {
      const q = box(e);
      if (q.right > x - r && q.left < x + r && q.top < H * 0.4) low = Math.max(low, q.bottom);
    }
    const room = (base - low - 10) / s,
      C = roofOf(p),
      was = p.h;
    let b = p.b0,
      h = p.h1,
      k = 1;
    const need = () => b + h + SIGN + C * k;
    if (need() > room) b = Math.max(Math.min(b, 62), b - need() + room);
    for (const [kk, hh] of [
      [0.62, 1],
      [0.62, 0.74],
      [0.4, 0.74],
      [0.4, 0.56],
    ]) {
      if (need() > room) k = Math.max(kk, k - (need() - room) / C);
      if (need() > room) h = Math.max(hh * p.h1, h - (need() - room));
    }
    p.lift = b;
    p.h = h;
    p.k = k;
    p.q = Math.min(1, room / need());
    if (Math.abs(was - h) > 0.5) p.lay = null;
  });
  $("me").textContent = keep[0];
  $("ai").textContent = keep[1];
  /* the title stays above the first house */
  const hero = $("hero"),
    t0 = hero.style.transform,
    p = PLACES[1],
    z = site(1).z,
    q = (F / z) * K,
    hx = W / 2 + (cx(z) + site(1).sg * off(p) - camAt(0)) * q,
    hr = (p.w / 2 + 40) * q,
    roof = hor + EY * q - topOf(p) * q;
  hero.style.transform = "none";
  for (let v = 1; v > 0.5; v -= 0.05) {
    hero.style.setProperty("--fit", v);
    words = [...hero.children].map((e) => {
      const r = document.createRange();
      r.selectNodeContents(e);
      return r.getBoundingClientRect();
    });
    if (words.every((r) => r.bottom < roof - 6 || r.right < hx - hr || r.left > hx + hr)) break;
  }
  hero.style.transform = t0;
}
/* 1 in the open, 0 behind the title while it shows */
const behind = (x, y, w, h) =>
  pos < 380 &&
  words.some((r) => x + w > r.left - 6 && x < r.right + 6 && y < r.bottom + 6 && y + h > r.top)
    ? clamp(pos / 380)
    : 1;
/* 1 in the open, 0 in front of a house, so nothing drifts over a name */
const bare = (x, y) => {
  let m = 0;
  for (const h of hut ? [...hits, { q: hut }] : hits)
    if (!h.r) m = Math.max(m, Math.min(x - h.q[0], h.q[2] - x, y - h.q[1], h.q[3] - y));
  return 1 - clamp(m / 9);
};
function size() {
  W = innerWidth;
  H = $("stage").clientHeight;
  D = Math.min(devicePixelRatio || 1, cap);
  cv.width = W * D;
  cv.height = H * D;
  FINE = FINE > 1 ? FINE : clamp(D * (W < 700 ? 0.7 : 0.85), 1, 1.7);
  K = Math.min(H / 820, Math.max(W / 400, 0.8), 1.45);
  hor = H * 0.425;
  $("track").style.height = END * PX + H + "px";
  bankY();
  /* no tree may swing in front of the path as the camera passes it */
  trail = planted.filter((w) => {
    if (w.kind == "bush") return true;
    const hw = (SIZE[w.kind][0] / SIZE[w.kind][1]) * w.h * 0.46,
      lim = Math.min(W * 0.15, 190 * K);
    for (let d = 150; d < 1050; d += 60) {
      const p = w.z - d;
      if (p < 0 || p > END) continue;
      const s = (F / d) * K;
      if ((w.sg * (cx(w.z) - camAt(p)) + w.o - hw) * s < lim * (d < 520 ? 1 : 0.35)) return false;
    }
    return true;
  });
  /* on a phone the widest houses get narrower and taller, so every name stays on screen */
  const room = reach(SITE) + view() - ROAD - 42;
  for (const p of PLACES)
    if (p.w) {
      p.w0 = p.w0 || p.w;
      p.h0 = p.h0 || p.h;
      p.b0 = p.b0 || p.b || 18;
      const w = clamp(room, 240, p.w0);
      if (w != p.w) {
        p.w = w;
        p.lay = null;
      }
      p.h1 = p.h0 * (p.w0 / w) ** 0.8;
    }
  fit();
}
/* where the camera looks at any point: down the trail, or at the house beside it */
function camAt(p) {
  const n = clamp(Math.round(p / GAP), 0, LAST),
    s = site(n),
    nr = n ? clamp((1 - Math.abs(p - n * GAP) / 600) * 1.35) : 0,
    e = nr * nr * (3 - 2 * nr),
    tx = cx(p + 560) * 0.8 + cx(p + 250) * 0.2;
  const bx = n ? cx(s.z) + s.sg * (n == LAST ? CAMP : off(PLACES[n])) : 0,
    stop = n == LAST ? bx - s.sg * 95 : bx - s.sg * aim(PLACES[n]);
  return mixn(tx, stop, e);
}
let bank = 0,
  bankTo = 0;
const bankY = () => {
  bankTo = H - $("cap").offsetHeight - (W < 700 ? 26 : 38) * K;
  if (!bank || still) bank = bankTo;
};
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
/* two paintings of neighbouring hours, dissolved into each other */
function dissolve(get, si, draw) {
  const a = Math.floor(si),
    k = si - a,
    al = g.globalAlpha;
  draw(get(a));
  if (k > 0.02) {
    g.globalAlpha = al * k;
    draw(get(a + 1));
    g.globalAlpha = al;
  }
}

function frame() {
  g.setTransform(D, 0, 0, D, 0, 0);
  hits = [];
  hut = null;
  const si = pos / GAP,
    c = (v) => rgb(v);
  const am = Math.round(si * 25);
  if (am != ambient) {
    ambient = am;
    L = light(si);
    wash.L = L;
    wash.memo.clear();
  }
  wash.on = false;
  /* sky */
  const sky = g.createLinearGradient(0, 0, 0, hor + 10);
  sky.addColorStop(0, c(L.top));
  sky.addColorStop(0.58, c(L.mid));
  sky.addColorStop(1, c(L.low));
  g.fillStyle = sky;
  g.fillRect(0, 0, W, hor + 12);
  if (L.star > 0.02)
    for (let i = 0; i < 130; i++) {
      const z = rnd(i + 77) > 0.86 ? 2.6 : 1.5,
        tw = still ? 0.8 : 0.6 + 0.4 * Math.sin(t * 1.4 + i * 2);
      g.fillStyle = `rgba(255,250,225,${L.star * tw * (0.3 + 0.7 * rnd(i + 50))})`;
      g.fillRect((rnd(i) * W * 1.1 - camX * 0.03 + W) % W, rnd(i + 200) * hor * 0.85, z, z);
    }
  if (L.star > 0.5 && !still) {
    const f = (t * 0.11) % 1;
    if (f < 0.09) {
      const k = f / 0.09,
        x = W * (0.2 + 0.5 * k),
        y = hor * (0.1 + 0.3 * k);
      const sg = g.createLinearGradient(x - 90, y - 46, x, y);
      sg.addColorStop(0, "rgba(255,255,255,0)");
      sg.addColorStop(1, `rgba(255,255,240,${(1 - k) * L.star})`);
      g.strokeStyle = sg;
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(x - 90, y - 46);
      g.lineTo(x, y);
      g.stroke();
    }
  }
  const sx = W * L.sx - camX * 0.04,
    sy = hor * L.sy,
    sr = 30 * K,
    sun = g.createRadialGradient(sx, sy, sr * 0.4, sx, sy, sr * 9);
  sun.addColorStop(0, rgb(L.sun, 0.85));
  sun.addColorStop(0.2, rgb(L.sun, 0.32));
  sun.addColorStop(1, rgb(L.sun, 0));
  g.fillStyle = sun;
  g.fillRect(0, 0, W, hor + 10);
  g.beginPath();
  g.arc(sx, sy, sr, 0, 7);
  g.fillStyle = c(L.sun);
  g.fill();
  if (L.star > 0.5) {
    g.fillStyle = "rgba(190,180,205,.35)";
    for (const [a, b, r] of [
      [-0.3, -0.2, 0.24],
      [0.3, 0.25, 0.3],
      [0.3, -0.42, 0.14],
    ]) {
      g.beginPath();
      g.arc(sx + a * sr, sy + b * sr, r * sr, 0, 7);
      g.fill();
    }
  }
  const drift = still ? 0 : t * 2.2;
  for (const [s, X, Y, z, sp] of [
    [1, 0.08, 0.98, 0.62, 0.6],
    [2, 0.62, 1.0, 0.72, 0.8],
    [3, 0.36, 0.62, 0.4, 1.1],
    [4, 0.92, 0.56, 0.34, 1.3],
  ]) {
    const w = 900 * z * K,
      x = ((((X * W * 1.3 + drift * sp - camX * 0.07 * z) % (W + w)) + W + w) % (W + w)) - w;
    g.globalAlpha = L.star > 0.5 ? 0.75 : 1;
    dissolve(
      (k) => cloud(s, k),
      si,
      (i) => g.drawImage(i, x, hor * Y - 380 * z * K, w, 380 * z * K),
    );
    g.globalAlpha = 1;
  }
  /* cranes crossing the sky */
  if (si < 10.4) {
    const n = 6,
      X = ((t * 13) % (W * 1.7)) - W * 0.3,
      Y = hor * 0.3;
    for (let i = 0; i < n; i++) {
      const k = i < 3 ? i : i - 5.5;
      crane(
        g,
        X - Math.abs(k) * 27 * K,
        Y + k * 15 * K + Math.sin(t * 0.7 + i) * 3,
        (9.5 - Math.abs(k)) * K,
        t * 3.4 + i * 0.8,
        rgb(mix(L.cloud, "#ffffff", 0.4)),
      );
    }
  }
  /* hills and far woods */
  for (const [b, a, par, k, sd] of [
    [70, 74, 0.05, 0.25, 2],
    [36, 50, 0.1, 0.55, 9],
  ]) {
    g.beginPath();
    g.moveTo(-5, hor + 9);
    for (let x = -5; x <= W + 14; x += 14) {
      const u = (x / K + camX * par * 4) / 130 + sd;
      g.lineTo(
        x,
        hor -
          (b + a * (Math.sin(u) * 0.5 + Math.sin(u * 2.3 + 1) * 0.3 + Math.sin(u * 5.1) * 0.08)) *
            K,
      );
    }
    g.lineTo(W + 9, hor + 9);
    g.fillStyle = c(mix(L.hill, L.fog, k));
    g.fill();
  }
  const gr = g.createLinearGradient(0, hor, 0, H);
  gr.addColorStop(0, c(mix(L.grass, L.fog, 0.6)));
  gr.addColorStop(0.12, c(mix(L.grass, L.lit, 0.45)));
  gr.addColorStop(0.42, c(L.grass));
  gr.addColorStop(0.8, c(L.deep));
  g.fillStyle = gr;
  g.fillRect(0, hor, W, H - hor);
  for (const r of [1, 0]) {
    const h = (r ? 92 : 116) * K,
      w = (1500 * h) / 210,
      o = ((((camX * (r ? 0.16 : 0.3) + pos * 0.012 + r * 300) * K) % w) + w) % w;
    dissolve(
      (k) => woods(k, r),
      si,
      (i) => {
        for (let x = -o; x < W; x += w) g.drawImage(i, x, hor - h * (r ? 0.74 : 0.66), w, h);
      },
    );
  }
  /* sunny and shaded patches of meadow */
  for (let z = Math.ceil((pos + 130) / 64) * 64, n = 0; z < pos + 1500; z += 64)
    for (let j = 0; j < 4; j++) {
      const a = rnd(z + j * 7),
        p = P(cx(z) + (a - 0.5) * 1700, 0, z);
      if (p[0] < -200 || p[0] > W + 200) continue;
      g.beginPath();
      g.ellipse(p[0], p[1], p[2] * (70 + a * 90), p[2] * (8 + a * 9), 0, 0, 7);
      g.fillStyle = rgb(j % 2 ? L.lit : L.deep, j % 2 ? 0.28 : 0.2);
      g.fill();
    }

  /* the path */
  const zs = [];
  for (let z = pos + 105, s = 22; z < pos + 2700; z += s, s *= 1.05) zs.push(z);
  const half = (z) => 82 + 13 * Math.sin(z / 61) + 6 * Math.sin(z / 23),
    Lf = zs.map((z) => P(cx(z) - half(z), 0, z)),
    Rt = zs.map((z) => P(cx(z) + half(z + 40), 0, z));
  const lane = (a, b, f) => {
    g.beginPath();
    zs.forEach((z, i) => {
      const x = mixn2(Lf[i][0], Rt[i][0], a);
      i ? g.lineTo(x, Lf[i][1]) : g.moveTo(x, Lf[i][1]);
    });
    for (let i = zs.length - 1; i >= 0; i--) g.lineTo(mixn2(Lf[i][0], Rt[i][0], b), Lf[i][1]);
    g.closePath();
    g.fillStyle = f;
    g.fill();
  };
  lane(-0.07, 1.08, rgb(L.deep, 0.5));
  const tr = g.createLinearGradient(0, hor, 0, H);
  tr.addColorStop(0, c(mix(L.path, L.fog, 0.4)));
  tr.addColorStop(0.3, c(L.path));
  tr.addColorStop(1, c(L.pathd));
  lane(0, 1, tr);
  lane(0.72, 1, rgb(L.pathd, 0.4));
  lane(0.18, 0.3, rgb(L.sun, 0.22));
  for (let z = Math.ceil((pos + 110) / 19) * 19; z < pos + 1200; z += 19) {
    const a = rnd(z),
      b = rnd(z + 3),
      p = P(cx(z) + (a - 0.5) * 150, 0, z),
      big = b > 0.62;
    g.beginPath();
    g.ellipse(
      p[0],
      p[1],
      p[2] * (big ? 16 + b * 20 : 2 + b * 6),
      p[2] * (big ? 3 + b * 3 : 1 + b * 2),
      0,
      0,
      7,
    );
    g.fillStyle = big
      ? a > 0.5
        ? rgb(L.sun, 0.3)
        : rgb(mix(L.deep, "#5a6fc0", 0.4), 0.2)
      : rgb(L.pathd, 0.7);
    g.fill();
  }

  /* everything that stands up, far to near */
  const far = pos + 2700,
    near = pos + 112,
    it = [],
    zk = pos + KID,
    zb = pos + BALL + 44 * (1 - lean * lean); /* the ball changes sides ahead of him */
  for (const w of trail) if (w.z > near && w.z < far) it.push([w.z, 0, w]);
  for (let z = Math.ceil(near / 34) * 34; z < pos + 1250; z += 34)
    for (const s of [-1, 1]) it.push([z + s * 6, 1, s]);
  for (let i = 1; i <= LAST; i++) {
    const z = site(i).z;
    if (z > near + 90 && z < pos + 2500) it.push([z, 2, i]);
    if (PLACES[i].stone && z - 760 > near && z - 760 < pos + 2000) it.push([z - 760, 3, i]);
  }
  for (const a of LIFE) if (a.z > near + 20 && a.z < pos + 1900) it.push([a.z, 7, a]);
  if (END + KID + 14 < far) it.push([END + KID + 14, 6, 0]);
  it.push([zb, 4, 0], [zk, 5, 0]);
  it.sort((a, b) => b[0] - a[0]);
  const end01 = arrival(pos),
    gr1 = grown(si),
    tall = mixn(88, 162, gr1);
  const walker = walkX(pos),
    ballX = walker + (cx(zb) - cx(zk)) * (1 - end01) + lean * (33 + 9 * gr1),
    wx = P(walker, 0, zk)[0];
  wash.on = true;
  for (const [z, ty, o] of it) {
    const d = z - pos;
    if (ty == 0) {
      const x = cx(z) + o.sg * o.o,
        p = P(x, 0, z),
        sz = SIZE[o.kind],
        h = o.h * p[2],
        w = (sz[0] / sz[1]) * h;
      if (p[0] + w / 2 < 0 || p[0] - w / 2 > W) continue;
      const sp = treeSprite(o, d < 430 ? 0 : d < 800 ? 1 : d < 1300 ? 2 : d < 1900 ? 3 : 4);
      if (!sp) continue;
      g.globalAlpha =
        clamp((d - 112) / 130) *
        clamp((2700 - d) / 400) *
        behind(p[0] - w * 0.4, p[1] - h, w * 0.8, h);
      g.save();
      g.translate(p[0], p[1] + 3);
      if (d < 1500) {
        g.beginPath();
        g.ellipse(w * 0.1, 0, w * 0.4, h * 0.028, 0, 0, 7);
        g.fillStyle = "rgba(20,60,70,.26)";
        g.fill();
      }
      if (o.kind != "giant") g.transform(1, 0, still ? 0 : Math.sin(t * 0.6 + z) * 0.008, 1, 0, 0);
      g.drawImage(sp, -w / 2, -h, w, h);
      g.restore();
      g.globalAlpha = 1;
    } else if (ty == 1) {
      const a = rnd(z),
        wide = a > 0.55,
        p = P(cx(z) + o * (half(z) + 4 + (wide ? 40 + rnd(z + 5) * 420 : rnd(z) * 26)), 0, z),
        h = (wide ? 46 : 38) * (0.75 + rnd(z + 8) * 0.6) * p[2];
      if (p[0] < -40 || p[0] > W + 40 || (d < KID + 40 && Math.abs(p[0] - wx) < 80 * K)) continue;
      g.globalAlpha = clamp((1250 - d) / 350) * clamp((d - 112) / 80);
      g.globalAlpha *= d < SITE ? bare(p[0], p[1] - h) : 1;
      const sp = tuft(Math.floor(rnd(z + 12) * 9), clamp(Math.round(z / GAP - 0.4), 0, 14));
      g.drawImage(sp, p[0] - h * 0.62, p[1] - h + 2, h * 1.25, h);
      g.globalAlpha = 1;
      if (rnd(z + 70) > 0.95)
        at(cx(z) + o * (half(z) + 30), 0, z, () => {
          limb2(g, 0, 0, 6, 0, 15, 5, "#fff3dc");
          g.beginPath();
          g.ellipse(0, -14, 17, 15, 0, Math.PI, 0);
          g.fillStyle = "#ee5a48";
          g.fill();
          for (const [x, y, r] of [
            [-7, 19, 3],
            [3, 23, 3.4],
            [10, 17, 2.4],
          ])
            oval(g, x, y, r, r * 0.8, "#fff8ea");
        });
    } else if (ty == 2) {
      const p = PLACES[o],
        s = site(o),
        x = cx(z) + s.sg * (o == LAST ? CAMP : off(p));
      g.globalAlpha = clamp((d - 215) / 130) * clamp((2500 - d) / 600);
      if (g.globalAlpha <= 0.01) {
        g.globalAlpha = 1;
        continue;
      }
      if (L.star > 0.1) {
        const q0 = P(x, 140, z),
          r = 400 * q0[2],
          h = g.createRadialGradient(q0[0], q0[1], 0, q0[0], q0[1], r);
        h.addColorStop(0, `rgba(255,214,130,${0.62 * L.star})`);
        h.addColorStop(1, "rgba(255,200,110,0)");
        g.fillStyle = h;
        g.fillRect(q0[0] - r, q0[1] - r, r * 2, r * 2);
      }
      at(x, 0, z, () => {
        U = camX - x;
        V = d;
        o == LAST ? camp() : house(o, p);
      });
      const hz = clamp((d - 900) / 1900) * 0.7;
      g.globalAlpha = 1;
    } else if (ty == 3) {
      const s = site(o);
      g.globalAlpha =
        clamp((d - 130) / 120) *
        clamp((2000 - d) / 500) *
        (o > 1 ? clamp((pos - (o - 1) * GAP - 170) / 150) : 1);
      at(cx(z) - s.sg * 176, 0, z, () => sign(PLACES[o], 1, d, o));
      g.globalAlpha = 1;
    } else if (ty == 7) {
      g.globalAlpha =
        clamp((d - 130) / 120) *
        clamp((1900 - d) / 500) *
        clamp((Math.abs(P(cx(z) + o.sd * o.o, 0, z)[0] - wx) / K - 95) / 60);
      if (g.globalAlpha < 0.01) {
        g.globalAlpha = 1;
        continue;
      }
      at(cx(z) + o.sd * o.o, 0, z, () => {
        g.scale(o.s * o.f, o.s);
        ANIMAL[o.k](g, o.id);
      });
      g.globalAlpha = 1;
    } else if (ty == 6) at(endX() + 62, 0, z, () => fire(0));
    else if (ty == 4) {
      const hop = stage > 2 ? 7 + (still ? 0 : Math.sin(t * 1.6) * 3) : 0,
        p = P(ballX, R + hop, zb),
        f = P(ballX, 0, zb);
      g.beginPath();
      g.ellipse(f[0], f[1], R * 1.15 * f[2], R * 0.26 * f[2], 0, 0, 7);
      g.fillStyle = "rgba(30,40,70,.35)";
      g.fill();
      drawBall(g, p[0], p[1], R * p[2] * (1 + flash * 0.35), stage);
      if (flash > 0) {
        g.beginPath();
        g.arc(p[0], p[1], R * p[2] * (1.2 + (1 - flash) * 2.6), 0, 7);
        g.strokeStyle = `rgba(255,255,240,${flash})`;
        g.lineWidth = 4;
        g.stroke();
      }
    } else {
      const hi = clamp(1 - Math.abs(Math.cos(turn) + 1) * 4) * (1 - gait) > 0.5;
      at(walker, 0, zk, () =>
        person(g, tall, gr1, walk, gait, turn, {
          wave: hi && (pos < 70 || pos > END - 90),
          bag: si > 0.55 && si < LAST - 0.1,
        }),
      );
    }
  }
  wash.on = false;
  /* butterflies by day */
  if (si < 9.5) {
    wash.on = true;
    for (let i = 0; i < 7; i++) {
      const z = pos + 330 + ((((i * 211 - pos) % 1100) + 1100) % 1100),
        sd = i % 2 ? 1 : -1;
      const bx = cx(z) + sd * (120 + rnd(i) * 150) + (still ? 0 : Math.sin(t * 0.5 + i * 2) * 40),
        by = 52 + rnd(i + 3) * 60 + (still ? 0 : Math.sin(t * 1.3 + i) * 16),
        bp = P(bx, by, z);
      if (bare(bp[0], bp[1]) == 1)
        at(bx, by, z, () => {
          g.rotate(Math.sin(t * 0.8 + i) * 0.3);
          ANIMAL.butterfly(g, i);
        });
    }
    wash.on = false;
  }
  /* light falling through the leaves */
  if (L.ray > 0.05) {
    g.globalCompositeOperation = "screen";
    for (let i = 0; i < 6; i++) {
      const a = 1.9 + i * 0.17 + (still ? 0 : Math.sin(t * 0.16 + i * 1.7) * 0.03),
        w = 0.035 + rnd(i) * 0.05,
        l = H * 1.05,
        x0 = sx + (i - 2) * 26,
        y0 = sy - 20,
        br = L.ray * (0.1 + 0.07 * (still ? 0 : Math.sin(t * 0.35 + i * 2)));
      const m = g.createLinearGradient(x0, y0, x0 + Math.cos(a) * l, y0 + Math.sin(a) * l);
      m.addColorStop(0, rgb(L.sun, br * 1.7));
      m.addColorStop(0.75, rgb(L.sun, br * 0.5));
      m.addColorStop(1, rgb(L.sun, 0));
      g.beginPath();
      g.moveTo(x0, y0);
      g.lineTo(x0 + Math.cos(a - w) * l, y0 + Math.sin(a - w) * l);
      g.lineTo(x0 + Math.cos(a + w) * l, y0 + Math.sin(a + w) * l);
      g.closePath();
      g.fillStyle = m;
      g.fill();
    }
    g.globalCompositeOperation = "source-over";
  }
  drifting(si);
  /* the camera sits among leaves: a dark frame above and below */
  const kw = Math.min(W * 0.62, 620 * K),
    kh = (kw * 330) / 760,
    sw = still ? 0 : Math.sin(t * 0.45) * 0.012;
  for (const s of [1, -1]) {
    g.save();
    g.translate(s > 0 ? 0 : W, 0);
    g.scale(s, 1);
    g.rotate(sw * s);
    dissolve(canopy, clamp(si, 0, 14), (i) => g.drawImage(i, -kw * 0.2, -kh * 0.3, kw, kh));
    g.restore();
  }
  const by = bank - 40 * K,
    bk = g.createLinearGradient(0, by - 26, 0, H);
  bk.addColorStop(0, rgb(L.bank, 0));
  bk.addColorStop(0.2, rgb(L.bank, 0.8));
  bk.addColorStop(0.42, rgb(L.bank, 0.97));
  bk.addColorStop(1, c(L.bank));
  g.fillStyle = bk;
  g.fillRect(0, by - 26, W, H);
  g.beginPath();
  g.moveTo(0, H);
  const o0 = camX * 1.9 * K;
  for (let i = Math.floor(o0 / 13) - 2; i * 13 - o0 < W + 26; i++) {
    const x = i * 13 - o0,
      h = (16 + rnd(i) * 46) * K,
      b = (rnd(i + 9) - 0.5) * 30 + (still ? 0 : Math.sin(t * 1.1 + i * 0.7) * 3),
      y = by + 42 * K;
    g.lineTo(x - 5, y);
    g.quadraticCurveTo(x + b * 0.3, y - h * 0.6, x + b, y - h);
    g.quadraticCurveTo(x + b * 0.3 + 6, y - h * 0.5, x + 8, y);
  }
  g.lineTo(W, H);
  g.closePath();
  g.fillStyle = c(L.bank);
  g.fill();
}
/* petals in spring, pollen in summer, leaves in autumn, fireflies that learn to connect at night */
function drifting(si) {
  const fl = [],
    lk = linked(si);
  for (let i = 0; i < 64; i++) {
    const kind = i % 5 < 3 ? 3 : si < 2.7 ? 0 : si < 6.4 ? 1 : si < 10.3 ? 2 : 3,
      z = pos + 170 + ((((i * 97.3 - pos) % 1300) + 1300) % 1300),
      fall = kind == 0 || kind == 2,
      y = fall
        ? 330 - (((still ? 0 : t * (16 + rnd(i) * 12)) + rnd(i + 9) * 340) % 340)
        : 40 + rnd(i + 9) * 230 + (still ? 0 : Math.sin(t * 0.7 + i * 2) * 14),
      x =
        cx(z) +
        (rnd(i) - 0.5) * 1050 +
        (still ? 0 : Math.sin(t * 0.5 + i) * 34 - (fall ? ((t * 9 + i * 40) % 160) - 80 : 0)),
      p = P(x, y, z);
    if (p[0] < 0 || p[0] > W) continue;
    if (bare(p[0], p[1]) < 1) continue;
    if (fall) {
      const s = Math.min(6.4 * p[2], 9),
        a = t * 0.9 + i;
      g.beginPath();
      g.ellipse(p[0], p[1], s, s * (0.3 + 0.3 * Math.abs(Math.sin(a * 1.3))), a, 0, 7);
      g.fillStyle = kind
        ? ["#ffc04d", "#f2664f", "#ff9a4a", "#ffe27a"][i % 4]
        : ["#ffd3e4", "#ffb6d0", "#fff3f7"][i % 3];
      g.fill();
    } else if (kind == 1) {
      const a = still ? 0.6 : 0.35 + 0.35 * Math.sin(t * 1.1 + i * 1.9);
      g.fillStyle = `rgba(255,252,205,${a})`;
      g.beginPath();
      g.arc(p[0], p[1], Math.min(2.6 * p[2] + 0.5, 4), 0, 7);
      g.fill();
    } else fl.push([p[0], p[1], p[2], still ? 0.8 : 0.55 + 0.45 * Math.sin(t * 1.5 + i * 1.9)]);
  }
  if (lk) {
    const m = (30 + lk * 20) * K;
    g.lineWidth = 1.3;
    for (let i = 0; i < fl.length; i++)
      for (let j = i + 1, n = 0; j < fl.length && n < lk; j++) {
        const d = Math.hypot(fl[i][0] - fl[j][0], fl[i][1] - fl[j][1]);
        if (d < m && fl[i][2] < 1.4 && fl[j][2] < 1.4) {
          n++;
          g.beginPath();
          g.moveTo(fl[i][0], fl[i][1]);
          g.lineTo(fl[j][0], fl[j][1]);
          g.strokeStyle = `rgba(255,240,170,${(1 - d / m) * 0.6})`;
          g.stroke();
        }
      }
  }
  for (const [x, y, s, a] of fl) {
    g.fillStyle = `rgba(230,255,150,${a * 0.22})`;
    g.beginPath();
    g.arc(x, y, Math.min(10 * s + 2, 15), 0, 7);
    g.fill();
    g.fillStyle = `rgba(255,255,205,${a})`;
    g.beginPath();
    g.arc(x, y, Math.min(2 * s + 0.8, 3.6), 0, 7);
    g.fill();
  }
}

/* ---------- words over the picture ---------- */
const go = (i) =>
  scrollTo({ top: clamp(i, 0, LAST) * GAP * PX, behavior: still ? "auto" : "smooth" });
document
  .querySelector("#stage")
  .insertAdjacentHTML(
    "beforeend",
    '<nav id="trail" class="ui" aria-label="Stops on the trail">' +
      PLACES.map((p) => `<button aria-label="${p.n}"><span>${p.n}</span></button>`).join("") +
      "</nav>",
  );
/* a far stop picked by name: fade out, land a few steps short of it and walk in */
const jump = (i) => {
  const goal = i * GAP,
    from = clamp(goal + (i ? -420 : 420), 0, END);
  if (still || Math.abs(goal - pos) < GAP * 1.6) return go(i);
  cv.style.transition = "opacity .22s";
  cv.style.opacity = 0;
  setTimeout(() => {
    pos = from;
    speed = 0;
    camX = camAt(pos);
    scrollTo({ top: goal * PX, behavior: "instant" });
    setTimeout(() => (cv.style.opacity = 1), 80);
    setTimeout(() => (cv.style.transition = cv.style.opacity = ""), 400);
  }, 230);
};
const dots = [...$("trail").children];
dots.forEach((b, i) => (b.onclick = () => jump(i)));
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
    : "<h2>Scroll to walk in</h2><p>Each house holds problems I have solved. Click a logo to see which.</p>";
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
  bankY();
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
  last = 0,
  speed = 0,
  lean = -1,
  blow = 1;
const endX = () => cx(END + SITE) + site(LAST).sg * (CAMP - 95);
/* he is always on the road; only at the very end does he step off it, to the fire */
const arrival = (p) => {
    const k = clamp((p - END + 560) / 540);
    return k * k * (3 - 2 * k);
  },
  walkX = (p) => mixn(cx(p + KID), endX() - 44, arrival(p));
function step(dt) {
  const goal = clamp(scrollY / PX, 0, END),
    was = pos,
    si0 = pos / GAP;
  if (still || !dt) {
    if (still) pos = goal;
    speed = 0;
  } else {
    /* a stroll: ease towards the scroll, but never faster than a walk unless there is far to go */
    const d = goal - pos,
      top = Math.max(320, (Math.abs(d) - 1000) * 0.7 + 320),
      want = clamp(d * 1.9, -top, top);
    speed += (want - speed) * (1 - Math.exp(-dt * 4.5));
    pos = clamp(pos + speed * dt, 0, END);
    if (Math.abs(d) < 0.3) {
      pos = goal;
      speed = 0;
    }
  }
  const dz = pos - was,
    v = dt ? Math.abs(dz) / dt : 0,
    k = 1 - Math.exp(-dt * 5);
  walk += Math.min(v / mixn(30, 44, grown(si0)), 5) * dt;
  gait += (clamp(v / 70) - gait) * (still ? 1 : k);
  if (Math.abs(dz) > 0.25) {
    back = dz < 0 ? 1 : 0;
    quiet = 0;
  } else quiet += dt;
  if (quiet > 1.2) back = 0;
  const head = Math.atan((walkX(pos + 40) - walkX(pos - 40)) / 80) * 0.85,
    facing = pos < 30 || pos > END - 40 ? Math.PI : back ? Math.PI + head : head;
  let d = (facing - turn) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  turn += d * (still ? 1 : 1 - Math.exp(-dt * 4.2));
  if (dz) {
    const vx = (cx(pos + BALL + 4) - cx(pos + BALL - 4)) / 8;
    spin(-1, 0, -vx, ((dz * Math.hypot(1, vx)) / R) * 0.42);
  }
  const n = clamp(Math.round(pos / GAP), 0, LAST),
    s = site(n),
    want = camAt(pos);
  bank += (bankTo - bank) * (still ? 1 : 1 - Math.exp(-dt * 3));
  lean += ((n == LAST || !n ? -1 : s.sg) - lean) * (still ? 1 : 1 - Math.exp(-dt * 1.6));
  blow += ((n ? -s.sg : 1) - blow) * (still ? 1 : 1 - Math.exp(-dt * 1.6));
  camX = still || !dt ? want : camX + (want - camX) * (1 - Math.exp(-dt * 3.4));
  const st = ballStage(pos / GAP);
  if (st != stage) {
    stage = st;
    flash = still ? 0 : 1;
  }
  flash = Math.max(0, flash - dt * 0.9);
  if (n != cur) arrive(n);
  $("era").style.opacity =
    n && !$("stage").classList.contains("in") ? clamp((95 - (pos - n * GAP)) / 55) : 0;
  const hz = clamp(pos / 380);
  $("hero").style.opacity = $("stage").classList.contains("in") ? 0 : 1 - hz;
  $("hero").style.visibility = hz == 1 ? "hidden" : "";
  /* have the next groves painted before we reach them */
  const zone = pos / GAP;
  if (Math.floor(zone * 4) != step.z) {
    step.z = Math.floor(zone * 4);
    for (const w of trail) if (w.z > pos - 200 && w.z < pos + 3900) treeSprite(w, 4);
  }
  paintAhead(still ? 1e4 : 7, zone + 1);
  frame();
}
/* A machine that stays slow for seconds gets a slightly lighter picture, but the lines never go soft:
   on a sharp screen it stops at one and a half. Moments spent painting trees do not count. */
const tune = (dt) => {
  if (queue.length) return;
  slow = dt > 0.034 ? slow + 1 : Math.max(0, slow - 2);
  if (slow > 120 && cap > 1.5) {
    cap = 1.5;
    slow = 0;
    size();
  }
};
function loop(ms) {
  const dt = Math.min((ms - last) / 1000, 0.05);
  last = ms;
  t += dt;
  if (!$("dlg").open) {
    tune(dt);
    step(dt);
  }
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
for (const w of trail) if (w.z > pos && w.z < pos + 2700) treeSprite(w, 0);
paintAhead(420, pos / GAP);
step(0);
requestAnimationFrame(loop);
document.fonts?.ready.then(bankY);
Object.values(pic).forEach((m) => m.addEventListener("load", () => still && step(0)));
document.fonts?.ready.then(() => {
  wide = {};
  PLACES.forEach((p) => (p.lay = null));
  fit();
  still && step(0);
});
