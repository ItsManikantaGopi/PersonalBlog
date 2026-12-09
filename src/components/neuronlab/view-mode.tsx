import { createContext, useContext, useEffect, useState } from "react";

export type ViewMode = "2d" | "3d";

const KEY = "neuronlab:view";
const Ctx = createContext<{ mode: ViewMode; setMode: (m: ViewMode) => void }>({
  mode: "2d",
  setMode: () => {},
});

/**
 * Which way the reader wants to see the figures, remembered between lessons.
 *
 * Always starts at "2d" and only moves after mount. The stored choice cannot
 * be read on the server, so rendering it directly would make the server and
 * the client disagree about the first frame; React would throw away the
 * markup and the page would flash. Reading it in an effect costs one extra
 * paint and is the honest way round it.
 */
export function ViewModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ViewMode>("2d");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === "3d" || saved === "2d") setModeState(saved);
    } catch {
      /* private browsing, or storage disabled: the default is fine */
    }
  }, []);

  const setMode = (m: ViewMode) => {
    setModeState(m);
    try {
      localStorage.setItem(KEY, m);
    } catch {
      /* the choice just will not survive a reload */
    }
  };

  return <Ctx.Provider value={{ mode, setMode }}>{children}</Ctx.Provider>;
}

export const useViewMode = () => useContext(Ctx);

/** Does this browser actually have WebGL? Answered once, lazily, on the client. */
let webgl: boolean | undefined;
export function hasWebGL(): boolean {
  if (webgl !== undefined) return webgl;
  if (typeof document === "undefined") return false;
  try {
    const c = document.createElement("canvas");
    webgl = !!(c.getContext("webgl2") ?? c.getContext("webgl"));
  } catch {
    webgl = false;
  }
  return webgl;
}
