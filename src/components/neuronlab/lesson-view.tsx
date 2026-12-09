import { useCallback, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { SceneView } from "@/components/neuronlab/scene";
import type { Lesson } from "@/data/neuronlab/types";

export function LessonView({
  lesson,
  step,
  onStep,
  prev,
  next,
}: {
  lesson: Lesson;
  step: number;
  onStep: (n: number) => void;
  prev?: { id: string; title: string } | undefined;
  next?: { id: string; title: string } | undefined;
}) {
  const total = lesson.steps.length;
  const current = lesson.steps[step]!;

  const go = useCallback(
    (delta: number) => {
      const n = step + delta;
      if (n >= 0 && n < total) onStep(n);
    },
    [step, total, onStep],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  return (
    <article>
      <header className="page-head pb-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <Link to="/neuronlab" className="rule-label hover:text-foreground">
              NeuronLab
            </Link>
            <h1 className="mt-2 text-3xl font-normal tracking-tight md:text-4xl">{lesson.title}</h1>
          </div>
          <span className="fig-label">
            Step {step + 1} / {total}
          </span>
        </div>
        <p className="mt-3 max-w-2xl text-muted-foreground">{lesson.summary}</p>
      </header>

      {/* Progress: one tick per step, filled up to the current one. */}
      <div className="mt-6 flex gap-1" aria-hidden="true">
        {lesson.steps.map((s, i) => (
          <button
            key={s.label}
            onClick={() => onStep(i)}
            title={s.label}
            className={`h-1 flex-1 transition-opacity ${i <= step ? "bg-foreground" : "bg-border"} ${
              i === step ? "opacity-100" : "opacity-60 hover:opacity-90"
            }`}
          />
        ))}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <span className="rule-label">{current.kind}</span>
          <h2 className="mt-2 text-2xl font-normal tracking-tight">{current.label}</h2>

          <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted-foreground">
            {current.body.map((p, i) => (
              <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </div>

          {current.facts && (
            <dl className="panel mt-6 divide-y divide-border">
              {current.facts.rows.map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-6 px-4 py-2.5">
                  <dt className="text-sm text-muted-foreground">{k}</dt>
                  <dd className="font-mono text-sm">{v}</dd>
                </div>
              ))}
            </dl>
          )}

          {current.note && (
            <aside className="mt-6 border-l border-border pl-4">
              <p className="rule-label">{current.note.title}</p>
              <p className="mt-1.5 text-muted-foreground">{current.note.text}</p>
            </aside>
          )}

          <div className="mt-8 flex select-none items-center gap-3">
            <button
              onClick={() => go(-1)}
              disabled={step === 0}
              className="border border-border px-4 py-2 font-mono text-sm disabled:opacity-35 enabled:hover:bg-foreground enabled:hover:text-background"
            >
              ← Back
            </button>
            <button
              onClick={() => go(1)}
              disabled={step === total - 1}
              className="border border-foreground bg-foreground px-4 py-2 font-mono text-sm text-background disabled:opacity-35 enabled:hover:bg-background enabled:hover:text-foreground"
            >
              Next →
            </button>
            <span
              className="fig-label pointer-events-none hidden select-none items-center gap-1.5 sm:inline-flex"
              aria-hidden="true"
            >
              <kbd className="keycap">←</kbd>
              <kbd className="keycap">→</kbd>
              <span className="ml-0.5">to move</span>
            </span>
          </div>
        </div>

        <figure className="panel p-4">
          <SceneView scene={current.state} />
          <figcaption className="fig-label mt-3">
            Fig. {step + 1} — {current.label}
          </figcaption>
        </figure>
      </div>

      <footer className="page-head mt-16 border-b-0 border-t pt-6">
        {lesson.video && (
          <p className="text-muted-foreground">
            Deeper look:{" "}
            <a
              href={lesson.video.href}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:text-foreground"
            >
              {lesson.video.title}
            </a>{" "}
            <span className="fig-label">3Blue1Brown</span>
          </p>
        )}
        <nav className="mt-5 flex flex-wrap items-center justify-between gap-4">
          {prev ? (
            <Link to="/neuronlab/$lessonId" params={{ lessonId: prev.id }} className="group">
              <span className="fig-label">Previous</span>
              <span className="block group-hover:underline">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              to="/neuronlab/$lessonId"
              params={{ lessonId: next.id }}
              className="group text-right"
            >
              <span className="fig-label">Next lesson</span>
              <span className="block group-hover:underline">{next.title}</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </footer>
    </article>
  );
}
