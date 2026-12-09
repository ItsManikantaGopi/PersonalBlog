import type { Lesson } from "./types";

export const tokens: Lesson = {
  id: "tokens",
  title: "Tokens",
  summary: "The unit a model actually reads, and the unit you are billed for.",
  steps: [
    {
      label: "Text in, integers out",
      kind: "Concept",
      body: [
        "A courier does not ship goods loose. Everything goes into one of the box sizes the courier stocks, and the depot works from the number on the box, not from what is inside it.",
        "Text reaches a model the same way: cut into pieces, each piece looked up in a fixed list. The pieces are <strong>tokens</strong>, the list was frozen when the model was trained, and what reaches the model is a list of integers.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "text", label: "text", sub: '"rate limiting"', x: 0, y: 2.3 },
          {
            id: "tok",
            label: "tokenizer",
            sub: "fixed vocabulary",
            x: 3.1,
            y: 2.3,
            role: "subject",
          },
          { id: "ids", label: "token ids", sub: "integers", x: 6.2, y: 2.3 },
          { id: "model", label: "model", x: 9.3, y: 2.3 },
        ],
        edges: [
          { from: "text", to: "tok" },
          { from: "tok", to: "ids" },
          { from: "ids", to: "model" },
        ],
      },
    },
    {
      label: "Tokens are not words",
      kind: "Concept",
      body: [
        "Common words have a box of their own. Rare words, long words and identifiers have to be assembled from several smaller pieces.",
        "The counts show the shape, not a specification. Every tokenizer draws the boundaries differently, so the only count that matters is the one from the tokenizer you are billed by.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "the", value: 1 },
          { label: "model", value: 1 },
          { label: "tokenizer", value: 2 },
          { label: "unfalsifiable", value: 4 },
          { label: "a7f3c91", value: 5, role: "subject" },
        ],
        yLabel: "tokens per word",
      },
      note: {
        title: "The space belongs to the token",
        text: '"cat" and " cat" are different tokens. A stray trailing space at the end of a prompt changes the input the model sees.',
      },
    },
    {
      label: "Why subwords",
      kind: "Concept",
      body: [
        "Two obvious box ranges both fail. One size per character means four times as many boxes as the text needs. One size per word means a catalogue with no end, and nothing at all to pack a word that has never been shipped before.",
        "Subword tokenizers sit in between. Frequent strings get a piece of their own, everything else is assembled from smaller pieces, and the smallest pieces are single bytes, so nothing is ever unpackable.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "characters", value: 1000, role: "bad" },
          { label: "subwords", value: 250, role: "good" },
          { label: "words", value: 170, role: "bad" },
        ],
        yLabel: "tokens for 1,000 characters",
      },
      facts: {
        rows: [
          ["Character-level", "nothing unknown, 4x the tokens"],
          ["Word-level", "short, but unbounded vocabulary"],
          ["Subword", "what every model ships with"],
        ],
      },
    },
    {
      label: "Scripts are not priced alike",
      kind: "Cost",
      body: [
        "A tokenizer is fitted to the text it was built from. Text that looks like that text packs into few pieces; text that does not is cut smaller and smaller.",
        "The same sentence in a less-represented script can take two or three times as many tokens. That is a direct multiplier on price, on latency, and on how much of a document fits in the window.",
        "The bars are illustrative of that gap, not a measurement.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "English", value: 12, role: "compare" },
          { label: "German", value: 16 },
          { label: "Hindi", value: 29 },
          { label: "Telugu", value: 38, role: "subject" },
        ],
        yLabel: "tokens for the same sentence",
      },
    },
    {
      label: "The bill is per token",
      kind: "Cost",
      body: [
        "You are billed by the box, not by the gram. Input and output are priced separately, per token, and output normally costs several times more per token than input.",
        "In a retrieval-heavy request the input still dominates the count. Which side dominates the bill is arithmetic you have to do with your own ratio, not a rule you can assume.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "prompt", value: 4200, role: "subject" },
          { label: "output", value: 300, role: "compare" },
        ],
        yLabel: "tokens in one request",
      },
      facts: {
        rows: [
          ["Prompt", "4,200 tokens"],
          ["Output", "300 tokens"],
          ["Ratio", "14 in : 1 out"],
        ],
      },
    },
    {
      label: "Count, do not estimate",
      kind: "Step",
      body: [
        "The rule of thumb for English prose is about four characters per token, which is the solid line. It is a rule of thumb and nothing else.",
        "Code, JSON, long identifiers and non-Latin scripts sit closer to the dashed line of two characters per token, or past it. Call the tokenizer, or the provider's counting endpoint, before enforcing any limit.",
      ],
      state: {
        kind: "graph",
        f: (x: number) => x / 4,
        g: (x: number) => x / 2,
        domain: [0, 2000],
        yRange: [0, 700],
        xLabel: "characters",
        yLabel: "tokens",
      },
    },
    {
      label: "Where boundaries bite",
      kind: "Limit",
      body: [
        "Some goods arrive split across two boxes and are useless until both are unpacked. Streaming output has the same joint: a token is bytes, not characters, so one character can straddle two tokens and a decoder that prints every token emits broken text.",
        "The same boundary bites elsewhere. Trimming a prompt by characters moves every later boundary, and a model asked to count letters is being asked about something it never received.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "m", label: "model", x: 0, y: 2.3 },
          { id: "t", label: "token", sub: "raw bytes", x: 3.1, y: 2.3 },
          { id: "d", label: "decoder", x: 6.2, y: 2.3, role: "subject" },
          { id: "c", label: "client", x: 9.3, y: 0.9 },
          { id: "h", label: "hold", sub: "partial character", x: 9.3, y: 3.7, w: 3, dashed: true },
        ],
        edges: [
          { from: "m", to: "t" },
          { from: "t", to: "d" },
          { from: "d", to: "c", label: "text" },
          { from: "d", to: "h", label: "wait", dashed: true },
        ],
      },
      note: {
        title: "Counting letters",
        text: "The tokenizer removed the letters before the model ran. Asking how many times a letter appears in a word asks about information the model does not have.",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Every number later in this track is denominated in tokens: price, time to first token, how much context fits, how much cache a request holds on a serving node.",
        "So count them at the boundary. A gateway that logs prompt and completion tokens per request, tagged by feature, turns a monthly invoice into something you can attribute and act on.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "app", label: "your app", x: 0, y: 2.3 },
          {
            id: "gw",
            label: "gateway",
            sub: "counts both sides",
            x: 3.4,
            y: 2.3,
            w: 3,
            role: "subject",
          },
          { id: "mdl", label: "model", x: 7.4, y: 0.9 },
          { id: "met", label: "metrics", sub: "tokens per feature", x: 7.4, y: 3.6, w: 3.2 },
        ],
        edges: [
          { from: "app", to: "gw" },
          { from: "gw", to: "mdl" },
          { from: "gw", to: "met", dashed: true },
        ],
      },
    },
  ],
};

