/* V6: the ride, drawn. The world is painted by V3's painter (paint.js); the rider and the horse are
   frames taken from the 3D models of V5 and inked. The story and the controls are in story.js. */
const INK = "#0a0711"; // the painter's line colour
/* V3's painter with a different box of paints: the real colours of the places he rides through */
DAY.splice(
  0,
  DAY.length,
  ...[
    {
      at: 0,
      top: "#254c80",
      mid: "#b98f9c",
      low: "#ffcf9a",
      fog: "#c9a89a",
      grass: "#5a6a30",
      lit: "#a3a84e",
      deep: "#26351f",
      path: "#9a7b4c",
      pathd: "#5a4228",
      cloud: "#ffe2c4",
      cloudd: "#8a7f9a",
      hill: "#5c6f92",
      sun: "#fff0c8",
      sx: 0.7,
      sy: 0.4,
      sr: 70,
      ray: 0.3,
      star: 0.1,
      amb: "#ffd9b8",
      ak: 0.12,
    },
    {
      at: 2.6,
      top: "#2a5a9c",
      mid: "#5f97d6",
      low: "#cfe4f7",
      fog: "#a9bdd6",
      grass: "#5f7a33",
      lit: "#b0bd5a",
      deep: "#26391f",
      path: "#ae915c",
      pathd: "#624a2e",
      cloud: "#ffffff",
      cloudd: "#9fb3cf",
      hill: "#5f7ea8",
      sun: "#ffffff",
      sx: 0.7,
      sy: 0.4,
      sr: 70,
      ray: 0.3,
      star: 0,
      amb: "#ffffff",
      ak: 0,
    },
    {
      at: 5.3,
      top: "#2c60a8",
      mid: "#69a2df",
      low: "#d8ebfa",
      fog: "#a6bcd8",
      grass: "#647d34",
      lit: "#b6c060",
      deep: "#273a20",
      path: "#b0925e",
      pathd: "#624a2e",
      cloud: "#ffffff",
      cloudd: "#9fb3cf",
      hill: "#5b7ba8",
      sun: "#ffffff",
      sx: 0.7,
      sy: 0.4,
      sr: 70,
      ray: 0.3,
      star: 0,
      amb: "#ffffff",
      ak: 0,
    },
    {
      at: 7,
      top: "#3a6cb0",
      mid: "#8fb4d6",
      low: "#ffe3b0",
      fog: "#d9b98a",
      grass: "#96762c",
      lit: "#d9ad48",
      deep: "#4a3418",
      path: "#a8824e",
      pathd: "#5e4024",
      cloud: "#fff0d4",
      cloudd: "#c0a58e",
      hill: "#7c86a0",
      sun: "#ffedc0",
      sx: 0.7,
      sy: 0.4,
      sr: 70,
      ray: 0.3,
      star: 0,
      amb: "#ffe8c4",
      ak: 0.1,
    },
    {
      at: 8.8,
      top: "#2f74c0",
      mid: "#8fbbe0",
      low: "#ffdcae",
      fog: "#e0a67c",
      grass: "#b5602f",
      lit: "#d98a4a",
      deep: "#6a2a18",
      path: "#c98252",
      pathd: "#7a3a20",
      cloud: "#fff2e0",
      cloudd: "#d0a890",
      hill: "#a5583a",
      sun: "#fff2cc",
      sx: 0.7,
      sy: 0.4,
      sr: 70,
      ray: 0.3,
      star: 0,
      amb: "#fff0dc",
      ak: 0.06,
    },
    {
      at: 9.45,
      top: "#4a5ca0",
      mid: "#e0905f",
      low: "#ffc678",
      fog: "#dc8f68",
      grass: "#a5502a",
      lit: "#dc8848",
      deep: "#5a2216",
      path: "#bd7448",
      pathd: "#6a3220",
      cloud: "#ffd9b0",
      cloudd: "#b98078",
      hill: "#94503c",
      sun: "#fff0b8",
      sx: 0.7,
      sy: 0.4,
      sr: 70,
      ray: 0.3,
      star: 0,
      amb: "#ffd8b0",
      ak: 0.12,
    },
    {
      at: 9.85,
      top: "#3f74b8",
      mid: "#94bce6",
      low: "#eaf3fd",
      fog: "#cddcf0",
      grass: "#c5d5ec",
      lit: "#f4f8ff",
      deep: "#6f88b5",
      path: "#b9c7dd",
      pathd: "#8298bd",
      cloud: "#ffffff",
      cloudd: "#a9bddb",
      hill: "#7f9cc6",
      sun: "#fffdf0",
      sx: 0.7,
      sy: 0.4,
      sr: 70,
      ray: 0.3,
      star: 0,
      amb: "#ffffff",
      ak: 0,
    },
    {
      at: 11.3,
      top: "#2c4a8c",
      mid: "#b98fb8",
      low: "#ffc4a8",
      fog: "#b7a5c8",
      grass: "#a9b4da",
      lit: "#f1dbe4",
      deep: "#55659c",
      path: "#a3a9cc",
      pathd: "#6673a4",
      cloud: "#ffd8cc",
      cloudd: "#8f86b4",
      hill: "#7680b0",
      sun: "#ffe6c4",
      sx: 0.7,
      sy: 0.4,
      sr: 70,
      ray: 0.3,
      star: 0.15,
      amb: "#f0d8e8",
      ak: 0.12,
    },
    {
      at: 12.1,
      top: "#050b24",
      mid: "#12295c",
      low: "#3a6aa0",
      fog: "#2b4a80",
      grass: "#5f7fb8",
      lit: "#a9c4ee",
      deep: "#1c2e5c",
      path: "#7d95c4",
      pathd: "#3c5288",
      cloud: "#5877ac",
      cloudd: "#1c3160",
      hill: "#2c4a82",
      sun: "#f4f6ff",
      sx: 0.7,
      sy: 0.4,
      sr: 70,
      ray: 0.3,
      star: 1,
      amb: "#b4c8f4",
      ak: 0.16,
    },
    {
      at: 13,
      top: "#030818",
      mid: "#0d2150",
      low: "#2f5c92",
      fog: "#223c6e",
      grass: "#54729f",
      lit: "#9ab6e2",
      deep: "#182850",
      path: "#7088b6",
      pathd: "#34497c",
      cloud: "#4c6a9e",
      cloudd: "#182a56",
      hill: "#264274",
      sun: "#f4f6ff",
      sx: 0.7,
      sy: 0.4,
      sr: 70,
      ray: 0.3,
      star: 1,
      amb: "#b4c8f4",
      ak: 0.16,
    },
  ],
);
Object.assign(LEAF, {
  pine: ["#132416", "#1d3524", "#2f5a34", "#5d8a44", "#a9bd66"],
  leafy: ["#1d3014", "#2c4a22", "#4f7a2e", "#86a83e", "#cfd977"],
  dark: ["#14241f", "#1c3630", "#2c5547", "#4c7d5c", "#93b078"],
  amber: ["#4a2810", "#6e3a14", "#b86f1e", "#e2a032", "#f8d877"],
  rust: ["#3c160e", "#5c2214", "#9c3a1c", "#cf5f28", "#f0a050"],
  crimson: ["#3a0f12", "#54161a", "#8c2322", "#bd3a2c", "#e88850"],
  dusted: ["#2c3f5e", "#465f86", "#8ea9cd", "#d6e2f4", "#ffffff"],
  frosted: ["#1f3448", "#32506a", "#6f93b4", "#c2d5ec", "#ffffff"],
});
{
  const G_ = [
    ["pine", "leafy", "pine", "dark"],
    ["amber", "rust", "amber", "pine"],
    ["crimson", "amber", "rust", "amber"],
    ["dusted", "frosted", "dusted", "dusted"],
  ];
  GROVE.splice(
    0,
    GROVE.length,
    ...Array.from({ length: 15 }, (_, z) => G_[z < 6 ? 0 : z < 8 ? 1 : z < 11 ? 2 : 3]),
  );
}
/* which land, by chapter: autumn, canyon, snow */
const wild = (u) => {
  const cn = ease((u - 8.3) / 0.3) * (1 - ease((u - 9.4) / 0.25));
  return {
    fall: ease((u - 5.4) / 0.4) * (1 - ease((u - 8.3) / 0.3)),
    canyon: cn,
    snow: ease((u - 9.4) / 0.25),
  };
};
const cv = $("c"),
  g = cv.getContext("2d");
