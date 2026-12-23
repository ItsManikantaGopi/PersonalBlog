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
/* The fighter. Same boy from first step to last: spikes of black hair with one white streak,
   and a red scarf that starts far too big for him. The coat grows in as he does.
   Drawn twice: first everything in ink and a little fatter, then colour on top, which leaves
   one bold contour around the whole figure and thinner lines inside it.
   c canvas, h height, gr 0 child to 1 adult, ph step phase, am how much he walks 0 to 1,
   yaw 0 away from us, PI towards us. o.en energy colour, o.pw power 0 to 1 */
/* V4 swaps this for white */
let INK = "#0a0711";
function person(c, h, gr, ph, am, yaw, o = {}) {
  const L = (a, b, k = gr) => a + (b - a) * k,
    ca = Math.cos(yaw),
    sa = Math.sin(yaw),
    front = ca < 0,
    kid = gr < 0.16,
    T = still ? 0.6 : t,
    en = o.en || "#ff5a3c",
    pw = o.pw || 0;
  const skin = "#c98a5c",
    skd = "#7f4838",
    hair = "#17121f",
    hrl = "#51458c",
    scf = "#ee1f3c",
    scd = "#960d2d",
    scl = "#ff6a62";
  const coat = kid ? "#f3ecdc" : "#262138",
    cod = kid ? "#a294b0" : "#110e1c",
    col = kid ? "#ffffff" : "#4a4370",
    trs = kid ? "#3b56a8" : "#322d4c",
    trd = kid ? "#22306b" : "#171426",
    trl = kid ? "#6d8be0" : "#565080";
  const R = h * L(0.125, 0.064),
    leg = h * L(0.42, 0.505),
    foot = h * 0.03,
    bob = am * (Math.cos(ph * 2) * 0.5 + 0.5) * h * 0.014 - am * h * 0.012,
    hip = leg + bob - (1 - am) * h * 0.008,
    br = still ? 0 : (1 - am) * Math.sin(T * 1.9) * h * 0.003;
  const top = h * 0.985 - R * 1.95 + bob + br,
    tor = top - hip,
    shw = h * L(0.108, 0.124),
    wst = h * L(0.066, 0.063),
    hpw = h * L(0.05, 0.048),
    arm = tor * L(1.25, 1.22),
    sway = am * Math.sin(ph) * h * 0.01,
    roll = am * Math.sin(ph) * h * 0.01;
  const P = (f, r, u) => {
      const d = f * ca - r * sa;
      return [r * ca + f * sa, -(u * 0.977 + d * 0.2), d];
    },
    wd = (w, z) => Math.abs(ca) * w + Math.abs(sa) * z,
    ow = Math.max(0.9, h * (wash.map ? 0.0078 : 0.0072));
  let ink = 1;
  const parts = [],
    add = (d, f) => parts.push([d, f]);
  const fill = (f, ln) => {
    if (ink) {
      c.fillStyle = c.strokeStyle = INK;
      c.lineWidth = ow * 2.5;
      c.fill();
      c.stroke();
    } else {
      c.fillStyle = f;
      c.fill();
      if (ln) {
        c.strokeStyle = INK;
        c.lineWidth = ow * ln;
        c.stroke();
      }
    }
  };
  const poly = (p, f, ln) => {
    c.beginPath();
    p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])));
    c.closePath();
    fill(f, ln);
  };
  const tp = (a, r1, b, r2, f, ln) => {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
      n = Math.atan2(b[1] - a[1], b[0] - a[0]),
      k = d > Math.abs(r1 - r2) ? Math.acos((r1 - r2) / d) : 0;
    c.beginPath();
    c.arc(a[0], a[1], r1, n + k, n - k + Math.PI * 2);
    c.arc(b[0], b[1], r2, n - k, n + k);
    c.closePath();
    fill(f, ln);
  };
  const limb = (a, r1, b, r2, dk, md, ln = 1) => {
    tp(a, r1, b, r2, dk, ln);
    if (!ink) tp([a[0] - r1 * 0.34, a[1]], r1 * 0.56, [b[0] - r2 * 0.34, b[1]], r2 * 0.52, md);
  };
  const mid = (a, b, k) => [
    mixn(a[0], b[0], k),
    mixn(a[1], b[1], k),
    mixn(a[2] || 0, b[2] || 0, k),
  ];
  c.lineJoin = "round";
  c.lineCap = "round";
  c.beginPath();
  c.ellipse(h * 0.02, 0, h * 0.2, h * 0.034, 0, 0, 7);
  c.fillStyle = "rgba(6,3,16,.6)";
  c.fill();

  /* legs: loose trousers tied into wrapped shins */
  for (const s of [-1, 1]) {
    const p = ph + (s > 0 ? 0 : Math.PI),
      sw = Math.max(0, -Math.sin(p)),
      S = leg * 0.31 * am,
      H = [0, hip - h * 0.012],
      n = bend(
        H,
        [S * Math.cos(p) - h * 0.006 + (1 - am) * s * h * 0.03, foot + sw * leg * 0.16 * am],
        (hip - h * 0.012 - foot) * 0.5 * (1.012 + 0.03 * am) + h * 0.0004,
        1,
      ),
      w = s * (hpw * 0.86 + (1 - am) * h * 0.036) + sway * 0.4,
      r = s * hpw + sway;
    const a = P(0, r, H[1]),
      k = P(n[0][0], (r + w) / 2 + s * (1 - am) * h * 0.014, n[0][1]),
      f = P(n[1][0], w, n[1][1]),
      tip =
        am *
        (0.55 * Math.max(0, Math.sin(p + 0.7 + Math.PI)) - 0.35 * Math.max(0, Math.cos(p) - 0.55)),
      tl = h * L(0.07, 0.074),
      to = P(
        n[1][0] + tl * Math.cos(tip),
        w + s * h * (0.008 + (1 - am) * 0.03),
        n[1][1] - tl * Math.sin(tip),
      ),
      hl = P(n[1][0] - h * 0.012, w, n[1][1]);
    add((a[2] + k[2] + f[2]) / 3 + 0.0001 * s + h * 2, () => {
      const sh = mid(k, f, 0.5),
        an = mid(k, f, 0.92),
        wr = kid ? "#f3ecdc" : "#d8d0c4";
      tp(hl, h * 0.029, to, h * 0.024, kid ? "#d81c36" : "#1a1626", 1);
      if (!ink)
        tp(
          [hl[0] - h * 0.006, hl[1] - h * 0.006],
          h * 0.014,
          [to[0] - h * 0.004, to[1] - h * 0.006],
          h * 0.01,
          kid ? "#ff6a5a" : "#4a4370",
        );
      limb(sh, h * L(0.034, 0.029), an, h * L(0.028, 0.023), "#8a7f92", wr);
      if (!ink)
        for (let i = 0; i < 3; i++) {
          const q = mid(sh, an, 0.2 + i * 0.34),
            e = h * 0.028;
          c.beginPath();
          c.moveTo(q[0] - e, q[1] + e * 0.3);
          c.lineTo(q[0] + e, q[1] - e * 0.3);
          c.strokeStyle = "#5a5066";
          c.lineWidth = ow * 0.7;
          c.stroke();
        }
      const kr = h * L(0.06, 0.058),
        hem = mid(k, f, 0.52);
      limb(k, kr, hem, h * L(0.052, 0.054), trd, trs, 0);
      limb(a, h * L(0.06, 0.056), k, kr, trd, trs, 0.8);
      if (!ink) {
        tp([a[0] - h * 0.026, a[1]], h * 0.012, [k[0] - h * 0.03, k[1]], h * 0.01, trl);
        c.strokeStyle = INK;
        c.lineWidth = ow * 0.8;
        c.beginPath();
        c.moveTo(k[0] - kr * 0.6, k[1] + kr * 0.3);
        c.lineTo(k[0] + kr * 0.35, k[1] - kr * 0.1);
        c.moveTo(k[0] - kr * 0.1, k[1] + kr * 0.7);
        c.lineTo(k[0] + kr * 0.7, k[1] + kr * 0.3);
        c.stroke();
      }
    });
  }

  /* coat tails, split up the back, always in the wind */
  const cl = clamp((gr - 0.16) / 0.7),
    wind = still ? 0.4 : 0.5 + 0.3 * Math.sin(T * 1.3) + 0.2 * Math.sin(T * 3.1);
  if (cl > 0)
    for (const s of [1, -1]) {
      const len = h * L(0.12, 0.37, cl),
        y0 = -(hip + h * 0.03) * 0.977,
        hw = wd(wst + h * 0.02, h * 0.06),
        wv = (i) => (still ? 0 : Math.sin(T * 3.4 + i * 1.7 + s) * h * 0.012),
        bx = wind * h * 0.075 * cl,
        lift = s > 0 ? wind * h * 0.03 * cl : 0,
        X = s * (hw + h * L(0.02, 0.075, cl)) + bx,
        y1 = y0 + len;
      add(front ? h * 3 : -h * 0.02 + s * 0.01, () => {
        const pts = [
            [-s * h * 0.006, y0],
            [s * hw * 0.9, y0 - h * 0.012],
            [s * (hw + h * 0.024) + bx * 0.3, y0 + len * 0.42],
            [X + wv(1), y1 - lift],
          ],
          n = 4,
          ix = s * h * 0.014 + bx * 0.7;
        for (let i = 1; i <= n; i++) {
          const k = i / n,
            x = mixn(X, ix, k);
          pts.push(
            [mixn(X, ix, k - 0.13) + wv(i), y1 - lift * (1 - k) - h * (0.034 + (i % 2) * 0.014)],
            [x + wv(i + 1), y1 - lift * (1 - k) + h * (i % 2 ? 0.012 : -0.004)],
          );
        }
        poly(pts, front ? scd : cod, 1);
        if (ink) return;
        if (front) {
          poly(
            [pts[1], pts[2], pts[3], [pts[3][0] - s * h * 0.05, pts[3][1] - h * 0.02]],
            cod,
            0.7,
          );
          return;
        }
        poly(
          [
            pts[0],
            [s * hw * 0.5 - h * 0.01, y0],
            [mixn(X, ix, s < 0 ? 0.3 : 0.62), y1 - h * 0.05],
            [ix + wv(4), y1 - h * 0.04],
          ],
          coat,
        );
        if (s < 0)
          poly(
            [
              pts[1],
              pts[2],
              [X + h * 0.012 + wv(1), y1 - h * 0.02],
              [X + h * 0.036, y1 - h * 0.05],
              [-hw * 0.72, y0],
            ],
            col,
          );
        else poly([pts[3], pts[2], [X - h * 0.034, y1 - len * 0.42], pts[4]], scf, 0.6);
      });
    }

  /* arms: low and loose when he walks, one fist up when he turns to face you */
  for (const s of [-1, 1]) {
    const p = ph + (s > 0 ? 0 : Math.PI),
      q = -Math.cos(p) * 0.42 * am + 0.06,
      e = 0.28 + am * (0.22 + 0.22 * Math.max(0, -Math.cos(p))),
      up = [0, top - h * 0.036 - s * roll],
      fist = o.wave && s < 0;
    let el = [
        Math.sin(q) * arm * 0.5,
        s * (shw + h * L(0.016, 0.016)),
        up[1] - Math.cos(q) * arm * 0.48,
      ],
      hd = [
        el[0] + Math.sin(q + e) * arm * 0.46,
        s * (shw + h * L(0.008, 0.004)),
        el[2] - Math.cos(q + e) * arm * 0.46,
      ];
    if (fist) {
      const v = still ? 0 : Math.sin(T * 1.9) * h * 0.004;
      el = [h * 0.05, s * (shw + h * 0.05), up[1] - arm * 0.4];
      hd = [h * 0.13, s * (shw + h * 0.018), el[2] + arm * 0.43 + v];
    }
    const a = P(0, s * (shw - h * 0.02), up[1]),
      b = P(...el),
      d = P(...hd),
      r1 = h * L(0.035, 0.034),
      r2 = h * L(0.026, 0.026),
      r3 = h * L(0.022, 0.021),
      z = (a[2] + b[2] + d[2]) / 3 + (s * sa > 0.25 ? h * 0.1 : 0) - (s * sa < -0.25 ? h * 0.1 : 0);
    add(fist ? -h : z, () => {
      const hand = [d[0] + (d[0] - b[0]) * 0.12, d[1] + (d[1] - b[1]) * 0.12];
      if (gr < 0.3) {
        limb(a, r1 * 0.92, b, r2, skd, skin);
        limb(b, r2, d, r3 * 0.92, skd, skin, 0.8);
        limb(mid(b, d, 0.62), r3 * 1.12, d, r3 * 1.12, scd, scf, 0.8);
        limb(a, r1 * 1.12, mid(a, b, 0.3), r1 * 1.16, cod, coat, 0.8);
      } else {
        limb(a, r1, b, r2 * 1.06, cod, coat);
        limb(b, r2 * 1.08, d, r3 * 1.32, cod, coat, 0.8);
        if (!ink) {
          tp([a[0] - r1 * 0.62, a[1]], r1 * 0.2, [b[0] - r2 * 0.7, b[1]], r2 * 0.2, col);
          c.strokeStyle = INK;
          c.lineWidth = ow * 0.8;
          c.beginPath();
          c.moveTo(b[0] - r2 * 0.7, b[1] - r2 * 0.2);
          c.lineTo(b[0] + r2 * 0.5, b[1] + r2 * 0.3);
          c.moveTo(b[0] - r2 * 0.3, b[1] + r2 * 0.8);
          c.lineTo(b[0] + r2 * 0.8, b[1] + r2 * 0.8);
          c.stroke();
        }
        tp(mid(b, d, 0.9), r3 * 1.34, d, r3 * 1.36, scf, 0.7);
      }
      const fr = h * L(0.031, 0.029);
      c.beginPath();
      c.moveTo(hand[0] - fr, hand[1] - fr * 0.5);
      c.lineTo(hand[0] - fr * 0.5, hand[1] - fr);
      c.lineTo(hand[0] + fr * 0.7, hand[1] - fr * 0.9);
      c.lineTo(hand[0] + fr, hand[1] + fr * 0.3);
      c.lineTo(hand[0] + fr * 0.4, hand[1] + fr);
      c.lineTo(hand[0] - fr * 0.7, hand[1] + fr * 0.8);
      c.closePath();
      fill(skin, 0.9);
      if (!ink) {
        poly(
          [
            [hand[0] + fr * 0.1, hand[1] - fr * 0.9],
            [hand[0] + fr * 0.7, hand[1] - fr * 0.9],
            [hand[0] + fr, hand[1] + fr * 0.3],
            [hand[0] + fr * 0.4, hand[1] + fr],
            [hand[0], hand[1] + fr * 0.9],
          ],
          skd,
        );
        c.strokeStyle = INK;
        c.lineWidth = ow * 0.65;
        c.beginPath();
        for (let i = -1; i < 2; i++) {
          c.moveTo(hand[0] + i * fr * 0.42, hand[1] - fr * 0.7);
          c.lineTo(hand[0] + i * fr * 0.42 + fr * 0.08, hand[1] - fr * 0.05);
        }
        c.stroke();
      }
    });
  }

  /* chest: broad on top, narrow at the sash */
  add(0, () => {
    const a = wd(shw, h * 0.066),
      m = wd(shw * 0.86, h * 0.068),
      b = wd(wst, h * 0.052),
      d = wd(hpw + h * 0.036, h * 0.062),
      yt = -top * 0.977,
      yh = -(hip - h * 0.02) * 0.977,
      yw = mixn(yt, yh, 0.72),
      X = sway * ca * 0.5;
    const body = () => {
      c.beginPath();
      c.moveTo(-h * 0.03, yt - h * 0.018);
      c.lineTo(-a * 0.74, yt + h * 0.004 + roll);
      c.quadraticCurveTo(-a * 1.02, yt + h * 0.012 + roll, -a * 1.02, yt + h * 0.046 + roll);
      c.lineTo(-m, mixn(yt, yw, 0.5));
      c.lineTo(-b, yw);
      c.lineTo(-d + X, yh);
      c.lineTo(d + X, yh);
      c.lineTo(b, yw);
      c.lineTo(m, mixn(yt, yw, 0.5));
      c.lineTo(a * 1.02, yt + h * 0.046 - roll);
      c.quadraticCurveTo(a * 1.02, yt + h * 0.012 - roll, a * 0.74, yt + h * 0.004 - roll);
      c.lineTo(h * 0.03, yt - h * 0.018);
      c.closePath();
    };
    body();
    fill(coat, 0.9);
    if (ink) return;
    c.save();
    body();
    c.clip();
    poly(
      [
        [a * 0.34, yt - h * 0.05],
        [a * 0.12, mixn(yt, yw, 0.34)],
        [a * 0.36, mixn(yt, yw, 0.42)],
        [b * 0.1, yw],
        [d * 0.3, yh + h],
        [h, yh + h],
        [h, yt - h],
      ],
      cod,
    );
    if (!kid)
      poly(
        [
          [-a * 1.1, yt],
          [-a * 0.5, yt - h * 0.02],
          [-a * 0.86, yt + h * 0.06],
          [-m * 0.82, mixn(yt, yw, 0.6)],
          [-m * 1.2, mixn(yt, yw, 0.6)],
        ],
        col,
      );
    if (front) {
      const x = sa * h * 0.05;
      poly(
        [
          [x - h * 0.038, yt - h * 0.03],
          [x + h * 0.038, yt - h * 0.03],
          [x + h * L(0.012, 0.03), yw + h * 0.02],
          [x - h * L(0.012, 0.03), yw + h * 0.02],
        ],
        kid ? skin : "#f1ead8",
        0.8,
      );
      poly(
        [
          [x, yt - h * 0.03],
          [x + h * 0.04, yt - h * 0.03],
          [x + h * L(0.012, 0.03), yw + h * 0.02],
          [x + h * 0.002, yw],
        ],
        kid ? skd : "#a79bb0",
      );
      if (!kid) {
        for (const s of [-1, 1])
          poly(
            [
              [x + s * h * 0.036, yt - h * 0.03],
              [x + s * h * 0.084, yt + h * 0.012],
              [x + s * h * 0.058, yt + h * 0.1],
              [x + s * h * 0.03, yw + h * 0.02],
            ],
            s < 0 ? col : coat,
            0.8,
          );
      }
    } else if (gr > 0.28) {
      /* his mark, worn on the back and lit from inside */ const y = mixn(yt, yw, 0.5),
        r = h * 0.042,
        x = -sa * h * 0.03;
      wash.on && (c.save(), 0);
      c.strokeStyle = rgb(en);
      c.lineWidth = h * 0.0095;
      c.beginPath();
      c.ellipse(x, y, r * Math.max(0.3, Math.abs(ca)), r, 0, 0.5, 5.9);
      c.stroke();
      c.beginPath();
      c.moveTo(x + r * 0.3, y - r * 1.25);
      c.lineTo(x - r * 0.34, y + r * 0.1);
      c.lineTo(x + r * 0.2, y + r * 0.02);
      c.lineTo(x - r * 0.28, y + r * 1.2);
      c.lineWidth = h * 0.011;
      c.stroke();
      wash.on && c.restore();
    }
    poly(
      [
        [-h, yw - h * 0.012],
        [h, yw - h * 0.012],
        [h, yw + h * 0.03],
        [-h, yw + h * 0.03],
      ],
      scd,
      0.9,
    );
    poly(
      [
        [-h, yw - h * 0.008],
        [b * 0.15, yw - h * 0.008],
        [-b * 0.05, yw + h * 0.026],
        [-h, yw + h * 0.026],
      ],
      scf,
    );
    c.restore();
    body();
    c.strokeStyle = INK;
    c.lineWidth = ow * 0.9;
    c.stroke();
    if (front) {
      const x = -b * 0.5;
      poly(
        [
          [x, yw],
          [x + h * 0.02, yw],
          [x + h * 0.012 + wind * h * 0.02, yw + h * 0.1],
          [x - h * 0.012 + wind * h * 0.02, yw + h * 0.09],
        ],
        scf,
        0.8,
      );
    }
  });

  /* scarf tails stream out behind him */
  const rib = (len, a0, w, k0, f1, f2) => {
    const N = 11,
      A = [],
      B = [];
    for (let i = 0; i <= N; i++) {
      const k = i / N,
        x = (front ? -1 : 1) * a0 + k * len,
        y =
          -(top + h * 0.004) * 0.977 -
          k * len * 0.2 * wind +
          (still
            ? Math.sin(k * 5 + k0) * h * 0.02
            : Math.sin(T * 5.2 - k * 5.4 + k0) * h * 0.03 * k) +
          k * k * h * 0.05,
        W = w * (1.05 - k * 0.25) * (1 + 0.35 * Math.sin(k * 7 - T * 4 + k0));
      A.push([x, y - W]);
      B.unshift([x, y + W]);
    }
    const tipx = A[N][0];
    const p = [
      ...A,
      [tipx + h * 0.03, A[N][1] - h * 0.006],
      [tipx - h * 0.01, (A[N][1] + B[0][1]) / 2],
      [tipx + h * 0.024, B[0][1] + h * 0.008],
      ...B,
    ];
    poly(p, f1, 0.8);
    if (!ink) poly([...B, ...B.map((q, i) => [q[0], mixn(q[1], A[N - i][1], 0.45)]).reverse()], f2);
  };
  add(front ? h * 4 : -h * 0.4, () => {
    rib(h * L(0.36, 0.5), h * 0.02, h * L(0.024, 0.02), 1.4, scd, "#6a0a26");
    rib(h * L(0.46, 0.66), h * 0.01, h * L(0.028, 0.023), 0, scf, scd);
  });
  const nk = () => {
    const y = -(top + h * 0.006) * 0.977,
      a = wd(h * L(0.066, 0.056), h * 0.05),
      b = h * L(0.034, 0.03);
    c.beginPath();
    c.moveTo(-a, y + b * 0.1);
    c.quadraticCurveTo(-a * 1.06, y - b, -a * 0.6, y - b * 1.05);
    c.lineTo(a * 0.6, y - b * 1.05);
    c.quadraticCurveTo(a * 1.06, y - b, a, y + b * 0.1);
    c.quadraticCurveTo(a * 0.5, y + b * 1.15, 0, y + b * 1.1);
    c.quadraticCurveTo(-a * 0.5, y + b * 1.15, -a, y + b * 0.1);
    c.closePath();
    fill(scf, 0.9);
    if (ink) return;
    poly(
      [
        [a * 0.2, y - b],
        [a * 0.95, y - b * 0.7],
        [a, y + b * 0.1],
        [a * 0.4, y + b],
        [a * 0.02, y + b * 0.4],
      ],
      scd,
    );
    c.beginPath();
    c.moveTo(-a * 0.9, y - b * 0.2);
    c.quadraticCurveTo(-a * 0.1, y + b * 0.5, a * 0.8, y - b * 0.35);
    c.strokeStyle = INK;
    c.lineWidth = ow * 0.8;
    c.stroke();
    poly(
      [
        [-a * 0.85, y - b * 0.55],
        [-a * 0.2, y - b * 0.85],
        [-a * 0.55, y - b * 0.3],
      ],
      scl,
    );
  };

  /* head */
  const hy = -(top + R * 0.96) * 0.977 - h * 0.004,
    hx = sa * R * 0.2 + sway * ca * 0.3;
  const head = () => {
    c.save();
    c.translate(hx, hy);
    c.rotate(am * Math.sin(ph) * 0.02);
    const sx = 1 - Math.abs(sa) * 0.06,
      W = L(0.98, 0.86),
      J = L(0.56, 0.42);
    const sp = (tips, base, f, ln, dx = 0, dy = 0) => {
      /* blades of hair: valley, tip, valley */ c.beginPath();
      tips.forEach(([a, l, w = 15], i) => {
        const g = i % 3,
          s = still ? 0 : Math.sin(T * 2.6 + i * 1.3) * 0.035,
          A = ((a - 90) * Math.PI) / 180,
          q = [((a - w - 90) * Math.PI) / 180, ((a + w - 90) * Math.PI) / 180],
          v0 = [Math.cos(q[0]) * base * R + dx * R, Math.sin(q[0]) * base * R + dy * R],
          v1 = [Math.cos(q[1]) * base * R + dx * R, Math.sin(q[1]) * base * R + dy * R],
          tx = (Math.cos(A) * l + (l - base) * (0.42 + s * 2 + wind * 0.16)) * R + dx * R,
          ty = (Math.sin(A) * l - (l - base) * 0.12) * R + dy * R;
        i ? c.lineTo(...v0) : c.moveTo(...v0);
        c.quadraticCurveTo(
          mixn(v0[0], tx, 0.5) - (ty - v0[1]) * 0.1,
          mixn(v0[1], ty, 0.5) + (tx - v0[0]) * 0.1,
          tx,
          ty,
        );
        c.quadraticCurveTo(
          mixn(v1[0], tx, 0.45) - (ty - v1[1]) * 0.06,
          mixn(v1[1], ty, 0.45) + (tx - v1[0]) * 0.06,
          ...v1,
        );
      });
      c.closePath();
      fill(f, ln);
    };
    const k = L(0.9, 1.06),
      crown = [
        [-106, 1.28 * k, 15],
        [-76, 1.52 * k, 18],
        [-42, 1.72 * k, 21],
        [-3, 1.86 * k, 22],
        [36, 2.16 * k, 21],
        [70, 1.95 * k, 18],
        [100, 1.55 * k, 16],
      ];
    const ear = (s) => {
      const x = s * W * 0.98 * R * Math.abs(ca);
      poly(
        [
          [x - s * R * 0.06, -R * 0.12],
          [x + s * R * 0.16, -R * 0.16],
          [x + s * R * 0.13, R * 0.26],
          [x - s * R * 0.04, R * 0.4],
        ],
        s > 0 ? skd : skin,
        0.8,
      );
    };
    if (!front) {
      tp([0, R * 0.5], R * 0.42, [0, R * 1.05], R * 0.46, skd, 0.8);
      ear(-1);
      ear(1);
      if (Math.abs(sa) > 0.25) {
        const s = Math.sign(sa);
        poly(
          [
            [s * R * 0.4, -R * 0.4],
            [s * R * 0.96, -R * 0.1],
            [s * R * 0.92, R * 0.5],
            [s * R * 0.55, R * 0.9],
            [0, R * 0.7],
          ],
          s > 0 ? skd : skin,
          0.8,
        );
      }
      const o0 = -sa * 0.16;
      sp(
        [
          ...crown,
          [126, 1.2, 12],
          [150, 1.4, 14],
          [177, 1.26, 14],
          [204, 1.38, 14],
          [230, 1.2, 13],
        ],
        0.93,
        hair,
        0.9,
        o0,
      );
      if (!ink) {
        sp(
          [
            [-78, 1.3 * k, 11],
            [-45, 1.44 * k, 13],
            [-8, 1.5 * k, 12],
          ],
          0.52,
          hrl,
          0,
          o0,
        );
        sp(
          [
            [-60, 0.9, 50],
            [6, 0.98, 34],
          ],
          0.42,
          hair,
          0,
          o0,
        );
        sp([[33, 2.02 * k, 8]], 0.5, "#f4f1ff", 0.7, o0);
        c.strokeStyle = "#000";
        c.lineWidth = ow * 0.8;
        c.beginPath();
        for (const q of [-22, 18, 52, 84, 164, 190]) {
          const A = ((q - 90) * Math.PI) / 180;
          c.moveTo(Math.cos(A) * R * 0.5 + o0 * R, Math.sin(A) * R * 0.5);
          c.lineTo(Math.cos(A) * R * 0.92 + o0 * R, Math.sin(A) * R * 0.92);
        }
        c.strokeStyle = "#2f2748";
        c.stroke();
      }
    } else {
      sp([...crown, [140, 1.2], [180, 0.7], [220, 1.2]], 0.9, hair, 0.9);
      ear(-1);
      ear(1);
      const f = [
        [-W, -0.3],
        [-W * 0.98, 0.22],
        [-W * 0.8, 0.56],
        [-J * 0.72, 0.92],
        [-0.14, 1.06],
        [0.14, 1.06],
        [J * 0.72, 0.92],
        [W * 0.8, 0.56],
        [W * 0.98, 0.22],
        [W, -0.3],
        [0.5, -0.9],
        [-0.5, -0.9],
      ].map((q) => [q[0] * R, q[1] * R]);
      poly(f, skin, 0.9);
      if (!ink) {
        const e = L(1.28, 0.92),
          glow = pw > 0.55 && !wash.map,
          FL = wash.map ? "#000000" : INK,
          u = (x, y) => [x * R, y * R];
        c.save();
        c.beginPath();
        f.forEach((q, i) => (i ? c.lineTo(...q) : c.moveTo(...q)));
        c.clip();
        poly(
          [
            u(0.52, -0.6),
            u(0.62, 0.18),
            u(0.4, 0.42),
            u(0.5, 0.62),
            u(0.12, 1.2),
            u(1.3, 1.2),
            u(1.3, -0.8),
          ],
          skd,
        );
        poly(
          [
            u(-1.1, -0.9),
            u(-1.1, -0.06),
            u(-0.78, -0.22),
            u(-0.62, 0.02),
            u(-0.36, -0.24),
            u(-0.08, 0.06),
            u(0.2, -0.22),
            u(0.5, 0.0),
            u(0.7, -0.2),
            u(1.1, 0),
            u(1.1, -0.9),
          ],
          skd,
        );
        c.restore();
        const bl = !still && t % 4.4 < 0.1;
        for (const s of [-1, 1]) {
          const X = (q) => s * q * R;
          if (bl) {
            c.beginPath();
            c.moveTo(X(0.14), R * 0.2);
            c.lineTo(X(0.64), R * 0.16);
            c.strokeStyle = FL;
            c.lineWidth = R * 0.08;
            c.stroke();
          } else {
            const y0 = 0.17,
              ht = 0.2 * e;
            c.beginPath();
            c.moveTo(X(0.13), R * (y0 + 0.02));
            c.lineTo(X(0.3), R * (y0 - ht * 0.78));
            c.lineTo(X(0.66), R * (y0 - ht));
            c.lineTo(X(0.6), R * (y0 + ht * 0.5));
            c.lineTo(X(0.28), R * (y0 + ht * 0.62));
            c.closePath();
            c.fillStyle = glow ? rgb(mix(en, "#ffffff", 0.75)) : "#fffdf6";
            c.fill();
            c.save();
            c.clip();
            c.beginPath();
            c.ellipse(
              X(0.4),
              R * (y0 - ht * 0.14),
              R * 0.135 * Math.sqrt(e),
              R * ht * 0.8,
              0,
              0,
              7,
            );
            c.fillStyle = rgb(glow ? en : "#c4581a");
            c.fill();
            c.beginPath();
            c.ellipse(X(0.4), R * (y0 - ht * 0.1), R * 0.065, R * ht * 0.42, 0, 0, 7);
            c.fillStyle = FL;
            c.fill();
            c.beginPath();
            c.arc(X(0.4) - R * 0.05, R * (y0 - ht * 0.44), R * 0.045, 0, 7);
            c.fillStyle = "#fff";
            c.fill();
            c.restore();
            poly(
              [
                [X(0.09), R * (y0 + 0.03)],
                [X(0.27), R * (y0 - ht * 0.9)],
                [X(0.74), R * (y0 - ht * 1.3)],
                [X(0.68), R * (y0 - ht * 0.82)],
                [X(0.3), R * (y0 - ht * 0.6)],
              ],
              FL,
            );
            c.beginPath();
            c.moveTo(X(0.3), R * (y0 + ht * 0.68));
            c.lineTo(X(0.56), R * (y0 + ht * 0.58));
            c.strokeStyle = FL;
            c.lineWidth = R * 0.035;
            c.stroke();
          }
          const by = L(-0.2, -0.12),
            z = L(0.02, 0.0);
          poly(
            [
              [X(0.06), R * (by + 0.06 + z)],
              [X(0.1), R * (by - 0.06)],
              [X(0.7), R * (by - 0.25)],
              [X(0.86), R * (by - 0.16)],
              [X(0.62), R * (by - 0.1)],
            ],
            hair,
          );
        }
        c.strokeStyle = "#4a2320";
        c.lineWidth = R * 0.05;
        c.beginPath();
        c.moveTo(R * 0.02, R * 0.42);
        c.lineTo(R * 0.08, R * 0.54);
        c.lineTo(-R * 0.02, R * 0.57);
        c.stroke();
        if (kid) {
          c.beginPath();
          c.moveTo(-R * 0.34, R * 0.66);
          c.quadraticCurveTo(0, R * 0.76, R * 0.36, R * 0.6);
          c.quadraticCurveTo(R * 0.16, R * 0.98, -R * 0.1, R * 0.92);
          c.closePath();
          fill("#fffdf6", 0.8);
          c.save();
          c.translate(-R * 0.58, R * 0.46);
          c.rotate(-0.35);
          c.fillStyle = "#fff6e2";
          c.fillRect(-R * 0.2, -R * 0.075, R * 0.4, R * 0.15);
          c.strokeStyle = FL;
          c.lineWidth = ow * 0.6;
          c.strokeRect(-R * 0.2, -R * 0.075, R * 0.4, R * 0.15);
          c.restore();
        } else {
          c.strokeStyle = FL;
          c.lineWidth = R * 0.055;
          c.beginPath();
          c.moveTo(-R * 0.2, R * 0.77);
          c.lineTo(R * 0.14, R * 0.77);
          c.lineTo(R * 0.28, R * 0.69);
          c.stroke();
        }
      }
      sp(
        [
          [-104, 1.12],
          [-66, 1.0],
        ],
        0.86,
        hair,
        0,
      );
      const fr = [
        [-0.98, -0.1],
        [-1.0, 0.34],
        [-0.74, -0.2],
        [-0.62, 0.02],
        [-0.42, -0.34],
        [-0.2, 0.12],
        [-0.02, -0.36],
        [0.22, -0.02],
        [0.4, -0.36],
        [0.62, 0.1],
        [0.74, -0.24],
        [1.0, 0.3],
        [1.0, -0.14],
        [0.8, -0.95],
        [0.2, -1.14],
        [-0.4, -1.12],
        [-0.84, -0.86],
      ].map((q, i) => [
        (q[0] + (still || i % 2 == 0 || i > 11 ? 0 : Math.sin(T * 2.6 + i) * 0.02)) * R,
        q[1] * R,
      ]);
      poly(fr, hair, 0.7);
      if (!ink) {
        poly(
          [
            [-0.78, -0.5],
            [-0.7, -0.16],
            [-0.52, -0.52],
            [-0.36, -0.18],
            [-0.2, -0.58],
            [-0.06, -0.44],
            [-0.3, -0.8],
          ].map((q) => [q[0] * R, q[1] * R]),
          hrl,
        );
        poly(
          [
            [-0.1, -0.98],
            [0.12, -1.0],
            [0.3, -0.6],
            [0.24, -0.08],
            [0.08, -0.5],
          ].map((q) => [q[0] * R, q[1] * R]),
          "#f4f1ff",
          0.6,
        );
        sp(
          [
            [-74, 1.34 * k, 8],
            [-42, 1.5 * k, 9],
            [-6, 1.58 * k, 8],
          ],
          0.98,
          hrl,
          0,
        );
        sp([[32, 2.0 * k, 7]], 0.96, "#f4f1ff", 0.6);
      }
    }
    c.restore();
  };
  parts.sort((a, b) => b[0] - a[0]);
  const run = () => {
    if (front) {
      parts.forEach((p) => p[1]());
      head();
      nk();
    } else {
      parts.forEach((p) => p[1]());
      head();
      nk();
    }
  };
  run();
  ink = 0;
  run();
}

