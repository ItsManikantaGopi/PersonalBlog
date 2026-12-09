import type { Lesson } from "./types";

export const experimentTracking: Lesson = {
  id: "experiment-tracking",
  title: "Experiment Tracking",
  summary: "A run depends on code, data, config and a seed, and only one of those is in git.",
  steps: [
    {
      label: "The recipe and the dish",
      kind: "Concept",
      body: [
        "A recipe card is written down. The ingredients bought that morning and the oven are not. Two cooks, one card, two different cakes.",
        "A <strong>training run</strong> is the same: the code, a data snapshot, a few dozen hand-chosen settings (the <strong>hyperparameters</strong>), a starting random number (the <strong>seed</strong>), the machine. Change one and the number at the end moves.",
        "Only the code is in git, though unlike the cake a run would repeat exactly if all of it were written down.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "code", label: "code", sub: "a commit", x: 0.2, y: 0.1, w: 2.4 },
          { id: "data", label: "data", sub: "a snapshot", x: 0.2, y: 1.5, w: 2.4 },
          { id: "cfg", label: "config", sub: "40 numbers", x: 0.2, y: 2.9, w: 2.4 },
          { id: "seed", label: "seed + device", sub: "rarely recorded", x: 0.2, y: 4.3, w: 2.4 },
          {
            id: "run",
            label: "training run",
            sub: "hours to days",
            x: 4.6,
            y: 2.2,
            w: 2.8,
            role: "subject",
          },
          { id: "metric", label: "a number", sub: "8 bytes", x: 8.8, y: 1.1, w: 2.8 },
          { id: "ckpt", label: "a checkpoint", sub: "gigabytes", x: 8.8, y: 3.4, w: 2.8 },
        ],
        edges: [
          { from: "code", to: "run" },
          { from: "data", to: "run" },
          { from: "cfg", to: "run" },
          { from: "seed", to: "run" },
          { from: "run", to: "metric" },
          { from: "run", to: "ckpt" },
        ],
      },
    },
    {
      label: "The ticket and the coat",
      kind: "Step",
      body: [
        "A cloakroom takes the coat and gives you a ticket: a scrap of card with a number on it.",
        "The record of a run is the ticket: the commit, a <strong>digest</strong> of the data snapshot (a short fingerprint of the bytes), the whole config, the seed, the device type, the metrics. A few kilobytes of rows.",
        "The <strong>checkpoint</strong>, the saved weights, is the coat: object storage, under its own digest, which the row holds.",
      ],
      state: {
        kind: "flow",
        nodes: [
          {
            id: "run",
            label: "run #4712",
            sub: "one row",
            x: 0.3,
            y: 2.2,
            w: 2.8,
            role: "subject",
          },
          { id: "store", label: "run store", sub: "queryable", x: 4.4, y: 0.9, w: 3.0 },
          { id: "blob", label: "object store", sub: "sha256:...", x: 4.4, y: 3.4, w: 3.0 },
          { id: "q", label: "which run?", sub: "answerable later", x: 8.8, y: 2.2, w: 3.0 },
        ],
        edges: [
          { from: "run", to: "store", label: "params, metrics" },
          { from: "run", to: "blob", label: "weights" },
          { from: "store", to: "q" },
          { from: "blob", to: "q", dashed: true },
        ],
      },
      facts: {
        rows: [
          ["Code", "git sha"],
          ["Data", "snapshot digest"],
          ["Config", "the full resolved set"],
          ["Seed", "the integer, not 'default'"],
          ["Hardware", "device type and count"],
        ],
      },
    },
    {
      label: "Fifty runs, one notebook",
      kind: "Limit",
      body: [
        "A <strong>sweep</strong> is the same training repeated with one setting changed each time. Cheap to start, expensive to remember.",
        "Each bar is one run, scored on rows held back from training. Six runs, two tied for best, terminal closed.",
        "The information was never lost. Nobody wrote it down in a form that outlives the session.",
      ],
      state: {
        kind: "bars",
        yLabel: "held-out score, one sweep",
        yMax: 1,
        bars: [
          { label: "r-41", value: 0.81 },
          { label: "r-42", value: 0.83 },
          { label: "r-43", value: 0.79, muted: true },
          { label: "r-44", value: 0.86, role: "subject" },
          { label: "r-45", value: 0.84 },
          { label: "r-46", value: 0.86, role: "subject" },
        ],
      },
    },
    {
      label: "The noise floor",
      kind: "Limit",
      body: [
        "Step on a bathroom scale, off, on again. The number moves, and a change smaller than that wobble is not one you can see.",
        "Run the same config five times, changing nothing, and the scores still will not match. The order a GPU combines numbers in is not fixed, and the data loader shuffles with worker scheduling. Both move the last digits.",
        "That spread exists whether or not you measure it. Unmeasured, you cannot tell an improvement from a redraw.",
      ],
      state: {
        kind: "bars",
        yLabel: "accuracy points (illustrative)",
        bars: [
          { label: "seed spread", value: 0.9, role: "subject" },
          { label: "the win claimed", value: 0.4, muted: true },
        ],
      },
      note: {
        title: "Measure it once",
        text: "Five runs of the baseline, same config, different seeds. The spread is the bar every later change has to clear.",
      },
    },
    {
      label: "Comparable, or not",
      kind: "Concept",
      body: [
        "A runner's 3:58 on a flat track and 4:05 up a hill are not two results. They are two questions.",
        "Two runs are comparable only if they were scored on the same held-out rows, built from the same snapshot, with the same preprocessing.",
        "Change the eval set between runs and nothing errors: the numbers still line up in a table and mean nothing. Pin it as hard as the training set.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "a", label: "run A", sub: "snapshot 2026-03", x: 0.3, y: 0.6, w: 3.0 },
          { id: "b", label: "run B", sub: "snapshot 2026-07", x: 0.3, y: 3.6, w: 3.0 },
          { id: "ea", label: "eval set v3", x: 4.8, y: 0.6, w: 2.8, role: "subject" },
          { id: "eb", label: "eval set v4", x: 4.8, y: 3.6, w: 2.8, role: "compare" },
          {
            id: "cmp",
            label: "A beats B?",
            sub: "not a question",
            x: 9.0,
            y: 2.1,
            w: 2.8,
            dashed: true,
            role: "bad",
          },
        ],
        edges: [
          { from: "a", to: "ea" },
          { from: "b", to: "eb" },
          { from: "ea", to: "cmp", dashed: true },
          { from: "eb", to: "cmp", dashed: true },
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "The question that arrives at three in the morning is: what is serving right now, and what made it. Tracking is the chain that answers it backwards.",
        "Without the chain you have a file in object storage with a timestamp, and the only honest answer is that nobody knows.",
      ],
      state: {
        kind: "flow",
        nodes: [
          {
            id: "prod",
            label: "in production",
            sub: "model-7b-v4",
            x: 0.2,
            y: 2.2,
            w: 2.9,
            role: "subject",
          },
          { id: "run", label: "run #4712", sub: "recorded", x: 4.0, y: 2.2, w: 2.9 },
          { id: "snap", label: "snapshot", sub: "digest", x: 7.8, y: 0.9, w: 2.9 },
          { id: "cfg", label: "config + seed", sub: "recorded", x: 7.8, y: 3.4, w: 2.9 },
        ],
        edges: [
          { from: "prod", to: "run", label: "digest" },
          { from: "run", to: "snap" },
          { from: "run", to: "cfg" },
        ],
      },
    },
  ],
};