let W,
  H_,
  D,
  K,
  G,
  aim,
  capWas,
  L = light(0),
  si = 0,
  amb = -1;
const PPM = 150; // the frames were taken at this many pixels to a metre
function size() {
  const w = cv.clientWidth,
    h = cv.clientHeight,
    cap = $("cap").offsetHeight;
  if (w == W && h == H_ && cap == capWas) return;
  const same = w == W && h == H_;
  capWas = cap;
  W = w;
  H_ = h;
  D = Math.min(devicePixelRatio || 1, 2);
  if (!same) {
    cv.width = Math.round(W * D);
    cv.height = Math.round(H_ * D);
  }
  K = clamp(Math.min(H_ / 820, Math.max(W / 900, 0.62)), 0.42, 1.35);
  aim = Math.min(H_ - cap - 26 * K, H_ * 0.74); // where the trail is
  G ??= aim;
}
addEventListener("resize", size);
new ResizeObserver(size).observe($("cap"));
size();

const SHEET = {};
const art = (n) =>
  new Promise((ok) => {
    const m = new Image();
    m.onload = m.onerror = ok;
    m.src = `/ride/art/${n}.webp`;
    SHEET[n] = m;
  });

/* one frame of a sheet, feet on the ground line */
const M = () => 112 * K * zoom; // pixels to a metre on screen
let zoom = 1;
function put(name, k, x, y, s = 1, alpha = 1, rot = 0) {
  const a = ART[name],
    m = SHEET[name];
  if (!m?.naturalWidth || alpha <= 0) return null;
  const i = ((Math.floor(k * a.n) % a.n) + a.n) % a.n,
    f = (M() / a.ppm) * s;
  g.save();
  g.translate(x, y);
  if (rot) g.rotate(rot);
  g.globalAlpha *= alpha;
  g.drawImage(
    m,
    (i % a.cols) * a.w,
    Math.floor(i / a.cols) * a.h,
    a.w,
    a.h,
    (-a.w / 2) * f,
    -a.base * f,
    a.w * f,
    a.h * f,
  );
  g.restore();
  const at = (p) => (p ? [x + (p[0] - a.w / 2) * f, y + (p[1] - a.base) * f] : null);
  return { neck: at(a.neck?.[i]), chest: at(a.chest?.[i]), hand: at(a.hand?.[i]) };
}

/* the scarf, as a chain of points in the wind */
const N = 11,
  tail = Array.from({ length: N }, () => [0, 0]);
function scarf(root, v, dt, dir = -1) {
  if (Math.hypot(tail[0][0] - root[0], tail[0][1] - root[1]) > 160 * K)
    tail.forEach((p) => ((p[0] = root[0]), (p[1] = root[1])));
  tail[0] = [...root];
  const len = 0.088 * M();
  for (let i = 1; i < N; i++) {
    const a = Math.atan2(
      1 -
        Math.min(0.96, v * 0.16) +
        Math.sin(S.t * (5 + v * 0.8) - i * 0.85) * 0.42 * (i / N) * 1.4,
      dir * (0.25 + Math.min(3, v * 0.5)),
    );
    const tx = tail[i - 1][0] + Math.cos(a) * len,
      ty = tail[i - 1][1] + Math.sin(a) * len,
      k = still ? 1 : 1 - Math.exp(-dt * 24);
    let dx = tail[i][0] + (tx - tail[i][0]) * k - tail[i - 1][0],
      dy = tail[i][1] + (ty - tail[i][1]) * k - tail[i - 1][1];
    const l = Math.hypot(dx, dy) || 1;
    tail[i] = [tail[i - 1][0] + (dx / l) * len, tail[i - 1][1] + (dy / l) * len];
  }
  const edge = (s, w) =>
    tail.map((p, i) => {
      const q = tail[Math.min(N - 1, i + 1)],
        o = tail[Math.max(0, i - 1)],
        l = Math.hypot(q[0] - o[0], q[1] - o[1]) || 1,
        h = (w * (0.6 + 0.55 * (i / N)) * M()) / 2;
      return [p[0] + (-(q[1] - o[1]) / l) * h * s, p[1] + ((q[0] - o[0]) / l) * h * s];
    });
  const shape = (a, b, f, st) => {
    g.beginPath();
    a.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p)));
    const e = tail[N - 1],
      e2 = tail[N - 2];
    g.lineTo(e2[0] * 0.75 + e[0] * 0.25, e2[1] * 0.75 + e[1] * 0.25);
    [...b].reverse().forEach((p) => g.lineTo(...p));
    g.closePath();
    if (st) {
      g.lineWidth = 4.4 * K;
      g.lineJoin = "round";
      g.strokeStyle = "#0a0711";
      g.stroke();
    }
    g.fillStyle = f;
    g.fill();
  };
  shape(edge(1, 0.2), edge(-1, 0.2), "#c0281f", 1);
  shape(edge(1, 0.2), edge(1, 0.02), "#7a1512");
}

/* ---------- the world ---------- */
const poly = (pts, f) => {
  g.beginPath();
  pts.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p)));
  g.closePath();
  g.fillStyle = f;
  g.fill();
};
const c = (v, a) => rgb(v, a);
/* neighbouring paintings blend, so the day passes without a jump */
function both(fn, at, draw_) {
  const a = Math.floor(at),
    k = ease((at - a - 0.42) / 0.16),
    al = g.globalAlpha;
  if (k < 1) draw_(fn(a));
  if (k > 0) {
    g.globalAlpha = al * k;
    draw_(fn(a + 1));
    g.globalAlpha = al;
  }
}
const row = (m, ox, y, w, h) => {
  let x = -(((ox % w) + w) % w);
  for (; x < W; x += w - 1) g.drawImage(m, x, y, w, h);
};
const KINDS = Object.keys(SIZE);

