/* V6: the ride, drawn. The world is painted by V3's painter (paint.js); the rider and the horse are
   frames taken from the 3D models of V5 and inked. The story and the controls are in story.js. */
const INK = "#0a0711"; // the painter's line colour
const cv = $("c"),
  g = cv.getContext("2d");
let W,
  H_,
  D,
  K,
  G,
  L = light(0),
  si = 0,
  amb = -1;
const PPM = 150; // the frames were taken at this many pixels to a metre
function size() {
  W = innerWidth;
  H_ = innerHeight;
  D = Math.min(devicePixelRatio || 1, 2);
  cv.width = Math.round(W * D);
  cv.height = Math.round(H_ * D);
  const cap = $("cap").offsetHeight;
  K = clamp(Math.min(H_ / 820, Math.max(W / 900, 0.62)), 0.42, 1.35);
  G = Math.min(H_ - cap - 26 * K, H_ * 0.74); // where the trail is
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
  return { neck: at(a.neck?.[i]), chest: at(a.chest?.[i]) };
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
  shape(edge(1, 0.2), edge(-1, 0.2), "#ff2440", 1);
  shape(edge(1, 0.2), edge(1, 0.02), "#a80c34");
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
  g.fillRect(0, 0, W, hor + 14);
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
  g.fillRect(0, 0, W, hor + 12);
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
  const lng = clamp((day - 8.4) / 0.8) * (1 - clamp((day - 12.4) / 0.4));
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
  /* mountains with snow */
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
  /* far woods, then the river, then the near woods */
  const wood = (z, r, par, y, h) =>
    both(
      (k) => woods(k, r),
      day,
      (i) => row(i, far * par * 18, y, 1500 * K * z, h * K),
    );
  wood(0.8, 0, 0.1, hor - 128 * K, 168);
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
  wood(1.05, 1, 0.24, hor - 78 * K, 190);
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
    if (a < 0.24) continue;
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
  gx = null;

function draw(s) {
  const v = Math.abs(s.v),
    r = riding(s.u),
    b = born(s.u),
    gr = grown(s.u),
    back = s.u > OFF ? 1 - r : 0,
    fast = clamp((v - 6) / 13);
  zoom = lerp(1.5, 1.02, clamp((s.u - 0.3) / 6.5)) * lerp(1, 0.9, fast) * (W < 700 ? 0.92 : 1);
  if (H_ < 600) zoom *= 0.9;
  mid =
    W * (W < 700 ? lerp(0.42, 0.4, r) : lerp(0.4, 0.36, r) - fast * 0.03) +
    (s.u < 0.5 && W > 700 ? W * 0.02 : 0);
  g.setTransform(D, 0, 0, D, 0, 0);
  if (!still && fast > 0.3) g.translate(0, Math.sin(s.t * 40) * 1.6 * fast);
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
  const race = ease((s.u - 8.7) / 0.3) * (1 - ease((s.u - 10.7) / 0.4));
  if (race > 0)
    put(
      "stag",
      s.t / 0.5,
      lane(
        s.d +
          lerp(-9, 3.2 + Math.sin(s.u * 5), ease((s.u - 8.7) / 0.6)) +
          ease((s.u - 10.7) / 0.4) * 14,
        s,
        0.9,
      ),
      G - 34 * K,
      0.92,
    );

  trailBed(s);
  for (let i = Math.floor(s.d - mid / M() / 0.95 - 2); i < s.d + (W - mid) / M() / 0.95 + 1; i++)
    if (rnd(i * 1.9) > 0.35)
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
    if (s.d < l.d) mug(x, G - (l.u > MOUNT ? 3.1 : 2.45) * M() - 8 * Math.sin(s.t * 3), K * 1.05);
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
  if (!still && v > 1 && !s.jumping && Math.random() < s.dt * (8 + v * 4))
    puffs.push({
      x: mid - 40 * K * Math.random(),
      y: G - 4 * K,
      r: (5 + 13 * fast) * K,
      l: 1,
      s: pw > 0.1 && Math.random() < 0.55 * pw,
    });
  for (let i = puffs.length; i--;) {
    const p = puffs[i];
    p.l -= s.dt * 1.6;
    if (p.l <= 0) {
      puffs.splice(i, 1);
      continue;
    }
    p.x -= v * M() * s.dt * 0.82;
    p.y -= (p.s ? 60 : 26) * K * s.dt;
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

  /* the horse, then him */
  const in_ = 1 - b,
    hv = Math.max(v, in_ > 0.01 && in_ < 0.99 ? 3 : 0),
    rel = hv / gr;
  hp += (s.dt * clamp(rel / 6.2, 0.8, 1.75)) / 0.58;
  hw += (s.dt * rel) / 1.8;
  wp += (s.dt * v) / 1.6;
  rp += (s.dt * v) / 3.4;
  const jk = s.jumping ? s.jk : 0,
    small = gr < 0.72,
    lift = s.jy * M();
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
    else if (v < 0.5) pos = put("ridewalk", 0.1, mid, G);
    else pos = rel < 4.6 ? put("ridewalk", hw, mid, G) : put("ridefast", hp, mid, G);
  } else {
    const hx =
        mid +
        (s.u > OFF ? 0.4 : lerp(0.95, 0, ease((s.u - MOUNT + 0.3) / 0.3))) * M() -
        (s.u > OFF ? 2.35 * back * M() : 0) -
        in_ * (mid + 420 * K),
      hy = G - 8 * K - lift * 0.45;
    if (b > 0) {
      shade(hx, 96 * K * zoom * gr, s.jy);
      if (small)
        rel > 2.6
          ? put("foalrun", hp, hx, hy, gr / 0.41)
          : put("foalwalk", v < 0.4 && in_ < 0.01 ? 0.1 : hw, hx, hy, gr / 0.41);
      else if (s.u > OFF) put("graze", 0.2 + 0.1 * Math.sin(s.t), hx, G);
      else rel > 3.4 ? put("horserun", hp, hx, hy, gr) : put("horsewalk", hw, hx, hy, gr);
    }
    const fxx = lerp(mid - 0.62 * M() * clamp(b), mid, r) + back * 1.0 * M(),
      up = lift * 0.85 + r * 1.25 * M() + Math.sin(Math.PI * r) * 0.5 * M();
    shade(fxx, 44 * K * zoom, s.jy);
    if (jk || (r > 0.02 && !back)) pos = put("leap", clamp(jk || r, 0, 0.99), fxx, G - up);
    else if (v < 0.35) pos = put("stand", (s.t / 4) % 1, fxx, G);
    else pos = v > 3 ? put("run", rp, fxx, G) : put("walk", wp, fxx, G);
  }
  if (pos?.neck) scarf(pos.neck, still ? 2 : v, s.dt || 0.016);

  /* things to pick up, nearest on top */
  const bag = pos?.chest || [mid, G - 100 * K];
  const side = [];
  for (let i = ITEMS.length; i--;) {
    const it = ITEMS[i],
      got = i < (s.bag || 0),
      ride = it.u > MOUNT;
    it.f = got ? Math.min(1, (it.f || 0) + s.dt * 2.8) : 0;
    if (still && got) it.f = 1;
    if (it.f >= 1) continue;
    let x = lane(it.d, s, 1) + 0.75 * M(),
      y = G - (ride ? 1.35 : 0.85) * M() + Math.sin(s.t * 3 + i) * 5 * K;
    if (x > W + 120 * K) continue;
    if (it.f) {
      if (!it.fx) it.fx = [x, y];
      const k = ease(it.f);
      x = lerp(it.fx[0], bag[0] - 14 * K, k);
      y = lerp(it.fx[1], bag[1], k) - Math.sin(Math.PI * k) * 70 * K;
      thing(it.prop, x, y, 84 * K * (1 - 0.65 * k), k * 5);
      continue;
    }
    it.fx = null;
    side.push([it, x, y, i - (s.bag || 0)]);
  }
  for (const [it, x, y, n] of side) {
    const z = 84 * K * (W < 700 ? 0.95 : 1);
    g.globalAlpha = 0.5;
    g.beginPath();
    g.arc(x, y, z * 0.56, 0, 7);
    g.fillStyle = "#fff3b0";
    g.fill();
    g.globalAlpha = 1;
    thing(it.prop, x, y, z, Math.sin(s.t * 2 + it.id) * 0.12);
    if (n > (W < 700 ? 2 : 4)) continue;
    const m = card(it),
      f = clamp(K * 1.15, 0.8, 1.15),
      up = z * 0.5 + 8 * K + (n % 2 ? m.h * f * 0.98 : 0);
    g.globalAlpha =
      (n == (W < 700 ? 2 : 4) ? 0.6 : 1) *
      clamp((W - ($("trail").offsetWidth ? 74 : 4) - x - (m.w * f) / 2) / 26);
    g.drawImage(m.k, x - (m.w * f) / 2, y - up - m.h * f, m.w * f, m.h * f);
    g.globalAlpha = 1;
  }

  /* leaves close to the eye, and grass under his feet */
  for (let i = Math.floor(s.d - mid / M() / 1.22 - 1); i < s.d + (W - mid) / M() / 1.22 + 1; i++)
    if (rnd(i * 2.3 + 5) > 0.45)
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
  ahead(s);
  $("face").dataset.done || (SHEET.face?.naturalWidth && photo());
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
  const z = clamp(Math.round(scrollY / PXU), 0, 13);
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
