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
  practice: [
    {
      concept: "What the ticket has to carry",
      worked: {
        ask: "The record for <strong>run #4712</strong> holds the git sha, the full config and the final score. A colleague re-runs it from that record six months later and gets a different number. Which rows of the ticket are missing, and which of the missing ones can move the score?",
        solution: [
          "The ticket has five rows: code, data, config, seed, hardware. Go through them and tick off what is there.",
          "Code is there, as a git sha. Config is there. That is two of the five.",
          "Missing: the data snapshot digest, the seed, and the device type and count.",
          "All three move the score. A different snapshot is different rows. A different seed is a different initialisation and a different shuffle. A different device combines floating-point numbers in a different order.",
          "The final score is an output of the run, not an input to it, so recording it buys you nothing when you want to repeat the run.",
        ],
        answer: "Data digest, seed and hardware; all three can move the score",
      },
      practice: [
        {
          ask: "A team records every row of the ticket, but the seed row reads <strong>seed: default</strong>. Is the run reproducible?",
          hint: "Ask what the word default will resolve to on a machine that has not been built yet.",
          solution: [
            "The word default is a pointer into whatever the library decided that week, not a value.",
            "Upgrade the framework and default may resolve to a different integer, or to a fresh random one.",
            "The row has to hold the integer the run actually used, read back out of the process after the seed was set.",
          ],
          answer: "No: record the integer, not the word default",
        },
        {
          ask: "The data row of a run record holds the query <strong>SELECT * FROM events WHERE day &lt; '2026-03-01'</strong>. Is the training set pinned?",
          hint: "Run that query today and again next week. Do you get the same rows?",
          solution: [
            "The cut-off date is fixed, so it looks pinned.",
            "But rows before that date can still arrive late, and rows already there can be corrected.",
            "The query describes how the snapshot was produced. The snapshot is the result, written once, with a digest over its bytes.",
            "So the row should hold the digest, and may hold the query beside it as provenance.",
          ],
          answer: "No: the query is provenance, the digest is the version",
        },
        {
          ask: "At three in the morning someone asks what is serving right now and what made it. The serving release holds one recorded value that starts the chain. Which one, and what does it get you to?",
          hint: "Work backwards from the thing in production rather than forwards from the data.",
          solution: [
            "The release pins the weights by digest, so the digest is the one value that identifies the artefact without ambiguity.",
            "The run store holds a row keyed by that digest: run #4712.",
            "That row carries the git sha, the snapshot digest, the config and the seed.",
            "So one digest in the release gets you to every input of the run. A tag such as latest would not, because somebody can re-point it.",
          ],
          answer: "The weights digest, which keys the run row and through it every input",
        },
      ],
    },
    {
      concept: "The noise floor",
      worked: {
        ask: "The same config is trained five times, changing only the seed. The scores are <strong>84.0, 84.4, 84.6, 84.8, 85.2</strong> accuracy points. Find the mean and the spread. A change is then tried once and scores <strong>85.1</strong>. Is it a win?",
        solution: [
          "Add the five: 84.0 + 84.4 + 84.6 + 84.8 + 85.2 = 423.0.",
          "Mean: 423.0 / 5 = 84.6.",
          "Spread is the distance from the worst seed to the best: 85.2 - 84.0 = 1.2.",
          "The change is ahead of the mean by 85.1 - 84.6 = 0.5.",
          "0.5 is smaller than 1.2, so a redraw of the seed could have produced it. The measurement cannot tell the change from luck.",
        ],
        answer: "Mean 84.6, spread 1.2; not a win, because 0.5 is inside 1.2",
      },
      practice: [
        {
          ask: "A different baseline, five seeds: <strong>70, 72, 74, 76, 78</strong>. A candidate scores <strong>79</strong>. Mean, spread, and is it a win?",
          hint: "Same three moves as the worked example. The spread is a subtraction, not a standard deviation.",
          solution: [
            "70 + 72 + 74 + 76 + 78 = 370.",
            "Mean: 370 / 5 = 74.",
            "Spread: 78 - 70 = 8.",
            "The candidate is ahead by 79 - 74 = 5, which is inside 8.",
          ],
          answer: "Mean 74, spread 8; not a win",
        },
        {
          ask: "Baseline mean <strong>84.6</strong>, seed spread <strong>1.2</strong>. What must a candidate score before you would call it a win on a single run?",
          hint: "You are looking for the number the evidence has to clear, not the number it happens to be.",
          solution: [
            "A single run can land anywhere inside the spread for reasons that have nothing to do with the change.",
            "So the candidate has to be ahead of the mean by more than the whole spread: 84.6 + 1.2 = 85.8.",
            "Below that you have not measured a change. You have measured a seed.",
          ],
          answer: "85.8 or better",
        },
        {
          ask: "A colleague runs the baseline once at <strong>84.6</strong> and the candidate once at <strong>85.8</strong>, and reports a gain of 1.2 points. What have they not measured, and what is the cheapest way to find out whether the gain is real?",
          hint: "Count how many numbers they have, and how many you need before a difference means anything.",
          solution: [
            "Two numbers, one from each config. Nothing in the pair says how far a number moves when nothing changes.",
            "The gain they report, 85.8 - 84.6 = 1.2, is exactly the size of the spread measured in the worked example, so it is the sort of gap two seeds produce on their own.",
            "The cheapest fix is to run the baseline a few times with different seeds and nothing else changed, and read the spread off those runs.",
            "That spread is then the bar for this change and for every later one, so it is paid for once.",
          ],
          answer: "They have no seed spread; run the baseline several times to measure it",
        },
      ],
    },
    {
      concept: "Reading a sweep",
      worked: {
        ask: "A sweep of six runs scores <strong>81, 83, 79, 86, 84, 86</strong> accuracy points. The seed spread for this model was measured at <strong>3</strong> points. Which runs are indistinguishable from the best one?",
        figure: {
          kind: "bars",
          yLabel: "accuracy points, one sweep",
          yMin: 75,
          yMax: 90,
          rule: { at: 83, label: "best minus the spread" },
          bars: [
            { label: "r-41", value: 81, muted: true },
            { label: "r-42", value: 83 },
            { label: "r-43", value: 79, muted: true },
            { label: "r-44", value: 86, role: "subject" },
            { label: "r-45", value: 84 },
            { label: "r-46", value: 86, role: "subject" },
          ],
        },
        solution: [
          "The best score in the sweep is 86.",
          "Anything within one spread of it could have been the best on a different draw of seeds.",
          "So the line sits at 86 - 3 = 83, and every run at or above the line is tied with the best.",
          "r-42 at 83, r-44 at 86, r-45 at 84, r-46 at 86: four runs.",
          "Only r-41 at 81 and r-43 at 79 are genuinely behind.",
        ],
        answer: "Four: r-42, r-44, r-45 and r-46",
      },
      practice: [
        {
          ask: "Same six runs, <strong>81, 83, 79, 86, 84, 86</strong>, but the seed spread turns out to be <strong>1</strong> point. Which runs are tied with the best now?",
          hint: "Move the line, then read the bars against it again.",
          solution: [
            "The line moves to 86 - 1 = 85.",
            "r-45 at 84 is now below it, and so is r-42 at 83.",
            "Only the two runs at 86 are left.",
          ],
          answer: "Two: r-44 and r-46",
        },
        {
          ask: "r-44 and r-46 both scored <strong>86</strong> and differ only in learning rate. You have to ship one. What do you do, and what would make the choice a coin toss?",
          hint: "You have one number from each. Think about how many you would need before the gap between them meant anything.",
          solution: [
            "One run each tells you nothing about the gap, because the gap is 86 - 86 = 0 and the spread is larger than any gap you could see.",
            "Run each config several times with different seeds and compare the means rather than the single best.",
            "If the two means stay within the spread of each other, the choice really is a coin toss, and then you pick on something else: the cheaper config, or the one with the shorter training time.",
            "Picking the single highest bar in a sweep is the mistake, because the highest bar is partly the luckiest seed.",
          ],
          answer:
            "Re-run both across seeds and compare means; if they stay inside the spread, choose on cost",
        },
        {
          ask: "A sweep of <strong>24</strong> runs is launched, and each run takes <strong>11</strong> hours on one device. You have <strong>4</strong> devices and each run needs a whole device. How long before the sweep finishes?",
          hint: "Work out how many rounds of four it takes before you touch the clock.",
          solution: [
            "Four runs go at once, so the sweep proceeds in rounds of 4.",
            "Rounds needed: 24 / 4 = 6.",
            "Each round is the length of one run: 6 x 11 = 66 hours.",
            "Nearly three days, which is why a sweep is worth recording rather than repeating.",
          ],
          answer: "66 hours",
        },
      ],
    },
    {
      concept: "Comparable, or not",
      worked: {
        ask: "Run A scored <strong>91</strong> on eval set v3. Run B scored <strong>88</strong> on eval set v4, which was rebuilt from a later snapshot. Is A better than B?",
        solution: [
          "Compare what each number is a measurement of, before comparing the numbers.",
          "A is the score of one model on one set of rows. B is the score of another model on a different set of rows.",
          "The difference 91 - 88 = 3 mixes two causes that cannot be separated: the model changed and the questions changed.",
          "Nothing errors, because both numbers are floats in the same column of the same table. That is why this one survives review.",
          "To answer the question, score B on v3, or score both on whichever set you intend to keep.",
        ],
        answer: "No: the two numbers are answers to different questions",
      },
      practice: [
        {
          ask: "Two runs are scored on exactly the same held-out rows, but run A was scored before a batch of label corrections landed and run B after. Comparable?",
          hint: "The rows are the same. Ask whether the right answers are.",
          solution: [
            "The inputs match, so the usual check passes.",
            "But a score is a count of agreements with the labels, and the labels moved between the two scorings.",
            "A model that was right about a row before the correction may be wrong about it after, with no change to the model at all.",
            "So the eval set needs a version that covers the label column too, not only the feature rows.",
          ],
          answer: "No: the labels are part of the eval set and they changed",
        },
        {
          ask: "You are asked to make a leaderboard of 50 sweep runs that people will still trust in a year. Name the one thing that has to be true of every row, and the one value you would store to prove it.",
          hint: "Think about what the 50 numbers have to have in common before they can be sorted at all.",
          solution: [
            "Every run has to have been scored on the same rows, with the same labels and the same preprocessing.",
            "So the eval set is frozen once and given a digest over its bytes.",
            "Each row of the leaderboard stores that digest beside the score.",
            "Sorting rows that share a digest is meaningful. Sorting rows that do not is a table of unrelated numbers.",
          ],
          answer: "One frozen eval set, with its digest stored on every row",
        },
        {
          ask: "A model is retrained monthly and the eval set is rebuilt each month from the latest three months of traffic. The score has been flat at <strong>88</strong> for a year. What can and cannot be concluded?",
          hint: "A flat line can come from nothing changing, or from two things changing together.",
          solution: [
            "Each month the model is being asked a different set of questions, so the twelve numbers are twelve separate measurements.",
            "A flat 88 means the model keeps up with whatever traffic looks like that month, which is worth knowing.",
            "It does not mean the model has not changed, and it does not mean this month's model would still score 88 on last year's questions.",
            "To see drift you need a frozen set held constant beside the moving one, and to see the model you need both.",
          ],
          answer:
            "It shows the model keeps pace with current traffic; it says nothing about change over time",
        },
      ],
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
  practice: [
    {
      concept: "Which of the three moved?",
      worked: {
        ask: "A team adds a new feature column to the transform and retrains. Nothing else is touched. Is this a new version of the code, the data, or the model, and what has to be recorded before the run can be reproduced?",
        solution: [
          "Start with what somebody edited: the transform is source, so the code has a new commit.",
          "Then ask what that edit produced. The feature rows handed to training are now different bytes, so the built features have a new digest. The raw snapshot behind them did not change.",
          "Then ask what came out: new weights, so a new model version.",
          "So three things moved at once, and they moved in that order. The run record has to hold the commit, the raw snapshot digest, the feature digest, and the weights digest it produced.",
          "The weights alone are not a version of anything. They are a version of this chain.",
        ],
        answer: "Code and model both, and the features in between; record all four digests",
      },
      practice: [
        {
          ask: "Nobody touches the repository. Overnight, 2300 rows of the training set are relabelled under a rewritten annotation guideline. Which of the three has a new version?",
          hint: "Ask which bytes are different this morning, not which files somebody opened.",
          solution: [
            "The code is unchanged and the weights are unchanged, so neither of those is a new version.",
            "The label column is different bytes, so the data has a new version.",
            "The guideline that produced it is itself a document that should carry a version and a date, because every future label depends on it.",
            "A model retrained after this will score differently, and the cause will be invisible in git.",
          ],
          answer: "The data; and the guideline needs its own version too",
        },
        {
          ask: "A dependency is upgraded, a tokenizer is rebuilt from the same corpus with a larger vocabulary, and the weights are left alone. The server still starts. What has changed version, and what is now wrong?",
          hint: "The weights learned what each number stands for. Did those numbers move?",
          solution: [
            "Code has a new version from the upgrade, and the preprocessing has a new version from the rebuilt tokenizer.",
            "The weights have not changed version, which is exactly the problem: they were fitted against the old numbering.",
            "A larger vocabulary renumbers the dictionary, so the same id now stands for a different piece of text.",
            "Every shape still lines up, so there is no error. The server returns fluent nonsense with a 200.",
            "Weights and preprocessing have to ship as one release, pinned to each other by digest.",
          ],
          answer: "Code and preprocessing; the weights no longer match the dictionary they learned",
        },
        {
          ask: "A run is to be repeated exactly a year from now. List the values the record must hold, and name the one of them that is most often missing.",
          hint: "Go through the chain from raw bytes to the number at the end, and ask at each hop what could silently differ.",
          solution: [
            "The commit of the training code, so the same instructions run.",
            "The digest of the raw snapshot, and the digest of the labels, because those move separately.",
            "The digest of the built features, or the transform commit that would rebuild them.",
            "The resolved config and the seed as an integer.",
            "The device type and count, since the order of floating-point work depends on it.",
            "The seed is the one usually missing, because it is the one that has a plausible-looking default.",
          ],
          answer:
            "Code commit, snapshot digest, label digest, transform or feature digest, config, seed, hardware; the seed is the usual omission",
        },
      ],
    },
    {
      concept: "Address by content",
      worked: {
        ask: "A <strong>42 GB</strong> snapshot is rebuilt weekly and committed straight into git. After <strong>8</strong> weeks, how much has the repository grown? How much would it have grown if only a 32-byte digest were committed each week?",
        solution: [
          "git keeps every version in full and hands a whole copy to anyone who clones, so the versions add up rather than replacing each other.",
          "Eight full copies: 8 x 42 = 336, so 336 GB.",
          "A digest is 32 bytes whatever the file weighs: 8 x 32 = 256 bytes.",
          "The bytes still exist either way. The question is only whether they live somewhere that is cheap to clone.",
        ],
        answer: "336 GB in git, against 256 bytes of pointers",
      },
      practice: [
        {
          ask: "A sweep registers <strong>20</strong> checkpoints, each <strong>13 GB</strong>, all trained from the same <strong>42 GB</strong> snapshot. How many gigabytes go to the object store?",
          hint: "The snapshot is the same bytes every time. What does that do to its digest?",
          solution: [
            "Every checkpoint is different bytes, so each one is a separate object: 20 x 13 = 260.",
            "The snapshot is identical bytes each time, so it hashes to the same digest and is stored once: 42.",
            "260 + 42 = 302.",
          ],
          answer: "302 GB",
        },
        {
          ask: "Two engineers on two continents hash the same file and get the same digest. What does that establish, and what does it not?",
          hint: "A digest is computed from bytes and from nothing else.",
          solution: [
            "It establishes that the two files are the same bytes, which is the only thing a filename or a timestamp could never tell you.",
            "It does not establish that the bytes are correct, that the rows are the ones you wanted, or that the labels are any good.",
            "It also says nothing about when the file was made or who made it. Those are facts about the file, and they belong in the run record beside the digest.",
          ],
          answer: "Identical bytes, and nothing else about whether those bytes are right",
        },
        {
          ask: "Somebody corrects one row of the 42 GB snapshot and uploads the result. What happens to the old digest, and what does that mean for a run that was trained on it?",
          hint: "Follow what a hash does when a single byte changes.",
          solution: [
            "A hash of the corrected file is a completely different string: a digest does not change a little when the bytes change a little.",
            "So the corrected file is a new object under a new digest, and the old object is untouched.",
            "The run trained on the old digest still points at exactly the bytes it saw, so it can still be repeated and still be explained.",
            "That is the property a mutable path would destroy: overwrite the file and every past run silently refers to data that no longer exists.",
          ],
          answer:
            "A new digest and a new object; the old run keeps pointing at the bytes it actually used",
        },
      ],
    },
    {
      concept: "Snapshot, do not query",
      worked: {
        ask: "A training set is defined in the repository as a query against the live events table. The team argues that since the query is in git, the data is versioned. Where does the argument fail?",
        solution: [
          "The query is in git, so the query is versioned. Agreed so far.",
          "Run it on Monday and again on Friday and the rows differ, because rows arrived late and rows were corrected in between.",
          "So the same version of the query names two different training sets. A version has to pick out one thing.",
          "The fix is to run the query once, write the result down, hash it, and treat that as the version. The query stays in git as the explanation of how the snapshot was made.",
        ],
        answer: "A query is a recipe; the version is the result of running it once",
      },
      practice: [
        {
          ask: "The query is pinned with a date filter: everything before 1 March. The team says this makes it deterministic. Are they right?",
          hint: "Ask whether a row that belongs to February can arrive in April.",
          solution: [
            "The filter fixes which period the rows come from, not which rows exist.",
            "Late arrivals land with February timestamps and start matching the filter days after it was written.",
            "Corrections rewrite rows that already matched it.",
            "So the result still moves. The filter narrows the drift; it does not remove it.",
          ],
          answer: "No: late arrivals and corrections still change the result",
        },
        {
          ask: "Your snapshot is a frozen file with a digest, and the live table is still the source of truth for the product. What do you lose, and what do you gain, by training on the frozen copy?",
          hint: "There is a real cost here, not only a benefit. Name it honestly.",
          solution: [
            "You lose freshness: the model is fitted to the world as it was on the day the snapshot was cut, and that gap grows every week.",
            "You gain the ability to say what the model learned from, to repeat the run, and to compare two runs at all.",
            "The gap is managed by cutting snapshots on a schedule, not by training against something that moves.",
            "A moving training set does not give you freshness either. It gives you a number you cannot explain.",
          ],
          answer:
            "You lose freshness and gain reproducibility; manage the gap with a snapshot schedule",
        },
      ],
    },
    {
      concept: "Tags move, digests do not",
      worked: {
        ask: "A serving image resolves its weights at startup from the tag <strong>model:latest</strong>. The image is rolled back from v13 to v12 after a bad deploy. What is running afterwards?",
        solution: [
          "The rollback restores the image, so the code is v12 again.",
          "The weights are not in the image. They are fetched at startup from whatever model:latest points at right now.",
          "Nobody moved the tag back, so it still points at the new weights.",
          "The result is v12 code driving the weights that were deployed with v13: a combination that has never been tested anywhere.",
          "Pin the digest inside the release and the rollback restores one artefact and one previous state.",
        ],
        answer: "Old code, new weights, a pairing that was never tested",
      },
      practice: [
        {
          ask: "Two replicas start four hours apart. Both run image v13, which resolves <strong>model:latest</strong> at startup, and the tag was moved in between. What is true of the fleet, and which metric would show it?",
          hint: "Each replica resolved the tag once, at a different moment.",
          solution: [
            "The first replica holds the old weights and the second holds the new ones, from the same image.",
            "So the fleet is serving two different models behind one load balancer, with traffic split between them.",
            "Error rate and latency look normal, because both models answer.",
            "What moves is the output: the prediction mix, or the score on a labelled sample, split by replica. Without logging which weights digest served a request, there is no way to see it at all.",
          ],
          answer:
            "Two models behind one address; only an output-side metric split by weights digest would show it",
        },
        {
          ask: "Which of these can be rolled back in one step, and which cannot: the serving image, the weights, the tokenizer, the training snapshot?",
          hint: "Ask of each one whether a previous state still exists somewhere, addressable.",
          solution: [
            "The serving image can: old tags and digests still exist in the registry.",
            "The weights can, if the release pins them by digest, because the old object is still in the store.",
            "The tokenizer can on the same condition, and must be rolled back together with the weights or you get the fluent-nonsense failure.",
            "The training snapshot cannot be rolled back in any useful sense, because nothing is serving it. It is an input, not a deployed thing. What you roll back to is the model trained on it.",
          ],
          answer:
            "Image, weights and tokenizer if pinned by digest; the snapshot is an input, not a deployment",
        },
        {
          ask: "You are writing the release manifest for one model. Name the fields it must hold so that a rollback a month later restores exactly one previous state.",
          hint: "Anything resolved at startup is not in the manifest, and that is the point.",
          solution: [
            "The serving image by digest, not by tag.",
            "The weights by digest.",
            "The preprocessing by digest, since it has to match those weights.",
            "The run id that produced the weights, so the chain back to the snapshot and the config survives.",
            "Nothing in the list may be a name that somebody can re-point. A name is a signpost; a digest is the address.",
          ],
          answer: "Image digest, weights digest, preprocessing digest, and the run id behind them",
        },
      ],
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
  practice: [
    {
      concept: "Where the time goes",
      worked: {
        ask: "Another team runs the same four stations, with rounder numbers than the chart above: ingest <strong>1</strong> hour, features <strong>5</strong>, train <strong>13</strong>, evaluate <strong>1</strong>. How long is a full run? A cache hit removes the feature build entirely. What is the new length, and what fraction of the run was saved?",
        solution: [
          "The stations run one after another, so the run is their sum: 1 + 5 + 13 + 1 = 20 hours.",
          "A cache hit removes the feature stage and nothing else: 20 - 5 = 15 hours.",
          "The saving as a fraction of the original run: 5 / 20 = 0.25, a quarter.",
          "Note which stage it was. Shaving the same quarter off the 1-hour ingest would have saved 0.25 of an hour out of 20.",
        ],
        answer: "20 hours, then 15; a quarter of the run saved",
      },
      practice: [
        {
          ask: "Twenty training variants are launched against the same snapshot and the same transform. Without a cache, how many hours go into building features? With one?",
          hint: "The cache key is the snapshot and the transform. How many distinct keys are there across the twenty runs?",
          solution: [
            "Without a cache each run builds its own: 20 x 5 = 100 hours.",
            "All twenty share one snapshot and one transform, so they share one key and one build: 5 hours.",
            "Saved: 100 - 5 = 95 hours.",
          ],
          answer: "100 hours without, 5 with, 95 saved",
        },
        {
          ask: "You have time to do one of two things before that sweep of twenty runs: halve the 1-hour ingest stage, or make the 5-hour feature build cacheable. Which is worth more, and by how much?",
          hint: "Work out what each option saves <em>per run</em>, then multiply by the number of runs that benefit.",
          solution: [
            "Halving ingest saves half an hour on every run: 20 x 0.5 = 10 hours.",
            "The cache saves the whole feature build on every run after the first: 19 x 5 = 95 hours.",
            "95 - 10 = 85, so the cache is worth 85 hours more.",
            "The lesson is not that caches are good. It is that a saving is worth its size times the number of times it happens.",
          ],
          answer: "The cache, by 85 hours",
        },
        {
          ask: "The train stage is 13 of the 20 hours. A colleague proposes rewriting the register stage, which takes three minutes, in a faster language. What would you say?",
          hint: "Put the proposed saving next to the length of the run before arguing about the language.",
          solution: [
            "Three minutes is 0.05 of an hour, against a run of 20 hours.",
            "0.05 / 20 = 0.0025, a quarter of one percent, and that is the best possible outcome if the rewrite made the stage instant.",
            "The flight is the train stage; this is the walk to the gate.",
            "The things worth the effort here are the ones that stop the 13-hour stage from being repeated: the cache, and checkpoints so a crash does not restart it.",
          ],
          answer: "At best it saves a quarter of one percent of the run",
        },
      ],
    },
    {
      concept: "Cache on content, not on time",
      worked: {
        ask: "Feature building is keyed on the snapshot digest and the transform digest together. Three runs go out: run 1 on snapshot <strong>a1b2</strong> with transform <strong>7f3e</strong>, run 2 on <strong>a1b2</strong> with <strong>7f3e</strong>, run 3 on <strong>a1b2</strong> with transform <strong>9c04</strong>. How many feature builds actually happen?",
        solution: [
          "Write out the key for each run, which is the pair.",
          "Run 1: a1b2+7f3e. Run 2: a1b2+7f3e. Run 3: a1b2+9c04.",
          "Two distinct keys, so two builds, and 3 - 2 = 1 run is served from the cache.",
          "Run 3 shares the snapshot but not the transform, and the features depend on both, so it correctly misses.",
        ],
        answer: "Two builds; run 2 is a hit",
      },
      practice: [
        {
          ask: "The cache is keyed on the date instead. Give a sequence of events, inside one day, that serves the wrong features with no error anywhere.",
          hint: "You need two things to happen on the same date, in a particular order.",
          solution: [
            "Morning: a run builds features from today's snapshot and stores them under today's date.",
            "Midday: somebody edits the transform, adding a column.",
            "Afternoon: a run asks for features, the key is still today's date, and the cache hits.",
            "The afternoon run trains on features built by yesterday's transform while the repository says otherwise. Nothing fails, and the run record points at a commit that did not produce those bytes.",
          ],
          answer:
            "Build, edit the transform, rebuild on the same date: the second run gets stale features",
        },
        {
          ask: "A new snapshot lands each morning and the transform is edited twice during one week. Over seven days, how many distinct cache keys appear, assuming one run per day?",
          hint: "Each day contributes one key. Count the distinct pairs, not the distinct snapshots.",
          solution: [
            "Each of the seven days has its own snapshot digest, so no two days share a snapshot.",
            "The key is the pair, so two runs can only collide if both parts match.",
            "No two days match on the snapshot, so all seven keys are distinct: 7 keys, 7 builds.",
            "The transform edits change nothing here, which is the honest answer: a daily snapshot defeats this cache. The cache pays off across runs that share a snapshot, which is what a sweep does.",
          ],
          answer: "Seven, so seven builds; a fresh snapshot each day means the cache never hits",
        },
        {
          ask: "Somebody suggests keying the cache on the transform digest alone, arguing that the snapshot hardly ever changes. What breaks, and when would nobody notice?",
          hint: "A cache bug that fires rarely is worse than one that fires always. Why?",
          solution: [
            "Features are a function of both inputs, so dropping one from the key means two different inputs share one entry.",
            "The first run with a new snapshot and an unchanged transform hits the cache and trains on the previous snapshot's features.",
            "Nobody notices while the snapshot really is unchanged, which is most of the time.",
            "So the bug lies dormant and fires exactly on the day somebody refreshes the data and expects the model to improve. The key must cover every input the output depends on.",
          ],
          answer:
            "A new snapshot hits a stale entry; it stays invisible until the day the data is refreshed",
        },
      ],
    },
    {
      concept: "Resume, do not restart",
      worked: {
        ask: "A <strong>12</strong>-hour training run checkpoints every <strong>2</strong> hours and dies at hour <strong>9</strong>. How much work is lost, and what is the total wall clock if it resumes immediately? If the weights are <strong>13 GB</strong> and the optimiser state is twice that, how large is each checkpoint?",
        solution: [
          "Checkpoints land at hours 2, 4, 6 and 8, so the last good one is at hour 8.",
          "Work lost: 9 - 8 = 1 hour.",
          "From hour 8 there are 12 - 8 = 4 hours of training left.",
          "Total wall clock: 9 + 4 = 13 hours, against 12 if nothing had gone wrong.",
          "The checkpoint holds the weights and the optimiser state: 13 x 2 = 26 for the optimiser, and 13 + 26 = 39 GB in all.",
        ],
        answer: "1 hour lost, 13 hours total, 39 GB per checkpoint",
      },
      practice: [
        {
          ask: "Same 12-hour run, but checkpoints every <strong>3</strong> hours, and it dies at hour <strong>11</strong>. Work lost, and total wall clock?",
          hint: "Write out where the checkpoints land before you subtract.",
          solution: [
            "Checkpoints at 3, 6 and 9, so the last good one is at hour 9.",
            "Lost: 11 - 9 = 2 hours.",
            "Remaining from hour 9: 12 - 9 = 3 hours.",
            "Total: 11 + 3 = 14 hours.",
          ],
          answer: "2 hours lost, 14 hours total",
        },
        {
          ask: "Writing a checkpoint costs <strong>4</strong> minutes. For a 12-hour run, compare checkpointing every <strong>30</strong> minutes with every <strong>3</strong> hours: total minutes spent writing, and the worst case for work lost.",
          hint: "Two numbers for each option: how many writes, and how far back the worst crash throws you.",
          solution: [
            "Every 30 minutes: 12 x 2 = 24 writes, costing 24 x 4 = 96 minutes. The worst crash lands just before a write, losing 30 minutes.",
            "Every 3 hours: 12 / 3 = 4 writes, costing 4 x 4 = 16 minutes. The worst crash loses 3 hours, which is 180 minutes.",
            "The frequent option costs 96 - 16 = 80 minutes more, every run, whether or not anything goes wrong.",
            "It saves 180 - 30 = 150 minutes, but only on the runs that crash. The interval is a bet on how often this job dies.",
          ],
          answer: "96 minutes against 16; worst-case loss 30 minutes against 180",
        },
        {
          ask: "A model has <strong>7 GB</strong> of weights and an optimiser state three times that. How large is a checkpoint, and how many times larger is it than the file you would ship to a serving replica?",
          hint: "Serving does not train, so ask which part of the checkpoint it needs.",
          solution: [
            "Optimiser state: 7 x 3 = 21 GB.",
            "Checkpoint: 7 + 21 = 28 GB.",
            "Serving needs the weights only, so the file it ships is 7 GB.",
            "28 / 7 = 4, so the training checkpoint is four times the artefact you deploy. That gap is why checkpoints live in the pipeline's storage and not in the model registry.",
          ],
          answer: "28 GB, four times the 7 GB served",
        },
      ],
    },
    {
      concept: "The bug with no stack trace",
      worked: {
        ask: "A pipeline computes the mean and spread of every column over the whole dataset, scales every row by them, then splits into train and validation. It scores <strong>94</strong>. Rebuilt the other way round it scores <strong>89</strong>. Which number is real, and what exactly did the first pipeline do wrong?",
        solution: [
          "Write down the order of the two stages, because that is the whole bug.",
          "First pipeline: compute statistics over everything, then split. So the mean used to scale the training rows was computed partly from the validation rows.",
          "The model therefore saw a trace of the validation set before it was tested on it, in the scaling constants.",
          "94 is a measurement of the model plus that trace. 89 is a measurement of the model.",
          "So 89 is real, and the first pipeline overstated by 94 - 89 = 5 points.",
          "Nothing failed, no exception, no shape error. The only symptom is a model that underperforms in production by roughly the amount it cheated.",
        ],
        answer: "89; the scaling statistics were fitted on the validation rows as well",
      },
      practice: [
        {
          ask: "Rows are deduplicated after the split rather than before, and some duplicates land on both sides. Is this the same class of bug? What does the validation score become a measurement of?",
          hint: "Ask what the model has already seen, by the time it is tested on a given row.",
          solution: [
            "It is the same class: information crossing the split in the wrong direction.",
            "A duplicate row appearing on both sides means the model was trained on the exact row it is then tested on.",
            "For those rows the score measures memory, not generalisation, so the overall score is inflated by however large that share is.",
            "The fix is the same shape as before: deduplicate first, then split, so the split is the last word on which rows are which.",
          ],
          answer:
            "Yes; the score becomes part memorisation, inflated by the share of duplicated rows",
        },
        {
          ask: "A model predicts whether a customer will churn next month. Someone adds a feature called <strong>cancellation_reason</strong>, and validation accuracy jumps to <strong>99</strong>. What has gone wrong, and why is the split not to blame this time?",
          hint: "Look at when, in real time, each feature becomes known.",
          solution: [
            "A cancellation reason is recorded after the customer cancels, so it exists only for rows where the answer is already yes.",
            "At prediction time, next month has not happened, so the column would be empty for every live request.",
            "The split is innocent: train and validation were kept apart properly. The leak is across time, not across the split.",
            "The check is to ask of each feature when its value becomes known, and to drop anything not available at the moment the prediction is made.",
          ],
          answer:
            "The feature is only known after the outcome; it leaks from the future, not across the split",
        },
        {
          ask: "The pipeline is green, the metric is up, and the model does worse in production. Name three checks you would run before accepting the metric, in the order you would run them.",
          hint: "Order them by cost. The cheapest check that could explain everything goes first.",
          solution: [
            "First, read the stage order: is every statistic fitted after the split and on the training side only? This is free and explains most cases.",
            "Second, ask of each feature when its value becomes known, and drop anything that is only knowable after the outcome.",
            "Third, run the serving transform and the batch transform over the same rows and assert the outputs match, since a model scored on one set of features and served on another will do exactly this.",
            "Only then start suspecting the model. The green pipeline is not evidence: none of these three raises an error.",
          ],
          answer: "Stage order, feature availability in time, then batch against serving transform",
        },
      ],
    },
    {
      concept: "One transform, two callers",
      worked: {
        ask: "Training features are built by a batch job in one language and the serving path recomputes them in another. Both were written from the same specification. What is the test that is worth more than the unit tests around them, and what should it assert?",
        solution: [
          "Two implementations of one specification agree on the day they are written and drift from then on, because only one of them gets edited at a time.",
          "A unit test on each side checks each against the author's reading of the spec, so two consistent misreadings pass both.",
          "The test that matters runs the same input rows through both paths and asserts the outputs match, value for value.",
          "It must run on real rows rather than invented ones, because the disagreements show up on missing values, on rare categories and at the edges of ranges, which is exactly what invented rows lack.",
          "Best of all is to delete one implementation, so the two callers share one module and there is nothing left to drift.",
        ],
        answer:
          "Run both paths over the same real rows and assert identical outputs, value for value",
      },
      practice: [
        {
          ask: "The batch job fills a missing value with the column mean over the snapshot. The serving path fills it with zero. The model scored <strong>89</strong> in evaluation. What happens in production, and on which requests?",
          hint: "The two paths agree on every row where nothing is missing. Who is left?",
          solution: [
            "Requests with no missing values are handled identically, so most traffic looks fine.",
            "Requests with a missing value arrive at the model carrying a zero where training always had a mean.",
            "If the column's mean is far from zero, the model reads that as an extreme value rather than as an absent one.",
            "So the failure is confined to a subset of traffic and does not move the overall error rate much, which is why it survives: the aggregate metric is dominated by the rows that work.",
          ],
          answer:
            "Wrong answers only on requests with a missing value, hidden inside a healthy average",
        },
        {
          ask: "A feature is the number of orders a customer placed in the last 30 days. The batch job computes it as of the snapshot date; the serving path computes it as of now. Both are correct. Why is the model still worse in production?",
          hint: "Correct against what? Compare the two definitions of <em>now</em>.",
          solution: [
            "The batch value is counted up to the snapshot date, so for a row dated three weeks before the snapshot it includes orders the customer had not yet placed at the time the prediction would have been made.",
            "The serving value can only count orders that exist now, which is the honest window.",
            "So training saw a feature computed with a little of the future in it, and serving sees one without.",
            "Both implementations are correct and the two definitions differ, which is why asserting that the outputs match would catch it: run both over the same row with the same reference time and they do not agree.",
          ],
          answer:
            "The two use different reference times, so training saw a feature serving cannot reproduce",
        },
      ],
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
  practice: [
    {
      concept: "Prefill and decode on the clock",
      worked: {
        ask: "A request has a prompt that takes <strong>600 ms</strong> to prefill, and the answer is <strong>240</strong> tokens at <strong>10 ms</strong> each. What is the time to the first token, the total time, and the decode rate in tokens per second? If a faster chip halves prefill and leaves decode alone, what fraction of the total does it save?",
        solution: [
          "Prefill runs once over the whole prompt, and the first token appears when it finishes: 600 ms to first token.",
          "Decode runs once per token after that: 10 x 240 = 2400 ms.",
          "Total: 600 + 2400 = 3000 ms.",
          "Decode rate: there are 1000 ms in a second, so 1000 / 10 = 100 tokens per second.",
          "Halving prefill: 600 / 2 = 300, so the total becomes 300 + 2400 = 2700 ms.",
          "Saved: 300 / 3000 = 0.1, one tenth. The chip was twice as fast at the part that was a fifth of the work.",
        ],
        answer: "600 ms to first token, 3000 ms total, 100 tokens per second; a tenth saved",
      },
      practice: [
        {
          ask: "A longer prompt: prefill <strong>1200 ms</strong>, then <strong>300</strong> tokens at <strong>8 ms</strong> each. Time to first token and total time?",
          hint: "The two stages are separate clocks. Add them at the end.",
          solution: [
            "Time to first token is the prefill: 1200 ms.",
            "Decode: 8 x 300 = 2400 ms.",
            "Total: 1200 + 2400 = 3600 ms.",
          ],
          answer: "1200 ms to first token, 3600 ms total",
        },
        {
          ask: "On that same request, which is worth more: halving prefill, or shaving <strong>2 ms</strong> off each decode step? Does your answer hold if the answer runs to 600 tokens instead of 300?",
          hint: "Turn each option into milliseconds saved before comparing. One of them depends on the output length and the other does not.",
          solution: [
            "Halving prefill saves 1200 / 2 = 600 ms, and that figure does not depend on how long the answer is.",
            "Two milliseconds off each of 300 steps saves 2 x 300 = 600 ms, so at 300 tokens the two are exactly equal.",
            "At 600 tokens the decode saving becomes 2 x 600 = 1200 ms, while the prefill saving is still 600 ms.",
            "So the answer flips with output length. Prefill is paid once; decode is paid per token, and anything paid per token wins on long answers.",
          ],
          answer: "Equal at 300 tokens; the decode saving wins at 600",
        },
        {
          ask: "A chat interface streams tokens as they are produced. Which of the two numbers does a user judge in the first second, and which one do they feel for the rest of the answer? What does that mean for where you spend effort?",
          hint: "Ask what the screen is doing at each moment of the request.",
          solution: [
            "In the first second the screen is empty until prefill finishes, so the user is judging time to first token and nothing else.",
            "After that, text is arriving and the user is reading, so what they feel is the decode rate against their reading speed.",
            "A fast decode rate cannot rescue a slow first token, because the user has already decided the thing is slow.",
            "So short prompts and long answers want decode work, and long prompts with short answers want prefill work. The split of your traffic decides, not a general rule.",
          ],
          answer:
            "Time to first token in the first second, decode rate afterwards; your traffic mix decides where to spend",
        },
      ],
    },
    {
      concept: "Capacity is set by memory",
      worked: {
        ask: "A serving device has <strong>40 GB</strong>. The weights take <strong>16 GB</strong>. Each in-flight request needs <strong>0.5 GB</strong> of KV cache. How many requests can be held at once?",
        solution: [
          "The weights are resident whether one request is in flight or a hundred, so take them off the top first.",
          "What is left for KV cache: 40 - 16 = 24 GB.",
          "Each request parks one cache in that space: 24 / 0.5 = 48.",
          "So 48 is the admission limit. Past it the right behaviour is to queue or refuse, because there is no 49th space to park in.",
        ],
        answer: "48 concurrent requests",
      },
      practice: [
        {
          ask: "Same device, same weights, but the context length doubles so each request now needs <strong>1 GB</strong>. How many fit?",
          hint: "Only one of the three numbers changed. Which part of the calculation does it touch?",
          solution: [
            "The weights are unchanged, so the space left is still 40 - 16 = 24 GB.",
            "24 / 1 = 24.",
            "Doubling the context halved the concurrency, and the weights had nothing to do with it.",
          ],
          answer: "24 concurrent requests",
        },
        {
          ask: "You must hold <strong>60</strong> requests at once on the same 40 GB device with 16 GB of weights. What is the largest KV cache per request you can afford?",
          hint: "You know the total and the count. The division runs the other way.",
          solution: [
            "Space for caches: 40 - 16 = 24 GB.",
            "Share it between 60: 24 / 60 = 0.4 GB each.",
            "That is the budget, and it is a design constraint, not a wish: it sets the maximum context length you can offer, or the precision the cache is stored in.",
          ],
          answer: "0.4 GB per request",
        },
        {
          ask: "A second model, also <strong>16 GB</strong>, is loaded onto the same device to serve another task, and KV caches stay at 0.5 GB. How many requests can the device hold in total now?",
          hint: "The second model is resident too. Work out the space left before dividing.",
          solution: [
            "Both sets of weights are resident: 16 + 16 = 32 GB gone.",
            "Left: 40 - 32 = 8 GB.",
            "8 / 0.5 = 16 requests, shared between the two models.",
            "The device went from 48 to 16: 48 - 16 = 32 fewer. Weights are charged in full and the remainder is what gets squeezed, which is why co-locating two models on one device costs far more than half the capacity each.",
          ],
          answer: "16 in total, down from 48",
        },
      ],
    },
    {
      concept: "Cold start is minutes",
      worked: {
        ask: "A new replica must pull <strong>30 GB</strong> of weights before it can do anything. Suppose storage delivers <strong>100 MB</strong> per second. How long is the pull?",
        solution: [
          "Put both numbers in the same unit. 30 GB is 30000 MB.",
          "Time: 30000 / 100 = 300 seconds.",
          "300 / 60 = 5 minutes, and that is the pull alone, before loading to the device and warming up.",
        ],
        answer: "300 seconds, five minutes",
      },
      practice: [
        {
          ask: "The same 30 GB from faster storage delivering <strong>500 MB</strong> per second. How long?",
          hint: "Same two steps: one unit, one division.",
          solution: ["30000 / 500 = 60 seconds.", "One minute, down from five."],
          answer: "60 seconds",
        },
        {
          ask: "The model is quantized to int8, halving the weights to <strong>15 GB</strong>, and storage is back to <strong>100 MB</strong> per second. How long is the pull, and what else does that change about a cold start?",
          hint: "Halving the bytes halves two different things on this path, not one.",
          solution: [
            "15 GB is 15000 MB, so 15000 / 100 = 150 seconds, which is 2.5 minutes.",
            "The same halving applies to moving the weights from host memory onto the device, because that is also a byte-moving step.",
            "The warm-up pass is unchanged: it compiles kernels and does not depend much on how the weights are stored.",
            "So quantization shortens a cold start substantially, which matters because a scale-out event is a cold start on every new replica at once.",
          ],
          answer: "150 seconds; it shortens the load to device as well, but not the warm-up",
        },
        {
          ask: "Traffic doubles over <strong>90</strong> seconds. The autoscaler is set to add replicas when average utilisation crosses a threshold, and a replica takes six minutes to become ready. What happens, and what would you change?",
          hint: "Line up the two clocks: when the signal arrives, and when the help arrives.",
          solution: [
            "The surge is complete in 90 seconds. The utilisation average needs its own window before it even crosses the threshold, so the decision is made after the surge has already landed.",
            "The replica then takes six minutes, which is 6 x 60 = 360 seconds, to become ready. Help arrives roughly four times later than the event it was answering.",
            "By then the surge has either passed, in which case you have paid for capacity you no longer need, or it has not, in which case requests have been queueing for minutes.",
            "Two changes: scale on queue depth, which rises the instant the surge starts rather than after an averaging window, and keep warm headroom so the first part of any surge is absorbed by capacity that is already running.",
          ],
          answer:
            "The replica arrives long after the surge; scale on queue depth and keep warm headroom",
        },
      ],
    },
    {
      concept: "Utilisation lies",
      worked: {
        ask: "A dashboard reports GPU utilisation at <strong>92</strong> percent. The server is decoding one request at a time and producing a handful of tokens per second. Is the device busy? What would you look at instead?",
        solution: [
          "The utilisation figure means a kernel was resident on the device during the sample, not that the arithmetic units were doing work.",
          "A decode step at batch size one reads every weight out of memory and does one multiply with each. The device is occupied for almost all of that time and computing for almost none of it.",
          "So 92 percent occupied and a few percent of the arithmetic used are both true at once, and the dashboard is reporting the first.",
          "The numbers that answer the question are: how many sequences are in flight, how deep the queue is, how much memory is in use, and tokens per second.",
          "The useful reading of a high utilisation figure with a low token rate is not that the device is full. It is that the batch is too small.",
        ],
        answer:
          "No: it is occupied, not busy; read in-flight sequences, queue depth, memory and tokens per second",
      },
      practice: [
        {
          ask: "Utilisation <strong>95</strong> percent, queue depth <strong>0</strong>, tokens per second steady, p95 latency comfortably inside the SLO. Do you add a replica?",
          hint: "Find the one number here that says whether anybody is waiting.",
          solution: [
            "Queue depth is zero, so no request is waiting for a slot.",
            "Latency is inside the SLO, so no request is being served too slowly.",
            "Nothing is wrong, and utilisation is not a complaint. It is a description of how occupied the hardware is, which is what you are paying for.",
            "Adding a replica here buys nothing and costs money.",
          ],
          answer: "No: nothing is queueing and nothing is slow",
        },
        {
          ask: "Utilisation <strong>60</strong> percent, queue depth rising, p95 climbing. Do you add a replica, and what is the limit you have actually hit?",
          hint: "Requests are waiting while the compute figure says there is room. What other resource could be full?",
          solution: [
            "Requests are queueing, so capacity is exhausted by some measure.",
            "It is not the arithmetic, because utilisation has headroom.",
            "The resource that runs out first on a serving tier is memory: every in-flight request holds a KV cache, and when there is no space for another the admission limit refuses it regardless of how idle the chip is.",
            "So yes, add a replica, and expect the new one to fill to the same in-flight count. Memory, not compute, is what you are buying.",
          ],
          answer: "Yes; the limit is KV cache memory, not compute",
        },
        {
          ask: "Under memory pressure a server evicts a request that is halfway through generating. What does recovery cost, and why can the request not simply be moved to another replica?",
          hint: "Ask what the server would have to send along with the request.",
          solution: [
            "The KV cache is the working notes for every token so far, and evicting the request throws them away.",
            "Recovery means running prefill again over the whole prompt plus everything generated so far, so the user pays the first-token wait a second time, mid-answer.",
            "Moving it elsewhere would mean shipping hundreds of megabytes of cache across the network, which costs more than recomputing it.",
            "This is why a model server is not a stateless web service: the state is large, it is per request, and it cannot be handed over cheaply. The right response to pressure is to refuse new work, not to disturb work in progress.",
          ],
          answer:
            "A full prefill again; the state is too large to move, so shed at admission instead",
        },
      ],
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
  practice: [
    {
      concept: "Throughput from one decode step",
      worked: {
        ask: "One decode step over a batch of <strong>8</strong> takes <strong>40 ms</strong>. Each step produces one token for each sequence in the batch. What is the throughput in tokens per second? Now double the batch to <strong>16</strong>, which makes the step take <strong>50 ms</strong>. Recompute both the throughput and the time each request waits per token.",
        solution: [
          "A step at batch 8 produces 8 tokens and takes 0.04 seconds.",
          "Throughput: 8 / 0.04 = 200 tokens per second.",
          "Latency per token is the length of the step, because every request in the batch waits for the whole step: 40 ms.",
          "At batch 16 the step produces 16 tokens in 0.05 seconds: 16 / 0.05 = 320 tokens per second.",
          "Latency per token is now the new step: 50 ms.",
          "Throughput rose by 320 / 200 = 1.6 times. Latency rose by 50 / 40 = 1.25 times. Both went up, which is the whole trade.",
        ],
        answer: "200 then 320 tokens per second; 40 ms then 50 ms per token",
      },
      practice: [
        {
          ask: "Batch <strong>32</strong>, step <strong>80 ms</strong>. Throughput, and latency per token?",
          hint: "Put the step time in seconds before dividing.",
          solution: [
            "80 ms is 0.08 seconds.",
            "32 / 0.08 = 400 tokens per second.",
            "Every request waits one whole step per token: 80 ms.",
          ],
          answer: "400 tokens per second, 80 ms per token",
        },
        {
          ask: "Batch <strong>64</strong>, step <strong>200 ms</strong>. Throughput? Compare it with batch 32 and say what has happened.",
          hint: "Compute it the same way, then put the two numbers side by side before interpreting.",
          solution: [
            "200 ms is 0.2 seconds, so 64 / 0.2 = 320 tokens per second.",
            "Batch 32 gave 400, so throughput has gone <em>down</em>: 400 - 320 = 80 tokens per second lost.",
            "Doubling the batch from 32 to 64 made the step 200 / 80 = 2.5 times longer, more than the 2 times more work it carries.",
            "That is past the point where reading memory was the limit. The arithmetic units are saturated, so the extra sequences queue inside the step and buy nothing. Latency has risen from 80 ms to 200 ms for no gain at all.",
          ],
          answer:
            "320 tokens per second, worse than batch 32, and at two and a half times the latency",
        },
        {
          ask: "You need <strong>300</strong> tokens per second and you are running at batch <strong>24</strong>. What is the longest a decode step may take?",
          hint: "You know the tokens per step and the tokens per second. The unknown is the time.",
          solution: [
            "One step gives 24 tokens, and you want 300 tokens in a second.",
            "Steps needed per second: 300 / 24 = 12.5.",
            "So each step may take 1 / 12.5 = 0.08 seconds, which is 80 ms.",
            "Equivalently, 24 / 300 = 0.08 straight away.",
          ],
          answer: "80 ms",
        },
      ],
    },
    {
      concept: "The median and the p95",
      worked: {
        ask: "Twenty requests, already sorted, took <strong>38, 40, 41, 42, 44, 45, 46, 47, 48, 50, 52, 53, 55, 57, 60, 64, 70, 82, 96, 210</strong> ms. Find the mean, the median and the p95. Which one would you write into an SLO?",
        solution: [
          "Mean: add them all. 38 + 40 + 41 + 42 + 44 + 45 + 46 + 47 + 48 + 50 = 441 for the first ten.",
          "52 + 53 + 55 + 57 + 60 + 64 + 70 + 82 + 96 + 210 = 799 for the second ten.",
          "441 + 799 = 1240, and 1240 / 20 = 62 ms.",
          "Median: with twenty values there is no middle one, so average the tenth and eleventh: (50 + 52) / 2 = 51 ms.",
          "p95: five percent of the measurements sit above it. 0.05 x 20 = 1, so exactly one is above, which makes the p95 the nineteenth value: 96 ms.",
          "The mean, 62 ms, is a number almost nobody experienced: it is pulled up by the 210 and still sits below two thirds of the slow half.",
          "Put the p95 in the SLO. It is a promise about a real request, and it is the one a tail makes harder to keep.",
        ],
        answer: "Mean 62 ms, median 51 ms, p95 96 ms; the p95 goes in the SLO",
      },
      practice: [
        {
          ask: "Another twenty, sorted: <strong>30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 48, 52, 180</strong> ms. Find the median and the p95. Then suppose the last request had taken <strong>1800</strong> ms instead of 180. Which of the three summaries move?",
          hint: "For the second part you do not need to re-sort anything. Ask of each summary whether it depends on the size of the largest value or only on its position.",
          solution: [
            "Median: the tenth is 39 and the eleventh is 40, so (39 + 40) / 2 = 39.5 ms.",
            "p95: the nineteenth value, which is 52 ms.",
            "Mean: the first seventeen run 30 to 46 and sum to 646; 646 + 48 + 52 + 180 = 926, and 926 / 20 = 46.3 ms.",
            "Now replace 180 with 1800. It is still the largest, so it is still in twentieth place and the sorted positions of everything else are unchanged.",
            "Median and p95 both read off positions, so both are unchanged: still 39.5 and 52.",
            "The mean reads off values: 926 - 180 = 746, then 746 + 1800 = 2546, and 2546 / 20 = 127.3 ms.",
            "One request made the mean nearly three times worse and left the median and the p95 exactly where they were. That is the case for percentiles, and also the warning that the p95 is hiding something: watch the maximum too.",
          ],
          answer: "Median 39.5 ms, p95 52 ms, both unchanged; the mean moves from 46.3 to 127.3 ms",
        },
        {
          ask: "Your SLO is p95 under <strong>120 ms</strong>, and the twenty measurements in the worked example are the week's traffic. Are you meeting it? Is everyone happy?",
          hint: "The SLO asks one question. Satisfaction asks another. Answer them separately.",
          solution: [
            "The p95 is 96 ms and the SLO is 120 ms, so 96 is under the line and the SLO is met.",
            "A p95 of 96 ms means one request in twenty took longer than that, by construction, so the promise was always that some requests are slower.",
            "One of these took 210 ms, which is 210 - 96 = 114 ms beyond the p95 and nearly twice the SLO.",
            "So the SLO is met and the slowest user waited almost twice the number you promised. Both statements are true, and an SLO on the p95 alone never claimed otherwise.",
          ],
          answer: "Yes, 96 is under 120; and one request still took 210 ms",
        },
        {
          ask: "One more request arrives and takes <strong>300 ms</strong>, giving twenty-one measurements. Which one is the p95 now, and how far has it moved?",
          hint: "Work out how many measurements have to sit above the p95 when there are twenty-one of them, then count down from the top.",
          solution: [
            "Five percent of twenty-one: 0.05 x 21 = 1.05, so one measurement sits above the p95 and the p95 is the twentieth of twenty-one.",
            "The new value is the largest, so it takes twenty-first place and everything else keeps its position.",
            "The twentieth value is 210 ms, so the p95 is now 210.",
            "It has moved by 210 - 96 = 114 ms on the strength of a single request.",
            "With only twenty or so measurements, a p95 is one or two requests wide. That is why a percentile over a small window is noise, and why these are read over thousands.",
          ],
          answer: "210 ms, a jump of 114 ms caused by one request",
        },
      ],
    },
    {
      concept: "The SLO draws the line",
      worked: {
        ask: "Four batch sizes on one service. Batch <strong>1</strong>: p95 <strong>38 ms</strong>, throughput <strong>1</strong>. Batch <strong>4</strong>: <strong>52 ms</strong>, <strong>3.6</strong>. Batch <strong>16</strong>: <strong>96 ms</strong>, <strong>10</strong>. Batch <strong>64</strong>: <strong>210 ms</strong>, <strong>14.5</strong>. The SLO is p95 under <strong>120 ms</strong>. Which batch sizes may you use, and which do you pick?",
        figure: {
          kind: "bars",
          yLabel: "p95 latency, ms (example service)",
          rule: { at: 120, label: "p95 SLO" },
          bars: [
            { label: "batch 1", value: 38 },
            { label: "batch 4", value: 52 },
            { label: "batch 16", value: 96, role: "good" },
            { label: "batch 64", value: 210, muted: true, role: "bad" },
          ],
        },
        solution: [
          "Take the SLO first, because it decides what is on the menu before throughput gets a vote.",
          "38, 52 and 96 are all under 120. 210 is not, so batch 64 is unavailable whatever it does for throughput.",
          "Among the three that are allowed, throughput is 1, 3.6 and 10, and larger is better.",
          "So pick batch 16: it is the largest batch still under the line.",
          "The rule generalises: the SLO sets a ceiling on batch size, and you run at the ceiling.",
        ],
        answer: "Batches 1, 4 and 16 are allowed; run batch 16",
      },
      practice: [
        {
          ask: "The SLO is tightened to p95 under <strong>60 ms</strong>. Which batch sizes survive, which do you pick, and what fraction of the batch-16 throughput do you keep?",
          hint: "Redraw the line, read off the survivors, then compare the two throughput figures.",
          solution: [
            "Under 60: batch 1 at 38 and batch 4 at 52. Batch 16 at 96 is now out.",
            "Of those, batch 4 is the larger, so you run batch 4 at a throughput of 3.6.",
            "You had 10 at batch 16: 3.6 / 10 = 0.36.",
            "Just over a third of the throughput, for a 60 ms promise instead of a 120 ms one. That is the price of the tighter SLO, and it is paid in servers.",
          ],
          answer: "Batches 1 and 4; run batch 4 and keep 0.36 of the throughput",
        },
        {
          ask: "Going from batch <strong>16</strong> to batch <strong>64</strong> is four times the batch. What does it buy in throughput, and what does it cost in p95?",
          hint: "Four times the batch does not mean four times anything else. Work out each change on its own.",
          solution: [
            "Throughput: 14.5 - 10 = 4.5 more, and 4.5 / 10 = 0.45, so 45 percent more.",
            "p95: 210 - 96 = 114 ms more, which is more than double the wait.",
            "So four times the batch bought less than half as much again in throughput and more than doubled the latency.",
            "This is the right of the knee. The throughput curve has flattened and the latency line has not, so everything from here on is waiting bought for very little.",
          ],
          answer: "45 percent more throughput for 114 ms more p95",
        },
        {
          ask: "Someone proposes raising the SLO to <strong>250 ms</strong> so that batch 64 becomes legal and the fleet can be smaller. Is this a technical decision? Who pays?",
          hint: "Nothing about the server changes under this proposal. Something else does.",
          solution: [
            "The measurements do not move: batch 64 still has a p95 of 210 ms. Only the promise moves.",
            "The fleet does get smaller, because 14.5 against 10 is 1.45 times the throughput per server, so the saving is real.",
            "The cost lands on users, who wait 210 - 96 = 114 ms longer at the p95, and on anything downstream that has its own timeout budget.",
            "So it is a product decision wearing a technical hat. The honest way to put it is: we would like to spend 114 ms of your time to save this much money, and here is who decides.",
          ],
          answer:
            "Not technical: it trades 114 ms of user latency for fleet cost, so the product owns it",
        },
      ],
    },
    {
      concept: "Idle slots and continuous batching",
      worked: {
        ask: "Four sequences share a fixed batch and generate <strong>20, 40, 60</strong> and <strong>80</strong> tokens. The batch runs until the last one finishes. How many slot-steps does the device spend, how many are useful work, and what share is wasted?",
        solution: [
          "The batch ends when the longest sequence ends, which is at step 80.",
          "Four slots are held open for all 80 steps: 4 x 80 = 320 slot-steps spent.",
          "Useful work is one slot-step per token generated: 20 + 40 + 60 + 80 = 200.",
          "Wasted: 320 - 200 = 120 slot-steps, sitting idle because their sequence had already finished.",
          "Share used: 200 / 320 = 0.625, so a little under two thirds.",
          "Nothing here is a hardware problem. The device was full the whole time; three quarters of the slots in it were empty at the end.",
        ],
        answer: "320 spent, 200 useful, 120 wasted; 0.625 of the device used",
      },
      practice: [
        {
          ask: "The six sequences from the lesson generate <strong>40, 120, 35, 600, 60</strong> and <strong>90</strong> tokens in one fixed batch. Slot-steps spent, useful, wasted, and the share used?",
          hint: "One sequence decides the length of the batch. Find it first.",
          solution: [
            "The longest is 600, so the batch runs 600 steps with 6 slots held: 6 x 600 = 3600 slot-steps.",
            "Useful: 40 + 120 + 35 + 600 + 60 + 90 = 945.",
            "Wasted: 3600 - 945 = 2655.",
            "Share used: 945 / 3600 = 0.2625, close to a quarter.",
            "One long sequence among five short ones leaves three quarters of the device doing nothing, and the wider the spread of output lengths the worse it gets.",
          ],
          answer: "3600 spent, 945 useful, 2655 wasted; 0.2625 of the device used",
        },
        {
          ask: "Go back to the four sequences of <strong>20, 40, 60, 80</strong>. Now a slot is handed to a waiting request at the step it falls free, and there is an endless queue of requests each needing <strong>20</strong> tokens. How many extra requests finish inside the same 80 steps?",
          hint: "Take each slot in turn, work out when it first falls free and how many steps are left after that.",
          solution: [
            "The first slot frees at step 20, leaving 80 - 20 = 60 steps. At 20 tokens each that is 60 / 20 = 3 requests, run back to back.",
            "The second frees at step 40, leaving 80 - 40 = 40 steps: 40 / 20 = 2 requests.",
            "The third frees at step 60, leaving 80 - 60 = 20 steps: 20 / 20 = 1 request.",
            "The fourth slot is the 80-token sequence and never frees before the end.",
            "Extra requests finished: 3 + 2 + 1 = 6.",
            "Useful slot-steps are now 200 + 6 x 20 = 320, which is every slot-step the device spent. The waste went to zero without a single step getting faster.",
          ],
          answer: "Six, and the device goes from 0.625 used to fully used",
        },
        {
          ask: "Does continuous batching make a decode step faster? If not, where does the win come from, and what does it do to latency for a request that is already running?",
          hint: "Compare what the device is doing per step before and after, not how long a step takes.",
          solution: [
            "A step is the same arithmetic over the same weights, so no, a step is not faster.",
            "The win is that the batch the device actually sees stays near its maximum instead of draining as sequences finish.",
            "So the same hardware gets through more requests per second, at a step length that has not changed.",
            "For a request already running, latency per token is the step length, and the step stays full rather than draining, so its per-token wait stays at the full-batch figure rather than improving towards the end. That is the trade: no slot is idle, and no request gets the windfall of a half-empty batch.",
          ],
          answer: "No; it removes idle slots, raising the effective batch at the same step length",
        },
      ],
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
  practice: [
    {
      concept: "Which drift is this?",
      worked: {
        ask: "At training, <strong>42</strong> percent of queries were short and <strong>5</strong> percent were very long. Today it is <strong>18</strong> percent and <strong>21</strong> percent. Is this data drift or concept drift, what does it predict, and what would you check first?",
        solution: [
          "Ask the dividing question: have the inputs changed, or has the right answer for an unchanged input changed?",
          "Here the inputs have moved. Short queries fell by 42 - 18 = 24 points and very long ones are now 21 / 5 = 4.2 times their old share.",
          "That is data drift. The relationship the model learned may be perfectly sound; it is being applied to a population it saw very little of.",
          "What it predicts is uneven damage: accuracy on short queries probably holds, and accuracy on very long ones was always weak and now matters four times as much.",
          "So check accuracy per length bucket rather than overall. The headline number is an average weighted by today's traffic, and it hides exactly the bucket that grew.",
        ],
        answer: "Data drift; check accuracy broken out by query length, not the overall figure",
      },
      practice: [
        {
          ask: "A fraud model's inputs look exactly as they always did: same amounts, same merchants, same times of day. Recall has fallen steadily for three months. Which drift is this, and which monitor would have seen it coming?",
          hint: "Run the dividing question. Then ask what that answer implies about input-side alarms.",
          solution: [
            "The inputs have not moved, so this is not data drift.",
            "The same input now has a different right answer: patterns that were honest are now fraud, because the people committing it adapted to the rules that caught them. That is concept drift.",
            "No input-side monitor can see it. Distribution distance, feature ranges, null rates: all of them are comparing the one thing that did not change.",
            "Only labelled outcomes see it, so the monitor that would have caught it is the weekly labelled sample, and it is a lagging one. Output-side signals such as a falling alert rate are a hint, not a measurement.",
          ],
          answer: "Concept drift; only labelled outcomes catch it, and input-side alarms cannot",
        },
        {
          ask: "A large customer is onboarded and sends a third of all traffic, in a language the training set barely contained. Which drift, and does the model being accurate on the rest of the traffic make this better or worse to detect?",
          hint: "Think about what a single overall accuracy number does to a group that is a third of the traffic and much worse served.",
          solution: [
            "The inputs changed and the relationship did not, so this is data drift.",
            "Detection is harder than it looks. The overall number mixes two populations: two thirds served well and one third served badly.",
            "Say the model scores 90 on the old traffic and 60 on the new. Two thirds of the traffic at 90 and one third at 60 gives (2 x 90 + 1 x 60) / 3 = 80, a drop that looks like general decay rather than one group failing.",
            "So the overall number is misleading in both directions here, and the fix is to slice the metric by the thing that changed, which the drift monitor has already named for you.",
          ],
          answer:
            "Data drift; the healthy majority hides it, so slice the metric by the new segment",
        },
        {
          ask: "A recommender is retrained every week on the clicks it generated the week before. Twelve months on, the catalogue it shows has narrowed sharply. Name the mechanism, and say which drift it resembles.",
          hint: "Ask where next week's training data came from, and what decided it.",
          solution: [
            "The model chooses what is shown, so it chooses what can be clicked, so it chooses its own next training set.",
            "Items it did not show get no clicks, which reads as no interest, which makes it show them even less next week.",
            "So the input distribution it is trained on narrows every week, which looks like data drift but is caused by the model rather than by the world.",
            "The usual drift monitor is blind here, because the live traffic and the training data drift together and the distance between them stays small. The fix is to break the loop deliberately: show a small random share of items and treat those impressions as the honest measurement.",
          ],
          answer:
            "A feedback loop; it looks like data drift but the model is causing it, and the two distributions drift together so the monitor stays quiet",
        },
      ],
    },
    {
      concept: "Everything returned 200",
      worked: {
        ask: "Error rate zero, latency flat, nothing restarted, no deploy for six weeks. Accuracy on the weekly labelled sample reads <strong>0.83</strong> against an SLO of <strong>0.85</strong>. Has something broken, and what do you check first?",
        solution: [
          "Separate the two senses of broken. Nothing is failing: every request got an answer and the answer was well formed.",
          "The system is nevertheless outside the promise it made, because 0.83 is below 0.85 and accuracy was given a number, a window and an owner precisely so that this counts.",
          "So yes, something is broken, and the only reason anyone knows is that somebody paid for a labelled sample.",
          "Check the sample itself first, because it is the cheapest thing that could be wrong: how many rows, drawn how, labelled by whom, and has any of that changed? A sample of a few hundred rows moves on its own.",
          "Then check the input distribution against training, which needs no labels and is already being recorded, to see whether this is data drift.",
          "Only then start suspecting the model, because nothing has been deployed in six weeks: whatever moved, it was not the code.",
        ],
        answer:
          "Yes, it has breached its SLO; check the sample for noise, then the input distribution, before the model",
      },
      practice: [
        {
          ask: "Support tickets about bad answers have tripled. Every dashboard is flat and there is no labelled sample of any kind. What do you do first, and what will you not be able to answer this week?",
          hint: "You have been asked whether the model got worse. Ask what evidence would settle that, and whether you hold any of it.",
          solution: [
            "First admit what is missing: with no labelled sample there is no measurement of correctness, so there is nothing to compare this week with.",
            "The first move is not an investigation, it is to start collecting: log the input beside the output for every request, from today.",
            "Without the pair you cannot re-score anything later, and a prediction without its input is unusable evidence.",
            "In parallel, pull the tickets themselves: they are labels, biased ones, but they name the inputs that went wrong and that tells you which slice to look at.",
            "What you cannot answer this week is whether the model is worse than it was in March, because nobody measured March. You can only start the clock.",
          ],
          answer:
            "Start logging inputs paired with outputs and label a sample; you cannot compare with the past because nothing was measured",
        },
        {
          ask: "Overnight the model's abstention rate goes from <strong>2</strong> percent to <strong>9</strong> percent. No deploy. Is the model broken?",
          hint: "An abstention is the model saying it is unsure. Something made it unsure. Work out what could have, given nothing in the model changed.",
          solution: [
            "The weights are the same and the code is the same, so the model is computing exactly what it computed yesterday.",
            "What changed is what it was given. Either the traffic moved, or what reaches the model moved on the way.",
            "Overnight and this sharply, the likeliest cause is upstream: a feature pipeline that started returning nulls, a schema change, a join that quietly stopped matching.",
            "So check the inputs before the model, field by field, against yesterday. Null rates and value ranges will usually point straight at it.",
            "The abstention rate did its job. It is an output-side signal that needs no labels and moved the same night the cause did.",
          ],
          answer: "No; something upstream of it changed, and the input fields will show which",
        },
        {
          ask: "A classifier's output mix moves from <strong>70/30</strong> to <strong>95/5</strong> over a week, with no deploy. Is that the model going wrong or the world changing? How would you tell them apart?",
          hint: "Both explanations fit the evidence you have. Name a piece of evidence that only one of them predicts.",
          solution: [
            "Both fit: the world really could have shifted, or something upstream could be feeding the model rows that all look like one class.",
            "Output mix alone cannot separate them, because it is measured after whatever went wrong.",
            "The input distribution can: compare this week's inputs with last week's. If they moved too, the world is the likelier story; if they are identical, the model or something between it and the request is at fault.",
            "The labelled sample settles it: if the true mix in a random sample of live traffic is also 95/5, the model is right and the world moved.",
            "Note the order. The cheap, label-free check narrows it in minutes; the expensive, lagging one confirms it.",
          ],
          answer:
            "Compare the input distribution first, then confirm against the true mix in a labelled sample",
        },
      ],
    },
    {
      concept: "Labels arrive late, or never",
      worked: {
        ask: "A credit model declines an application. The true outcome of a declined application is never observed. What does that do to next year's training set, and what does it do to the measured accuracy?",
        solution: [
          "Outcomes are only recorded for applications that were approved, because only those get the chance to repay or default.",
          "So next year's training rows are the approvals: a sample chosen by last year's model rather than by the world.",
          "The model is then fitted on the region it already said yes to, and learns very little about the boundary it drew, because nothing beyond that boundary is in the data.",
          "Measured accuracy is computed on the same censored set, so it is accuracy on the easy side of the model's own line, and it will look good.",
          "The number is real and the thing it measures is not the thing anyone wants to know. What is wanted is how the model would do on applicants it refused, and that record does not exist unless somebody creates it.",
        ],
        answer:
          "The training set becomes the model's own approvals, and accuracy measures only the side it said yes to",
      },
      practice: [
        {
          ask: "You have budget to label <strong>400</strong> rows a week. A colleague wants them drawn from the rows the model was least confident about, on the grounds that is where the errors are. What do you gain and what do you lose?",
          hint: "Ask what each sampling scheme lets you compute at the end of the week.",
          solution: [
            "You gain density of errors: low-confidence rows do contain more mistakes, so 400 of them teach the model more per label if the goal is retraining.",
            "You lose the ability to measure anything. Accuracy on a sample chosen by the model's own confidence is not accuracy on traffic, and it cannot be compared with last week unless the confidence distribution was identical.",
            "You also lose sight of the dangerous errors: the ones the model was confident about and wrong. Those never enter the sample at all.",
            "The factory inspector pulls items at random. Pull the odd-looking ones and you have measured your own suspicion.",
            "If both are wanted, run two samples with separate budgets and never mix them in one number.",
          ],
          answer:
            "Better training signal, no usable measurement, and confident errors stay invisible",
        },
        {
          ask: "The true outcome of a decision is known <strong>six</strong> months later. The model is retrained monthly. What can the monthly retrain possibly be learning from, and what is the risk?",
          hint: "Line up the two clocks: when a row is created and when its label exists.",
          solution: [
            "A row created this month has no label for six months, so this month's retrain can only use rows from six months ago and earlier.",
            "So the monthly cadence is retraining on a dataset whose newest rows are half a year old. The cadence is monthly; the freshness is not.",
            "The risk is believing the retrain tracks the present. It tracks the present as it was six months ago, which is fine if the world moves slowly and dangerous if it does not.",
            "Where it matters, teams buy a faster, noisier proxy label, such as a human review on a sample, and use the real outcome to check the proxy rather than to drive the retrain.",
          ],
          answer:
            "Only rows six months old or more; the retrain is monthly but the data is half a year stale",
        },
        {
          ask: "Name a product where the true outcome is essentially never observed, and say what you would measure instead.",
          hint: "Look for a decision where you only ever see one branch and the user has no reason to tell you about the other.",
          solution: [
            "A recommendation: you learn whether the user engaged with what was shown, and never whether they would have preferred something they were not shown.",
            "There is no outcome to label, so accuracy is not available at any price.",
            "What is available: a small randomised slice of impressions, which gives an unbiased read on items the model would not have chosen.",
            "Beside that, human-rated relevance on a sample, and long-horizon behaviour such as whether users come back, which at least is not chosen by the model.",
            "The honest position is that this is a system measured by experiment rather than by accuracy, and the monitoring has to be built that way from the start.",
          ],
          answer:
            "Recommendation: measure a randomised impression slice, rated relevance and return behaviour instead",
        },
      ],
    },
    {
      concept: "Reading the drift and accuracy charts",
      worked: {
        ask: "Distance from the training distribution reads <strong>0.03</strong> at week 1, <strong>0.05</strong> at week 6, <strong>0.11</strong> at week 12 and <strong>0.19</strong> at week 18, against an alert threshold of <strong>0.15</strong>. When did it cross, and what does the alert entitle you to say?",
        figure: {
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
        solution: [
          "Week 12 is below the line, since 0.11 is less than 0.15, and week 18 is above it, since 0.19 is more.",
          "So the crossing happened somewhere between week 12 and week 18, and with samples six weeks apart that is as precise as the data allows. Say that, rather than naming week 18.",
          "What the alert says is that live inputs no longer look like the training inputs: 0.19 against 0.03 at the start.",
          "What it does not say is that the model got worse. It needs no labels, which is why it is fast, and is why it cannot measure correctness.",
          "So it is a prompt to go and look at the labelled sample, not a reason to retrain.",
        ],
        answer: "Between week 12 and week 18; it says the inputs moved, not that accuracy fell",
      },
      practice: [
        {
          ask: "Weekly accuracy on the labelled sample reads <strong>0.91, 0.90, 0.88, 0.86, 0.83</strong> at weeks 1, 5, 9, 13 and 17, against an SLO of <strong>0.85</strong>. Which week first breached it, how far has accuracy fallen over the seventeen weeks, and why did nothing page anyone?",
          hint: "Compare each reading with the line, then compare the first with the last.",
          solution: [
            "Weeks 1, 5, 9 and 13 are all at or above 0.85. Week 13 at 0.86 is the last one inside.",
            "Week 17 at 0.83 is the first breach.",
            "The fall over the period: 0.91 - 0.83 = 0.08, eight points of accuracy.",
            "Nothing paged because an accuracy SLO has no alert unless somebody builds one. There is no error to count and no latency to watch; the number exists only because the sampling and the labelling were paid for.",
            "Note also the shape: four readings in a row moving the same way, each one small. Any single step would have looked like sample noise.",
          ],
          answer:
            "Week 17; a fall of 0.08; nothing alerted because this SLO has no alarm by default",
        },
        {
          ask: "The drift alarm fires and the weekly accuracy sample is unchanged. Do you retrain?",
          hint: "You have one signal saying the world moved and one saying the model is still right. Which question were you trying to answer?",
          solution: [
            "The two are not in conflict. The inputs moved and the model is still answering them correctly, which is possible and quite common.",
            "Retraining costs a pipeline run and introduces a new model that has to be evaluated and rolled out, all to fix a problem that has not been shown to exist.",
            "So no. Raise the sampling rate for a few weeks so that the accuracy reading is sharper, and keep watching.",
            "A drift alarm is a reason to look, never a reason to act on its own.",
          ],
          answer: "No: sample more closely and watch; drift is a prompt to look, not a verdict",
        },
        {
          ask: "Accuracy has fallen and the drift monitor never moved. What does that combination tell you, and which of the two monitors would you fix?",
          hint: "The inputs did not change and the answers got worse. There is only one kind of drift left.",
          solution: [
            "Inputs unchanged and correctness falling is the signature of concept drift: the right answer for a given input has moved.",
            "That is not a failure of the drift monitor. It is measuring input distance, and the input distance genuinely did not change.",
            "So there is nothing to fix in it, and no amount of input-side monitoring would have caught this. Adding more of it would be the wrong lesson.",
            "What this argues for is investment in the labelled sample, since it is the only thing that saw this one: more rows, more often, and sliced finely enough to show where the answers moved.",
          ],
          answer:
            "Concept drift; neither monitor is broken, and the labelled sample is the one worth investing in",
        },
      ],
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
  practice: [
    {
      concept: "What the model weighs",
      worked: {
        ask: "A model has <strong>7</strong> billion parameters. At fp32 each one takes 4 bytes, at fp16 two, at int8 one and at int4 half a byte. What do the weights weigh in each?",
        solution: [
          "Weight memory is one multiplication: the number of parameters times the bytes each one takes.",
          "Seven billion parameters at four bytes each is 7 x 4 = 28, so 28 GB.",
          "fp16: 7 x 2 = 14 GB.",
          "int8: 7 x 1 = 7 GB.",
          "int4: 7 x 0.5 = 3.5 GB.",
          "Read the four down the page: 28, 14, 7, 3.5. Each row is half the one above it, because each format uses half the bits of the one above it. That halving is the whole arithmetic of quantization.",
        ],
        answer: "28 GB, 14 GB, 7 GB, 3.5 GB",
      },
      practice: [
        {
          ask: "A <strong>13</strong> billion parameter model at int8 and at int4.",
          hint: "Same multiplication. Only the first number changed.",
          solution: [
            "int8 is one byte per parameter: 13 x 1 = 13 GB.",
            "int4 is half: 13 x 0.5 = 6.5 GB.",
          ],
          answer: "13 GB and 6.5 GB",
        },
        {
          ask: "A <strong>3</strong> billion parameter model at fp16 and at int4. How many times smaller is the int4 version?",
          hint: "Do the two multiplications, then one division.",
          solution: [
            "fp16: 3 x 2 = 6 GB.",
            "int4: 3 x 0.5 = 1.5 GB.",
            "6 / 1.5 = 4, so four times smaller.",
            "fp16 is 16 bits and int4 is 4, and 16 / 4 = 4. The ratio of the memory is the ratio of the bits, always, and never needs measuring.",
          ],
          answer: "6 GB and 1.5 GB; four times smaller",
        },
        {
          ask: "You have exactly <strong>6 GB</strong> of weight memory to spend and you intend to use int4. How many billion parameters fit?",
          hint: "You know the total and the cost of each parameter. The multiplication runs backwards.",
          solution: [
            "Each billion parameters costs 0.5 GB at int4.",
            "6 / 0.5 = 12.",
            "So 12 billion parameters, and the same 6 GB would hold only 3 billion at fp16, since 3 x 2 = 6.",
          ],
          answer: "12 billion",
        },
        {
          ask: "Someone reports that quantizing a model to int4 cut its memory by <strong>90</strong> percent from fp16. Can that be right?",
          hint: "Work out the largest cut the arithmetic allows before arguing about anything else.",
          solution: [
            "fp16 is 2 bytes a parameter and int4 is 0.5, so the new size is 0.5 / 2 = 0.25 of the old.",
            "A cut to a quarter is a cut of 1 - 0.25 = 0.75, which is 75 percent.",
            "That is the ceiling, and the scales push it slightly below. 90 percent is not reachable by changing the format alone.",
            "Either something else was removed as well, or the comparison was against fp32, where 0.5 / 4 = 0.125 and the cut is 87.5 percent. Still not 90, and worth asking about.",
          ],
          answer: "No: fp16 to int4 can cut at most 75 percent",
        },
      ],
    },
    {
      concept: "Will it fit",
      worked: {
        ask: "A card has <strong>24 GB</strong>. Which precisions of a <strong>13</strong> billion parameter model fit?",
        figure: {
          kind: "bars",
          yLabel: "weight memory, GB, 13B model",
          rule: { at: 24, label: "example card" },
          bars: [
            { label: "fp32", value: 52, muted: true, role: "bad" },
            { label: "fp16", value: 26, muted: true, role: "bad" },
            { label: "int8", value: 13, role: "good" },
            { label: "int4", value: 6.5, role: "good" },
          ],
        },
        solution: [
          "Compute all four weights first, then compare each with the budget. Do not try to do both at once.",
          "fp32: 13 x 4 = 52 GB, which is over 24.",
          "fp16: 13 x 2 = 26 GB, over 24 by 26 - 24 = 2. Two gigabytes short, and the allocator does not care how close you were.",
          "int8: 13 x 1 = 13 GB, under.",
          "int4: 13 x 0.5 = 6.5 GB, under.",
          "So int8 and int4 fit. Note that fp16 missing by 2 GB is the common case in practice, and it is why int8 gets reached for first.",
        ],
        answer: "int8 and int4 only",
      },
      practice: [
        {
          ask: "A phone leaves <strong>3 GB</strong> for your model and you will ship int4. What is the largest model, in billions of parameters, that fits?",
          hint: "Divide the budget by the cost of a billion parameters.",
          solution: [
            "At int4 a billion parameters costs 0.5 GB.",
            "3 / 0.5 = 6.",
            "So up to 6 billion. An 8B model would need 8 x 0.5 = 4 GB and is out.",
          ],
          answer: "6 billion",
        },
        {
          ask: "A <strong>7</strong> billion parameter model on the 24 GB card, at int8. How much memory is left for everything else?",
          hint: "Weights come off the top, and what is left is a different budget entirely.",
          solution: [
            "Weights at int8: 7 x 1 = 7 GB.",
            "Left: 24 - 7 = 17 GB.",
            "That 17 GB is what holds the KV caches of every in-flight request, which is to say it is the concurrency budget.",
          ],
          answer: "17 GB",
        },
        {
          ask: "Same card, same 7B model, with each request needing <strong>0.5 GB</strong> of KV cache. How many requests fit at fp16, and how many at int8? What does quantization buy here?",
          hint: "Two complete calculations, then one subtraction. Do not take a shortcut through the ratio: the weights do not scale with the requests.",
          solution: [
            "fp16 weights: 7 x 2 = 14 GB, leaving 24 - 14 = 10 GB, so 10 / 0.5 = 20 requests.",
            "int8 weights: 7 x 1 = 7 GB, leaving 24 - 7 = 17 GB, so 17 / 0.5 = 34 requests.",
            "Gain: 34 - 20 = 14 more requests on the same card.",
            "Halving the weights did not halve anything the requests use. It moved 7 GB from the fixed cost to the variable budget, and the variable budget is the one that becomes concurrency.",
            "That is why quantization is a capacity lever as much as a fitting one: 20 to 34 is a 70 percent gain from a change that touched no request.",
          ],
          answer: "20 at fp16, 34 at int8, so 14 more requests",
        },
        {
          ask: "The same card holds <strong>6.5 GB</strong> of int4 weights. One request at 32K context needs <strong>16 GB</strong> of KV cache at fp16, or <strong>8 GB</strong> at int8. How many such requests fit in each case?",
          hint: "Requests come whole. Work out what is left, then see how many complete caches you can lay in it.",
          solution: [
            "Left after weights: 24 - 6.5 = 17.5 GB.",
            "At fp16 one cache takes 16, leaving 17.5 - 16 = 1.5 GB, and 1.5 is less than 16, so no second one fits. One request.",
            "At int8 two caches take 8 + 8 = 16, leaving 17.5 - 16 = 1.5 GB again. Two requests.",
            "At long context the cache is larger than the weights, so quantizing the cache does more for concurrency than quantizing the weights did, and it is the same idea applied to a different array of numbers.",
          ],
          answer: "One at fp16, two at int8",
        },
      ],
    },
    {
      concept: "What it speeds up",
      worked: {
        ask: "Decode reads every weight out of memory once per token. Suppose the device moves <strong>1000 GB</strong> per second. For a <strong>5</strong> billion parameter model, what is the ceiling on tokens per second at fp16, and at int8?",
        solution: [
          "Work out how many bytes one token costs, which is the whole weight file.",
          "fp16: 5 x 2 = 10 GB read per token.",
          "In one second the device can move 1000 GB, so 1000 / 10 = 100 tokens per second.",
          "int8: 5 x 1 = 5 GB per token, so 1000 / 5 = 200 tokens per second.",
          "Half the bytes, twice the ceiling. This is why quantization is popular, and it has nothing to do with arithmetic being faster: the same multiplies happen either way.",
          "It is a ceiling, not a prediction. Real servers come in under it, and nothing makes them exceed it.",
        ],
        answer: "100 tokens per second at fp16, 200 at int8",
      },
      practice: [
        {
          ask: "Same 5 billion parameter model and the same <strong>1000 GB</strong> per second, now at int4. What is the ceiling?",
          hint: "One multiplication for the bytes, one division for the rate.",
          solution: [
            "int4: 5 x 0.5 = 2.5 GB per token.",
            "1000 / 2.5 = 400 tokens per second.",
            "Four times the fp16 ceiling, for exactly the same reason the file is a quarter the size.",
          ],
          answer: "400 tokens per second",
        },
        {
          ask: "The same change barely moves prefill. Why not, and what would have to be true of the hardware for it to help?",
          hint: "Ask what prefill is waiting for, and what weight-only quantization does to the numbers just before a multiply.",
          solution: [
            "Prefill pushes the whole prompt through at once, so every weight read is used many times over. The arithmetic units, not the memory bus, are the limit.",
            "Weight-only quantization stores the weights in fewer bits and converts each one back to a float just before the multiply. The multiply is the same width it always was.",
            "So it buys bandwidth, which prefill was not short of, and no arithmetic at all.",
            "For prefill to speed up, the hardware would need matrix units that multiply integers directly, and the kernels would have to keep the numbers in that form rather than converting back.",
          ],
          answer:
            "Prefill is arithmetic-bound and weight-only quantization converts back to float before the multiply; it needs integer matrix units and kernels that use them",
        },
        {
          ask: "A team quantizes to int4 and reports that time to first token is unchanged while tokens per second rose sharply. Is something wrong with their setup?",
          hint: "Match each of the two numbers to the stage that produces it.",
          solution: [
            "Time to first token is the prefill, and prefill is limited by arithmetic, which quantization left alone.",
            "Tokens per second after that is decode, and decode is limited by reading the weights, which quantization quartered.",
            "So the two results are exactly what the mechanism predicts.",
            "The one thing worth checking is the opposite case: if time to first token had got noticeably <em>worse</em>, that would point at the conversion back to float costing more than it saves.",
          ],
          answer: "No: that is precisely the expected split between the two stages",
        },
      ],
    },
    {
      concept: "Outliers do the damage",
      worked: {
        ask: "A block of six weights reads <strong>1.2, 0.9, 1.4, 30, 1.1, 0.8</strong>. int4 lays <strong>16</strong> marks evenly across the block's range, starting at 0. How far apart are the marks, and what do the five small weights become?",
        solution: [
          "Sixteen marks leave fifteen gaps between the first and the last, so the gap is the range divided by 15.",
          "The range runs from 0 up to the largest weight, 30: each gap is 30 / 15 = 2.",
          "So the marks are 0, 2, 4, 6 and so on. Round each small weight to the nearest.",
          "1.2 is 1.2 from 0 and 0.8 from 2, so it goes to 2. 1.4 goes to 2, and 1.1 goes to 2.",
          "0.9 is 0.9 from 0 and 1.1 from 2, so it goes to 0. 0.8 goes to 0.",
          "Five distinct weights have become two values. Every difference between them, which is what the model learned, is gone.",
          "The outlier itself is stored perfectly. It took the whole ruler to do it.",
        ],
        answer: "Marks 2 apart; the five small weights collapse onto just 0 and 2",
      },
      practice: [
        {
          ask: "Keep the outlier in a block of its own and put the other five, which run from <strong>0.8</strong> to <strong>1.4</strong>, in their own block with their own scale. How far apart are the 16 marks now?",
          hint: "Same formula. Only the range changed.",
          solution: [
            "The range is 1.4 - 0.8 = 0.6.",
            "Fifteen gaps: 0.6 / 15 = 0.04.",
            "Marks 0.04 apart across a span of 0.6, so each of the five lands on or beside its own mark and they stay distinct.",
            "Nothing about the weights changed. The ruler stopped being stretched to reach something none of them needed.",
          ],
          answer: "0.04 apart",
        },
        {
          ask: "A colleague proposes keeping int4 but using <strong>one</strong> scale for the entire weight array of a layer, to save memory. Given the worked example, what will happen, and why will the first test probably pass?",
          hint: "Ask how many outliers a whole layer is likely to contain, and what one of them does to everyone sharing its scale.",
          solution: [
            "A layer is large, so it very likely contains at least one channel of unusual magnitude, and one is enough.",
            "That channel sets the range for the whole array, and every other weight is crammed into the first two or three of the sixteen marks.",
            "The first test probably passes because the model still produces fluent, plausible output: this failure degrades quality rather than breaking anything.",
            "It shows up on the tasks that need precision, which is exactly why the measurement has to be an evaluation set and not a glance at a sample response.",
          ],
          answer:
            "One outlier sets the range for everything; quality degrades quietly and a casual test will not see it",
        },
        {
          ask: "Three fixes are on the table: scales per channel instead of per array, smaller blocks, or keeping the handful of outlier channels in higher precision. What do all three have in common?",
          hint: "Describe each one in terms of the ruler rather than in terms of its name.",
          solution: [
            "Per-channel scales give the outlier channel its own ruler, so it stops stretching anyone else's.",
            "Smaller blocks mean each ruler spans fewer weights, so a wide weight can only spoil its own block.",
            "Keeping the outliers in higher precision takes them out of the quantized arrays entirely.",
            "All three do one thing: stop a weight with an unusual magnitude from setting the scale for weights that do not need it.",
            "So the choice between them is a cost question, not a different idea. The common block sizes of 32 to 128 are where that cost comes out.",
          ],
          answer: "Each one stops an outlier from setting the scale for its neighbours",
        },
      ],
    },
    {
      concept: "What a scale costs",
      worked: {
        ask: "int4 stores each weight in 4 bits, and each block of <strong>64</strong> weights carries one <strong>16-bit</strong> scale. What is the real cost per weight, in bits?",
        solution: [
          "Count the bits in one block, then share them out.",
          "The weights: 64 x 4 = 256 bits.",
          "Plus the scale: 256 + 16 = 272 bits for the block.",
          "Per weight: 272 / 64 = 4.25 bits.",
          "The shortcut is to divide the scale across the block directly: 16 / 64 = 0.25 of a bit each, on top of the 4.",
          "So the honest figure for int4 is a little over four bits, and nobody is hiding anything: a quarter of a bit is the price of not stretching one ruler too far.",
        ],
        answer: "4.25 bits per weight",
      },
      practice: [
        {
          ask: "The same 16-bit scale, but blocks of <strong>32</strong> weights. Bits per weight?",
          hint: "Use the shortcut from the worked example.",
          solution: [
            "Overhead per weight: 16 / 32 = 0.5 of a bit.",
            "Total: 4 + 0.5 = 4.5 bits.",
            "Half as many weights per scale, so twice the overhead each.",
          ],
          answer: "4.5 bits per weight",
        },
        {
          ask: "And with blocks of <strong>128</strong>?",
          hint: "Same shortcut again. Watch which way the number moves.",
          solution: ["16 / 128 = 0.125 of a bit each.", "Total: 4 + 0.125 = 4.125 bits."],
          answer: "4.125 bits per weight",
        },
        {
          ask: "Blocks of 32 cost <strong>4.5</strong> bits and blocks of 128 cost <strong>4.125</strong>. Work out the difference, and say which you would choose for int4 and why.",
          hint: "Put the extra memory next to the thing it is buying, which the previous set already described.",
          solution: [
            "The difference is 4.5 - 4.125 = 0.375 of a bit per weight.",
            "As a share of the smaller figure, 0.375 / 4.125 is a shade over nine hundredths, so about nine percent more memory.",
            "What the nine percent buys is four times as many rulers, so each one spans a narrower range of weights and a wide weight spoils a quarter as much.",
            "At int4 there are only sixteen levels and no room for a badly placed ruler, so the smaller block is usually worth it. At int8 there are 256 levels and the same argument is much weaker, which is why int8 is often fine with per-channel scales and nothing finer.",
          ],
          answer:
            "0.375 of a bit, about nine percent more memory; worth it at int4 because sixteen levels leave no slack",
        },
      ],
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
  practice: [
    {
      concept: "What is left over, and what fits",
      worked: {
        ask: "An <strong>8 GB</strong> device: the OS and system take <strong>2.5 GB</strong>, other apps <strong>1.5 GB</strong>, and your own app <strong>0.8 GB</strong> before the model is loaded. What is left for the model, and which of a <strong>1B</strong>, <strong>3B</strong> or <strong>8B</strong> model fits at int4?",
        figure: {
          kind: "bars",
          yLabel: "GB on an example 8 GB device",
          bars: [
            { label: "OS + system", value: 2.5 },
            { label: "other apps", value: 1.5 },
            { label: "your app", value: 0.8 },
            { label: "left over", value: 3.2, role: "subject" },
          ],
        },
        solution: [
          "Add up what is already spoken for: 2.5 + 1.5 + 0.8 = 4.8 GB.",
          "Left: 8 - 4.8 = 3.2 GB.",
          "Now the models, at half a byte per parameter.",
          "1B: 1 x 0.5 = 0.5 GB, which fits with room to spare.",
          "3B: 3 x 0.5 = 1.5 GB, which fits.",
          "8B: 8 x 0.5 = 4 GB, which is over 3.2 and does not.",
          "The 3.2 GB is not yours alone, either. The user can open another app at any moment, and the figure moves underneath you.",
        ],
        answer: "3.2 GB left; the 1B and 3B fit at int4, the 8B does not",
      },
      practice: [
        {
          ask: "A <strong>6 GB</strong> device with the same OS, other apps and your own app. What is left, and which models fit at int4?",
          hint: "Only the first number changed. The 4.8 GB does not.",
          solution: [
            "Left: 6 - 4.8 = 1.2 GB.",
            "1B at int4 is 1 x 0.5 = 0.5 GB and fits.",
            "3B at int4 is 3 x 0.5 = 1.5 GB, which is over 1.2 and does not.",
            "Two gigabytes less device took the 3B off the list. The cheaper half of your installed base is a different product.",
          ],
          answer: "1.2 GB left; only the 1B fits",
        },
        {
          ask: "Back to the 8 GB device with <strong>3.2 GB</strong> left. The runtime has no int4 kernels, so you must ship fp16. Which models fit now?",
          hint: "Four times the bytes per parameter. Recompute rather than scaling your earlier answer by eye.",
          solution: [
            "fp16 is 2 bytes per parameter.",
            "1B: 1 x 2 = 2 GB, which fits inside 3.2.",
            "3B: 3 x 2 = 6 GB, which does not.",
            "The 3B model was comfortable at int4 and is impossible at fp16, on the same device, with the same weights. The format decided the product.",
          ],
          answer: "Only the 1B",
        },
        {
          ask: "You intend to ship a 3B model at int4 and you need another <strong>0.5 GB</strong> for the runtime and the KV cache. What is the smallest left-over figure a device must have, and what total RAM does that mean given the same 4.8 GB of other demands?",
          hint: "Build the requirement up from its parts, then add back what the rest of the phone is using.",
          solution: [
            "Weights: 3 x 0.5 = 1.5 GB.",
            "Plus the runtime and cache: 1.5 + 0.5 = 2 GB needed.",
            "The rest of the phone wants 4.8 GB, so the device needs 2 + 4.8 = 6.8 GB.",
            "In practice that means an 8 GB device, because nothing ships with 6.8, and it means the 6 GB tier is out.",
          ],
          answer: "2 GB left over, which needs roughly 6.8 GB of RAM, so an 8 GB device",
        },
        {
          ask: "On a server, asking for more memory than you have makes things slow. On a phone, the operating system caps what one app may hold. Why does that difference change the order in which you choose a model?",
          hint: "Ask what happens to the user in each case, and whether it is recoverable.",
          solution: [
            "A server pages, or allocates more slowly, or at worst an allocation fails and one request errors. The service keeps running and you get a metric.",
            "A phone kills the process. The user sees the app disappear, there is no graceful degradation and no partial answer.",
            "So memory is not something to tune towards after choosing a model. It is a gate that is passed or failed before quality is discussed at all.",
            "That is why the order is: does it fit, does it hold its speed, what does it cost in battery, and only then is it fast enough.",
          ],
          answer:
            "Exceeding the cap kills the app, so memory is a gate decided before quality, not a parameter tuned after",
        },
      ],
    },
    {
      concept: "There is no fan",
      worked: {
        ask: "A phone produces <strong>20</strong> tokens per second for the first few seconds and settles at <strong>45</strong> percent of that after several minutes of continuous load. What is the sustained rate, and how long does a <strong>270</strong>-token answer take cold and sustained?",
        solution: [
          "Sustained rate: 20 x 0.45 = 9 tokens per second.",
          "Cold, the answer takes 270 / 20 = 13.5 seconds.",
          "Sustained, it takes 270 / 9 = 30 seconds.",
          "So the same request takes 30 - 13.5 = 16.5 seconds longer once the device is warm, and nothing about the model or the code changed.",
          "The first number is what a benchmark reports and the second is what a user in a long session gets. Only one of them belongs on a slide.",
        ],
        answer: "9 tokens per second sustained; 13.5 seconds cold, 30 seconds warm",
      },
      practice: [
        {
          ask: "Another device starts at <strong>24</strong> tokens per second and settles at half that. How long does a <strong>240</strong>-token answer take cold and sustained?",
          hint: "Find the sustained rate first, then two divisions.",
          solution: [
            "Sustained: 24 / 2 = 12 tokens per second.",
            "Cold: 240 / 24 = 10 seconds.",
            "Sustained: 240 / 12 = 20 seconds.",
          ],
          answer: "10 seconds cold, 20 seconds sustained",
        },
        {
          ask: "A vendor benchmark runs for <strong>20</strong> seconds on a bare handset and reports a figure. What is that figure a measurement of, and what one line would you add to the report to make it honest?",
          hint: "Compare 20 seconds with the time the first set of numbers took to settle.",
          solution: [
            "Twenty seconds is well inside the opening burst, before the chip has heated and the governor has lowered clocks.",
            "So the figure measures how fast the device goes when it is cold, which is a real number and not the one a user in a session gets.",
            "The line to add is the duration: any on-device throughput figure without a duration attached is a measurement of the first thirty seconds.",
            "Better still, publish the plateau: run for several minutes and report the rate it settles at, which is the figure the product has to be designed around.",
          ],
          answer: "The cold-start burst; state the duration, and publish the sustained plateau",
        },
        {
          ask: "Two devices are compared. Device A starts at <strong>30</strong> tokens per second and settles at <strong>40</strong> percent. Device B starts at <strong>20</strong> and settles at <strong>80</strong> percent. Which would you ship on, and what does the pair tell you about how to test?",
          hint: "Compute both sustained rates before forming an opinion about either device.",
          solution: [
            "Device A sustained: 30 x 0.4 = 12 tokens per second.",
            "Device B sustained: 20 x 0.8 = 16 tokens per second.",
            "So B is slower cold and 16 - 12 = 4 tokens per second faster in the state that matters.",
            "A short benchmark would have ranked them the wrong way round, and by a wide margin: 30 against 20 looks decisive.",
            "The pair says that the plateau is a property of the thermal design, not of the peak speed, so it has to be measured on each device, in a case, under sustained load.",
          ],
          answer:
            "Device B, at 16 against 12 sustained; a short benchmark would have picked the wrong one",
        },
      ],
    },
    {
      concept: "Energy, not time",
      worked: {
        ask: "Three clock settings. Low draws <strong>1 W</strong> and makes <strong>1.25</strong> tokens per second. Mid draws <strong>2 W</strong> and makes <strong>4</strong>. High draws <strong>6 W</strong> and makes <strong>8</strong>. Which is cheapest per token?",
        solution: [
          "Energy per token is power divided by the rate: watts, divided by tokens per second, leaves joules per token.",
          "Low: 1 / 1.25 = 0.8 joules per token.",
          "Mid: 2 / 4 = 0.5.",
          "High: 6 / 8 = 0.75.",
          "So mid is cheapest, and the three do not line up with speed: the slowest setting and the fastest setting are both more expensive per token than the one in between.",
          "Low wastes energy because the chip is on for longer with a fixed overhead ticking away. High wastes it because power climbs faster than the clock does. The dip in between is the operating point.",
        ],
        answer: "Mid, at 0.5 joules per token",
      },
      practice: [
        {
          ask: "A <strong>200</strong>-token answer at each of the three settings. How long does it take, and what does it cost in joules?",
          hint: "Two columns: time from the rate, energy from the joules per token you already have.",
          solution: [
            "Low: 200 / 1.25 = 160 seconds, costing 200 x 0.8 = 160 joules.",
            "Mid: 200 / 4 = 50 seconds, costing 200 x 0.5 = 100 joules.",
            "High: 200 / 8 = 25 seconds, costing 200 x 0.75 = 150 joules.",
            "High is twice as fast as mid and costs 150 - 100 = 50 joules more. Finishing sooner is not the same as using less battery.",
          ],
          answer: "160 s and 160 J, 50 s and 100 J, 25 s and 150 J",
        },
        {
          ask: "A background agent wakes <strong>100</strong> times a day and generates 200 tokens each time, with nobody waiting. Compare a day at mid clock with a day at high clock.",
          hint: "You already have the cost of one call at each setting.",
          solution: [
            "Mid: 100 x 100 = 10000 joules a day.",
            "High: 100 x 150 = 15000 joules a day.",
            "Difference: 15000 - 10000 = 5000 joules, which is half as much again for work nobody is waiting on.",
            "The time cost of choosing mid is 100 x (50 - 25) = 2500 seconds of background compute spread over a day, which nobody observes.",
          ],
          answer: "10000 joules against 15000, so half as much again for no benefit",
        },
        {
          ask: "When would you still choose the high clock, even knowing it costs <strong>0.75</strong> joules per token against <strong>0.5</strong>?",
          hint: "The arithmetic has not changed. Ask who is in the room.",
          solution: [
            "When a person is watching the screen and waiting for the answer. 25 seconds against 50 is the difference between usable and abandoned, and battery is not what they are judging.",
            "When the device is on charge, where joules are not scarce.",
            "When the request is short, so the absolute energy difference is small: at 20 tokens the gap is 20 x (0.75 - 0.5) = 5 joules and not worth reasoning about.",
            "So the clock is a routing decision like any other: foreground and plugged in goes fast, background and on battery goes cheap.",
          ],
          answer:
            "Foreground requests, a charging device, or a short enough answer that the gap does not matter",
        },
      ],
    },
    {
      concept: "The split, and shipping to phones",
      worked: {
        ask: "A small on-device model answers confidently <strong>80</strong> percent of the time; the rest go to a server model. Out of <strong>10000</strong> requests a day, how many reach the server, and what does that do to the server bill?",
        solution: [
          "Requests the local model handles: 10000 x 0.8 = 8000.",
          "Requests that go to the server: 10000 - 8000 = 2000.",
          "As a share of the bill, if every server request costs the same: 2000 / 10000 = 0.2, a fifth of what sending everything would cost.",
          "The 8000 also run with no network at all, so they work on a train and nothing about them leaves the device. That is a second thing bought with the same change.",
        ],
        answer: "2000 requests, a fifth of the bill",
      },
      practice: [
        {
          ask: "Quality complaints come in, so the confidence bar is raised and the local model now answers only <strong>60</strong> percent. What happens to the server traffic?",
          hint: "Compute the new number, then compare it with the old one rather than with the total.",
          solution: [
            "Server requests: 10000 x 0.4 = 4000.",
            "That is 4000 - 2000 = 2000 more than before, which is 4000 / 2000 = 2 times the traffic and twice the bill.",
            "Twenty points of confidence threshold doubled the cost. The routing threshold is the most expensive number in this design, and it is usually chosen by someone looking only at quality.",
          ],
          answer: "4000 a day, double the previous traffic and double the bill",
        },
        {
          ask: "A bad model reaches a million phones. The server-side equivalent would be reverted in a minute. Write down what you would have had to build beforehand for this to be recoverable.",
          hint: "Ask what each phone needs in order to stop using the bad model, and who has to agree.",
          solution: [
            "Ship model files separately from the app, so a fix does not need a store review and the days that come with it.",
            "Stage the rollout by percentage, so a bad model reaches one percent of devices before it reaches a million.",
            "Watch a quality signal during the stages, since a staged rollout with nothing measured is just a slower mistake.",
            "Keep the previous model file on the device, or make sure a device can keep running the version it has, so halting the rollout is immediate rather than requiring a download.",
            "None of this can be added after the bad model ships, which is the point: the recovery plan is part of the first release.",
          ],
          answer:
            "Model files shipped separately, staged by percentage, a quality signal watched during the stages, and the previous version kept runnable on the device",
        },
        {
          ask: "The router decides whether a request stays on the device. Name three inputs it should use, and one thing it must never assume.",
          hint: "Two of the inputs are about the request and one is about the phone.",
          solution: [
            "The local model's confidence in its own answer, which is what the split is for.",
            "The length of the input, since a long prompt is both more likely to exceed what a small model can do and more expensive to prefill on a phone.",
            "The state of the device: on battery or charging, and how hot it already is, because both change what the local path actually costs.",
            "It must never assume the network is there. The server path is a fallback, so the design has to have an answer for a confident-enough local response when there is no signal, rather than an error.",
          ],
          answer:
            "Confidence, input length and device state; never assume the network is available",
        },
      ],
    },
  ],
};
