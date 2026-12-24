/* V5: the ride in real 3D. The story, the pace and the controls are in story.js.
   Models by Quaternius (CC0), rendered with three.js (MIT). */
import * as T from "three";
import { GLTFLoader } from "./three/GLTFLoader.js";
import { MeshoptDecoder } from "./three/meshopt_decoder.module.js";

const phone = Math.min(innerWidth, innerHeight) < 600 || navigator.maxTouchPoints > 1;
const canvas = $("c");
let R;
try {
  R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
} catch {
  $("load").innerHTML =
    'This version needs 3D graphics, which this browser has turned off. <a href="/v6" style="pointer-events:auto">Open the drawn version</a>';
  throw new Error("no WebGL");
}
R.shadowMap.enabled = true;
R.shadowMap.type = T.PCFSoftShadowMap;
R.toneMapping = T.ACESFilmicToneMapping;
R.toneMappingExposure = 1.08;

const V3 = T.Vector3,
  C = (h) => new T.Color(h);
const scene = new T.Scene(),
  cam = new T.PerspectiveCamera(50, 1, 0.1, 2600);
scene.fog = new T.Fog(0xffffff, 40, 420);

/* ---------- the day ---------- */
const DAY = [
  {
    u: 0,
    top: "#3f78c8",
    hor: "#ffd2a4",
    sun: "#ffd0a0",
    I: 2.7,
    sky: "#cfd8ff",
    gnd: "#7f7a55",
    H: 1.7,
    fog: "#f1cfb4",
    far: 330,
    dir: [0.75, 0.42, -0.3],
    grass: "#9fb63e",
    glow: 0.7,
  },
  {
    u: 3,
    top: "#1f6fe0",
    hor: "#cdeaff",
    sun: "#fff1d6",
    I: 3.4,
    sky: "#d5e8ff",
    gnd: "#8d8f55",
    H: 1.6,
    fog: "#bfdcf0",
    far: 480,
    dir: [0.62, 0.8, -0.42],
    grass: "#86bd32",
    glow: 0.25,
  },
  {
    u: 6.4,
    top: "#1c6be0",
    hor: "#d9f0ff",
    sun: "#fff6e2",
    I: 3.6,
    sky: "#dcecff",
    gnd: "#8d8f55",
    H: 1.6,
    fog: "#c4e0f0",
    far: 520,
    dir: [0.35, 0.95, -0.35],
    grass: "#7fbf31",
    glow: 0.2,
  },
  {
    u: 8.3,
    top: "#2f74cf",
    hor: "#ffe3a3",
    sun: "#ffd88a",
    I: 3.5,
    sky: "#ffe9c4",
    gnd: "#94854b",
    H: 1.6,
    fog: "#f3dcab",
    far: 430,
    dir: [-0.55, 0.5, 0.35],
    grass: "#b5bd36",
    glow: 0.7,
  },
  {
    u: 10.2,
    top: "#4a55b8",
    hor: "#ffa45c",
    sun: "#ffab5a",
    I: 3.3,
    sky: "#ffc7a8",
    gnd: "#8a5f52",
    H: 1.65,
    fog: "#f3ab7c",
    far: 380,
    dir: [-0.42, 0.27, 0.86],
    grass: "#c79c38",
    glow: 1,
  },
  {
    u: 12,
    top: "#33318a",
    hor: "#ff6f62",
    sun: "#ff8757",
    I: 2.7,
    sky: "#e9a3c8",
    gnd: "#6b4761",
    H: 1.65,
    fog: "#c97a8c",
    far: 350,
    dir: [-0.3, 0.14, 0.95],
    grass: "#a37a4a",
    glow: 1,
  },
  {
    u: 13,
    top: "#141a55",
    hor: "#8a5aa0",
    sun: "#9fb4ff",
    I: 1.3,
    sky: "#8d95e0",
    gnd: "#4c3c5c",
    H: 1.5,
    fog: "#584a86",
    far: 300,
    dir: [0.5, 0.6, -0.4],
    grass: "#5d6a62",
    glow: 0.35,
  },
].map((d) => ({
  ...d,
  top: C(d.top),
  hor: C(d.hor),
  sun: C(d.sun),
  sky: C(d.sky),
  gnd: C(d.gnd),
  fog: C(d.fog),
  grass: C(d.grass),
  dir: new V3(...d.dir).normalize(),
}));
const now = {
  top: C(0),
  hor: C(0),
  sun: C(0),
  sky: C(0),
  gnd: C(0),
  fog: C(0),
  grass: C(0),
  dir: new V3(),
  I: 1,
  H: 1,
  far: 400,
  glow: 0,
};
function daylight(u) {
  let i = 0;
  while (i < DAY.length - 2 && DAY[i + 1].u < u) i++;
  const a = DAY[i],
    b = DAY[i + 1],
    k = ease((u - a.u) / (b.u - a.u));
  for (const c of ["top", "hor", "sun", "sky", "gnd", "fog", "grass"])
    now[c].lerpColors(a[c], b[c], k);
  for (const c of ["I", "H", "far", "glow"]) now[c] = lerp(a[c], b[c], k);
  now.dir.lerpVectors(a.dir, b.dir, k).normalize();
}
const hemi = new T.HemisphereLight(0xffffff, 0x888866, 1),
  sun = new T.DirectionalLight(0xffffff, 3);
sun.castShadow = true;
sun.shadow.mapSize.set(phone ? 1024 : 2048, phone ? 1024 : 2048);
Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 90 });
sun.shadow.bias = -0.0006;
sun.shadow.normalBias = 0.03;
scene.add(hemi, sun, sun.target);

/* shared by the hand-written shaders */
const U = {
  time: { value: 0 },
  sunDir: { value: now.dir },
  sunCol: { value: C(0) },
  amb: { value: C(0) },
  fogCol: { value: now.fog },
  fogNear: { value: 30 },
  fogFar: { value: 400 },
  hor: { value: now.hor },
  top: { value: now.top },
  grass: { value: now.grass },
  glow: { value: 0 },
  eye: { value: new V3() },
  rider: { value: new V3() },
};

/* ---------- the land ---------- */
const cx = (z) => 9 * Math.sin(z / 61) + 4 * Math.sin(z / 27 + 1);
const slope = (z) => (9 / 61) * Math.cos(z / 61) + (4 / 27) * Math.cos(z / 27 + 1);
const noise = (x, y) => {
  const i = Math.floor(x),
    j = Math.floor(y),
    f = ease(x - i),
    g = ease(y - j),
    h = (a, b) => rnd(a * 57.3 + b * 131.7);
  return (
    (h(i, j) * (1 - f) + h(i + 1, j) * f) * (1 - g) +
    (h(i, j + 1) * (1 - f) + h(i + 1, j + 1) * f) * g
  );
};
const fbm = (x, y) =>
  noise(x, y) * 0.55 + noise(x * 2.1 + 9, y * 2.1) * 0.28 + noise(x * 4.3, y * 4.3 + 5) * 0.17;
const WATER = -10;
const smooth = (a, b, v) => ease((v - a) / (b - a));
function H(x, z) {
  const q = x - cx(z),
    y0 = 1.5 * Math.sin(z / 47) + 0.6 * Math.sin(z / 19);
  let y = y0;
  if (q > 2.4)
    y +=
      (q - 2.4) * 0.05 +
      smooth(4, 60, q) * 26 * fbm(x / 48, z / 48 + 3) +
      smooth(60, 230, q) * 58 * fbm(x / 95 + 4, z / 95) +
      smooth(3, 9, q) * 0.7 * (noise(x / 3.5, z / 3.5) - 0.4);
  if (q < -3) {
    const w = 46 + 9 * Math.sin(z / 38);
    const drop = smooth(5, w - 13, -q);
    y =
      lerp(y0 + 0.5 * (noise(x / 3, z / 3) - 0.5) * smooth(3, 7, -q), WATER - 1.6, drop) +
      (1 - Math.abs(drop * 2 - 1)) * 3.2 * (fbm(x / 9, z / 9) - 0.45);
    y +=
      smooth(w + 13, w + 40, -q) * 14 * (0.35 + fbm(x / 40, z / 40)) +
      smooth(w + 40, 230, -q) * 66 * fbm(x / 90, z / 90 + 7);
  }
  return y;
}
const Z0 = -70,
  Z1 = 780;
const QS = [
  -260, -215, -175, -145, -120, -100, -86, -76, -69, -63, -58, -53, -48, -43, -38, -34, -30, -26,
  -22, -18.5, -15, -12, -9.5, -7.5, -6, -4.6, -3.4, -2.4, -1.5, -0.7, 0, 0.7, 1.5, 2.4, 3.4, 4.6, 6,
  7.5, 9.5, 12, 15, 19, 24, 30, 38, 48, 60, 76, 96, 122, 155, 200, 260,
];
const noiseTex = (() => {
  const n = 128,
    d = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) {
    const x = (i % n) / n,
      y = Math.floor(i / n) / n;
    let v = 0;
    for (const [f, a] of [
      [4, 0.4],
      [9, 0.3],
      [21, 0.3],
    ]) {
      const X = x * f,
        Y = y * f,
        i0 = Math.floor(X),
        j0 = Math.floor(Y),
        p = ease(X - i0),
        q = ease(Y - j0),
        h = (a, b) => rnd((a % f) * 31.7 + (b % f) * 77.1 + f);
      v +=
        a *
        ((h(i0, j0) * (1 - p) + h(i0 + 1, j0) * p) * (1 - q) +
          (h(i0, j0 + 1) * (1 - p) + h(i0 + 1, j0 + 1) * p) * q);
    }
    d.set([v * 255, rnd(i) * 255, 0, 255], i * 4);
  }
  const t = new T.DataTexture(d, n, n);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.magFilter = T.LinearFilter;
  t.minFilter = T.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
})();
{
  const rows = Math.round((Z1 - Z0) / 3) + 1,
    n = QS.length,
    pos = [],
    qa = [],
    idx = [];
  for (let r = 0; r < rows; r++)
    for (const q of QS) {
      const z = Z0 + r * 3,
        x = cx(z) + q;
      pos.push(x, H(x, z), z);
      qa.push(q);
    }
  for (let r = 0; r < rows - 1; r++)
    for (let c = 0; c < n - 1; c++) {
      const a = r * n + c;
      idx.push(a, a + n, a + 1, a + 1, a + n, a + n + 1);
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("q", new T.Float32BufferAttribute(qa, 1));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = new T.MeshLambertMaterial({ color: 0xffffff });
  m.onBeforeCompile = (s) => {
    s.uniforms.nz = { value: noiseTex };
    s.uniforms.grass = U.grass;
    s.vertexShader = s.vertexShader
      .replace(
        "#include <common>",
        "#include <common>\nattribute float q; varying float vq; varying vec3 vw; varying float vn;",
      )
      .replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvq = q; vw = position; vn = normal.y;",
      );
    s.fragmentShader = s.fragmentShader
      .replace(
        "#include <common>",
        "#include <common>\nvarying float vq; varying vec3 vw; varying float vn; uniform sampler2D nz; uniform vec3 grass;",
      )
      .replace(
        "#include <color_fragment>",
        `float a = texture2D(nz, vw.xz / 9.).r, b = texture2D(nz, vw.xz / 47.).r, f = texture2D(nz, vw.xz / 2.3).r;
      vec3 g1 = grass * mix(.5, 1.12, smoothstep(.3, .7, b * .6 + a * .4));
      g1 = mix(g1, grass * vec3(.42, .62, .5), smoothstep(26., 70., abs(vq)) * .75);
      vec3 rock = mix(vec3(.34, .25, .2), vec3(.62, .47, .36), smoothstep(.25, .75, a));
      vec3 c = mix(rock, g1, smoothstep(.66, .84, vn + (a - .5) * .22));
      float shore = 1. - smoothstep(${(WATER + 0.7).toFixed(2)}, ${(WATER + 2.6).toFixed(2)}, vw.y + a * 1.2);
      c = mix(c, mix(vec3(.52, .4, .27), vec3(.8, .68, .48), f), shore);
      float t = smoothstep(1.75, 1.15, abs(vq) + (a - .5) * 1.1 + (f - .5) * .35);
      vec3 dirt = mix(vec3(.36, .2, .11), vec3(.66, .43, .25), f * .65 + a * .35);
      dirt *= 1. - .22 * smoothstep(.2, .0, abs(abs(vq) - .55));
      c = mix(c, dirt, t);
      diffuseColor.rgb = c;`,
      );
  };
  const land = new T.Mesh(g, m);
  land.receiveShadow = true;
  land.frustumCulled = false;
  scene.add(land);
}
const FOG_V = "varying float fd;",
  FOG_F =
    "uniform vec3 fogCol; uniform float fogNear, fogFar; varying float fd; vec3 fogged(vec3 c){ return mix(c, fogCol, smoothstep(fogNear, fogFar, fd)); }",
  OUT = "\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n";

