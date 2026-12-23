import { createFileRoute } from "@tanstack/react-router";
import ink from "@/variants/ink.html?raw";
import { profile } from "@/data/portfolio";
import { variantResponse } from "@/lib/variant-page";

/** V4. To make it the homepage, serve it from `index.tsx` and swap the addresses in `versions.ts`. */
export const Route = createFileRoute("/v4")({
  server: {
    handlers: {
      GET: () =>
        variantResponse(ink, {
          version: "ink",
          title: `${profile.name} — White ink`,
          description:
            "The anime walk as a night episode: white ink on black, with colour kept for shadows, power and the technology icons.",
          path: "/v4",
        }),
    },
  },
});
