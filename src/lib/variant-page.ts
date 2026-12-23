import { expertise, profile } from "@/data/portfolio";
import { versions, type VersionId } from "@/lib/versions";

/** The same three buttons as <VersionSwitch />, for the pages that are plain HTML. */
function versionNav(current: VersionId) {
  const links = versions
    .map(
      (v) =>
        `<a href="${v.href}" title="${v.title}"${v.id === current ? ' aria-current="page"' : ""}>${v.label}</a>`,
    )
    .join("");
  return `<nav class="versions" aria-label="Site version">${links}</nav>`;
}

const versionCss = `<style>
.versions{display:flex;border:1px solid #4a554d;background:#000b;border-radius:3px;overflow:hidden}
.versions a{display:grid;place-items:center;min-height:36px;padding:0 13px;font:13px/1 "JetBrains Mono",ui-monospace,monospace;color:#c9cec4;text-decoration:none}
.versions a+a{border-left:1px solid #4a554d}
.versions a:hover{color:#fff}
.versions a[aria-current]{background:#f3ecd6;color:#14120c}
.versions a:focus-visible{outline:2px solid #e8442a;outline-offset:-3px}
</style>`;

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

type VariantPage = {
  version: VersionId;
  title: string;
  description: string;
  path: string;
};

/**
 * Serves one of the illustrated versions. They are self-contained documents
 * with their own styles and scripts, so they skip React and the site theme.
 * The page gives us two slots: `<!--head-->` and `<!--versions-->`.
 */
export function variantResponse(html: string, page: VariantPage) {
  const url = `${profile.site}${page.path}`;
  const image = `${profile.site}/og-image.png`;
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${profile.site}/#person`,
    name: profile.name,
    jobTitle: profile.role,
    url: profile.site,
    sameAs: [profile.github, profile.linkedin, profile.medium, profile.booking],
    knowsAbout: expertise.map((e) => e.area),
  };
  const title = escape(page.title);
  const description = escape(page.description);

  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${url}">`,
    `<link rel="icon" href="/favicon.svg" type="image/svg+xml">`,
    `<meta name="theme-color" content="#000000">`,
    `<meta property="og:type" content="profile">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:image" content="${image}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, "\\u003c")}</script>`,
    versionCss,
  ].join("\n");

  // Functions, not strings: `$` in the inserted text must not be read as a pattern.
  const body = html
    .replace("<!--head-->", () => head)
    .replace("<!--versions-->", () => versionNav(page.version));

  return new Response(body, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
    },
  });
}
