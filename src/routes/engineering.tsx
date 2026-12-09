import { createFileRoute } from "@tanstack/react-router";
import { MobileNav } from "@/components/mobile-nav";
import {
  profile,
  stats,
  results,
  projects,
  roles,
  skillGroups,
  education,
  serviceOffer,
  problems,
  engagementSteps,
} from "@/data/portfolio";

const siteUrl = profile.site;
const pageTitle = "Software engineering profile — Manikanta Gopi";
const pageDescription =
  "Backend, cloud and Kubernetes engineering: results, systems built, services, and experience.";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      name: `${profile.name} — Backend & Platform Engineering`,
      url: `${siteUrl}/engineering`,
      provider: { "@id": `${siteUrl}/#person` },
      areaServed: "Worldwide",
      serviceType: serviceOffer.map((s) => s.title),
    },
  ],
};

export const Route = createFileRoute("/engineering")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: `${siteUrl}/engineering` },
      { property: "og:image", content: `${siteUrl}/og-image.png` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: pageTitle },
      { name: "twitter:description", content: pageDescription },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/engineering` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: EngineeringProfile,
});

const nav = [
  { href: "#results", label: "Results" },
  { href: "#problems", label: "Problems" },
  { href: "#work", label: "Work" },
  { href: "#consulting", label: "Services" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const mobileNav = [
  { href: "/", label: "Research" },
  ...nav,
  { href: "/resume.pdf", label: "Resume" },
];

const consultingHref = `mailto:${profile.email}?subject=${encodeURIComponent(
  "Consulting request",
)}&body=${encodeURIComponent(
  "Hi Gopi,\n\nI'd like to discuss a project.\n\nCompany / product:\nWhat's expensive, slow or blocked:\nTimeline:\n\n",
)}`;

const bookingProps = { href: profile.booking, target: "_blank", rel: "noreferrer" } as const;

const primaryCtaClass =
  "inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-sm bg-foreground px-5 py-2.5 font-mono text-sm text-background transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const secondaryCtaClass =
  "inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-sm border border-border px-5 py-2.5 font-mono text-sm transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background";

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
    <section id={id} className="scroll-mt-20 border-t border-border py-16 md:py-20">
      <div className="mx-auto w-full max-w-3xl px-6">
        <div className="mb-9 flex flex-col gap-3">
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

function EngineeringProfile() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-6 py-4">
          <a
            href="/"
            className="shrink-0 font-mono text-sm tracking-tight text-muted-foreground transition-colors hover:text-foreground"
          >
            ← Research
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
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
            >
              Resume
            </a>
          </nav>
          <MobileNav items={mobileNav} />
        </div>
      </header>

      <main id="top">
        <section className="page-head">
          <div className="mx-auto w-full max-w-3xl px-6 pb-14 pt-14 md:pb-16 md:pt-20">
            <span className="rule-label">Software engineering profile</span>
            <h1 className="mt-5 text-4xl font-normal leading-[1.1] tracking-tight md:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-3 text-xl text-muted-foreground">{profile.tagline}</p>
            <div className="mt-7 space-y-4 leading-relaxed text-muted-foreground">
              {profile.intro.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a {...bookingProps} className={primaryCtaClass}>
                Book a free intro call →
              </a>
              <a href="/resume.pdf" target="_blank" rel="noreferrer" className={secondaryCtaClass}>
                Resume ↗
              </a>
            </div>

            <dl className="mt-12 border-t border-border">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="grid gap-1 border-b border-border py-4 md:grid-cols-[120px_1fr_auto] md:items-baseline md:gap-6"
                >
                  <dt className="font-mono text-lg">{s.value}</dt>
                  <dd>{s.label}</dd>
                  <dd className="font-mono text-[11px] text-muted-foreground">{s.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Section
          id="results"
          index="01"
          title="Results"
          lead="What changed after the work — cost, reliability, capacity or operational control."
        >
          <dl className="border-t border-border">
            {results.map((r) => (
              <div key={r.label} className="border-b border-border py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <dt className="text-lg">{r.label}</dt>
                  <dd className="font-mono text-lg">{r.value}</dd>
                </div>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.detail}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section
          id="problems"
          index="02"
          title="Problems I solve"
          lead="Not which tools I know — which engineering problem I can help make clearer."
        >
          <ol className="border-t border-border">
            {problems.map((p) => (
              <li key={p.title} className="border-b border-border py-6">
                <h3 className="text-xl font-normal tracking-tight">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{p.summary}</p>
                <p className="mt-3 border-l border-border pl-4 text-sm leading-relaxed text-muted-foreground">
                  <span className="fig-label">Proof · </span>
                  {p.evidence}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        <Section
          id="work"
          index="03"
          title="Work"
          lead="Systems designed, owned or rebuilt — at the architecture level, not as a list of technologies."
        >
          <ol className="border-t border-border">
            {projects.map((p) => (
              <li key={p.slug} className="border-b border-border py-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <span className="fig-label">{p.kind}</span>
                  <span className="font-mono text-[11px] text-muted-foreground">{p.period}</span>
                </div>
                <h3 className="mt-3 text-xl font-normal leading-snug tracking-tight">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{p.summary}</p>
                <p className="mt-3 font-mono text-[11px] text-muted-foreground">
                  {p.stack.join(" · ")}
                </p>
                {p.href ? (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block font-mono text-xs underline decoration-border underline-offset-4 hover:decoration-foreground"
                  >
                    Source ↗
                  </a>
                ) : null}
              </li>
            ))}
          </ol>
        </Section>

        <Section
          id="consulting"
          index="04"
          title="Services"
          lead="Fixed-scope engagements — from a focused review of an expensive or unreliable system to a complete product build."
        >
          <ol className="border-t border-border">
            {serviceOffer.map((s) => (
              <li key={s.title} className="border-b border-border py-6">
                <h3 className="text-xl font-normal tracking-tight">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{s.summary}</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  <span className="fig-label">Fit · </span>
                  {s.fit}
                </p>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  <span className="fig-label">You get · </span>
                  {s.deliverable}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-10">
            <p className="rule-label">How an engagement works</p>
            <ol className="mt-4 border-t border-border">
              {engagementSteps.map((s) => (
                <li
                  key={s.step}
                  className="grid gap-1 border-b border-border py-5 md:grid-cols-[40px_1fr] md:gap-6"
                >
                  <span className="font-mono text-sm text-muted-foreground">{s.step}</span>
                  <div>
                    <h4 className="text-base">{s.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {s.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a {...bookingProps} className={primaryCtaClass}>
              Book a free call →
            </a>
            <a href={consultingHref} className={secondaryCtaClass}>
              Email instead
            </a>
          </div>
        </Section>

        <Section id="experience" index="05" title="Experience">
          <ol className="border-t border-border">
            {roles.map((r) => (
              <li key={r.title + r.period} className="border-b border-border py-7">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-xl font-normal tracking-tight">{r.title}</h3>
                  <span className="font-mono text-[11px] text-muted-foreground">{r.period}</span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-muted-foreground">{r.company}</p>
                <p className="mt-3 leading-relaxed text-muted-foreground">{r.summary}</p>
                <ul className="mt-4 space-y-2">
                  {r.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-2 h-px w-3 shrink-0 bg-border" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 font-mono text-[11px] text-muted-foreground">
                  {r.stack.join(" · ")}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        <Section
          id="skills"
          index="06"
          title="Toolkit"
          lead="The result of solving the problems above, not the product itself."
        >
          <dl className="border-t border-border">
            {skillGroups.map((g) => (
              <div
                key={g.name}
                className="grid gap-1 border-b border-border py-4 md:grid-cols-[160px_1fr] md:gap-6"
              >
                <dt className="fig-label md:pt-1">{g.name}</dt>
                <dd className="font-mono text-sm text-muted-foreground">{g.items.join(" · ")}</dd>
              </div>
            ))}
            {education.map((e) => (
              <div
                key={e.institution}
                className="grid gap-1 border-b border-border py-4 md:grid-cols-[160px_1fr] md:gap-6"
              >
                <dt className="fig-label md:pt-1">Education</dt>
                <dd className="text-sm text-muted-foreground">
                  {e.qualification} — {e.institution} · {e.year} · {e.detail}
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section
          id="contact"
          index="07"
          title="Contact"
          lead="Tell me what is expensive, slow, unreliable or hard to reason about. A short description is enough to start."
        >
          <div className="flex flex-wrap gap-3">
            <a {...bookingProps} className={primaryCtaClass}>
              Book a free call ↗
            </a>
            <a href={consultingHref} className={secondaryCtaClass}>
              Email me →
            </a>
          </div>
          <dl className="mt-10 border-t border-border">
            {[
              { label: "Email", href: `mailto:${profile.email}`, text: profile.email },
              { label: "Resume", href: "/resume.pdf", text: "resume.pdf ↗" },
              { label: "GitHub", href: profile.github, text: "GitHub ↗" },
              { label: "LinkedIn", href: profile.linkedin, text: "LinkedIn ↗" },
              { label: "Writing", href: profile.medium, text: "Medium ↗" },
            ].map((l) => (
              <div
                key={l.label}
                className="grid gap-1 border-b border-border py-4 md:grid-cols-[120px_1fr] md:gap-6"
              >
                <dt className="fig-label md:pt-1">{l.label}</dt>
                <dd>
                  <a
                    href={l.href}
                    target={l.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer"
                    className="font-mono text-sm underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                  >
                    {l.text}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      </main>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-3 px-6">
          <p className="font-mono text-[11px] text-muted-foreground">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <a
            href="/"
            className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
          >
            ← Research notes
          </a>
        </div>
      </footer>
    </div>
  );
}