export const samplingAndDecoding: Lesson = {
  id: "sampling-and-decoding",
  title: "Sampling & Decoding",
  summary: "Temperature, top-k and top-p, and exactly what each one changes.",
  steps: [
    {
      label: "A distribution, not an answer",
      kind: "Concept",
      body: [
        "At each position the model does not pick a word. It hands out raffle tickets: every token in its vocabulary gets a share, and the shares fill exactly one bag.",
        'After "The capital of France is", most of the tickets sit on one token and the rest are spread over plausible continuations. <strong>Decoding</strong> is the rule for drawing one ticket out of that bag.',
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "Paris", value: 60 },
          { label: "the", value: 14 },
          { label: "a", value: 9 },
          { label: "now", value: 7 },
          { label: "home", value: 6 },
          { label: "Lyon", value: 4 },
        ],
        yMax: 70,
        yLabel: "probability, %",
      },
    },
    {
      label: "Greedy",
      kind: "Step",
      body: [
        "The simplest rule never draws. It hands the turn to whoever holds the most tickets, every time, which makes it deterministic for a given input. Extraction and classification default to it.",
        "It is also why greedy text drifts into repetition. The locally most likely token is not the one that keeps a paragraph moving, and a loop has no mechanism to break itself.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "Paris", value: 60, role: "subject" },
          { label: "the", value: 14, muted: true },
          { label: "a", value: 9, muted: true },
          { label: "now", value: 7, muted: true },
          { label: "home", value: 6, muted: true },
          { label: "Lyon", value: 4, muted: true },
        ],
        yMax: 70,
        yLabel: "probability, %",
      },
    },
    {
      label: "Temperature",
      kind: "Step",
      body: [
        "<strong>Temperature</strong> redistributes the tickets before the draw. Below 1 it moves them toward the leader, above 1 it spreads them out, and at 0 the draw is greedy.",
        "At 0.5 the leader here holds 90 tickets in every 100 instead of 60. Temperature changes the odds. It never changes who is in the bag.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "Paris", value: 90, role: "subject" },
          { label: "the", value: 5 },
          { label: "a", value: 2 },
          { label: "now", value: 1 },
          { label: "home", value: 1 },
          { label: "Lyon", value: 1 },
        ],
        yMax: 100,
        yLabel: "probability at T = 0.5, %",
      },
      facts: {
        rows: [
          ["T = 0.5", "90 / 5 / 2 / 1 / 1 / 1"],
          ["T = 1.0", "60 / 14 / 9 / 7 / 6 / 4"],
          ["T = 1.5", "44 / 17 / 12 / 11 / 9 / 7"],
        ],
      },
    },
    {
      label: "Top-k",
      kind: "Step",
      body: [
        "<strong>Top-k</strong> keeps the k biggest holders, bins everyone else's tickets, and scales the survivors back up to a full bag.",
        "k is a fixed count. At k = 3 exactly three names survive, whether the bag is a spike or a plateau, which is the whole problem with it.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "Paris", value: 60 },
          { label: "the", value: 14 },
          { label: "a", value: 9 },
          { label: "now", value: 7, muted: true },
          { label: "home", value: 6, muted: true },
          { label: "Lyon", value: 4, muted: true },
        ],
        yMax: 70,
        yLabel: "k = 3",
      },
    },
    {
      label: "Top-p",
      kind: "Step",
      body: [
        "<strong>Top-p</strong> goes down the list from the biggest holder, keeping names until the tickets kept reach p of the bag. How many survive is whatever that takes.",
        "At p = 0.9 this bag keeps four. Sharpen it to the temperature-0.5 shape and the same p keeps one. Top-k fixes how many names survive; top-p fixes how many tickets they hold between them.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "Paris", value: 60 },
          { label: "the", value: 14 },
          { label: "a", value: 9 },
          { label: "now", value: 7 },
          { label: "home", value: 6, muted: true },
          { label: "Lyon", value: 4, muted: true },
        ],
        yMax: 70,
        yLabel: "p = 0.9",
      },
      facts: {
        rows: [
          ["Paris", "60, running total 60"],
          ["the", "14, running total 74"],
          ["a", "9, running total 83"],
          ["now", "7, running total 90"],
        ],
      },
    },
    {
      label: "The order they apply",
      kind: "Variation",
      body: [
        "The order is fixed, and the figure is the whole of it. Temperature redistributes the tickets, the two filters cut the tail, and one ticket is drawn from what is left.",
        "Setting both top-k and top-p applies both cuts, so the tighter one wins. Setting temperature to 0 makes both irrelevant, because only one name can come first.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "l", label: "logits", x: 0, y: 2.3, w: 2.2 },
          { id: "t", label: "temperature", x: 2.45, y: 2.3, w: 2.2 },
          { id: "k", label: "top-k", x: 4.9, y: 2.3, w: 2.2 },
          { id: "p", label: "top-p", x: 7.35, y: 2.3, w: 2.2 },
          { id: "s", label: "sample", x: 9.8, y: 2.3, w: 2.2, role: "subject" },
        ],
        edges: [
          { from: "l", to: "t" },
          { from: "t", to: "k" },
          { from: "k", to: "p" },
          { from: "p", to: "s" },
        ],
      },
    },
    {
      label: "What decoding cannot fix",
      kind: "Limit",
      body: [
        "A drawing rule only chooses among the names already in the bag. If the tickets sit on a wrong answer, every setting returns a wrong answer, just at different rates.",
        "Here the correct year holds 9 tickets in 100 and sits third. No temperature makes it the most likely one.",
        "Decoding parameters are the last thing to tune. Context, retrieval and the prompt decide who is in the bag at all.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "1998", value: 68, role: "bad" },
          { label: "2002", value: 12 },
          { label: "1994", value: 9, role: "good" },
          { label: "1996", value: 7 },
          { label: "2000", value: 4 },
        ],
        yMax: 80,
        yLabel: "probability, % (correct answer: 1994)",
      },
    },
    {
      label: "Choosing settings",
      kind: "Result",
      body: [
        "Two questions settle it. Is there one correct output, and would two different runs both be acceptable?",
        "Extraction, classification and structured output want temperature 0. Drafting and idea generation want spread. Nothing in between needs tuning to three decimal places.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "task", label: "task", x: 0, y: 2.3, w: 2.2 },
          { id: "ex", label: "extraction", sub: "one right answer", x: 3, y: 0.9, w: 3.2 },
          { id: "dr", label: "drafting", sub: "many good answers", x: 3, y: 3.6, w: 3.2 },
          { id: "t0", label: "T = 0", x: 7.4, y: 0.9, w: 2.4 },
          { id: "t8", label: "T = 0.8, p = 0.9", x: 7.4, y: 3.6, w: 4.4 },
        ],
        edges: [
          { from: "task", to: "ex" },
          { from: "task", to: "dr" },
          { from: "ex", to: "t0" },
          { from: "dr", to: "t8" },
        ],
      },
      note: {
        title: "Temperature 0 is not reproducibility",
        text: "The same prompt at temperature 0 can still return different text. Batching, hardware and silent model updates all change the arithmetic underneath.",
      },
    },
  ],
};

export const contextWindows: Lesson = {
  id: "context-windows",
  title: "Context Windows",
  summary: "What fits, what a long prompt costs, and what gets lost in the middle.",
  steps: [
    {
      label: "One budget for everything",
      kind: "Concept",
      body: [
        "The <strong>context window</strong> is a desk of fixed size. Everything the model can refer to has to lie on it at once: instructions, tool descriptions, the conversation so far, retrieved documents, the question, and clear space to write the answer in.",
        "Lay down more than fits and the request is refused outright, not quietly trimmed. Deciding what comes off is your job, not the model's.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "system", value: 1200 },
          { label: "history", value: 4800 },
          { label: "retrieved", value: 7400, role: "subject" },
          { label: "question", value: 200 },
          { label: "reserve", value: 2000 },
        ],
        yMax: 17000,
        yLabel: "tokens",
        rule: { at: 16000, label: "window" },
      },
      note: {
        title: "The cap counts the answer",
        text: "A request with 15,000 prompt tokens against a 16,000-token window can emit at most 1,000 tokens, whatever max_tokens is set to.",
      },
    },
    {
      label: "A long prompt is not free",
      kind: "Cost",
      body: [
        "Everything on the desk is read before the first word of the answer appears. Time to first token tracks prompt length closely, and attention adds a term that grows faster than the straight line.",
        "A 32,000-token prompt is not twice the work of a 16,000-token one. It is more, and the user waits through all of it before any text arrives.",
      ],
      state: {
        kind: "graph",
        f: (x: number) => x / 1000 + (x / 1000) ** 2 / 40,
        g: (x: number) => x / 1000,
        domain: [0, 32000],
        yRange: [0, 60],
        xLabel: "prompt tokens",
        yLabel: "time to first token, relative",
      },
    },
    {
      label: "You pay for the history each turn",
      kind: "Cost",
      body: [
        "A chat API keeps nothing between calls. Each turn lays the whole conversation back on the desk, so the sixth turn pays for the first five all over again.",
        "A ten-turn conversation is not ten short requests. It is the sum of ten increasingly long ones, which is why conversation cost grows with the square of its length unless something is trimmed or cached.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "turn 1", value: 900, role: "compare" },
          { label: "turn 2", value: 1700 },
          { label: "turn 3", value: 2600 },
          { label: "turn 4", value: 3800 },
          { label: "turn 5", value: 5100 },
          { label: "turn 6", value: 6600, role: "subject" },
        ],
        yLabel: "prompt tokens sent",
      },
    },
    {
      label: "Lost in the middle",
      kind: "Limit",
      body: [
        "Where a thing sits on the desk changes how reliably it is used. When one relevant fact is buried in a long prompt, models find it reliably near the start and near the end, and less reliably in the middle.",
        "The effect has been reported widely enough across models and tasks to plan around. The shape below is that pattern, not a measurement of any particular model.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "start", value: 86 },
          { label: "early", value: 74 },
          { label: "middle", value: 62, role: "bad" },
          { label: "late", value: 71 },
          { label: "end", value: 84 },
        ],
        yMax: 100,
        yLabel: "answers correct, % (position of the fact)",
      },
    },
    {
      label: "A big window is not recall",
      kind: "Limit",
      body: [
        "A desk that takes a few hundred thousand tokens is a capacity claim, not a quality claim. Past the few documents that matter, each extra one is one more thing for the model to confuse the question with.",
        "The failure is quiet. The model answers confidently from the wrong paragraph, and nothing in the response says which paragraph it used.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "5 docs", value: 78, role: "good" },
          { label: "20 docs", value: 74 },
          { label: "50 docs", value: 66 },
          { label: "200 docs", value: 54, role: "bad" },
        ],
        yMax: 100,
        yLabel: "answers correct, %",
      },
    },
    {
      label: "Budget it in code",
      kind: "Step",
      body: [
        "Decide the shares before the desk is laid out. Reserve the writing space first, cap the retrieved documents next, and let history take what is left.",
        "Trimming oldest-first is the cheap default. Dropping the middle of a conversation beats dropping the system instructions, and either beats a rejected request.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "parts", label: "assemble", sub: "system + docs + turns", x: 0, y: 2.3, w: 3.6 },
          { id: "count", label: "count tokens", x: 4, y: 2.3, w: 2.8, role: "subject" },
          { id: "trim", label: "trim", sub: "oldest first", x: 7.2, y: 2.3, w: 2.2, dashed: true },
          { id: "send", label: "send", x: 9.8, y: 2.3, w: 2.2 },
        ],
        edges: [
          { from: "parts", to: "count" },
          { from: "count", to: "trim", label: "over", dashed: true },
          { from: "trim", to: "send" },
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "The window is a resource you allocate, not a container you fill. The engineering is in deciding what earns a place on the desk.",
        "The same request, after budgeting, keeps the five chunks that were actually used. Retrieved falls from 7,400 tokens to 2,400, and the whole request now costs what the retrieved section alone used to. The score did not move.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "system", value: 1200 },
          { label: "history", value: 1600 },
          { label: "retrieved", value: 2400, role: "subject" },
          { label: "question", value: 200 },
          { label: "reserve", value: 2000 },
        ],
        yMax: 17000,
        yLabel: "tokens",
        rule: { at: 7400, label: "retrieved, before" },
      },
      facts: {
        rows: [
          ["Before", "15,600 prompt tokens"],
          ["After", "7,400"],
          ["Eval score", "unchanged"],
        ],
      },
    },
  ],
};