/* the river */
{
  const pos = [],
    idx = [];
  let r = 0;
  for (let z = Z0; z <= Z1; z += 6, r++) {
    for (const q of [-80, -64, -52, -42, -30, -22]) pos.push(cx(z) + q, WATER, z);
    if (r)
      for (let c = 0; c < 5; c++) {
        const a = (r - 1) * 6 + c;
        idx.push(a, a + 6, a + 1, a + 1, a + 6, a + 7);
      }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  const m = new T.ShaderMaterial({
    uniforms: { ...U, nz: { value: noiseTex } },
    vertexShader: `varying vec3 w; ${FOG_V} void main(){ w = position; vec4 m = viewMatrix * vec4(position, 1.); fd = -m.z; gl_Position = projectionMatrix * m; }`,
    fragmentShader: `varying vec3 w; uniform sampler2D nz; uniform float time; uniform vec3 eye, hor, top, sunCol, sunDir; ${FOG_F}
    void main(){ vec2 p = w.xz; float a = texture2D(nz, p / 13. + vec2(.004, -.035) * time).r, b = texture2D(nz, p / vec2(5., 11.) + vec2(-.01, -.06) * time).r;
      vec3 v = normalize(eye - w), n = normalize(vec3((a - .5) * .5, 1., (b - .5) * .5)); float fr = pow(1. - max(dot(v, n), 0.), 3.);
      vec3 c = mix(vec3(.02, .2, .28), vec3(.07, .42, .47), smoothstep(.3, .7, a)); c = mix(c, mix(hor, top, .55) * .95, .25 + .6 * fr);
      float sp = pow(max(dot(reflect(-v, n), sunDir), 0.), 60.); c += sunCol * sp * .5; c = mix(c, vec3(.95), smoothstep(.73, .8, a * .5 + b * .55) * .6);
      gl_FragColor = vec4(fogged(c), 1.);${OUT} }`,
  });
  const w = new T.Mesh(g, m);
  w.frustumCulled = false;
  scene.add(w);
}

/* the sky, with a sun that sets */
const sky = new T.Mesh(
  new T.SphereGeometry(2000, 32, 20),
  new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: { ...U, nz: { value: noiseTex }, night: { value: 0 } },
    vertexShader:
      "varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); }",
    fragmentShader: `varying vec3 d; uniform vec3 top, hor, sunCol, sunDir, fogCol; uniform float glow, time, night; uniform sampler2D nz;
    void main(){ vec3 n = normalize(d); float h = max(n.y, 0.); vec3 c = mix(hor, top, pow(smoothstep(0., .62, h), .72)); c = mix(fogCol, c, smoothstep(-.02, .09, n.y));
      float s = max(dot(n, sunDir), 0.); c += sunCol * (pow(s, 7.) * .13 * glow + pow(s, 60.) * .32 * glow); c = mix(c, vec3(1.6, 1.45, 1.2) * mix(sunCol / max(sunCol.r, .01), vec3(1.), .5), smoothstep(.9988, .9992, s) * (1. - night * .3));
      vec2 p = n.xz / (n.y + .22); float w = texture2D(nz, p * vec2(.22, .6) + time * .0012).r * .6 + texture2D(nz, p * vec2(.6, 1.7) - time * .001).r * .4; c = mix(c, mix(hor, vec3(1.), .55), smoothstep(.56, .8, w) * .42 * smoothstep(.1, .4, n.y));
      float st = texture2D(nz, vec2(atan(n.x, n.z) * 1.9, n.y * 2.7)).g; c += night * step(.9965, st) * smoothstep(.12, .4, n.y);
      gl_FragColor = vec4(c, 1.);${OUT} }`,
  }),
);
sky.frustumCulled = false;
sky.renderOrder = -10;
scene.add(sky);

/* mountains, too far away to reach */
const range = new T.Group();
scene.add(range);
{
  const mat = new T.ShaderMaterial({
    uniforms: { ...U, haze: { value: 0 } },
    vertexShader:
      "attribute vec3 col; attribute float hz; varying vec3 c; varying vec3 n; varying float z, y; void main(){ c = col; n = normal; z = hz; y = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `varying vec3 c, n; varying float z, y; uniform vec3 sunDir, sunCol, amb, fogCol, hor, top; void main(){ float l = dot(normalize(n), normalize(sunDir + vec3(0., .25, -.15))); vec3 k = c * (amb * .62 + sunCol * .4 * smoothstep(-.05, .6, l)); vec3 a = mix(fogCol, mix(hor, top, .5), smoothstep(0., 260., y)); gl_FragColor = vec4(mix(k, a, clamp(z + .55 * (1. - smoothstep(-20., 95., y)), 0., 1.)), 1.);${OUT} }`,
  });
  const ridge = (seed, dist, w, deep, tall, hz, turn) => {
    const nx = 90,
      nz = 22,
      P = [],
      col = [],
      A = [],
      snow = C("#f6f8ff"),
      rock = C("#6d6a86"),
      rock2 = C("#8d7f8c"),
      wood = C("#2f5a49");
    const hgt = (i, j) => {
      const x = i / nx,
        y = j / nz,
        e = Math.sin(Math.PI * Math.min(1, y * 1.05)) ** 0.8;
      const r = 1 - Math.abs(2 * fbm(x * 9 + seed, y * 2.4 + seed) - 1),
        r2 = 1 - Math.abs(2 * noise(x * 26 + seed, y * 6) - 1);
      return (
        tall *
        e *
        (0.22 + 0.95 * r ** 1.8 * (0.55 + 0.6 * noise(x * 4 + seed * 3, 1)) + 0.16 * r2) *
        (0.35 + 0.65 * Math.sin(Math.PI * clamp(x * 0.96 + 0.02)) ** 0.5)
      );
    };
    const v = (i, j) =>
      new V3(
        (i / nx - 0.5) * w + (rnd(i * 7 + j * 13 + seed) - 0.5) * 9,
        hgt(i, j) - 24,
        (j / nz) * deep + (rnd(i * 3 + j * 17 + seed) - 0.5) * 9,
      );
    const G = [];
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) G[i * (nz + 1) + j] = v(i, j);
    const at = (i, j) => G[i * (nz + 1) + j];
    const tri = (a, b, c, s) => {
      const n = b.clone().sub(a).cross(c.clone().sub(a)).normalize(),
        y = (a.y + b.y + c.y) / 3,
        k = C(0);
      const line = tall * (0.46 + 0.14 * rnd(s)) - 24;
      if (y > line && n.y > 0.32) k.copy(snow);
      else if (y < tall * 0.17 - 24 + 14 * rnd(s + 5))
        k.copy(wood).multiplyScalar(0.8 + 0.4 * rnd(s + 1));
      else k.lerpColors(rock, rock2, rnd(s + 2));
      for (const p of [a, b, c]) {
        P.push(p.x, p.y, p.z);
        col.push(k.r, k.g, k.b);
        A.push(hz);
      }
    };
    for (let i = 0; i < nx; i++)
      for (let j = 0; j < nz; j++) {
        const s = i * 31 + j * 7 + seed;
        tri(at(i, j), at(i, j + 1), at(i + 1, j), s);
        tri(at(i + 1, j), at(i, j + 1), at(i + 1, j + 1), s + 0.5);
      }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
    g.setAttribute("col", new T.Float32BufferAttribute(col, 3));
    g.setAttribute("hz", new T.Float32BufferAttribute(A, 1));
    g.computeVertexNormals();
    const m = new T.Mesh(g, mat),
      h = new T.Group();
    m.position.z = dist;
    m.frustumCulled = false;
    m.renderOrder = -5 - dist / 1000;
    h.rotation.y = turn;
    h.add(m);
    range.add(h);
  };
  ridge(3, 1150, 2300, 420, 300, 0.46, 0);
  ridge(11, 760, 1500, 330, 175, 0.2, -0.62);
  ridge(23, 740, 1300, 300, 140, 0.22, 0.66);
  ridge(37, 760, 1900, 330, 260, 0.26, -1.7);
  ridge(41, 760, 1900, 330, 270, 0.26, 1.75);
  ridge(53, 800, 2000, 330, 250, 0.3, Math.PI);
}

