import { createFileRoute } from "@tanstack/react-router";
import anime from "@/variants/anime.html?raw";
import { profile } from "@/data/portfolio";
import { variantResponse } from "@/lib/variant-page";

/** V3. To make it the homepage, serve it from `index.tsx` and swap the addresses in `versions.ts`. */
export const Route = createFileRoute("/v3")({
  server: {
    handlers: {
      GET: () =>
        variantResponse(anime, {
          version: "anime",
          title: `${profile.name} — The anime`,
          description:
            "The walk through the forest as a battle anime: a fighter, an energy ball and a tower for every group of technologies I work with.",
          path: "/v3",
        }),
    },
  },
});
