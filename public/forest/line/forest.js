/* V4: V1's calm black page and thin, even lines, on V2's walk into the forest, with V3's fighter.
   Everything is drawn fresh as lines each frame, so it is sharp on any screen. Colour is kept
   for four things only: blue shadow, the power around him, the icons, and his scarf and ball. */
const $ = (i) => document.getElementById(i);
const GAP = 1200,
  PX = 1.3,
  F = 430,
  EY = 210,
  KID = 345,
  BALL = 356,
  SITE = 585,
  R = 25;
const LAST = PLACES.length - 1,
  END = LAST * GAP,
  SERIF = "Newsreader,Georgia,serif",
  MONO = '"JetBrains Mono",ui-monospace,monospace';
/* the only palette */
const LINE = "#d9d7d0",
  SOFT = "#8d8c87",
  DIM = "#4a4a48",
  FACE = "#1f1f1e",
  DARK = "#121213",
  BLUE = "#141b36",
  LIT = "#f3f1e9";
const EN = {
  School: "#f0b04a",
  "Continual Engine": "#4fc9bd",
  Apps: "#8fcf62",
  Rails: "#ee5f62",
  Messaging: "#5a9df0",
  Data: "#f0954a",
  Observatory: "#a585ee",
  Cloud: "#ee7fb0",
  Platform: "#f0844a",
  Media: "#ee5a80",
  "AI lab": "#4fd09a",
  Library: "#eec65a",
  Camp: "#f08a4a",
};
const power = (si) => {
  const a = clamp(Math.floor(si), 1, LAST),
    b = Math.min(LAST, a + 1);
  return mix(EN[PLACES[a].n], EN[PLACES[b].n], clamp((si - a) * 1.6 - 0.3));
};
const cv = $("c");
let g = cv.getContext("2d", { alpha: false });
const paint = (x, fn) => {
  const keep = g,
    z = Z;
  g = x;
  U = 0;
  V = 640;
  Z = 1;
  try {
    fn();
  } finally {
    g = keep;
    Z = z;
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
  Z = 1;
/* The winding trail. It is furthest from each tower exactly where the tower stands, so it never
   runs under a wall or curls in behind one, and he can simply follow it. */
const cx = (z) => 140 * Math.cos(((z - SITE - 60) * Math.PI) / GAP);
const mixn2 = (a, b, k) => a + (b - a) * k;
const site = (i) => ({ z: i * GAP + SITE, sg: i % 2 ? 1 : -1 });
/* Where a tower and the camera stand, measured from the road beside the tower. The wall always keeps
   clear of the road, whatever the screen; the camera then fits him on one side and the tower on the other. */
const ROAD = 84,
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
    `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="120" viewBox="0 0 120 80"><style>*{stroke:#22222a;stroke-width:1.8;fill:none;stroke-linejoin:round}.f,.f *{fill:#fff}.d,.d *{fill:#b9c4e6}.r{fill:#e8442a}.rk{stroke:#e8442a;stroke-width:3}.k,.n{fill:none}</style>${OBJ[o]}</svg>`,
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

/* ---------- planting: fewer trees, more air ---------- */
const world = [];
for (let z = 160, n = 0; z < END + 3400; z += 58, n++)
  world.push({
    z,
    sg: n % 2 ? 1 : -1,
    o: 235 + rnd(n + 500) ** 1.3 * 820,
    k: Math.floor(rnd(n + 9) * 3),
    h: 215 + rnd(n + 40) * 165,
  });
/* who lives here: a few, well apart */
const LIFE = [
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
].map((k, i) => ({
  k,
  z: i * GAP + 1060,
  sd: -site(i).sg,
  o: k == "wolf" || k == "stag" ? 330 : 270,
  f: site(i).sg,
  id: i * 1.7,
}));
const planted = world.filter((w) => {
  for (let i = 1; i <= LAST; i++) {
    const s = site(i),
      d = s.z - w.z;
    if (w.sg == s.sg && d > -140 && d < 580 && w.o < 780) return false;
  }
  for (const a of LIFE) {
    const d = a.z - w.z;
    if (w.sg == a.sd && d > -40 && d < 420 && w.o < a.o + 190) return false;
  }
  return true;
});
let trail = planted;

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
const NAME = (s) => `500 ${s}px ${SERIF}`,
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

/* ---------- drawing kit, y goes up. Line widths are in screen pixels, so near and far lines match ---------- */
let U = 0,
  V = 640,
  S = null;
const lw = (w) => (w * Math.min(1.25, 0.55 + 0.45 * Z)) / Z;
const path = (p, f, s, w = 1.2) => {
  g.beginPath();
  p.forEach((a, i) => (i ? g.lineTo(a[0], -a[1]) : g.moveTo(a[0], -a[1])));
  g.closePath();
  if (f) {
    g.fillStyle = f;
    g.fill();
  }
  if (s) {
    g.strokeStyle = s;
    g.lineWidth = lw(w);
    g.lineJoin = "round";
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
const line = (a, b, c, d, s, w = 1.2) => {
  g.beginPath();
  g.moveTo(a, -b);
  g.lineTo(c, -d);
  g.strokeStyle = s;
  g.lineWidth = lw(w);
  g.stroke();
};
const disc = (x, y, r, f, s, w = 1.2) => {
  g.beginPath();
  g.arc(x, -y, r, 0, 7);
  if (f) {
    g.fillStyle = f;
    g.fill();
  }
  if (s) {
    g.strokeStyle = s;
    g.lineWidth = lw(w);
    g.stroke();
  }
};
const text = (s, x, y, size, col, font = SERIF, al = "center", max = 0) => {
  g.font = `500 ${size}px ${font}`;
  if (max) {
    const w = g.measureText(s).width;
    if (w > max) g.font = `500 ${(size * max) / w}px ${font}`;
  }
  g.textAlign = al;
  g.textBaseline = "middle";
  g.fillStyle = col;
  g.fillText(s, x, -y);
};
const glow = (x, y, r, c, a) => {
  const q = g.createRadialGradient(x, -y, 0, x, -y, r);
  q.addColorStop(0, rgb(c, a));
  q.addColorStop(1, rgb(c, 0));
  g.fillStyle = q;
  g.fillRect(x - r, -y - r, r * 2, r * 2);
};
const q3 = (x, y, dz) => {
  const s = V / (V + dz);
  return [U + (x - U) * s, EY + (y - EY) * s];
};
/* a block: plain front, blue shadow on the side turned away */
function box(x, y, w, h, d, f = FACE, side = BLUE) {
  const c = [x, y],
    b = [x + w, y],
    e = [x + w, y + h],
    k = [x, y + h],
    A = q3(x, y, d),
    B = q3(x + w, y, d),
    C = q3(x + w, y + h, d),
    T = q3(x, y + h, d);
  if (x > U) path([c, A, T, k], side, SOFT, 1);
  else if (x + w < U) path([b, B, C, e], side, SOFT, 1);
  if (y + h < EY) path([k, e, C, T], side, SOFT, 1);
  path([c, b, e, k], f, SOFT, 1.2);
}
/* V1's three trees: pine, round, tall. One edge line, a lit left side and a blue right side */
function tree(k, h, sh) {
  const a = rgb(mix("#0c0c0d", "#3b3b3a", sh)),
    b = rgb(mix("#08090f", "#171e3a", sh)),
    e = rgb(mix("#1c1c1c", "#a9a7a0", sh)),
    sw = still ? 0 : Math.sin(t * 0.8 + h) * h * 0.005;
  g.beginPath();
  g.moveTo(-h * 0.016, 0);
  g.lineTo(-h * 0.011, -h * 0.5);
  g.lineTo(h * 0.011, -h * 0.5);
  g.lineTo(h * 0.016, 0);
  g.closePath();
  g.fillStyle = e;
  g.fill();
  const stroke = () => {
    g.strokeStyle = e;
    g.lineWidth = lw(1.1);
    g.stroke();
  };
  if (k == 0)
    for (let i = 0; i < 4; i++) {
      const y = h * (0.16 + i * 0.19),
        w = h * (0.25 - i * 0.045),
        m = sw * (i + 1) * 0.5,
        n = h * 0.32,
        tier = () => {
          g.beginPath();
          g.moveTo(m, -y - n);
          g.quadraticCurveTo(m - w * 0.3, -y - n * 0.35, -w, -y);
          g.quadraticCurveTo(0, -y + h * 0.045, w, -y);
          g.quadraticCurveTo(m + w * 0.3, -y - n * 0.35, m, -y - n);
          g.closePath();
        };
      tier();
      g.fillStyle = b;
      g.fill();
      g.beginPath();
      g.moveTo(m, -y - n);
      g.quadraticCurveTo(m - w * 0.3, -y - n * 0.35, -w, -y);
      g.quadraticCurveTo(-w * 0.4, -y + h * 0.024, m, -y + h * 0.022);
      g.closePath();
      g.fillStyle = a;
      g.fill();
      tier();
      stroke();
    }
  else if (k == 1) {
    const r = h * 0.25,
      c = [
        [-r * 0.55, h * 0.54, r * 0.74],
        [r * 0.62, h * 0.55, r * 0.7],
        [sw, h * 0.73, r],
      ];
    c.forEach((o) => {
      g.beginPath();
      g.arc(o[0], -o[1], o[2] + lw(1.1), 0, 7);
      g.fillStyle = e;
      g.fill();
    });
    c.forEach((o) => {
      g.beginPath();
      g.arc(o[0], -o[1], o[2], 0, 7);
      g.fillStyle = b;
      g.fill();
    });
    c.forEach((o) => {
      g.beginPath();
      g.arc(o[0] - o[2] * 0.2, -o[1] - o[2] * 0.2, o[2] * 0.74, 0, 7);
      g.fillStyle = a;
      g.fill();
    });
    line(0, h * 0.2, 0, h * 0.6, e, 1.6);
    line(0, h * 0.4, h * 0.09, h * 0.52, e, 1.2);
    line(0, h * 0.47, -h * 0.07, h * 0.57, e, 1.2);
  } else {
    g.beginPath();
    g.ellipse(sw, -h * 0.58, h * 0.12, h * 0.41, 0, 0, 7);
    g.fillStyle = b;
    g.fill();
    stroke();
    g.beginPath();
    g.ellipse(sw - h * 0.032, -h * 0.6, h * 0.07, h * 0.34, 0, 0, 7);
    g.fillStyle = a;
    g.fill();
  }
}
/* a few blades of grass, each a single line */
const grass = (s, sh) => {
  const c = rgb(mix("#161616", "#8d8c87", sh));
  for (let i = 0; i < 7; i++) {
    const a = (i - 3) * 4.4 + rnd(s + i) * 3,
      h = 15 + rnd(s + i + 7) * 20 - Math.abs(i - 3) * 2;
    g.beginPath();
    g.moveTo(a * 0.5, 0);
    g.quadraticCurveTo(
      a * 0.7,
      -h * 0.6,
      a * 1.7 + (still ? 0 : Math.sin(t * 1.1 + s + i) * 1.2),
      -h,
    );
    g.strokeStyle = c;
    g.lineWidth = lw(1.1);
    g.stroke();
  }
};

/* ---------- towers ---------- */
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
function sigil(n, x, y) {
  const e = S;
  glow(x, y, 74, e, 0.22);
  disc(x, y, 34, "#0b0b0c", e, 1.6);
  g.save();
  g.translate(x, -y);
  g.rotate(still ? 0 : t * 0.25);
  g.setLineDash([4, 13.8]);
  g.beginPath();
  g.arc(0, 0, 42, 0, 6.2832);
  g.strokeStyle = e;
  g.lineWidth = lw(1.6);
  g.stroke();
  g.restore();
  g.save();
  g.translate(x, -y);
  g.scale(0.72, 0.72);
  g.strokeStyle = e;
  g.lineWidth = lw(1.9) / 0.72;
  g.lineJoin = g.lineCap = "round";
  g.stroke(GP[n]);
  g.restore();
}
/* a swept roof in a few long curves */
function swept(w, y, up, o) {
  const a = w / 2 + o,
    rr = w * 0.2,
    go = () => {
      g.beginPath();
      g.moveTo(-a, -(y + 16));
      g.quadraticCurveTo(-w * 0.4, -(y + 1), 0, -(y - 3));
      g.quadraticCurveTo(w * 0.4, -(y + 1), a, -(y + 16));
      g.quadraticCurveTo(w * 0.34, -(y + up * 0.34), rr, -(y + up));
      g.lineTo(-rr, -(y + up));
      g.quadraticCurveTo(-w * 0.34, -(y + up * 0.34), -a, -(y + 16));
      g.closePath();
    };
  go();
  g.fillStyle = "#2b2b2a";
  g.fill();
  g.save();
  g.clip();
  g.fillStyle = BLUE;
  g.beginPath();
  g.moveTo(0, -(y + up));
  g.lineTo(w * 0.1, -(y - 10));
  g.lineTo(a + 9, -(y - 10));
  g.lineTo(a + 9, -(y + up + 4));
  g.fill();
  for (let i = -5; i < 6; i++) {
    g.beginPath();
    g.moveTo((rr * i) / 5, -(y + up));
    g.quadraticCurveTo(
      (w * 0.3 * i) / 5,
      -(y + up * 0.36),
      (a * i) / 5,
      -(y + 9 * (i / 5) ** 2 - 4),
    );
    g.strokeStyle = DIM;
    g.lineWidth = lw(1);
    g.stroke();
  }
  g.restore();
  go();
  g.strokeStyle = LINE;
  g.lineWidth = lw(1.5);
  g.lineJoin = "round";
  g.stroke();
  path(
    [
      [-rr - 10, y + up + 9],
      [-rr - 4, y + up],
      [rr + 4, y + up],
      [rr + 10, y + up + 9],
    ],
    "#2b2b2a",
    LINE,
    1.3,
  );
}
/* everything above the walls; also drawn over the open house */
function crown(p, w, y) {
  S = EN[p.n];
  const two = PLACES.indexOf(p) % 3 != 1,
    up = 54;
  if (two) {
    box(-w * 0.16, y + up + 4, w * 0.32, 28, 40);
    for (let i = -2; i < 3; i++) rect(i * w * 0.055 - 4, y + up + 11, 8, 12, LIT);
  }
  if (two) swept(w * 0.48, y + up + 32, 36, 16);
  swept(w, y, up, 28);
  const top = y + (two ? up + 77 : up + 9);
  line(0, top, 0, top + 14, LINE, 1.4);
  sigil(p.n, 0, top + 56);
}
function house(i, p) {
  const w = p.w,
    h = p.h,
    b = p.lift || p.b || 18;
  if (p.q < 1) {
    g.scale(p.q, p.q);
    Z *= p.q;
  }
  S = EN[p.n];
  g.beginPath();
  g.ellipse(w * 0.06, 1, w * 0.66, 15, 0, 0, 7);
  g.fillStyle = "rgba(0,0,0,.7)";
  g.fill();
  if (p.n == "Apps") {
    /* up in a tree */ path(
      [
        [-54, 0],
        [-22, 26],
        [-18, b],
        [22, b],
        [26, 26],
        [58, 0],
      ],
      "#2b2b2a",
      SOFT,
    );
    path(
      [
        [22, b],
        [26, 26],
        [58, 0],
        [10, 0],
        [6, b],
      ],
      BLUE,
    );
    path(
      [
        [-w / 2, b],
        [-20, b],
        [-17, b - 50],
      ],
      FACE,
      SOFT,
    );
    path(
      [
        [w / 2, b],
        [22, b],
        [19, b - 50],
      ],
      BLUE,
      SOFT,
    );
  } else if (p.n == "Cloud") {
    const l = [];
    for (let j = 0; j < 7; j++) l.push([-w / 2 + (j * w) / 6, 34 + (j % 2) * 10, 38]);
    l.forEach((q) => disc(q[0], q[1], q[2] + lw(1.2), SOFT));
    l.forEach((q) => disc(...q, BLUE));
    l.forEach((q) => disc(q[0] - 7, q[1] + 8, q[2] * 0.72, "#2b2b2a"));
  } else {
    box(-w / 2 - 22, 0, w + 44, b / 2, 140);
    box(-w / 2 - 12, b / 2, w + 24, b / 2, 126);
  }
  box(-w / 2, b, w, h + 46, 110);
  hits.push({ i, q: rectScreen(-w / 2, b, w, h + 46) });
  /* lit windows, as on V1's signs, each with its logo */
  (p.lay = p.lay || front(p.rooms, w - 16, h - 8)).forEach((o) => {
    const x = -w / 2 + 8 + o.x + 4,
      y = b + h + 1 - o.y - o.h + 3,
      ww = o.w - 8,
      hh = o.h - 8,
      hot = hover && hover.r == o.r;
    rect(x, y, ww, hh, hot ? "#ffffff" : LIT);
    if (hot) rect(x - 3, y - 3, ww + 6, hh + 6, null, S, 2.4);
    const m = pic[o.r.n],
      q = o.t,
      th = q.f * LEAD * q.l.length,
      pad = Math.min(8, hh * 0.07),
      lh = hh - th - pad * 2.4,
      bx = q.side || ww * 0.68,
      by = q.side || lh * 0.94;
    let a = q.side,
      c = 0;
    if (m.complete && m.naturalWidth) {
      const s = Math.min(bx / m.naturalWidth, by / m.naturalHeight, 0.9);
      a = m.naturalWidth * s;
      c = m.naturalHeight * s;
    }
    const lx = q.side ? x + (ww - a - 9 - q.w * q.f) / 2 : x + ww / 2 - a / 2,
      ly = q.side ? y + hh / 2 : y + hh - pad - lh / 2;
    if (c) g.drawImage(m, lx, -ly - c / 2, a, c);
    g.font = NAME(q.f);
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = "#14141a";
    q.l.forEach((s, j) =>
      g.fillText(
        s,
        q.side ? lx + a + 9 + (q.w * q.f) / 2 : x + ww / 2,
        -((q.side ? y + hh / 2 - th / 2 : y + pad * 0.8) + th - (j + 0.5) * q.f * LEAD),
      ),
    );
    hits.push({ i, r: o.r, q: rectScreen(x, y, ww, hh) });
  });
  text(p.n, 0, b + h + 22, 31, "#ffffff", SERIF, "center", w - 20);
  {
    const k = p.k || 1;
    g.save();
    g.translate(0, -b - h - 46);
    g.scale(k, k);
    Z *= k;
    crown(p, w / k, 0);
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
  S = EN.Camp;
  g.save();
  g.translate(8, 0);
  hut = rectScreen(-110, 0, 220, 190);
  box(-95, 0, 190, 118, 110);
  rect(-76, 30, 50, 44, LIT);
  line(-51, 30, -51, 74, "#22222a", 1.6);
  line(-76, 52, -26, 52, "#22222a", 1.6);
  rect(-4, 0, 50, 76, LIT);
  line(21, 0, 21, 76, "#22222a", 1.6);
  text("Camp", 0, 96, 24, "#ffffff");
  swept(190, 118, 50, 26);
  g.restore();
}
function fire(x) {
  glow(x, 30, 200, "#ff9a4a", 0.3);
  line(x - 34, 3, x + 30, 13, SOFT, 5);
  line(x + 34, 3, x - 30, 13, DIM, 5);
  for (const [s, c] of [
    [1, "#e8442a"],
    [0.68, "#f59a3c"],
    [0.36, "#fdf0c4"],
  ]) {
    const f = still ? 0 : Math.sin(t * 6 + s * 7) * 4,
      h = 84 * s;
    g.beginPath();
    g.moveTo(x - 24 * s, -11);
    g.bezierCurveTo(x - 36 * s, -h * 0.5, x - 6 + f, -h * 0.6, x + f, -h - 10);
    g.bezierCurveTo(x + 8 + f, -h * 0.55, x + 34 * s, -h * 0.45, x + 24 * s, -11);
    g.closePath();
    g.fillStyle = c;
    g.fill();
  }
}
/* a milestone for each moment in AI, with a crow that leaves as you come near */
function sign(p, d, i) {
  g.beginPath();
  g.moveTo(-42, 0);
  g.lineTo(-42, -86);
  g.quadraticCurveTo(-42, -122, 0, -122);
  g.quadraticCurveTo(42, -122, 42, -86);
  g.lineTo(42, 0);
  g.closePath();
  g.fillStyle = FACE;
  g.fill();
  g.save();
  g.clip();
  g.fillStyle = BLUE;
  g.fillRect(26, -130, 30, 140);
  g.restore();
  g.strokeStyle = SOFT;
  g.lineWidth = lw(1.2);
  g.stroke();
  text(p.stone[0], 0, 88, 28, "#ffffff");
  const ws = p.stone[1].split(/, | (?=in |R1|agents|editing|weights|parts)/);
  let f = 12.5;
  g.font = `500 ${f}px ${MONO}`;
  const m = Math.max(...ws.map((s) => g.measureText(s).width));
  if (m > 74) f *= 74 / m;
  ws.forEach((s, j) => text(s, 0, 62 - j * 17, f, "#c9c7c0", MONO));
  g.save();
  const go = still ? 0 : clamp((560 - d) / 330),
    k = i % 2 ? -1 : 1;
  g.translate(-4 + go * 190 * k, -123 - go * go * 280);
  g.scale(k * 1.15, 1.15);
  thin = (lw(1.3) * 2) / 1.15;
  ANIMAL.crow(g, i, "#ff5a4a", go > 0 ? 1 : 0);
  g.restore();
}
const grown = (i) => clamp((i - 0.3) / (LAST - 3)) ** 0.85;

/* ---------- one frame ---------- */
const roofOf = (p) => (PLACES.indexOf(p) % 3 != 1 ? 231 : 163);
/* Words never sit on a picture. Each house has to end below whatever is written above it, on any
   screen: first the roof gets lower, then the walls, and as a last resort the whole house. */
const SIGN = 46,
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
  D = Math.min(devicePixelRatio || 1, 2);
  cv.width = W * D;
  cv.height = H * D;
  K = Math.min(H / 820, Math.max(W / 440, 0.74), 1.45);
  hor = W < 700 ? Math.min(H * 0.425, H - 250 - 262 * K) : H * 0.425;
  $("track").style.height = END * PX + H + "px";
  bankY();
  /* no tree may swing in front of the path as the camera passes it */
  trail = planted.filter((w) => {
    for (let d = 150; d < 1100; d += 60) {
      const p = w.z - d;
      if (p < 0 || p > END) continue;
      if (
        (((w.sg * (cx(w.z) - camAt(p)) + w.o - w.h * 0.27) * F) / d) * K <
        Math.min(W * 0.17, 215 * K) * (d < 560 ? 1 : 0.4)
      )
        return false;
    }
    return true;
  });
  /* on a phone the widest houses get narrower and taller, so every name stays on screen */
  const room = reach(SITE) + view() - ROAD - 44;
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
  bankTo = H - $("cap").offsetHeight - 22 * K;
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
  Z = p[2];
  fn(p);
  g.restore();
  Z = 1;
};
function ridge(par, base, amp, fill, edge, seed) {
  g.beginPath();
  g.moveTo(-5, hor + 9);
  for (let x = -5; x <= W + 12; x += 10) {
    const u = (x / K + camX * par * 4) / 130 + seed;
    g.lineTo(
      x,
      hor -
        (base +
          amp * (Math.sin(u) * 0.5 + Math.sin(u * 2.3 + 1) * 0.3 + Math.sin(u * 5.1) * 0.08)) *
          K,
    );
  }
  g.lineTo(W + 9, hor + 9);
  g.closePath();
  g.fillStyle = fill;
  g.fill();
  g.strokeStyle = edge;
  g.lineWidth = 1;
  g.stroke();
}

function frame() {
  g.setTransform(D, 0, 0, D, 0, 0);
  hits = [];
  hut = null;
  Z = 1;
  const si = pos / GAP,
    en = power(si),
    pw = clamp((si - 1.4) / 9) * 0.8 + flash * 0.5;
  g.fillStyle = "#000";
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 110; i++) {
    const b = 0.25 + 0.5 * rnd(i + 50) + (still ? 0 : 0.2 * Math.sin(t * 1.5 + i)),
      z = rnd(i + 77) > 0.9 ? 2 : 1.2;
    g.fillStyle = `rgba(255,255,250,${clamp(b, 0.1, 0.9)})`;
    const X = (((rnd(i) * 1.1 * W - camX * 0.03) % (W * 1.1)) + W * 1.1) % (W * 1.1),
      Y = rnd(i + 200) * hor * 0.92;
    if (behind(X, Y, z, z) > 0.9) g.fillRect(X, Y, z, z);
  }
  const sm = W < 700,
    mr = sm ? 20 : 46 * K,
    mx = W * (sm ? 0.88 : 0.72) - camX * (sm ? 0.01 : 0.04),
    my = sm ? 32 : hor - 168 * K,
    mg = g.createRadialGradient(mx, my, mr * 0.9, mx, my, mr * 3.4);
  mg.addColorStop(0, "rgba(200,210,240,.17)");
  mg.addColorStop(1, "rgba(200,210,240,0)");
  g.fillStyle = mg;
  g.fillRect(mx - mr * 4, my - mr * 4, mr * 8, mr * 8);
  const ml = g.createLinearGradient(mx - mr, my - mr, mx + mr, my + mr);
  ml.addColorStop(0, "#f3f1e9");
  ml.addColorStop(1, "#7f8499");
  g.beginPath();
  g.arc(mx, my, mr, 0, 7);
  g.fillStyle = ml;
  g.fill();
  for (const [a, b, r] of [
    [-0.35, -0.2, 0.2],
    [0.25, 0.3, 0.26],
    [0.35, -0.4, 0.12],
    [-0.2, 0.5, 0.11],
  ]) {
    g.beginPath();
    g.arc(mx + a * mr, my + b * mr, r * mr, 0, 7);
    g.fillStyle = "rgba(66,70,90,.28)";
    g.fill();
  }
  ridge(0.05, 62, 84, "#070709", "#2f2f31", 2);
  ridge(0.1, 28, 52, "#0a0a0c", "#414143", 9);
  const gr = g.createLinearGradient(0, hor, 0, H);
  gr.addColorStop(0, "#101012");
  gr.addColorStop(0.6, "#070708");
  gr.addColorStop(1, "#030303");
  g.fillStyle = gr;
  g.fillRect(0, hor + 8, W, H);

  /* the path: two clean lines */
  const zs = [];
  for (let z = pos + 105, s = 6; z < pos + 2700; z += s, s *= 1.035) zs.push(z);
  const half = 84,
    Lf = zs.map((z) => P(cx(z) - half, 0, z)),
    Rt = zs.map((z) => P(cx(z) + half, 0, z)),
    In = zs.map((z) => P(cx(z) + half - 12, 0, z)),
    Il = zs.map((z) => P(cx(z) - half + 12, 0, z));
  g.beginPath();
  Lf.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])));
  for (let i = Rt.length - 1; i >= 0; i--) g.lineTo(Rt[i][0], Rt[i][1]);
  g.closePath();
  g.fillStyle = "#141416";
  g.fill();
  const edge = (e, c, w) => {
    for (let i = 0; i < e.length - 1; i += 6) {
      g.beginPath();
      g.moveTo(e[i][0], e[i][1]);
      for (let j = i + 1; j <= Math.min(i + 6, e.length - 1); j++) g.lineTo(e[j][0], e[j][1]);
      g.strokeStyle = c;
      g.globalAlpha = clamp((2700 - (zs[i] - pos)) / 1500) * 0.9 + 0.1;
      g.lineWidth = Math.max(0.7, w * Math.min(1, e[i][2]));
      g.stroke();
    }
    g.globalAlpha = 1;
  };
  g.lineCap = "round";
  edge(Il, DIM, 1.2);
  edge(In, DIM, 1.2);
  edge(Lf, LINE, 2.2);
  edge(Rt, LINE, 2.2);
  for (let z = Math.ceil((pos + 110) / 90) * 90; z < pos + 1500; z += 90) {
    const a = P(cx(z) - 4, 0, z),
      b = P(cx(z) + 4, 0, z),
      c = P(cx(z + 40) + 4, 0, z + 40),
      d = P(cx(z + 40) - 4, 0, z + 40);
    g.beginPath();
    g.moveTo(a[0], a[1]);
    g.lineTo(b[0], b[1]);
    g.lineTo(c[0], c[1]);
    g.lineTo(d[0], d[1]);
    g.closePath();
    g.fillStyle = `rgba(222,220,212,${0.5 * clamp((1500 - z + pos) / 700)})`;
    g.fill();
  }

  /* everything that stands up, far to near */
  const far = pos + 2700,
    near = pos + 112,
    it = [],
    zk = pos + KID,
    zb = pos + BALL + 44 * (1 - lean * lean); /* the ball changes sides ahead of him */
  for (const w of trail) if (w.z > near && w.z < far) it.push([w.z, 0, w]);
  for (let z = Math.ceil(near / 74) * 74; z < pos + 1300; z += 74)
    for (const s of [-1, 1]) if (rnd(z * s + 3) > 0.3) it.push([z + s * 6, 1, s]);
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
    ballX = walker + (cx(zb) - cx(zk)) * (1 - end01) + lean * (40 + 12 * gr1),
    wx = P(walker, 0, zk)[0];
  for (const [z, ty, o] of it) {
    const d = z - pos;
    if (ty == 0) {
      const p = P(cx(z) + o.sg * o.o, 0, z);
      if (p[0] < -o.h * p[2] * 0.4 || p[0] > W + o.h * p[2] * 0.4) continue;
      g.globalAlpha =
        clamp((d - 112) / 110) *
        clamp((2700 - d) / 500) *
        behind(p[0] - o.h * p[2] * 0.3, p[1] - o.h * p[2], o.h * p[2] * 0.6, o.h * p[2]);
      if (g.globalAlpha > 0.01)
        at(cx(z) + o.sg * o.o, 0, z, () => tree(o.k, o.h, clamp(1.05 - d / 2400) ** 1.3));
      g.globalAlpha = 1;
    } else if (ty == 1) {
      const x = cx(z) + o * (half + 14 + rnd(z + 5) ** 2 * 260),
        p = P(x, 0, z);
      /* never in front of him */ if (d < KID + 40 && Math.abs(p[0] - wx) < 95 * K) continue;
      g.globalAlpha = clamp((1300 - d) / 400) * clamp((d - 112) / 80);
      g.globalAlpha *= d < SITE ? bare(p[0], p[1] - 34 * p[2]) : 1;
      at(x, 0, z, () => grass(z, 1));
      g.globalAlpha = 1;
    } else if (ty == 2) {
      const p = PLACES[o],
        s = site(o),
        x = cx(z) + s.sg * (o == LAST ? CAMP : off(p));
      g.globalAlpha = clamp((d - 215) / 130) * clamp((2500 - d) / 600);
      if (g.globalAlpha > 0.01)
        at(x, 0, z, () => {
          U = camX - x;
          V = d;
          o == LAST ? camp() : house(o, p);
        });
      g.globalAlpha = 1;
    } else if (ty == 3) {
      const s = site(o);
      g.globalAlpha =
        clamp((d - 130) / 120) *
        clamp((2000 - d) / 500) *
        (o > 1 ? clamp((pos - (o - 1) * GAP - 170) / 150) : 1);
      at(cx(z) - s.sg * 182, 0, z, () => sign(PLACES[o], d, o));
      g.globalAlpha = 1;
    } else if (ty == 7) {
      /* and nobody stands behind him */ g.globalAlpha =
        clamp((d - 130) / 120) *
        clamp((1900 - d) / 500) *
        clamp((Math.abs(P(cx(z) + o.sd * o.o, 0, z)[0] - wx) / K - 95) / 60);
      if (g.globalAlpha < 0.01) {
        g.globalAlpha = 1;
        continue;
      }
      at(cx(z) + o.sd * o.o, 0, z, () => {
        g.scale(o.f, 1);
        thin = lw(1.3) * 2;
        ANIMAL[o.k](g, o.id, en);
      });
      g.globalAlpha = 1;
    } else if (ty == 6) at(endX() + 62, 0, z, () => fire(0));
    else if (ty == 4) {
      at(walker, 0, zk, () => aura(g, tall, en, clamp(pw), lw(1)));
      const hop = stage > 1 ? 8 + stage * 3 + (still ? 0 : Math.sin(t * 1.6) * 3) : 0,
        p = P(ballX, R + hop, zb),
        f = P(ballX, 0, zb);
      g.beginPath();
      g.ellipse(f[0], f[1], R * 1.1 * f[2], R * 0.2 * f[2], 0, 0, 7);
      g.fillStyle = "rgba(0,0,0,.6)";
      g.fill();
      drawBall(g, p[0], p[1], R * p[2], stage);
      if (flash > 0) {
        g.beginPath();
        g.arc(p[0], p[1], R * p[2] * (1.2 + (1 - flash) * 2.2), 0, 7);
        g.strokeStyle = rgb(en, flash);
        g.lineWidth = 1.6;
        g.stroke();
      }
    } else
      at(walker, 0, zk, () =>
        person(g, tall, gr1, walk, gait, turn, {
          wave:
            clamp(1 - Math.abs(Math.cos(turn) + 1) * 4) * (1 - gait) > 0.5 &&
            (pos < 70 || pos > END - 90),
          en,
          pw,
          blow,
        }),
      );
  }
  /* fireflies, and later the network they learn to form */
  const fl = [],
    lk = si < 9.5 ? 0 : si < 11 ? 2 : 3;
  for (let i = 0; i < 26; i++) {
    const z = pos + 420 + ((((i * 97.3 - pos) % 1300) + 1300) % 1300),
      p = P(
        cx(z) + (rnd(i) - 0.5) * 1050 + (still ? 0 : Math.sin(t * 0.5 + i) * 30),
        60 + rnd(i + 9) * 210 + (still ? 0 : Math.sin(t * 0.7 + i * 2) * 12),
        z,
      );
    const o = bare(p[0], p[1]) * behind(p[0], p[1], 0, 0);
    if (o > 0.5 && p[0] > 0 && p[0] < W && Math.abs(p[0] - wx) > 60 * K)
      fl.push([p[0], p[1], p[2], still ? 0.7 : 0.4 + 0.4 * Math.sin(t * 1.5 + i * 1.9)]);
  }
  if (lk) {
    const m = (40 + lk * 26) * K;
    for (let i = 0; i < fl.length; i++)
      for (let j = i + 1, n = 0; j < fl.length && n < lk; j++) {
        const d = Math.hypot(fl[i][0] - fl[j][0], fl[i][1] - fl[j][1]);
        if (d < m) {
          n++;
          g.beginPath();
          g.moveTo(fl[i][0], fl[i][1]);
          g.lineTo(fl[j][0], fl[j][1]);
          g.strokeStyle = `rgba(200,212,250,${(1 - d / m) * 0.4})`;
          g.lineWidth = 1;
          g.stroke();
        }
      }
  }
  for (const [x, y, s, a] of fl) {
    g.fillStyle = `rgba(214,222,250,${a})`;
    g.beginPath();
    g.arc(x, y, Math.min(1.7 * s + 0.6, 2.2), 0, 7);
    g.fill();
  }
  const by = bank,
    bk = g.createLinearGradient(0, by - 46, 0, by + 6);
  bk.addColorStop(0, "rgba(0,0,0,0)");
  bk.addColorStop(1, "#000");
  g.fillStyle = bk;
  g.fillRect(0, by - 46, W, H);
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
    : "<h2>Scroll to walk in</h2><p>Every tower holds problems I have solved. Click a logo to see which.</p>";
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
  frame();
}
function loop(ms) {
  const dt = Math.min((ms - last) / 1000, 0.05);
  last = ms;
  t += dt;
  if (!$("dlg").open) {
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
