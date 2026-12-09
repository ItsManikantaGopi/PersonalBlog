import { Plane } from "@/components/neuronlab/plane";
import { Graph } from "@/components/neuronlab/graph";
import { Bars } from "@/components/neuronlab/bars";
import { Network } from "@/components/neuronlab/network";
import { Flow } from "@/components/neuronlab/flow";
import type { Scene } from "@/data/neuronlab/types";

/** Picks the right figure for a step. The plane is the default. */
export function SceneView({ scene }: { scene: Scene }) {
  switch (scene.kind) {
    case "graph":
      return <Graph scene={scene} />;
    case "bars":
      return <Bars scene={scene} />;
    case "network":
      return <Network scene={scene} />;
    case "flow":
      return <Flow scene={scene} />;
    default:
      return <Plane state={scene} />;
  }
}