function world(s) {
  const hor = G - 168 * K,
    far = s.d * M() * 0.055,
    day = clamp(s.u, 0, 13);
  si = day;
  const am = Math.round(day * 25);
  if (am != amb) {
    amb = am;
    L = light(day);
  }
  /* sky */
  const sky = g.createLinearGradient(0, 0, 0, hor + 10);
  sky.addColorStop(0, c(L.top));
  sky.addColorStop(0.58, c(L.mid));
  sky.addColorStop(1, c(L.low));
  g.fillStyle = sky;
  g.fillRect(0, -tilt, W, hor + 14 + tilt);
  if (L.star > 0.02)
    for (let i = 0; i < 120; i++) {
      g.fillStyle = `rgba(255,250,225,${L.star * (0.6 + 0.4 * Math.sin(s.t * 1.4 + i * 2)) * (0.3 + 0.7 * rnd(i + 50))})`;
      const z = rnd(i + 77) > 0.86 ? 2.6 : 1.5;
      g.fillRect(rnd(i) * W, rnd(i + 200) * hor * 0.85, z, z);
    }
  /* sun, low and huge towards the end */
  const sx = W * 0.7,
    sy =
      hor * lerp(0.34, 0.86, ease((day - 7) / 4)) -
      (day > 11.6 ? hor * 0.5 * ease((day - 11.8) / 0.9) : 0),
    sr =
      66 *
      K *
      (1 + 0.75 * ease((day - 8) / 3)) *
      (day > 11.8 ? 1 - 0.35 * ease((day - 11.8) / 0.9) : 1),
    glow = g.createRadialGradient(sx, sy, sr * 0.9, sx, sy, sr * 1.5 + 260 * K);
  glow.addColorStop(0, c(L.sun, 0.75));
  glow.addColorStop(0.35, c(L.sun, 0.25));
  glow.addColorStop(1, c(L.sun, 0));
  g.fillStyle = glow;
  g.fillRect(0, -tilt, W, hor + 12 + tilt);
  g.beginPath();
  g.arc(sx, sy, sr, 0, 7);
  g.fillStyle = c(L.sun);
  g.fill();
  /* clouds */
  const drift = still ? 0 : s.t * 3;
  for (const [sd, X, Y, z, sp] of [
    [1, 0.05, 0.98, 0.72, 0.6],
    [2, 0.62, 1.0, 0.86, 0.8],
    [3, 0.34, 0.6, 0.42, 1.1],
    [4, 0.95, 0.48, 0.36, 1.3],
  ]) {
    const w = 900 * z * K,
      x = ((((X * W * 1.3 - drift * sp - far * 0.5 * z) % (W + w)) + W + w) % (W + w)) - w;
    both(
      (k) => cloud(sd, Math.min(13, k * 2)),
      day / 2,
      (i) => g.drawImage(i, x, hor * Y - 380 * z * K, w, 380 * z * K),
    );
  }
  const lng = clamp((day - 11.5) / 0.4) * (1 - s.fin);
  if (lng) {
    g.globalAlpha = lng;
    serpent(
      g,
      ((s.t * 34 + 900) % (W + 1700 * K)) - 200 * K,
      hor * 0.34,
      0.85 * K,
      ["#3a2f9a", "#8a7bff"],
      [L.mid, 0.3],
    );
    g.globalAlpha = 1;
  }
  if (day < 8.6)
    for (let i = 0; i < 7; i++) {
      g.save();
      g.translate(
        ((s.t * 24 + i * 38) % (W * 1.6)) - W * 0.2,
        hor * 0.3 + Math.sin(i * 2.2) * 30 * K + Math.sin(s.t + i) * 5,
      );
      const k = (0.34 + (i % 3) * 0.09) * K;
      g.scale(k, k);
      inked = 0;
      BEAST.crow(g, i, "#ff3a4a", 1);
      g.restore();
    }
  if (day > 11.55) aurora(s, hor, ease((day - 11.55) / 0.5));
  const land = wild(day);
  /* mountains with snow */
  g.save();
  g.globalAlpha = 1 - land.canyon * 0.75;
  const snow = c(mix(mix(L.cloud, "#ffffff", 0.5), L.fog, 0.12));
  for (const [sc, base, amp, par, k, sd] of [
    [150, 60, 250, 0.35, 0.26, 3],
    [96, 16, 130, 0.75, 0.42, 9],
  ]) {
    const st = sc * K,
      o = far * par,
      n0 = Math.floor(o / st) - 2,
      ht = (i) =>
        hor -
        (base + amp * (i % 2 ? 0.2 + 0.3 * rnd(i * 3 + sd) : 0.5 + 0.5 * rnd(i * 5 + sd))) * K,
      lt = c(mix(mix(L.hill, L.cloud, 0.42), L.fog, k)),
      dk = c(mix(mix(L.hill, "#0a0628", 0.36), L.fog, k));
    for (let i = n0; i * st - o < W + st * 2; i++) {
      if (i % 2) continue;
      const x = i * st - o,
        y = ht(i),
        l = x - st * 1.25,
        r = x + st * 1.25,
        b = hor + 12;
      const yl = ht(i - 1),
        yr = ht(i + 1);
      poly(
        [
          [x, y],
          [l, Math.max(yl, y) + 30 * K],
          [l, b],
          [x + st * 0.12, b],
          [x - st * 0.1, lerp(y, b, 0.5)],
        ],
        dk,
      );
      poly(
        [
          [x, y],
          [x - st * 0.1, lerp(y, b, 0.5)],
          [x + st * 0.12, b],
          [r, b],
          [r, Math.max(yr, y) + 30 * K],
        ],
        lt,
      );
      if (sd == 3 || amp * rnd(i * 5 + sd) > 60) {
        const q = 0.3 + 0.12 * rnd(i),
          e = (s_, k_) => [
            lerp(x, s_ < 0 ? l : r, k_),
            lerp(y, Math.max(s_ < 0 ? yl : yr, y) + 30 * K, k_),
          ];
        poly(
          [
            [x, y],
            e(1, q),
            [x + st * 0.22, y + 62 * K * q * 2.2],
            [x + st * 0.1, y + 40 * K * q * 2],
            [x - st * 0.02, y + 84 * K * q * 2],
            [x - st * 0.03, y + 20 * K],
          ],
          snow,
        );
        g.globalAlpha = 0.5;
        poly(
          [
            [x, y],
            [x - st * 0.03, y + 70 * K * q * 2],
            [x - st * 0.14, y + 44 * K * q * 2],
            e(-1, q * 0.9),
          ],
          snow,
        );
        g.globalAlpha = 1;
      }
    }
  }
  g.restore();
  if (land.canyon) mesas(far, hor, land.canyon, 0);
  /* far woods, then the river, then the near woods */
  const wood = (z, r, par, y, h) =>
    both(
      (k) => woods(k, r),
      day,
      (i) => row(i, far * par * 18, y, 1500 * K * z, h * K),
    );
  g.globalAlpha = 1 - land.canyon;
  if (land.canyon < 1) wood(0.8, 0, 0.1, hor - 128 * K, 168);
  g.globalAlpha = 1;
  const wy = hor + 30 * K,
    wh = 46 * K,
    wg = g.createLinearGradient(0, wy, 0, wy + wh);
  wg.addColorStop(0, c(mix(L.low, L.mid, 0.35)));
  wg.addColorStop(1, c(mix(L.mid, L.top, 0.5)));
  g.fillStyle = c(mix(L.grass, L.fog, 0.5));
  g.fillRect(0, hor + 8 * K, W, 40 * K);
  g.fillStyle = wg;
  g.fillRect(0, wy, W, wh);
  g.fillStyle = c(L.low, 0.75);
  for (let i = 0; i < 42; i++) {
    const w = (26 + 70 * rnd(i)) * K,
      y = wy + 5 * K + rnd(i + 9) * (wh - 10 * K),
      p = 0.25 + 0.3 * ((y - wy) / wh),
      x =
        ((((rnd(i + 3) * (W + 200) - s.d * M() * p - s.t * 12) % (W + 200)) + W + 200) %
          (W + 200)) -
        100;
    g.fillRect(x, y, w * (0.7 + 0.3 * Math.sin(s.t * 2 + i)), 2.2 * K);
  }
  g.globalAlpha = 1 - land.canyon;
  if (land.canyon < 1) wood(1.05, 1, 0.24, hor - 78 * K, 190);
  g.globalAlpha = 1;
  if (land.canyon) mesas(far, hor + 66 * K, land.canyon, 1);
  /* the meadow behind the trail */
  const top = G - 96 * K,
    o = s.d * M();
  const bank = g.createLinearGradient(0, top, 0, G + 30 * K);
  bank.addColorStop(0, c(mix(L.lit, L.fog, 0.35)));
  bank.addColorStop(0.5, c(L.grass));
  bank.addColorStop(1, c(mix(L.grass, L.deep, 0.35)));
  g.fillStyle = bank;
  g.beginPath();
  g.moveTo(0, H_);
  for (let x = 0; x <= W + 24; x += 24)
    g.lineTo(
      x,
      top +
        13 * K * Math.sin((x + o * 0.62) / (150 * K)) +
        7 * K * Math.sin((x + o * 0.62) / (57 * K)),
    );
  g.lineTo(W, H_);
  g.fill();
}

