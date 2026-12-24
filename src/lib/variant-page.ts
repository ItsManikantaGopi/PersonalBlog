import { expertise, profile } from "@/data/portfolio";
import { versions, type VersionId } from "@/lib/versions";

/**
 * The small bar at the top of the pages that are plain HTML: the same version
 * menu as <VersionSwitch />, a menu of every stop on the road, and a refresh
 * button. The stops come from the row of dots that each page already draws.
 */
function topBar(current: VersionId) {
  const label = versions.find((v) => v.id === current)?.label;
  const links = versions
    .map(
      (v) => `<a href="${v.href}"${v.id === current ? ' aria-current="page"' : ""}>${v.label}</a>`,
    )
    .join("");
  return `<div class="topbar">
<details class="versions pick"><summary aria-label="Site version: ${label}"></summary><nav aria-label="Site version">${links}</nav></details>
<details class="versions sections" hidden><summary>Sections</summary><nav aria-label="Sections"></nav></details>
<button type="button" class="refresh" aria-label="Refresh and start again" title="Refresh and start again"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.5 8a5.5 5.5 0 1 1-1.7-4M13.6 1.6v3h-3"/></svg><span>Refresh</span></button>
</div>
<script>
{
  const menus = [...document.querySelectorAll("details.versions")];
  document.addEventListener("click", (e) => menus.forEach((m) => m.contains(e.target) || (m.open = false)));
  menus.forEach((m) => m.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { m.open = false; m.firstElementChild.focus(); }
    e.stopPropagation();
  }));
  document.querySelector(".refresh").onclick = () => {
    scrollTo({ top: 0, behavior: "instant" });
    location.reload();
  };
  addEventListener("DOMContentLoaded", () => {
    const stops = [...document.querySelectorAll("#trail button, #dots button")];
    const menu = menus[1], list = menu.lastElementChild;
    const items = stops.map((stop) => {
      const item = document.createElement("button");
      item.type = "button";
      const name = stop.getAttribute("aria-label");
      item.textContent = name === "Camp" ? "Camp (contact)" : name;
      item.onclick = () => { menu.open = false; stop.click(); };
      list.append(item);
      return item;
    });
    menu.hidden = !stops.length;
    menu.addEventListener("toggle", () => {
      if (!menu.open) return;
      items.forEach((item) => item.removeAttribute("aria-current"));
      const here = items[stops.findIndex((stop) => stop.hasAttribute("aria-current"))];
      here?.setAttribute("aria-current", "true");
      here?.scrollIntoView({ block: "nearest" });
    });
  });
}
</script>`;
}

const topBarCss = `<style>
.topbar{display:flex;gap:6px}
.versions{position:relative;font:500 13px/1 ui-sans-serif,system-ui,sans-serif;color:#fff}
.versions summary{display:flex;align-items:center;gap:7px;height:32px;padding:0 10px;background:#0b0b0b;border-radius:5px;cursor:pointer;list-style:none;user-select:none}
.versions summary::-webkit-details-marker{display:none}
.versions summary::after{content:"";width:5px;height:5px;margin-top:-3px;border:solid;border-width:0 1.5px 1.5px 0;transform:rotate(45deg)}
.versions[open] summary::after{margin-top:3px;transform:rotate(225deg)}
.versions nav{position:absolute;top:36px;left:0;display:grid;width:max-content;min-width:128px;padding:4px;background:#0b0b0b;border:1px solid #fff3;border-radius:6px}
.versions a,.versions nav button{display:flex;align-items:center;height:34px;padding:0 9px;border-radius:4px;color:#ddd;font:inherit;text-decoration:none;white-space:nowrap}
.versions a:hover,.versions nav button:hover{background:#fff2;color:#fff}
.versions nav [aria-current]{color:#fff;font-weight:700!important}
.versions nav button{width:100%;border:0;background:none;text-align:left;cursor:pointer}
.pick{margin-left:-12px}
.versions.pick summary,.versions.pick summary:hover{width:32px;padding:0;justify-content:center;background:none}
.pick summary::after,.pick[open] summary::after{width:8px;height:8px;margin:0;border:0;border-radius:50%;background:#fff;box-shadow:0 0 3px #000;transform:none}
.pick nav{left:12px}
.sections nav{max-height:calc(100dvh - 64px);overflow-y:auto;overscroll-behavior:contain}
.sections nav [aria-current]{box-shadow:inset 2px 0 #f2452e}
.refresh{display:flex;align-items:center;gap:7px;height:32px;min-width:32px;justify-content:center;padding:0 10px;border:0;border-radius:5px;background:#0b0b0b;color:#fff;font:500 13px/1 ui-sans-serif,system-ui,sans-serif;cursor:pointer}
.refresh:hover,.versions summary:hover{background:#262626}
@media(max-width:600px){.refresh{padding:0 9px}.refresh span{display:none}}
.refresh:focus-visible,.versions :focus-visible{outline:2px solid #fff;outline-offset:1px}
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
    topBarCss,
  ].join("\n");

  // Functions, not strings: `$` in the inserted text must not be read as a pattern.
  const body = html
    .replace("<!--head-->", () => head)
    .replace("<!--versions-->", () => topBar(page.version));

  return new Response(body, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
    },
  });
}
