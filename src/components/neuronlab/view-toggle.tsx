import { useEffect, useState } from "react";
import { hasWebGL, useViewMode } from "@/components/neuronlab/view-mode";

/**
 * 2D / 3D switch for the figure.
 *
 * Hidden entirely where WebGL is missing, rather than offered and then failing:
 * a control that cannot work is worse than no control. The check runs after
 * mount because it needs a canvas, so the switch fades in on the first client
 * paint instead of being rendered on the server and corrected.
 */
export function ViewToggle() {
  const { mode, setMode } = useViewMode();
  const [able, setAble] = useState(false);
  useEffect(() => setAble(hasWebGL()), []);
  if (!able) return null;

  return (
    <div
      className="inline-flex select-none border border-border"
      role="group"
      aria-label="Figure view"
    >
      {(["2d", "3d"] as const).map((m) => (
        <button
          key={m}
          onClick={() => setMode(m)}
          aria-pressed={mode === m}
          className={`nav-3d px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] ${
            mode === m
              ? "bg-foreground text-background"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {m}
        </button>
      ))}
    </div>
  );
}