export const versioning: Lesson = {
  id: "data-and-model-versioning",
  title: "Data & Model Versioning",
  summary: "The data is part of the artefact, and it is far too big for git.",
  steps: [
    {
      label: "Three parts, one release",
      kind: "Concept",
      body: [
        "Shipping a model means shipping three things that have to agree: the weights, the <strong>preprocessing</strong> that turns raw input into the numbers the weights expect, and the snapshot of data the weights were fitted to.",
        "Two of those are the size of code. The third is not. That asymmetry is the whole problem.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "w", label: "weights", sub: "a binary blob", x: 0.3, y: 0.4, w: 3.0 },
          { id: "p", label: "preprocessing", sub: "tokenizer, scaling", x: 0.3, y: 2.3, w: 3.0 },
          { id: "d", label: "data snapshot", sub: "what it learned", x: 0.3, y: 4.2, w: 3.0 },
          {
            id: "r",
            label: "one release",
            sub: "or none of them",
            x: 5.4,
            y: 2.3,
            w: 3.0,
            role: "subject",
          },
          { id: "s", label: "serving", x: 9.4, y: 2.3, w: 2.3 },
        ],
        edges: [
          { from: "w", to: "r" },
          { from: "p", to: "r" },
          { from: "d", to: "r" },
          { from: "r", to: "s" },
        ],
      },
    },
    {
      label: "git is the wrong store",
      kind: "Limit",
      body: [
        "git is a filing cabinet that never throws anything out, and anyone who wants one page takes a copy of the whole cabinet. For source code that is exactly right.",
        "A data file rewritten weekly turns it into a repository nobody can clone. Beside this, the source tree is a line one pixel high, and that is the correct relative size.",
      ],
      state: {
        kind: "bars",
        yLabel: "MB, example mid-size model",
        bars: [
          { label: "source", value: 8, role: "subject" },
          { label: "configs", value: 1, muted: true },
          { label: "checkpoint", value: 13000 },
          { label: "data snapshot", value: 42000, role: "compare" },
        ],
      },
    },
    {
      label: "Address by content",
      kind: "Step",
      body: [
        "Run the bytes through a hash and out comes a short string: the same for the same bytes, different for any change. A fingerprint for a file.",
        "The bytes go to object storage under that fingerprint; a small pointer file in git holds it. The repo stays code-sized, the bytes immutable.",
        "A lockfile pins a dependency by digest for the same reason: a name can be re-pointed, a digest cannot. Here the file is 42 GB.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "f", label: "train.parquet", sub: "42 GB", x: 0.2, y: 2.2, w: 3.0 },
          { id: "h", label: "sha256", sub: "32 bytes", x: 4.3, y: 2.2, w: 2.6, role: "subject" },
          { id: "g", label: "in git", sub: "the pointer", x: 8.2, y: 0.9, w: 3.0 },
          { id: "o", label: "object store", sub: "the bytes", x: 8.2, y: 3.4, w: 3.0 },
        ],
        edges: [
          { from: "f", to: "h" },
          { from: "h", to: "g" },
          { from: "h", to: "o" },
        ],
      },
    },
    {
      label: "Snapshot, do not query",
      kind: "Step",
      body: [
        "A photograph of the street at noon is a version. <em>Look out of the window</em> is not.",
        "If the training set is defined as a query against a live table, running it tomorrow gives different rows, because rows arrived and rows were corrected.",
        "The version is the result written down once and never touched again. The query is how the snapshot was produced, not what it is.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "q", label: "SELECT ...", sub: "against live", x: 0.2, y: 0.6, w: 3.0 },
          { id: "t", label: "live table", sub: "moves hourly", x: 4.4, y: 0.6, w: 3.0 },
          { id: "x", label: "not a version", x: 8.6, y: 0.6, w: 3.0, dashed: true, role: "bad" },
          { id: "q2", label: "SELECT ...", sub: "run once", x: 0.2, y: 3.6, w: 3.0 },
          {
            id: "s",
            label: "snapshot",
            sub: "written, frozen",
            x: 4.4,
            y: 3.6,
            w: 3.0,
            role: "subject",
          },
          { id: "v", label: "a version", sub: "digest", x: 8.6, y: 3.6, w: 3.0, role: "good" },
        ],
        edges: [
          { from: "q", to: "t" },
          { from: "t", to: "x", dashed: true },
          { from: "q2", to: "s" },
          { from: "s", to: "v" },
        ],
      },
    },
    {
      label: "Labels move too",
      kind: "Limit",
      body: [
        "A <strong>label</strong> is the right answer attached to a row, and it is somebody's judgement rather than a property of the row. Marking schemes get rewritten, markers disagree and are overruled, and last year's papers get re-marked.",
        "So the label column needs its own version, separate from the feature rows. A score that improved may only mean the marking got stricter.",
      ],
      state: {
        kind: "bars",
        yLabel: "rows relabelled per month (illustrative)",
        bars: [
          { label: "Jan", value: 120 },
          { label: "Feb", value: 90 },
          { label: "Mar", value: 410 },
          { label: "Apr", value: 160 },
          { label: "May", value: 2300, role: "subject" },
        ],
      },
      note: {
        title: "A guideline change is a deploy",
        text: "Rewriting the annotation guideline changes every future label. Give it a version and a date, and record which runs trained after it.",
      },
    },
    {
      label: "One release, or silence",
      kind: "Concept",
      body: [
        "A <strong>tokenizer</strong> is a numbered dictionary: it turns each piece of text into a number, and the weights learned what each number means.",
        "Load new weights behind last month's dictionary and the same number now stands for a different word. Every shape still lines up, so the server starts, serves, and returns fluent nonsense.",
        "No 500, no type error, which is why this bug survives review. Weights and preprocessing ship as one <strong>release</strong> or not at all.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "w", label: "weights v4", x: 0.3, y: 0.7, w: 2.9, role: "subject" },
          {
            id: "t",
            label: "tokenizer v3",
            sub: "stale",
            x: 0.3,
            y: 3.5,
            w: 2.9,
            dashed: true,
            role: "bad",
          },
          { id: "s", label: "server", sub: "starts fine", x: 4.6, y: 2.1, w: 2.9 },
          { id: "r", label: "200 OK", sub: "wrong answers", x: 8.7, y: 2.1, w: 2.9, role: "bad" },
        ],
        edges: [
          { from: "w", to: "s" },
          { from: "t", to: "s", dashed: true },
          { from: "s", to: "r" },
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "A mutable tag such as <em>model:latest</em> is a signpost: it points wherever somebody last turned it. A digest is the address itself.",
        "So rolling back the serving image does not roll back the model unless its digest is pinned inside that image. Resolve by tag and the rollback restores old code pointing at new weights.",
        "Pin the digest in the release and a rollback becomes what you expect: one artefact, one previous state.",
      ],
      state: {
        kind: "flow",
        nodes: [
          {
            id: "img",
            label: "image v12",
            sub: "rolled back",
            x: 0.3,
            y: 2.2,
            w: 3.0,
            role: "subject",
          },
          {
            id: "tag",
            label: "model:latest",
            sub: "mutable",
            x: 4.6,
            y: 0.9,
            w: 3.0,
            dashed: true,
          },
          { id: "dig", label: "sha256:9f1c", sub: "pinned", x: 4.6, y: 3.4, w: 3.0 },
          {
            id: "bad",
            label: "new weights",
            sub: "not rolled back",
            x: 8.8,
            y: 0.9,
            w: 3.0,
            role: "bad",
          },
          {
            id: "ok",
            label: "old weights",
            sub: "rolled back",
            x: 8.8,
            y: 3.4,
            w: 3.0,
            role: "good",
          },
        ],
        edges: [
          { from: "img", to: "tag", dashed: true },
          { from: "img", to: "dig" },
          { from: "tag", to: "bad", dashed: true },
          { from: "dig", to: "ok" },
        ],
      },
    },
  ],
};

