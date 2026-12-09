import { useEffect, useRef, useState } from "react";

/**
 * Eases a figure's numbers from where they are to where the next step puts
 * them, so a step is a movement rather than a cut.
 *
 * This is the difference between a diagram that changes and one you watch
 * change. A bar that jumps from 28 to 14 tells you the new number; a bar that
 * falls to half its height tells you it halved, which is the thing the lesson
 * is actually about.
 *
 * Shared by the 2D and 3D renderers, so a figure behaves the same in both.
 */

/** Cubic ease-out: quick to leave, slow to arrive, which reads as something
 *  settling under its own weight rather than being dragged. */
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

function reducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true
  );
}

/**
 * Returns `target`, but arriving there over `ms` instead of instantly.
 *
 * Interrupting one transition with another eases from wherever the numbers had
 * got to, so clicking Next three times quickly is one continuous movement
 * rather than three fights over the same values.
 *
 * A change in the array's length means the figure gained or lost parts, and
 * there is no honest correspondence between old and new; that snaps.
 */
export function useEased(target: number[], ms = 460): number[] {
  const [value, setValue] = useState<number[]>(target);
  const live = useRef<number[]>(target);
  const raf = useRef<number | null>(null);
  const key = target.join(",");

  useEffect(() => {
    const from = live.current;
    const to = target;

    const settle = () => {
      live.current = to;
      setValue(to);
    };

    if (from.length !== to.length || reducedMotion()) return settle();
    if (from.every((v, i) => v === to[i])) return;

    const base = from.slice();
    const t0 = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / ms);
      if (t >= 1) {
        settle();
        raf.current = null;
        return;
      }
      const e = ease(t);
      const next = base.map((v, i) => v + ((to[i] ?? v) - v) * e);
      live.current = next;
      setValue(next);
      raf.current = requestAnimationFrame(tick);
    };

    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current !== null) cancelAnimationFrame(raf.current);
      raf.current = null;
    };
    // `key` stands in for `target`: it is a fresh array on every render, so
    // depending on it directly would restart the transition every frame.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, ms]);

  return value;
}

/** The scalar case, for a single value such as a threshold line. */
export function useEasedValue(target: number, ms = 460): number {
  return useEased([target], ms)[0] ?? target;
}
