import { createFileRoute } from "@tanstack/react-router";

/** V4 is the homepage now, so links to its first address go there. */
export const Route = createFileRoute("/v4")({
  server: {
    handlers: {
      GET: () => new Response(null, { status: 307, headers: { location: "/" } }),
    },
  },
});