export const pipelines: Lesson = {
  id: "training-pipelines",
  title: "Training Pipelines",
  summary: "Long, expensive, cacheable stages, and one bug that has no stack trace.",
  steps: [
    {
      label: "The shape",
      kind: "Concept",
      body: [
        "Five stations in a line: pull a snapshot, build the <strong>features</strong> (the numbers the model actually reads, computed from the raw rows), train, score the result against the model already serving, register it.",
        "Note what is not on the end. The pipeline does not deploy. Its output is a registered candidate and a verdict on whether that candidate is better.",
      ],
      state: {
        kind: "flow",
        extent: [16, 6],
        nodes: [
          { id: "i", label: "ingest", sub: "pin a snapshot", x: 0.1, y: 2.2, w: 2.9 },
          { id: "f", label: "features", sub: "hours, I/O bound", x: 3.3, y: 2.2, w: 2.9 },
          { id: "t", label: "train", sub: "hours, GPU bound", x: 6.5, y: 2.2, w: 2.9 },
          { id: "e", label: "evaluate", sub: "minutes", x: 9.7, y: 2.2, w: 2.9 },
          {
            id: "r",
            label: "register",
            sub: "or refuse",
            x: 12.9,
            y: 2.2,
            w: 2.9,
            role: "subject",
          },
        ],
        edges: [
          { from: "i", to: "f" },
          { from: "f", to: "t" },
          { from: "t", to: "e" },
          { from: "e", to: "r" },
        ],
      },
    },
    {
      label: "The stages are not alike",
      kind: "Cost",
      body: [
        "A journey where one leg is a flight and the rest is walking to the gate. Shaving a minute off the walk changes nothing.",
        "On an ordinary job queue every stage costs about the same. Here one costs more than the rest put together, which changes what is worth optimising.",
        "A cache hit on features saves an afternoon. A crash at hour nine of training costs real money.",
      ],
      state: {
        kind: "bars",
        yLabel: "wall clock, hours (illustrative)",
        bars: [
          { label: "ingest", value: 0.4 },
          { label: "features", value: 3.5 },
          { label: "train", value: 11, role: "subject" },
          { label: "evaluate", value: 0.3 },
          { label: "register", value: 0.05, muted: true },
        ],
      },
    },
    {
      label: "Cache on content, not on time",
      kind: "Step",
      body: [
        "A box in the freezer labelled <em>Tuesday</em> tells you nothing about what is in it. A box labelled with its contents does.",
        "Feature building is deterministic given the snapshot and the transform code, so key the <strong>cache</strong>, the saved result, on both fingerprints together. Twenty training variants then share one build.",
        "Key it on a date and it serves stale features the moment someone edits a transform. The digest is the only key that cannot lie.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "s", label: "snapshot", sub: "digest a1b2", x: 0.2, y: 0.6, w: 2.8 },
          { id: "c", label: "transform", sub: "digest 7f3e", x: 0.2, y: 3.6, w: 2.8 },
          {
            id: "k",
            label: "cache key",
            sub: "a1b2+7f3e",
            x: 4.4,
            y: 2.1,
            w: 2.8,
            role: "subject",
          },
          { id: "h", label: "features", sub: "built once", x: 8.6, y: 2.1, w: 2.8 },
        ],
        edges: [
          { from: "s", to: "k" },
          { from: "c", to: "k" },
          { from: "k", to: "h", label: "hit or build" },
        ],
      },
    },
    {
      label: "Resume, do not restart",
      kind: "Step",
      body: [
        "A twelve-hour job that dies at hour nine has to come back at hour nine. This is a save point, and you already know the pattern.",
        "The difference is what the save holds. Not a position in a file, but the weights plus the <strong>optimiser state</strong>, the running averages training keeps for every single weight, which is typically two to three times the size of the weights themselves.",
      ],
      state: {
        kind: "flow",
        extent: [14, 6],
        nodes: [
          { id: "a", label: "step 0", x: 0.1, y: 2.2, w: 2.6 },
          { id: "b", label: "ckpt @ 2h", sub: "weights+opt", x: 3.1, y: 2.2, w: 2.9 },
          { id: "c", label: "ckpt @ 4h", sub: "weights+opt", x: 6.4, y: 2.2, w: 2.9 },
          { id: "d", label: "died @ 9h", x: 10.6, y: 0.8, w: 2.9, dashed: true, role: "bad" },
          { id: "e", label: "resume @ 8h", x: 10.6, y: 3.6, w: 2.9, role: "good" },
        ],
        edges: [
          { from: "a", to: "b" },
          { from: "b", to: "c" },
          { from: "c", to: "d", dashed: true },
          { from: "c", to: "e" },
        ],
      },
    },
    {
      label: "The bug with no stack trace",
      kind: "Limit",
      body: [
        "A student who saw the exam paper while revising will score well. The mark is real; what it measures is not.",
        "Work out the average and spread used to scale every column over the whole dataset, then split, and the validation rows helped set the numbers that scale them.",
        "This is <strong>leakage</strong>, and nothing anywhere fails. The pipeline is green, the metric is up, and the model underperforms in production by exactly the amount you cheated.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "a1", label: "normalise", sub: "over everything", x: 0.2, y: 0.5, w: 2.8 },
          { id: "a2", label: "split", x: 4.4, y: 0.5, w: 2.8 },
          {
            id: "a3",
            label: "score 0.94",
            sub: "not real",
            x: 8.6,
            y: 0.5,
            w: 2.8,
            dashed: true,
            role: "bad",
          },
          { id: "b1", label: "split", x: 0.2, y: 3.5, w: 2.8 },
          { id: "b2", label: "normalise", sub: "on train only", x: 4.4, y: 3.5, w: 2.8 },
          { id: "b3", label: "score 0.89", sub: "real", x: 8.6, y: 3.5, w: 2.8, role: "good" },
        ],
        edges: [
          { from: "a1", to: "a2" },
          { from: "a2", to: "a3", dashed: true },
          { from: "b1", to: "b2" },
          { from: "b2", to: "b3" },
        ],
      },
      note: {
        title: "Order is the fix",
        text: "Split first, fit every statistic on the training side only, then apply it to the other side. Most leakage is a stage in the wrong order.",
      },
    },
    {
      label: "One transform, two callers",
      kind: "Concept",
      body: [
        "Two sets of scales in one shop will not agree unless they are the same scales.",
        "The transform that builds training features and the one that runs on a live request must be the same code. Two implementations drift, and the drift shows up as a model that scored well and serves badly.",
        "A test that runs both paths over the same rows and asserts the outputs match is worth more than most of the unit tests around it.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          {
            id: "t",
            label: "transform",
            sub: "one module",
            x: 0.3,
            y: 2.1,
            w: 2.9,
            role: "subject",
          },
          { id: "b", label: "batch path", sub: "feature build", x: 4.6, y: 0.6, w: 2.9 },
          { id: "o", label: "online path", sub: "per request", x: 4.6, y: 3.6, w: 2.9 },
          { id: "c", label: "same output", sub: "asserted", x: 8.9, y: 2.1, w: 2.9 },
        ],
        edges: [
          { from: "t", to: "b" },
          { from: "t", to: "o" },
          { from: "b", to: "c" },
          { from: "o", to: "c" },
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "The last stage is a decision, not a deploy. Score the candidate and the model already serving (the incumbent) on the same frozen evaluation set, and register the candidate only if it wins by more than the seed spread.",
        "Candidate A is ahead of the incumbent and still inside the noise, so it is not a win.",
        "A pipeline that always registers whatever it produced is not a pipeline. It is a cron job with a budget.",
      ],
      state: {
        kind: "bars",
        yLabel: "held-out score (illustrative)",
        yMax: 1,
        rule: { at: 0.861, label: "incumbent + spread" },
        bars: [
          { label: "incumbent", value: 0.852, role: "compare" },
          { label: "candidate A", value: 0.857, muted: true },
          { label: "candidate B", value: 0.874, role: "good" },
        ],
      },
    },
  ],
};

