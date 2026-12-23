import { createFileRoute } from "@tanstack/react-router";
import ink from "@/variants/ink.html?raw";
import { profile } from "@/data/portfolio";
import { variantResponse } from "@/lib/variant-page";

/** V4, white ink. It is what people see first. */
export const Route = createFileRoute("/")({
  server: {
    handlers: {
      GET: () =>
        variantResponse(ink, {
          version: "ink",
          title: `${profile.name} — Backend & platform engineering`,
          description:
            "A walk through the problems I have solved and the tools that helped: backend systems, cloud platforms, media pipelines and applied AI.",
          path: "/",
        }),
    },
  },
});