/* ---------- energy, drawn on twos like hand animation: a new drawing every 1/12 second ---------- */
const beat = () => (still ? 7 : Math.floor(t * 12));
function aura(c, h, w, col, p, sd = 0) {
  if (p < 0.03) return;
  const B = beat(),
    n = 13;
  c.save();
  if (sd >= 0) {
    c.globalCompositeOperation = "lighter";
    const gl = c.createRadialGradient(0, -h * 0.5, h * 0.1, 0, -h * 0.5, h * 1.05);
    gl.addColorStop(0, rgb(col, 0.5 * p));
    gl.addColorStop(0.5, rgb(col, 0.16 * p));
    gl.addColorStop(1, rgb(col, 0));
    c.fillStyle = gl;
    c.fillRect(-h * 1.1, -h * 1.6, h * 2.2, h * 2.2);
    c.globalCompositeOperation = "source-over";
  }
  /* three flat flames, one inside the other: deep, bright, pale */
  [
    [1, rgb(mix(col, "#120726", 0.25), 0.5), 1],
    [0.76, rgb(col, 0.62), 5],
    [0.5, rgb(mix(col, "#ffffff", 0.62), 0.6), 9],
  ].forEach(([k, f, s]) => {
    const W = w * (0.7 + 0.45 * p) * k,
      H = h * (0.86 + 0.3 * p) * (0.62 + 0.38 * k),
      pt = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n,
        a = Math.PI * (1 - u),
        rr = rnd(B * 3.1 + i * 7 + s + sd),
        e = Math.sin(a) ** 0.8,
        x = Math.cos(a) * W * (0.62 + 0.5 * Math.sin(Math.min(1, e * 1.3) * 2.2)),
        y = -H * e;
      pt.push([x, y, (i % 2 ? 0.1 + rr * 0.26 : 0.02) * h * (0.35 + e) * (0.5 + 0.7 * p), rr]);
    }
    c.beginPath();
    c.moveTo(-W * 0.3, h * 0.03);
    pt.forEach(([x, y, up, rr], i) => {
      const nx = pt[i + 1] || pt[i];
      c.quadraticCurveTo(x * 1.1, y - up * 0.1, x * 0.94 + (rr - 0.5) * w * 0.12, y - up);
      c.quadraticCurveTo(x * 0.92, y - up * 0.2, ((x + nx[0]) / 2) * 0.96, (y + nx[1]) / 2);
    });
    c.lineTo(W * 0.3, h * 0.03);
    c.closePath();
    c.fillStyle = f;
    c.fill();
  });
  for (let i = 0; i < 9 * p; i++) {
    const r = rnd(i * 3 + sd),
      k = still ? r : (t * (0.5 + r * 0.5) + r) % 1,
      x = (rnd(i + sd) - 0.5) * w * 2.2,
      y = -k * h * 1.5;
    c.fillStyle = rgb(mix(col, "#ffffff", 0.5), (1 - k) * 0.9 * p);
    c.beginPath();
    c.moveTo(x, y - h * 0.05);
    c.lineTo(x + h * 0.008, y);
    c.lineTo(x, y + h * 0.03);
    c.lineTo(x - h * 0.008, y);
    c.fill();
  }
  c.restore();
}
/* a fork of lightning from a to b */
function bolt(c, x1, y1, x2, y2, col, lw, sd, br = 1) {
  const n = 7,
    p = [[x1, y1]],
    l = Math.hypot(x2 - x1, y2 - y1);
  for (let i = 1; i < n; i++) {
    const k = i / n,
      o = (rnd(sd + i * 5) - 0.5) * l * 0.34;
    p.push([mixn(x1, x2, k) - ((y2 - y1) / l) * o, mixn(y1, y2, k) + ((x2 - x1) / l) * o]);
  }
  p.push([x2, y2]);
  c.lineJoin = "miter";
  c.lineCap = "butt";
  for (const [w, f] of [
    [lw * 3.4, rgb(col, 0.34)],
    [lw * 1.7, rgb(col)],
    [lw * 0.7, "#ffffff"],
  ]) {
    c.beginPath();
    p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])));
    c.strokeStyle = f;
    c.lineWidth = w;
    c.stroke();
  }
  if (br) {
    const q = p[3],
      a = Math.atan2(y2 - y1, x2 - x1) + (rnd(sd + 50) > 0.5 ? 0.7 : -0.7);
    bolt(
      c,
      q[0],
      q[1],
      q[0] + Math.cos(a) * l * 0.4,
      q[1] + Math.sin(a) * l * 0.4,
      col,
      lw * 0.65,
      sd + 9,
      0,
    );
  }
}

