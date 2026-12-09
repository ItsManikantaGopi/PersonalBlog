import { lazy, Suspense } from "react";
import type { Scene } from "@/data/neuronlab/types";

/**
 * Picks the 3D figure for a step, mirroring the 2D dispatcher.
 *
 * Every renderer is loaded lazily. three.js is a large dependency and a reader
 * who never opens the 3D view should never pay for it, so nothing here is
 * imported at module scope — the chunk is fetched the first time someone
 * switches the toggle.
 */
const Plane3D = lazy(() =>
  import("@/components/neuronlab/three/plane3d").then((m) => ({ default: m.Plane3D })),
);
const Graph3D = lazy(() =>
  import("@/components/neuronlab/three/graph3d").then((m) => ({ default: m.Graph3D })),
);
const Bars3D = lazy(() =>
  import("@/components/neuronlab/three/bars3d").then((m) => ({ default: m.Bars3D })),
);
const Network3D = lazy(() =>
  import("@/components/neuronlab/three/network3d").then((m) => ({ default: m.Network3D })),
);
const Flow3D = lazy(() =>
  import("@/components/neuronlab/three/flow3d").then((m) => ({ default: m.Flow3D })),
);

function Loading() {
  return (
    <div
      className="fig-label flex items-center justify-center"
      style={{ aspectRatio: String(680 / 520) }}
    >
      building the model…
    </div>
  );
}

export function Scene3D({ scene }: { scene: Scene }) {
  return (
    <Suspense fallback={<Loading />}>
      {scene.kind === "graph" ? (
        <Graph3D scene={scene} />
      ) : scene.kind === "bars" ? (
        <Bars3D scene={scene} />
      ) : scene.kind === "network" ? (
        <Network3D scene={scene} />
      ) : scene.kind === "flow" ? (
        <Flow3D scene={scene} />
      ) : (
        <Plane3D scene={scene} />
      )}
    </Suspense>
  );
}
