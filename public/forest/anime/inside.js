/* Inside a house: rooms, falling blocks and the story behind each block. */
const FIRST = {
  "Ruby on Rails": "feed",
  Ruby: "gem",
  Kubernetes: "dns",
  Terraform: "state",
  Python: "cutout",
  Sidekiq: "signal",
  FFmpeg: "video",
};
const dlg = $("dlg"),
  pit = $("pit");
let at0 = 0,
  roomNow = null,
  engine = null,
  raf = 0;
const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );

function enter(i, r) {
  const p = PLACES[i];
  if (!p.rooms || dlg.open || $("stage").classList.contains("in")) return;
  const b = hits.find((h) => h.i == i && !h.r),
    show = () => {
      dlg.showModal();
      dlg.scrollTop = 0;
      build(i, r);
    };
  if (still || !b) return show();
  cv.style.transformOrigin = `${(b.q[0] + b.q[2]) / 2}px ${(b.q[1] + b.q[3]) / 2}px`;
  $("stage").classList.add("in");
  setTimeout(show, 620);
}
$("out").onclick = () => dlg.close();
dlg.addEventListener("close", () => {
  stop();
  $("stage").classList.remove("in");
  if (cur != at0) scrollTo(0, at0 * GAP * PX);
  $("enter").focus({ preventScroll: true });
});

function build(i, r) {
  at0 = i;
  const p = PLACES[i];
  $("place").textContent = p.n;
  $("note").textContent =
    innerWidth > 600
      ? "A bigger room means more problems solved. Pick one to look inside."
      : "Bigger room, more problems solved.";
  $("house").append($("guy"));
  document.querySelectorAll(".room").forEach((e) => e.remove());
  const h = $("house"),
    L = layout(p.rooms, 100, (100 * h.clientHeight) / h.clientWidth, 1.15),
    s = 100 / ((100 * h.clientHeight) / h.clientWidth);
  L.forEach((o, n) => {
    const e = document.createElement("button");
    e.className = "room";
    e.r = o.r;
    e.setAttribute("aria-pressed", "false");
    e.style.cssText = `left:${o.x}%;top:${o.y * s}%;width:${o.w}%;height:${o.h * s}%`;
    e.style.setProperty(
      "--c",
      (INKED ? INKED.rooms : ["#ff3350", "#2b8cff", "#ffa51f", "#14c9a0", "#a24bff", "#ff4fa0"])[
        n % 6
      ],
    );
    e.innerHTML =
      `<span class="sign"><img src="${o.r.src}" alt=""></span>` +
      (LOGO[o.r.n]
        ? `<span class="obj o"><svg viewBox="0 0 120 80" aria-hidden="true">${OBJ[o.r.o]}</svg></span>`
        : "") +
      `<b>${esc(o.r.n)}</b>`;
    e.onclick = () => {
      pick(o.r);
      if (innerWidth <= 860) $("panel").scrollIntoView({ behavior: still ? "auto" : "smooth" });
    };
    h.append(e);
  });
  roof(p);
  pick(r || L[0].r);
}
/* the same roof as on the trail */
function roof(p) {
  const c = $("roof"),
    w = c.clientWidth,
    h = c.clientHeight,
    d = Math.min(devicePixelRatio || 1, 2);
  c.width = w * d;
  c.height = h * d;
  const x = INKED ? washable(c.getContext("2d")) : c.getContext("2d"),
    s = h / 262;
  x.setTransform(d * s, 0, 0, d * s, (w * d) / 2, h * d);
  paint(x, () => crown(p, w / s - 80, 4));
  wash.on = false;
  dlg.style.setProperty("--en", EN[p.n]);
  dlg.style.setProperty("--roof", STYLE[p.n].roof);
}

function pick(r, sys) {
  roomNow = r;
  document.querySelectorAll(".room").forEach((e) => {
    const on = e.r == r;
    e.setAttribute("aria-pressed", on);
    if (on) stand(e);
  });
  $("tlogo").src = r.src;
  $("tname").textContent = r.n;
  $("know").textContent = r.k;
  const n = r.s.length;
  $("tmeta").textContent = n > 1 ? `${n} problems solved` : "1 problem solved";
  $("hint").textContent = n > 1 ? "Each block is a problem. Pick one to see how I solved it." : "";
  drop(r);
  tell(sys && r.s.includes(sys) ? sys : FIRST[r.n] || r.s[0]);
}
function stand(e) {
  const c = $("guy");
  e.append(c);
  const w = c.clientWidth,
    H = c.clientHeight,
    d = Math.min(devicePixelRatio || 1, 2);
  if (!w || !H) return;
  c.width = Math.round(w * d);
  c.height = Math.round(H * d);
  const x = INKED ? washable(c.getContext("2d")) : c.getContext("2d"),
    gr = grown(at0),
    hh = Math.min(H * mixn(0.62, 0.86, gr), w * 1.05);
  x.setTransform(d, 0, 0, d, w * 0.38 * d, (H - hh * 0.05 - 2) * d);
  wash.on = !!INKED;
  {
    const en = EN[PLACES[at0].n];
    aura(x, hh, hh * 0.3, en, 0.35 + gr * 0.4, -1);
    person(x, hh, gr, 0, 0, Math.PI, { wave: true, en, pw: 0.3 + gr * 0.5 });
  }
  x.setTransform(d, 0, 0, d, 0, 0);
  drawBall(x, w * 0.8, H - hh * 0.2 - 3, hh * 0.12, ballStage(at0), d, EN[PLACES[at0].n]);
  wash.on = false;
}