/* painted clouds */
const clouds = [];
{
  const puff = (seed) => {
    const w = 512,
      h = 256,
      c = document.createElement("canvas"),
      m = document.createElement("canvas");
    c.width = m.width = w;
    c.height = m.height = h;
    const g = c.getContext("2d"),
      k = m.getContext("2d");
    const B = [];
    for (let i = 0; i < 30; i++) {
      const x = 70 + rnd(seed + i) * (w - 140),
        e = 1 - Math.abs(x / w - 0.5) * 1.75,
        r = (18 + 48 * rnd(seed + i * 3)) * (0.4 + e);
      B.push([x, h - 44 - rnd(seed + i * 5) * 105 * Math.max(0, e), r]);
    }
    const blob = (ctx, dx, dy, s, col) => {
      ctx.fillStyle = col;
      for (const [x, y, r] of B) {
        ctx.beginPath();
        ctx.arc(x + dx * r, y + dy * r, r * s, 0, 7);
        ctx.fill();
      }
    };
    blob(g, 0, 0, 1, "#a9b6d6");
    blob(k, -0.1, -0.16, 0.92, "#dfe5f3");
    blob(k, -0.2, -0.32, 0.76, "#ffffff");
    g.globalCompositeOperation = "source-atop";
    g.drawImage(m, 0, 0);
    g.globalCompositeOperation = "destination-out";
    const f = g.createLinearGradient(0, h - 80, 0, h - 22);
    f.addColorStop(0, "#0000");
    f.addColorStop(1, "#000");
    g.fillStyle = f;
    g.fillRect(0, h - 80, w, 80);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    return t;
  };
  const tx = [1, 40, 90, 140].map(puff);
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + rnd(i) * 0.3,
      s = 210 + 330 * rnd(i + 3),
      m = new T.Sprite(
        new T.SpriteMaterial({
          map: tx[i % 4],
          fog: false,
          depthWrite: false,
          transparent: true,
          opacity: 0.96,
        }),
      );
    m.position.set(Math.sin(a) * 1500, 230 + 470 * rnd(i + 9), Math.cos(a) * 1500);
    m.scale.set(s * (rnd(i) > 0.5 ? 1 : -1) * 1.7, s * 0.85, 1);
    m.renderOrder = -8;
    range.add(m);
    clouds.push(m);
  }
}

/* ---------- grass that moves in the wind ---------- */
const grassN = phone ? 9000 : 22000;
let grass;
{
  const qn = 96,
    zn = Math.round((Z1 - Z0) / 1.5),
    d = new Uint16Array(qn * zn),
    half = T.DataUtils.toHalfFloat;
  for (let j = 0; j < zn; j++)
    for (let i = 0; i < qn; i++) {
      const z = Z0 + (j / (zn - 1)) * (Z1 - Z0),
        q = -30 + (i / (qn - 1)) * 60;
      d[j * qn + i] = half(H(cx(z) + q, z));
    }
  const ht = new T.DataTexture(d, qn, zn, T.RedFormat, T.HalfFloatType);
  ht.magFilter = ht.minFilter = T.LinearFilter;
  ht.needsUpdate = true;
  const g = new T.InstancedBufferGeometry(),
    p = [],
    h = [];
  for (let b = 0; b < 4; b++) {
    const a = b * 1.7,
      s = 0.6 + 0.4 * rnd(b + 2),
      ox = (rnd(b) - 0.5) * 0.34,
      oz = (rnd(b + 7) - 0.5) * 0.34,
      X = Math.cos(a) * 0.035,
      Z = Math.sin(a) * 0.035;
    p.push(
      ox - X,
      0,
      oz - Z,
      ox + X,
      0,
      oz + Z,
      ox - X * 0.7,
      s * 0.5,
      oz - Z * 0.7,
      ox - X * 0.7,
      s * 0.5,
      oz - Z * 0.7,
      ox + X,
      0,
      oz + Z,
      ox + X * 0.7,
      s * 0.5,
      oz + Z * 0.7,
      ox - X * 0.7,
      s * 0.5,
      oz - Z * 0.7,
      ox + X * 0.7,
      s * 0.5,
      oz + Z * 0.7,
      ox + X * 2,
      s,
      oz + Z * 2,
    );
  }
  g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
  const o = new Float32Array(grassN * 4);
  for (let i = 0; i < grassN; i++)
    o.set([rnd(i * 1.13), rnd(i * 2.71 + 3), rnd(i * 0.77 + 5), rnd(i * 3.3 + 1)], i * 4);
  g.setAttribute("o", new T.InstancedBufferAttribute(o, 4));
  g.instanceCount = grassN;
  const m = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: {
      ...U,
      ht: { value: ht },
      nz: { value: noiseTex },
      area: { value: new T.Vector2(44, 62) },
    },
    vertexShader: `attribute vec4 o; uniform sampler2D ht, nz; uniform float time; uniform vec2 area; uniform vec3 eye, rider; varying float k, sh, tone; ${FOG_V}
    float cx(float z){ return 9. * sin(z / 61.) + 4. * sin(z / 27. + 1.); }
    void main(){ vec2 c = rider.xz + vec2(0., area.y * .3); float z = c.y + (fract(o.y - c.y / area.y) - .5) * area.y; float x = c.x + (fract(o.x - c.x / area.x) - .5) * area.x; float q = x - cx(z);
      float y = texture2D(ht, vec2((q + 30.) / 60., (z - ${Z0.toFixed(1)}) / ${(Z1 - Z0).toFixed(1)})).r; float patch_ = texture2D(nz, vec2(x, z) / 21.).r;
      float edge = smoothstep(1.35, 2.3, abs(q)) * (1. - smoothstep(24., 29., abs(q))) * smoothstep(${(WATER + 2).toFixed(1)}, ${(WATER + 4).toFixed(1)}, y);
      vec2 e = abs(vec2(x, z) - c) / area * 2.; edge *= smoothstep(1., .82, max(e.x, e.y)); float s = edge * (.3 + .5 * o.z) * (.45 + .8 * smoothstep(.35, .7, patch_));
      float a = o.w * 6.283; mat2 r = mat2(cos(a), sin(a), -sin(a), cos(a)); vec3 p = position; p.xz = r * p.xz * 1.35; p *= s; float w = texture2D(nz, vec2(x, z) / 26. - time * vec2(.05, .09)).r - .4; float b = position.y * position.y * s;
      p.x += (w * .95 + sin(time * 2.6 + o.w * 9.) * .06) * b; p.z += w * .7 * b; vec2 away = vec2(x, z) - rider.xz; float near = 1. - smoothstep(.2, 1.1, length(away)); p.y *= 1. - .65 * near;
      k = position.y; sh = patch_; tone = o.z; vec4 m = viewMatrix * vec4(x + p.x, y + p.y - .02, z + p.z, 1.); fd = -m.z; gl_Position = projectionMatrix * m; }`,
    fragmentShader: `varying float k, sh, tone; uniform vec3 grass, sunCol, amb; ${FOG_F} void main(){ vec3 c = mix(grass * .42, grass * 1.35 + vec3(.05, .04, 0.), k); c *= .78 + .5 * tone; c = mix(c, c * vec3(1.35, 1.05, .6), smoothstep(.5, .75, sh) * .6); gl_FragColor = vec4(fogged(c * (amb * .6 + sunCol * .34)), 1.);${OUT} }`,
  });
  grass = new T.Mesh(g, m);
  grass.frustumCulled = false;
  scene.add(grass);
}

