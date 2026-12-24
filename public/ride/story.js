/* The ride: one story, told by both V5 (3D) and V6 (drawn).
   Scrolling moves time, `u`, which counts chapters. How far he gets in that time depends on how
   fast AI was moving, so the same scroll is a stroll in 2020 and a gallop in 2026. */
(() => {
  const $ = (id) => document.getElementById(id);
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * clamp(k);
  const ease = (k) => ((k = clamp(k)), k * k * (3 - 2 * k));
  const rnd = (n) => {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const LAST = PLACES.length - 1;
  const PXQ = 330; // pixels of scroll for one moment

  /* metres per second at full stretch in each chapter: this is the pace of AI */
  const PACE = [1.9, 1.9, 2.0, 2.2, 2.0, 4.1, 5.4, 3.4, 8, 12, 14.5, 17, 19.5, 0.4];
  const GAIT = [
    "Walking alone",
    "Walking alone",
    "Walking alone",
    "Walking alone",
    "Walking with AI",
    "Running with AI",
    "Running faster together",
    "Riding, slowly",
    "Riding faster",
    "Galloping",
    "Galloping",
    "Full gallop",
    "Full gallop",
    "Resting",
  ];
  const TITLE = [
    ["It starts with a walk", "One man, one bag, one long trail. Press → for the next find."],
    ["It starts with a question", "How do computers work, and can they learn?"],
    [
      "My first job: teaching models to see",
      "Models that turn scientific images into text, for readers who cannot see them.",
    ],
    ["The part people touch", "Screens that stay fast, clear and in order."],
    [
      "November 2022. A star falls, and it has legs",
      "ChatGPT arrives. It is young, clumsy, and will not go away.",
    ],
    [
      "It learns to run, so I run",
      "Live messaging, built from an empty folder, with a foal at my side.",
    ],
    ["It keeps up with me now", "Five stores, each good at one thing."],
    ["Big enough to carry me", "I get on. We take it slowly and look at everything first."],
    ["It thinks before it jumps", "Two clouds, one move, and people using it all the way."],
    ["I hold the reins, it runs", "Coding agents reach the terminal. I direct, check and ship."],
    ["Pictures and video, at a gallop", "Render it, shrink it, stream it."],
    ["Models with a job to do", "Small where possible, large where needed, tested either way."],
    [
      "Faster than I can read",
      "A search engine from first principles, and a gem that never loses a job.",
    ],
    ["Everything I picked up still shines", ""],
  ];

  /* what lies on the trail. Every tool is a real object. */
  const PROP = {
    "Computer science": "book",
    "Deep learning": "crystal",
    PyTorch: "torch",
    Autoencoders: "chest",
    Evaluation: "scroll",
    Flutter: "phone",
    Dart: "dart",
    "Next.js": "bolt",
    "Ruby on Rails": "necklace",
    Ruby: "gem",
    Sidekiq: "can",
    NestJS: "crown",
    TypeScript: "bookopen",
    "Socket.IO": "bolt",
    BullMQ: "pot",
    NATS: "radio",
    k6: "hammer",
    Redis: "crate",
    "MySQL / Aurora": "chest",
    OpenSearch: "lamp",
    MongoDB: "jar",
    Dragonfly: "snow",
    Prometheus: "torch",
    Grafana: "compass",
    Loki: "roll",
    OpenTelemetry: "compass",
    Tempo: "potion",
    Kubernetes: "crate",
    AWS: "tank",
    Azure: "crystal",
    CloudFront: "star",
    "AWS Lambda": "battery",
    Helm: "compass",
    Terraform: "scroll",
    "Argo CD": "coin",
    "GitHub Actions": "hammer",
    KEDA: "battery",
    APISIX: "lock",
    Karpenter: "crate",
    CircleCI: "ring",
    Jenkins: "pot",
    FFmpeg: "gas",
    "libvips / sharp": "gem",
    Go: "bottle",
    Chromium: "coin",
    Asynq: "roll",
    Remotion: "necklace",
    Python: "potion",
    "ONNX Runtime": "tank",
    "RMBG-1.4": "redbook",
    SCRFD: "lamp",
    Gemini: "star",
    JEV: "ring",
    "Sarvam and VEED": "radio",
    Seeker: "lamp",
    "sidekiq-assured-jobs": "lock",
  };
  /* each thing wears the colour its tool is known by */
  const TINT = {
    "Computer science": "#2f5fb3",
    "Deep learning": "#2f80ed",
    PyTorch: "#ee4c2c",
    Autoencoders: "#7a4bd0",
    Evaluation: "#e8d3a2",
    Flutter: "#36b6f0",
    Dart: "#0175c2",
    "Next.js": "#23232a",
    "Ruby on Rails": "#d30001",
    Ruby: "#cc342d",
    Sidekiq: "#b1003e",
    NestJS: "#e0234e",
    TypeScript: "#3178c6",
    "Socket.IO": "#2b2b33",
    BullMQ: "#c8372d",
    NATS: "#27aae1",
    k6: "#7d64ff",
    Redis: "#e2352a",
    "MySQL / Aurora": "#00758f",
    OpenSearch: "#0b6fc2",
    MongoDB: "#13aa52",
    Dragonfly: "#7c4dff",
    Prometheus: "#e6522c",
    Grafana: "#f46800",
    Loki: "#f5a800",
    OpenTelemetry: "#4a62d8",
    Tempo: "#f2711c",
    Kubernetes: "#326ce5",
    AWS: "#ff9900",
    Azure: "#0078d4",
    CloudFront: "#8c4fff",
    "AWS Lambda": "#ff9900",
    Helm: "#1b3fa0",
    Terraform: "#7b42bc",
    "Argo CD": "#ef7b4d",
    "GitHub Actions": "#2088ff",
    KEDA: "#326de6",
    APISIX: "#e8433e",
    Karpenter: "#4e7fd8",
    CircleCI: "#1f9e63",
    Jenkins: "#d24939",
    FFmpeg: "#128a1c",
    "libvips / sharp": "#8fc31f",
    Go: "#00add8",
    Chromium: "#4587f3",
    Asynq: "#2f6fde",
    Remotion: "#0b84f3",
    Python: "#3776ab",
    "ONNX Runtime": "#5b6b86",
    "RMBG-1.4": "#e0447c",
    SCRFD: "#f2b01e",
    Gemini: "#4a86f7",
    JEV: "#c98a2b",
    "Sarvam and VEED": "#f26a21",
    Seeker: "#22a06b",
    "sidekiq-assured-jobs": "#b1003e",
  };
  const ITEMS = [];
  PLACES.forEach((p, i) => {
    const r = p.rooms || [];
    r.forEach((o, j) => {
      ITEMS.push({
        n: o.n,
        k: o.k,
        o: o.o,
        i,
        u: i - 0.4 + (0.8 * (j + 0.5)) / r.length,
        prop: PROP[o.n] || "crate",
        tint: TINT[o.n],
        id: ITEMS.length,
      });
    });
  });

  /* ---- moments. The trail is a string of them: ride, reach it, stop the clock, take it, ride on.
   One press or one flick of scroll is one moment, so nothing goes by unseen. How far apart they lie
   is how fast AI was moving. ---- */
  const GAP = [0, 2.4, 2.4, 2.5, 2.6, 6.5, 8, 5.4, 12, 15, 17, 19, 21, 12];
  const BEATS = [{ u: 0, d: 0, kind: "start", ch: 0 }];
  const beat = (kind, u, gap, ch, more) =>
    BEATS.push({ kind, u, ch, d: BEATS.at(-1).d + gap, gap, ...more });
  for (const it of ITEMS) {
    if (it.i == 4 && !BEATS.some((b) => b.kind == "star")) {
      beat("star", 3.42, 2.4, 3);
      beat("meet", 3.62, 0.9, 4);
    }
    if (it.i == 7 && !BEATS.some((b) => b.kind == "mount")) beat("mount", 6.56, 5, 7);
    beat("item", it.u, GAP[it.i], it.i, { it });
    it.b = BEATS.length - 1;
  }
  beat("camp", 12.9, 13, 13);
  beat("sky", 12.97, 0, 13);
  beat("poster", 13, 0, 13);
  const Q = BEATS.length - 1,
    STAR = BEATS.findIndex((b) => b.kind == "star"),
    MEETB = STAR + 1,
    MOUNTB = BEATS.findIndex((b) => b.kind == "mount"),
    CAMP = Q - 2;
  /* inside a moment he covers most of the ground in the middle and hardly moves at the ends */
  const SLOW = 0.34;
  const glide = (f) => SLOW * f + (1 - SLOW) * f * f * (3 - 2 * f);
  const slopeOf = (f) => SLOW + (1 - SLOW) * 6 * f * (1 - f);
  const at = (q) => {
    q = clamp(q, 0, Q);
    const i = Math.min(Q - 1, Math.floor(q)),
      f = q - i,
      a = BEATS[i],
      b = BEATS[i + 1];
    return {
      u: a.u + (b.u - a.u) * f,
      d: a.d + (b.d - a.d) * glide(f),
      f,
      i,
      rush: slopeOf(f) / 1.33,
    };
  };
  const qOf = (u) => {
    let i = 0;
    while (i < Q - 1 && BEATS[i + 1].u < u) i++;
    return i + clamp((u - BEATS[i].u) / (BEATS[i + 1].u - BEATS[i].u || 1));
  };
  const distAt = (u) => at(qOf(u)).d;
  const END = BEATS[Q].d;
  const pace = (u) => {
    const i = Math.floor(clamp(u, 0, LAST)),
      k = ease((u - i - 0.25) / 0.5);
    return lerp(PACE[i], PACE[Math.min(LAST, i + 1)], k);
  };
  for (const it of ITEMS) it.d = BEATS[it.b].d;

  /* the horse */
  const born = (q) => ease((q - MEETB + 0.75) / 0.5); // stands up out of the light
  const grown = (u) => lerp(0.4, 1, ease((u - 4.1) / 2.3)) + 0.06 * ease((u - 8) / 4);
  const riding = (q) => ease((q - MOUNTB + 0.62) / 0.42) * (1 - ease((q - CAMP + 0.3) / 0.25));
  const power = (u) => ease((u - 7.5) / 4.5) * (1 - ease((u - 12.85) / 0.1));
  /* where a thing is in its short life: a = moments since he reached it */
  const life = (a) => ({
    throw: clamp((a + 0.36) / 0.13), // the rope flies out, or his hand
    pull: ease((a + 0.2) / 0.17), // and brings it in
    show: ease((a + 0.16) / 0.13) * (1 - ease((a - 0.13) / 0.12)), // it is held up to be seen
    stow: ease((a - 0.14) / 0.17), // and goes into the bag
  });

  /* the last picture: he and the horse, drawn in the sky by the tools themselves */
  const STARS = {
    h: 0.707,
    line: [
      [1.0, 0.296],
      [0.924, 0.202],
      [0.84, 0.175],
      [0.827, 0.194],
      [0.544, 0.232],
      [0.562, 0.173],
      [0.675, 0.155],
      [0.663, 0.128],
      [0.636, 0.15],
      [0.577, 0.146],
      [0.584, 0.052],
      [0.628, 0.061],
      [0.581, 0.003],
      [0.544, 0.0],
      [0.481, 0.04],
      [0.517, 0.042],
      [0.52, 0.071],
      [0.451, 0.136],
      [0.458, 0.162],
      [0.493, 0.178],
      [0.478, 0.222],
      [0.357, 0.2],
      [0.269, 0.224],
      [0.178, 0.215],
      [0.069, 0.241],
      [0.0, 0.285],
      [0.236, 0.253],
      [0.212, 0.369],
      [0.143, 0.419],
      [0.093, 0.525],
      [0.045, 0.544],
      [0.047, 0.581],
      [0.084, 0.567],
      [0.178, 0.453],
      [0.215, 0.443],
      [0.152, 0.645],
      [0.163, 0.673],
      [0.187, 0.685],
      [0.232, 0.513],
      [0.328, 0.407],
      [0.367, 0.392],
      [0.5, 0.428],
      [0.606, 0.429],
      [0.613, 0.641],
      [0.641, 0.707],
      [0.682, 0.704],
      [0.65, 0.633],
      [0.667, 0.5],
      [0.785, 0.668],
      [0.828, 0.652],
      [0.769, 0.591],
      [0.695, 0.406],
      [0.715, 0.365],
      [0.823, 0.301],
      [0.936, 0.315],
      [0.975, 0.343],
    ],
    at: [
      [1.0, 0.296],
      [0.942, 0.224],
      [0.856, 0.18],
      [0.759, 0.203],
      [0.709, 0.21],
      [0.655, 0.217],
      [0.591, 0.226],
      [0.559, 0.183],
      [0.62, 0.164],
      [0.675, 0.155],
      [0.578, 0.133],
      [0.619, 0.05],
      [0.571, 0.002],
      [0.504, 0.026],
      [0.51, 0.08],
      [0.468, 0.12],
      [0.479, 0.219],
      [0.421, 0.212],
      [0.364, 0.202],
      [0.306, 0.214],
      [0.249, 0.222],
      [0.119, 0.229],
      [0.0, 0.285],
      [0.067, 0.275],
      [0.185, 0.259],
      [0.219, 0.335],
      [0.185, 0.389],
      [0.127, 0.454],
      [0.047, 0.567],
      [0.125, 0.518],
      [0.189, 0.45],
      [0.194, 0.511],
      [0.161, 0.615],
      [0.187, 0.685],
      [0.218, 0.566],
      [0.255, 0.488],
      [0.308, 0.43],
      [0.364, 0.394],
      [0.427, 0.408],
      [0.483, 0.423],
      [0.541, 0.428],
      [0.607, 0.449],
      [0.609, 0.52],
      [0.611, 0.574],
      [0.618, 0.654],
      [0.641, 0.707],
      [0.653, 0.609],
      [0.68, 0.519],
      [0.752, 0.621],
      [0.828, 0.652],
      [0.748, 0.538],
      [0.715, 0.456],
      [0.715, 0.365],
      [0.788, 0.322],
      [0.871, 0.307],
      [0.936, 0.315],
    ],
  };

  /* logs to jump, in the fast part between two finds, each with a coffee above it */
  const COFFEE = [
    "The first coding agent.",
    "Unlimited context.",
    "No tokens needed.",
    "Never hallucinates. You do.",
    "Runs on my machine.",
    "Latency: three minutes.",
    "Ships on Fridays.",
  ];
  const LOGS = [5.1, 6.0, 8.3, 9.42, 10.3, 11.3, 12.0].map((u, id) => {
    const i = Math.max(MEETB + 1, Math.floor(qOf(u)));
    return { d: (BEATS[i].d + BEATS[i + 1].d) / 2 + 0.6, u: at(i + 0.5).u, q: i + 0.5, id };
  });
  /* tools without a logo of their own get their drawing from the other versions */
  const icon = (o) => {
    const d = document.createElement("div");
    d.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="120" viewBox="0 0 120 80"><style>*{stroke:#4a3b52;stroke-width:2;fill:none;stroke-linejoin:round}.f,.f *{fill:#ffd98a}.d,.d *{fill:#8fc7e8}.r{fill:#f2664f}.rk{stroke:#f2664f;stroke-width:3.6}.k,.n{fill:none}</style>${OBJ[o]}</svg>`;
    return new XMLSerializer().serializeToString(d.firstElementChild);
  };
  const LOGOS = {};
  for (const it of ITEMS) {
    const m = new Image();
    m.src = "data:image/svg+xml," + encodeURIComponent(LOGO[it.n] || icon(it.o));
    LOGOS[it.n] = m;
  }

  /* ---- the state both versions draw from ---- */
  const S = {
    qv: 0,
    flow: 0,
    q: 0,
    goal: 0,
    u: 0,
    d: 0,
    v: 0,
    rush: 0,
    t: 0,
    w: 0,
    dt: 0,
    wdt: 0,
    n: 0,
    jy: 0,
    jumping: 0,
    jk: 0,
    bag: 0,
    rest: 9,
    fin: 0,
    ready: false,
  };
  let auto = false,
    bagged = -1,
    chapter = -1,
    shown = null,
    idle = 0,
    lastY = -1;

  const track = $("track"),
    dialog = $("dlg");
  track.style.height = `calc(${Q * PXQ}px + 100vh)`;
  const scrollToQ = (q) => scrollTo({ top: q * PXQ, behavior: "instant" });

  const jumpNow = () => {
    if (S.jumping || S.q > CAMP - 0.6 || !S.ready || Math.abs(S.q - MOUNTB) < 0.7) return;
    S.jumping = 1;
    S.jk = 0;
  };
  /* to a moment: a neighbour is ridden to, anything further is a cut that lands just before it */
  const go = (q) => {
    q = clamp(Math.round(q), 0, Q);
    S.goal = q;
    auto = false;
    mark();
    scrollToQ(q);
    lastY = scrollY;
    idle = 1;
    if (still || Math.abs(q - S.q) <= 2.2) return;
    cut(q);
  };
  let cutting = false;
  const cut = (q) => {
    if (cutting) return;
    cutting = true;
    $("stage").classList.add("cut");
    setTimeout(() => {
      S.q = clamp(q + (q > S.q ? -0.62 : 0.3), 0, Q);
      S.v = S.qv = 0;
      setTimeout(() => {
        $("stage").classList.remove("cut");
        cutting = false;
      }, 140);
    }, 280);
  };
  const chapterQ = (i) => (i ? BEATS.findIndex((b) => b.ch == i) : 0);
  const mark = () => {
    $("ride").setAttribute("aria-pressed", auto);
    $("ride").firstElementChild.textContent = auto
      ? "Pause"
      : S.q > Q - 0.5
        ? "Ride again"
        : "Ride";
  };

  function chapterIs(n) {
    chapter = n;
    const p = PLACES[n],
      [h, line] = TITLE[n],
      w = $("words");
    w.replaceChildren();
    const h2 = document.createElement("h2");
    h2.textContent = h;
    w.append(h2);
    if (line) {
      const el = document.createElement("p");
      el.textContent = line;
      w.append(el);
    }
    if (p.links) {
      const nav = document.createElement("nav");
      for (const [a, b] of p.links) {
        const el = document.createElement("a");
        el.href = b;
        el.textContent = a;
        nav.append(el);
      }
      w.append(nav);
    }
    $("me").textContent = p.who;
    $("ai").textContent = p.ai;
    $("gait").textContent = GAIT[n];
    document.body.style.setProperty("--pace", PACE[n] / 19.5);
    [...$("trail").children].forEach((b, i) => {
      b.classList.toggle("done", i < n);
      i == n ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current");
    });
    $("prev").disabled = n == 0;
    $("next").disabled = n == LAST;
    $("stage").classList.toggle("end", n == LAST);
    mark();
  }

  /* the card that says what he has just found */
  const card = (key, name, text, img, no) => {
    if (shown == key) return;
    shown = key;
    const el = $("got");
    $("stage").classList.toggle("found", !!name);
    if (!name) return el.classList.remove("pop");
    el.replaceChildren();
    if (img) {
      const m = document.createElement("img");
      m.src = img.src;
      m.alt = "";
      el.append(m);
    }
    const box = document.createElement("div"),
      b = document.createElement("b"),
      p = document.createElement("span");
    b.textContent = name;
    p.textContent = text;
    box.append(b, p);
    el.append(box);
    if (no) {
      const i = document.createElement("i");
      i.textContent = no;
      el.append(i);
    }
    el.classList.remove("pop");
    void el.offsetWidth;
    el.classList.add("pop");
  };

  /* moves time on, then hands over to whoever draws */
  /* only touch the page when something has changed */
  const seen = {};
  const once = (k, v, f) => seen[k] !== v && ((seen[k] = v), f(v));
  let dts = 1 / 60;
  function tick(dt) {
    /* an even clock: one late frame must not show as a jolt */
    dts += (Math.min(dt, 0.05) - dts) * 0.2;
    dt = dts;
    S.dt = dt;
    S.t += dt;
    const open = dialog.open;
    if (auto && !open) S.goal = Q;
    else {
      const y = scrollY;
      if (Math.abs(y - lastY) > 1) idle = 0;
      else idle += dt;
      lastY = y;
      const raw = clamp(y / PXQ, 0, Q);
      /* let go, and he settles on the nearest find */
      S.goal = clamp(idle > 0.16 ? Math.round(raw + (raw > S.q ? 0.2 : -0.2)) : raw, 0, Q);
    }
    const was = S.q,
      gap = S.goal - S.q;
    if (still) S.q = Math.round(S.goal);
    else if (Math.abs(gap) > 7 && !cutting && !auto) cut(S.goal);
    else {
      /* he slows for each find and picks up again after it, on one smooth curve. Riding by itself
         it slows more, so the card can be read, but never stops */
      const by = 0.5 + 0.5 * Math.cos((S.q + 0.05) * Math.PI * 2),
        hurry = auto ? 0 : clamp(Math.abs(gap) - 1),
        top =
          (auto ? 0.56 : 0.74) *
          lerp(1, auto ? 0.3 : 0.5, by * (1 - 0.7 * hurry)) *
          (1 + 0.6 * hurry) *
          (gap < 0 ? 1.6 : 1),
        want = open ? 0 : clamp(gap * 2.4, -top, top);
      S.qv += (want - S.qv) * (1 - Math.exp(-dt * 9));
      S.q = clamp(S.q + S.qv * dt, 0, Q);
      if (Math.abs(gap) < 0.002 && Math.abs(S.qv) < 0.02) ((S.q = S.goal), (S.qv = 0));
      if (auto && S.q >= Q - 0.002) {
        auto = false;
        scrollToQ(Q);
        lastY = scrollY;
        mark();
      }
    }
    S.flow += ((Math.abs(gap) > 0.07 ? 1 : 0) - S.flow) * (1 - Math.exp(-dt * 4.5));
    const p = at(S.q),
      d0 = S.d;
    S.u = p.u;
    S.d = p.d;
    S.moving = Math.abs(S.q - was) > 1e-5;
    S.rest = S.moving ? 0 : S.rest + dt;
    S.v = lerp(S.v, dt ? (S.d - d0) / dt : 0, 1 - Math.exp(-dt * 10));
    /* how fast the world itself runs: almost stopped at a find */
    S.rush = lerp(S.rush, clamp((p.rush * Math.abs(S.qv)) / 0.5), 1 - Math.exp(-dt * 6));
    S.wdt = dt * lerp(0.35, 1, S.rush);
    S.w += S.wdt;
    S.near = S.q - Math.round(S.q);

    for (const l of LOGS)
      if (
        !S.jumping &&
        S.moving &&
        S.q > was &&
        S.q < l.q &&
        l.q - S.q < clamp(S.qv * 0.45, 0.1, 0.32)
      )
        jumpNow();
    if (S.jumping) {
      S.jk += dt / 0.95;
      S.jy = Math.max(0, 4 * 1.15 * S.jk * (1 - S.jk)) * (S.q > MOUNTB ? 1.15 : 0.75);
      if (S.jk >= 1) S.jumping = S.jy = 0;
    }

    /* the bag, and the card */
    let b = 0;
    while (b < ITEMS.length && ITEMS[b].b <= S.q + 0.02) b++;
    if (b != bagged) {
      bagged = S.bag = b;
      $("count").textContent = b;
    }
    const it = BEATS[Math.round(S.q)].it;
    if (it && S.near > -0.17 && S.near < 0.3)
      card("i" + it.id, it.n, it.k, LOGOS[it.n], `${it.id + 1}/${ITEMS.length}`);
    else {
      const l = LOGS.find((l) => S.q > l.q && S.q < l.q + 0.3);
      if (l && S.moving) card("c" + l.id, "+1 coffee", COFFEE[l.id]);
      else card(null);
    }

    S.n = BEATS[Math.round(S.q)].ch;
    if (S.n != chapter) chapterIs(S.n);
    once("prev", !auto && S.goal < 0.5, (v) => ($("prev").disabled = v));
    once("next", S.q > Q - 0.5, (v) => ($("next").disabled = v));
    S.fin = clamp(S.q - CAMP, 0, 2);
    once("hero", Math.round(clamp(S.q / 0.5) * 50) / 50, (v) => {
      $("hero").style.opacity = 1 - v;
      $("hero").style.visibility = v == 1 ? "hidden" : "";
    });
    once("era", S.q > 0.6 && S.q < CAMP ? 1 : 0, (v) => ($("era").style.opacity = v));
    once("poster", S.q > Q - 0.25, (v) => $("poster").classList.toggle("on", v));
    once("end", S.q > CAMP + 0.4, (v) => $("stage").classList.toggle("end", v));
  }

  /* ---- controls ---- */
  PLACES.forEach((p, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", p.n);
    b.innerHTML = `<span>${p.n}</span>`;
    b.onclick = () => go(chapterQ(i));
    $("trail").append(b);
  });
  const step = (k) => go((auto ? Math.round(S.q) : Math.round(S.goal)) + k);
  $("prev").onclick = () => step(-1);
  $("next").onclick = () => step(1);
  $("ride").onclick = () => {
    if (S.q > Q - 0.5) return go(0);
    auto = !auto;
    idle = 1;
    if (!auto) go(Math.ceil(S.q - 0.3));
    mark();
  };
  $("jump").onclick = jumpNow;
  $("c").addEventListener("click", jumpNow);
  const stop = () => {
    if (!auto) return;
    auto = false;
    scrollToQ(S.q);
    lastY = scrollY;
    mark();
  };
  addEventListener("wheel", stop, { passive: true });
  /* a tap only jumps; a drag takes over from where he is */
  addEventListener("touchstart", () => auto && scrollToQ(S.q), { passive: true });
  addEventListener(
    "touchmove",
    () => {
      if (!auto) return;
      auto = false;
      lastY = scrollY;
      mark();
    },
    { passive: true },
  );
  addEventListener("keydown", (e) => {
    if (document.querySelector("dialog[open]") || e.target.closest?.("button,a,summary")) return;
    if (e.key == " " || e.key == "ArrowUp") {
      e.preventDefault();
      jumpNow();
    } else if (e.key == "ArrowRight") step(1);
    else if (e.key == "ArrowLeft") step(-1);
  });

  /* the bag, opened */
  $("bag").onclick = () => {
    const box = $("things");
    box.replaceChildren();
    $("bagnote").textContent = bagged
      ? `${bagged} of ${ITEMS.length} picked up so far. What I use each one for:`
      : "Empty so far. Scroll and start walking.";
    PLACES.forEach((p, i) => {
      const mine = ITEMS.slice(0, bagged).filter((x) => x.i == i);
      if (!mine.length) return;
      const h = document.createElement("h3");
      h.textContent = p.n;
      const ul = document.createElement("ul");
      for (const x of mine) {
        const li = document.createElement("li");
        li.innerHTML = `<img alt=""><div><b></b><span></span></div>`;
        li.querySelector("img").src = LOGOS[x.n].src;
        li.querySelector("b").textContent = x.n;
        li.querySelector("span").textContent = x.k;
        ul.append(li);
      }
      box.append(h, ul);
    });
    $("dlg").showModal();
  };
  $("out").onclick = () => $("dlg").close();
  $("dlg").addEventListener("click", (e) => e.target == $("dlg") && $("dlg").close());
  $("total").textContent = ITEMS.length;
  $("wtools").textContent = ITEMS.length;

  /* runs the clock; `draw` paints one frame. On a fast screen that is too much to ask of the machine,
     every second frame is drawn: an even 60 looks smoother than an uneven 120 */
  function start(draw, every = 1) {
    S.ready = true;
    S.q = S.goal = Math.round(clamp(scrollY / PXQ, 0, Q));
    lastY = scrollY;
    $("stage").classList.add("ready");
    let last = performance.now(),
      n = 0;
    const loop = (now) => {
      requestAnimationFrame(loop);
      if (++n % every) return;
      const dt = (now - last) / 1000;
      last = now;
      tick(dt);
      draw(S);
    };
    requestAnimationFrame(loop);
  }

  /* for ride3d.js and ride2d.js */
  Object.assign(window, {
    STARS,
    $,
    clamp,
    lerp,
    ease,
    rnd,
    still,
    LAST,
    PXQ,
    PACE,
    S,
    ITEMS,
    LOGS,
    LOGOS,
    BEATS,
    Q,
    STAR,
    MEETB,
    MOUNTB,
    CAMP,
    END,
    at,
    qOf,
    distAt,
    pace,
    born,
    grown,
    riding,
    power,
    life,
    tick,
    start,
  });
})();