/* ---------- blocks ---------- */
function stop() {
  cancelAnimationFrame(raf);
  raf = 0;
  if (engine) {
    Matter.Engine.clear(engine);
    engine = null;
  }
}
function drop(r) {
  stop();
  pit.innerHTML = "";
  pit.className = "";
  pit.style.height = "";
  const el = r.s.map((k) => {
    const s = SYS[k],
      b = document.createElement("button"),
      ic = Object.keys(s.t)
        .filter((x) => x != r.n && LOGO[x])
        .slice(0, innerWidth > 860 ? 3 : 1);
    b.className = "block";
    b.k = k;
    b.setAttribute("aria-pressed", "false");
    b.innerHTML =
      `<span>${esc(s.n)}</span>` + ic.map((x) => `<img src="${pic[x].src}" alt="">`).join("");
    b.onclick = () => tell(k, true);
    pit.append(b);
    return b;
  });
  const W0 = pit.clientWidth,
    area = el.reduce((a, e) => a + (e.offsetWidth + 6) * 50, 0);
  if (still || !window.Matter) {
    pit.className = "flat";
    return;
  }
  const H0 = Math.round(clamp(area / W0 / 0.6 + 50, 130, innerWidth > 860 ? 420 : 640));
  pit.style.height = H0 + "px";
  const { Engine, Bodies, Composite, Body } = Matter;
  engine = Engine.create({ enableSleeping: true, positionIterations: 10, velocityIterations: 8 });
  engine.gravity.y = 1.15;
  const wall = { isStatic: true, friction: 0.6 };
  Composite.add(engine.world, [
    Bodies.rectangle(W0 / 2, H0 - 5 + 40, W0 + 200, 80, wall),
    Bodies.rectangle(-46, H0 / 2 - 600, 80, H0 + 1600, wall),
    Bodies.rectangle(W0 + 40, H0 / 2 - 600, 80, H0 + 1600, wall),
  ]);
  const bod = el.map((e, i) => {
    const w = e.offsetWidth,
      b = Bodies.rectangle(
        clamp(
          W0 * (0.5 + (i % 2 ? 0.3 : -0.3) * (1 - (i / el.length) * 0.3)),
          w / 2 + 8,
          W0 - w / 2 - 14,
        ),
        -60 - i * 84,
        w,
        46,
        {
          friction: 0.55,
          frictionAir: 0.012,
          restitution: 0.16,
          angle: (rnd(i + w) - 0.5) * 0.3,
          chamfer: { radius: 3 },
          density: 0.0016,
        },
      );
    b.e = e;
    b.w = w;
    Body.setInertia(b, b.inertia * 2.4);
    return b;
  });
  Composite.add(engine.world, bod);
  let n = 0,
    prev = 0,
    acc = 0;
  const run = (ms) => {
    if (!engine) return;
    acc += Math.min(ms - (prev || ms), 50);
    prev = ms;
    while (acc >= 16.6) {
      for (const b of bod)
        if (!b.isSleeping)
          Body.setAngularVelocity(b, b.angularVelocity * 0.97 - Math.sin(b.angle) * 0.006);
      Engine.update(engine, 16.6);
      acc -= 16.6;
      n++;
    }
    for (const b of bod)
      b.e.style.transform = `translate(${b.position.x - b.w / 2}px,${b.position.y - 23}px) rotate(${b.angle}rad)`;
    if (n < 900 && !(n > 90 && bod.every((b) => b.isSleeping))) raf = requestAnimationFrame(run);
    else raf = 0;
  };
  bod.forEach((b) => (b.e.style.transform = "translate(0,-200px)"));
  raf = requestAnimationFrame(run);
}
function tell(k, user) {
  const s = SYS[k];
  pit.querySelectorAll(".block").forEach((b) => b.setAttribute("aria-pressed", b.k == k));
  $("story").innerHTML =
    `<h3>${esc(s.n)}</h3><dl><div><dt>The problem</dt><dd>${esc(s.a)}</dd></div><div><dt>How I solved it</dt><dd>${esc(s.b)}</dd></div><div class="res"><dt>The result</dt><dd>${esc(s.c)}</dd></div></dl><h4>${Object.keys(s.t).length > 1 ? "What each tool did" : "What it did"}</h4><div id="chips">${Object.entries(
      s.t,
    )
      .sort((a, b) => (b[0] == roomNow.n) - (a[0] == roomNow.n))
      .map(
        ([x, d]) =>
          `<button data-t="${esc(x)}"${x == roomNow.n ? ' aria-current="true"' : ""}><img src="${pic[x].src}" alt=""><span><b>${esc(x)}</b>${esc(d)}</span></button>`,
      )
      .join("")}</div>`;
  $("chips").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const i = roomOf[b.dataset.t],
      r = PLACES[i].rooms.find((x) => x.n == b.dataset.t);
    if (i != at0) {
      build(i, r);
      tell(k);
    } else pick(r, k);
    dlg.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
  };
  if (user) $("story").scrollIntoView({ block: "nearest", behavior: still ? "auto" : "smooth" });
}
let rz;
addEventListener("resize", () => {
  if (dlg.open) {
    clearTimeout(rz);
    rz = setTimeout(() => build(at0, roomNow), 200);
  }
});
