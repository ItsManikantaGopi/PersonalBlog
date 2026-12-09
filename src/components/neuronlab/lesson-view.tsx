import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Practice, practiceCount } from "@/components/neuronlab/practice";
import { SceneView } from "@/components/neuronlab/scene";
import { Scene3D } from "@/components/neuronlab/three/scene3d";
import { useViewMode } from "@/components/neuronlab/view-mode";
import { ViewToggle } from "@/components/neuronlab/view-toggle";
import type { Lesson, Step } from "@/data/neuronlab/types";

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
  const { mode } = useViewMode();

  const practice = lesson.practice?.length ? lesson.practice : undefined;
  const [practiceOpen, setPracticeOpen] = useState(false);

  /**
   * Which way the last move went, so the new step can come in from the side it
   * was asked for. Held in a ref as well as state because `go` must not be
   * rebuilt when the direction changes — that would tear down the key handler
   * on every step.
   */
  const [dir, setDir] = useState<1 | -1>(1);
  /**
   * Whether the reader has actually moved yet. Nothing animates on the first
   * render: the entrance animations use `both` fill mode, so an element
   * carrying one sits at opacity 0 until the animation runs, and a lesson that
   * arrives mid-animation — or in a link preview, or with JS still parsing —
   * would show a blank column. The page is complete at rest and only the move
   * itself is animated, which is also the only place the motion means anything.
   */
  const [moved, setMoved] = useState(false);
  const stepRef = useRef(step);
  stepRef.current = step;

  const goTo = useCallback(
    (n: number) => {
      if (n < 0 || n >= total || n === stepRef.current) return;
      setDir(n > stepRef.current ? 1 : -1);
      setMoved(true);
      onStep(n);
    },
    [total, onStep],
  );

  const go = useCallback((delta: number) => goTo(stepRef.current + delta), [goTo]);

  const slide = !moved ? "" : dir > 0 ? "step-next" : "step-prev";
  const rise = moved ? "rise" : "";

  /**
   * A short nudge on the figure, and deliberately not a fade.
   *
   * The figure used to fade from nothing on every step. That made sense while
   * the diagrams cut straight to their new values: something had to mark the
   * change. Now that the figures ease their own numbers, a fade actively hides
   * the thing worth seeing. A bar takes about 460ms to fall to half its height,
   * and for most of that it would have been fading in, so the reader would see
   * a new figure appear rather than the old one move.
   *
   * What is left is a small settle on the frame, enough to say "this responded
   * to you" without covering what happens inside it.
   */
  const figRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!moved) return;
    const el = figRef.current;
    if (!el?.animate) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    el.getAnimations().forEach((a) => a.cancel());
    el.animate(
      [{ transform: "perspective(900px) translate3d(0, 5px, -22px)" }, { transform: "none" }],
      { duration: 260, easing: "cubic-bezier(0.3, 0.7, 0.2, 1)" },
    );
  }, [step, moved]);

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
          <div className="flex items-baseline gap-4">
            {/* The figure column is sticky, so the practice section is below
                the fold on every lesson and a reader has no reason to scroll
                for something they do not know is there. */}
            {practice && (
              <button
                onClick={() => {
                  setPracticeOpen(true);
                  document.getElementById("practice")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="fig-label underline underline-offset-4 hover:text-foreground"
              >
                {practiceCount(practice)} problems
              </button>
            )}
            <span className="fig-label">
              Step {step + 1} / {total}
            </span>
          </div>
        </div>
        <p className="mt-3 max-w-2xl text-muted-foreground">{lesson.summary}</p>
      </header>

      {/* Progress: one tick per step, filled up to the current one. */}
      <div className="mt-6 flex gap-1" aria-hidden="true">
        {lesson.steps.map((s, i) => (
          <button
            key={s.label}
            onClick={() => goTo(i)}
            title={s.label}
            className={`h-1 flex-1 transition-opacity ${i <= step ? "bg-foreground" : "bg-border"} ${
              i === step ? "opacity-100" : "opacity-60 hover:opacity-90"
            }`}
          />
        ))}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
        <div className="lg:sticky lg:top-24 lg:self-start">
          {/* Every step is laid into the same grid cell, so the column is
              always as tall as the tallest step in the lesson and the Back/Next
              row below never moves as you click through. Steps vary a lot —
              8rem to 38rem across the course — and a fixed floor would still
              have let the tallest 8% shove the buttons down. Only the current
              step is visible; the rest are inert height. */}
          <div className="grid">
            {lesson.steps.map((s, i) => (
              <div
                key={`ghost-${i}`}
                className="invisible col-start-1 row-start-1"
                aria-hidden="true"
              >
                <StepBody step={s} />
              </div>
            ))}
            {/* Keyed on the step so React remounts it and the entrance
                animation runs again. Without the key the class is already
                applied and the browser has nothing to restart. */}
            <div key={step} className={`col-start-1 row-start-1 ${slide}`}>
              <StepBody step={current} rise={rise} />
            </div>
          </div>

          <div className="mt-8 flex select-none items-center gap-3">
            <button
              onClick={() => go(-1)}
              disabled={step === 0}
              className="nav-3d border border-border px-4 py-2 font-mono text-sm disabled:opacity-35 enabled:hover:bg-foreground enabled:hover:text-background"
            >
              ← Back
            </button>
            <button
              onClick={() => go(1)}
              disabled={step === total - 1}
              className="nav-3d border border-foreground bg-foreground px-4 py-2 font-mono text-sm text-background disabled:opacity-35 enabled:hover:bg-background enabled:hover:text-foreground"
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

        {/* The figure is an object, not a slide: it settles back into place
            with a little depth instead of sliding sideways, which is what
            reads as "the diagram changed" rather than "the page changed".

            Driven from script rather than by keying this element. A `key` here
            would restart the CSS animation, but it also remounts the scene —
            and `Plane` eases its grid from the previous matrix to the new one
            across a step, which a remount destroys: the hook initialises its
            "from" to the new matrix, sees no change and never animates. So the
            settle is played on the element while the scene underneath it
            survives and keeps its own state. */}
        <figure className="panel-raised p-4 lg:sticky lg:top-24 lg:self-start">
          <div ref={figRef}>
            {mode === "3d" ? (
              <Scene3D scene={current.state} />
            ) : (
              <SceneView scene={current.state} />
            )}
          </div>
          <figcaption className="fig-label mt-3 flex items-center justify-between gap-4">
            <span>
              Fig. {step + 1} — {current.label}
            </span>
            <ViewToggle />
          </figcaption>
        </figure>
      </div>

      {practice && <Practice sets={practice} open={practiceOpen} onToggle={setPracticeOpen} />}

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

/**
 * One step's prose, facts and note.
 *
 * Rendered twice: once per step as invisible height so the column never
 * changes size, and once for real. Both go through here so the reserved height
 * is always exactly the height of the thing it is reserving for.
 */
function StepBody({ step, rise = "" }: { step: Step; rise?: string }) {
  return (
    <>
      <span className="rule-label">{step.kind}</span>
      <h2 className="mt-2 text-2xl font-normal tracking-tight">{step.label}</h2>

      <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted-foreground">
        {step.body.map((p, i) => (
          <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
        ))}
      </div>

      {step.facts && (
        <dl
          className={`${rise} panel-raised mt-6 divide-y divide-border`}
          style={{ animationDelay: "90ms" }}
        >
          {step.facts.rows.map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-6 px-4 py-2.5">
              <dt className="text-sm text-muted-foreground">{k}</dt>
              <dd className="font-mono text-sm">{v}</dd>
            </div>
          ))}
        </dl>
      )}

      {step.note && (
        <aside
          className={`${rise} mt-6 border-l-2 border-border pl-4`}
          style={{ animationDelay: step.facts ? "150ms" : "90ms" }}
        >
          <p className="rule-label">{step.note.title}</p>
          <p className="mt-1.5 text-muted-foreground">{step.note.text}</p>
        </aside>
      )}
    </>
  );
}
