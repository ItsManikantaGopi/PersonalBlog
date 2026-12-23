import { expertise, profile } from "@/data/portfolio";
import { versions, type VersionId } from "@/lib/versions";

/** The same small menu as <VersionSwitch />, for the pages that are plain HTML. */
function versionMenu(current: VersionId) {
  const label = versions.find((v) => v.id === current)?.label;
  const links = versions
    .map(
      (v) => `<a href="${v.href}"${v.id === current ? ' aria-current="page"' : ""}>${v.label}</a>`,
    )
    .join("");
  return `<details class="versions"><summary>${label}</summary><nav aria-label="Site version">${links}</nav></details>
<script>
{
  const menu = document.querySelector("details.versions");
  document.addEventListener("click", (e) => menu.contains(e.target) || (menu.open = false));
  menu.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { menu.open = false; menu.firstElementChild.focus(); }
  });
}
</script>`;
}

const versionCss = `<style>
.versions{position:relative;font:500 13px/1 ui-sans-serif,system-ui,sans-serif;color:#fff}
.versions summary{display:flex;align-items:center;gap:7px;height:32px;padding:0 10px;background:#0b0b0b;border-radius:5px;cursor:pointer;list-style:none;user-select:none}
.versions summary::-webkit-details-marker{display:none}
.versions summary::after{content:"";width:5px;height:5px;margin-top:-3px;border:solid;border-width:0 1.5px 1.5px 0;transform:rotate(45deg)}
.versions[open] summary::after{margin-top:3px;transform:rotate(225deg)}
.versions nav{position:absolute;top:36px;left:0;display:grid;width:max-content;min-width:128px;padding:4px;background:#0b0b0b;border:1px solid #fff3;border-radius:6px}
.versions a{display:flex;align-items:center;height:34px;padding:0 9px;border-radius:4px;color:#ddd;font:inherit;text-decoration:none;white-space:nowrap}
.versions a:hover{background:#fff2;color:#fff}
.versions a[aria-current]{color:#fff;font-weight:700!important}
.versions :focus-visible{outline:2px solid #fff;outline-offset:1px}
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
    .replace("<!--versions-->", () => versionMenu(page.version));

  return new Response(body, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
    },
  });
}
