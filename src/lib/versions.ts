/**
 * The site comes in three versions that visitors can switch between.
 * `/` is what people see first. To change that, swap the `href` values here
 * and the document each route serves.
 */
export const versions = [
  { id: "classic", label: "Current", title: "The current site: research notes", href: "/classic" },
  { id: "road", label: "V1", title: "V1: a ball on a road of buildings", href: "/v1" },
  { id: "forest", label: "V2", title: "V2: a walk through the forest", href: "/" },
] as const;

export type VersionId = (typeof versions)[number]["id"];