export const vectorSearch: Lesson = {
  id: "embeddings-and-vector-search",
  title: "Vector Search",
  summary: "Nearest neighbours at scale, and the recall you choose to trade away.",
  steps: [
    {
      label: "Meaning as coordinates",
      kind: "Concept",
      body: [
        "An embedding model gives every passage a pin on a map, and it places the pin by what the passage is about. Passages about the same thing land near each other; unrelated passages land apart.",
        "This map has two directions. A real <strong>embedding</strong> has several hundred, and the arithmetic is identical in both.",
      ],
      state: {
        vectors: [
          { v: [3, 2], label: "password reset", role: "subject" },
          { v: [2.6, 2.4], label: "forgot login", kind: "secondary", role: "compare" },
          { v: [-2, 3], label: "refund policy", kind: "secondary", role: "muted" },
        ],
      },
    },
    {
      label: "Near means a small angle",
      kind: "Step",
      body: [
        "Nearness is the angle from the centre of the map, not the gap between the two pins. Cosine similarity is the dot product after both arrows are scaled to length 1, so only direction counts.",
        "How far out a pin sits mostly carries how long the document was. Scaling that away is why most indexes store unit-length vectors and treat dot product and cosine as the same operation.",
      ],
      state: {
        vectors: [
          { v: [3, 2], label: "query", role: "subject" },
          { v: [2.6, 2.4], label: "candidate", kind: "secondary", role: "compare" },
        ],
        projection: { of: [2.6, 2.4], onto: [3, 2] },
      },
    },
    {
      label: "Exact search is a scan",
      kind: "Cost",
      body: [
        "Exact nearest-neighbour search compares the query against every pin on the map. The work is linear in the number of pins and in the number of directions.",
        "At a hundred thousand vectors that is fine. At fifty million, per query, inside a latency budget, it is not.",
      ],
      state: {
        kind: "graph",
        f: (x: number) => x,
        domain: [0, 10],
        yRange: [0, 10],
        xLabel: "vectors in the index, millions",
        yLabel: "distance computations, millions",
      },
    },
    {
      label: "Approximate search",
      kind: "Step",
      body: [
        "Approximate indexes skip most of the map. Graph indexes walk from one pin to a closer neighbour and repeat. Clustering indexes compare against a few hundred district centres, then search inside the best few districts.",
        "Both answer in time that grows roughly with the logarithm of the collection rather than with the collection. Neither is guaranteed to return the true nearest pins.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "q", label: "query", x: 0, y: 2.3, w: 2.2 },
          { id: "e", label: "embed", x: 2.45, y: 2.3, w: 2.2 },
          { id: "i", label: "ANN index", x: 4.9, y: 2.3, w: 2.2, role: "subject" },
          { id: "c", label: "top 50", x: 7.35, y: 2.3, w: 2.2 },
          { id: "r", label: "rerank", x: 9.8, y: 2.3, w: 2.2, dashed: true },
        ],
        edges: [
          { from: "q", to: "e" },
          { from: "e", to: "i" },
          { from: "i", to: "c" },
          { from: "c", to: "r", dashed: true },
        ],
      },
    },
    {
      label: "Recall is a setting",
      kind: "Limit",
      body: [
        "<strong>Recall</strong> here is the fraction of the true nearest pins the index actually returned. It is not a property of the index. It is where you left the search-effort knob.",
        "Turn the knob up and recall rises with diminishing returns while latency rises without them. Pick a point deliberately, measure it against a brute-force scan on a sample, and write the number down.",
      ],
      state: {
        kind: "graph",
        f: (x: number) => 1 - Math.exp(-x / 18),
        domain: [0, 100],
        yRange: [0, 1.05],
        points: [
          { x: 20, label: "0.67", role: "compare" },
          { x: 50, label: "0.94", role: "subject" },
        ],
        xLabel: "search effort, relative",
        yLabel: "recall at 10",
      },
      note: {
        title: "A model change is a reindex",
        text: "Vectors from two different embedding models are not comparable. Swapping the model means rebuilding the whole index, and until that finishes, recall is undefined.",
      },
    },
    {
      label: "What the index costs",
      kind: "Cost",
      body: [
        "A 768-dimension float32 vector is 3,072 bytes. A million of them is 3.1 GB before any index structure, and graph indexes want to live in memory.",
        "Quantising to 8 bits cuts that by four and costs some recall, which you buy back by rescoring the top candidates against the full-precision vectors.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "float32", value: 3.07, role: "compare" },
          { label: "int8", value: 0.77, role: "subject" },
          { label: "binary", value: 0.1 },
        ],
        yLabel: "GB per 1M vectors",
      },
      facts: {
        rows: [
          ["768 dims, float32", "3,072 bytes"],
          ["1M vectors", "3.1 GB"],
          ["Same, int8", "0.77 GB"],
        ],
      },
    },
    {
      label: "Where embeddings fail",
      kind: "Limit",
      body: [
        'The map is drawn by topic, so "refund approved" and "refund denied" land almost on the same pin.',
        "An invoice number has no topic at all, so there is nowhere on the map for it to go. This is why production retrieval is usually hybrid: a keyword index for exact strings, a vector index for paraphrase, and one merged ranking.",
      ],
      state: {
        vectors: [
          { v: [3, 2], label: "refund approved", role: "subject" },
          { v: [2.9, 2.2], label: "refund denied", kind: "secondary", role: "compare" },
          { v: [-1, 3], label: "INV-10482", kind: "ghost", role: "bad" },
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Vector search is one half of a retrieval system, and the half with the least predictable failure mode.",
        "Treat the recall number as a service level you own. Measure it, monitor it, and re-check it after every index rebuild or embedding-model change.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "q", label: "query", x: 0, y: 2.3, w: 2.2 },
          { id: "kw", label: "keyword", sub: "exact strings", x: 3, y: 0.9, w: 2.8 },
          { id: "vec", label: "vector", sub: "paraphrase", x: 3, y: 3.6, w: 2.8 },
          { id: "mg", label: "merge", sub: "one ranking", x: 7, y: 2.3, w: 2.8, role: "subject" },
        ],
        edges: [
          { from: "q", to: "kw" },
          { from: "q", to: "vec" },
          { from: "kw", to: "mg" },
          { from: "vec", to: "mg" },
        ],
      },
    },
  ],
};

