import { createFileRoute } from "@tanstack/react-router";
import { MobileNav } from "@/components/mobile-nav";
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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: `${siteUrl}/` },
      { property: "og:image", content: `${siteUrl}/og-image.png` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: pageTitle },
      { name: "twitter:description", content: pageDescription },
      { name: "twitter:image", content: `${siteUrl}/og-image.png` },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Home,
});

const nav = [
  { href: "#expertise", label: "Expertise" },
  { href: "#research", label: "Research" },
  { href: "#contact", label: "Contact" },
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

const linkClass =
  "font-mono text-sm underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground";

function Section({
  id,
  index,
  title,
  lead,
  children,
}: {
  id: string;
  index: string;
  title: string;
  lead?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-border py-16 md:py-24">
      <div className="mx-auto w-full max-w-3xl px-6">
        <div className="mb-10 flex flex-col gap-3">
          <span className="rule-label">
            {index} / {title}
          </span>
          <h2 className="text-3xl font-normal tracking-tight md:text-4xl">{title}</h2>
          {lead ? <p className="text-muted-foreground">{lead}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-5 grid gap-1.5 md:grid-cols-[96px_1fr] md:gap-6">
      <p className="fig-label md:pt-1.5">{label}</p>
      <p className="leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-6 py-4">
          <a href="#top" className="shrink-0 font-mono text-sm tracking-tight">
            {profile.name}
          </a>
          <nav className="hidden gap-6 md:flex">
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
          <MobileNav items={nav} />
        </div>
      </header>

      <main id="top">
        <section className="page-head">
          <div className="mx-auto w-full max-w-3xl px-6 pb-16 pt-14 md:pb-20 md:pt-20">
            <span className="rule-label">
              {profile.role} · {profile.location}
            </span>
            <h1 className="mt-5 text-4xl font-normal leading-[1.1] tracking-tight md:text-5xl">
              Research notes on production backend systems
            </h1>
            <div className="mt-7 space-y-4 text-lg leading-relaxed text-muted-foreground">
              {researchStatement.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <Figure n="00" caption="How a question here gets answered.">
              <MethodDiagram />
            </Figure>
          </div>
        </section>

        <Section
          id="expertise"
          index="01"
          title="Expertise"
          lead="Where the questions come from — the areas I work in day to day."
        >
          <ol className="border-t border-border">
            {expertise.map((e) => (
              <li key={e.area} className="border-b border-border py-6">
                <h3 className="text-xl font-normal tracking-tight">{e.area}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{e.summary}</p>
                <p className="mt-3 font-mono text-[11px] text-muted-foreground">
                  {e.keywords.join(" · ")}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        <Section
          id="research"
          index="02"
          title="Research"
          lead="A question, how it was measured, and what the measurement said."
        >
          <div className="space-y-16">
            {research.map((note) => {
              const Diagram = figures[note.id];
              return (
                <article key={note.id} className="border-t border-border pt-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="fig-label">Note {note.figure}</span>
                    <span className="fig-label">{note.status}</span>
                  </div>
                  <h3 className="mt-4 text-2xl font-normal leading-snug tracking-tight">
                    {note.title}
                  </h3>
                  <Field label="Question">{note.question}</Field>
                  <Field label="Method">{note.method}</Field>
                  <Field label="Finding">{note.finding}</Field>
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

        <Section
          id="contact"
          index="03"
          title="Contact"
          lead="Bring a question with evidence attached — a bill, a trace, a graph that does not make sense."
        >
          <dl className="border-t border-border">
            <div className="grid gap-1 border-b border-border py-5 md:grid-cols-[120px_1fr] md:gap-6">
              <dt className="fig-label md:pt-1">Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`} className={linkClass}>
                  {profile.email}
                </a>
              </dd>
            </div>
            <div className="grid gap-1 border-b border-border py-5 md:grid-cols-[120px_1fr] md:gap-6">
              <dt className="fig-label md:pt-1">Call</dt>
              <dd>
                <a href={profile.booking} target="_blank" rel="noreferrer" className={linkClass}>
                  Book a free 15-minute slot ↗
                </a>
              </dd>
            </div>
            <div className="grid gap-1 border-b border-border py-5 md:grid-cols-[120px_1fr] md:gap-6">
              <dt className="fig-label md:pt-1">Writing</dt>
              <dd>
                <a href={profile.medium} target="_blank" rel="noreferrer" className={linkClass}>
                  Medium ↗
                </a>
              </dd>
            </div>
            <div className="grid gap-1 border-b border-border py-5 md:grid-cols-[120px_1fr] md:gap-6">
              <dt className="fig-label md:pt-1">Code</dt>
              <dd>
                <a href={profile.github} target="_blank" rel="noreferrer" className={linkClass}>
                  GitHub ↗
                </a>
              </dd>
            </div>
            <div className="grid gap-1 border-b border-border py-5 md:grid-cols-[120px_1fr] md:gap-6">
              <dt className="fig-label md:pt-1">Profile</dt>
              <dd>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className={linkClass}>
                  LinkedIn ↗
                </a>
              </dd>
            </div>
            <div className="grid gap-1 py-5 md:grid-cols-[120px_1fr] md:gap-6">
              <dt className="fig-label md:pt-1">Location</dt>
              <dd className="font-mono text-sm text-muted-foreground">{profile.location}</dd>
            </div>
          </dl>
        </Section>
      </main>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-3 px-6">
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
