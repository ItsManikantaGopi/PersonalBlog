import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * The shared 3D stage every NeuronLab figure is mounted in.
 *
 * One camera, one light rig and one palette, so a vector plane and a network
 * look like they are lit by the same lamp in the same room. Renderers place
 * geometry and declare labels; nothing else should touch the camera or lights.
 *
 * This file is the contract the per-scene 3D renderers share. It does not
 * change while they are being written.
 */

/** Matches the 2D frame's aspect, so a figure is the same size in both views. */
export const ASPECT = 680 / 520;

/** The one light direction, kept in step with the 2D figures' shading: the
 *  lamp is front-left and a little above. */
export const LIGHT_DIR: [number, number, number] = [-3.2, 5.4, 4.2];

/**
 * A piece of text pinned to a point in the scene.
 *
 * Labels are data passed to the stage rather than components placed among the
 * geometry, and the reason is not style. Everything inside <Canvas> is built
 * by three.js's reconciler, which knows how to make a mesh and not how to make
 * a div — and react-dom's createPortal does not hand its children back to the
 * DOM renderer, so a portal from in there fails too. Text therefore lives in a
 * plain overlay outside the canvas, and only its position comes from 3D.
 *
 * The overlay is also why labels stay crisp at any zoom, inherit the site's
 * mono face, and can be selected and read by a screen reader. The trade is
 * that geometry cannot occlude them, which for a diagram is what you want.
 */
export type Label = {
  at: [number, number, number];
  text: React.ReactNode;
  muted?: boolean;
  /** Nudge in pixels after projection, for a label that would sit on an edge. */
  offset?: [number, number];
};

/**
 * Normalises a CSS colour to the `#rrggbb` three.js can read.
 *
 * This site's tokens are `oklch(...)`. three.js's parser does not understand
 * that syntax: it falls back to white without raising anything, which puts the
 * figure on a white card in the middle of a black page.
 *
 * The conversion is done by painting one pixel and reading it back, rather
 * than by assigning to `fillStyle` and reading the string. Browsers used to
 * normalise colours to `rgb()` on the way through, but CSS Color 4
 * serialisation keeps them in their original space, so `fillStyle` now hands
 * `oklch(...)` straight back and nothing is gained. Rasterising forces the
 * browser to resolve it to sRGB bytes, and works for any colour syntax it
 * supports — including whatever replaces oklch next.
 */
function toHex(css: string, fallback: string): string {
  if (!css) return fallback;
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return fallback;

    // Painting the fallback first means an unparseable colour leaves the
    // fallback on the pixel rather than transparent black.
    ctx.fillStyle = fallback;
    ctx.fillRect(0, 0, 1, 1);
    ctx.fillStyle = css;
    ctx.fillRect(0, 0, 1, 1);

    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    if (a === 0 || r === undefined || g === undefined || b === undefined) return fallback;
    const hex = (n: number) => n.toString(16).padStart(2, "0");
    return `#${hex(r)}${hex(g)}${hex(b)}`;
  } catch {
    return fallback;
  }
}

/** Reads the page's own colours so figures follow the site rather than
 *  hard-coding black and white. */
export function usePalette() {
  return useMemo(() => {
    if (typeof document === "undefined") return { fg: "#ffffff", bg: "#141414", dim: "#8a8a8a" };
    const s = getComputedStyle(document.documentElement);
    const pick = (n: string, f: string) => toHex(s.getPropertyValue(n).trim(), f);
    return {
      fg: pick("--color-foreground", "#ffffff"),
      bg: pick("--color-card", "#141414"),
      dim: pick("--color-muted-foreground", "#8a8a8a"),
    };
  }, []);
}

/** Projects each label's anchor every frame and writes it straight to the DOM
 *  node, so moving the camera never re-renders React. */
function Projector({
  labels,
  nodes,
}: {
  labels: Label[];
  nodes: React.RefObject<(HTMLDivElement | null)[]>;
}) {
  const { camera, size } = useThree();
  const v = useMemo(() => new THREE.Vector3(), []);

  const box = useRef<
    { el: HTMLDivElement; x: number; y: number; w: number; h: number; off: boolean }[]
  >([]);

  useFrame(() => {
    const n = labels.length;
    if (n === 0) return;
    const seen = box.current;
    seen.length = 0;

    // Pass 1, read only. Every measurement happens before any write, because
    // interleaving them makes the browser re-run layout once per label.
    for (let i = 0; i < n; i++) {
      const el = nodes.current[i];
      const l = labels[i];
      if (!el || !l) continue;
      v.set(l.at[0], l.at[1], l.at[2]).project(camera);
      const [ox, oy] = l.offset ?? [0, 0];
      seen.push({
        el,
        x: ((v.x + 1) / 2) * size.width + ox,
        y: ((-v.y + 1) / 2) * size.height + oy,
        w: el.offsetWidth,
        h: el.offsetHeight,
        // Behind the camera: hide it rather than let it flip to the far side.
        off: v.z > 1,
      });
    }

    // Pass 2: stop labels printing through each other.
    //
    // A renderer places its own labels meaningfully, putting each one beside
    // the thing it names, and three of them resolve collisions themselves
    // before this runs. This is the backstop under all of that: semantic
    // placement cannot know what the reader has orbited the camera into, and a
    // pose that is clear head-on can stack two labels exactly. A reader
    // reported precisely that, as two readings printed over each other one
    // character apart.
    //
    // Vertical, because these figures are laid out horizontally and a label
    // that slides sideways stops pointing at its own subject. Sorting by y
    // first makes the result stable as the camera turns: the same label keeps
    // yielding to the same neighbour instead of the pair swapping each frame.
    const live = seen.filter((b) => !b.off).sort((a, b) => a.y - b.y);
    for (let i = 0; i < live.length; i++) {
      const a = live[i];
      if (!a) continue;
      for (let j = 0; j < i; j++) {
        const b = live[j];
        if (!b) continue;
        const apart = Math.abs(a.x - b.x) >= (a.w + b.w) / 2 - 2;
        if (apart) continue;
        const need = (a.h + b.h) / 2 + 2;
        const gap = a.y - b.y;
        if (gap < need) a.y = b.y + need;
      }
      // Keep it on the card even after being pushed.
      a.y = Math.min(Math.max(a.y, a.h / 2), size.height - a.h / 2);
    }

    // Pass 3, write only.
    for (let i = 0; i < seen.length; i++) {
      const b = seen[i];
      if (!b) continue;
      b.el.style.transform = `translate(-50%,-50%) translate(${b.x}px, ${b.y}px)`;
      b.el.style.opacity = b.off ? "0" : "1";
    }
  });
  return null;
}