/* ---------- the ball: a toy that learns, now with a charge in it ---------- */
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
function drawBall(c, sx, sy, r, st, dpr = D, en = "#ff5a3c") {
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
      const li = x * L[0] + y * L[1] + z * L[2],
        s =
          0.3 +
          0.42 * clamp(((li - 0.02) / aa) * 0.5 + 0.5) +
          0.4 * clamp(((li - 0.58) / aa) * 0.5 + 0.5),
        sp =
          clamp(((x * hv[0] + y * hv[1] + z * hv[2] - 0.965) / aa) * 3) *
          255 *
          (1 - clamp((l - 0.9) / aa)),
        gl = st > 1 ? cr * 70 : 0,
        k = (j * n + i) * 4;
      d[k] = P * s + sp + gl;
      d[k + 1] = G * s + sp + gl;
      d[k + 2] = B * s + sp + gl * 0.8;
      if (wash.map) {
        const v = Math.max(
          cr * 255 * (0.55 + 0.45 * s),
          sp,
          ink * 120,
          255 * clamp((l - 0.9) / aa),
        );
        d[k] = 6 + v * 0.976;
        d[k + 1] = 10 + v * 0.96;
        d[k + 2] = 34 + v * 0.867;
      } else if (l > 0.925) {
        const q = 1 - clamp((l - 0.925) / aa);
        d[k] *= q;
        d[k + 1] *= q;
        d[k + 2] *= q;
      }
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
      c.strokeStyle = "#ffffff";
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
  {
    const p = [0.3, 0.5, 0.7, 0.85, 1][st],
      B = beat();
    c.save();
    c.globalCompositeOperation = "lighter";
    const h = c.createRadialGradient(sx, sy, r * 0.7, sx, sy, r * 2.7);
    h.addColorStop(0, rgb(en, 0.55 * p));
    h.addColorStop(1, rgb(en, 0));
    c.fillStyle = h;
    c.fillRect(sx - r * 2.8, sy - r * 2.8, r * 5.6, r * 5.6);
    /* a crown of short flames that changes shape on every drawing */
    c.beginPath();
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * 6.283,
        q = r * (1.12 + (0.14 + rnd(B * 2.3 + i * 3) * 0.5) * p),
        b = a + 0.175;
      c.lineTo(sx + Math.cos(a) * q, sy + Math.sin(a) * q - (q - r) * 0.9);
      c.lineTo(sx + Math.cos(b) * r * 1.04, sy + Math.sin(b) * r * 1.04);
    }
    c.closePath();
    c.fillStyle = rgb(en, 0.5);
    c.fill();
    c.restore();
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
  if (st > 0) {
    const B = beat();
    for (let i = 0; i < Math.min(st, 3); i++)
      if (rnd(B * 1.7 + i * 11) > 0.42) {
        const a = rnd(B + i * 5) * 6.283,
          b = a + 0.9 + rnd(B + i) * 1.3;
        bolt(
          c,
          sx + Math.cos(a) * r * 0.95,
          sy + Math.sin(a) * r * 0.95,
          sx + Math.cos(b) * r * 1.75,
          sy + Math.sin(b) * r * 1.5,
          en,
          r * 0.05,
          B * 7 + i,
          0,
        );
      }
  }
}
const ballStage = (i) => (i < 2 ? 0 : i < 5 ? 1 : i < 8 ? 2 : i < 11 ? 3 : 4);
