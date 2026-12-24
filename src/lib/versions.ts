/**
 * The site comes in seven versions that visitors can switch between.
 * `/` is what people see first. To change that, swap the `href` values here
 * and the document each route serves.
 */
export const versions = [
  { id: "classic", label: "Current site", href: "/classic" },
  { id: "road", label: "V1 Road", href: "/v1" },
  { id: "forest", label: "V2 Forest", href: "/v2" },
  { id: "anime", label: "V3 Anime", href: "/" },
  { id: "ink", label: "V4 White ink", href: "/v4" },
  { id: "ride3d", label: "V5 Ride 3D", href: "/v5" },
  { id: "ride2d", label: "V6 Ride anime", href: "/v6" },
] as const;

export type VersionId = (typeof versions)[number]["id"];
