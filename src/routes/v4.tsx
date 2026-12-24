import { createFileRoute } from "@tanstack/react-router";
import ink from "@/variants/ink.html?raw";
import { profile } from "@/data/portfolio";
import { variantResponse } from "@/lib/variant-page";

/** V4, white ink. */
export const Route = createFileRoute("/v4")({
  server: {
    handlers: {
      GET: () =>
        variantResponse(ink, {
          version: "ink",
          title: `${profile.name} — White ink`,
          description:
            "The walk through the problems I have solved, in thin white lines on a plain black page.",
          path: "/v4",
        }),
    },
  },
});
