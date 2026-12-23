/* V4: white ink on black paper. Same walk, same fighter, no colour at all.
   Loaded before forest.js. Anything that was an ink line turns white, anything that
   was a body of colour turns black, and light is left as white strokes. */
const NIGHT = (() => {
  const G = (v) =>
    "#" +
    Math.round(clamp(v, 0, 1) * 255)
      .toString(16)
      .padStart(2, "0")
      .repeat(3);
  INK = "#ffffff";
  const sky = (at, low, cloudd, hill, sx, sy, sr, star) => ({
    at,
    top: "#000000",
    mid: "#000000",
    low: G(low),
    fog: "#000000",
    grass: G(0.02),
    lit: G(0.42),
    deep: "#000000",
    path: G(0.07),
    pathd: G(0.02),
    cloud: "#000000",
    cloudd: G(cloudd),
    hill: G(hill),
    sun: "#ffffff",
    sx,
    sy,
    sr,
    ray: 0.05,
    star,
    amb: "#ffffff",
    ak: 0,
  });
  DAY.splice(
    0,
    DAY.length,
    sky(0, 0.1, 0.7, 0.02, 0.6, 0.84, 104, 0.7),
    sky(2.6, 0.06, 0.7, 0.02, 0.74, 0.26, 40, 0.8),
    sky(5.6, 0.08, 0.75, 0.02, 0.66, 0.4, 52, 0.9),
    sky(8, 0.14, 0.75, 0.02, 0.62, 0.78, 128, 0.8),
    sky(9.7, 0.12, 0.7, 0.02, 0.52, 0.72, 190, 0.9),
    sky(11, 0.08, 0.65, 0.02, 0.66, 0.44, 74, 1),
    sky(12.6, 0.1, 0.65, 0.02, 0.66, 0.5, 150, 1),
  );
  /* leaves are only drawn where the light touches them */
  const leaf = {
    blossom: [0, 0, 0.2, 0.86, 1],
    spring: [0, 0, 0.12, 0.7, 1],
    summer: [0, 0, 0.05, 0.56, 1],
    teal: [0, 0, 0.07, 0.6, 1],
    gold: [0, 0, 0.16, 0.8, 1],
    maple: [0, 0, 0.1, 0.7, 1],
    plum: [0, 0, 0.04, 0.5, 1],
    night: [0, 0, 0.03, 0.46, 0.95],
  };
  for (const n in leaf) LEAF[n] = leaf[n].map(G);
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
  /* logos: coloured parts become white, white parts become black, so each mark still reads */
  const plate = (m) => {
    const c = cnv(m.naturalWidth || 96, m.naturalHeight || 96),
      x = c.getContext("2d");
    x.drawImage(m, 0, 0, c.width, c.height);
    const d = x.getImageData(0, 0, c.width, c.height);
    for (let i = 0; i < d.data.length; i += 4) {
      const l = (d.data[i] * 0.3 + d.data[i + 1] * 0.59 + d.data[i + 2] * 0.11) / 255,
        v = l > 0.93 ? 0 : 255 * mixn(1, 0.62, (l - 0.35) / 0.55);
      d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
    }
    x.putImageData(d, 0, 0);
    return c.toDataURL();
  };
  return {
    map: wash.map,
    plate,
    style: {
      en: "#ffffff",
      roof: "#050505",
      dark: "#3c3c3c",
      lit: "#ffffff",
      wall: "#000000",
      side: "#000000",
      trim: "#262626",
    },
    rooms: ["#5a5a5a", "#3a3a3a", "#4a4a4a", "#2e2e2e", "#525252", "#404040"],
    blades: ["#000000", "#3a3a3a", "#8a8a8a", "#d8d8d8", "#ffffff"],
  };
})();