/* red towers of rock, painted once */
const ROCK = [0, 1, 2, 3, 4].map((n) => {
  const w = [300, 460, 240, 620, 380][n],
    h = [430, 330, 480, 250, 380][n],
    k = document.createElement("canvas"),
    x = k.getContext("2d");
  k.width = w + 20;
  k.height = h + 10;
  x.translate(10, 8);
  const L_ = [],
    R_ = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12,
      out = w * (0.13 * (1 - t) ** 0.8 + 0.05 * (rnd(n * 9 + i) - 0.5)) + (i > 8 ? 0 : w * 0.02);
    L_.push([Math.max(0, out - (i > 9 ? (i - 9) * w * 0.02 : 0)), t * h]);
    R_.push([
      w - Math.max(0, w * (0.13 * (1 - t) ** 0.8 + 0.05 * (rnd(n * 5 + i + 40) - 0.5))),
      t * h,
    ]);
  }
  const body = () => {
    x.beginPath();
    [...L_, ...R_.reverse()].forEach((p, i) => (i ? x.lineTo(...p) : x.moveTo(...p)));
    R_.reverse();
    x.closePath();
  };
  body();
  x.fillStyle = "#b4532c";
  x.fill();
  x.save();
  x.clip();
  let y = 0,
    i = 0;
  while (y < h) {
    const b = 14 + 34 * rnd(n * 17 + i);
    x.fillStyle = ["#c9683a", "#a3431f", "#dd935c", "#b4532c", "#8c3519", "#d07a48"][
      Math.floor(rnd(n * 3 + i * 2.3) * 6)
    ];
    x.beginPath();
    x.moveTo(-10, y);
    for (let q = 0; q <= w + 20; q += 40)
      x.lineTo(q, y + 6 * Math.sin(q / 50 + i) + 5 * rnd(q + i));
    x.lineTo(w + 20, y + b);
    x.lineTo(-10, y + b);
    x.fill();
    y += b * 0.9;
    i++;
  }
  x.fillStyle = "rgba(60,18,20,.34)";
  x.beginPath();
  x.moveTo(-5, -10);
  x.lineTo(w * 0.36, -10);
  for (let q = 0; q < 8; q++) x.lineTo(w * (0.3 + 0.12 * rnd(n + q * 3)), (h * (q + 0.5)) / 8);
  x.lineTo(w * 0.3, h + 10);
  x.lineTo(-5, h + 10);
  x.fill();
  x.strokeStyle = "rgba(60,18,20,.5)";
  x.lineWidth = 3;
  for (let q = 0; q < 6; q++) {
    const a = w * (0.15 + 0.7 * rnd(n * 7 + q)),
      b = h * rnd(q + n);
    x.beginPath();
    x.moveTo(a, b);
    x.lineTo(a + 6, b + h * 0.16);
    x.lineTo(a - 3, b + h * 0.3);
    x.stroke();
  }
  x.restore();
  body();
  x.lineWidth = 4;
  x.lineJoin = "round";
  x.strokeStyle = INK;
  x.stroke();
  return k;
});
function mesas(far, base, al, row_) {
  const st = (row_ ? 430 : 300) * K,
    o = far * (row_ ? 4.4 : 1.6),
    f = (row_ ? 0.78 : 0.5) * K;
  g.globalAlpha = al;
  for (let i = Math.floor(o / st) - 2; i * st - o < W + st; i++) {
    const k = ROCK[Math.floor(rnd(i * 3.7 + row_ * 11) * 5)],
      x = i * st - o + st * 0.5 * rnd(i + 8);
    if (row_ && rnd(i * 1.9) < 0.35) continue;
    g.drawImage(k, x, base - k.height * f * 0.93, k.width * f, k.height * f);
  }
  if (!row_) {
    g.globalAlpha = al * 0.42;
    g.fillStyle = c(L.fog);
    g.fillRect(0, base - 260 * K, W, 262 * K);
  }
  g.globalAlpha = 1;
}
function cactus(x, y, k, seed) {
  const limb = (w, col) => {
    g.lineCap = "round";
    g.lineJoin = "round";
    g.strokeStyle = col;
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(0, -120);
    if (rnd(seed) > 0.2) {
      g.moveTo(0, -48);
      g.lineTo(32, -52);
      g.lineTo(34, -92);
    }
    if (rnd(seed + 3) > 0.35) {
      g.moveTo(0, -66);
      g.lineTo(-30, -70);
      g.lineTo(-31, -100);
    }
    g.stroke();
  };
  g.save();
  g.translate(x, y);
  g.scale(k, k);
  limb(28, INK);
  limb(21, "#3f6b3a");
  g.translate(4, -2);
  limb(6, "#8fb35c");
  g.translate(-4, -134);
  g.fillStyle = "#e0527a";
  g.beginPath();
  g.arc(0, 0, 7, 0, 7);
  g.fill();
  g.restore();
}
/* the north lights: one strip of light, laid side by side */
const STRIP = ["#4dffa8", "#5ab8ff", "#d070ff"].map((col) => {
  const k = document.createElement("canvas"),
    x = k.getContext("2d"),
    l = x.createLinearGradient(0, 0, 0, 200);
  k.width = 2;
  k.height = 200;
  l.addColorStop(0, col + "00");
  l.addColorStop(0.7, col + "66");
  l.addColorStop(0.96, col + "dd");
  l.addColorStop(1, col + "00");
  x.fillStyle = l;
  x.fillRect(0, 0, 2, 200);
  return k;
});
function aurora(s, hor, al) {
  g.save();
  g.globalCompositeOperation = "lighter";
  const w = 9;
  STRIP.forEach((k, j) => {
    for (let x = 0; x < W + w; x += w) {
      const a = x / (210 * K) + j * 2.1,
        y =
          hor * (0.52 - j * 0.11) +
          40 * K * Math.sin(a + s.t * 0.22) +
          20 * K * Math.sin(a * 2.3 - s.t * 0.31),
        h = (150 + 60 * Math.sin(a * 1.7 + s.t * 0.2)) * K;
      g.globalAlpha = al * (0.34 + 0.2 * Math.sin(a * 5.1 + s.t * 0.7));
      g.drawImage(k, x, y - h, w, h);
    }
  });
  g.restore();
}
/* leaves, then snow, in front of everything */
function weather(s) {
  const l = wild(s.u),
    n = Math.round((W < 700 ? 34 : 70) * Math.max(l.fall * 0.7, l.snow));
  for (let i = 0; i < n; i++) {
    const near = 0.5 + 0.8 * rnd(i + 5),
      x =
        ((((rnd(i) * (W + 80) - s.w * (20 + 30 * rnd(i + 2)) * near - s.d * M() * 0.55 * near) %
          (W + 80)) +
          W +
          80) %
          (W + 80)) -
        40,
      y = (((rnd(i + 60) * H_ + s.w * (l.snow > 0.5 ? 70 : 44) * near) % H_) + H_) % H_;
    if (y > G + 30 * K) continue;
    if (l.snow > 0.5) {
      g.fillStyle = "rgba(255,255,255,.92)";
      g.beginPath();
      g.arc(x, y, 2.6 * near * K + 0.6, 0, 7);
      g.fill();
    } else {
      g.save();
      g.translate(x, y);
      g.rotate(s.w * (1 + rnd(i)) + i);
      g.scale(1, 0.35 + 0.65 * Math.abs(Math.sin(s.w * 1.7 + i)));
      g.fillStyle = ["#d9641e", "#e8a52c", "#b8321e"][i % 3];
      g.beginPath();
      g.moveTo(-8 * near * K, 0);
      g.quadraticCurveTo(0, -7 * near * K, 8 * near * K, 0);
      g.quadraticCurveTo(0, 7 * near * K, -8 * near * K, 0);
      g.fill();
      g.restore();
    }
  }
}

/* what stands along the way, by its distance from the camera: 1 is the trail itself */
const lane = (d, s, par) => mid + (d - s.d) * M() * par;
let mid = 0;
/* four kinds of tree to a chapter, so they can be painted before he gets there */
const treesOf = (zone) =>
  [0, 1, 2, 3].map((j) => {
    const sets = GROVE[clamp(zone + 1, 0, 14)],
      kind = KINDS[(zone * 3 + j * 5 + (j == 3 ? 1 : 0)) % KINDS.length],
      set = sets[j % sets.length];
    return { key: [kind, set, 1, zone].join("_"), kind, set, seed: 1 + j, zone };
  });
