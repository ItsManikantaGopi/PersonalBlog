import { createFileRoute } from "@tanstack/react-router";
import { MobileNav } from "@/components/mobile-nav";
import { RefreshButton, VersionSwitch } from "@/components/version-switch";
import {
  Figure,
  MethodDiagram,
  RenderingDiagram,
  RankingDiagram,
  DeliveryDiagram,
  CapacityDiagram,
  SearchDiagram,
} from "@/components/diagram";
import { profile, expertise, research, researchStatement } from "@/data/portfolio";

const siteUrl = profile.site;
const pageTitle = "Manikanta Gopi — Research notes on production backend systems";
const pageDescription =
  "Expertise, research notes and contact. Measured work on rendering, retrieval, cloud cost and capacity in production backend systems.";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: profile.name,
      jobTitle: profile.role,
      url: siteUrl,
      email: `mailto:${profile.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
      sameAs: [profile.github, profile.linkedin, profile.medium, profile.booking],
      knowsAbout: expertise.map((e) => e.area),
    },
  ],
};

export const Route = createFileRoute("/classic")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: `${siteUrl}/classic` },
      { property: "og:image", content: `${siteUrl}/og-image.png` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: pageTitle },
      { name: "twitter:description", content: pageDescription },
      { name: "twitter:image", content: `${siteUrl}/og-image.png` },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/classic` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Home,
});

const nav = [
  { href: "#expertise", label: "Expertise" },
  { href: "#research", label: "Research" },
  { href: "#contact", label: "Contact" },
  { href: "/neuronlab", label: "NeuronLab" },
  { href: "/engineering", label: "Engineering profile" },
];

const figures: Record<string, () => React.JSX.Element> = {
  rendering: RenderingDiagram,
  ranking: RankingDiagram,
  delivery: DeliveryDiagram,
  capacity: CapacityDiagram,
  search: SearchDiagram,
};

const figureCaptions: Record<string, string> = {
  rendering: "A poster is rendered when it is asked for, then cached at the edge.",
  ranking: "Contrast is computed on the pixels; the model is asked once, at the end.",
  delivery: "The original stays in S3; the smaller format is made on the first request.",
  capacity: "Queue depth drives workers, workers drive nodes, an explicit cap bounds both.",
  search: "The parts of a search engine, written out so each one can be measured.",
};

/** One container, used by every band on the page, so the rhythm never breaks. */
const shell = "mx-auto w-full max-w-6xl px-6 md:px-10 2xl:max-w-[88rem]";

const linkClass =
  "font-mono text-sm underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground";

/**
 * Sections run as a two-column spread on large screens: the heading sits in a
 * sticky left rail, the material fills the rest. Below `lg` it stacks.
 */
function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-border py-12 md:py-16">
      <div className={shell}>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <span className="rule-label">{index}</span>
            <h2 className="mt-1.5 text-2xl font-normal tracking-tight md:text-3xl">{title}</h2>
          </div>
          <div>{children}</div>
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className={`${shell} flex items-center justify-between gap-4 py-4`}>
          <div className="flex min-w-0 items-center gap-2 sm:gap-4">
            <VersionSwitch current="classic" />
            <RefreshButton />
            <a href="#top" className="shrink-0 font-mono text-xs tracking-tight sm:text-sm">
              {profile.name}
            </a>
          </div>
          <nav className="hidden gap-6 lg:flex">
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
          <MobileNav items={nav} className="lg:hidden" />
        </div>
      </header>

      <main id="top">
        <section className="page-head">
          <div className={`${shell} pb-12 pt-12 md:pb-16 md:pt-16`}>
            <span className="rule-label">
              {profile.role} · {profile.location}
            </span>
            <h1 className="mt-4 max-w-4xl text-4xl font-normal leading-[1.08] tracking-tight md:text-6xl">
              Research notes on production backend systems
            </h1>
            {researchStatement.map((p) => (
              <p
                key={p.slice(0, 24)}
                className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground"
              >
                {p}
              </p>
            ))}

            <Figure n="00" caption="How a question here gets answered.">
              <MethodDiagram />
            </Figure>
          </div>
        </section>

        <Section id="expertise" index="01" title="Expertise">
          <ol className="border-t border-border">
            {expertise.map((e) => (
              <li
                key={e.area}
                className="grid gap-1 border-b border-border py-4 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] md:items-baseline md:gap-8"
              >
                <h3 className="text-lg font-normal tracking-tight">{e.area}</h3>
                <p className="font-mono text-[11px] text-muted-foreground">
                  {e.keywords.join(" · ")}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="research" index="02" title="Research">
          <div className="space-y-12">
            {research.map((note) => {
              const Diagram = figures[note.id];
              return (
                <article key={note.id} className="border-t border-border pt-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="max-w-2xl text-xl font-normal leading-snug tracking-tight md:text-2xl">
                      {note.title}
                    </h3>
                    <span className="fig-label shrink-0">{note.status}</span>
                  </div>
                  <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                    {note.question}
                  </p>
                  <p className="mt-4 max-w-3xl leading-relaxed">
                    <span className="fig-label">Finding · </span>
                    {note.finding}
                  </p>
                  {Diagram ? (
                    <Figure n={note.figure} caption={figureCaptions[note.id] ?? ""}>
                      <Diagram />
                    </Figure>
                  ) : null}
                </article>
              );
            })}
          </div>
        </Section>

        <Section id="contact" index="03" title="Contact">
          <dl className="grid border-t border-border sm:grid-cols-2 sm:gap-x-12">
            {[
              { label: "Email", href: `mailto:${profile.email}`, text: profile.email },
              { label: "Call", href: profile.booking, text: "Book a free slot ↗" },
              { label: "Code", href: profile.github, text: "GitHub ↗" },
              { label: "Profile", href: profile.linkedin, text: "LinkedIn ↗" },
              { label: "Writing", href: profile.medium, text: "Medium ↗" },
            ].map((l) => (
              <div
                key={l.label}
                className="grid gap-1 border-b border-border py-4 md:grid-cols-[88px_minmax(0,1fr)] md:gap-6"
              >
                <dt className="fig-label md:pt-1">{l.label}</dt>
                <dd>
                  <a
                    href={l.href}
                    target={l.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer"
                    className={linkClass}
                  >
                    {l.text}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      </main>

      <footer className="border-t border-border py-7">
        <div className={`${shell} flex flex-wrap items-center justify-between gap-3`}>
          <p className="font-mono text-[11px] text-muted-foreground">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <a
            href="/engineering"
            className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
          >
            Software engineering profile →
          </a>
        </div>
      </footer>
    </div>
  );
}
