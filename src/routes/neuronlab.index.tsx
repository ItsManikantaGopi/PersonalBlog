import { createFileRoute, Link } from "@tanstack/react-router";
import { MobileNav } from "@/components/mobile-nav";
import { allLessons, readyCount, tracks } from "@/data/neuronlab";
import { profile } from "@/data/portfolio";

const siteUrl = profile.site;
const pageTitle = "NeuronLab — machine learning, one picture at a time";
const pageDescription =
  "A visual course in the mathematics and engineering behind machine learning. Short lessons, each one figure at a time, from vectors to transformers to on-device deployment.";

export const Route = createFileRoute("/neuronlab/")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${siteUrl}/neuronlab` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/neuronlab` }],
  }),
  component: NeuronLabIndex,
});

const navItems = [
  { href: "/classic", label: "Research" },
  { href: "/engineering", label: "Engineering" },
  { href: "/neuronlab", label: "NeuronLab", current: true },
];

const shell = "mx-auto w-full max-w-6xl px-6 md:px-10 2xl:max-w-[88rem]";

function NeuronLabIndex() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="page-head sticky top-0 z-40 bg-background/92 backdrop-blur">
        <div className={`${shell} flex h-16 items-center justify-between`}>
          <Link to="/classic" className="font-mono text-sm tracking-wide">
            {profile.name}
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            <Link to="/classic" className="rule-label hover:text-foreground">
              Research
            </Link>
            <Link to="/engineering" className="rule-label hover:text-foreground">
              Engineering
            </Link>
            <span className="rule-label text-foreground">NeuronLab</span>
          </nav>
          <MobileNav items={navItems} />
        </div>
      </header>

      <main className={`${shell} pb-24`}>
        <section className="page-head py-16 md:py-24">
          <span className="rule-label">NeuronLab</span>
          <h1 className="mt-4 max-w-3xl text-4xl font-normal leading-tight tracking-tight md:text-6xl">
            Machine learning, one picture at a time.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Short lessons that move one step at a time. The explanation is on the left, a figure on
            the right, and the figure changes as you go. No prerequisites beyond school algebra.
          </p>
          <p className="fig-label mt-8">
            {readyCount} of {allLessons.length} lessons written
          </p>
        </section>

        {tracks.map((track, ti) => (
          <section key={track.id} className="page-head py-14">
            <div className="grid gap-6 lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-14">
              <div className="lg:sticky lg:top-24 lg:self-start">
                <span className="rule-label">{String(ti + 1).padStart(2, "0")}</span>
                <h2 className="mt-1.5 text-2xl font-normal tracking-tight md:text-3xl">
                  {track.title}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">{track.blurb}</p>
              </div>

              <div className="space-y-10">
                {track.chapters.map((chapter) => (
                  <div key={chapter.id}>
                    <h3 className="rule-label">{chapter.title}</h3>
                    <ol className="mt-4 divide-y divide-border border-t border-border">
                      {chapter.lessons.map((lesson, li) => {
                        const n = String(li + 1).padStart(2, "0");
                        if (lesson.draft) {
                          return (
                            <li
                              key={lesson.id}
                              className="flex items-baseline gap-4 py-3 opacity-45"
                            >
                              <span className="font-mono text-xs text-muted-foreground">{n}</span>
                              <div className="min-w-0">
                                <span>{lesson.title}</span>
                                <span className="fig-label ml-3">soon</span>
                                <p className="text-sm text-muted-foreground">{lesson.summary}</p>
                              </div>
                            </li>
                          );
                        }
                        return (
                          <li key={lesson.id}>
                            <Link
                              to="/neuronlab/$lessonId"
                              params={{ lessonId: lesson.id }}
                              className="group flex items-baseline gap-4 py-3 hover:bg-surface"
                            >
                              <span className="font-mono text-xs text-muted-foreground">{n}</span>
                              <div className="min-w-0">
                                <span className="group-hover:underline underline-offset-4">
                                  {lesson.title}
                                </span>
                                <span className="fig-label ml-3">{lesson.steps.length} steps</span>
                                <p className="text-sm text-muted-foreground">{lesson.summary}</p>
                              </div>
                            </Link>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
