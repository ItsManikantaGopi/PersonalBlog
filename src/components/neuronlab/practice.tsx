import { useId, useState } from "react";
import { SceneView } from "@/components/neuronlab/scene";
import type { Problem, PracticeSet } from "@/data/neuronlab/types";

/**
 * Problems to work on paper.
 *
 * The reading column and the figure teach by being watched. Nothing there asks
 * the reader to commit to an answer, and a reader who never commits cannot
 * tell understanding from recognition. These sets are the other half: a worked
 * example with its working open, then problems of the same shape with the
 * working hidden until asked for.
 *
 * The working stays hidden behind a button rather than a <details> arrow
 * because the point is the moment of choosing to look. A reader who has not
 * tried yet should have to say so.
 */
/** How many problems a lesson's practice holds, for the cue in the header. */
export function practiceCount(sets: PracticeSet[]) {
  return sets.reduce((n, s) => n + s.practice.length, 0);
}

export function Practice({
  sets,
  open,
  onToggle,
}: {
  sets: PracticeSet[];
  open: boolean;
  onToggle: (open: boolean) => void;
}) {
  const panel = useId();

  const count = practiceCount(sets);

  return (
    <section id="practice" className="mt-16 scroll-mt-24 border-t pt-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <span className="rule-label">Practice</span>
          <h2 className="mt-2 text-2xl font-normal tracking-tight">Work it on paper</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            {sets.length} worked {sets.length === 1 ? "example" : "examples"}, then {count}{" "}
            {count === 1 ? "problem" : "problems"} to try. Pen and paper are enough for all of them.
          </p>
        </div>
        <button
          onClick={() => onToggle(!open)}
          aria-expanded={open}
          aria-controls={panel}
          className="nav-3d border border-foreground bg-foreground px-4 py-2 font-mono text-sm text-background hover:bg-background hover:text-foreground"
        >
          {open ? "Hide practice" : "Practice →"}
        </button>
      </div>

      {open && (
        <div id={panel} className="mt-8 space-y-12">
          {sets.map((set, i) => (
            <PracticeSetView key={set.concept} set={set} index={i + 1} />
          ))}
        </div>
      )}
    </section>
  );
}

function PracticeSetView({ set, index }: { set: PracticeSet; index: number }) {
  return (
    <div>
      <h3 className="font-mono text-sm">
        <span className="text-muted-foreground">{index}.</span> {set.concept}
      </h3>

      <div className="mt-4 panel-raised p-5">
        <p className="rule-label">Worked example</p>
        <ProblemView problem={set.worked} open />
      </div>

      <ol className="mt-4 space-y-4">
        {set.practice.map((p, i) => (
          <li key={i} className="panel-raised p-5">
            <p className="rule-label">
              Problem {index}.{i + 1}
            </p>
            <ProblemView problem={p} />
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * One problem.
 *
 * `open` is the worked example, whose working is part of the question rather
 * than an answer to it. Everything else starts closed, and the hint comes out
 * before the solution so a reader who only needs a nudge does not have to
 * spend the whole answer to get it.
 */
function ProblemView({ problem, open = false }: { problem: Problem; open?: boolean }) {
  const [shown, setShown] = useState(open);
  const [hinted, setHinted] = useState(false);
  const working = useId();

  return (
    <>
      <p
        className="mt-2 text-lg leading-relaxed"
        dangerouslySetInnerHTML={{ __html: problem.ask }}
      />

      {/* Held to a thumbnail. A problem's figure is a prompt to draw your own,
          not the lesson's figure again: at full size it fills the screen and
          the reader scrolls past the question to reach it. */}
      {problem.figure && (
        <div className="mt-4 max-w-lg border border-border p-2">
          <SceneView scene={problem.figure} />
        </div>
      )}

      {!open && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShown((v) => !v)}
            aria-expanded={shown}
            aria-controls={working}
            className="nav-3d border border-border px-3 py-1.5 font-mono text-xs hover:bg-foreground hover:text-background"
          >
            {shown ? "Hide working" : "Reveal working"}
          </button>
          {problem.hint && !hinted && !shown && (
            <button
              onClick={() => setHinted(true)}
              className="font-mono text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              Stuck? Take a hint
            </button>
          )}
        </div>
      )}

      {problem.hint && hinted && !shown && (
        <p className="mt-3 border-l-2 border-border pl-4 text-muted-foreground">
          <span className="rule-label">Hint</span>
          <span className="mt-1 block">{problem.hint}</span>
        </p>
      )}

      {shown && (
        <div id={working} className="mt-4 border-l-2 border-border pl-4">
          <p className="rule-label">Working</p>
          <ol className="mt-2 space-y-1.5 text-muted-foreground">
            {problem.solution.map((line, i) => (
              <li key={i} className="flex gap-3">
                <span className="select-none font-mono text-xs opacity-50">{i + 1}</span>
                <span dangerouslySetInnerHTML={{ __html: line }} />
              </li>
            ))}
          </ol>
          <p className="mt-3 font-mono text-sm">
            <span className="text-muted-foreground">Answer: </span>
            <span dangerouslySetInnerHTML={{ __html: problem.answer }} />
          </p>
        </div>
      )}
    </>
  );
}
