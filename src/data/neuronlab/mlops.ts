import type { Lesson } from "./types";

export const experimentTracking: Lesson = {
  id: "experiment-tracking",
  title: "Experiment Tracking",
  summary: "A run depends on code, data, config and a seed, and only one of those is in git.",
  steps: [
    {
      label: "A run is not a build",
      kind: "Concept",
      body: [
        "A build is a function of the source tree. Check out the same commit, run the same compiler, get the same bytes.",
        "A <strong>training run</strong> is a function of the source tree, a snapshot of the data, a few dozen hyperparameters, a seed, and the device it ran on. Change any one of those and the number at the end moves.",
        "Only the first is in git.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "code", label: "code", sub: "a commit", x: 0.2, y: 0.1, w: 2.4 },
          { id: "data", label: "data", sub: "a snapshot", x: 0.2, y: 1.5, w: 2.4 },
          { id: "cfg", label: "config", sub: "40 numbers", x: 0.2, y: 2.9, w: 2.4 },
          { id: "seed", label: "seed + device", sub: "rarely recorded", x: 0.2, y: 4.3, w: 2.4 },
          { id: "run", label: "training run", sub: "hours to days", x: 4.6, y: 2.2, w: 2.8 },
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
      label: "The record and the blob",
      kind: "Step",
      body: [
        "The record for a run is small: commit, a digest of the data snapshot, the whole config, the seed, the device type, and the metrics. That is a few kilobytes of structured rows.",
        "The checkpoint is not small and does not belong in the same store. Write it to object storage, address it by digest, and let the row hold the digest.",
        "This is structured logging with a run id in place of a trace id. There is nothing clever in it.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "run", label: "run #4712", sub: "one row", x: 0.3, y: 2.2, w: 2.8 },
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
        "A sweep is cheap to start and expensive to remember. Six runs differ by one hyperparameter each, two tie for best, and the terminal that printed them has been closed.",
        "The failure is not that the information was lost. It is that nobody wrote it down in a form that survives the session.",
      ],
      state: {
        kind: "bars",
        yLabel: "held-out score, one sweep",
        yMax: 1,
        bars: [
          { label: "r-41", value: 0.81 },
          { label: "r-42", value: 0.83 },
          { label: "r-43", value: 0.79, muted: true },
          { label: "r-44", value: 0.86 },
          { label: "r-45", value: 0.84 },
          { label: "r-46", value: 0.86 },
        ],
      },
    },
    {
      label: "The noise floor",
      kind: "Limit",
      body: [
        "Run the same config five times, changing nothing. The scores will not match. Kernel reduction order on a GPU is not deterministic, data loader shuffling depends on worker scheduling, and both move the last couple of digits.",
        "So a run-to-run spread exists whether or not you measure it. If you have not measured it, you cannot tell an improvement from a redraw.",
      ],
      state: {
        kind: "bars",
        yLabel: "accuracy points (illustrative)",
        bars: [
          { label: "seed spread", value: 0.9 },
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
        "Two runs are comparable only if they were scored on the same held-out set, built from the same snapshot, with the same preprocessing.",
        "Change the evaluation set between runs and the comparison is meaningless, but nothing errors and the numbers still line up in a table. The eval set has to be pinned as hard as the training set.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "a", label: "run A", sub: "snapshot 2026-03", x: 0.3, y: 0.6, w: 3.0 },
          { id: "b", label: "run B", sub: "snapshot 2026-07", x: 0.3, y: 3.6, w: 3.0 },
          { id: "ea", label: "eval set v3", x: 4.8, y: 0.6, w: 2.8 },
          { id: "eb", label: "eval set v4", x: 4.8, y: 3.6, w: 2.8 },
          {
            id: "cmp",
            label: "A beats B?",
            sub: "not a question",
            x: 9.0,
            y: 2.1,
            w: 2.8,
            dashed: true,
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
        "Without the chain you have a binary in object storage with a timestamp, and the only honest answer is that nobody knows.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "prod", label: "in production", sub: "model-7b-v4", x: 0.2, y: 2.2, w: 2.9 },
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
      label: "The artefact has three parts",
      kind: "Concept",
      body: [
        "Shipping a model means shipping three things that have to agree: the weights, the preprocessing that turns raw input into what the weights expect, and the snapshot of data the weights were fitted to.",
        "Two of those are code-sized. The third is not. That asymmetry is the whole problem.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "w", label: "weights", sub: "a binary blob", x: 0.3, y: 0.4, w: 3.0 },
          { id: "p", label: "preprocessing", sub: "tokenizer, scaling", x: 0.3, y: 2.3, w: 3.0 },
          { id: "d", label: "data snapshot", sub: "what it learned", x: 0.3, y: 4.2, w: 3.0 },
          { id: "r", label: "one release", sub: "or none of them", x: 5.4, y: 2.3, w: 3.0 },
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
        "git stores whole objects, keeps every one forever, and clones all of them. A parquet file that is rewritten weekly turns into a repository nobody can clone.",
        "On the axis below, the source tree is a line one pixel high. That is the correct relative size, and it is why the usual instinct — put it in the repo — does not transfer.",
      ],
      state: {
        kind: "bars",
        yLabel: "MB, example mid-size model",
        bars: [
          { label: "source", value: 8 },
          { label: "configs", value: 1, muted: true },
          { label: "checkpoint", value: 13000 },
          { label: "data snapshot", value: 42000 },
        ],
      },
    },
    {
      label: "Address by content",
      kind: "Step",
      body: [
        "Hash the file, put the bytes in object storage under the hash, and commit a small pointer file that holds the hash. The repo stays the size of the code; the bytes stay immutable.",
        "This is a lockfile pinning a dependency by digest, applied to a 40 GB file. The mechanism is familiar and the reason for it is the same: a name can be re-pointed, a digest cannot.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "f", label: "train.parquet", sub: "42 GB", x: 0.2, y: 2.2, w: 3.0 },
          { id: "h", label: "sha256", sub: "32 bytes", x: 4.3, y: 2.2, w: 2.6 },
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
        "If the training set is defined as a SQL query against a live table, it is not a version. Run it tomorrow and you get different rows, because rows arrived and rows were corrected.",
        "The version is the result materialised once, written down, and never touched again. The query is how the snapshot was produced, not what it is.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "q", label: "SELECT ...", sub: "against live", x: 0.2, y: 0.6, w: 3.0 },
          { id: "t", label: "live table", sub: "moves hourly", x: 4.4, y: 0.6, w: 3.0 },
          { id: "x", label: "not a version", x: 8.6, y: 0.6, w: 3.0, dashed: true },
          { id: "q2", label: "SELECT ...", sub: "run once", x: 0.2, y: 3.6, w: 3.0 },
          { id: "s", label: "snapshot", sub: "written, frozen", x: 4.4, y: 3.6, w: 3.0 },
          { id: "v", label: "a version", sub: "digest", x: 8.6, y: 3.6, w: 3.0 },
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
        "Labels are not a fixed property of the rows. Guidelines get rewritten, annotators disagree and are overruled, and a batch from last year gets re-reviewed.",
        "So the label column needs its own version, separate from the feature rows. A score that improved may only mean the labels got stricter.",
      ],
      state: {
        kind: "bars",
        yLabel: "rows relabelled per month (illustrative)",
        bars: [
          { label: "Jan", value: 120 },
          { label: "Feb", value: 90 },
          { label: "Mar", value: 410 },
          { label: "Apr", value: 160 },
          { label: "May", value: 2300 },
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
        "Weights and preprocessing must ship as a single <strong>release</strong>. Load new weights behind an old tokenizer and the service starts, serves, and returns plausible nonsense.",
        "There is no exception, no 500, no type error. The shapes still line up, which is exactly why this bug survives review and reaches users.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "w", label: "weights v4", x: 0.3, y: 0.7, w: 2.9 },
          { id: "t", label: "tokenizer v3", sub: "stale", x: 0.3, y: 3.5, w: 2.9, dashed: true },
          { id: "s", label: "server", sub: "starts fine", x: 4.6, y: 2.1, w: 2.9 },
          { id: "r", label: "200 OK", sub: "wrong answers", x: 8.7, y: 2.1, w: 2.9 },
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
        "Rolling back the serving image does not roll back the model unless the model digest is pinned inside that image. If the server resolves the model by a mutable tag, the rollback restores old code pointing at the new weights.",
        "Pin the digest in the release, and a rollback becomes what you expect it to be: one artefact, one previous state.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "img", label: "image v12", sub: "rolled back", x: 0.3, y: 2.2, w: 3.0 },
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
          { id: "bad", label: "new weights", sub: "not rolled back", x: 8.8, y: 0.9, w: 3.0 },
          { id: "ok", label: "old weights", sub: "rolled back", x: 8.8, y: 3.4, w: 3.0 },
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
  summary: "Long, expensive, cacheable stages — and one bug that has no stack trace.",
  steps: [
    {
      label: "The shape",
      kind: "Concept",
      body: [
        "Five stages: pull a snapshot, build features, train, evaluate against the incumbent, register the result.",
        "Note what is not on the end. The pipeline does not deploy. Its output is a registered candidate and a verdict on whether the candidate is better.",
      ],
      state: {
        kind: "flow",
        extent: [16, 6],
        nodes: [
          { id: "i", label: "ingest", sub: "pin a snapshot", x: 0.1, y: 2.2, w: 2.9 },
          { id: "f", label: "features", sub: "hours, I/O bound", x: 3.3, y: 2.2, w: 2.9 },
          { id: "t", label: "train", sub: "hours, GPU bound", x: 6.5, y: 2.2, w: 2.9 },
          { id: "e", label: "evaluate", sub: "minutes", x: 9.7, y: 2.2, w: 2.9 },
          { id: "r", label: "register", sub: "or refuse", x: 12.9, y: 2.2, w: 2.9 },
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
        "In an ordinary service every stage of a job costs about the same and finishes in seconds. Here one stage costs more than the rest of the system put together.",
        "That changes what is worth optimising. Shaving a minute off ingest is noise; a cache hit on features saves an afternoon, and a crash at hour nine of training costs real money.",
      ],
      state: {
        kind: "bars",
        yLabel: "wall clock, hours (illustrative)",
        bars: [
          { label: "ingest", value: 0.4 },
          { label: "features", value: 3.5 },
          { label: "train", value: 11 },
          { label: "evaluate", value: 0.3 },
          { label: "register", value: 0.05, muted: true },
        ],
      },
    },
    {
      label: "Cache on content, not on time",
      kind: "Step",
      body: [
        "Feature building is deterministic given the snapshot and the transform code. Key the cache on both digests together and twenty training variants share one feature build.",
        "Keying on a date instead silently serves stale features after someone edits a transform. The digest is the only key that cannot lie.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "s", label: "snapshot", sub: "digest a1b2", x: 0.2, y: 0.6, w: 2.8 },
          { id: "c", label: "transform", sub: "digest 7f3e", x: 0.2, y: 3.6, w: 2.8 },
          { id: "k", label: "cache key", sub: "a1b2+7f3e", x: 4.4, y: 2.1, w: 2.8 },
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
        "A twelve-hour training job that dies at hour nine must come back at hour nine. This is a long batch job with a resume token, and you already know the pattern.",
        "The difference is what the token holds: not a file offset, but the weights plus the optimiser state, which is typically two to three times the size of the weights themselves.",
      ],
      state: {
        kind: "flow",
        extent: [14, 6],
        nodes: [
          { id: "a", label: "step 0", x: 0.1, y: 2.2, w: 2.6 },
          { id: "b", label: "ckpt @ 2h", sub: "weights+opt", x: 3.1, y: 2.2, w: 2.9 },
          { id: "c", label: "ckpt @ 4h", sub: "weights+opt", x: 6.4, y: 2.2, w: 2.9 },
          { id: "d", label: "died @ 9h", x: 9.7, y: 0.8, w: 2.9, dashed: true },
          { id: "e", label: "resume @ 8h", x: 9.7, y: 3.6, w: 2.9 },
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
        "Compute the normalisation statistics over the whole dataset, then split into train and validation, and the validation rows have influenced the numbers used to scale them. The score comes out better than the model deserves.",
        "This is <strong>leakage</strong>, and nothing anywhere fails. The pipeline is green, the metric is up, and the model underperforms in production by exactly the amount you cheated.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "a1", label: "normalise", sub: "over everything", x: 0.2, y: 0.5, w: 2.8 },
          { id: "a2", label: "split", x: 4.4, y: 0.5, w: 2.8 },
          { id: "a3", label: "score 0.94", sub: "not real", x: 8.6, y: 0.5, w: 2.8, dashed: true },
          { id: "b1", label: "split", x: 0.2, y: 3.5, w: 2.8 },
          { id: "b2", label: "normalise", sub: "on train only", x: 4.4, y: 3.5, w: 2.8 },
          { id: "b3", label: "score 0.89", sub: "real", x: 8.6, y: 3.5, w: 2.8 },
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
        "The transform that builds training features and the transform that runs on a live request must be the same code. Two implementations drift, and the drift shows up as a model that scored well and serves badly.",
        "A test that runs both paths over the same rows and asserts the outputs match is worth more than most of the unit tests around it.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "t", label: "transform", sub: "one module", x: 0.3, y: 2.1, w: 2.9 },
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
        "The last stage is a decision, not a deploy. Score the candidate and the incumbent on the same frozen evaluation set, and register the candidate only if it wins by more than the seed spread.",
        "A pipeline that always registers whatever it produced is not a pipeline. It is a cron job with a budget.",
      ],
      state: {
        kind: "bars",
        yLabel: "held-out score (illustrative)",
        yMax: 1,
        rule: { at: 0.861, label: "incumbent + spread" },
        bars: [
          { label: "incumbent", value: 0.852 },
          { label: "candidate A", value: 0.857, muted: true },
          { label: "candidate B", value: 0.874 },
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
        "Four of those five stages are cheap. The two in the middle behave so differently that it is worth treating them as separate systems.",
      ],
      state: {
        kind: "flow",
        extent: [19, 6],
        nodes: [
          { id: "q", label: "request", sub: "prompt in", x: 0.1, y: 2.2, w: 2.9 },
          { id: "t", label: "tokenise", sub: "to token ids", x: 3.25, y: 2.2, w: 2.9 },
          { id: "p", label: "prefill", sub: "whole prompt", x: 6.4, y: 2.2, w: 2.9 },
          { id: "d", label: "decode", sub: "once per token", x: 9.55, y: 2.2, w: 2.9 },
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
        "<strong>Prefill</strong> runs the entire prompt through the model in one pass. Every token in the prompt is processed at the same time, so the work is one large matrix multiply after another.",
        "That saturates the arithmetic units. The cost grows with prompt length, and it is the part of the request that responds to a faster chip.",
      ],
      state: {
        kind: "bars",
        yLabel: "tokens per forward pass, 1000-token prompt",
        bars: [
          { label: "prefill", value: 1000 },
          { label: "decode", value: 1 },
        ],
      },
    },
    {
      label: "Decode is memory",
      kind: "Concept",
      body: [
        "<strong>Decode</strong> produces one token, then uses it to produce the next. The steps cannot be done in parallel because each one depends on the answer before it.",
        "To produce that single token the hardware reads every weight in the model out of memory. The arithmetic per byte read is tiny, so decode is limited by memory bandwidth, not by how fast the chip can multiply.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "m", label: "all weights", sub: "read in full", x: 0.2, y: 2.1, w: 2.9 },
          { id: "c", label: "compute", sub: "mostly idle", x: 4.5, y: 2.1, w: 2.9 },
          { id: "o", label: "one token", x: 8.8, y: 2.1, w: 2.9 },
        ],
        edges: [
          { from: "m", to: "c", label: "the bottleneck" },
          { from: "c", to: "o" },
        ],
      },
    },
    {
      label: "The server holds state",
      kind: "Concept",
      body: [
        "Between decode steps the server keeps the attention keys and values for every token so far, so the next step does not recompute the prompt. That buffer is the KV cache, and it belongs to one request.",
        "It grows with prompt length and with tokens generated, and for a long context it is measured in hundreds of megabytes per in-flight request.",
        "So the request is not stateless and cannot be moved mid-stream. Evict it and the only recovery is to redo prefill.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "r", label: "request", x: 0.2, y: 2.1, w: 2.5 },
          { id: "k", label: "KV cache", sub: "per request", x: 4.2, y: 2.1, w: 2.9 },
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
        "A new replica has to read tens of gigabytes of weights from object storage or a disk, move them into device memory, and run a warm-up pass before it can serve.",
        "Scaling out is therefore a minutes-scale operation, not a seconds-scale one. Reactive autoscaling arrives after the surge it was reacting to.",
      ],
      state: {
        kind: "flow",
        extent: [17, 6],
        nodes: [
          { id: "a", label: "pod starts", sub: "seconds", x: 0.1, y: 2.2, w: 3.0 },
          { id: "b", label: "pull weights", sub: "tens of GB", x: 3.4, y: 2.2, w: 3.0 },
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
        "The GPU utilisation figure reported by the usual tools means a kernel was resident during the sample, not that the arithmetic units were busy. A decode loop at batch size one can report high utilisation while doing almost no useful work.",
        "The signals worth alerting on are in-flight sequences, queue depth, memory in use, and tokens per second. Those describe the machine you actually have.",
      ],
      state: {
        kind: "bars",
        yLabel: "percent on the same decode loop (illustrative)",
        yMax: 100,
        bars: [
          { label: "reported util", value: 92 },
          { label: "arithmetic used", value: 7, muted: true },
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Capacity on a model server is set by memory, not by CPU. Weights take a fixed share of the device and what is left divided by the per-request KV cache gives the number of concurrent requests.",
        "That is an admission control problem. Past the limit the right behaviour is to queue or shed, not to accept and swap.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "d", label: "device memory", sub: "fixed", x: 0.3, y: 2.1, w: 3.0 },
          { id: "w", label: "weights", sub: "constant", x: 4.6, y: 0.6, w: 3.0 },
          { id: "k", label: "KV budget", sub: "what is left", x: 4.6, y: 3.6, w: 3.0 },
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
        "To produce one token for one sequence, the device reads every weight out of memory and does one multiply with each. The reading dominates; the multiplying is almost free.",
        "Run 32 sequences through the same step and the weights are read once and used 32 times. The expensive part is shared, so throughput rises while the cost per step barely moves.",
      ],
      state: {
        kind: "bars",
        yLabel: "multiplies per weight byte read",
        bars: [
          { label: "batch 1", value: 1 },
          { label: "batch 8", value: 8 },
          { label: "batch 32", value: 32 },
        ],
      },
    },
    {
      label: "Until it stops helping",
      kind: "Result",
      body: [
        "Throughput climbs almost linearly while memory bandwidth is the limit. Somewhere the arithmetic units become the limit instead, and the curve flattens.",
        "Past that point a larger batch buys nothing and costs latency. The flattening point depends on the model and the hardware, so it has to be measured rather than assumed.",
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
          { label: "64", value: 14.5 },
        ],
      },
    },
    {
      label: "The other side of it",
      kind: "Cost",
      body: [
        "Every sequence in a batch waits for the slowest one at every step. Doubling the batch does not double the work per step, but it does lengthen the step, and each request pays that.",
        "So latency rises with batch size while throughput flattens. The SLO is the line that says which batch sizes are available to you.",
      ],
      state: {
        kind: "bars",
        yLabel: "p95 latency, ms (example service)",
        rule: { at: 120, label: "p95 SLO" },
        bars: [
          { label: "batch 1", value: 38 },
          { label: "batch 4", value: 52 },
          { label: "batch 16", value: 96 },
          { label: "batch 64", value: 210, muted: true },
        ],
      },
    },
    {
      label: "The tradeoff curve",
      kind: "Result",
      body: [
        "Both quantities drawn against batch size, each scaled to its value at batch 64. Throughput is the solid curve and bends early; latency is the dashed one and keeps climbing in a straight line.",
        "The useful batch size sits at the knee of the solid curve, pulled down by whatever the SLO allows. Everything to the right of the knee is latency bought for nothing.",
      ],
      state: {
        kind: "graph",
        f: (b: number) => (1.1875 * b) / (b + 12),
        g: (b: number) => b / 64,
        domain: [0, 64],
        yRange: [0, 1.25],
        points: [{ x: 12, label: "the knee" }],
        xLabel: "batch size",
        yLabel: "relative to batch 64",
      },
    },
    {
      label: "A fixed batch wastes slots",
      kind: "Limit",
      body: [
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
          { label: "s4", value: 600 },
          { label: "s5", value: 60, muted: true },
          { label: "s6", value: 90, muted: true },
        ],
      },
    },
    {
      label: "Continuous batching",
      kind: "Variation",
      body: [
        "Instead of batching whole requests, batch each decode step. When a sequence finishes, its slot is given to a waiting request at the next step rather than at the end of the batch.",
        "This is a worker pool that frees a slot per iteration instead of per job. The scheduler runs once per token, and the device stays full.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "a1", label: "form batch", sub: "static", x: 0.2, y: 0.4, w: 2.8 },
          { id: "a2", label: "run to end", x: 3.4, y: 0.4, w: 2.8 },
          { id: "a3", label: "slots idle", x: 6.6, y: 0.4, w: 2.8, dashed: true },
          { id: "a4", label: "next batch", x: 9.8, y: 0.4, w: 2.8 },
          { id: "b1", label: "one step", sub: "continuous", x: 0.2, y: 3.6, w: 2.8 },
          { id: "b2", label: "one finishes", x: 3.4, y: 3.6, w: 2.8 },
          { id: "b3", label: "admit next", x: 6.6, y: 3.6, w: 2.8 },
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
        "A request that arrives when every slot is taken waits before any compute happens at all. That wait obeys the usual queueing shape: it is flat until the server is busy and then goes vertical.",
        "Running a GPU fleet at 95 percent is a decision to have a long tail. The admission limit and the maximum wait window are the two knobs that bound it.",
      ],
      state: {
        kind: "graph",
        f: (u: number) => 1 / (1 - u),
        domain: [0, 0.95],
        yRange: [0, 14],
        points: [{ x: 0.8, label: "5x service time" }],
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
          { label: "+64 seqs", value: 46, muted: true },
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
        "Error rate zero, p99 flat, saturation fine, no restarts. The model is materially worse than it was in March.",
        "Nothing on an ordinary dashboard moves, because nothing an ordinary dashboard measures has changed. Correctness here is statistical, and no single response is wrong enough to raise an exception.",
      ],
      state: {
        kind: "graph",
        f: (t: number) => 0.92 - 0.02 * t + 0.0006 * t * t,
        g: () => 0.92,
        domain: [0, 12],
        yRange: [0, 1.05],
        points: [{ x: 11, label: "still 200 OK" }],
        xLabel: "months since launch",
        yLabel: "accuracy on fresh labels",
      },
    },
    {
      label: "Data drift",
      kind: "Concept",
      body: [
        "<strong>Data drift</strong> is the inputs changing distribution. The relationship the model learned still holds; it is just being asked about a different population than the one it was fitted to.",
        "A model trained when most traffic was short queries is not wrong about short queries. It is being handed long ones, and it has little experience of those.",
      ],
      state: {
        kind: "bars",
        yLabel: "share of traffic today, percent",
        yMax: 60,
        bars: [
          { label: "short", value: 18 },
          { label: "medium", value: 27 },
          { label: "long", value: 34 },
          { label: "very long", value: 21 },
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
        "<strong>Concept drift</strong> is harder. The inputs look exactly as they always did, and the correct answer for them has changed.",
        "Fraud patterns adapt to the rules that catch them. A phrase that meant one thing last year means another now. No input-side check will see this, because nothing on the input side moved.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "i", label: "same input", sub: "distribution flat", x: 0.3, y: 2.1, w: 3.0 },
          { id: "m", label: "same answer", x: 4.6, y: 2.1, w: 2.8 },
          { id: "a", label: "right in March", x: 8.6, y: 0.6, w: 3.2 },
          { id: "b", label: "wrong in October", x: 8.6, y: 3.6, w: 3.2 },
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
        "Comparing the live input distribution to the training distribution needs no labels, so the signal is available in real time. The same goes for the output side: prediction mix, confidence, abstention rate, how often a human overrides.",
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
          { label: "week 18", value: 0.19 },
        ],
      },
    },
    {
      label: "Labels arrive late, or never",
      kind: "Limit",
      body: [
        "The true outcome of a credit decision is known in months. The true outcome of a recommendation is often never known at all.",
        "Worse, you only observe outcomes for the choices you made. Decline an application and you never learn whether it would have repaid, so the feedback is censored by the model's own behaviour.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "m", label: "model decides", x: 0.3, y: 2.1, w: 3.0 },
          { id: "y", label: "approved", sub: "outcome seen", x: 4.6, y: 0.6, w: 3.0 },
          { id: "n", label: "declined", sub: "never seen", x: 4.6, y: 3.6, w: 3.0, dashed: true },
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
        "Some ground truth has to be bought. Take a random sample of live traffic, have it labelled on a schedule, and score the model on it.",
        "A few hundred rows a week is enough to detect a real move and cheap enough to keep running. Sample randomly, not from the cases that looked interesting, or you measure your own suspicion.",
      ],
      state: {
        kind: "bars",
        yLabel: "rows labelled per week",
        bars: [
          { label: "random sample", value: 400 },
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
        "Logging the input alongside the output is the part teams skip, and it is the part that makes the rest possible. A prediction without its input cannot be re-scored later.",
      ],
      state: {
        kind: "flow",
        extent: [16, 6],
        nodes: [
          { id: "s", label: "serve", x: 0.1, y: 0.5, w: 2.9 },
          { id: "l", label: "log in+out", sub: "paired", x: 3.3, y: 0.5, w: 2.9 },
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
        "The uncomfortable part is that this one has no alert by default. It exists only because somebody built the sampling and paid for the labels.",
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
          { label: "w17", value: 0.83, muted: true },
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
      label: "A weight is a number with a choice of precision",
      kind: "Concept",
      body: [
        "Weights are usually stored as 32-bit floats, four bytes each. Nothing requires that. Sixteen bits is two bytes, eight bits is one, four bits is half.",
        "<strong>Quantization</strong> is the decision to store them in fewer bits. The model structure does not change; only how each number is written down.",
      ],
      state: {
        kind: "bars",
        yLabel: "bytes per parameter",
        bars: [
          { label: "fp32", value: 4 },
          { label: "fp16", value: 2 },
          { label: "int8", value: 1 },
          { label: "int4", value: 0.5 },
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
        "Take a group of weights, find the range they span, and divide that range into 256 levels for int8 or 16 for int4. Store each weight as its level, plus one scale factor for the group.",
        "The scale is the overhead. One scale per tensor is cheapest and crudest; one per channel, or per block of 64 weights, costs a fraction of a bit each and holds accuracy much better.",
      ],
      state: {
        kind: "flow",
        extent: [14, 6],
        nodes: [
          { id: "w", label: "float weights", sub: "a group", x: 0.1, y: 2.2, w: 3.0 },
          { id: "r", label: "find range", sub: "min, max", x: 3.5, y: 2.2, w: 3.0 },
          { id: "l", label: "16 levels", sub: "int4", x: 6.9, y: 2.2, w: 3.0 },
          { id: "s", label: "+ one scale", sub: "per block", x: 10.3, y: 2.2, w: 3.0 },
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
        "It is also the saving that matters most, because weight memory is what decides whether the model fits on the device at all.",
      ],
      state: {
        kind: "bars",
        yLabel: "weight memory, GB, 13B model",
        rule: { at: 24, label: "example card" },
        bars: [
          { label: "fp32", value: 52, muted: true },
          { label: "fp16", value: 26, muted: true },
          { label: "int8", value: 13 },
          { label: "int4", value: 6.5 },
        ],
      },
    },
    {
      label: "What it speeds up",
      kind: "Cost",
      body: [
        "Decode is limited by reading weights out of memory. Read a quarter of the bytes and decode gets close to proportionally faster, which is the real reason quantization is popular.",
        "Prefill is limited by arithmetic, so it only speeds up if the hardware has integer matrix units and the kernels actually use them. Weight-only quantization converts each weight back to a float just before the multiply, so it buys bandwidth and no arithmetic at all.",
      ],
      state: {
        kind: "bars",
        yLabel: "speedup from int8, weight-only (illustrative)",
        bars: [
          { label: "decode", value: 1.9 },
          { label: "prefill", value: 1.05, muted: true },
        ],
      },
    },
    {
      label: "Accuracy loss depends on the task",
      kind: "Limit",
      body: [
        "There is no single number for what quantization costs. A task with a tolerant answer degrades slowly; a task that has to produce an exact string or a precise number falls off a cliff at the same bit width.",
        "The curves below are shapes, not measurements. The point is that the two tasks cross different thresholds, so the answer has to come from your own evaluation set.",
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
        "A few channels inside a transformer carry values far larger than the rest. One scale stretched to cover them leaves everything else crammed into two or three levels.",
        "The fixes all follow from that: scales per channel rather than per tensor, smaller blocks, or keeping the handful of offending channels in higher precision and quantizing the rest.",
      ],
      state: {
        kind: "bars",
        yLabel: "magnitude by channel (illustrative)",
        bars: [
          { label: "c1", value: 1.2 },
          { label: "c2", value: 0.9 },
          { label: "c3", value: 1.4 },
          { label: "c4", value: 28 },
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
        "Post-training quantization takes finished weights and converts them, using a few hundred sample inputs to choose scales. It takes minutes and needs no gradients.",
        "Quantization-aware training simulates the rounding during training so the weights adapt to it. It recovers more accuracy at low bit widths and costs a training run.",
        "Try the cheap one first and measure. Reach for the expensive one only when the measurement says you have to.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "t", label: "trained model", x: 0.3, y: 2.1, w: 3.0 },
          { id: "p", label: "PTQ", sub: "minutes", x: 4.6, y: 0.6, w: 2.8 },
          { id: "q", label: "QAT", sub: "a training run", x: 4.6, y: 3.6, w: 2.8 },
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
          { label: "KV fp16", value: 16 },
          { label: "KV int8", value: 8 },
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
        "On a server you buy more memory. On a phone the memory was fixed when the device shipped, it is shared with the operating system and every other app, and there is no swap worth the name.",
        "Your model gets what is left over, and what is left over varies by device, by manufacturer and by what the user is doing. The ceiling is a product decision somebody else made years ago.",
      ],
      state: {
        kind: "bars",
        yLabel: "GB on an example 8 GB device",
        bars: [
          { label: "OS + system", value: 2.5 },
          { label: "other apps", value: 1.5 },
          { label: "your app", value: 0.8 },
          { label: "left over", value: 3.2 },
        ],
      },
    },
    {
      label: "The memory ceiling",
      kind: "Limit",
      body: [
        "Weights have to be resident to be used. Mobile operating systems also cap how much a single app may hold, well below total RAM, and exceeding it gets the process killed rather than slowed.",
        "So model size is not a tuning parameter. It is a hard gate, and it is usually what picks the model before any quality consideration does.",
      ],
      state: {
        kind: "bars",
        yLabel: "GB of weights at int4",
        rule: { at: 3, label: "example budget" },
        bars: [
          { label: "1B", value: 0.5 },
          { label: "3B", value: 1.5 },
          { label: "8B", value: 4, muted: true },
          { label: "13B", value: 6.5, muted: true },
        ],
      },
    },
    {
      label: "The NPU helps prefill",
      kind: "Concept",
      body: [
        "An <strong>NPU</strong> is a matrix engine. Prefill is a stack of large matrix multiplies over the whole prompt, which is exactly the shape the hardware was built for, so prefill benefits substantially.",
        "Decode is one token at a time, bound by reading the weights out of memory. The NPU sits on the same shared DRAM as the CPU and has no separate high-bandwidth memory, so it cannot fix a bandwidth problem.",
        "Expect a large improvement in time-to-first-token and a modest one in tokens per second after that.",
      ],
      state: {
        kind: "flow",
        extent: [14, 6],
        nodes: [
          { id: "p", label: "prompt", x: 0.1, y: 0.6, w: 2.9 },
          { id: "pf", label: "prefill", sub: "NPU matrix work", x: 3.3, y: 0.6, w: 2.9 },
          { id: "dc", label: "decode", sub: "DRAM bound", x: 6.5, y: 0.6, w: 2.9 },
          { id: "o", label: "tokens out", x: 9.7, y: 0.6, w: 2.9 },
          { id: "m", label: "shared DRAM", sub: "one bus", x: 3.3, y: 3.6, w: 2.9 },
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
        "Sustained inference heats the chip, and the governor responds by lowering clocks. The number from the first run is not the number users get.",
        "Measure the steady state after several minutes of continuous load, and measure it on a device in a case rather than on a bench. The plateau is the real figure; the opening burst is marketing.",
      ],
      state: {
        kind: "graph",
        f: (t: number) => 0.45 + 0.55 * Math.exp(-t / 1.8),
        domain: [0, 10],
        yRange: [0, 1.15],
        points: [{ x: 8, label: "the real number" }],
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
        "The budget on a phone is joules, not seconds. Dynamic power rises faster than clock speed, while the time taken falls roughly in proportion, so energy per token has a minimum somewhere below peak clock.",
        "Running flat out can finish sooner and still cost more battery. For a background agent that wakes often, the sensible operating point is to the left of the fastest one.",
      ],
      state: {
        kind: "graph",
        f: (c: number) => 0.4 / c + 0.25 * c * c,
        domain: [0, 2.4],
        yRange: [0, 1.8],
        points: [{ x: 0.93, label: "cheapest per token" }],
        xLabel: "clock, relative",
        yLabel: "energy per token",
      },
    },
    {
      label: "The split",
      kind: "Variation",
      body: [
        "A small local model handles the common case with no network and no data leaving the device. When it is unsure, or the request needs more than it has, the work goes to a server model.",
        "The routing decision is the design. Route on confidence, on input length, on whether the device is on battery, and treat the server path as a fallback rather than the default.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "r", label: "request", x: 0.2, y: 2.1, w: 2.6 },
          { id: "s", label: "on-device", sub: "1B to 3B", x: 3.4, y: 2.1, w: 2.8 },
          { id: "b", label: "server model", sub: "network, cost", x: 6.6, y: 3.6, w: 3.0 },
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
        "This is a client release train, not a deploy, and you already know what that implies: ship model files separately from the app, stage the rollout by percentage, and make sure the device can keep running the version it has.",
      ],
      state: {
        kind: "flow",
        extent: [13, 6],
        nodes: [
          { id: "a1", label: "app release", sub: "store review", x: 0.2, y: 0.4, w: 2.9 },
          { id: "a2", label: "days", x: 4.0, y: 0.4, w: 2.4, dashed: true },
          { id: "a3", label: "on device", x: 7.6, y: 0.4, w: 2.6 },
          { id: "b1", label: "model file", sub: "separate", x: 0.2, y: 3.4, w: 2.9 },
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
          { id: "m", label: "fits in RAM", sub: "hard gate", x: 0.1, y: 2.2, w: 3.0 },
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
