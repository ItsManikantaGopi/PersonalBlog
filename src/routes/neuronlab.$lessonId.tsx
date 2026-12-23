import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { MobileNav } from "@/components/mobile-nav";
import { LessonView } from "@/components/neuronlab/lesson-view";
import { allLessons, lessonById } from "@/data/neuronlab";
import { profile } from "@/data/portfolio";

const siteUrl = profile.site;

export const Route = createFileRoute("/neuronlab/$lessonId")({
  validateSearch: (search: Record<string, unknown>): { step?: number } => {
    const raw = Number(search["step"]);
    return Number.isFinite(raw) && raw > 0 ? { step: Math.floor(raw) } : {};
  },
  /**
   * Returns only the serialisable fields. Loader data is serialised from the
   * server to the client, and a GraphScene carries `f: (x) => number`, which
   * cannot cross that boundary. The component reads the whole lesson out of
   * the static registry by id instead.
   */
  loader: ({ params }) => {
    const lesson = lessonById.get(params.lessonId);
    if (!lesson || lesson.draft) throw notFound();
    return { id: lesson.id, title: lesson.title, summary: lesson.summary };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const title = `${loaderData.title} — NeuronLab`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.summary },
        { property: "og:type", content: "article" },
      ],
      links: [{ rel: "canonical", href: `${siteUrl}/neuronlab/${loaderData.id}` }],
    };
  },
  component: LessonPage,
});

const navItems = [
  { href: "/classic", label: "Research" },
  { href: "/engineering", label: "Engineering" },
  { href: "/neuronlab", label: "NeuronLab", current: true },
];

const shell = "mx-auto w-full max-w-6xl px-6 md:px-10 2xl:max-w-[88rem]";

function LessonPage() {
  const lesson = lessonById.get(Route.useLoaderData().id)!;
  const { step } = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });

  const index = Math.min(Math.max((step ?? 1) - 1, 0), lesson.steps.length - 1);
  const position = allLessons.findIndex((l) => l.id === lesson.id);
  const pick = (offset: number) => {
    const candidate = allLessons[position + offset];
    return candidate && !candidate.draft ? { id: candidate.id, title: candidate.title } : undefined;
  };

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
            <Link to="/neuronlab" className="rule-label hover:text-foreground">
              NeuronLab
            </Link>
          </nav>
          <MobileNav items={navItems} />
        </div>
      </header>

      <main className={`${shell} py-12 pb-24`}>
        <LessonView
          lesson={lesson}
          step={index}
          onStep={(n) =>
            navigate({ search: n === 0 ? {} : { step: n + 1 }, replace: true, resetScroll: false })
          }
          prev={pick(-1)}
          next={pick(1)}
        />
      </main>
    </div>
  );
}