export const rag: Lesson = {
  id: "retrieval-augmented-generation",
  title: "Retrieval-Augmented Generation",
  summary: "Finding the page before asking the question, and why the finding is the hard part.",
  steps: [
    {
      label: "The model does not know your data",
      kind: "Concept",
      body: [
        "A model answers from memory, and its memory is whatever was in its training set. Your documents were not in it, and they change every week.",
        "There are two ways in. Train the knowledge into the weights, which is slow and immediately starts going stale, or look the page up and put it in front of the model at request time. <strong>Retrieval-augmented generation</strong> is the second.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "q", label: "your data", x: 0, y: 2.3, w: 2.4 },
          {
            id: "ft",
            label: "fine-tune",
            sub: "slow, static",
            x: 3.2,
            y: 0.9,
            w: 2.8,
            dashed: true,
            role: "muted",
          },
          {
            id: "rt",
            label: "retrieve",
            sub: "per request",
            x: 3.2,
            y: 3.6,
            w: 2.8,
            role: "subject",
          },
          { id: "m", label: "model", x: 7.2, y: 2.3, w: 2.4 },
        ],
        edges: [
          { from: "q", to: "ft", dashed: true, role: "muted" },
          { from: "q", to: "rt", role: "subject" },
          { from: "ft", to: "m", dashed: true, role: "muted" },
          { from: "rt", to: "m", role: "subject" },
        ],
      },
    },
    {
      label: "Indexing, offline",
      kind: "Step",
      body: [
        "The filing half runs whenever documents change. Each document is cut into pages, each page is embedded, and the vector is filed next to the text it came from.",
        "File the text, not only the vector. The answering step needs the words, and the id of the source document is what lets the answer carry a citation.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "d", label: "documents", x: 0, y: 2.3, w: 2.8 },
          { id: "c", label: "chunk", sub: "500 tokens", x: 3.3, y: 2.3, w: 2.4 },
          { id: "e", label: "embed", x: 6.2, y: 2.3, w: 2.4 },
          {
            id: "i",
            label: "index",
            sub: "vectors + text",
            x: 9.1,
            y: 2.3,
            w: 2.8,
            role: "subject",
          },
        ],
        edges: [
          { from: "d", to: "c" },
          { from: "c", to: "e" },
          { from: "e", to: "i" },
        ],
      },
    },
    {
      label: "Answering, per request",
      kind: "Step",
      body: [
        "At request time the question is embedded, the index returns the nearest pages, and those pages are pasted into the prompt above the question.",
        "The model is not searching anything. It is reading what your code chose to put in front of it, and answering from that.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "q", label: "question", x: 0, y: 2.3, w: 2.2 },
          { id: "s", label: "search", sub: "embed + index", x: 2.45, y: 2.3, w: 2.2 },
          { id: "t", label: "top 5", sub: "chunks", x: 4.9, y: 2.3, w: 2.2 },
          {
            id: "p",
            label: "prompt",
            sub: "docs + question",
            x: 7.35,
            y: 2.3,
            w: 2.2,
            role: "subject",
          },
          { id: "m", label: "model", x: 9.8, y: 2.3, w: 2.2 },
        ],
        edges: [
          { from: "q", to: "s" },
          { from: "s", to: "t" },
          { from: "t", to: "p" },
          { from: "p", to: "m" },
        ],
      },
    },
    {
      label: "Retrieval caps the answer",
      kind: "Limit",
      body: [
        "If the page holding the answer is never fetched, no amount of prompt wording recovers it. Retrieval recall is the ceiling on answer quality.",
        "So measure the two separately. Score retrieval by whether the right page appeared in the top k, and only then ask whether the model used it correctly.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "recall 0.5", value: 48, role: "compare" },
          { label: "recall 0.7", value: 64 },
          { label: "recall 0.9", value: 80 },
          { label: "recall 1.0", value: 86, role: "subject" },
        ],
        yMax: 100,
        yLabel: "answers correct, %",
      },
    },
    {
      label: "Chunking decides what is findable",
      kind: "Step",
      body: [
        "The chunk is the page, and the page is the unit that gets fetched. Too small and it loses the context that made it meaningful; too large and one embedding has to stand for several unrelated ideas.",
        "Split on structure wherever the documents have any: headings, sections, function boundaries. Overlapping a sentence or two between neighbours is cheap insurance against splitting an answer in half.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "200 tok", value: 68, role: "bad" },
          { label: "500 tok", value: 79, role: "good" },
          { label: "1,000 tok", value: 74 },
          { label: "2,000 tok", value: 61, role: "bad" },
        ],
        yMax: 100,
        yLabel: "answers correct, % (chunk size)",
      },
    },
    {
      label: "Rerank and hybrid",
      kind: "Variation",
      body: [
        "Fetching 50 pages cheaply and then reading those 50 carefully beats fetching 5 and hoping. A reranker reads the query and the page together, which an embedding cannot do.",
        "It costs one more model call per request. Measure it: where recall is the bottleneck, it moves accuracy more than any rewording of the prompt.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "q", label: "query", x: 0, y: 2.3, w: 2.2 },
          { id: "v", label: "top 50", sub: "vector", x: 2.45, y: 2.3, w: 2.2 },
          {
            id: "r",
            label: "rerank",
            sub: "cross-encoder",
            x: 4.9,
            y: 2.3,
            w: 2.2,
            role: "subject",
          },
          { id: "t", label: "top 5", x: 7.35, y: 2.3, w: 2.2 },
          { id: "p", label: "prompt", x: 9.8, y: 2.3, w: 2.2 },
        ],
        edges: [
          { from: "q", to: "v" },
          { from: "v", to: "r" },
          { from: "r", to: "t" },
          { from: "t", to: "p" },
        ],
      },
    },
    {
      label: "What retrieval adds to the bill",
      kind: "Cost",
      body: [
        "Retrieval turns a 300-token prompt into a 5,000-token one. The input half of the bill grew by more than ten times, and so did time to first token.",
        "Three smaller costs hide behind that: an embedding call per query, an index lookup, and a reranker call if you added one. Each is small. None is zero.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "no retrieval", value: 320, role: "compare" },
          { label: "with 5 chunks", value: 4600, role: "subject" },
        ],
        yLabel: "prompt tokens",
      },
    },
    {
      label: "When it is the wrong tool",
      kind: "Limit",
      body: [
        "Retrieval answers questions whose answer sits on a page. It cannot count, cannot add up, and does not enforce per-user permissions.",
        '"How many tickets did we close last month" is a query against a database. Routed through a vector index it returns five plausible tickets and a confident wrong number.',
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "q", label: "question", x: 0, y: 2.3, w: 2.6 },
          {
            id: "agg",
            label: "how many",
            sub: "query the database",
            x: 3.4,
            y: 0.9,
            w: 3.6,
            role: "subject",
          },
          {
            id: "txt",
            label: "what does it say",
            sub: "retrieve passages",
            x: 3.4,
            y: 3.6,
            w: 3.6,
          },
          { id: "out", label: "answer", x: 8, y: 2.3, w: 2.4 },
        ],
        edges: [
          { from: "q", to: "agg", role: "subject" },
          { from: "q", to: "txt" },
          { from: "agg", to: "out", role: "subject" },
          { from: "txt", to: "out" },
        ],
      },
      note: {
        title: "Permissions are yours to enforce",
        text: "Filter by the user's access before the search, not after. A reranked list of documents they are not allowed to see is a leak with extra steps.",
      },
    },
  ],
};

