import { createFileRoute } from "@tanstack/react-router";
import forest from "@/variants/forest.html?raw";
import { profile } from "@/data/portfolio";
import { variantResponse } from "@/lib/variant-page";

/** V2, the forest. */
export const Route = createFileRoute("/v2")({
  server: {
    handlers: {
      GET: () =>
        variantResponse(forest, {
          version: "forest",
          title: `${profile.name} — The forest`,
          description:
            "A night walk through the problems I have solved, with a house for every group of technologies I work with.",
          path: "/v2",
        }),
    },
  },
});