export const serving: Lesson = {
  id: "model-serving",
  title: "Model Serving",
  summary: "Prefill, decode, and why a model server is not a stateless web service.",
  steps: [
    {
      label: "The request path",
      kind: "Concept",
      body: [
        "Text in, token ids, one pass over the whole prompt, then a loop that produces one token at a time until it stops. Text out.",
        "Between the text going in and the text coming out there are four stages. Two of them are cheap. The two in the middle behave so differently from each other that it is worth treating them as separate systems.",
      ],
      state: {
        kind: "flow",
        extent: [19, 6],
        nodes: [
          { id: "q", label: "request", sub: "prompt in", x: 0.1, y: 2.2, w: 2.9 },
          { id: "t", label: "tokenise", sub: "to token ids", x: 3.25, y: 2.2, w: 2.9 },
          {
            id: "p",
            label: "prefill",
            sub: "whole prompt",
            x: 6.4,
            y: 2.2,
            w: 2.9,
            role: "subject",
          },
          {
            id: "d",
            label: "decode",
            sub: "once per token",
            x: 9.55,
            y: 2.2,
            w: 2.9,
            role: "compare",
          },
          { id: "x", label: "detokenise", sub: "ids to text", x: 12.7, y: 2.2, w: 2.9 },
          { id: "r", label: "response", sub: "stream out", x: 15.85, y: 2.2, w: 2.9 },
        ],
        edges: [
          { from: "q", to: "t" },
          { from: "t", to: "p" },
          { from: "p", to: "d" },
          { from: "d", to: "x" },
          { from: "x", to: "r" },
        ],
      },
    },
    {
      label: "Prefill is compute",
      kind: "Concept",
      body: [
        "<strong>Prefill</strong> is the model reading the question. The entire prompt goes through in one pass, every token at the same time, so the work is one large multiplication after another.",
        "That keeps the arithmetic units busy. The cost grows with prompt length, and this is the part that gets faster on a faster chip.",
      ],
      state: {
        kind: "bars",
        yLabel: "tokens per forward pass, 1000-token prompt",
        bars: [
          { label: "prefill", value: 1000, role: "subject" },
          { label: "decode", value: 1, role: "compare" },
        ],
      },
    },
    {
      label: "Decode is memory",
      kind: "Concept",
      body: [
        "<strong>Decode</strong> is the model writing the answer, one token at a time, each depending on the one before. The steps cannot be run side by side.",
        "To produce one token the hardware reads every weight out of memory: a warehouse where filling one order means walking past every shelf.",
        "The arithmetic per byte read is tiny, so the walking is the cost. Decode is limited by memory bandwidth, not by how fast the chip can multiply.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          {
            id: "m",
            label: "all weights",
            sub: "read in full",
            x: 0.2,
            y: 2.1,
            w: 2.9,
            role: "subject",
          },
          { id: "c", label: "compute", sub: "mostly idle", x: 4.5, y: 2.1, w: 2.9 },
          { id: "o", label: "one token", x: 8.8, y: 2.1, w: 2.9 },
        ],
        edges: [
          { from: "m", to: "c", label: "the bottleneck", role: "subject" },
          { from: "c", to: "o" },
        ],
      },
    },
    {
      label: "The server holds state",
      kind: "Concept",
      body: [
        "Between decode steps the server keeps working notes on every token so far, the keys and values attention computed for them, so the next step need not redo the prompt. That buffer is the <strong>KV cache</strong>, one per request.",
        "It grows with prompt length and with tokens generated, and for a long context it is measured in hundreds of megabytes per in-flight request.",
        "So the request is not stateless and cannot be moved mid-stream. Evict it and the only recovery is to redo prefill.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "r", label: "request", x: 0.2, y: 2.1, w: 2.5 },
          {
            id: "k",
            label: "KV cache",
            sub: "per request",
            x: 4.2,
            y: 2.1,
            w: 2.9,
            role: "subject",
          },
          { id: "s1", label: "step n", x: 8.4, y: 0.6, w: 2.4 },
          { id: "s2", label: "step n+1", x: 8.4, y: 3.6, w: 2.4 },
        ],
        edges: [
          { from: "r", to: "k" },
          { from: "k", to: "s1" },
          { from: "k", to: "s2", label: "reused" },
        ],
      },
    },
    {
      label: "Cold start is minutes",
      kind: "Cost",
      body: [
        "Opening a kitchen is not opening a till. A new replica reads tens of gigabytes of weights off storage, moves them into device memory, and runs a warm-up pass before it can serve anything.",
        "Scaling out is therefore a minutes-scale operation, not a seconds-scale one. Autoscaling that reacts arrives after the surge it was reacting to.",
      ],
      state: {
        kind: "flow",
        extent: [17, 6],
        nodes: [
          { id: "a", label: "pod starts", sub: "seconds", x: 0.1, y: 2.2, w: 3.0 },
          {
            id: "b",
            label: "pull weights",
            sub: "tens of GB",
            x: 3.4,
            y: 2.2,
            w: 3.0,
            role: "subject",
          },
          { id: "c", label: "load to device", sub: "bandwidth", x: 6.7, y: 2.2, w: 3.0 },
          { id: "d", label: "warm up", sub: "compile kernels", x: 10.0, y: 2.2, w: 3.0 },
          { id: "e", label: "ready", x: 13.3, y: 2.2, w: 3.0 },
        ],
        edges: [
          { from: "a", to: "b" },
          { from: "b", to: "c" },
          { from: "c", to: "d" },
          { from: "d", to: "e" },
        ],
      },
      note: {
        title: "Keep the floor warm",
        text: "Because the start is slow, headroom has to be bought in advance. The scaling signal is queue depth, not a utilisation number that arrives too late.",
      },
    },
    {
      label: "Utilisation lies",
      kind: "Limit",
      body: [
        "A parked car with the engine running reports a running engine. It says nothing about going anywhere.",
        "The GPU utilisation figure the usual tools report means a kernel was resident during the sample, not that the arithmetic units were busy. A decode loop at batch size one can report high utilisation while doing almost no useful work.",
        "The signals worth alerting on are in-flight sequences, queue depth, memory in use, and tokens per second.",
      ],
      state: {
        kind: "bars",
        yLabel: "percent on the same decode loop (illustrative)",
        yMax: 100,
        bars: [
          { label: "reported util", value: 92, role: "subject" },
          { label: "arithmetic used", value: 7, muted: true },
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "A serving device is a car park: the weights are the building, what is left is the spaces, and every request parks its KV cache in one.",
        "Capacity is set by memory, not by CPU: weights take a fixed share, and what remains divided by the per-request KV cache gives the number of requests you can hold at once.",
        "That is an admission control problem. Past the limit the right behaviour is to queue or shed, not to accept and swap.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "d", label: "device memory", sub: "fixed", x: 0.3, y: 2.1, w: 3.0 },
          { id: "w", label: "weights", sub: "constant", x: 4.6, y: 0.6, w: 3.0 },
          {
            id: "k",
            label: "KV budget",
            sub: "what is left",
            x: 4.6,
            y: 3.6,
            w: 3.0,
            role: "subject",
          },
          { id: "n", label: "max in flight", x: 8.9, y: 2.1, w: 3.0 },
        ],
        edges: [
          { from: "d", to: "w" },
          { from: "d", to: "k" },
          { from: "k", to: "n", label: "divide" },
        ],
      },
    },
  ],
};

