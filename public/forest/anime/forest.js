/* The trail: one long shot, painted back to front on a 2D canvas. */
const $ = (i) => document.getElementById(i);
const BLK = "#0a0711",
  PANE = ["#fff6e0", "#ffe2b0"];
const GAP = 1200,
  PX = 1.3,
  F = 430,
  EY = 210,
  KID = 345,
  BALL = 356,
  SITE = 585,
  R = 25;
const LAST = PLACES.length - 1,
  END = LAST * GAP;
const NAMES = '"Zen Kaku Gothic New","Arial Black",sans-serif';
const FONT = '"Dela Gothic One","Arial Black",Impact,sans-serif';
const hex = (c) =>
  "#" +
  arr(c)
    .map((v) =>
      Math.round(clamp(v, 0, 255))
        .toString(16)
        .padStart(2, "0"),
    )
    .join("");
/* every house burns with its own energy, and he takes on its colour as he comes near */
const EN = {
  School: "#ffb52e",
  "Continual Engine": "#12e6d2",
  Apps: "#8dff4a",
  Rails: "#ff3350",
  Messaging: "#35a4ff",
  Data: "#ff9a1f",
  Observatory: "#a86bff",
  Cloud: "#ff5fae",
  Platform: "#ff7a1f",
  Media: "#ff2a68",
  "AI lab": "#2effa8",
  Library: "#ffd43a",
  Camp: "#ff7a2e",
};
const power = (si) => {
  const a = clamp(Math.floor(si), 1, LAST),
    b = Math.min(LAST, a + 1);
  return mix(EN[PLACES[a].n], EN[PLACES[b].n], clamp((si - a) * 1.6 - 0.3));
};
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
    ["rock", 1],
    ["oak", 2],
    ["rock", 0],
    ["giant", 0],
    ["spire", 0],
    ["twist", 0],
  ];
