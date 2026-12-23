/* The walker and his ball. */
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
/* from which age, shirt and so on */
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
const ballStage = (i) => (i < 2 ? 0 : i < 5 ? 1 : i < 8 ? 2 : i < 11 ? 3 : 4);
