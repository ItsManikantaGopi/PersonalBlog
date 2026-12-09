import { SceneView } from "@/components/neuronlab/scene";
import type { Scene } from "@/data/neuronlab/types";

/**
 * Network figures have no 3D form yet, so the 2D one is shown instead.
 *
 * Deliberately a real fallback rather than a placeholder: switching to 3D on a
 * network step should still show the reader the figure, not an apology. The
 * toggle stays where it is, so flipping back costs nothing.
 */
export function Network3D({ scene }: { scene: Scene }) {
  return <SceneView scene={scene} />;
}
