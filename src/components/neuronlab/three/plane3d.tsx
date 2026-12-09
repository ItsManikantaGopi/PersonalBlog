import { SceneView } from "@/components/neuronlab/scene";
import type { Scene } from "@/data/neuronlab/types";

/**
 * Plane figures have no 3D form yet, so the 2D one is shown instead.
 *
 * Deliberately a real fallback rather than a placeholder: switching to 3D on a
 * plane step should still show the reader the figure, not an apology. The
 * toggle stays where it is, so flipping back costs nothing.
 */
export function Plane3D({ scene }: { scene: Scene }) {
  return <SceneView scene={scene} />;
}