export const batching: Lesson = {
  id: "batching-and-throughput",
  title: "Batching & Throughput",
  summary: "Bigger batches raise throughput and raise latency; the SLO decides where you stop.",
  steps: [
    {
      label: "Why GPUs want company",
      kind: "Concept",
      body: [
        "Filling one order means walking the whole warehouse. Thirty-two orders on the same walk cost barely more.",
        "To produce one token for one sequence, the device reads every weight out of memory and does one multiply with each. The reading dominates; the multiplying is almost free.",
        "Run 32 sequences through one step and the weights are read once and used 32 times. The expensive part is shared, so the work per walk rises 32 times.",
      ],
      state: {
        kind: "bars",
        yLabel: "multiplies per weight byte read",
        bars: [
          { label: "batch 1", value: 1, role: "compare" },
          { label: "batch 8", value: 8 },
          { label: "batch 32", value: 32, role: "subject" },
        ],
      },
    },
    {
      label: "Until it stops helping",
      kind: "Result",
      body: [
        "<strong>Throughput</strong> is how much the server gets through per second, counted in tokens. It climbs almost in step with batch size while reading memory is the limit.",
        "Somewhere the arithmetic units become the limit instead, and the bars stop growing. Past that point a larger batch buys nothing.",
        "Where it flattens depends on the model and the hardware, so it has to be measured rather than assumed.",
      ],
      state: {
        kind: "bars",
        yLabel: "relative throughput (illustrative shape)",
        bars: [
          { label: "1", value: 1 },
          { label: "2", value: 1.9 },
          { label: "4", value: 3.6 },
          { label: "8", value: 6.4 },
          { label: "16", value: 10 },
          { label: "32", value: 13 },
          { label: "64", value: 14.5, role: "muted" },
        ],
      },
    },
    {
      label: "Everyone pays for the walk",
      kind: "Cost",
      body: [
        "A longer pick list is a longer walk. Every order on it leaves later, including the one that was ready first.",
        "Doubling the batch lengthens the step, and each request pays the whole step. So <strong>latency</strong>, the time one request waits, rises with batch size while throughput flattens.",
        "The bars are <strong>p95</strong> latency: sort the requests by how long they took and read off the one five percent from the slow end. The average request is fine; the slowest one in twenty complains, and that is the one you build for.",
      ],
      state: {
        kind: "bars",
        yLabel: "p95 latency, ms (example service)",
        bars: [
          { label: "batch 1", value: 38 },
          { label: "batch 4", value: 52 },
          { label: "batch 16", value: 96 },
          { label: "batch 64", value: 210, role: "subject" },
        ],
      },
    },
    {
      label: "The SLO draws the line",
      kind: "Limit",
      body: [
        "An <strong>SLO</strong> is a number you have promised not to cross. Here it is p95 under 120 ms, and it is a line on the axis the bars already use.",
        "Same bars, one line added, and the figure now says which batch sizes are available to you. Batch 64 is over the line, so it is not a choice, whatever it does for throughput.",
      ],
      state: {
        kind: "bars",
        yLabel: "p95 latency, ms (example service)",
        rule: { at: 120, label: "p95 SLO" },
        bars: [
          { label: "batch 1", value: 38 },
          { label: "batch 4", value: 52 },
          { label: "batch 16", value: 96 },
          { label: "batch 64", value: 210, muted: true, role: "bad" },
        ],
      },
    },
    {
      label: "The tradeoff curve",
      kind: "Result",
      body: [
        "Both quantities against batch size, each scaled to its value at batch 64. Throughput is the solid curve and bends early; latency is the dashed one and climbs in a straight line.",
        "The useful batch size sits at the knee of the solid curve, pulled down by whatever the SLO allows. Everything to the right of the knee is waiting bought for nothing.",
      ],
      state: {
        kind: "graph",
        f: (b: number) => (1.1875 * b) / (b + 12),
        g: (b: number) => b / 64,
        domain: [0, 64],
        yRange: [0, 1.25],
        points: [{ x: 12, label: "the knee", role: "subject" }],
        xLabel: "batch size",
        yLabel: "relative to batch 64",
      },
    },
    {
      label: "A fixed batch wastes slots",
      kind: "Limit",
      body: [
        "Eight orders go out on one walk, and the walk ends when the last of them is done.",
        "Form a batch of eight, run it to completion, then form the next. The sequences finish at different lengths, and every slot that finishes early sits idle until the longest one is done.",
        "With a wide spread of output lengths, that idle time is most of the batch.",
      ],
      state: {
        kind: "bars",
        yLabel: "tokens generated, one fixed batch",
        bars: [
          { label: "s1", value: 40, muted: true },
          { label: "s2", value: 120, muted: true },
          { label: "s3", value: 35, muted: true },
          { label: "s4", value: 600, role: "subject" },
          { label: "s5", value: 60, muted: true },
          { label: "s6", value: 90, muted: true },
        ],
      },
    },
    {
      label: "Continuous batching",
      kind: "Variation",
      body: [
        "Instead of batching whole requests, batch each decode step. When a sequence finishes, its slot goes to a waiting request at the next step rather than at the end of the batch.",
        "This is a worker pool that frees a slot per iteration instead of per job. The scheduler runs once per token, and the device stays full.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "a1", label: "form batch", sub: "static", x: 0.2, y: 0.4, w: 2.8 },
          { id: "a2", label: "run to end", x: 3.4, y: 0.4, w: 2.8 },
          { id: "a3", label: "slots idle", x: 6.6, y: 0.4, w: 2.8, dashed: true, role: "bad" },
          { id: "a4", label: "next batch", x: 9.8, y: 0.4, w: 2.8 },
          { id: "b1", label: "one step", sub: "continuous", x: 0.2, y: 3.6, w: 2.8 },
          { id: "b2", label: "one finishes", x: 3.4, y: 3.6, w: 2.8 },
          { id: "b3", label: "admit next", x: 6.6, y: 3.6, w: 2.8, role: "good" },
          { id: "b4", label: "next step", x: 9.8, y: 3.6, w: 2.8 },
        ],
        edges: [
          { from: "a1", to: "a2" },
          { from: "a2", to: "a3", dashed: true },
          { from: "a3", to: "a4", dashed: true },
          { from: "b1", to: "b2" },
          { from: "b2", to: "b3" },
          { from: "b3", to: "b4" },
        ],
      },
      note: {
        title: "Where the win comes from",
        text: "Continuous batching does not make a step faster. It removes the idle slots, which raises the batch size the device actually sees for the same latency.",
      },
    },
    {
      label: "The queue is latency too",
      kind: "Cost",
      body: [
        "A request that arrives when every slot is taken waits before any compute happens. This is the queue at a till: barely noticeable until the till is busy, then suddenly not.",
        "The curve is the usual queueing shape, flat until the server is busy and then vertical. Running a fleet at 95 percent is a decision to have a long tail.",
        "The admission limit and the maximum wait window are the two knobs that bound it.",
      ],
      state: {
        kind: "graph",
        f: (u: number) => 1 / (1 - u),
        domain: [0, 0.95],
        yRange: [0, 14],
        points: [{ x: 0.8, label: "5x service time", role: "subject" }],
        xLabel: "utilisation",
        yLabel: "wait, multiples of service time",
      },
    },
    {
      label: "Memory sets the ceiling",
      kind: "Limit",
      body: [
        "The batch size you can run is not chosen; it is whatever fits. Weights take a constant share of device memory and every concurrent sequence adds its KV cache on top.",
        "So the question is not how large a batch the arithmetic wants. It is how many sequences fit before the allocator fails.",
      ],
      state: {
        kind: "bars",
        yLabel: "device memory used, GB (illustrative)",
        rule: { at: 40, label: "device limit" },
        bars: [
          { label: "weights", value: 14 },
          { label: "+8 seqs", value: 18 },
          { label: "+32 seqs", value: 30 },
          { label: "+64 seqs", value: 46, muted: true, role: "bad" },
        ],
      },
    },
  ],
};