/* ---------- models ---------- */
const load = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const get = (n) => load.loadAsync(`/ride/models/${n}.glb`);
const ramp = new T.DataTexture(new Uint8Array([88, 150, 214, 255]), 4, 1, T.RedFormat);
ramp.minFilter = ramp.magFilter = T.NearestFilter;
ramp.needsUpdate = true;
const toon = (color, o = {}) => new T.MeshToonMaterial({ color, gradientMap: ramp, ...o });
const inkMat = (px) => {
  const m = new T.MeshBasicMaterial({ color: 0x1a0f12, side: T.BackSide });
  m.onBeforeCompile = (s) => {
    s.uniforms.px = inkPx;
    s.uniforms.k = { value: px };
    s.vertexShader = s.vertexShader
      .replace(
        "#include <common>",
        "#include <common>\nattribute vec3 sm; uniform vec2 px; uniform float k;",
      )
      .replace(
        "#include <fog_vertex>",
        "#include <fog_vertex>\nvec3 on = sm;\n#ifdef USE_SKINNING\non = (skinMatrix2() * vec4(on, 0.)).xyz;\n#endif\n#ifdef USE_INSTANCING\non = mat3(instanceMatrix) * on;\n#endif\nvec2 dv = (projectionMatrix * vec4(normalize(normalMatrix * on), 0.)).xy; gl_Position.xy += normalize(dv + 1e-5) * px * k * min(gl_Position.w, 14.);",
      )
      .replace(
        "void main() {",
        "#ifdef USE_SKINNING\nmat4 skinMatrix2(){ return bindMatrixInverse * (skinWeight.x * getBoneMatrix(skinIndex.x) + skinWeight.y * getBoneMatrix(skinIndex.y) + skinWeight.z * getBoneMatrix(skinIndex.z) + skinWeight.w * getBoneMatrix(skinIndex.w)) * bindMatrix; }\n#endif\nvoid main() {",
      );
  };
  return m;
};
const inkPx = { value: new T.Vector2(0.001, 0.001) };
/* one normal per corner, however many faces meet there, so the ink line has no gaps */
function smoothNormals(g) {
  const p = g.attributes.position,
    n = g.attributes.normal,
    M = new Map(),
    v = new V3(),
    key = (i) => `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
  for (let i = 0; i < p.count; i++) {
    const k = key(i);
    if (!M.has(k)) M.set(k, new V3());
    M.get(k).add(v.fromBufferAttribute(n, i));
  }
  const a = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    v.copy(M.get(key(i))).normalize();
    a.set([v.x, v.y, v.z], i * 3);
  }
  g.setAttribute("sm", new T.BufferAttribute(a, 3));
}
function dress(root, look, px = 1.6) {
  const L = [];
  root.traverse((o) => o.isMesh && L.push(o));
  for (const o of L) {
    o.castShadow = true;
    o.frustumCulled = false;
    const fine = /^(Eye|Eyebrows|Hair|Skin)$/.test(o.material.name) && !/Tail/.test(o.name);
    o.material = look(o.material);
    if (!px || fine) continue;
    smoothNormals(o.geometry);
    const k = o.isSkinnedMesh
      ? new T.SkinnedMesh(o.geometry, inkMat(px))
      : new T.Mesh(o.geometry, inkMat(px));
    if (o.isSkinnedMesh) k.bind(o.skeleton, o.bindMatrix);
    k.position.copy(o.position);
    k.quaternion.copy(o.quaternion);
    k.scale.copy(o.scale);
    k.frustumCulled = false;
    o.parent.add(k);
  }
  return root;
}
const paint = (map, extra = {}) => {
  const M = {};
  return (m) => (M[m.name] ||= toon(map[m.name] || m.color, extra[m.name]));
};
const bonesOf = (r) => {
  const b = {};
  r.traverse((o) => o.isBone && (b[o.name] = o));
  return b;
};

const label = (w, h, draw) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
};

const [riderG, horseG, props, nature, stagG] = await Promise.all([
  get("rider"),
  get("horse"),
  get("props"),
  get("nature"),
  get("stag"),
  document.fonts.load('400 40px "Alfa Slab One"').catch(() => 0),
  document.fonts.load('800 40px "Alegreya Sans"').catch(() => 0),
  ...Object.values(LOGOS).map((m) => m.decode().catch(() => 0)),
]);
const part = (g, n) => g.scene.getObjectByName(n);

/* ---------- him ---------- */
const him = new T.Group(),
  rider = riderG.scene;
him.add(rider);
scene.add(him);
rider.updateMatrixWorld(true);
const rb = bonesOf(rider);
dress(
  rider,
  paint({
    Green: "#27508c",
    LightGreen: "#f0dfb8",
    Skin: "#b87b50",
    Black: "#1c1a20",
    Grey: "#4a3a34",
    Eyebrows: "#150f0f",
    Eye: "#120d10",
    Hair: "#17121a",
    Brown2: "#6b4a30",
    Brown: "#a5602a",
    Gold: "#ffc23d",
  }),
);
const leather = toon("#4a2b1b"),
  red = toon("#e0322e", { side: T.DoubleSide });
{
  const head = new V3().setFromMatrixPosition(rb.Head.matrixWorld),
    hat = new T.Group();
  const crown = new T.Mesh(new T.CylinderGeometry(0.098, 0.133, 0.15, 18, 3), leather),
    brim = new T.Mesh(
      new T.RingGeometry(0.02, 0.265, 30, 4),
      toon("#5a3522", { side: T.DoubleSide }),
    ),
    band = new T.Mesh(new T.CylinderGeometry(0.1345, 0.1365, 0.032, 18, 1, true), red);
  let p = crown.geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i);
    if (y > 0.05) p.setY(i, y - 0.055 * Math.max(0, 1 - Math.abs(p.getX(i)) / 0.05) + 0.01);
    p.setZ(i, p.getZ(i) * 1.16);
  }
  crown.geometry.computeVertexNormals();
  brim.geometry.rotateX(-Math.PI / 2);
  p = brim.geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getZ(i);
    p.setXYZ(i, x * 0.98, 1.5 * Math.abs(x) ** 2.2 - 0.75 * z * z * (z > 0 ? 1 : 0.5), z * 1.14);
  }
  brim.geometry.computeVertexNormals();
  brim.position.y = -0.072;
  band.position.y = -0.052;
  band.scale.z = 1.16;
  hat.add(crown, brim, band);
  hat.position.set(0, head.y + 0.262, head.z + 0.012);
  hat.rotation.x = 0.07;
  dress(hat, (m) => m, 1.6);
  rider.add(hat);
  hat.updateMatrixWorld(true);
  rb.Head.attach(hat);
  const knot = new T.Mesh(new T.TorusGeometry(0.092, 0.04, 8, 18), red);
  knot.rotation.x = Math.PI / 2 - 0.22;
  knot.position.set(0, head.y - 0.035, head.z + 0.015);
  knot.scale.set(1.12, 1.12, 1.15);
  dress(knot, (m) => m, 0);
  knot.castShadow = true;
  rider.add(knot);
  knot.updateMatrixWorld(true);
  rb.Neck.attach(knot);
}
/* the scarf's loose end, pushed by the wind he makes */
const RIB = 9,
  rib = Array.from({ length: RIB }, () => new V3()),
  scarf = new T.Mesh(new T.BufferGeometry(), red);
{
  scarf.geometry.setAttribute("position", new T.BufferAttribute(new Float32Array(RIB * 6), 3));
  scarf.geometry.setAttribute(
    "normal",
    new T.BufferAttribute(
      new Float32Array(RIB * 6).map((_, i) => (i % 3 == 1 ? 1 : 0)),
      3,
    ),
  );
  const id = [];
  for (let i = 0; i < RIB - 1; i++)
    id.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3);
  scarf.geometry.setIndex(id);
  scarf.frustumCulled = false;
  scarf.castShadow = true;
  scene.add(scarf);
}

/* ---------- the horse called AI ---------- */
const HS = 0.485,
  horse = new T.Group(),
  body = horseG.scene;
body.scale.setScalar(HS);
horse.add(body);
scene.add(horse);
horse.updateMatrixWorld(true);
const hb = bonesOf(body),
  maneMat = toon("#241519", { emissive: C("#38d6ff"), emissiveIntensity: 0 });
{
  const look = paint({
    Main: "#a4562a",
    Main_Dark: "#6d3519",
    Main_Light: "#d08a4e",
    Muzzle: "#3b221c",
    Hooves: "#43352c",
    Eye_Black: "#0d0a0c",
    Eye_White: "#ffffff",
  });
  dress(body, (m) => (m.name == "Hair" ? maneMat : look(m)));
}
/* the brand: a patch of the horse's own skin, so it bends with every step */
let brandMat;
{
  const P = [],
    UV = [],
    SI = [],
    SW = [];
  let sk;
  body.traverse((o) => {
    if (!o.isSkinnedMesh || !o.material.isMeshToonMaterial) return;
    sk ||= o;
    const g = o.geometry,
      ix = g.index,
      v = [new V3(), new V3(), new V3()],
      w = [new V3(), new V3(), new V3()];
    for (let i = 0; i < ix.count; i += 3) {
      const id = [0, 1, 2].map((k) => ix.getX(i + k));
      id.forEach((k, j) => {
        v[j].fromBufferAttribute(g.attributes.position, k);
        w[j].copy(v[j]);
        o.applyBoneTransform(k, w[j]);
        w[j].applyMatrix4(o.matrixWorld).divideScalar(HS);
      });
      const n = w[1].clone().sub(w[0]).cross(w[2].clone().sub(w[0])).normalize(),
        z = (w[0].z + w[1].z + w[2].z) / 3,
        y = (w[0].y + w[1].y + w[2].y) / 3;
      if (Math.abs(n.x) < 0.45 || z < -2.1 || z > -0.35 || y < 1.75 || y > 3.35) continue;
      const s = n.x > 0 ? 1 : -1;
      const nl = v[1].clone().sub(v[0]).cross(v[2].clone().sub(v[0])).normalize();
      id.forEach((k, j) => {
        const e = v[j].clone().addScaledVector(nl, 0.0035);
        P.push(e.x, e.y, e.z);
        UV.push(0.5 + (-s * (w[j].z + 1.24)) / 1.3, 0.5 + (w[j].y - 2.6) / 1.3);
        for (let q = 0; q < 4; q++) {
          SI.push(g.attributes.skinIndex.getComponent(k, q));
          SW.push(g.attributes.skinWeight.getComponent(k, q));
        }
      });
    }
  });
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(UV, 2));
  g.setAttribute("skinIndex", new T.Uint16BufferAttribute(SI, 4));
  g.setAttribute("skinWeight", new T.Float32BufferAttribute(SW, 4));
  g.computeVertexNormals();
  const t = label(256, 256, (c) => {
    c.strokeStyle = "#fff";
    c.lineWidth = 17;
    c.beginPath();
    c.arc(128, 128, 104, 0, 7);
    c.stroke();
    c.fillStyle = "#fff";
    c.font = '400 128px "Alfa Slab One",serif';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("AI", 128, 136);
  });
  brandMat = new T.MeshBasicMaterial({
    map: t,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    color: "#fff2d8",
  });
  const m = new T.SkinnedMesh(g, brandMat);
  m.bind(sk.skeleton, sk.bindMatrix);
  m.frustumCulled = false;
  m.renderOrder = 2;
  sk.parent.add(m);
}
/* saddle, blanket and bedroll */
const tack = new T.Group();
{
  const half = (r, l, col, sx, a = 2.5) => {
    const m = new T.Mesh(
      new T.CylinderGeometry(r, r, l, 16, 1, true, -a / 2, a),
      toon(col, { side: T.DoubleSide }),
    );
    m.rotation.set(Math.PI / 2, Math.PI, 0);
    m.scale.x = sx;
    const g = new T.Group();
    g.add(m);
    return g;
  };
  const rug = half(0.4, 0.66, "#d2352e", 1.08, 2.5),
    rug2 = half(0.404, 0.09, "#ffd9a0", 1.08, 2.5),
    seat = half(0.41, 0.42, "#4a2b1b", 1.0, 1.7);
  rug.position.y = rug2.position.y = 0.05;
  rug2.position.z = -0.25;
  seat.position.y = 0.085;
  const roll = new T.Mesh(new T.CylinderGeometry(0.09, 0.09, 0.8, 14), toon("#d9b36a"));
  roll.rotation.z = Math.PI / 2;
  roll.position.set(0, 0.52, -0.42);
  const horn = new T.Mesh(new T.SphereGeometry(0.045, 10, 8), leather);
  horn.position.set(0, 0.52, 0.2);
  const back = new T.Mesh(new T.TorusGeometry(0.17, 0.035, 8, 16, Math.PI), leather);
  back.position.set(0, 0.4, -0.2);
  tack.add(rug, rug2, seat, roll, horn, back);
  dress(tack, (m) => m, 1.4);
}
const seatBone = hb.Torso2 || hb.Torso,
  seatRest = new T.Matrix4(),
  spine = new V3().setFromMatrixPosition(hb.Torso.matrixWorld);
{
  tack.position.set(0, spine.y - 0.245, spine.z + 0.45);
  horse.add(tack);
  tack.updateMatrixWorld(true);
  seatRest.copy(tack.matrixWorld);
  seatBone.attach(tack);
  tack.userData.k = tack.scale.x * 0.94;
}
const reins = new T.Line(
  new T.BufferGeometry().setAttribute(
    "position",
    new T.BufferAttribute(new Float32Array(3 * 26), 3),
  ),
  new T.LineBasicMaterial({ color: 0x2a160e }),
);
reins.frustumCulled = false;
scene.add(reins);

/* ---------- moving them ---------- */
const mixR = new T.AnimationMixer(rider),
  mixH = new T.AnimationMixer(body),
  act = (mx, list) => {
    const A = {};
    for (const c of list) {
      A[c.name] = mx.clipAction(c);
      A[c.name].play();
      A[c.name].weight = 0;
      A[c.name].timeScale = 0;
    }
    return A;
  };
const ra = act(
    mixR,
    riderG.animations.filter((c) => c.name != "Grab"),
  ),
  ha = act(
    mixH,
    horseG.animations.filter((c) => /^(Walk|Gallop|Idle|Gallop_Jump|Eating)$/.test(c.name)),
  );
const grabPose = {};
{
  const c = riderG.animations.find((a) => a.name == "Grab");
  for (const n of ["UpperArmR", "LowerArmR", "HandR"]) {
    const t = c.tracks.find(
      (k) => k.name.replace(/\./g, "").startsWith(n + "quaternion") || k.name == n + ".quaternion",
    );
    if (t) {
      const i = Math.min(t.times.length - 1, Math.floor(t.times.length * 0.4));
      grabPose[n] = new T.Quaternion().fromArray(t.values, i * 4);
    }
  }
}
const phase = { walk: 0, run: 0, hw: 0, hg: 0, idle: 0 };
const put = (a, w, t) => {
  if (!a) return;
  a.weight = w;
  a.time = (((t % 1) + 1) % 1) * a.getClip().duration * 0.9999;
};

/* ---------- things on the trail ---------- */
const plain = paint({
  Gold: "#ffc22e",
  Yellow: "#f4c04a",
  DarkWood: "#6b4024",
  Wood: "#a8692f",
  White: "#fff4dc",
  Red: "#e2382f",
  DarkRed: "#a02a25",
  Fire: "#ff7a22",
  LightGrey: "#cfd3dc",
  Grey: "#7d8494",
  Black: "#25232c",
  Brown: "#8d5128",
  DarkBrown: "#5b3420",
  Green: "#3fc27a",
  Purple: "#8c4be0",
  LightBlue: "#57c3ff",
  Blue: "#3a80ea",
});
const spots = [];
const rounded = (c, x, y, w, h, r) => {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
};
for (const it of ITEMS) {
  const g = new T.Group(),
    src = part(props, it.prop).clone(true),
    b = new T.Box3().setFromObject(src),
    s = b.getSize(new V3()),
    m = b.getCenter(new V3()),
    k = 0.62 / Math.max(s.x, s.y, s.z);
  src.position.sub(m);
  const spin = new T.Group();
  spin.add(src);
  spin.scale.setScalar(k);
  dress(src, plain, 1.5);
  const t = label(256, 300, (c) => {
    c.shadowColor = "#0008";
    c.shadowBlur = 10;
    c.fillStyle = "#fffdf6";
    rounded(c, 48, 14, 160, 160, 26);
    c.shadowBlur = 0;
    const im = LOGOS[it.n],
      q = Math.min(116 / im.naturalWidth, 116 / im.naturalHeight) || 1;
    if (im.naturalWidth)
      c.drawImage(
        im,
        128 - (im.naturalWidth * q) / 2,
        94 - (im.naturalHeight * q) / 2,
        im.naturalWidth * q,
        im.naturalHeight * q,
      );
    const words = it.n.length > 13 ? it.n.split(/ (?!\/)|(?<=assured-)/) : [it.n];
    const lines =
      words.length > 1
        ? [
            words
              .slice(0, Math.ceil(words.length / 2))
              .join(" ")
              .replace("- ", "-"),
            words.slice(Math.ceil(words.length / 2)).join(" "),
          ]
        : words;
    let f = 40;
    do c.font = `800 ${--f}px "Alegreya Sans",sans-serif`;
    while (Math.max(...lines.map((l) => c.measureText(l).width)) > 232);
    c.textAlign = "center";
    c.textBaseline = "middle";
    const hh = f * lines.length + 14,
      ww = Math.max(...lines.map((l) => c.measureText(l).width)) + 26;
    c.fillStyle = "#140d0aee";
    rounded(c, 128 - ww / 2, 184, ww, hh, 12);
    c.fillStyle = "#fff";
    lines.forEach((l, i) => c.fillText(l, 128, 184 + 7 + f * (i + 0.54)));
  });
  const tag = new T.Sprite(
    new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false, fog: false }),
  );
  tag.center.set(0.5, 0);
  const ring = new T.Mesh(
    new T.RingGeometry(0.3, 0.38, 28),
    new T.MeshBasicMaterial({
      color: "#ffe28a",
      transparent: true,
      opacity: 0.8,
      side: T.DoubleSide,
      depthWrite: false,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  g.add(spin, tag, ring);
  const z = it.d,
    ride = it.u > MOUNT,
    x = cx(z) - (ride ? 1.3 : 1.15 + 0.25 * rnd(it.id));
  g.position.set(x, H(x, z), z);
  scene.add(g);
  spots.push({ it, g, spin, tag, ring, y: ride ? 1.45 : 0.95, fly: 0, from: new V3() });
}
const cupMat = toon("#fff4dc"),
  cups = LOGS.map((l) => {
    const g = part(props, "log").clone(true),
      z = l.d,
      b = new T.Box3().setFromObject(g),
      s = b.getSize(new V3()),
      w = new T.Group();
    g.position.sub(b.getCenter(new V3()));
    w.add(g);
    if (s.z > s.x) g.rotation.y = 0;
    w.scale.setScalar(3 / Math.max(s.x, s.z));
    w.rotation.y = (s.z > s.x ? Math.PI / 2 : 0) + Math.atan(slope(z));
    w.position.set(cx(z), H(cx(z), z) + 0.2, z);
    dress(
      w,
      paint({ Wood: "#8a5630", DarkWood: "#5b361f", LightWood: "#d9a566", White: "#e8c890" }),
      1.5,
    );
    scene.add(w);
    const c = new T.Group(),
      cup = new T.Mesh(new T.CylinderGeometry(0.17, 0.14, 0.28, 18), cupMat),
      top = new T.Mesh(new T.CircleGeometry(0.15, 18), toon("#5b2f17")),
      ear = new T.Mesh(new T.TorusGeometry(0.085, 0.026, 8, 16), cupMat);
    top.rotation.x = -Math.PI / 2;
    top.position.y = 0.142;
    ear.position.x = 0.19;
    c.add(cup, top, ear);
    dress(c, (m) => m, 1.5);
    c.position.set(cx(z), H(cx(z), z) + (l.u > MOUNT ? 3.6 : 2.65), z);
    scene.add(c);
    return { l, c };
  });

/* signposts: the year, and what AI did in it */
const post = new T.MeshLambertMaterial({ color: "#6b4326" });
PLACES.forEach((p, i) => {
  if (!i || i == LAST) return;
  const z = distAt(i - 0.5) + 1.4,
    x = cx(z) - 3.5,
    g = new T.Group();
  const words = (p.stone || [p.ai.slice(0, 4), ""]).map(String);
  const t = label(512, 256, (c, w, h) => {
    const l = c.createLinearGradient(0, 0, 0, h);
    l.addColorStop(0, "#c98f52");
    l.addColorStop(1, "#a86d38");
    c.fillStyle = l;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#7d4c26";
    c.lineWidth = 3;
    for (let k = 0; k < 9; k++) {
      c.beginPath();
      c.moveTo(0, 14 + k * 28 + rnd(k + i) * 10);
      c.bezierCurveTo(150, 8 + k * 28, 330, 26 + k * 28, 512, 12 + k * 28 + rnd(k) * 12);
      c.stroke();
    }
    c.fillStyle = "#2b160b";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = '400 104px "Alfa Slab One",serif';
    c.fillText(words[0], 256, 92);
    let f = 52;
    do c.font = `800 ${--f}px "Alegreya Sans",sans-serif`;
    while (c.measureText(words[1]).width > 470);
    c.fillText(words[1], 256, 196);
  });
  const face = new T.MeshLambertMaterial({ map: t }),
    b = new T.Mesh(new T.BoxGeometry(1.5, 0.75, 0.07), [post, post, post, post, post, face]);
  b.position.y = 1.62;
  b.rotation.z = (rnd(i) - 0.5) * 0.09;
  const leg = new T.Mesh(new T.BoxGeometry(0.11, 2.1, 0.11), post);
  leg.position.set(0, 0.95, 0.1);
  g.add(b, leg);
  g.traverse((o) => (o.castShadow = true));
  g.position.set(x, H(x, z), z);
  g.rotation.y = Math.atan(slope(z)) - 0.3;
  scene.add(g);
});

/* the camp at the end */
const fireLight = new T.PointLight("#ff8a3a", 0, 16, 1.6),
  camp = new T.Group();
{
  const z = END - 1.1,
    x = cx(z) - 2.1,
    y = H(x, z),
    fire = part(props, "fire").clone(true),
    tent = part(props, "tent").clone(true);
  const fit = (o, size) => {
    const b = new T.Box3().setFromObject(o),
      s = b.getSize(new V3()),
      m = b.getCenter(new V3()),
      g = new T.Group();
    o.position.sub(new V3(m.x, b.min.y, m.z));
    g.add(o);
    g.scale.setScalar(size / Math.max(s.x, s.y, s.z));
    return g;
  };
  const f = fit(fire, 1.1),
    t = fit(tent, 3.6);
  const flame = new T.MeshBasicMaterial({ color: "#ff9a2e" });
  dress(f, (m) => (m.name == "Fire" ? flame : plain(m)), 1.4);
  dress(
    t,
    paint({
      Green: "#c9803a",
      DarkGreen: "#9b5a27",
      Brown: "#6b4024",
      Black: "#3a2418",
      Wood: "#7a4a2a",
    }),
    1.5,
  );
  f.position.set(x, y, z);
  const tz = END - 5.2,
    tx = cx(tz) + 4.6;
  t.position.set(tx, H(tx, tz), tz);
  t.rotation.y = -0.9;
  fireLight.position.set(x, y + 1.5, z);
  camp.add(f, t, fireLight);
  camp.fire = f;
  scene.add(camp);
}

/* ---------- forest ---------- */
/* real trees stand near him; further on they are pictures of the same trees, in the same places */
const CH = phone ? 26 : 40,
  SEE = phone ? 38 : 72,
  groves = [];
const isNear = (k, d) => k * CH < d + SEE && (k + 1) * CH > d - 26;
function plant(name, list, tint, shadow) {
  const src = part(nature, name),
    M = [];
  src.updateMatrixWorld(true);
  src.traverse((o) => o.isMesh && M.push(o));
  const box = new T.Box3().setFromObject(src),
    base = 1 / (box.max.y - box.min.y);
  const chunks = new Map();
  for (const p of list) {
    const k = Math.floor(p.z / CH);
    chunks.has(k) ? chunks.get(k).push(p) : chunks.set(k, [p]);
  }
  for (const o of M) {
    const leaf = /Leaves|Flower/.test(o.material.name),
      m = new T.MeshLambertMaterial({
        map: o.material.map,
        side: leaf ? T.DoubleSide : T.FrontSide,
        alphaTest: leaf ? 0.42 : 0,
        color: leaf ? C(tint).multiplyScalar(1.55) : C("#ffffff").multiplyScalar(1.25),
      });
    if (o.material.map) o.material.map.anisotropy = 2;
    for (const [key, l] of chunks) {
      const I = new T.InstancedMesh(o.geometry, m, l.length),
        a = new T.Matrix4(),
        q = new T.Quaternion(),
        e = new T.Euler();
      l.forEach((p, i) => {
        a.compose(
          new V3(p.x, p.y, p.z),
          q.setFromEuler(e.set((rnd(p.z) - 0.5) * 0.08, p.r, 0)),
          new V3().setScalar(p.s * base),
        ).multiply(o.matrixWorld);
        I.setMatrixAt(i, a);
      });
      I.castShadow = !!shadow;
      I.receiveShadow = false;
      I.computeBoundingSphere();
      scene.add(I);
      groves.push([key, I, /pine|oak/.test(name) ? 0 : 1]);
    }
  }
}
const near = {
    pine1: [],
    pine3: [],
    oak: [],
    dead: [],
    bush: [],
    rock1: [],
    rock2: [],
    flower: [],
    flower2: [],
    fern: [],
  },
  far = [];
{
  let k = 0;
  const spot = (q, z, s) => {
    const x = cx(z) + q;
    return { x, y: H(x, z) - 0.06 * s, z, r: rnd(++k) * 6.28, s };
  };
  for (let z = -20; z < END + 130; z += phone ? 7.5 : 5.2) {
    const a = rnd(z * 1.7);
    let q = 9 + 24 * rnd(z + 2),
      kind = a < 0.42 ? "pine1" : a < 0.76 ? "pine3" : a < 0.93 ? "oak" : "dead";
    if (z > END - 12 && z < END + 9 && q < 16) q += 12;
    near[kind].push(
      spot(q, z + rnd(z) * 4, (kind == "oak" ? 7 : kind == "dead" ? 6 : 9) + 5 * rnd(z + 5)),
    );
    if (a > 0.45)
      near[a > 0.72 ? "pine1" : "pine3"].push(
        spot(-(11 + 12 * rnd(z + 8)), z + 2, 6 + 5 * rnd(z + 4)),
      );
  }
  for (let z = -10; z < END + 90; z += phone ? 3.6 : 2.3) {
    const a = rnd(z * 3.1),
      s = rnd(z) > 0.5 ? 1 : -1;
    const kind =
      a < 0.2
        ? "bush"
        : a < 0.32
          ? "rock1"
          : a < 0.44
            ? "rock2"
            : a < 0.64
              ? "flower"
              : a < 0.85
                ? "flower2"
                : "fern";
    near[kind].push(
      spot(
        s * (2.7 + (kind.startsWith("rock") ? 2 : 0) + 7 * rnd(z + 6) ** 1.5),
        z,
        kind == "bush"
          ? 0.8 + 0.8 * a * 3
          : kind.startsWith("rock")
            ? 0.5 + 1.5 * rnd(z + 3) ** 2
            : 0.35 + 0.3 * rnd(z + 1),
      ),
    );
  }
  for (let z = -30; z < END + 130; z += 9) {
    const w = 46 + 9 * Math.sin(z / 38);
    for (const s of [-1, 1])
      near.rock1.push(
        spot(-w + s * (5 + 10 * rnd(z + s)), z + 9 * rnd(z + 4), 1.2 + 3.2 * rnd(z + s * 3) ** 2),
      );
  }
  for (const n of Object.keys(near))
    plant(
      n,
      near[n],
      { pine1: "#c9e6a0", pine3: "#a5d49a", oak: "#ffe07a", bush: "#ffffff", fern: "#d8ef9a" }[n] ||
        "#ffffff",
      /pine|oak|dead|bush|rock/.test(n),
    );

  /* thousands more, as pictures of the same trees */
  const shot = (name) => {
    const s = new T.Scene(),
      o = part(nature, name).clone(true);
    o.traverse(
      (m) =>
        m.isMesh &&
        (m.material = new T.MeshLambertMaterial({
          map: m.material.map,
          alphaTest: 0.4,
          side: T.DoubleSide,
          color: /Leaves/.test(m.material.name)
            ? name == "oak"
              ? "#ffd86a"
              : "#b9dc9a"
            : "#ffffff",
        })),
    );
    const b = new T.Box3().setFromObject(o),
      h = b.max.y - b.min.y,
      m = b.getCenter(new V3());
    s.add(o, new T.HemisphereLight(0xffffff, 0x7f8c70, 2.1));
    const l = new T.DirectionalLight(0xffffff, 2.6);
    l.position.set(2, 3, 2.5);
    s.add(l);
    const c = new T.OrthographicCamera(-h / 3, h / 3, h / 2, -h / 2, 0.1, h * 6);
    c.position.set(m.x, m.y, m.z + h * 3);
    const rt = new T.WebGLRenderTarget(170, 256, {
      type: T.HalfFloatType,
      generateMipmaps: true,
      minFilter: T.LinearMipmapLinearFilter,
    });
    R.setClearColor(0x000000, 0);
    R.setRenderTarget(rt);
    R.clear();
    R.render(s, c);
    R.setRenderTarget(null);
    return rt.texture;
  };
  const N = phone ? 1500 : 3400;
  for (let i = 0; i < N; i++) {
    const z = Z0 + (Z1 - Z0) * rnd(i * 1.37 + 2),
      side = rnd(i * 2.1) < 0.45 ? 1 : -1,
      f = rnd(i * 0.93 + 4) ** 1.25,
      q = side > 0 ? 36 + 200 * f : -(76 + 165 * f),
      x = cx(z) + q;
    if (fbm(x / 34, z / 34 + 2) < 0.4) continue;
    far.push([
      x,
      H(x, z) - 0.4,
      z,
      8 + 8 * rnd(i + 7),
      rnd(i * 5.5),
      rnd(i * 3) < 0.52 ? 0 : rnd(i * 3) < 0.9 ? 1 : 2,
    ]);
  }
  far.forEach((f) => f.push(0));
  ["pine1", "pine3", "oak"].forEach((n, k) =>
    near[n].forEach((p) => far.push([p.x, p.y, p.z, p.s, 0.55, k, 1])),
  );
  const g = new T.InstancedBufferGeometry();
  g.setAttribute(
    "position",
    new T.Float32BufferAttribute([-0.333, 0, 0, 0.333, 0, 0, 0.333, 1, 0, -0.333, 1, 0], 3),
  );
  g.setIndex([0, 1, 2, 0, 2, 3]);
  g.setAttribute(
    "a",
    new T.InstancedBufferAttribute(new Float32Array(far.flatMap((f) => f.slice(0, 4))), 4),
  );
  g.setAttribute(
    "b",
    new T.InstancedBufferAttribute(new Float32Array(far.flatMap((f) => f.slice(4))), 3),
  );
  g.instanceCount = far.length;
  const m = new T.ShaderMaterial({
    uniforms: {
      ...U,
      t0: { value: shot("pine1") },
      t1: { value: shot("pine3") },
      t2: { value: shot("oak") },
    },
    vertexShader: `attribute vec4 a; attribute vec3 b; uniform vec3 eye, rider; varying vec2 uv_; varying float k, tone; ${FOG_V} void main(){ vec2 d = normalize(eye.xz - a.xz); vec3 r = vec3(d.y, 0., -d.x); vec3 p = a.xyz + r * position.x * a.w + vec3(0., position.y * a.w, 0.); uv_ = vec2(position.x * 1.5 + .5, position.y); k = b.y; tone = b.x; vec4 m = viewMatrix * vec4(p, 1.); fd = -m.z; gl_Position = projectionMatrix * m; float ck = floor(a.z / float(${CH})); if (b.z > .5 && ck * float(${CH}) < rider.z + float(${SEE}) && (ck + 1.) * float(${CH}) > rider.z - 26.) gl_Position = vec4(2., 2., 2., 1.); }`,
    fragmentShader: `varying vec2 uv_; varying float k, tone; uniform sampler2D t0, t1, t2; uniform vec3 amb, sunCol; ${FOG_F} void main(){ vec4 c = k < .5 ? texture2D(t0, uv_) : k < 1.5 ? texture2D(t1, uv_) : texture2D(t2, uv_); if (c.a < .45) discard; vec3 l = c.rgb / c.a * (.72 + .5 * tone) * (amb * .42 + sunCol * .3) * mix(.62, 1.15, uv_.y); gl_FragColor = vec4(fogged(l), 1.);${OUT} }`,
  });
  const w = new T.Mesh(g, m);
  w.frustumCulled = false;
  scene.add(w);
}

/* deer in the meadow, and one that races him */
const herd = [];
{
  const look = {
    "Material.001": "#2b1a14",
    "Material.003": "#e9cfa6",
    Material: "#9a5f34",
    "Material.010": "#5c3520",
    "Material.011": "#120c0c",
  };
  const s = stagG.scene;
  dress(s, paint(look), 1.4);
  const mx = new T.AnimationMixer(s),
    A = act(mx, stagG.animations);
  s.scale.setScalar(0.42);
  scene.add(s);
  herd.push({ s, mx, A });
}
/* birds */
const birds = [];
for (let i = 0; i < 9; i++) {
  const g = new T.BufferGeometry().setAttribute(
      "position",
      new T.Float32BufferAttribute(
        [0, 0, 0.5, 0, 0, -0.4, 2, 0, -0.3, 0, 0, 0.5, -2, 0, -0.3, 0, 0, -0.4],
        3,
      ),
    ),
    b = new T.Mesh(g, new T.MeshBasicMaterial({ color: "#2a2333", side: T.DoubleSide }));
  b.frustumCulled = false;
  scene.add(b);
  birds.push(b);
}
/* dust behind the hooves, and sparks once AI gets going */
const DN = phone ? 70 : 130,
  dust = [];
{
  const t = label(64, 64, (c) => {
    const g = c.createRadialGradient(32, 32, 2, 32, 32, 31);
    g.addColorStop(0, "#fff");
    g.addColorStop(0.5, "#fff9");
    g.addColorStop(1, "#fff0");
    c.fillStyle = g;
    c.fillRect(0, 0, 64, 64);
  });
  for (let i = 0; i < DN; i++) {
    const sp = i % 3 == 0,
      m = new T.Sprite(
        new T.SpriteMaterial({
          map: t,
          color: sp ? "#7fe6ff" : "#e6c39a",
          transparent: true,
          opacity: 0,
          depthWrite: false,
          blending: sp ? T.AdditiveBlending : T.NormalBlending,
        }),
      );
    m.visible = false;
    scene.add(m);
    dust.push({ m, sp, life: 0, v: new V3() });
  }
}
let dustI = 0;
const poof = (x, y, z, sp, k) => {
  for (let n = 0; n < DN; n++) {
    const d = dust[(dustI = (dustI + 1) % DN)];
    if (d.sp != sp || d.life > 0) continue;
    d.life = 1;
    d.k = k;
    d.m.position.set(
      x + (Math.random() - 0.5) * 0.5,
      y + Math.random() * 0.15,
      z + (Math.random() - 0.5) * 0.5,
    );
    d.v.set(
      (Math.random() - 0.5) * 1.6,
      0.5 + Math.random() * 1.3,
      (Math.random() - 0.5) * 1.6 + S.v * 0.12,
    );
    d.m.visible = true;
    return;
  }
};

/* ---------- the camera ---------- */
/* chapter, angle from behind (0) round his left side, height, distance, field of view */
const SHOTS = [
  [0, 2.55, 1.5, 5.2, 46],
  [0.42, 1.5, 1.7, 5.4, 46],
  [0.9, 0.42, 2.1, 5.6, 48],
  [2.4, 0.3, 2.3, 5.8, 50],
  [3.4, 0.34, 2.0, 5.6, 48],
  [3.9, 1.05, 1.35, 5.2, 44],
  [4.6, 0.6, 1.8, 5.6, 48],
  [5.6, 0.3, 2.1, 6.4, 52],
  [6.35, 0.45, 2.1, 6.4, 50],
  [6.62, 1.25, 1.9, 6.8, 46],
  [7.2, 0.42, 2.7, 6.9, 50],
  [8, 0.28, 2.8, 6.9, 54],
  [8.8, 0.95, 2.0, 6.7, 54],
  [9.5, 0.26, 2.6, 6.7, 60],
  [10.4, 0.8, 1.7, 6.2, 60],
  [11.1, 0.22, 2.4, 6.2, 66],
  [12.3, 0.34, 2.5, 6.4, 64],
  [12.72, -0.5, 2.2, 6.6, 52],
  [13, -2.0, 1.75, 6.2, 46],
];
const eye = new V3(),
  look = new V3(),
  tmp = new V3(),
  tmp2 = new V3(),
  mtx = new T.Matrix4(),
  qt = new T.Quaternion();
let W = 0,
  Hh = 0,
  scale = 1,
  portrait = false;
function size() {
  W = innerWidth;
  Hh = innerHeight;
  R.setPixelRatio(Math.min(devicePixelRatio || 1, phone ? 1.75 : 2) * scale);
  R.setSize(W, Hh, false);
  portrait = W < Hh;
  cam.aspect = W / Hh;
  inkPx.value.set(2 / W, 2 / Hh);
}
addEventListener("resize", size);
size();
let slow = 0;

function camera(s, x, y, z, head, lift) {
  let i = 0;
  while (i < SHOTS.length - 2 && SHOTS[i + 1][0] < s.u) i++;
  const a = SHOTS[i],
    b = SHOTS[i + 1],
    k = ease((s.u - a[0]) / (b[0] - a[0])),
    f = (j) => a[j] + (b[j] - a[j]) * k;
  const fast = clamp((s.v - 6) / 13),
    ang = head + f(1),
    d = f(3) * (portrait ? 1.12 : 1) + fast * 0.5;
  tmp.set(x + Math.sin(ang) * d, 0, z - Math.cos(ang) * d);
  tmp.y = Math.max(y + f(2) + lift * 0.3, H(tmp.x, tmp.z) + 0.75);
  const shake = still ? 0 : fast * 0.05;
  tmp.x += Math.sin(s.t * 21) * shake * 0.5;
  tmp.y += Math.sin(s.t * 27) * shake;
  eye.copy(tmp);
  const ahead = Math.cos(f(1)) > 0 ? 2.6 : 0;
  look.set(x + slope(z) * ahead, y + 1.55 + lift * 0.6, z + ahead);
  cam.position.copy(eye);
  cam.fov = f(4) + (portrait ? 13 : 0);
  /* keep him above the words at the bottom */
  const cap = parseFloat(document.body.style.getPropertyValue("--capH")) || 180;
  cam.setViewOffset(W, Hh, 0, Math.min(cap * 0.42, Hh * 0.2) - 20, W, Hh);
  cam.lookAt(look);
}

let shotTaken = false;
function draw(s) {
  daylight(s.u);
  hemi.color.copy(now.sky);
  hemi.groundColor.copy(now.gnd);
  hemi.intensity = now.H;
  sun.color.copy(now.sun);
  sun.intensity = now.I;
  scene.fog.color.copy(now.fog);
  scene.fog.near = U.fogNear.value = 24;
  scene.fog.far = U.fogFar.value = now.far;
  U.sunCol.value.copy(now.sun).multiplyScalar(now.I);
  U.amb.value.copy(now.sky).multiplyScalar(now.H);
  U.time.value = s.t;
  U.glow.value = now.glow;
  sky.material.uniforms.night.value = ease((s.u - 12.2) / 0.8);

  /* where they are */
  const z = s.d,
    x = cx(z),
    y = H(x, z),
    head = Math.atan(slope(z)),
    r = riding(s.u),
    g = grown(s.u),
    b = born(s.u),
    back = s.u > OFF ? 1 - riding(s.u) : 0,
    beside = 1 - ease((s.u - MOUNT + 0.3) / 0.3) + back,
    v = Math.abs(s.v),
    jr = s.jumping ? s.jk : 0;

  /* the horse */
  horse.visible = b > 0.001;
  const in_ = 1 - b,
    hx = x + (s.u > OFF ? 1.25 * back : 1.15 * beside) + in_ * 15,
    hz = z + (s.u > OFF ? 0.6 * back : 0.25 * beside) + in_ * 13,
    hy = H(hx, hz) + s.jy * 0.3;
  horse.position.set(hx, hy, hz);
  horse.rotation.y = head + (in_ > 0.01 ? -in_ * 2.1 : 0) + (s.u > OFF ? back * -0.55 : 0);
  horse.scale.setScalar(g);
  const hv = Math.max(v, in_ > 0.01 && in_ < 0.99 ? 2.4 : 0),
    rel = hv / g;
  phase.hw += (s.dt * rel) / 1.9;
  phase.hg += (s.dt * clamp(rel / 6.4, 0.75, 1.62)) / 0.58;
  phase.idle += s.dt / 3.33;
  const gal = clamp((rel - 3.3) / 1.1),
    mov = clamp(rel / 0.5),
    hj = jr && s.u > MEET + 0.1 ? Math.sin(Math.PI * clamp(jr * 1.02)) ** 0.35 : 0;
  put(ha.Idle, (1 - mov) * (s.u > 12.8 ? 0.15 : 1), phase.idle);
  put(ha.Eating, (1 - mov) * (s.u > 12.8 ? 0.85 : 0), phase.idle * 0.55);
  put(ha.Walk, mov * (1 - gal) * (1 - hj), phase.hw);
  put(ha.Gallop, mov * gal * (1 - hj), phase.hg);
  put(ha.Gallop_Jump, hj, 0.12 + jr * 0.62);
  mixH.update(0);
  const baby = 1 - clamp((g - 0.4) / 0.6);
  hb.Head.scale.setScalar(1 + 0.34 * baby);
  tack.visible = g > 0.96 || s.u > 6.3;
  tack.scale.setScalar(tack.userData.k * (ease((s.u - 6.28) / 0.12) + 0.0001));
  const pw = power(s.u),
    pulse = 0.75 + 0.25 * Math.sin(s.t * 5);
  maneMat.emissiveIntensity = pw * 0.34 * pulse;
  brandMat.color
    .set("#fff2d8")
    .lerp(tmpC.set("#6ff0ff"), clamp(pw * 1.4))
    .multiplyScalar(1 + pw * 1.1 * pulse);
  horse.updateMatrixWorld(true);

  /* him: on foot beside it, then in the saddle */
  mtx.copy(tack.matrixWorld);
  const sad = tmp2.setFromMatrixPosition(mtx);
  const fx = x - 0.5 * clamp(born(s.u) * beside) - 0.75 * back,
    fz = z + 0.5 * back,
    fy = H(fx, fz) + (s.u > MOUNT + 0.12 ? 0 : s.jy),
    sx = sad.x,
    sy = sad.y + 0.335 * g - 0.89 + 0.12,
    sz = sad.z - 0.02;
  him.position.set(
    lerp(fx, sx, r),
    lerp(fy, sy, r) + Math.sin(Math.PI * r) * 0.75,
    lerp(fz, sz, r),
  );
  him.rotation.y = head + (s.u > OFF ? back * -0.95 : 0);
  phase.walk += (s.dt * v) / 1.55;
  phase.run += (s.dt * v) / 3.3;
  const run = clamp((v - 2.7) / 0.9),
    m1 = clamp(v / 0.5),
    ft = 1 - r,
    fastR = clamp((v - 5) / 6),
    fj = jr && r < 0.5 ? Math.sin(Math.PI * clamp(jr)) ** 0.4 : r > 0.02 && r < 0.98 ? 0.8 : 0;
  put(ra.Idle, ft * (1 - m1) * (1 - fj), s.t / 4.2);
  put(ra.Walk, ft * m1 * (1 - run) * (1 - fj), phase.walk);
  put(ra.Run, ft * m1 * run * (1 - fj), phase.run);
  put(ra.Jump, ft * fj, 0.3 + 0.35 * (jr || r));
  put(ra.Ride, r * (1 - fastR), gal > 0.5 ? phase.hg : phase.hw);
  put(ra.RideFast, r * fastR, phase.hg);
  mixR.update(0);
  const gk = Math.sin(Math.PI * clamp(s.grab)) * 0.95;
  if (gk > 0) for (const n in grabPose) rb[n]?.quaternion.slerp(grabPose[n], gk);
  him.updateMatrixWorld(true);

  /* reins */
  reins.visible = r > 0.95;
  if (reins.visible) {
    const mouth = hb.Head.localToWorld(tmp.set(0, 0, 0)).clone(),
      L = rb.HandL.getWorldPosition(new V3()),
      Q = rb.HandR.getWorldPosition(new V3()),
      p = reins.geometry.attributes.position;
    for (let i = 0; i < 26; i++) {
      const k = i < 13 ? i / 12 : (25 - i) / 12,
        h = i < 13 ? L : Q,
        side = i < 13 ? 0.13 : -0.13;
      p.setXYZ(
        i,
        lerp(h.x, mouth.x + side * g, k),
        lerp(h.y, mouth.y - 0.12, k) - Math.sin(Math.PI * k) * 0.16,
        lerp(h.z, mouth.z + 0.18, k),
      );
    }
    p.needsUpdate = true;
  }

  /* scarf */
  {
    const root = rb.Neck.getWorldPosition(tmp).clone();
    root.y += 0.03;
    const wind = tmp2.set(
      -Math.sin(head) * (0.35 + v),
      -1.15 + v * 0.07,
      -(0.35 + v) * Math.cos(head),
    );
    if (s.u > OFF) wind.set(0.9, -0.9, 0.3);
    if (rib[0].distanceTo(root) > 1.5 || rib[RIB - 1].distanceTo(root) > 3)
      rib.forEach((p) => p.copy(root));
    rib[0].copy(root);
    const len = 0.115,
      a = scarf.geometry.attributes.position;
    for (let i = 1; i < RIB; i++) {
      const w = wind.clone().normalize();
      w.y += Math.sin(s.t * (5 + v * 0.7) - i * 0.95) * 0.3 * (i / RIB);
      w.x += Math.cos(s.t * (4.3 + v * 0.6) - i * 0.8) * 0.34 * (i / RIB);
      rib[i].lerp(
        rib[i - 1].clone().addScaledVector(w.normalize(), len),
        still ? 1 : 1 - Math.exp(-s.dt * 26),
      );
      const q = rib[i]
        .clone()
        .sub(rib[i - 1])
        .normalize();
      rib[i].copy(rib[i - 1]).addScaledVector(q, len);
    }
    for (let i = 0; i < RIB; i++) {
      const w = 0.055 + 0.035 * (i / RIB);
      a.setXYZ(i * 2, rib[i].x + w * Math.cos(head), rib[i].y + w * 0.7, rib[i].z);
      a.setXYZ(i * 2 + 1, rib[i].x - w * Math.cos(head), rib[i].y - w * 0.7, rib[i].z);
    }
    a.needsUpdate = true;
    scarf.geometry.computeVertexNormals();
  }

  /* things to pick up */
  const reach = lerp(17, 60, (v - 2) / 12);
  const pack = rb.Chest.getWorldPosition(new V3());
  for (const o of spots) {
    const got = o.it.d <= s.d + 0.6,
      dz = o.it.d - s.d;
    if (got) o.fly = Math.min(1, o.fly + s.dt * 2.6);
    else o.fly = 0;
    if (still && got) o.fly = 1;
    o.g.visible = o.fly < 1 && dz < 62 && dz > -40;
    if (!o.g.visible) continue;
    const bob = still ? 0 : Math.sin(s.t * 2.4 + o.it.id) * 0.07;
    o.spin.rotation.y = s.t * 1.4 + o.it.id;
    if (o.fly) {
      const k = ease(o.fly);
      tmp.copy(pack).sub(o.g.position);
      o.spin.position.set(
        tmp.x * k,
        lerp(o.y, tmp.y + 0.1, k) + Math.sin(Math.PI * k) * 0.55,
        tmp.z * k,
      );
      o.spin.children[0].parent.scale.setScalar(o.spin.userData.k * (1 - 0.75 * k));
      o.tag.material.opacity = 1 - o.fly * 3;
      o.ring.material.opacity = 0;
    } else {
      o.spin.userData.k ||= o.spin.scale.x;
      o.spin.scale.setScalar(o.spin.userData.k);
      o.spin.position.set(0, o.y + bob, 0);
      const far_ = Math.hypot(o.g.position.x - eye.x, o.g.position.z - eye.z),
        k = clamp(far_ / 9, 0.62, 2.6) * (portrait ? 0.88 : 0.78);
      o.tag.position.y = o.y + 0.44 + bob;
      o.tag.scale.set(0.853 * k, k, 1);
      const next = o.it.id - (s.bag || 0);
      o.tag.material.opacity =
        clamp((reach - dz) / (reach * 0.3)) * clamp((far_ - 1.2) / 1.2) * clamp(5.5 - next);
      o.tag.position.y += next % 2 ? 0.34 * clamp((far_ - 9) / 12) * k : 0;
      o.ring.position.y = 0.05;
      o.ring.material.opacity = 0.55 + 0.35 * Math.sin(s.t * 4 + o.it.id);
      o.ring.scale.setScalar(1 + 0.12 * Math.sin(s.t * 4 + o.it.id));
    }
  }
  for (const { l, c } of cups) {
    c.visible = s.d < l.d;
    c.rotation.y = s.t * 2;
  }

  /* the camp */
  const night = ease((s.u - 12.2) / 0.7);
  fireLight.intensity = night * (20 + Math.sin(s.t * 13) * 5 + Math.sin(s.t * 7.3) * 5);
  camp.fire.scale.y = camp.fire.scale.x * (1 + Math.sin(s.t * 11) * 0.06);

  /* deer: one grazes, then runs with him */
  {
    const h = herd[0],
      race = ease((s.u - 8.75) / 0.25) * (1 - ease((s.u - 10.6) / 0.4)),
      d =
        s.u < 8.2
          ? distAt(6.9) + 5
          : s.d + lerp(16, 3.5 + Math.sin(s.u * 5) * 2, race) + ease((s.u - 10.6) / 0.4) * 26,
      q = s.u < 8.2 ? 6.4 : lerp(12, 5.2, race) + ease((s.u - 10.6) / 0.4) * 16,
      X = cx(d) + q;
    h.s.visible = Math.abs(d - s.d) < 60 && s.u < 11.1 && s.u > 5;
    h.s.position.set(X, H(X, d), d);
    h.s.rotation.y = s.u < 8.2 ? 2.2 : Math.atan(slope(d));
    const run2 = s.u < 8.2 ? 0 : clamp(v / 3);
    put(h.A.Eating, 1 - run2, s.t / 12);
    put(h.A.Gallop, run2, s.t / 0.44);
    h.mx.update(0);
  }
  birds.forEach((o, i) => {
    const a = s.t * 0.11 + i * 0.21;
    o.position.set(
      x - 60 + Math.sin(a) * 95,
      34 + i * 2.3 + Math.sin(a * 3) * 3,
      z + 120 + Math.cos(a) * 60 + i * 5,
    );
    o.rotation.y = a + Math.PI / 2;
    const p = o.geometry.attributes.position,
      f = Math.sin(s.t * 6 + i) * 0.9;
    p.setY(2, f);
    p.setY(4, f);
    p.needsUpdate = true;
  });

  /* dust */
  if (!still && v > 1 && !s.jumping) {
    const k = clamp(v / 14),
      n = Math.random() < s.dt * (5 + 60 * k) ? 1 + Math.floor(k * 2) : 0;
    for (let i = 0; i < n; i++) poof(x, y, z - 0.6 - Math.random(), false, 0.35 + k);
    if (pw > 0.1 && Math.random() < s.dt * 60 * pw)
      poof(x, y + 0.2 + Math.random() * 1.2, z - 0.8, true, pw);
  }
  for (const o of dust) {
    if (o.life <= 0) continue;
    o.life -= s.dt * (o.sp ? 1.9 : 1.15);
    o.m.position.addScaledVector(o.v, s.dt);
    const k = 1 - o.life;
    o.m.scale.setScalar(o.sp ? 0.1 * o.life + 0.03 : (0.3 + 1.5 * k) * (0.5 + o.k));
    o.m.material.opacity = o.sp ? o.life : 0.36 * o.life * clamp(k * 8) * o.k;
    if (o.life <= 0) o.m.visible = false;
  }

  for (const [k, I, small] of groves)
    I.visible = small ? k * CH < z + SEE * 1.5 && (k + 1) * CH > z - 26 : isNear(k, z);
  camera(s, him.position.x, lerp(y, y + 0.55, r) + s.jy * 0.5, z, head, r);
  U.eye.value.copy(cam.position);
  U.rider.value.set(x, y, z);
  range.position.set(cam.position.x * 0.94, 0, cam.position.z * 0.93);
  clouds.forEach((c, i) =>
    c.material.color
      .copy(now.sun)
      .lerp(tmpC.set("#ffffff"), 0.35)
      .multiplyScalar(0.72 + 0.28 * (1 - night))
      .lerp(now.hor, 0.18 + night * 0.4),
  );
  sun.target.position.set(x, y, z + 3);
  sun.position.copy(sun.target.position).addScaledVector(now.dir, 40);

  /* the photograph for the poster */
  if (s.u > LAST - 0.14 && !shotTaken) {
    shotTaken = true;
    face();
  }
  R.render(scene, cam);

  /* slower machines get fewer pixels, never less than sharp enough to read */
  slow = lerp(slow, s.dt, 0.04);
  if (s.t > 4 && slow > 0.03 && scale > 0.62) {
    scale -= 0.12;
    slow = 0.016;
    if (scale < 0.8) grass.geometry.instanceCount = grassN * 0.6;
    size();
  }
}
const tmpC = C(0);
function face() {
  const c = new T.PerspectiveCamera(22, 440 / 360, 0.1, 400),
    h = rb.Head.getWorldPosition(new V3()),
    a = him.rotation.y - 0.35;
  c.position.set(h.x + Math.sin(a) * 2.5, h.y + 0.02, h.z + Math.cos(a) * 2.5);
  c.lookAt(h.x, h.y + 0.02, h.z);
  const o = [R.getPixelRatio(), sun.intensity, hemi.intensity, hemi.color.clone()];
  sun.intensity = 2.2;
  hemi.intensity = 2.6;
  hemi.color.set("#ffffff");
  R.setPixelRatio(1);
  R.setSize(440, 360, false);
  spots.forEach((s) => (s.g.visible = false));
  R.render(scene, c);
  const g = $("face").getContext("2d");
  g.filter = "sepia(.85) contrast(1.15) saturate(1.1)";
  g.drawImage(canvas, 0, 0, 440, 360);
  g.filter = "none";
  g.globalCompositeOperation = "multiply";
  g.fillStyle = "#efcf94";
  g.fillRect(0, 0, 440, 360);
  sun.intensity = o[1];
  hemi.intensity = o[2];
  hemi.color.copy(o[3]);
  size();
}

if (location.hash == "#lab")
  window.RIDE = {
    T,
    S,
    scene,
    cam,
    R,
    draw,
    him,
    horse,
    scarf,
    reins,
    phase,
    rb,
    hb,
    props,
    plain,
    dress,
    part,
    herd,
    size,
    inkPx,
    sun,
    hemi,
    paint,
  };
start(draw);
