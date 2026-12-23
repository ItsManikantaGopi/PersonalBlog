import { createFileRoute } from "@tanstack/react-router";
import road from "@/variants/road.html?raw";
import { profile } from "@/data/portfolio";
import { variantResponse } from "@/lib/variant-page";

/** V1, the road. */
export const Route = createFileRoute("/v1")({
  server: {
    handlers: {
      GET: () =>
        variantResponse(road, {
          version: "road",
          title: `The road — ${profile.name}`,
          description:
            "Roll a ball down a night road past twelve buildings, one for each part of my work.",
          path: "/v1",
        }),
    },
  },
});