export const monitoring: Lesson = {
  id: "monitoring-and-drift",
  title: "Monitoring & Drift",
  summary: "The system keeps returning 200 while quietly getting worse.",
  steps: [
    {
      label: "Every request succeeded",
      kind: "Concept",
      body: [
        "Nothing is failing. No errors, the slow requests are no slower, nothing is saturated, nothing restarted. The model is materially worse than it was in March.",
        "The flat line is where the dashboard thinks it still is. Nothing an ordinary dashboard measures has changed, because correctness here is statistical and no single response is wrong enough to raise an exception.",
      ],
      state: {
        kind: "graph",
        f: (t: number) => 0.92 - 0.02 * t + 0.0006 * t * t,
        g: () => 0.92,
        domain: [0, 12],
        yRange: [0, 1.05],
        points: [{ x: 11, label: "still 200 OK", role: "bad" }],
        xLabel: "months since launch",
        yLabel: "accuracy on fresh labels",
      },
    },
    {
      label: "Data drift",
      kind: "Concept",
      body: [
        "A shop that stocked for students and now serves commuters is not wrong about students. It is being asked different questions.",
        "<strong>Data drift</strong> is the inputs changing shape. The relationship the model learned still holds; it is being applied to a different population than the one it was fitted to.",
        "A model trained when most traffic was short queries has very little experience of long ones.",
      ],
      state: {
        kind: "bars",
        yLabel: "share of traffic today, percent",
        yMax: 60,
        bars: [
          { label: "short", value: 18, role: "compare" },
          { label: "medium", value: 27 },
          { label: "long", value: 34 },
          { label: "very long", value: 21, role: "subject" },
        ],
      },
      facts: {
        rows: [
          ["short, at training", "42%"],
          ["short, today", "18%"],
          ["very long, at training", "5%"],
          ["very long, today", "21%"],
        ],
      },
    },
    {
      label: "Concept drift",
      kind: "Concept",
      body: [
        "Same question, different right answer. <strong>Concept drift</strong> is the inputs looking exactly as they always did while the correct answer for them has moved.",
        "Fraud patterns adapt to the rules that catch them. A phrase that meant one thing last year means another now.",
        "No input-side check will see this, because nothing on the input side moved.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "i", label: "same input", sub: "distribution flat", x: 0.3, y: 2.1, w: 3.0 },
          { id: "m", label: "same answer", x: 4.6, y: 2.1, w: 2.8 },
          { id: "a", label: "right in March", x: 8.6, y: 0.6, w: 3.2, role: "good" },
          { id: "b", label: "wrong in October", x: 8.6, y: 3.6, w: 3.2, role: "bad" },
        ],
        edges: [
          { from: "i", to: "m" },
          { from: "m", to: "a", dashed: true },
          { from: "m", to: "b" },
        ],
      },
    },
    {
      label: "Drift you can measure today",
      kind: "Step",
      body: [
        "Comparing the live input distribution to the training one needs no labels, so the signal is available in real time. The same goes for the output side: prediction mix, confidence, abstention rate, how often a human overrides.",
        "Both are leading indicators and neither is an accuracy measurement. A drift alarm says the world moved, not that the model got worse.",
      ],
      state: {
        kind: "bars",
        yLabel: "distance from training distribution (illustrative)",
        rule: { at: 0.15, label: "alert threshold" },
        bars: [
          { label: "week 1", value: 0.03 },
          { label: "week 6", value: 0.05 },
          { label: "week 12", value: 0.11 },
          { label: "week 18", value: 0.19, role: "subject" },
        ],
      },
    },
    {
      label: "Labels arrive late, or never",
      kind: "Limit",
      body: [
        "The true outcome of a credit decision is known in months. The true outcome of a recommendation is often never known at all.",
        "Worse, you only see outcomes for the choices you made. Decline an application and you never learn whether it would have repaid, so the record is censored by the model's own behaviour.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "m", label: "model decides", x: 0.3, y: 2.1, w: 3.0 },
          { id: "y", label: "approved", sub: "outcome seen", x: 4.6, y: 0.6, w: 3.0 },
          {
            id: "n",
            label: "declined",
            sub: "never seen",
            x: 4.6,
            y: 3.6,
            w: 3.0,
            dashed: true,
            role: "subject",
          },
          { id: "l", label: "training data", sub: "half the story", x: 8.9, y: 2.1, w: 3.0 },
        ],
        edges: [
          { from: "m", to: "y" },
          { from: "m", to: "n", dashed: true },
          { from: "y", to: "l" },
          { from: "n", to: "l", dashed: true },
        ],
      },
      note: {
        title: "The loop can close on itself",
        text: "A recommender trains on clicks it caused. Left alone, the model narrows the inputs it will see next, and the measurement narrows with it.",
      },
    },
    {
      label: "Sample and label deliberately",
      kind: "Step",
      body: [
        "A factory inspector pulls items off the line at random, not the ones that look odd. Pull the odd ones and you measure your own suspicion.",
        "Some ground truth has to be bought. Take a random sample of live traffic, have it labelled on a schedule, and score the model on it.",
        "A few hundred rows a week is enough to detect a real move and cheap enough to keep running.",
      ],
      state: {
        kind: "bars",
        yLabel: "rows labelled per week",
        bars: [
          { label: "random sample", value: 400, role: "subject" },
          { label: "low confidence", value: 150 },
          { label: "human overrides", value: 90 },
        ],
      },
    },
    {
      label: "The loop",
      kind: "Concept",
      body: [
        "Serve, log inputs and outputs together, sample for labels, evaluate on the sample, and decide. The decision is retrain, roll back, or leave it alone.",
        "Logging the input beside the output is the part teams skip, and it is the part that makes the rest possible. A prediction without its input cannot be re-scored later.",
      ],
      state: {
        kind: "flow",
        extent: [16, 6],
        nodes: [
          { id: "s", label: "serve", x: 0.1, y: 0.5, w: 2.9 },
          { id: "l", label: "log in+out", sub: "paired", x: 3.3, y: 0.5, w: 2.9, role: "subject" },
          { id: "p", label: "sample", sub: "random", x: 6.5, y: 0.5, w: 2.9 },
          { id: "e", label: "evaluate", sub: "on labels", x: 9.7, y: 0.5, w: 2.9 },
          { id: "d", label: "decide", x: 12.9, y: 0.5, w: 2.9 },
          { id: "r", label: "retrain", sub: "or roll back", x: 6.5, y: 3.8, w: 2.9 },
        ],
        edges: [
          { from: "s", to: "l" },
          { from: "l", to: "p" },
          { from: "p", to: "e" },
          { from: "e", to: "d" },
          { from: "d", to: "r", dashed: true, label: "worse" },
          { from: "r", to: "s", dashed: true, label: "new model" },
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Accuracy needs to be an SLO with a number, a window and an owner, exactly like availability. Otherwise it is nobody's job and degrades until a user complains.",
        "Week 17 is the first sample under the line, and nothing alerted. This SLO has no alert by default: it exists only because somebody built the sampling and paid for the labels.",
      ],
      state: {
        kind: "bars",
        yLabel: "accuracy on the weekly sample",
        yMax: 1,
        rule: { at: 0.85, label: "accuracy SLO" },
        bars: [
          { label: "w1", value: 0.91 },
          { label: "w5", value: 0.9 },
          { label: "w9", value: 0.88 },
          { label: "w13", value: 0.86 },
          { label: "w17", value: 0.83, muted: true, role: "bad" },
        ],
      },
    },
  ],
};