function trees(s, par, gap, y, k, seed, hz) {
  const n0 = Math.floor((s.d - (mid + 500 * K) / M() / par) / gap),
    n1 = Math.ceil((s.d + (W - mid + 500 * K) / M() / par) / gap);
  for (let i = n0; i <= n1; i++) {
    const a = rnd(i * 7.7 + seed);
    if (a < 0.24 || Math.abs(i * gap + 2 - END) < 14) continue;
    if (wild(uAt(i * gap)).canyon > 0.5) {
      if (a > 0.5) cactus(lane(i * gap + a * gap * 0.5, s, par), y, K * k * (0.9 + a), i);
      continue;
    }
    const w = treesOf(Math.round(clamp(uAt(i * gap), 0, 12)))[
        Math.floor(rnd(i * 3.1 + seed) * 4) % 4
      ],
      sp = treeSprite(w, hz);
    if (!sp) continue;
    const h = SIZE[w.kind][1] * K * k * (0.8 + 0.4 * a),
      wd = (h * sp.width) / sp.height;
    g.drawImage(sp, lane(i * gap + a * gap * 0.5, s, par) - wd / 2, y - h * 0.94, wd, h);
  }
}
const uAt = (d) => {
  let a = 0,
    b = LAST;
  for (let i = 0; i < 12; i++) {
    const m = (a + b) / 2;
    distAt(m) < d ? (a = m) : (b = m);
  }
  return a;
};

function trailBed(s) {
  const y = G + 4 * K,
    o = s.d * M(),
    e1 = (x) =>
      y - 24 * K + 5 * K * Math.sin((x + o) / (83 * K)) + 3 * K * Math.sin((x + o) / (31 * K)),
    e2 = (x) => y + 30 * K + 6 * K * Math.sin((x + o) / (97 * K) + 2);
  const band = (f, a, b) => {
    g.beginPath();
    for (let x = 0; x <= W + 16; x += 16) g.lineTo(x, a(x));
    for (let x = W + 16; x >= 0; x -= 16) g.lineTo(x, b(x));
    g.closePath();
    g.fillStyle = f;
    g.fill();
  };
  band(
    c(mix(L.path1 || "#8a5a3a", "#0a0711", 0.35)),
    (x) => e1(x) - 4 * K,
    (x) => e2(x) + 6 * K,
  );
  band(c(L.path || mix("#c98a55", L.amb || "#ffffff", 0.2)), e1, e2);
  g.fillStyle = "rgba(10,7,17,.16)";
  for (let i = Math.floor(o / (46 * K)); i * 46 * K - o < W; i++)
    g.fillRect(
      i * 46 * K - o + 20 * rnd(i),
      y - 6 * K + 26 * K * rnd(i + 4),
      (12 + 30 * rnd(i + 2)) * K,
      3 * K,
    );
}

const mug = (x, y, k) => {
  g.save();
  g.translate(x, y);
  g.rotate(Math.sin(S.t * 3) * 0.12);
  g.scale(k, k);
  g.lineWidth = 4;
  g.lineJoin = "round";
  g.strokeStyle = "#0a0711";
  g.fillStyle = "#fff6e0";
  g.beginPath();
  g.arc(20, 0, 10, 0, 7);
  g.stroke();
  g.beginPath();
  g.roundRect(-19, -18, 38, 38, 6);
  g.fill();
  g.stroke();
  g.fillStyle = "#7a4326";
  g.beginPath();
  g.ellipse(0, -17, 16, 4.5, 0, 0, 7);
  g.fill();
  g.stroke();
  g.strokeStyle = "#fff";
  g.lineWidth = 3;
  for (const i of [-7, 5]) {
    g.beginPath();
    g.moveTo(i, -26);
    g.quadraticCurveTo(i + 6 * Math.sin(S.t * 4 + i), -34, i, -42);
    g.stroke();
  }
  g.restore();
};
function thing(name, x, y, s, rot = 0) {
  const a = ART.things,
    i = a.at[name] ?? 0,
    m = SHEET.things;
  if (!m?.naturalWidth) return;
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  g.drawImage(m, (i % a.cols) * a.w, Math.floor(i / a.cols) * a.h, a.w, a.h, -s / 2, -s / 2, s, s);
  g.restore();
}
/* logo and name, on a card that is never smaller than can be read */
const cards = new Map();
function card(it) {
  let m = cards.get(it.id);
  if (m) return m;
  const q = 2,
    lines =
      it.n.length > 13
        ? it.n.startsWith("sidekiq-")
          ? ["sidekiq-", "assured-jobs"]
          : it.n
              .split(" ")
              .reduce(
                (a, w) =>
                  a[0].length + w.length < 10
                    ? [(a[0] + " " + w).trim(), a[1]]
                    : [a[0], (a[1] + " " + w).trim()],
                ["", ""],
              )
        : [it.n],
    k = document.createElement("canvas"),
    x = k.getContext("2d");
  x.font = '900 15px "Zen Kaku Gothic New",sans-serif';
  const w = Math.max(56, ...lines.map((l) => x.measureText(l).width + 16)),
    h = 60 + lines.length * 17 + 5;
  k.width = (w + 8) * q;
  k.height = (h + 8) * q;
  x.scale(q, q);
  x.translate(3, 3);
  x.fillStyle = "#0a0711";
  x.fillRect(w / 2 - 24, 4, 52, 52);
  x.fillRect(0, 60, w, lines.length * 17 + 5);
  x.fillStyle = "#fff";
  x.fillRect(w / 2 - 28, 0, 52, 52);
  x.lineWidth = 3;
  x.strokeStyle = "#0a0711";
  x.strokeRect(w / 2 - 28, 0, 52, 52);
  const im = LOGOS[it.n],
    f = Math.min(38 / im.naturalWidth, 38 / im.naturalHeight);
  if (im.naturalWidth)
    x.drawImage(
      im,
      w / 2 - 2 - (im.naturalWidth * f) / 2,
      26 - (im.naturalHeight * f) / 2,
      im.naturalWidth * f,
      im.naturalHeight * f,
    );
  x.font = '900 15px "Zen Kaku Gothic New",sans-serif';
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.fillStyle = "#fff";
  lines.forEach((l, i) => x.fillText(l, w / 2, 71.5 + i * 17));
  m = { k, w: w + 8, h: h + 8 };
  cards.set(it.id, m);
  return m;
}

const puffs = [];
let hp = 0,
  hw = 0,
  wp = 0,
  rp = 0,
  gx = null,
  tilt = 0,
  lastD = 0;