export const contextEngineering: Lesson = {
  id: "context-engineering",
  title: "Context Engineering",
  summary: "Deciding what goes in the window, in what order, and what it costs to keep.",
  steps: [
    {
      label: "The prompt is assembled",
      kind: "Concept",
      body: [
        "Nothing walks onto the desk by itself. Code of yours decides what is laid out there, in what order, and what comes off when the space runs short.",
        "<strong>Context engineering</strong> is that code. It is a build step that runs on every request, and it deserves the same treatment as any other build step.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "sys", label: "system", x: 0, y: 0.4, w: 2.4 },
          { id: "hist", label: "history", x: 0, y: 2, w: 2.4 },
          { id: "docs", label: "retrieved", x: 0, y: 3.6, w: 2.4 },
          {
            id: "asm",
            label: "assemble",
            sub: "order + budget",
            x: 4,
            y: 2,
            w: 3,
            role: "subject",
          },
          { id: "req", label: "request", x: 8.4, y: 2, w: 2.6 },
        ],
        edges: [
          { from: "sys", to: "asm" },
          { from: "hist", to: "asm" },
          { from: "docs", to: "asm" },
          { from: "asm", to: "req" },
        ],
      },
    },
    {
      label: "Anatomy of a request",
      kind: "Step",
      body: [
        "Five things go down: instructions, tool descriptions, the conversation so far, retrieved context, and the user's actual question.",
        "Tool descriptions are the part people forget. Twelve tools with generous descriptions can outweigh the question by a factor of ten, on every turn.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "system", value: 900 },
          { label: "tools", value: 1400, role: "subject" },
          { label: "history", value: 2200 },
          { label: "retrieved", value: 4100 },
          { label: "question", value: 120, role: "compare" },
        ],
        yLabel: "tokens",
      },
    },
    {
      label: "Order is not neutral",
      kind: "Step",
      body: [
        "Lay the parts that never change at the far side of the desk and the parts that change every request nearest to hand.",
        "That ordering pays twice. The question ends up last, where models attend to it most reliably, and the unchanged front of the layout is exactly what prompt caching can reuse.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "a", label: "system", sub: "stable", x: 0, y: 2.3, w: 2.2 },
          { id: "b", label: "tools", sub: "stable", x: 2.45, y: 2.3, w: 2.2 },
          { id: "c", label: "history", sub: "grows", x: 4.9, y: 2.3, w: 2.2 },
          { id: "d", label: "retrieved", sub: "per request", x: 7.35, y: 2.3, w: 2.2 },
          { id: "e", label: "question", sub: "last", x: 9.8, y: 2.3, w: 2.2, role: "subject" },
        ],
        edges: [
          { from: "a", to: "b" },
          { from: "b", to: "c" },
          { from: "c", to: "d" },
          { from: "d", to: "e" },
        ],
      },
    },
    {
      label: "Compaction",
      kind: "Step",
      body: [
        "When history outgrows its share, replace the oldest turns with a summary. That costs one extra model call and a few hundred tokens to carry forward.",
        "It also loses things. Exact numbers, file paths and decisions get smoothed away, so keep the most recent turns word for word and summarise only what sits behind them.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "h", label: "old turns", sub: "9,400 tokens", x: 0, y: 2.3, w: 2.8 },
          {
            id: "s",
            label: "summarise",
            sub: "one model call",
            x: 3.2,
            y: 2.3,
            w: 2.8,
            role: "subject",
          },
          { id: "n", label: "summary", sub: "600 tokens", x: 6.4, y: 1, w: 2.6 },
          { id: "k", label: "last 4 turns", sub: "verbatim", x: 6.4, y: 3.6, w: 2.6 },
          { id: "r", label: "request", x: 9.4, y: 2.3, w: 2.4 },
        ],
        edges: [
          { from: "h", to: "s" },
          { from: "s", to: "n" },
          { from: "n", to: "r" },
          { from: "k", to: "r" },
        ],
      },
    },
    {
      label: "Subtract and measure",
      kind: "Step",
      body: [
        "The useful test is subtraction. Take a section off the desk, run the eval set, and see whether the score moves.",
        "Most prompts shrink by half with no measurable loss. Whatever survives that test is the part that was doing work.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "before", value: 8600, role: "compare" },
          { label: "after", value: 3100, role: "good" },
        ],
        yLabel: "prompt tokens",
      },
      facts: {
        rows: [
          ["Before", "8,600 tokens"],
          ["After", "3,100 tokens"],
          ["Eval score", "unchanged"],
        ],
      },
    },
    {
      label: "Keep the prefix stable",
      kind: "Step",
      body: [
        "Prompt caching matches on an exact prefix. One timestamp at the top of the system message invalidates everything after it, on every request.",
        "Move the clock, the request id and the user's name to the end. The gain is a cheaper and faster prefill, which the inference-cost lesson takes apart.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "p", label: "stable prefix", sub: "cache hit", x: 0, y: 2.3, w: 3.4, role: "good" },
          {
            id: "v",
            label: "volatile tail",
            sub: "recomputed",
            x: 4,
            y: 2.3,
            w: 3.4,
            role: "compare",
          },
          { id: "m", label: "model", x: 8, y: 2.3, w: 2.6 },
        ],
        edges: [
          { from: "p", to: "v" },
          { from: "v", to: "m" },
        ],
      },
    },
    {
      label: "Retrieved text is untrusted",
      kind: "Limit",
      body: [
        "Anything laid on the desk is read as instruction-shaped text. A retrieved page, a ticket comment or a source file can contain a sentence addressed to the model.",
        "The defence is not a sterner system prompt. It is treating model output as untrusted input: validate tool arguments, scope credentials narrowly, and require confirmation for anything destructive.",
      ],
      state: {
        kind: "flow",
        nodes: [
          {
            id: "d",
            label: "document",
            sub: "from the web",
            x: 0,
            y: 2.3,
            w: 2.8,
            role: "subject",
          },
          { id: "p", label: "prompt", x: 3.4, y: 2.3, w: 2.4 },
          { id: "m", label: "model", x: 6.4, y: 2.3, w: 2.4 },
          {
            id: "t",
            label: "tool call",
            sub: "not yours",
            x: 9.4,
            y: 2.3,
            w: 2.4,
            dashed: true,
            role: "bad",
          },
        ],
        edges: [
          { from: "d", to: "p" },
          { from: "p", to: "m" },
          { from: "m", to: "t", label: "injected", dashed: true, role: "bad" },
        ],
      },
      note: {
        title: "The boundary that matters",
        text: "Retrieved text and tool results lie on the same desk as your instructions, with no tag separating them. Only your code can tell them apart.",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "A prompt assembled by code is a build artifact. Version it, diff it, and run it against a fixed set before it ships.",
        "Two numbers decide whether a change is an improvement: the eval score and the token count. A change that raises the first without raising the second is rare, and worth keeping.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "c", label: "prompt v7", x: 0, y: 2.3, w: 2.6 },
          { id: "e", label: "eval set", sub: "fixed", x: 3.4, y: 2.3, w: 2.6 },
          {
            id: "d",
            label: "diff",
            sub: "score + tokens",
            x: 6.8,
            y: 2.3,
            w: 2.8,
            role: "subject",
          },
          { id: "s", label: "ship", x: 10, y: 2.3, w: 2 },
        ],
        edges: [
          { from: "c", to: "e" },
          { from: "e", to: "d" },
          { from: "d", to: "s" },
        ],
      },
    },
  ],
};