export const quantization: Lesson = {
  id: "quantization",
  title: "Quantization",
  summary: "Fewer bits per weight: what that buys, what it does not, and what it costs.",
  steps: [
    {
      label: "Fewer digits per number",
      kind: "Concept",
      body: [
        "Round every price in a ledger to the nearest rupee. The ledger gets smaller and each number moves a little.",
        "Weights are usually stored as 32-bit floats, four bytes each. Nothing requires that: sixteen bits is two bytes, eight bits is one, four bits is half. Each bar is half the one before.",
        "<strong>Quantization</strong> is the decision to store them in fewer bits. The model does not change shape; only how each number is written down.",
      ],
      state: {
        kind: "bars",
        yLabel: "bytes per parameter",
        bars: [
          { label: "fp32", value: 4, role: "compare" },
          { label: "fp16", value: 2 },
          { label: "int8", value: 1 },
          { label: "int4", value: 0.5, role: "subject" },
        ],
      },
      facts: {
        rows: [
          ["7B params, fp32", "28 GB"],
          ["7B params, fp16", "14 GB"],
          ["7B params, int8", "7 GB"],
          ["7B params, int4", "3.5 GB"],
        ],
      },
    },
    {
      label: "How it is done",
      kind: "Step",
      body: [
        "Take a group of weights, find the lowest and highest, and lay a ruler across that span: 256 marks for int8, 16 for int4. Store each weight as the nearest mark.",
        "One number per group records how long the ruler is: the <strong>scale</strong>, and the overhead.",
        "One scale for a whole array of weights is cheapest and crudest. One per column of it (a <strong>channel</strong>), or one per block of 64 weights, costs a fraction of a bit each and holds accuracy much better.",
      ],
      state: {
        kind: "flow",
        extent: [14, 6],
        nodes: [
          { id: "w", label: "float weights", sub: "a group", x: 0.1, y: 2.2, w: 3.0 },
          { id: "r", label: "find range", sub: "min, max", x: 3.5, y: 2.2, w: 3.0 },
          { id: "l", label: "16 levels", sub: "int4", x: 6.9, y: 2.2, w: 3.0 },
          {
            id: "s",
            label: "+ one scale",
            sub: "per block",
            x: 10.3,
            y: 2.2,
            w: 3.0,
            role: "subject",
          },
        ],
        edges: [
          { from: "w", to: "r" },
          { from: "r", to: "l" },
          { from: "l", to: "s" },
        ],
      },
    },
    {
      label: "What the memory saving is",
      kind: "Result",
      body: [
        "Going from fp32 to int8 is exactly a four times reduction in weight memory, before the scales are counted. That part is arithmetic and does not depend on the model.",
        "It is also the saving that matters most, because weight memory is what decides whether the model fits on the device at all. The line is one example card's worth, and two of the four bars are above it.",
      ],
      state: {
        kind: "bars",
        yLabel: "weight memory, GB, 13B model",
        rule: { at: 24, label: "example card" },
        bars: [
          { label: "fp32", value: 52, muted: true },
          { label: "fp16", value: 26, muted: true },
          { label: "int8", value: 13, role: "subject" },
          { label: "int4", value: 6.5 },
        ],
      },
    },
    {
      label: "What it speeds up",
      kind: "Cost",
      body: [
        "Decode is the walk past every shelf. Read a quarter of the bytes and the walk is a quarter as long, so decode gets close to proportionally faster. That is the real reason quantization is popular.",
        "Prefill is limited by arithmetic, so it only speeds up if the hardware has integer matrix units and the kernels actually use them. Weight-only quantization converts each weight back to a float just before the multiply, so it buys bandwidth and no arithmetic at all.",
      ],
      state: {
        kind: "bars",
        yLabel: "speedup from int8, weight-only (illustrative)",
        bars: [
          { label: "decode", value: 1.9, role: "subject" },
          { label: "prefill", value: 1.05, muted: true },
        ],
      },
    },
    {
      label: "Accuracy loss depends on the task",
      kind: "Limit",
      body: [
        "There is no single number for what quantization costs. A task with a tolerant answer degrades slowly; a task that has to produce an exact string or a precise number falls off a cliff at the same bit width.",
        "The curves are shapes, not measurements. The point is that the two tasks cross different thresholds, so the answer has to come from your own evaluation set.",
      ],
      state: {
        kind: "graph",
        f: (b: number) => 1 - 0.9 * Math.exp(-Math.max(b - 1, 0) / 1.6),
        g: (b: number) => 1 - 0.95 * Math.exp(-Math.max(b - 1, 0) / 3.2),
        domain: [0, 16],
        yRange: [0, 1.15],
        xLabel: "bits per weight",
        yLabel: "score retained",
      },
    },
    {
      label: "Outliers do the damage",
      kind: "Limit",
      body: [
        "One item priced at 28 among items priced at about 1. Sixteen levels stretched to reach 28 leave every small item on the same level.",
        "A few channels inside a transformer do exactly that. One scale stretched to cover them crams everything else into two or three levels.",
        "The fixes all follow from that: scales per channel rather than per array, smaller blocks, or keeping the handful of offending channels in higher precision and quantizing the rest.",
      ],
      state: {
        kind: "bars",
        yLabel: "magnitude by channel (illustrative)",
        bars: [
          { label: "c1", value: 1.2 },
          { label: "c2", value: 0.9 },
          { label: "c3", value: 1.4 },
          { label: "c4", value: 28, role: "subject" },
          { label: "c5", value: 1.1 },
          { label: "c6", value: 0.8 },
        ],
      },
      note: {
        title: "Why int4 needs blocks",
        text: "Sixteen levels leave no room for a bad scale. Block sizes of 32 to 128 weights are common because the scale then only has to cover a narrow range.",
      },
    },
    {
      label: "Two routes",
      kind: "Variation",
      body: [
        "Post-training quantization takes finished weights and converts them, using a few hundred sample inputs to choose the scales. It takes minutes and needs no gradients.",
        "Quantization-aware training simulates the rounding during training so the weights adapt to it. It recovers more accuracy at low bit widths and costs a training run.",
        "Try the cheap one first and measure. Reach for the expensive one only when the measurement says you have to.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "t", label: "trained model", x: 0.3, y: 2.1, w: 3.0 },
          { id: "p", label: "PTQ", sub: "minutes", x: 4.6, y: 0.6, w: 2.8, role: "subject" },
          {
            id: "q",
            label: "QAT",
            sub: "a training run",
            x: 4.6,
            y: 3.6,
            w: 2.8,
            role: "compare",
          },
          { id: "e", label: "evaluate", sub: "your task", x: 8.7, y: 2.1, w: 2.9 },
        ],
        edges: [
          { from: "t", to: "p" },
          { from: "t", to: "q", dashed: true },
          { from: "p", to: "e" },
          { from: "q", to: "e", dashed: true },
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "The KV cache can be quantized too, and at long context it is often larger than the weights. Halving it buys concurrency directly, which is the scarce resource on a serving tier.",
        "Quantization is the one lever that moves memory, bandwidth and cost at once. It is also the one that degrades quality without telling you, which is why it belongs behind an evaluation gate.",
      ],
      state: {
        kind: "bars",
        yLabel: "GB at 32K context (illustrative)",
        bars: [
          { label: "weights int4", value: 6.5 },
          { label: "KV fp16", value: 16, role: "compare" },
          { label: "KV int8", value: 8, role: "subject" },
        ],
      },
    },
  ],
};

