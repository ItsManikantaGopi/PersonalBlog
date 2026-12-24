import { createFileRoute } from "@tanstack/react-router";
import ride2d from "@/variants/ride2d.html?raw";
import { profile } from "@/data/portfolio";
import { variantResponse } from "@/lib/variant-page";

/** V6, the same ride drawn like V3. */
export const Route = createFileRoute("/v6")({
  server: {
    handlers: {
      GET: () =>
        variantResponse(ride2d, {
          version: "ride2d",
          title: `${profile.name} — The ride, drawn`,
          description:
            "He walks alone, a foal branded AI joins him, it grows, and he ends up galloping on it: my work and the pace of AI as an anime ride.",
          path: "/v6",
        }),
    },
  },
});