function draw(s) {
  const dd = Math.abs(s.d - lastD) > 6 ? 0 : s.d - lastD;
  lastD = s.d;
  G += (aim - G) * (still ? 1 : 1 - Math.exp(-s.dt * 4)); // words of another length move the trail gently
  const v = Math.abs(s.v),
    pc = pace(s.u),
    r = riding(s.q),
    b = born(s.q),
    gr = grown(s.u),
    off = s.q > MOUNTB + 2,
    back = off ? 1 - r : 0,
    beat = BEATS[Math.round(s.q)],
    n = still ? 1 : ease(1 - Math.abs(s.near) / 0.4), // how close to a find
    bullet = r * clamp((pc - 5) / 2) * s.flow,
    fast = clamp((v - 6) / 13);
  zoom =
    lerp(1.5, 1.02, clamp((s.u - 0.3) / 6.5)) *
    lerp(1, 0.9, fast) *
    (W < 700 ? 0.92 : 1) *
    (1 + 0.1 * n * (1 - fast));
  if (H_ < 600) zoom *= 0.9;
  mid =
    W * (W < 700 ? lerp(0.42, 0.4, r) : lerp(0.4, 0.36, r) - fast * 0.03) +
    (s.u < 0.5 && W > 700 ? W * 0.02 : 0) -
    (beat.it ? n * W * (W < 700 ? 0.05 : 0.04) : 0);
  g.setTransform(D, 0, 0, D, 0, 0);
  if (!still && fast > 0.3) g.translate(0, Math.sin(s.w * 40) * 1.6 * fast * s.rush);
  /* at the end the eye goes up to the sky */
  tilt = ease(s.fin) * H_ * (W < 700 ? 0.1 : 0.17);
  if (tilt) {
    g.fillStyle = c(L.top);
    g.fillRect(0, 0, W, tilt + 2);
    g.translate(0, tilt);
  }
  world(s);
  trees(s, 0.42, 3.4, G - 78 * K, 0.5, 11, 2);
  trees(s, 0.68, 4.6, G - 46 * K, 0.78, 47, 1);

  /* signposts: the year, and what AI did */
  PLACES.forEach((p, i) => {
    if (!i || i == LAST) return;
    const x = lane(distAt(i - 0.5) - 0.2, s, 0.92);
    if (x < -160 * K || x > W + 160 * K) return;
    const y = G - 26 * K,
      w = 132 * K,
      t = p.stone || [p.ai.slice(0, 4), ""];
    g.save();
    g.translate(x, y);
    g.rotate((rnd(i) - 0.5) * 0.08);
    g.lineWidth = 4 * K;
    g.lineJoin = "round";
    g.strokeStyle = "#0a0711";
    const box = (a, b_, c_, d, f) => {
      g.beginPath();
      g.rect(a, b_, c_, d);
      g.fillStyle = f;
      g.fill();
      g.stroke();
    };
    box(-6 * K, -142 * K, 12 * K, 142 * K, "#6b3d28");
    box(-w / 2, -148 * K, w, 66 * K, "#d08a4e");
    g.fillStyle = "#b06d38";
    g.fillRect(-w / 2 + 2 * K, -116 * K, w - 4 * K, 3 * K);
    g.fillStyle = "#1d0f14";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = `400 ${27 * K}px "Dela Gothic One",sans-serif`;
    g.fillText(t[0], 0, -130 * K);
    let f = 17 * K;
    do g.font = `900 ${(f -= 0.5)}px "Zen Kaku Gothic New",sans-serif`;
    while (g.measureText(t[1]).width > w - 12 * K);
    g.fillText(t[1], 0, -98 * K);
    g.restore();
  });

  /* the stag that races him */
  const race = ease((s.u - 7.6) / 0.2) * (1 - ease((s.u - 8.5) / 0.3));
  if (race > 0)
    put(
      "stag",
      s.w / 0.5,
      lane(
        s.d +
          lerp(-9, 3.2 + Math.sin(s.w) * 0.8, ease((s.u - 7.6) / 0.3)) +
          ease((s.u - 8.5) / 0.3) * 14,
        s,
        0.9,
      ),
      G - 34 * K,
      0.92,
    );

  trailBed(s);
  for (let i = Math.floor(s.d - mid / M() / 0.95 - 2); i < s.d + (W - mid) / M() / 0.95 + 1; i++)
    if (rnd(i * 1.9) > 0.35 + 0.5 * wild(uAt(i)).canyon + 0.35 * wild(uAt(i)).snow)
      g.drawImage(
        tuft(Math.floor(rnd(i) * 4), 2 * Math.round(clamp(uAt(i), 0, 12) / 2)),
        lane(i + rnd(i), s, 0.95) - 40 * K,
        G - 26 * K - 62 * K,
        84 * K,
        66 * K,
      );

  /* logs, each with a coffee */
  for (const l of LOGS) {
    const x = lane(l.d, s, 1);
    if (x < -140 * K || x > W + 140 * K) continue;
    thing("log", x, G - 10 * K, 118 * K * zoom);
    if (s.d < l.d) mug(x, G - (l.q > MOUNTB ? 3.1 : 2.45) * M() - 8 * Math.sin(s.t * 3), K * 1.05);
  }

  /* camp */
  const fx = lane(END + 2.6, s, 1);
  if (fx < W + 400 * K) {
    thing("tent", fx + 2.5 * M(), G - 62 * K, 330 * K * zoom);
    thing("log", fx, G - 2 * K, 140 * K);
    for (const [sc, col] of [
      [1.12, "#0a0711"],
      [1, "#ff2440"],
      [0.72, "#ff8a1f"],
      [0.42, "#ffe27a"],
    ]) {
      const n = 7,
        pts = [[fx - 50 * K * sc, G]],
        q = Math.floor(s.t * 9);
      for (let i = 0; i < n; i++) {
        const u = (i + 0.5) / n,
          a = Math.sin(u * Math.PI),
          h = (10 + a ** 1.6 * 118 + (rnd(q + i * 3) - 0.5) * 44 * a) * sc * K;
        pts.push(
          [fx + (u - 0.5) * 98 * sc * K, G - h],
          [fx + ((i + 1) / n - 0.5) * 98 * sc * K, G - h * 0.45],
        );
      }
      pts.pop();
      pts.push([fx + 50 * K * sc, G]);
      poly(pts, col);
    }
  }

  /* dust and sparks */
  const pw = power(s.u);
  if (!still && v > 1 && !s.jumping && Math.random() < s.wdt * (8 + v * 4))
    puffs.push({
      x: mid - 40 * K * Math.random(),
      y: G - 4 * K,
      r: (5 + 13 * fast) * K,
      l: 1,
      s: pw > 0.1 && Math.random() < 0.55 * pw,
    });
  for (let i = puffs.length; i--;) {
    const p = puffs[i];
    p.l -= s.wdt * 1.6;
    if (p.l <= 0) {
      puffs.splice(i, 1);
      continue;
    }
    p.x -= dd * M() * 0.82;
    p.y -= (p.s ? 60 : 26) * K * s.wdt;
    if (p.s) {
      const q = 26 * K * p.l;
      poly(
        [
          [p.x - q * 2.2, p.y - 20 * K],
          [p.x, p.y - 20 * K - q * 0.16],
          [p.x + q * 0.4, p.y - 20 * K],
          [p.x, p.y - 20 * K + q * 0.16],
        ],
        `rgba(140,240,255,${p.l})`,
      );
    } else {
      const q = p.r * (0.5 + 1.1 * Math.sin(Math.PI * Math.min(1, p.l * 0.92 + 0.08)));
      g.beginPath();
      g.arc(p.x, p.y, q + 2.6 * K, 0, 7);
      g.fillStyle = `rgba(10,7,17,.8)`;
      g.fill();
      g.beginPath();
      g.arc(p.x, p.y, q, 0, 7);
      g.fillStyle = c(mix(L.lit, "#ffe9cf", 0.7));
      g.fill();
    }
  }

  /* the star that turns out to be a foal */
  star(s);

  /* the horse, then him */
  const mv = clamp(v / 0.5),
    goes = mv > 0.4 || bullet > 0.5,
    rel = pc / gr,
    shy = 1 - ease((s.q - MEETB - 0.1) / 0.7);
  const hp0 = hp;
  hp += clamp(dd / (gr * lerp(3.7, 8.4, clamp((pc - 6) / 13))), -0.09, 0.09);
  if (bullet > 0.5 && hp - hp0 < s.dt * 0.8) hp = hp0 + s.dt * 0.8;
  hw += dd / (1.9 * gr);
  wp += dd / 1.5;
  rp += dd / 3.3;
  const jk = s.jumping ? s.jk : 0,
    small = gr < 0.72,
    lift = s.jy * M(),
    a = s.near,
    grab = beat.it && a > (r > 0.5 ? -0.55 : -0.24) && a < 0.1;
  const shade = (x, w, y = 0) => {
    g.beginPath();
    g.ellipse(x, G + 3 * K, w * (1 - 0.25 * clamp(y / 1.2)), 9 * K, 0, 0, 7);
    g.fillStyle = "rgba(10,7,17,.32)";
    g.fill();
  };
  let pos = null;
  if (r > 0.98) {
    /* one drawing: the two of them */
    shade(mid, 118 * K * zoom, s.jy);
    if (jk) pos = put("ridejump", clamp(jk, 0, 0.99), mid, G - lift * 0.16);
    else if (!goes) pos = grab ? put("ridereach", 0, mid, G) : put("ridewalk", 0.1, mid, G);
    else if (pc < 5) pos = put("ridewalk", hw, mid, G);
    else pos = put(grab ? "ropefast" : "ridefast", hp, mid, G);
  } else {
    const hx =
        mid +
        (off
          ? 0.4
          : lerp(0.95, 0, ease((s.q - MOUNTB + 0.98) / 0.34)) + (W < 700 ? 0.35 : 0.75) * shy) *
          M() -
        (off ? 2.35 * back * M() : 0),
      hy = G - 8 * K - lift * 0.45 - Math.sin(Math.PI * b) * 40 * K;
    if (b > 0) {
      g.save();
      g.globalAlpha = clamp(b * 1.6);
      shade(hx, 96 * K * zoom * gr, s.jy);
      if (small)
        rel > 6.4 && goes
          ? put("foalrun", hp, hx, hy, gr / 0.41)
          : put("foalwalk", goes ? hw : 0.1, hx, hy, gr / 0.41);
      else if (off) put("graze", 0.2 + 0.1 * Math.sin(s.t), hx, G);
      else
        rel > 3.4 && goes
          ? put("horserun", hp, hx, hy, gr)
          : put("horsewalk", goes ? hw : 0.1, hx, hy, gr);
      g.restore();
    }
    const fxx = lerp(mid - 0.62 * M() * clamp(b), mid, r) + back * 1.0 * M(),
      up = lift * 0.85 + r * 1.25 * M() + Math.sin(Math.PI * r) * 0.5 * M();
    shade(fxx, 44 * K * zoom, s.jy);
    if (jk || (r > 0.02 && !back)) pos = put("leap", clamp(jk || r, 0, 0.99), fxx, G - up);
    else if (!goes) pos = grab ? put("reach", 0, fxx, G) : put("stand", (s.t / 4) % 1, fxx, G);
    else pos = pc > 3 ? put("run", rp, fxx, G) : put("walk", wp, fxx, G);
  }
  if (pos?.neck) scarf(pos.neck, still ? 2 : Math.max(v, bullet * 9), s.dt || 0.016);

  /* what lies on the trail, with its name */
  const pack = pos?.chest || [mid, G - 100 * K],
    hand = pos?.hand || pack,
    wide = W >= 700,
    SX = W * (wide ? 0.66 : 0.75),
    SY = wide ? Math.max(H_ * 0.3, 70 + H_ * 0.13) : H_ * 0.33,
    big = wide ? Math.min(H_ * 0.3, W * 0.2) : Math.min(W * 0.36, H_ * 0.21);
  let held = null;
  for (let i = ITEMS.length; i--;) {
    const it = ITEMS[i],
      a = s.q - it.b;
    if (a > 0.32 || a < -3.4) continue;
    const ride = it.b > MOUNTB,
      x = lane(it.d + (ride ? 2.5 : 1.25), s, 1),
      y = G - (ride ? 1.35 : 0.85) * M() + Math.sin(s.w * 3 + i) * 5 * K,
      z = 84 * K * (wide ? 1 : 0.95);
    if (a > -0.6) held = { it, a, x, y, z, ride };
    if (a > -0.24 || x > W + 120 * K) continue;
    g.globalAlpha = 0.5;
    g.beginPath();
    g.arc(x, y, z * 0.56, 0, 7);
    g.fillStyle = "#fff3b0";
    g.fill();
    g.globalAlpha = 1;
    thing(it.n, x, y, z, Math.sin(s.w * 2 + it.id) * 0.12);
    if (a < -2.2) continue;
    const m = card(it),
      f = clamp(K * 1.15, 0.8, 1.15);
    g.globalAlpha =
      (H_ < 560 ? clamp((s.q - 0.3) / 0.3) : 1) *
      clamp((-a - 0.4) / 0.1) *
      clamp((W - ($("trail").offsetWidth ? 74 : 4) - x - (m.w * f) / 2) / 26);
    g.drawImage(m.k, x - (m.w * f) / 2, y - z * 0.5 - 8 * K - m.h * f, m.w * f, m.h * f);
    g.globalAlpha = 1;
  }

  /* leaves close to the eye, and grass under his feet */
  for (let i = Math.floor(s.d - mid / M() / 1.22 - 1); i < s.d + (W - mid) / M() / 1.22 + 1; i++)
    if (rnd(i * 2.3 + 5) > 0.45 + 0.4 * wild(uAt(i)).canyon + 0.3 * wild(uAt(i)).snow)
      g.drawImage(
        tuft(Math.floor(rnd(i + 3) * 4), 2 * Math.round(clamp(uAt(i), 0, 12) / 2)),
        lane(i, s, 1.22) - 90 * K,
        G + 40 * K - 104 * K,
        180 * K,
        144 * K,
      );
  g.fillStyle = "#0a0711";
  g.beginPath();
  g.moveTo(0, H_ + 4);
  for (let x = 0, i = 0; x <= W + 60 * K; x += 60 * K, i++) {
    g.lineTo(x, G + 34 * K + (i % 2 ? 4 : 13) * K);
    g.lineTo(x + 22 * K, G + 28 * K + (i % 2 ? 13 : 4) * K);
  }
  g.lineTo(W + 80 * K, H_ + 4);
  g.fill();
  weather(s);
  if (held) hold(s, held, hand, pack, SX, SY, big);
  if (s.fin > 0.01) {
    g.translate(0, -tilt);
    heaven(s, [pack[0], pack[1] + tilt]);
  }
  ahead(s);
  $("face").dataset.done || (SHEET.face?.naturalWidth && photo());
}
/* the rope, and the thing itself held up to be seen */
function hold(s, { it, a, x, y, z, ride }, hand, pack, SX, SY, big) {
  const L_ = life(still ? 0 : a),
    take = ride ? L_.pull : ease((a + 0.26) / 0.22),
    out = L_.stow;
  let px = lerp(x, SX, take),
    py = lerp(y, SY, take) - Math.sin(Math.PI * take) * 60 * K,
    size_ = lerp(z, big, take);
  if (out > 0) {
    px = lerp(px, pack[0] - 14 * K, out);
    py = lerp(py, pack[1], out) - Math.sin(Math.PI * out) * 40 * K;
    size_ = lerp(size_, 26 * K, out);
  }
  if (ride && !still && a < -0.02) {
    const th = ease(L_.throw),
      spin = s.w * 11,
      R_ = lerp(lerp(54 * K * zoom, z * 0.62, th), 10 * K, take) * clamp((a + 0.6) / 0.08),
      cx_ = lerp(hand[0] + 6 * K, px, th),
      cy_ = lerp(hand[1] - 86 * K * zoom, py, th) - Math.sin(Math.PI * th) * 70 * K,
      sq = lerp(0.34, 0.8, th),
      ex = cx_ + Math.cos(spin) * R_ * (1 - th) - R_ * th,
      ey = cy_ + Math.sin(spin) * R_ * sq * (1 - th);
    for (const [w, col] of [
      [8, INK],
      [4, "#e3bd7c"],
    ]) {
      g.lineWidth = w * K;
      g.strokeStyle = col;
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(...hand);
      g.quadraticCurveTo((hand[0] + ex) / 2, (hand[1] + ey) / 2 + 36 * K * th * (1 - take), ex, ey);
      g.stroke();
      g.beginPath();
      g.ellipse(cx_, cy_, R_, R_ * sq, 0, 0, 7);
      g.stroke();
    }
  }
  const on = take * (1 - out);
  if (on > 0.02) {
    /* a burst of light, drawn the way a manga page does it */
    g.save();
    g.translate(px, py);
    g.rotate(still ? 0 : s.t * 0.12);
    const l = g.createRadialGradient(0, 0, 0, 0, 0, size_ * 1.15);
    l.addColorStop(0, "rgba(255,250,225,.95)");
    l.addColorStop(0.5, "rgba(255,232,160,.5)");
    l.addColorStop(1, "rgba(255,232,160,0)");
    g.globalAlpha = on;
    g.fillStyle = l;
    g.beginPath();
    for (let i = 0; i < 20; i++) {
      const b = (i / 20) * Math.PI * 2,
        q = size_ * (0.8 + 0.35 * rnd(i + it.id));
      g.moveTo(0, 0);
      g.lineTo(Math.cos(b - 0.1) * q, Math.sin(b - 0.1) * q);
      g.lineTo(Math.cos(b + 0.1) * q, Math.sin(b + 0.1) * q);
    }
    g.fill();
    g.beginPath();
    g.arc(0, 0, size_ * 0.62, 0, 7);
    g.fill();
    g.restore();
  }
  thing(it.n, px, py, size_ * 1.02, Math.sin(s.t * 1.3) * 0.07 * take + out * 4);
}
function star(s) {
  const k = clamp((s.q - STAR + 0.8) / 0.74),
    out = 1 - ease((s.q - MEETB + 0.5) / 0.55);
  if (k <= 0 || out <= 0) return;
  const e = 1 - (1 - k) ** 1.6,
    x1 = Math.min(W * 0.82, lane(BEATS[MEETB].d + 1.7, s, 1)),
    x = lerp(W * 1.06, x1, e),
    y = lerp(-60, G - 52 * K, e * e),
    r =
      lerp(24, 46, e) *
      K *
      (1 + 0.08 * Math.sin(s.t * 7)) *
      (0.35 + 0.65 * out) *
      (1 + 0.9 * Math.sin(Math.PI * clamp((k - 0.88) / 0.12)));
  g.save();
  g.globalAlpha = out;
  if (k < 1) {
    const t = g.createLinearGradient(x, y, x + (W * 1.06 - x1) * 0.5, y - G * 0.5);
    t.addColorStop(0, "rgba(190,226,255,.95)");
    t.addColorStop(1, "rgba(190,226,255,0)");
    g.fillStyle = t;
    g.beginPath();
    g.moveTo(x - r * 0.4, y - r * 0.5);
    g.lineTo(x + (W * 1.06 - x1) * 0.5, y - G * 0.5);
    g.lineTo(x + r * 0.5, y + r * 0.4);
    g.fill();
  }
  const l = g.createRadialGradient(x, y, 0, x, y, r * 3.2);
  l.addColorStop(0, "#fff");
  l.addColorStop(0.3, "rgba(200,232,255,.85)");
  l.addColorStop(1, "rgba(120,190,255,0)");
  g.fillStyle = l;
  g.beginPath();
  g.arc(x, y, r * 3.2, 0, 7);
  g.fill();
  g.translate(x, y);
  g.rotate(s.t * 0.5);
  g.fillStyle = "#fff";
  g.beginPath();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2,
      q = i % 2 ? r * 0.62 : r * (i % 4 ? 1.35 : 2.1);
    g.lineTo(Math.cos(a) * q, Math.sin(a) * q);
  }
  g.fill();
  g.restore();
}
/* every tool becomes a star, and together they are the two of them */
const TILE = new Map();
const tile = (it) => {
  if (!TILE.has(it.id)) {
    const k = document.createElement("canvas"),
      x = k.getContext("2d"),
      im = LOGOS[it.n],
      q = Math.min(62 / im.naturalWidth, 62 / im.naturalHeight) || 1;
    k.width = k.height = 96;
    x.fillStyle = "#fffdf6";
    x.fillRect(6, 6, 84, 84);
    if (im.naturalWidth)
      x.drawImage(
        im,
        48 - (im.naturalWidth * q) / 2,
        48 - (im.naturalHeight * q) / 2,
        im.naturalWidth * q,
        im.naturalHeight * q,
      );
    TILE.set(it.id, k);
  }
  return TILE.get(it.id);
};
function heaven(s, pack) {
  const k = s.fin,
    wide = W >= 700,
    w = wide ? Math.min(W * 0.46, (H_ * 0.45) / STARS.h) : Math.min(W * 0.88, (H_ * 0.4) / STARS.h),
    x0 = W * (wide ? 0.37 : 0.5) - w / 2,
    y0 = (wide ? H_ * 0.28 : H_ * 0.33) - (w * STARS.h) / 2;
  g.save();
  const dim = g.createLinearGradient(0, 0, 0, H_ * 0.62);
  dim.addColorStop(0, `rgba(3,8,24,${0.5 * clamp(k * 2)})`);
  dim.addColorStop(1, "rgba(3,8,24,0)");
  g.fillStyle = dim;
  g.fillRect(0, 0, W, H_ * 0.62);
  g.globalAlpha = 0.9 * ease((k - 0.86) / 0.14);
  g.strokeStyle = "#bfe3ff";
  g.lineWidth = Math.max(1.5, w * 0.006);
  g.lineJoin = "round";
  g.beginPath();
  STARS.line.forEach(([x, y]) => g.lineTo(x0 + x * w, y0 + y * w));
  g.closePath();
  g.stroke();
  ITEMS.forEach((it, i) => {
    const e = ease((k - 0.04 - (0.52 * i) / ITEMS.length) / 0.4);
    if (e <= 0) return;
    const [sx, sy] = STARS.at[i],
      x = lerp(pack[0], x0 + sx * w, e) + Math.sin(Math.PI * e) * 90 * K * Math.sin(i * 2.4),
      y = lerp(pack[1], y0 + sy * w, e),
      z = w * 0.05,
      tw = still ? 0.7 : 0.6 + 0.4 * Math.sin(s.t * 2.1 + i * 1.7);
    g.globalAlpha = 0.5 * tw;
    g.fillStyle = "#8fd0ff";
    g.beginPath();
    g.arc(x, y, z * 1.05, 0, 7);
    g.fill();
    g.globalAlpha = 1;
    g.drawImage(tile(it), x - z / 2, y - z / 2, z, z);
  });
  g.restore();
}
function photo() {
  $("face").dataset.done = 1;
  const k = $("face").getContext("2d");
  k.fillStyle = "#dcb06c";
  k.fillRect(0, 0, 440, 360);
  k.filter = "sepia(.75) saturate(1.25) contrast(1.05)";
  k.drawImage(SHEET.face, 0, 0, 440, 360);
}

