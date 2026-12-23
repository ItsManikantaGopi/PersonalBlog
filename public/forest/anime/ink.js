/* V4: the night episode. White ink on black paper, and only three things carry colour:
   shadows are deep blue, power glows in each tower's own colour, and icons keep theirs.
   Loaded before forest.js. */
const NIGHT = (() => {
  /* from night black, through blue shadow, to white ink */
  const RAMP = ["#02030a", "#0f1a4e", "#3a50a6", "#aebbe8", "#ffffff"].map(arr),
    G = (v) => {
      v = clamp(v, 0, 1) * 4;
      const i = Math.min(3, Math.floor(v));
      return (
        "#" +
        mix(RAMP[i], RAMP[i + 1], v - i)
          .map((q) => Math.round(q).toString(16).padStart(2, "0"))
          .join("")
      );
    };
  INK = "#ffffff";
  const sky = (at, mid, low, sx, sy, sr, star) => ({
    at,
    top: "#010208",
    mid,
    low,
    fog: "#040718",
    grass: "#04071a",
    lit: "#22357e",
    deep: "#02030a",
    path: "#0c1438",
    pathd: "#050920",
    cloud: "#050a22",
    cloudd: "#40589f",
    hill: "#050920",
    sun: "#ffffff",
    sx,
    sy,
    sr,
    ray: 0.06,
    star,
    amb: "#ffffff",
    ak: 0,
  });
  /* the sky drifts from blue to teal to violet and home again, always dark */
  DAY.splice(
    0,
    DAY.length,
    sky(0, "#070d30", "#1c2f7a", 0.6, 0.84, 104, 0.8),
    sky(2.6, "#060f34", "#1a3a80", 0.74, 0.26, 40, 0.85),
    sky(5.6, "#04142e", "#12486c", 0.66, 0.4, 52, 0.9),
    sky(8, "#0e0b34", "#35277c", 0.62, 0.78, 128, 0.85),
    sky(9.7, "#140a30", "#4a2470", 0.52, 0.72, 190, 0.9),
    sky(11, "#0a0b34", "#2c2f86", 0.66, 0.44, 74, 1),
    sky(12.6, "#050d2e", "#16367a", 0.66, 0.5, 150, 1),
  );
  /* leaves are only drawn where the light touches them */
  const lit = ["#dfe6ff", "#ffffff"],
    leaf = {
      blossom: ["#0b0820", "#1c1450", "#41308e"],
      spring: ["#050b20", "#0c2150", "#1d4a86"],
      summer: ["#04081c", "#0a1a4a", "#17357c"],
      teal: ["#030a1c", "#082348", "#125070"],
      gold: ["#0a0920", "#1a1a50", "#36398c"],
      maple: ["#0c0720", "#24124e", "#4f2a80"],
      plum: ["#080620", "#17104e", "#352886"],
      night: ["#03071a", "#081844", "#142f72"],
    };
  for (const n in leaf) LEAF[n] = [...leaf[n], ...lit];
  WOOD.splice(0, 3, "#000000", G(0.05), G(0.7));
  const map = {
    "#c98a5c": 1,
    "#7f4838": 0.72,
    "#4a2320": 0,
    "#17121f": 0,
    "#51458c": 0.3,
    "#2f2748": 0.4,
    "#c4581a": 0,
    "#f4f1ff": 1 /* face and hair */,
    "#ee1f3c": 1,
    "#960d2d": 0.5,
    "#ff6a62": 1,
    "#6a0a26": 0.3 /* scarf */,
    "#f3ecdc": 1,
    "#a294b0": 0.45,
    "#3b56a8": 0.06,
    "#22306b": 0,
    "#6d8be0": 0.55,
    "#d81c36": 0,
    "#ff6a5a": 0.7,
    "#262138": 0.05,
    "#110e1c": 0,
    "#4a4370": 0.3,
    "#322d4c": 0.05,
    "#171426": 0,
    "#565080": 0.32,
    "#1a1626": 0,
    "#d8d0c4": 1,
    "#8a7f92": 0.45,
    "#5a5066": 0.2,
    "#f1ead8": 1,
    "#a79bb0": 0.5,
    "#2c2850": 0,
    "#15122c": 0,
    "#6a62b0": 0.85,
    "#b8b2dc": 0.5,
    "#5c3048": 0,
    "#2c1630": 0,
    "#c8764e": 0.85,
    "#f6f2ff": 1,
    "#a394d8": 0.5,
    "#d8ccf4": 0.8,
    "#ee1f3d": 0,
    "#221d3e": 0,
    "#5a52a0": 0.7,
    "#0c0a18": 0 /* beasts */,
    "#5a3344": 0,
    "#2a1730": 0,
    "#c07a5a": 0.8,
    "#1c0f28": 0,
    "#1d1836": 0,
    "#3c3560": 0.03,
    "#8478ae": 0.16,
    "#d0c0e4": 0.85,
    "#322b56": 0,
    "#17122e": 0,
    "#a498cc": 0.9,
    "#5b5480": 0.06,
    "#2c2748": 0.3,
    "#9a92c0": 0.5,
    "#33206a": 0,
    "#7a3fb0": 0.05,
    "#ff9ad0": 0.8,
    "#0f0a20": 0,
    "#4d9a52": 0.3,
    "#8cc653": 0.8,
    "#357a50": 0.12,
    "#ff2440": 1,
    "#a80c34": 0.6,
  };
  wash.map = (v) => {
    if (v in map) return G(map[v]);
    const [r, g, b] = arr(v);
    return G((r * 0.3 + g * 0.59 + b * 0.11) / 255);
  };
  wash.L = light(0);
  /* logos keep their colours, lifted a little for the dark; black or white marks swap so they still read */
  const plate = (m) => {
    const c = cnv(m.naturalWidth || 96, m.naturalHeight || 96),
      x = c.getContext("2d");
    x.drawImage(m, 0, 0, c.width, c.height);
    const d = x.getImageData(0, 0, c.width, c.height),
      p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      const l = (p[i] * 0.3 + p[i + 1] * 0.59 + p[i + 2] * 0.11) / 255,
        sat = (Math.max(p[i], p[i + 1], p[i + 2]) - Math.min(p[i], p[i + 1], p[i + 2])) / 255;
      if (sat < 0.16) {
        const v = 255 * (1 - l);
        p[i] = p[i + 1] = p[i + 2] = l > 0.9 ? 6 : Math.max(v, 150);
      } else {
        const k = clamp((0.6 - l) * 1.15);
        for (let q = 0; q < 3; q++) p[i + q] = mixn(p[i + q], 255, k);
      }
    }
    x.putImageData(d, 0, 0);
    return c.toDataURL();
  };
  return {
    plate,
    style: { roof: "#070c28", lit: "#ffffff", wall: "#03050f", side: "#0b1238", trim: "#1a2866" },
    rooms: ["#22337c", "#1b2a68", "#263a8a", "#182560", "#202f74", "#1d2d6e"],
    blades: ["#02030a", "#142057", "#3a50a6", "#d3dcfa", "#ffffff"],
  };
})();