export const onDevice: Lesson = {
  id: "on-device-deployment",
  title: "On-Device Deployment",
  summary: "Memory ceilings, thermal throttling and battery decide what runs on a phone.",
  steps: [
    {
      label: "A budget you did not choose",
      kind: "Concept",
      body: [
        "A phone's memory is a suitcase whose weight limit was set at the factory, and the operating system has already packed most of it.",
        "On a server you buy more memory. Here it was fixed when the device shipped, it is shared with every other app, and there is no swap worth the name.",
        "Your model gets the last bar, which varies by device, by manufacturer and by what the user is doing.",
      ],
      state: {
        kind: "bars",
        yLabel: "GB on an example 8 GB device",
        bars: [
          { label: "OS + system", value: 2.5 },
          { label: "other apps", value: 1.5 },
          { label: "your app", value: 0.8 },
          { label: "left over", value: 3.2, role: "subject" },
        ],
      },
    },
    {
      label: "The memory ceiling",
      kind: "Limit",
      body: [
        "Weights have to be resident in memory to be used. Mobile operating systems also cap how much a single app may hold, well below total RAM, and exceeding it gets the process killed rather than slowed.",
        "So model size is not a tuning parameter. It is a hard gate, and it is usually what picks the model before any quality consideration does.",
      ],
      state: {
        kind: "bars",
        yLabel: "GB of weights at int4",
        rule: { at: 3, label: "example budget" },
        bars: [
          { label: "1B", value: 0.5 },
          { label: "3B", value: 1.5, role: "good" },
          { label: "8B", value: 4, muted: true, role: "bad" },
          { label: "13B", value: 6.5, muted: true, role: "bad" },
        ],
      },
    },
    {
      label: "The NPU helps prefill",
      kind: "Concept",
      body: [
        "An <strong>NPU</strong> is a matrix engine in the phone. Prefill is a stack of large matrix multiplies, exactly the shape it was built for, so prefill benefits substantially.",
        "Decode is one token at a time, bound by reading the weights out of memory. The NPU sits on the same shared DRAM as the CPU, with no separate high-bandwidth memory, so it cannot fix a bandwidth problem.",
        "Expect a large improvement in time to first token and a modest one in tokens per second after that.",
      ],
      state: {
        kind: "flow",
        extent: [14, 6],
        nodes: [
          { id: "p", label: "prompt", x: 0.1, y: 0.6, w: 2.9 },
          {
            id: "pf",
            label: "prefill",
            sub: "NPU matrix work",
            x: 3.3,
            y: 0.6,
            w: 2.9,
            role: "subject",
          },
          {
            id: "dc",
            label: "decode",
            sub: "DRAM bound",
            x: 6.5,
            y: 0.6,
            w: 2.9,
            role: "compare",
          },
          { id: "o", label: "tokens out", x: 9.7, y: 0.6, w: 2.9 },
          { id: "m", label: "shared DRAM", sub: "one bus", x: 6.5, y: 3.6, w: 2.9 },
        ],
        edges: [
          { from: "p", to: "pf" },
          { from: "pf", to: "dc" },
          { from: "dc", to: "o" },
          { from: "m", to: "dc", label: "weights, every token" },
        ],
      },
    },
    {
      label: "There is no fan",
      kind: "Limit",
      body: [
        "A phone has no fan. Sustained inference heats the chip, the governor answers by lowering clocks, and the number from the first run is not the number users get.",
        "Measure the steady state after several minutes of continuous load, on a device in a case rather than on a bench. The plateau is the real figure; the opening burst is marketing.",
      ],
      state: {
        kind: "graph",
        f: (t: number) => 0.45 + 0.55 * Math.exp(-t / 1.8),
        domain: [0, 10],
        yRange: [0, 1.15],
        points: [{ x: 8, label: "the real number", role: "subject" }],
        xLabel: "minutes of sustained load",
        yLabel: "throughput, relative to first run",
      },
      note: {
        title: "Benchmark the plateau",
        text: "A cold device reports a figure it cannot hold. Any on-device measurement without a duration attached is a measurement of the first thirty seconds.",
      },
    },
    {
      label: "Energy, not time",
      kind: "Cost",
      body: [
        "The budget on a phone is joules, not seconds. Power rises faster than clock speed while the time taken falls roughly in proportion, so energy per token has a minimum somewhere below peak clock. The curve dips, then climbs.",
        "Running flat out can finish sooner and still cost more battery. For a background agent that wakes often, the sensible operating point is to the left of the fastest one.",
      ],
      state: {
        kind: "graph",
        f: (c: number) => 0.4 / c + 0.25 * c * c,
        domain: [0, 2.4],
        yRange: [0, 1.8],
        points: [{ x: 0.93, label: "cheapest per token", role: "subject" }],
        xLabel: "clock, relative",
        yLabel: "energy per token",
      },
    },
    {
      label: "The split",
      kind: "Variation",
      body: [
        "A small local model handles the common case with no network and no data leaving the device. When it is unsure, or the request needs more than it has, the work goes to a server model.",
        "The routing decision is the design. Route on confidence, on input length, on whether the device is on battery, and treat the server path as the fallback.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "r", label: "request", x: 0.2, y: 2.1, w: 2.6 },
          { id: "s", label: "on-device", sub: "1B to 3B", x: 3.4, y: 2.1, w: 2.8, role: "subject" },
          {
            id: "b",
            label: "server model",
            sub: "network, cost",
            x: 9.6,
            y: 3.6,
            w: 3.0,
            role: "compare",
          },
          { id: "o", label: "answer", x: 9.8, y: 0.6, w: 2.6 },
        ],
        edges: [
          { from: "r", to: "s" },
          { from: "s", to: "o", label: "confident" },
          { from: "s", to: "b", dashed: true, label: "unsure" },
          { from: "b", to: "o", dashed: true },
        ],
      },
    },
    {
      label: "You cannot roll it back",
      kind: "Limit",
      body: [
        "A bad model on a server is reverted in a minute. A bad model on a million phones is on a million phones until each one chooses to download a replacement.",
        "This is a client release train, not a deploy: ship model files separately from the app, stage the rollout by percentage, and make sure a device can keep running the version it has.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "a1", label: "app release", sub: "store review", x: 0.2, y: 0.4, w: 2.9 },
          { id: "a2", label: "days", x: 4.0, y: 0.4, w: 2.4, dashed: true },
          { id: "a3", label: "on device", x: 7.6, y: 0.4, w: 2.6 },
          {
            id: "b1",
            label: "model file",
            sub: "separate",
            x: 0.2,
            y: 3.4,
            w: 2.9,
            role: "subject",
          },
          { id: "b2", label: "staged 1%", sub: "then 10%", x: 4.0, y: 3.4, w: 2.9 },
          { id: "b3", label: "halt or go", x: 8.0, y: 3.4, w: 2.9 },
        ],
        edges: [
          { from: "a1", to: "a2" },
          { from: "a2", to: "a3" },
          { from: "b1", to: "b2" },
          { from: "b2", to: "b3" },
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "The order of the questions is fixed. Does it fit in memory. Does it hold its speed after five minutes. What does it cost in battery per call. Only then, is it fast enough.",
        "Latency is the last question because it is a consequence of the first three. A model chosen for latency alone will fail one of them in the field, on a device you do not own.",
      ],
      state: {
        kind: "flow",
        extent: [16, 6],
        nodes: [
          {
            id: "m",
            label: "fits in RAM",
            sub: "hard gate",
            x: 0.1,
            y: 2.2,
            w: 3.0,
            role: "subject",
          },
          { id: "t", label: "holds clocks", sub: "5 min test", x: 3.5, y: 2.2, w: 3.0 },
          { id: "e", label: "energy/call", sub: "joules", x: 6.9, y: 2.2, w: 3.0 },
          { id: "l", label: "fast enough", sub: "last", x: 10.3, y: 2.2, w: 3.0 },
        ],
        edges: [
          { from: "m", to: "t" },
          { from: "t", to: "e" },
          { from: "e", to: "l" },
        ],
      },
    },
  ],
};
