import { createFileRoute } from "@tanstack/react-router";
import ride3d from "@/variants/ride3d.html?raw";
import { profile } from "@/data/portfolio";
import { variantResponse } from "@/lib/variant-page";

/** V5, the ride in 3D. */
export const Route = createFileRoute("/v5")({
  server: {
    handlers: {
      GET: () =>
        variantResponse(ride3d, {
          version: "ride3d",
          title: `${profile.name} — The ride, in 3D`,
          description:
            "He walks alone, a foal branded AI joins him, it grows, and he ends up galloping on it: my work and the pace of AI as a 3D ride.",
          path: "/v5",
        }),
    },
  },
});