export const toolCalling: Lesson = {
  id: "tool-calling",
  title: "Tool Calling",
  summary: "Letting a model act, and the failure modes that arrive with it.",
  steps: [
    {
      label: "The model asks, your code acts",
      kind: "Concept",
      body: [
        "A model cannot call anything. It fills in a form naming a tool and its arguments and slides it across a counter, and the code on your side of the counter decides whether to run it.",
        "The result is written back into the conversation and the model is asked again. <strong>Tool calling</strong> is that exchange, repeated until the model answers without filing a form.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "m", label: "model", x: 0, y: 2.3, w: 2.2 },
          { id: "c", label: "tool call", sub: "name + args", x: 2.45, y: 2.3, w: 2.2 },
          { id: "r", label: "your code", sub: "runs it", x: 4.9, y: 2.3, w: 2.2, role: "subject" },
          { id: "res", label: "result", sub: "JSON", x: 7.35, y: 2.3, w: 2.2 },
          { id: "m2", label: "model", sub: "again", x: 9.8, y: 2.3, w: 2.2 },
        ],
        edges: [
          { from: "m", to: "c" },
          { from: "c", to: "r" },
          { from: "r", to: "res" },
          { from: "res", to: "m2" },
        ],
      },
    },
    {
      label: "The schema is prompt",
      kind: "Cost",
      body: [
        "The blank forms go across the counter too. Tool names, descriptions and parameter schemas are serialised into every request, and they are billed as prompt.",
        "They are also instructions. A description that says what a tool is for and when not to reach for it does more for selection accuracy than any amount of system-prompt scolding.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "4 tools", value: 700, role: "compare" },
          { label: "12 tools", value: 2100 },
          { label: "30 tools", value: 5200, role: "subject" },
        ],
        yLabel: "schema tokens per request",
      },
    },
    {
      label: "One question, three round trips",
      kind: "Step",
      body: [
        "A single user question becomes several model calls. Each one is a full request with the whole conversation attached.",
        "Latency stacks the same way. Three round trips plus two tool executions is the floor for a question that needed one lookup.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "t1", label: "turn 1", sub: "asks for a tool", x: 0, y: 2.3, w: 2.6 },
          { id: "t2", label: "turn 2", sub: "reads the result", x: 3.1, y: 2.3, w: 2.6 },
          { id: "t3", label: "turn 3", sub: "answers", x: 6.2, y: 2.3, w: 2.6 },
          {
            id: "tn",
            label: "more turns",
            sub: "until no call",
            x: 9.3,
            y: 2.3,
            w: 2.6,
            dashed: true,
          },
        ],
        edges: [
          { from: "t1", to: "t2" },
          { from: "t2", to: "t3" },
          { from: "t3", to: "tn", dashed: true },
        ],
      },
    },
    {
      label: "Every turn resends everything",
      kind: "Cost",
      body: [
        "Filed forms and their results stay in the conversation, so turn four pays for the results of turns one through three.",
        "One oversized result poisons everything after it. Fifty thousand tokens of JSON returned on turn two is fifty thousand tokens on every turn that follows.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "turn 1", value: 2400, role: "compare" },
          { label: "turn 2", value: 3900 },
          { label: "turn 3", value: 6700 },
          { label: "turn 4", value: 9200, role: "subject" },
        ],
        yLabel: "prompt tokens on that turn",
      },
      facts: {
        rows: [
          ["Four turns", "22,200 prompt tokens"],
          ["The question", "40 tokens"],
          ["The answer", "310 tokens"],
        ],
      },
    },
    {
      label: "How it fails",
      kind: "Limit",
      body: [
        "Four failures cover most of it. The wrong form. A required field invented out of nothing. The same form filed five times because the result did not help.",
        "And the fourth: a tool error handed back as plain text, which the model then tries to interpret and work around.",
        "None of these is fully fixable by prompting. They are the normal output distribution of a system that guesses.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "m", label: "model", x: 0, y: 2, w: 2.4 },
          { id: "a", label: "wrong tool", x: 3.2, y: 0.4, w: 2.8, dashed: true, role: "bad" },
          { id: "b", label: "invented arg", x: 3.2, y: 2, w: 2.8, dashed: true, role: "bad" },
          { id: "c", label: "same call, x5", x: 3.2, y: 3.6, w: 2.8, dashed: true, role: "bad" },
          {
            id: "e",
            label: "error text",
            sub: "back in the prompt",
            x: 7.2,
            y: 2,
            w: 3.6,
            role: "bad",
          },
        ],
        edges: [
          { from: "m", to: "a", dashed: true, role: "bad" },
          { from: "m", to: "b", dashed: true, role: "bad" },
          { from: "m", to: "c", dashed: true, role: "bad" },
          { from: "a", to: "e", dashed: true, role: "bad" },
          { from: "b", to: "e", dashed: true, role: "bad" },
          { from: "c", to: "e", dashed: true, role: "bad" },
        ],
      },
    },
    {
      label: "Validate at the boundary",
      kind: "Step",
      body: [
        "Treat every form as a request from an untrusted client, because that is what it is. Check the fields against the schema, check them against the caller's permissions, and reject rather than coerce.",
        "Keep tools few, narrow and idempotent. A tool that can run twice without harm turns a retry from an incident into a no-op.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "c", label: "tool call", x: 0, y: 2.3, w: 2.2 },
          { id: "v", label: "validate", sub: "schema", x: 2.45, y: 2.3, w: 2.2, role: "subject" },
          { id: "a", label: "authorise", sub: "the caller", x: 4.9, y: 2.3, w: 2.2 },
          { id: "r", label: "run", x: 7.35, y: 2.3, w: 2.2 },
          { id: "s", label: "shape", sub: "then return", x: 9.8, y: 2.3, w: 2.2 },
        ],
        edges: [
          { from: "c", to: "v" },
          { from: "v", to: "a" },
          { from: "a", to: "r" },
          { from: "r", to: "s" },
        ],
      },
      note: {
        title: "Reject, do not repair",
        text: "Silently fixing a malformed argument hides the failure and trains nothing. An explicit error gives the model one clear chance to correct itself.",
      },
    },
    {
      label: "Bound the results",
      kind: "Limit",
      body: [
        "Tools return whatever the API returned. A list endpoint with 200 records and 40 fields each is tens of thousands of tokens, nearly all of them irrelevant.",
        "Shape the result for the model: the fields that matter, one page at a time, and a count of what was left out. The model cannot ask for less, so the tool has to decide.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "raw JSON", value: 48000, role: "bad" },
          { label: "after shaping", value: 900, role: "good" },
        ],
        yLabel: "tokens returned to the model",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Tool calling is where a model stops being a text box and becomes part of a system. The failure surface moves into your code, which is the good news: your code can be tested.",
        "Log every call with its arguments, its token cost and its outcome. Turns per completed task is the number that says whether the loop is converging.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "loop", label: "tool loop", x: 0, y: 2.3, w: 2.8 },
          {
            id: "log",
            label: "log per call",
            sub: "tokens, ms, errors",
            x: 3.4,
            y: 2.3,
            w: 3.6,
            role: "subject",
          },
          { id: "m", label: "metrics", sub: "turns per task", x: 7.6, y: 2.3, w: 3.2 },
        ],
        edges: [
          { from: "loop", to: "log" },
          { from: "log", to: "m" },
        ],
      },
    },
  ],
};

export const agents: Lesson = {
  id: "agents",
  title: "Agents",
  summary: "A loop that decides its own length, and a bill that grows faster than you expect.",
  steps: [
    {
      label: "A loop with a stopping condition",
      kind: "Concept",
      body: [
        'Hand someone a shopping list and you know how many shops they will visit. Hand them "get what we need for dinner" and they decide.',
        "An <strong>agent</strong> is a tool-calling loop that runs until a goal is met, rather than until the model stops asking. That is the whole difference, and it is why the cost model changes: you no longer control how many model calls one request makes.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "g", label: "goal", x: 0, y: 2.3, w: 2.2 },
          { id: "p", label: "plan", x: 2.45, y: 2.3, w: 2.2 },
          { id: "a", label: "act", sub: "a tool call", x: 4.9, y: 2.3, w: 2.2 },
          { id: "o", label: "observe", sub: "the result", x: 7.35, y: 2.3, w: 2.2 },
          {
            id: "s",
            label: "done?",
            sub: "or plan again",
            x: 9.8,
            y: 2.3,
            w: 2.2,
            dashed: true,
            role: "subject",
          },
        ],
        edges: [
          { from: "g", to: "p" },
          { from: "p", to: "a" },
          { from: "a", to: "o" },
          { from: "o", to: "s", dashed: true },
        ],
      },
    },
    {
      label: "The loop multiplies tokens",
      kind: "Cost",
      body: [
        "The runner carries no memory of their own. Every time they call in for a decision they read out everything that has happened so far, so each turn is longer than the last. Prompt tokens grow roughly with the square of the number of turns.",
        "A twenty-turn task is not twenty times a one-turn task. It is closer to a hundred and seventy times, and nothing in the API warns you.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "turn 1", value: 3100, role: "compare" },
          { label: "turn 5", value: 13400 },
          { label: "turn 10", value: 26300 },
          { label: "turn 20", value: 52000, role: "bad" },
        ],
        yLabel: "prompt tokens on that turn",
      },
      facts: {
        rows: [
          ["Turn 1", "3,100 prompt tokens"],
          ["Turn 20", "52,000 prompt tokens"],
          ["All 20 turns", "about 550,000"],
        ],
      },
      note: {
        title: "Where the growth comes from",
        text: "Every turn resends every earlier observation. Trimming or summarising tool results is the single largest lever on what an agent costs.",
      },
    },
    {
      label: "Price the task, not the token",
      kind: "Cost",
      body: [
        "Tokens per request is the wrong denominator. The thing being bought is a finished errand.",
        "Model B here looks 44% cheaper per task and is 16% more expensive per success. A cheaper token that needs more turns and succeeds less often is not a cheaper system.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "A: task", value: 550, muted: true, role: "muted" },
          { label: "A: success", value: 764, role: "good" },
          { label: "B: task", value: 310, muted: true, role: "muted" },
          { label: "B: success", value: 886, role: "bad" },
        ],
        yLabel: "thousand tokens",
      },
      facts: {
        rows: [
          ["Model A", "550k tokens, 72% success"],
          ["Model A, per success", "764k tokens"],
          ["Model B", "310k tokens, 35% success"],
          ["Model B, per success", "886k tokens"],
        ],
      },
    },
    {
      label: "Retries are on the bill",
      kind: "Cost",
      body: [
        "The successful path is rarely the largest line. Failed attempts, the same file read three times, and a verification pass at the end all consume the same tokens as useful work.",
        "Count them separately. A system where two thirds of the spend sits in discarded attempts is a normal system, not a broken one, but nothing improves until the lines are split apart.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "useful path", value: 180, role: "subject" },
          { label: "failed attempts", value: 240, role: "bad" },
          { label: "verification", value: 90 },
        ],
        yLabel: "thousand tokens per task",
      },
    },
    {
      label: "Errors compound",
      kind: "Limit",
      body: [
        "A step that succeeds 95% of the time is a good step. Twenty of them in a row succeed 36% of the time.",
        "This is why long autonomous runs fail in ways that look baffling. Nothing broke. The arithmetic ran out. Shorter loops with checkpoints beat longer loops with better prompts.",
      ],
      state: {
        kind: "graph",
        f: (x: number) => 0.95 ** x,
        g: (x: number) => 0.99 ** x,
        domain: [0, 30],
        yRange: [0, 1.05],
        points: [
          { x: 10, label: "0.60" },
          { x: 20, label: "0.36", role: "bad" },
        ],
        xLabel: "steps",
        yLabel: "chance the task completes",
      },
    },
    {
      label: "Bound the loop",
      kind: "Step",
      body: [
        "Give every run three ceilings: turns, tokens and wall-clock time. Whichever is hit first, stop and report what was done.",
        "A run that halts at 80% with a clear account of where it stopped is more useful than one that burns four times the budget discovering it cannot finish.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "l", label: "loop", x: 0, y: 2, w: 2.4 },
          { id: "a", label: "max turns", sub: "hard stop", x: 3.2, y: 0.4, w: 3 },
          { id: "b", label: "token budget", sub: "per task", x: 3.2, y: 2, w: 3 },
          { id: "c", label: "wall clock", sub: "per task", x: 3.2, y: 3.6, w: 3 },
          { id: "s", label: "halt", sub: "report partial", x: 7.4, y: 2, w: 3, role: "good" },
        ],
        edges: [
          { from: "l", to: "a" },
          { from: "l", to: "b" },
          { from: "l", to: "c" },
          { from: "a", to: "s" },
          { from: "b", to: "s" },
          { from: "c", to: "s" },
        ],
      },
    },
    {
      label: "When a loop is the wrong shape",
      kind: "Limit",
      body: [
        "If you can write the shopping list, write the shopping list. A fixed pipeline is cheaper, faster, testable, and fails in ways you can enumerate.",
        "A loop earns its cost only when the sequence genuinely depends on what is discovered along the way. That is a smaller set of problems than the demos suggest.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "t", label: "task", x: 0, y: 2.3, w: 2.2 },
          {
            id: "k",
            label: "steps known",
            sub: "write a pipeline",
            x: 3,
            y: 0.9,
            w: 3.6,
            role: "good",
          },
          {
            id: "u",
            label: "steps unknown",
            sub: "use a loop",
            x: 3,
            y: 3.6,
            w: 3.6,
            role: "compare",
          },
          { id: "o", label: "result", x: 7.4, y: 2.3, w: 2.4 },
        ],
        edges: [
          { from: "t", to: "k", role: "good" },
          { from: "t", to: "u", role: "compare" },
          { from: "k", to: "o", role: "good" },
          { from: "u", to: "o", role: "compare" },
        ],
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Four numbers say whether an agent works: turns per task, tokens per task, task success rate, and cost per success.",
        "Only the last is a business number, and it is the only one that moves when you change models. Track it per task type, because one expensive category usually explains most of the invoice.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "r", label: "agent run", x: 0, y: 2, w: 2.6 },
          { id: "g", label: "trace", sub: "every call", x: 3.2, y: 2, w: 2.6 },
          { id: "m1", label: "turns / task", x: 6.6, y: 0.4, w: 3 },
          { id: "m2", label: "tokens / task", x: 6.6, y: 2, w: 3 },
          { id: "m3", label: "cost / success", x: 6.6, y: 3.6, w: 3, role: "subject" },
        ],
        edges: [
          { from: "r", to: "g" },
          { from: "g", to: "m1" },
          { from: "g", to: "m2" },
          { from: "g", to: "m3", role: "subject" },
        ],
      },
    },
  ],
};

