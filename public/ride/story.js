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
  const SECS = 4.4; // how long one chapter takes at a steady scroll
  const PXU = 1050; // pixels of scroll for one chapter

  /* metres per second in each chapter: this is the pace of AI */
  const PACE = [1.9, 1.9, 2.0, 2.2, 2.0, 4.1, 5.4, 3.0, 8, 12, 14.5, 17, 19.5, 0.4];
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
    [
      "Scroll to start walking",
      "One man, one bag, one long trail. Pick up everything that looks useful.",
    ],
    ["It starts with a question", "How do computers work, and can they learn?"],
    [
      "My first job: teaching models to see",
      "Models that turn scientific images into text, for readers who cannot see them.",
    ],
    ["The part people touch", "Screens that stay fast, clear and in order."],
    [
      "November 2022. Something small follows me",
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
    ["End of the trail, for today", ""],
  ];

  const pace = (u) => {
    const i = Math.floor(clamp(u, 0, LAST)),
      k = ease((u - i - 0.25) / 0.5);
    return lerp(PACE[i], PACE[Math.min(LAST, i + 1)], k);
  };
  /* distance travelled at time u, in metres */
  const STEP = 1 / 64,
    DIST = [0];
  for (let i = 1; i <= LAST / STEP; i++)
    DIST.push(DIST[i - 1] + pace((i - 0.5) * STEP) * SECS * STEP);
  const distAt = (u) => {
    const k = clamp(u, 0, LAST) / STEP,
      i = Math.min(DIST.length - 2, Math.floor(k));
    return DIST[i] + (DIST[i + 1] - DIST[i]) * (k - i);
  };
  const END = distAt(LAST);

  /* the horse */
  const MEET = 3.72,
    MOUNT = 6.56,
    OFF = 12.72;
  const born = (u) => ease((u - MEET + 0.42) / 0.5); // it trots in from the meadow
  const grown = (u) => lerp(0.4, 1, ease((u - 4.1) / 2.4)) + 0.08 * ease((u - 8) / 4);
  const riding = (u) => ease((u - MOUNT) / 0.24) * (1 - ease((u - OFF) / 0.16));
  const power = (u) => ease((u - 7.5) / 4.5) * (1 - ease((u - 12.6) / 0.3)); // the glow in the brand and the mane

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
  const ITEMS = [];
  PLACES.forEach((p, i) => {
    const r = p.rooms || [];
    r.forEach((o, j) => {
      const u = i - 0.4 + (0.8 * (j + 0.5)) / r.length;
      ITEMS.push({
        n: o.n,
        k: o.k,
        o: o.o,
        i,
        u,
        d: distAt(u),
        side: ITEMS.length % 2 ? 1 : -1,
        prop: PROP[o.n] || "crate",
        id: ITEMS.length,
      });
    });
  });
  /* logs to jump, each with a coffee above it */
  const LOGS = [5.02, 6.03, 8.4, 9.5, 10.5, 11.5, 12.45].map((u, id) => ({ u, d: distAt(u), id }));
  const COFFEE = [
    "The first coding agent.",
    "Unlimited context.",
    "No tokens needed.",
    "Never hallucinates. You do.",
    "Runs on my machine.",
    "Latency: three minutes.",
    "Ships on Fridays.",
  ];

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
    u: 0,
    goal: 0,
    d: 0,
    v: 0,
    t: 0,
    dt: 0,
    n: 0,
    jy: 0,
    jv: 0,
    jumping: 0,
    jk: 0,
    grab: 0,
    last: null,
    ready: false,
  };
  let auto = false,
    bagged = -1,
    chapter = -1,
    toastUntil = 0;

  const track = $("track");
  track.style.height = `calc(${LAST * PXU}px + 100vh)`;

  const jumpNow = () => {
    if (S.jumping || S.u > OFF || !S.ready || (S.u > MOUNT - 0.12 && S.u < MOUNT + 0.3)) return;
    S.jumping = 1;
    S.jv = 4.7;
    S.jk = 0;
  };
  const go = (i) => {
    i = clamp(i, 0, LAST);
    auto = false;
    mark();
    if (still || Math.abs(i - S.u) < 1.7)
      return scrollTo({ top: i * PXU, behavior: still ? "instant" : "smooth" });
    /* far away: fade, land a little before it, and arrive moving */
    $("stage").classList.add("cut");
    setTimeout(() => {
      S.u = clamp(i + (i > S.u ? -0.35 : 0.35), 0, LAST);
      S.v = 0;
      scrollTo({ top: i * PXU, behavior: "instant" });
      setTimeout(() => $("stage").classList.remove("cut"), 120);
    }, 260);
  };
  const mark = () => {
    $("ride").setAttribute("aria-pressed", auto);
    $("ride").firstElementChild.textContent = auto
      ? "Pause"
      : S.u > LAST - 0.4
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

  const toast = (name, text, img) => {
    $("got").replaceChildren();
    if (img) {
      const m = document.createElement("img");
      m.src = img.src;
      m.alt = "";
      $("got").append(m);
    }
    const b = document.createElement("b");
    b.textContent = name;
    const s = document.createElement("span");
    s.textContent = text;
    $("got").append(b, s);
    $("got").classList.remove("pop");
    void $("got").offsetWidth;
    $("got").classList.add("pop");
    toastUntil = S.t + 2.6;
  };

  /* moves time on, then hands over to whoever draws */
  function tick(dt) {
    dt = Math.min(dt, 0.05);
    S.dt = dt;
    S.t += dt;
    const max = LAST * PXU;
    if (auto && !document.querySelector("dialog[open]")) {
      const y = Math.min(max, scrollY + (dt / SECS) * PXU * 0.9);
      autoY = Math.max(autoY + (dt / SECS) * PXU * 0.9, scrollY - 40);
      scrollTo({ top: Math.min(max, autoY), behavior: "instant" });
      if (y >= max) {
        auto = false;
        mark();
      }
    }
    S.goal = clamp(scrollY / PXU, 0, LAST);
    const was = S.d,
      gap = S.goal - S.u,
      lim = (dt / SECS) * 1.25;
    if (still) S.u = S.goal;
    else S.u += clamp(gap * (1 - Math.exp(-dt * 3)), -lim * 1.6, lim);
    S.d = distAt(S.u);
    const now = dt ? (S.d - was) / dt : 0;
    S.v += (now - S.v) * (1 - Math.exp(-dt * 7));
    if (Math.abs(S.v) < 0.03 && Math.abs(gap) < 0.002) S.v = 0;

    /* jumps: over a log by itself, or when he is told to */
    for (const l of LOGS)
      if (!S.jumping && S.v > 2 && l.d > S.d && l.d - S.d < S.v * 0.4 + 0.2) jumpNow();
    if (S.jumping) {
      S.jk += dt / 0.86;
      S.jy = Math.max(0, 4 * 1.15 * S.jk * (1 - S.jk)) * (S.u > MOUNT ? 1.15 : 0.75);
      if (S.jk >= 1) {
        S.jumping = 0;
        S.jy = 0;
      }
    }

    /* the bag */
    let b = 0;
    while (b < ITEMS.length && ITEMS[b].d <= S.d + 0.6) b++;
    if (b != bagged) {
      if (b > bagged && bagged >= 0) {
        const it = ITEMS[b - 1];
        S.grab = 1;
        S.last = it;
        toast(it.n, it.k, LOGOS[it.n]);
      }
      bagged = b;
      $("count").textContent = b;
      S.bag = b;
    }
    for (const l of LOGS) {
      const over = S.d > l.d;
      if (over && l.had === false) toast("+1 coffee", COFFEE[l.id]);
      l.had = over;
    }
    S.grab = Math.max(0, S.grab - dt * 2);
    if (toastUntil && S.t > toastUntil) {
      toastUntil = 0;
      $("got").classList.remove("pop");
    }
    S.n = Math.round(S.u);
    if (S.n != chapter) chapterIs(S.n);
    const hz = clamp(S.u / 0.3);
    $("hero").style.opacity = 1 - hz;
    $("hero").style.visibility = hz == 1 ? "hidden" : "";
    $("era").style.opacity =
      S.u > 0.45 && S.u < LAST - 0.35 ? clamp((0.5 - Math.abs(S.u - S.n)) * 9) : 0;
    $("poster").classList.toggle("on", S.u > LAST - 0.12);
    document.body.style.setProperty("--dash", clamp((S.v - 7) / 11));
  }
  let autoY = 0;

  /* ---- controls ---- */
  PLACES.forEach((p, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", p.n);
    b.innerHTML = `<span>${p.n}</span>`;
    b.onclick = () => go(i);
    $("trail").append(b);
  });
  $("prev").onclick = () => go(S.n - 1);
  $("next").onclick = () => go(S.n + 1);
  $("ride").onclick = () => {
    if (S.u > LAST - 0.4) {
      go(0);
      return;
    }
    auto = !auto;
    autoY = scrollY;
    mark();
  };
  $("jump").onclick = jumpNow;
  $("c").addEventListener("click", jumpNow);
  addEventListener("wheel", () => auto && ((auto = false), mark()), { passive: true });
  addEventListener("touchmove", () => auto && ((auto = false), mark()), { passive: true });
  addEventListener("keydown", (e) => {
    if (document.querySelector("dialog[open]") || e.target.closest?.("button,a,summary")) return;
    if (e.key == " " || e.key == "ArrowUp") {
      e.preventDefault();
      jumpNow();
    } else if (e.key == "ArrowRight") go(S.n + 1);
    else if (e.key == "ArrowLeft") go(S.n - 1);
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

  /* runs the clock; `draw` paints one frame */
  function start(draw) {
    S.ready = true;
    S.u = S.goal = clamp(scrollY / PXU, 0, LAST);
    $("stage").classList.add("ready");
    let last = performance.now();
    const loop = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      tick(dt);
      draw(S);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* for ride3d.js and ride2d.js */
  Object.assign(window, {
    $,
    clamp,
    lerp,
    ease,
    rnd,
    still,
    LAST,
    PXU,
    SECS,
    PACE,
    S,
    ITEMS,
    LOGS,
    LOGOS,
    MOUNT,
    MEET,
    OFF,
    END,
    distAt,
    pace,
    born,
    grown,
    riding,
    power,
    tick,
    start,
  });
})();
