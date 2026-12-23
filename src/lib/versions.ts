/**
 * The site comes in five versions that visitors can switch between.
 * `/` is what people see first. To change that, swap the `href` values here
 * and the document each route serves.
 */
export const versions = [
  { id: "classic", label: "Current site", href: "/classic" },
  { id: "road", label: "V1 Road", href: "/v1" },
  { id: "forest", label: "V2 Forest", href: "/" },
  { id: "anime", label: "V3 Anime", href: "/v3" },
  { id: "ink", label: "V4 Black and white", href: "/v4" },
] as const;

export type VersionId = (typeof versions)[number]["id"];