/* paint the scenery before it is needed: the start while loading, the rest between frames */
const jobs = [];
for (let z = 0; z <= 13; z++) {
  jobs.push([z, () => woods(z, 0)], [z, () => woods(z, 1)]);
  if (z % 2 == 0)
    for (const q of [1, 2, 3, 4])
      jobs.push([z, () => cloud(q, z)], [z, () => z < 13 && tuft(q - 1, z)]);
}
jobs.push(...[1, 2, 3, 4].map((q) => [13, () => cloud(q, 13)]));
const next = (z) => {
  let b = -1;
  for (let i = 0; i < jobs.length; i++)
    if (b < 0 || Math.abs(jobs[i][0] - z - 0.6) < Math.abs(jobs[b][0] - z - 0.6)) b = i;
  return b < 0 ? 0 : (jobs.splice(b, 1)[0][1](), 1);
};
let rest = 0;
function ahead(s) {
  const z = Math.round(s.u);
  for (const q of [z, z + 1]) if (q < 13) for (const w of treesOf(q)) treeSprite(w, 1);
  if (still) return paintAhead(60, z);
  if ((rest -= s.dt) > 0) return;
  const t0 = performance.now();
  if (queue.length) paintAhead(1, z);
  else if (!next(z)) return;
  rest = Math.min(0.25, ((performance.now() - t0) / 1000) * 3); // a breath after each one
}
Promise.all([
  ...Object.keys(ART).map(art),
  art("face"),
  document.fonts.load('400 40px "Dela Gothic One"').catch(() => 0),
  document.fonts.load('900 20px "Zen Kaku Gothic New"').catch(() => 0),
  ...Object.values(LOGOS).map((m) => m.decode().catch(() => 0)),
]).then(async () => {
  const breathe = () => new Promise((r) => setTimeout(r));
  const z = clamp(Math.round(at(scrollY / PXQ).u), 0, 13);
  for (let i = 0; i < 20; i++) {
    next(z);
    if (i % 3 == 0) await breathe();
  }
  for (const q of [z, z + 1]) if (q < 13) for (const w of treesOf(q)) treeSprite(w, 1);
  while (queue.length) {
    paintAhead(1, z);
    await breathe();
  }
  start(draw);
});
if (location.hash == "#lab") window.RIDE = { draw };