for (let z = 160, n = 0; z < END + 3400; z += 31, n++) {
  const zone = Math.min(14, Math.round(z / GAP)),
    deep = clamp(z / END),
    a = rnd(n),
    dusk = z > 9 * GAP,
    v =
      rnd(n + 77) < 0.08
        ? 8
        : dusk && rnd(n + 78) < 0.2
          ? 9
          : a < 0.15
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
    { oak: 300, tall: 370, pine: 360, rock: 120, giant: 860, spire: 620, twist: 400 }[kind] *
    (0.82 + rnd(n + 9) * 0.42) *
    (kind == "rock" ? 1 : 1 + deep * 0.25);
  world.push({
    z,
    sg: n % 2 ? 1 : -1,
    o:
      (kind == "giant" ? 300 : kind == "rock" ? 185 : kind == "spire" ? 420 : 215) +
      rnd(n + 500) ** 1.4 * 900,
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
  "crow",
  "fox",
  "stag",
  "wolf",
  "fox",
  "stag",
  "wolf",
  "fox",
  "stag",
  "wolf",
  "fox",
  "wolf",
].forEach((k, i) => {
  const sd = -site(i).sg;
  LIFE.push({
    k,
    z: i * GAP + 1035 + (i ? 0 : 60),
    sd,
    o: k == "wolf" || k == "stag" ? 300 : 215,
    s: { crow: 1.3, fox: 1.05, stag: 1, wolf: 1.08 }[k],
    f: -sd,
    id: i * 1.7,
  });
  if (i % 2)
    LIFE.push({ k: "crow", z: i * GAP + 1085, sd, o: 285, s: 1.2, f: sd, id: i * 2.3 + 1 });
});
[
  [2, "wolf"],
  [4, "stag"],
  [6, "fox"],
  [8, "wolf"],
  [10, "fox"],
  [11, "stag"],
].forEach(([i, k]) =>
  LIFE.push({
    k,
    z: i * GAP + SITE + 70,
    sd: -site(i).sg,
    o: 255,
    s: 1,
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
  if (x > U) path([c, A, T, k], lt || dk, INK, 3.4);
  else if (x + w < U) path([b, B, C, e], dk, INK, 3.4);
  if (y + h < EY) path([k, e, C, T], lt || f, INK, 3.4);
  path([c, b, e, k], f, INK, 3.4);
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
const NAME = (s) => `900 ${s}px ${NAMES}`,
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
    const f = Math.min(20, (tw / Math.max(...l.map(span))) * 100, (h * tall) / l.length / LEAD);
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

/* ---------- towers: black lacquer, swept roofs, and a sigil of light over each one ---------- */
const STYLE = {};
for (const n in EN) {
  const e = EN[n];
  STYLE[n] = {
    en: e,
    roof: hex(mix(e, "#1a0a30", 0.42)),
    dark: hex(mix(e, "#0e0620", 0.74)),
    lit: hex(mix(e, "#ffffff", 0.28)),
    wall: "#2c2444",
    side: "#15102a",
    trim: "#4c4070",
  };
}
const GLYPH = {
  School: "M-26 -4L0 -17L26 -4L0 9ZM-14 3V14Q0 23 14 14V3M26 -4V13",
  "Continual Engine": "M-28 0Q0 -26 28 0Q0 26 -28 0ZM-9 0A9 9 0 1 0 9 0A9 9 0 1 0 -9 0",
  Apps: "M-24 -7L0 -19L24 -7L0 5ZM-24 2L0 14L24 2M-24 11L0 23L24 11",
  Rails: "M-20 22L-7 -22M20 22L7 -22M-17 11H17M-13 -2H13M-10 -14H10",
  Messaging: "M-24 -18H24V10H4L-8 22V10H-24ZM-13 -8H13M-13 1H6",
  Data: "M-20 -14A20 8 0 1 0 20 -14A20 8 0 1 0 -20 -14M-20 -14V14A20 8 0 0 0 20 14V-14M-20 0A20 8 0 0 0 20 0",
  Observatory: "M-28 2H-13L-5 -18L6 18L13 2H28",
  Cloud: "M-18 12A11 11 0 0 1 -16 -9A15 15 0 0 1 12 -12A12 12 0 0 1 18 12ZM2 -4L-6 6H4L-3 18",
  Platform: "M0 -26L22 -13V13L0 26L-22 13V-13ZM0 -11L10 -5V6L0 12L-10 6V-5Z",
  Media: "M-15 -21L22 0L-15 21Z",
  "AI lab": "M-21 -13L0 0L-21 13M0 0L21 -17M0 0L23 4M0 0L10 22M-7 0A7 7 0 1 0 7 0A7 7 0 1 0 -7 0",
  Library: "M0 -13Q-12 -22 -27 -17V14Q-12 9 0 18Q12 9 27 14V-17Q12 -22 0 -13V18",
};
const GP = {};
for (const n in GLYPH) GP[n] = new Path2D(GLYPH[n]);
const glow = (x, y, r, c, a) => {
  wash.on = false;
  g.globalCompositeOperation = "lighter";
  const q = g.createRadialGradient(x, -y, 0, x, -y, r);
  q.addColorStop(0, rgb(c, a));
  q.addColorStop(1, rgb(c, 0));
  g.fillStyle = q;
  g.fillRect(x - r, -y - r, r * 2, r * 2);
  g.globalCompositeOperation = "source-over";
  wash.on = true;
};
function sigil(n, x, y, k) {
  const e = S.en;
  glow(x, y, 96 * k, e, 0.5);
  wash.on = false;
  g.save();
  g.translate(x, -y);
  g.scale(k, k);
  const ring = (r, w, d, sp) => {
    g.save();
    g.rotate(still ? 0 : t * sp);
    g.setLineDash(d);
    g.beginPath();
    g.arc(0, 0, r, 0, 6.2832);
    g.strokeStyle = e;
    g.lineWidth = w;
    g.stroke();
    g.restore();
  };
  g.beginPath();
  g.arc(0, 0, 41, 0, 7);
  g.fillStyle = "rgba(10,6,24,.72)";
  g.fill();
  ring(43, 3.4, [], 0);
  ring(52, 5, [6, 21.22], 0.5);
  ring(60, 2, [30, 9, 6, 17.83], -0.34);
  g.lineJoin = g.lineCap = "round";
  g.strokeStyle = e;
  g.lineWidth = 8;
  g.globalAlpha *= 0.5;
  g.stroke(GP[n]);
  g.globalAlpha *= 2;
  g.strokeStyle = "#ffffff";
  g.lineWidth = 3.6;
  g.stroke(GP[n]);
  g.restore();
  wash.on = true;
}
/* a swept roof: eaves that turn up like blades */
function swept(w, y, up, o) {
  const a = w / 2 + o,
    rr = w * 0.2,
    go = () => {
      g.beginPath();
      g.moveTo(-a, -(y + 20));
      g.quadraticCurveTo(-w * 0.4, -(y + 1), 0, -(y - 5));
      g.quadraticCurveTo(w * 0.4, -(y + 1), a, -(y + 20));
      g.quadraticCurveTo(w * 0.34, -(y + up * 0.34), rr, -(y + up));
      g.lineTo(-rr, -(y + up));
      g.quadraticCurveTo(-w * 0.34, -(y + up * 0.34), -a, -(y + 20));
      g.closePath();
    };
  go();
  g.fillStyle = S.roof;
  g.fill();
  g.save();
  g.clip();
  g.fillStyle = S.dark;
  g.beginPath();
  g.moveTo(w * 0.06, -(y + up));
  g.quadraticCurveTo(w * 0.12, -(y + up * 0.4), w * 0.2, -(y - 10));
  g.lineTo(a + 9, -(y - 10));
  g.lineTo(a + 9, -(y + up + 4));
  g.fill();
  g.strokeStyle = S.dark;
  g.lineWidth = 3;
  for (let i = -6; i < 7; i++) {
    g.beginPath();
    g.moveTo((rr * i) / 6, -(y + up));
    g.quadraticCurveTo(
      (w * 0.3 * i) / 6,
      -(y + up * 0.36),
      (a * i) / 6,
      -(y + 10 * (i / 6) ** 2 - 6),
    );
    g.stroke();
  }
  g.restore();
  g.beginPath();
  g.moveTo(-a, -(y + 20));
  g.quadraticCurveTo(-w * 0.4, -(y + 1), 0, -(y - 5));
  g.quadraticCurveTo(w * 0.4, -(y + 1), a, -(y + 20));
  g.strokeStyle = INK;
  g.lineWidth = 11;
  g.stroke();
  g.strokeStyle = S.lit;
  g.lineWidth = 5;
  g.stroke();
  go();
  g.strokeStyle = INK;
  g.lineWidth = 3.6;
  g.lineJoin = "miter";
  g.stroke();
  path(
    [
      [-rr - 17, y + up + 19],
      [-rr - 6, y + up + 7],
      [rr + 6, y + up + 7],
      [rr + 17, y + up + 19],
      [rr + 8, y + up - 5],
      [-rr - 8, y + up - 5],
    ],
    S.lit,
    INK,
    3.4,
  );
}
/* everything above the walls; also drawn over the open house */
function crown(p, w, y) {
  S = STYLE[p.n];
  const n = PLACES.indexOf(p),
    two = n % 3 != 1,
    up = 58;
  sigil(p.n, 0, y + (two ? 172 : 128), 1);
  if (two) {
    box(-w * 0.17, y + up - 4, w * 0.34, 34, 40, S.wall, S.side);
    wash.on = false;
    rect(-w * 0.12, y + up + 6, w * 0.24, 13, S.lit);
    wash.on = true;
    swept(w * 0.5, y + up + 26, 40, 20);
  }
  swept(w, y, up, 34);
}
const lantern = (x, y, i) => {
  const a = still ? 0 : Math.sin(t * 1.5 + i) * 0.09;
  g.save();
  g.translate(x, -y);
  g.rotate(a);
  line(0, 0, 0, -13, INK, 3);
  glow(0, -30, 62, S.en, 0.5);
  wash.on = false;
  path(
    [
      [-7, -12],
      [7, -12],
      [12, -20],
      [12, -36],
      [7, -44],
      [-7, -44],
      [-12, -36],
      [-12, -20],
    ],
    S.lit,
    INK,
    3,
  );
  path(
    [
      [-5, -16],
      [2, -16],
      [2, -40],
      [-5, -40],
    ],
    "#ffffff",
  );
  line(-11, -24, 11, -24, INK, 1.6);
  line(-11, -33, 11, -33, INK, 1.6);
  wash.on = true;
  g.restore();
};
const flag = (x, y, l, i) => {
  const v = (k) => (still ? 0 : Math.sin(t * 2.6 + i + k) * 5);
  path(
    [
      [x - 11, y],
      [x + 11, y],
      [x + 11 + v(1), y - l * 0.5],
      [x + 11 + v(2), y - l],
      [x + v(2), y - l + 12],
      [x - 11 + v(2), y - l],
      [x - 11 + v(1), y - l * 0.5],
    ],
    S.roof,
    INK,
    3,
  );
  path(
    [
      [x + 2, y],
      [x + 11, y],
      [x + 11 + v(1), y - l * 0.5],
      [x + 11 + v(2), y - l],
      [x + v(2) + 2, y - l + 11],
    ],
    S.dark,
  );
  line(x - 6, y - l * 0.24, x + 6, y - l * 0.32, S.lit, 3);
  line(x - 6 + v(1), y - l * 0.4, x + 6 + v(1), y - l * 0.48, S.lit, 3);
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
  g.ellipse(w * 0.1, 2, w * 0.72, 20, 0, 0, 7);
  g.fillStyle = "rgba(6,3,16,.55)";
  g.fill();
  if (p.n == "Apps") {
    /* grown into a trunk */ path(
      [
        [-70, -6],
        [-26, 20],
        [-20, b],
        [30, b],
        [32, 24],
        [76, -6],
        [30, 2],
        [4, -8],
        [-24, 3],
      ],
      "#5a3344",
      INK,
      4,
    );
    path(
      [
        [30, b],
        [32, 24],
        [76, -6],
        [30, 2],
        [14, 8],
        [10, b],
      ],
      "#2a1730",
    );
    path(
      [
        [-70, -6],
        [-26, 20],
        [-20, b],
        [-10, b],
        [-14, 16],
      ],
      "#c07a5a",
    );
    path(
      [
        [-w / 2, b],
        [-22, b],
        [-18, b - 58],
      ],
      "#5a3344",
      INK,
      3,
    );
    path(
      [
        [w / 2, b],
        [26, b],
        [22, b - 58],
      ],
      "#2a1730",
      INK,
      3,
    );
  } else if (p.n == "Cloud") {
    /* held up by a storm */ const l = [];
    for (let j = 0; j < 8; j++) l.push([-w / 2 - 12 + (j * (w + 24)) / 7, 34 + (j % 2) * 13, 40]);
    l.forEach((q) => disc(q[0], q[1], q[2] + 3, INK));
    l.forEach((q) => disc(...q, "#33206a"));
    l.forEach((q) => disc(q[0] - 6, q[1] + 8, q[2] * 0.8, "#7a3fb0"));
    l.forEach((q) => disc(q[0] - 11, q[1] + 15, q[2] * 0.5, "#ff9ad0"));
    if (!still && rnd(beat() * 3) > 0.7)
      bolt(g, -40 + rnd(beat()) * 90, -30, -70 + rnd(beat() + 4) * 150, 30, S.en, 3, beat());
  } else {
    box(-w / 2 - 20, 0, w + 40, b, 130, "#5b5480", "#2c2748", "#9a92c0");
    for (let j = 1; j < 8; j++)
      line(
        -w / 2 - 20 + (j * (w + 40)) / 8 + (j % 2) * 9,
        2,
        -w / 2 - 20 + (j * (w + 40)) / 8 + (j % 2) * 9,
        b - 2,
        "#2c2748",
        3,
      );
  }
  box(-w / 2, b, w, h + 48, 110, S.wall, S.side, S.trim);
  hits.push({ i, q: rectScreen(-w / 2, b, w, h + 48) });
  path(
    [
      [-w / 2, b + h + 48],
      [w / 2, b + h + 48],
      [w / 2, b + h + 26],
      [-w / 2, b + h + 8],
    ],
    "#0f0a20",
  );
  glow(0, b + h / 2, w * 0.82, S.en, 0.22);
  /* the windows carry the logos and stay bright at any hour */
  (p.lay = p.lay || front(p.rooms, w - 16, h - 8)).forEach((o) => {
    const x = -w / 2 + 8 + o.x + 3.5,
      y = b + h + 1 - o.y - o.h + 3,
      ww = o.w - 7,
      hh = o.h - 7,
      hot = hover && hover.r == o.r;
    wash.on = false;
    rect(x - 3, y - 3, ww + 6, hh + 6, hot ? S.en : INK);
    rect(x, y, ww, hh, PANE[0]);
    path(
      [
        [x, y],
        [x + ww, y],
        [x + ww, y + hh * 0.55],
      ],
      PANE[1],
    );
    path(
      [
        [x, y + hh],
        [x + 9, y + hh],
        [x, y + hh - 9],
      ],
      S.en,
    );
    path(
      [
        [x + ww, y],
        [x + ww - 9, y],
        [x + ww, y + 9],
      ],
      S.en,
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
    g.fillStyle = INK;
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
  for (const s of [-1, 1]) {
    box(s * (w / 2 + 2) - 8, b, 16, h + 44, 12, S.roof, S.dark, S.lit);
  }
  path(
    [
      [-w / 2 - 14, b + h + 2],
      [w / 2 + 6, b + h + 2],
      [w / 2 + 14, b + h + 43],
      [-w / 2 - 6, b + h + 43],
    ],
    BLK,
    S.en,
    3,
  );
  wash.on = false;
  let f = 27;
  g.font = `400 ${f}px ${FONT}`;
  const tw = g.measureText(p.n).width;
  if (tw > w - 26) g.font = `400 ${(f * (w - 26)) / tw}px ${FONT}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = "#ffffff";
  g.save();
  g.translate(0, -(b + h + 21.5));
  g.transform(1, 0, -0.14, 1, 0, 0);
  g.fillText(p.n, 0, 0);
  g.restore();
  wash.on = true;
  {
    const k = p.k || 1;
    g.save();
    g.translate(0, -b - h - 48);
    g.scale(k, k);
    crown(p, w / k, 0);
    g.restore();
    lantern(-w / 2 - 30, b + h + 48 + 16 * k, i);
    lantern(w / 2 + 30, b + h + 48 + 16 * k, i + 2);
  }
  if (p.n != "Apps" && p.n != "Cloud") {
    flag(-w / 2 - 30, b + h * 0.62, h * 0.5, i);
    flag(w / 2 + 30, b + h * 0.62, h * 0.5, i + 3);
  }
}
function rectScreen(x, y, w, h) {
  const m = g.getTransform(),
    a = m.transformPoint({ x, y: -y - h }),
    b = m.transformPoint({ x: x + w, y: -y });
  return [a.x / D, a.y / D, b.x / D, b.y / D];
}
function camp() {
  /* a gate, a hut, and home */
  S = STYLE.Camp;
  g.save();
  g.translate(8, 0);
  hut = rectScreen(-110, 0, 220, 190);
  box(-95, 0, 190, 100, 110, S.wall, S.side, S.trim);
  for (let x = -84; x < 95; x += 21) line(x, 2, x, 98, S.side, 3);
  wash.on = false;
  glow(20, 40, 130, S.en, 0.5);
  path(
    [
      [-78, 30],
      [-26, 30],
      [-26, 76],
      [-78, 76],
    ],
    "#fff0b8",
    INK,
    4,
  );
  line(-52, 30, -52, 76, INK, 3);
  line(-78, 53, -26, 53, INK, 3);
  path(
    [
      [-6, 0],
      [48, 0],
      [48, 80],
      [-6, 80],
    ],
    "#ffc45a",
    INK,
    4,
  );
  line(21, 0, 21, 80, INK, 3);
  wash.on = true;
  swept(190, 98, 62, 34);
  lantern(-122, 112, 1);
  lantern(122, 112, 3);
  path(
    [
      [-54, 104],
      [50, 104],
      [56, 132],
      [-48, 132],
    ],
    BLK,
    S.en,
    3,
  );
  wash.on = false;
  g.font = `400 21px ${FONT}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = "#fff";
  g.save();
  g.translate(1, -117);
  g.transform(1, 0, -0.14, 1, 0, 0);
  g.fillText("Camp", 0, 0);
  g.restore();
  wash.on = true;
  g.restore();
}
function fire(x) {
  glow(x, 26, 230, "#ff8a3a", 0.42);
  path(
    [
      [x - 46, -2],
      [x + 40, 10],
      [x + 36, 22],
      [x - 48, 10],
    ],
    "#5a3344",
    INK,
    3,
  );
  path(
    [
      [x + 46, -2],
      [x - 40, 10],
      [x - 36, 22],
      [x + 48, 10],
    ],
    "#2a1730",
    INK,
    3,
  );
  wash.on = false;
  const B = beat();
  for (const [s, c, o] of [
    [1.06, INK, 0],
    [1, "#e8203a", 0],
    [0.74, "#ff7a1f", 3],
    [0.44, "#ffe27a", 6],
  ]) {
    const n = 7,
      p = [[x - 40 * s, 10]];
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n,
        a = Math.sin(u * Math.PI),
        h = (12 + a ** 1.6 * 78 + (rnd(B + i * 3) - 0.5) * 34 * a) * s;
      p.push(
        [x + (u - 0.5) * 78 * s + (rnd(B * 2 + i) - 0.5) * 9, 10 + h * (i % 2 ? 1 : 0.8)],
        [x + ((i + 1) / n - 0.5) * 80 * s, 10 + h * 0.46],
      );
    }
    p.pop();
    p.push([x + 40 * s, 10]);
    path(p, c);
  }
  wash.on = true;
}
function sign(p, near, d, i) {
  /* a monolith for each moment in AI, split by light, with a crow on top until you come close */
  const e = EN[p.n];
  g.beginPath();
  g.ellipse(8, 0, 72, 10, 0, 0, 7);
  g.fillStyle = "rgba(6,3,16,.5)";
  g.fill();
  glow(0, 70, 120, e, 0.3);
  path(
    [
      [-56, 0],
      [58, 0],
      [50, 58],
      [55, 96],
      [30, 150],
      [8, 138],
      [-24, 160],
      [-50, 104],
      [-46, 60],
    ],
    "#322b56",
    INK,
    5,
  );
  path(
    [
      [-56, 0],
      [-32, 0],
      [-28, 60],
      [-34, 104],
      [-24, 160],
      [-50, 104],
      [-46, 60],
    ],
    "#8478ae",
  );
  path(
    [
      [58, 0],
      [50, 58],
      [55, 96],
      [30, 150],
      [36, 96],
      [30, 50],
      [36, 0],
    ],
    "#17122e",
  );
  wash.on = false;
  for (const q of [
    [
      [-50, 22],
      [-30, 30],
      [-22, 20],
      [0, 32],
      [18, 22],
    ],
    [
      [24, 150],
      [18, 134],
      [28, 124],
      [20, 112],
    ],
  ])
    for (const [w, c] of [
      [6, rgb(e, 0.45)],
      [2.4, "#ffffff"],
    ]) {
      g.beginPath();
      q.forEach((a, j) => (j ? g.lineTo(a[0], -a[1]) : g.moveTo(a[0], -a[1])));
      g.strokeStyle = c;
      g.lineWidth = w;
      g.stroke();
    }
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = "#ffffff";
  g.font = `400 27px ${FONT}`;
  g.fillText(p.stone[0], 1, -102);
  const ws = p.stone[1].split(/, | (?=in |R1|agents|editing|weights|parts)/);
  let f = 14;
  g.font = `400 ${f}px ${FONT}`;
  const m = Math.max(...ws.map((s) => g.measureText(s).width));
  if (m > 80) g.font = `400 ${(f * 80) / m}px ${FONT}`;
  g.fillStyle = rgb(mix(e, "#ffffff", 0.5));
  ws.forEach((s, j) => g.fillText(s, 1, -76 + j * 18));
  wash.on = true;
  g.save();
  const go = still ? 0 : clamp((560 - d) / 330),
    k = i % 2 ? -1 : 1;
  g.translate(-14 + go * 190 * k, -152 - go * go * 280);
  g.scale(k * 1.35, 1.35);
  ANIMAL.crow(g, i, "#ff3a4a", go > 0 ? 1 : 0);
  g.restore();
}
const grown = (i) => clamp((i - 0.3) / (LAST - 3)) ** 0.85;
const linked = (i) => (i < 9.5 ? 0 : i < 11 ? 2 : 4);

/* ---------- one frame ---------- */
/* light on the ground is cut, not rounded */
const shard = (x, y, a, b, k = 0.2) => {
  g.beginPath();
  g.moveTo(x - a, y + b * k);
  g.lineTo(x - a * 0.2, y - b);
  g.lineTo(x + a, y - b * k);
  g.lineTo(x + a * 0.3, y + b);
  g.closePath();
};
/* measured after the words change, so the grass always sits just above them */
const roofOf = (p) => (PLACES.indexOf(p) % 3 != 1 ? 236 : 192);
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
  K = Math.min(H / 820, Math.max(W / 440, 0.74), 1.45);
  hor = W < 700 ? Math.min(H * 0.425, H - 238 - 262 * K) : H * 0.425;
  $("track").style.height = END * PX + H + "px";
  bankY();
  /* no tree may swing in front of the path as the camera passes it */
  trail = planted.filter((w) => {
    if (w.kind == "rock") return true;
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
  const room = reach(SITE) + view() - ROAD - 50;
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
  const en = power(si),
    pw = clamp((si - 1.4) / 9) * 0.75 + gait * 0.12 + flash * 0.6;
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
    sr = L.sr * K,
    sun = g.createRadialGradient(sx, sy, sr * 0.9, sx, sy, sr * 1.5 + 230 * K);
  sun.addColorStop(0, rgb(L.sun, 0.7));
  sun.addColorStop(0.35, rgb(L.sun, 0.24));
  sun.addColorStop(1, rgb(L.sun, 0));
  g.fillStyle = sun;
  g.fillRect(0, 0, W, hor + 10);
  g.beginPath();
  g.arc(sx, sy, sr, 0, 7);
  g.fillStyle = c(L.sun);
  g.fill();
  if (si > 10.4) {
    g.fillStyle = `rgba(150,160,215,${0.42 * clamp(si - 10.4)})`;
    for (const [a, b, r] of [
      [-0.36, -0.22, 0.24],
      [0.3, 0.25, 0.3],
      [0.3, -0.42, 0.14],
      [-0.1, 0.5, 0.18],
      [-0.62, 0.2, 0.1],
    ]) {
      g.beginPath();
      g.arc(sx + a * sr, sy + b * sr, r * sr, 0, 7);
      g.fill();
    }
  }
  const drift = still ? 0 : t * 2.2;
  for (const [s, X, Y, z, sp] of [
    [1, 0.02, 1.0, 0.78, 0.6],
    [2, 0.66, 1.02, 0.9, 0.8],
    [3, 0.36, 0.6, 0.42, 1.1],
    [4, 0.92, 0.5, 0.36, 1.3],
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
  /* crows by day; at dusk something much longer */
  const lng = clamp((si - 7.3) / 0.8);
  if (lng) {
    const k = 0.9 * K,
      X = ((t * 30 + 900) % (W + 1700 * k)) - 200 * k;
    g.globalAlpha = lng;
    serpent(g, X, hor * 0.36, k, ["#3a2f9a", "#8a7bff"], [L.mid, 0.3]);
    g.globalAlpha = 1;
  }
  if (si < 8.4)
    for (let i = 0; i < 7; i++) {
      const X = ((t * 24 + i * 38) % (W * 1.6)) - W * 0.2,
        y = hor * 0.3 + Math.sin(i * 2.2) * 30 * K + Math.sin(t + i) * 5,
        k = (0.34 + (i % 3) * 0.09) * K;
      g.save();
      g.translate(X, y);
      g.scale(k, k);
      g.globalAlpha = 0.9;
      inked = 0;
      BEAST.crow(g, i, "#ff3a4a", 1);
      g.restore();
    }
  g.globalAlpha = 1;
  /* hills and far woods */
  for (const [b, a, par, k, sd] of [
    [120, 150, 0.05, 0.08, 2],
    [50, 96, 0.1, 0.34, 9],
  ]) {
    /* broken ridges, sunlit on one side */
    const st = 34 * K,
      o = camX * par * 4 * K,
      n0 = Math.floor(o / st) - 1,
      ht = (i) =>
        hor -
        (b * 0.3 +
          a * (rnd(i * 3 + sd) ** 1.3 * 0.75 + (Math.sin(i * 0.33 + sd) * 0.5 + 0.5) * 0.6)) *
          K,
      lt = rgb(mix(mix(L.hill, L.cloud, 0.5), L.fog, k)),
      dk = rgb(mix(mix(L.hill, "#0a0628", 0.34), L.fog, k));
    for (let i = n0; i * st - o < W + st; i++) {
      const x = i * st - o,
        y1 = ht(i),
        y2 = ht(i + 1),
        m = x + st * (0.4 + rnd(i) * 0.3);
      g.beginPath();
      g.moveTo(x - 0.6, y1);
      g.lineTo(x + st + 0.6, y2);
      g.lineTo(x + st + 0.6, hor + 9);
      g.lineTo(x - 0.6, hor + 9);
      g.fillStyle = y2 < y1 ? lt : dk;
      g.fill();
      g.beginPath();
      g.moveTo(x, y1);
      g.lineTo(m, mixn(y1, hor, 0.45));
      g.lineTo(x + st * 0.1, hor);
      g.lineTo(x - 0.6, hor);
      g.closePath();
      g.fillStyle = y2 < y1 ? dk : lt;
      g.globalAlpha = 0.55;
      g.fill();
      g.globalAlpha = 1;
    }
  }
  const gr = g.createLinearGradient(0, hor, 0, H);
  gr.addColorStop(0, c(mix(L.grass, L.fog, 0.5)));
  gr.addColorStop(0.12, c(mix(L.grass, L.lit, 0.3)));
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
      shard(p[0], p[1], p[2] * (80 + a * 130), p[2] * (7 + a * 9));
      g.fillStyle = rgb(j % 2 ? L.lit : L.deep, j % 2 ? 0.38 : 0.42);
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
  lane(-0.09, 1.1, rgb(INK, 0.75));
  const tr = g.createLinearGradient(0, hor, 0, H);
  tr.addColorStop(0, c(mix(L.path, L.fog, 0.4)));
  tr.addColorStop(0.3, c(L.path));
  tr.addColorStop(1, c(L.pathd));
  lane(0, 1, tr);
  lane(0.68, 1, rgb(L.pathd, 0.62));
  lane(0.14, 0.22, rgb(L.sun, 0.4));
  for (let z = Math.ceil((pos + 110) / 19) * 19; z < pos + 1200; z += 19) {
    const a = rnd(z),
      b = rnd(z + 3),
      p = P(cx(z) + (a - 0.5) * 150, 0, z),
      big = b > 0.62;
    shard(p[0], p[1], p[2] * (big ? 18 + b * 30 : 4 + b * 8), p[2] * (big ? 3 + b * 4 : 2 + b * 3));
    g.fillStyle = big ? (a > 0.5 ? rgb(L.sun, 0.34) : rgb(L.pathd, 0.5)) : rgb(L.pathd, 0.9);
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
    tall = mixn(104, 172, gr1);
  const walker = walkX(pos),
    ballX = walker + (cx(zb) - cx(zk)) * (1 - end01) + lean * (36 + 10 * gr1),
    wx = P(walker, 0, zk)[0];
  if (cutin > 0) eyes(en, grown(si)); /* behind the towers, so it never covers a name */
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
      if (p[0] < -40 || p[0] > W + 40 || (d < KID + 40 && Math.abs(p[0] - wx) < 100 * K)) continue;
      g.globalAlpha = clamp((1250 - d) / 350) * clamp((d - 112) / 80);
      g.globalAlpha *= d < SITE ? bare(p[0], p[1] - h) : 1;
      const sp = tuft(Math.floor(rnd(z + 12) * 9), clamp(Math.round(z / GAP - 0.4), 0, 14));
      g.drawImage(sp, p[0] - h * 0.62, p[1] - h + 2, h * 1.25, h);
      g.globalAlpha = 1;
    } else if (ty == 2) {
      const p = PLACES[o],
        s = site(o),
        x = cx(z) + s.sg * (o == LAST ? CAMP : off(p));
      g.globalAlpha = clamp((d - 215) / 130) * clamp((2500 - d) / 600);
      if (g.globalAlpha <= 0.01) {
        g.globalAlpha = 1;
        continue;
      }
      {
        const q0 = P(x, 170, z),
          r = 430 * q0[2],
          h = g.createRadialGradient(q0[0], q0[1], 0, q0[0], q0[1], r);
        h.addColorStop(0, rgb(EN[p.n], o == LAST ? 0.12 : 0.12 + 0.34 * L.star));
        h.addColorStop(1, rgb(EN[p.n], 0));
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
        ANIMAL[o.k](g, o.id, en);
      });
      g.globalAlpha = 1;
    } else if (ty == 6) at(endX() + 62, 0, z, () => fire(0));
    else if (ty == 4) {
      at(walker, 0, zk, () => {
        wash.on = false;
        aura(g, tall, tall * 0.34, en, clamp(pw));
        wash.on = true;
      });
      const hop = stage > 1 ? 10 + stage * 5 + (still ? 0 : Math.sin(t * 1.6) * 4) : 0,
        p = P(ballX, R + hop, zb),
        f = P(ballX, 0, zb);
      g.beginPath();
      g.ellipse(f[0], f[1], R * 1.15 * f[2], R * 0.26 * f[2], 0, 0, 7);
      g.fillStyle = "rgba(30,40,70,.35)";
      g.fill();
      drawBall(g, p[0], p[1], R * p[2] * (1 + flash * 0.35), stage, D, en);
      if (flash > 0) {
        g.beginPath();
        g.arc(p[0], p[1], R * p[2] * (1.2 + (1 - flash) * 2.6), 0, 7);
        g.strokeStyle = `rgba(255,255,240,${flash})`;
        g.lineWidth = 4;
        g.stroke();
      }
    } else {
      const hi = clamp(1 - Math.abs(Math.cos(turn) + 1) * 4) * (1 - gait) > 0.5;
      at(walker, 0, zk, () => {
        if (pw > 0.3)
          for (let i = 0; i < 9; i++) {
            /* the ground lets go of its stones */ const r0 = rnd(i + 4),
              k = still ? r0 : (t * (0.12 + r0 * 0.12) + r0) % 1,
              x = (rnd(i + 20) - 0.5) * tall * 1.7,
              y = k * tall * (0.5 + r0 * 0.5),
              q = (4 + r0 * 7) * Math.min(1, k * 6, (1 - k) * 5) * (0.6 + pw * 0.5),
              a = t * (r0 - 0.5) * 2;
            path(
              [
                [x - q, y],
                [x - q * 0.2, y + q * 0.9],
                [x + q, y + q * 0.3],
                [x + q * 0.6 + Math.sin(a) * q * 0.3, y - q * 0.7],
                [x - q * 0.4, y - q * 0.8],
              ],
              "#3c3560",
              INK,
              2.4,
            );
            path(
              [
                [x - q, y],
                [x - q * 0.2, y + q * 0.9],
                [x + q * 0.2, y + q * 0.1],
                [x - q * 0.4, y - q * 0.8],
              ],
              "#a498cc",
            );
          }
        person(g, tall, gr1, walk, gait, turn, {
          wave: hi && (pos < 70 || pos > END - 90),
          en,
          pw,
          blow,
        });
        if (pw > 0.5 && rnd(beat() * 1.3) > 0.62) {
          /* sparks jump beside him, never across him */ wash.on = false;
          const q = rnd(beat()) > 0.5 ? 1 : -1,
            y = -tall * (0.25 + rnd(beat() + 3) * 0.55);
          bolt(g, q * tall * 0.24, y, q * tall * 0.4, y - tall * 0.16, en, 2, beat(), 0);
          wash.on = true;
        }
      });
    }
  }
  wash.on = false;
  /* light falling through the leaves */
  if (L.ray > 0.05) {
    g.globalCompositeOperation = "screen";
    for (let i = 0; i < 6; i++) {
      const a = 1.9 + i * 0.17 + (still ? 0 : Math.sin(t * 0.16 + i * 1.7) * 0.03),
        w = 0.03 + rnd(i) * 0.07,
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
  if (speed || flash) rush(en);
  wash.on = false;
  /* the caption sits on a slash of ink */
  const by = bank - 26 * K,
    sl = Math.min(46, W * 0.05),
    o0 = camX * 1.6 * K,
    B = 15;
  g.fillStyle = BLK;
  for (let j = 0; j < 4; j++) {
    const q = 9,
      a = 3.4 - j * 0.85;
    g.beginPath();
    for (let x = ((j % 2) * q) / 2; x < W; x += q) {
      const y = by - 14 - j * q * 0.86 + sl * (x / W - 0.5);
      g.moveTo(x + a, y);
      g.arc(x, y, a, 0, 6.2832);
    }
    g.fill();
  }
  const edge = (e, f, k) => {
    g.beginPath();
    g.moveTo(-4, H + 4);
    g.lineTo(-4, by + e - sl / 2);
    for (let i = Math.floor(o0 / 74) - 1; i * 74 - o0 < W + 80; i++) {
      const x = i * 74 + rnd(i + 8) * 40 - o0,
        y = by + e + sl * (x / W - 0.5),
        h = rnd(i + 3) ** 4 * 44 * k + 2,
        w = 26 + rnd(i) * 22;
      g.lineTo(x, y);
      g.lineTo(x + w, y - h);
      g.lineTo(x + w * 0.62, y + 1);
    }
    g.lineTo(W + 4, by + e + sl / 2);
    g.lineTo(W + 4, H + 4);
    g.closePath();
    g.fillStyle = f;
    g.fill();
  };
  edge(-5, rgb(en), 1);
  edge(0, BLK, 0.8);
  if (flash > 0.955 && !still) {
    /* impact frame: one negative drawing */ g.globalCompositeOperation = "difference";
    g.fillStyle = "#ffffff";
    g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = "source-over";
  }
}
/* speed lines from the edges in, redrawn on every beat */
function rush(en) {
  const p = clamp((Math.abs(speed) - 210) / 260) * 0.7 + clamp(flash * 1.4 - 0.3);
  if (p < 0.04 || still) return;
  const B = beat(),
    X = W / 2 + (P(camX, 0, pos + KID)[0] - W / 2),
    Y = hor + 60 * K,
    r0 = Math.hypot(W, H);
  for (let i = 0; i < 64; i++) {
    const a = ((i + rnd(B * 3 + i)) / 64) * 6.283,
      r = r0 * (0.3 + rnd(B + i * 7) * 0.22),
      w = 0.004 + rnd(B * 5 + i) * 0.011;
    g.beginPath();
    g.moveTo(X + Math.cos(a) * r, Y + Math.sin(a) * r * 0.8);
    g.lineTo(X + Math.cos(a - w) * r0, Y + Math.sin(a - w) * r0);
    g.lineTo(X + Math.cos(a + w) * r0, Y + Math.sin(a + w) * r0);
    g.fillStyle = i % 4 ? `rgba(255,255,255,${p * 0.6})` : rgb(en, p * 0.8);
    g.fill();
  }
}
/* the cut-in: his eyes, the moment the ball learns something new */
function eyes(en, gr) {
  const k = 1 - cutin,
    a = clamp(k * 7) * clamp(cutin * 6),
    h = Math.min(H * 0.2, W * 0.2) * a,
    y = H * 0.3,
    sl = W * 0.035;
  if (h < 2) return;
  const band = (m) => {
    g.beginPath();
    g.moveTo(-9, y - h / 2 - m + sl);
    g.lineTo(W + 9, y - h / 2 - m - sl);
    g.lineTo(W + 9, y + h / 2 + m - sl);
    g.lineTo(-9, y + h / 2 + m + sl);
    g.closePath();
  };
  band(11);
  g.fillStyle = BLK;
  g.fill();
  band(6);
  g.fillStyle = rgb(en);
  g.fill();
  g.save();
  band(0);
  g.clip();
  g.fillStyle = "#c98a5c";
  g.fillRect(0, 0, W, H);
  const u = Math.min(H * 0.2, W * 0.2),
    X = W / 2 + (1 - clamp(k * 5)) * W * 0.4 - k * 16,
    B = beat(),
    pl = (p, f) => {
      g.beginPath();
      p.forEach((q, i) =>
        i ? g.lineTo(X + q[0] * u, y + q[1] * u) : g.moveTo(X + q[0] * u, y + q[1] * u),
      );
      g.closePath();
      g.fillStyle = f;
      g.fill();
    };
  pl(
    [
      [0.5, -1],
      [0.34, 0.2],
      [0.2, 0.9],
      [9, 0.9],
      [9, -1],
    ],
    "#7f4838",
  );
  g.save();
  g.translate(X, y);
  for (const s of [-1, 1]) {
    const q = (v) => s * v * u;
    g.beginPath();
    g.moveTo(q(0.42), u * 0.16);
    g.lineTo(q(0.74), -u * 0.1);
    g.lineTo(q(1.5), -u * 0.24);
    g.lineTo(q(1.42), u * 0.1);
    g.lineTo(q(0.8), u * 0.26);
    g.closePath();
    g.fillStyle = "#fffdf6";
    g.fill();
    g.save();
    g.clip();
    g.beginPath();
    g.ellipse(q(0.98), u * 0.0, u * 0.21, u * 0.25, 0, 0, 7);
    g.fillStyle = BLK;
    g.fill();
    g.beginPath();
    g.ellipse(q(0.98), u * 0.0, u * 0.18, u * 0.22, 0, 0, 7);
    g.fillStyle = rgb(en);
    g.fill();
    g.beginPath();
    g.ellipse(q(0.98), u * 0.02, u * 0.08, u * 0.12, 0, 0, 7);
    g.fillStyle = BLK;
    g.fill();
    g.beginPath();
    g.arc(q(0.98) - u * 0.08, -u * 0.07, u * 0.055, 0, 7);
    g.fillStyle = "#fff";
    g.fill();
    g.restore();
    const z = (p, f) => {
      g.beginPath();
      p.forEach((w, i) => (i ? g.lineTo(q(w[0]), u * w[1]) : g.moveTo(q(w[0]), u * w[1])));
      g.closePath();
      g.fillStyle = f;
      g.fill();
    };
    z(
      [
        [0.36, 0.2],
        [0.7, -0.17],
        [1.64, -0.36],
        [1.5, -0.2],
        [0.78, -0.06],
      ],
      INK,
    );
    z(
      [
        [0.82, 0.29],
        [1.34, 0.16],
        [1.3, 0.21],
        [0.84, 0.33],
      ],
      INK,
    );
    z(
      [
        [0.2, 0.02],
        [0.3, -0.2],
        [1.6, -0.62],
        [1.86, -0.5],
        [1.3, -0.4],
        [0.5, -0.12],
      ],
      "#17121f",
    );
  }
  g.restore();
  const hr = [[-9, -1]];
  [
    [-3.2, 0.1],
    [-2.7, -0.5],
    [-2.2, 0.34],
    [-1.75, -0.5],
    [-1.2, -0.18],
    [-0.75, -0.56],
    [-0.12, 0.06],
    [0.2, -0.5],
    [0.75, -0.26],
    [1.3, -0.55],
    [1.95, 0.3],
    [2.3, -0.5],
    [3, 0.16],
  ].forEach((q) => hr.push(q));
  hr.push([9, -1]);
  pl(hr, "#17121f");
  pl(
    [
      [-0.4, -1],
      [-0.12, 0.02],
      [-0.05, -1],
    ],
    "#f4f1ff",
  );
  for (let i = 0; i < 26; i++) {
    const Y = y + (rnd(B * 3 + i) - 0.5) * h * 1.3,
      L = W * (0.1 + rnd(B + i) * 0.3),
      x = rnd(B * 7 + i * 3) * W * 1.2 - W * 0.1;
    if (Math.abs(x + L / 2 - X) < u * 2.4) continue;
    g.fillStyle = i % 2 ? "rgba(255,255,255,.8)" : rgb(en);
    g.beginPath();
    g.moveTo(x, Y);
    g.lineTo(x + L, Y - 1.6 - ((sl * L) / W) * 2);
    g.lineTo(x + L, Y + 1.6 - ((sl * L) / W) * 2);
    g.fill();
  }
  g.restore();
}
/* petals in spring, pollen in summer, leaves in autumn, fireflies that learn to connect at night */
const dabs = (x, y, s, a) => {
  const u = Math.cos(a) * s,
    v = Math.sin(a) * s,
    k = 0.2 + 0.5 * Math.abs(Math.sin(a * 1.3));
  g.beginPath();
  g.moveTo(x - u, y - v);
  g.quadraticCurveTo(x - v * k, y + u * k, x + u, y + v);
  g.quadraticCurveTo(x + v * k, y - u * k, x - u, y - v);
};
function drifting(si) {
  const kind = si < 2.7 ? 0 : si < 6.4 ? 1 : si < 10.3 ? 2 : 3,
    fl = [],
    lk = linked(si);
  for (let i = 0; i < 46; i++) {
    const z = pos + 170 + ((((i * 97.3 - pos) % 1300) + 1300) % 1300),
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
      dabs(p[0], p[1], s, a);
      g.fillStyle = kind
        ? ["#ffb42e", "#ff3a34", "#ff7a2a", "#ffe27a"][i % 4]
        : ["#ff9ac4", "#ff4a8a", "#ffe0ec"][i % 3];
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
    : "<h2>Scroll to walk in</h2><p>Every tower holds problems I beat. Click a logo to see which.</p>";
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
  cutin = 0,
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
  walk += Math.min(v / mixn(34, 48, grown(si0)), 5) * dt;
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
    if (st > stage && !still) cutin = 1;
    stage = st;
    flash = still ? 0 : 1;
  }
  cutin = Math.max(0, cutin - dt * 0.72);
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