export const evals: Lesson = {
  id: "evals",
  title: "Evals",
  summary: "Measuring whether a change helped, and the four ways people fool themselves.",
  steps: [
    {
      label: "Without a number it is a guess",
      kind: "Concept",
      body: [
        "Prompt changes feel like improvements. Three examples look better, the change ships, and three others get worse somewhere nobody is looking.",
        "An <strong>eval</strong> is an exam paper written in advance: a fixed set of inputs, and a mark scheme that says what counts as a pass before you touch anything. It turns an argument about wording into a number that either moves or does not.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "prompt v3", value: 71, role: "compare" },
          { label: "prompt v4", value: 74, role: "subject" },
        ],
        yMax: 100,
        yLabel: "pass rate, %",
      },
    },
    {
      label: "What one is made of",
      kind: "Step",
      body: [
        "Three parts: a frozen set of questions, a definition of an acceptable answer for each, and a marker that runs without a human in the loop.",
        "Sit the whole system for the paper, not the model alone. Retrieval, prompt assembly and output parsing are where most regressions actually live.",
      ],
      state: {
        kind: "flow",
        nodes: [
          {
            id: "c",
            label: "fixed cases",
            sub: "inputs + checks",
            x: 0,
            y: 2.3,
            w: 3,
            role: "subject",
          },
          { id: "r", label: "run", sub: "the whole system", x: 3.6, y: 2.3, w: 3 },
          { id: "s", label: "score", sub: "per case", x: 7.2, y: 2.3, w: 2.2 },
          { id: "o", label: "report", sub: "one number", x: 9.8, y: 2.3, w: 2.2 },
        ],
        edges: [
          { from: "c", to: "r" },
          { from: "r", to: "s" },
          { from: "s", to: "o" },
        ],
      },
    },
    {
      label: "Testing on what you tuned",
      kind: "Limit",
      body: [
        "The examples you stared at while writing the prompt are not a test set. The prompt was fitted to them, one edit at a time, which is sitting an exam on the questions you practised.",
        "Split before you start. A held-out set that you look at only to measure, and never to debug, is the only one whose number means anything.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "tuned set", value: 91, role: "bad" },
          { label: "held out", value: 68, role: "good" },
        ],
        yMax: 100,
        yLabel: "pass rate, %",
      },
    },
    {
      label: "Judging with the same family",
      kind: "Limit",
      body: [
        "A model judging its own family shares its blind spots. It rewards fluent, well-formatted answers and misses the same factual errors the generator made.",
        "Use a judge, but calibrate it. Mark a couple of hundred answers by hand, measure how often the judge agrees, and measure again after any model change.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "o", label: "output", x: 0, y: 2.3, w: 2.4 },
          {
            id: "j",
            label: "model judge",
            sub: "same family",
            x: 3.2,
            y: 0.9,
            w: 3.2,
            dashed: true,
            role: "compare",
          },
          {
            id: "h",
            label: "human labels",
            sub: "200 cases",
            x: 3.2,
            y: 3.6,
            w: 3.2,
            role: "subject",
          },
          { id: "a", label: "agreement", x: 7.6, y: 2.3, w: 2.8 },
        ],
        edges: [
          { from: "o", to: "j", dashed: true, role: "compare" },
          { from: "o", to: "h", role: "subject" },
          { from: "j", to: "a", dashed: true, role: "compare" },
          { from: "h", to: "a", role: "subject" },
        ],
      },
    },
    {
      label: "Twenty cases measure nothing",
      kind: "Limit",
      body: [
        "On a twenty-question paper, one question is five points. An improvement from 80% to 85% is one case changing its mind.",
        "The half-width of a 95% interval at 20 cases is about 22 points. At 400 cases it is about 5. Below that, the honest report is that nothing was learned.",
      ],
      state: {
        kind: "graph",
        f: (x: number) => 1.96 * Math.sqrt(0.25 / x),
        domain: [0, 400],
        yRange: [0, 0.35],
        points: [
          { x: 20, label: "+/- 22 pts", role: "bad" },
          { x: 100, label: "+/- 10" },
          { x: 400, label: "+/- 5", role: "good" },
        ],
        xLabel: "cases in the set",
        yLabel: "95% interval, half-width",
      },
    },
    {
      label: "Score what can be scored",
      kind: "Step",
      body: [
        "Most of what matters has a mark scheme that needs no judgment. Does the JSON parse. Does it match the schema. Was the right document retrieved. Is the number equal to the number.",
        "Save the model judge for what is genuinely a question of quality, which is usually a smaller slice of the paper than it first appears.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "exact match", value: 40 },
          { label: "schema valid", value: 25 },
          { label: "retrieval hit", value: 20 },
          { label: "model judge", value: 15, role: "subject" },
        ],
        yMax: 50,
        yLabel: "share of checks, %",
      },
    },
    {
      label: "Evals cost tokens",
      kind: "Cost",
      body: [
        "An exam paper is a workload. Six hundred cases through a retrieval pipeline and a judge is a real bill, several times a day.",
        "Run a short paper on every change and the full one before release. A suite too slow to run before a release stops being run at all.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "smoke, 40", value: 0.12, role: "subject" },
          { label: "full, 600", value: 1.8, role: "compare" },
        ],
        yLabel: "million tokens per run",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "An eval suite is a regression gate, not a leaderboard. Its job is to stop a change that makes things worse and let through one that does not.",
        "Once it exists, a model upgrade becomes a measurement instead of a migration. That is the whole return on building it.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "c", label: "change", x: 0, y: 2.3, w: 2.2 },
          { id: "s", label: "smoke set", x: 2.45, y: 2.3, w: 2.2 },
          { id: "f", label: "full set", x: 4.9, y: 2.3, w: 2.2 },
          {
            id: "g",
            label: "gate",
            sub: "no regression",
            x: 7.35,
            y: 2.3,
            w: 2.2,
            role: "subject",
          },
          { id: "p", label: "ship", x: 9.8, y: 2.3, w: 2.2 },
        ],
        edges: [
          { from: "c", to: "s" },
          { from: "s", to: "f" },
          { from: "f", to: "g" },
          { from: "g", to: "p" },
        ],
      },
      note: {
        title: "The suite grows from the bug tracker",
        text: "Every production failure worth fixing becomes a case. That is a better source of test data than imagination.",
      },
    },
  ],
};