/**
 * Orbit with the pointer. Deliberately limited: a diagram has an upright, and
 * letting the reader roll past the poles loses it. Dragging rotates, the wheel
 * dollies, and there is no panning, so a figure can always be read back to the
 * pose it started in.
 */
function Orbit({ radius, target }: { radius: number; target: [number, number, number] }) {
  const { camera, gl } = useThree();
  const s = useRef({ on: false, x: 0, y: 0, theta: 0.72, phi: 1.08, r: radius });
  const [tx, ty, tz] = target;

  useEffect(() => {
    const el = gl.domElement;
    const st = s.current;
    st.r = radius;

    const place = () => {
      camera.position.set(
        tx + st.r * Math.sin(st.phi) * Math.sin(st.theta),
        ty + st.r * Math.cos(st.phi),
        tz + st.r * Math.sin(st.phi) * Math.cos(st.theta),
      );
      camera.lookAt(tx, ty, tz);
    };
    place();

    const down = (e: PointerEvent) => {
      st.on = true;
      st.x = e.clientX;
      st.y = e.clientY;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (!st.on) return;
      st.theta -= (e.clientX - st.x) * 0.0075;
      st.phi = Math.min(Math.PI - 0.18, Math.max(0.18, st.phi - (e.clientY - st.y) * 0.0075));
      st.x = e.clientX;
      st.y = e.clientY;
      place();
    };
    const up = (e: PointerEvent) => {
      st.on = false;
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        /* the pointer was already gone */
      }
      el.style.cursor = "grab";
    };
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      st.r = Math.min(radius * 2.2, Math.max(radius * 0.5, st.r + e.deltaY * 0.011));
      place();
    };

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("wheel", wheel);
    };
  }, [camera, gl, radius, tx, ty, tz]);

  return null;
}

export function Stage({
  children,
  labels = [],
  radius = 11,
  target = [0, 0, 0],
}: {
  children: React.ReactNode;
  labels?: Label[];
  radius?: number;
  /** The point the camera looks at and orbits around. A figure whose content
   *  sits above the floor should raise this, or it hangs off the top. */
  target?: [number, number, number];
}) {
  const pal = usePalette();
  const nodes = useRef<(HTMLDivElement | null)[]>([]);

  return (
    <div className="relative" style={{ aspectRatio: String(ASPECT) }}>
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        camera={{ fov: 38, near: 0.1, far: 200 }}
        style={{ touchAction: "none", cursor: "grab" }}
      >
        <color attach="background" args={[pal.bg]} />
        <ambientLight intensity={0.55} />
        <directionalLight position={LIGHT_DIR} intensity={1.55} />
        {/* A weak fill from behind, so a face turned away is dark but not black. */}
        <directionalLight position={[4, -2.5, -5]} intensity={0.3} />
        {children}
        <Projector labels={labels} nodes={nodes} />
        <Orbit radius={radius} target={target} />
      </Canvas>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {labels.map((l, i) => (
          <div
            key={i}
            ref={(el) => {
              nodes.current[i] = el;
            }}
            // Starts hidden: until the first frame projects it, its position is
            // the top-left corner, and a label visibly jumping from there is
            // worse than one that simply fades in where it belongs.
            style={{ opacity: 0 }}
            className={`absolute left-0 top-0 whitespace-nowrap font-mono text-[11px] leading-none ${
              l.muted ? "text-muted-foreground" : "text-foreground"
            }`}
          >
            {l.text}
          </div>
        ))}
      </div>
    </div>
  );
}

/** The standard surface for a solid in these figures. */
export function solid(color: string, opts: { opacity?: number; flat?: boolean } = {}) {
  return (
    <meshStandardMaterial
      color={color}
      roughness={0.5}
      metalness={0.04}
      transparent={opts.opacity !== undefined}
      opacity={opts.opacity ?? 1}
      flatShading={opts.flat ?? false}
    />
  );
}
