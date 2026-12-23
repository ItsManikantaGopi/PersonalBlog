import { createFileRoute } from "@tanstack/react-router";
import { MobileNav } from "@/components/mobile-nav";
import { profile, research, researchEntries, researchStatement } from "@/data/portfolio";

const siteUrl = profile.site;
const pageTitle = "Research — Manikanta Gopi";
const pageDescription =
  "Open questions and write-ups on production backend systems: what is actually expensive, what is actually slow, and the smallest change that moves it.";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:url", content: `${siteUrl}/research` },
      { property: "og:image", content: `${siteUrl}/og-image.png` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/research` }],
  }),
  component: Research,
});

const nav = [
  { href: "/classic#expertise", label: "Expertise" },
  { href: "/classic#contact", label: "Contact" },
  { href: "/neuronlab", label: "NeuronLab" },
  { href: "/engineering", label: "Engineering profile" },
];

const secondaryCtaClass =
  "inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-sm border border-border px-5 py-2.5 font-mono text-sm transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function Research() {
  const entries = researchEntries;

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <a href="/classic" className="shrink-0 font-mono text-sm font-medium tracking-tight">
            {"Manikanta Gopi"}
          </a>
          <nav className="hidden gap-5 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <MobileNav
            items={[
              { href: "/classic", label: "Home" },
              ...nav,
              { href: "/resume.pdf", label: "Resume" },
            ]}
          />
        </div>
      </header>

      <main>
        <section className="page-head">
          <div className="mx-auto w-full max-w-6xl px-6 pb-12 pt-16 md:pb-16 md:pt-24">
            <span className="rule-label">Notes / Research</span>
            <h1 className="mt-4 max-w-3xl text-4xl font-normal tracking-tight md:text-5xl">
              Research
            </h1>
            {researchStatement.map((line) => (
              <p key={line} className="mt-4 max-w-2xl text-muted-foreground">
                {line}
              </p>
            ))}
          </div>
        </section>

        <div className="mx-auto w-full max-w-6xl px-6 py-12 md:py-16">
          {entries.length === 0 ? (
            <div className="panel p-8 md:p-10">
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                Nothing published here yet
              </span>
              <h2 className="mt-3 text-2xl font-normal tracking-tight md:text-3xl">
                Write-ups in progress
              </h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                This page is where the longer notes will land, one question at a time. Until the
                first one is finished, the measured work already written up sits on the home page.
              </p>
              <a href="/classic#research" className={`${secondaryCtaClass} mt-6`}>
                {research.length} notes on the home page →
              </a>
            </div>
          ) : (
            <ol className="flex flex-col gap-4">
              {entries.map((entry, i) => {
                const body = (
                  <>
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <span className="font-mono text-xs text-muted-foreground">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                        {entry.date ? `${entry.date} · ${entry.status}` : entry.status}
                      </span>
                    </div>
                    <h2 className="mt-3 text-xl font-normal tracking-tight md:text-2xl">
                      {entry.title}
                    </h2>
                    <p className="mt-3 text-muted-foreground">{entry.question}</p>
                    {entry.finding ? <p className="mt-3 text-sm">{entry.finding}</p> : null}
                  </>
                );

                return (
                  <li key={entry.id}>
                    {entry.href ? (
                      <a
                        href={entry.href}
                        className="panel block p-6 transition-colors hover:border-foreground md:p-8"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="panel p-6 md:p-8">{body}</div>
                    )}
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-8">
          <a
            href="/classic"
            className="font-mono text-xs text-muted-foreground hover:text-foreground"
          >
            ← Home
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            {profile.email}
          </a>
        </div>
      </footer>
    </div>
  );
}