export const inferenceCost: Lesson = {
  id: "inference-cost",
  title: "Inference Cost",
  summary: "Where the money goes: prefill, decode, the KV cache, and batching.",
  steps: [
    {
      label: "Two phases, not one",
      kind: "Concept",
      body: [
        "A request runs in two phases with different physics. <strong>Prefill</strong> reads the whole order in one go; decode produces the output one item at a time.",
        "Almost every question about cost or latency answers itself once you know which of the two phases it is about.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "p", label: "prompt", x: 0, y: 2.3, w: 2.2 },
          {
            id: "pf",
            label: "prefill",
            sub: "all at once",
            x: 2.45,
            y: 2.3,
            w: 2.2,
            role: "subject",
          },
          { id: "ft", label: "first token", x: 4.9, y: 2.3, w: 2.2 },
          {
            id: "dc",
            label: "decode",
            sub: "one at a time",
            x: 7.35,
            y: 2.3,
            w: 2.2,
            role: "compare",
          },
          { id: "o", label: "output", x: 9.8, y: 2.3, w: 2.2 },
        ],
        edges: [
          { from: "p", to: "pf", role: "subject" },
          { from: "pf", to: "ft", role: "subject" },
          { from: "ft", to: "dc", role: "compare" },
          { from: "dc", to: "o", role: "compare" },
        ],
      },
    },
    {
      label: "Prefill",
      kind: "Step",
      body: [
        "Prefill reads every prompt token in one pass and fills the attention cache. It is compute-bound and parallel, which is why 4,000 input tokens take far less time than 4,000 output tokens.",
        "Time to first token is essentially prefill time. Which phase dominates depends entirely on the shape of the request, as the short-prompt and long-prompt cases here show.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "A: prefill", value: 6, role: "subject" },
          { label: "A: decode", value: 94, role: "compare" },
          { label: "B: prefill", value: 71, role: "subject" },
          { label: "B: decode", value: 29, role: "compare" },
        ],
        yMax: 100,
        yLabel: "share of latency, % (A: short prompt, B: long)",
      },
    },
    {
      label: "Decode",
      kind: "Step",
      body: [
        "Decode runs one forward pass per output token, and each pass reads the entire weight set out of memory. That walk through memory is the cost, not the arithmetic at the end of it, so the limit is bandwidth.",
        "That is why output tokens are slower and priced higher than input tokens. Cutting 200 tokens of output saves more wall-clock time than cutting 200 tokens of input.",
      ],
      state: {
        kind: "flow",
        nodes: [
          {
            id: "p1",
            label: "pass 1",
            sub: "reads weights",
            x: 0,
            y: 2.3,
            w: 2.2,
            role: "subject",
          },
          { id: "t1", label: "token 1", x: 2.45, y: 2.3, w: 2.2 },
          {
            id: "p2",
            label: "pass 2",
            sub: "reads weights",
            x: 4.9,
            y: 2.3,
            w: 2.2,
            role: "subject",
          },
          { id: "t2", label: "token 2", x: 7.35, y: 2.3, w: 2.2 },
          { id: "pn", label: "and on", sub: "per token", x: 9.8, y: 2.3, w: 2.2, dashed: true },
        ],
        edges: [
          { from: "p1", to: "t1" },
          { from: "t1", to: "p2" },
          { from: "p2", to: "t2" },
          { from: "t2", to: "pn", dashed: true },
        ],
      },
    },
    {
      label: "The KV cache",
      kind: "Concept",
      body: [
        "Attention needs the keys and values of every earlier token. Recomputing them at each step would be quadratic work, so they are kept to hand in memory: the <strong>KV cache</strong>.",
        "Its size is linear in sequence length and in batch size, and it is usually what limits how many requests a serving node can hold at once.",
        "Long contexts do not only cost more tokens. They cost GPU memory that could have held another request.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "1k tokens", value: 0.13, role: "compare" },
          { label: "8k", value: 1 },
          { label: "32k", value: 4 },
          { label: "128k", value: 16, role: "bad" },
        ],
        yLabel: "GB of KV cache, one request",
      },
      facts: {
        rows: [
          ["Per token", "2 x layers x kv heads x head dim x 2 bytes"],
          ["Example config", "32 layers, 8 kv heads, 128 dims"],
          ["Which is", "128 KiB per token"],
          ["At 32k tokens", "4 GB, for one request"],
        ],
      },
    },
    {
      label: "Prompt caching",
      kind: "Step",
      body: [
        "If two requests begin with exactly the same lines, the prefill work for those lines can be reused. Providers expose this as prompt caching and bill cached input at a lower rate than fresh input.",
        "The constraint is that the match is a prefix, byte for byte. A system prompt and tool schemas at the front are cacheable; the same content placed after a timestamp is not.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "r", label: "request", x: 0, y: 2.3, w: 2.2 },
          { id: "m", label: "prefix match", x: 2.45, y: 2.3, w: 2.2 },
          { id: "k", label: "cached KV", sub: "no prefill", x: 4.9, y: 2.3, w: 2.2, role: "good" },
          {
            id: "t",
            label: "new tail",
            sub: "prefilled",
            x: 7.35,
            y: 2.3,
            w: 2.2,
            role: "compare",
          },
          { id: "d", label: "decode", x: 9.8, y: 2.3, w: 2.2 },
        ],
        edges: [
          { from: "r", to: "m" },
          { from: "m", to: "k", role: "good" },
          { from: "k", to: "t", role: "compare" },
          { from: "t", to: "d" },
        ],
      },
      note: {
        title: "One byte ends the hit",
        text: "A cache hit stops at the first byte that differs. Ordering the window stable-first is the entire technique.",
      },
    },
    {
      label: "Batching",
      kind: "Step",
      body: [
        "One walk through memory serves one request or sixty-four. Running many together splits the cost of that walk between them, so throughput climbs steeply at first.",
        "It flattens once memory bandwidth saturates, and individual requests get slower the whole way up. Batch size is a latency-for-throughput trade, and KV cache memory sets the ceiling on it.",
      ],
      state: {
        kind: "graph",
        f: (x: number) => (8 * x) / (x + 8),
        g: (x: number) => 1 + x / 16,
        domain: [0, 64],
        yRange: [0, 8],
        xLabel: "concurrent requests",
        yLabel: "throughput, relative (dashed: per-request latency)",
      },
    },
    {
      label: "Where the money goes",
      kind: "Cost",
      body: [
        "Before optimising anything, split the bill three ways: uncached input, cached input, and output. The three have different prices and different fixes.",
        "Uncached input is fixed by caching and by retrieving less. Output is fixed by asking for less text and by constraining the response to a schema. Neither is fixed by changing the temperature.",
      ],
      state: {
        kind: "bars",
        bars: [
          { label: "input, fresh", value: 62, role: "subject" },
          { label: "input, cached", value: 8, role: "good" },
          { label: "output", value: 30 },
        ],
        yMax: 70,
        yLabel: "share of spend, %",
      },
    },
    {
      label: "Why this matters",
      kind: "Result",
      body: [
        "Five numbers per request are enough: time to first token, inter-token latency, prompt tokens, completion tokens, and how many of the prompt tokens were cache hits.",
        "Tag them by feature. An invoice is one number. These five, grouped by what they were spent on, are a list of things to go and fix.",
      ],
      state: {
        kind: "flow",
        nodes: [
          { id: "a", label: "app", x: 0, y: 2, w: 2 },
          { id: "g", label: "gateway", x: 2.6, y: 2, w: 2.6, role: "subject" },
          { id: "m", label: "model", x: 6, y: 0.4, w: 2.4 },
          { id: "x", label: "ttft, tokens", sub: "cache hit rate", x: 6, y: 2, w: 3.4 },
          { id: "y", label: "cost / task", sub: "by feature", x: 6, y: 3.6, w: 3.4 },
        ],
        edges: [
          { from: "a", to: "g" },
          { from: "g", to: "m" },
          { from: "g", to: "x", dashed: true },
          { from: "g", to: "y", dashed: true },
        ],
      },
    },
  ],
};
