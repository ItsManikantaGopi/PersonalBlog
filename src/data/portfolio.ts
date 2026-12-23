export const profile = {
  name: "Manikanta Gopi",
  role: "Founding Engineer · Backend & Platform",
  tagline: "I build backend systems that stay reliable as they scale.",
  location: "Hyderabad, India",
  description:
    "Backend, platform and infrastructure engineering focused on cost, performance, reliability and systems that remain understandable in production.",
  intro: [
    "I help startups cut cloud spend, fix backend bottlenecks and ship production-ready products.",
    "Founding engineer at Praja since 2021. I founded its real-time messaging service and media platform, led the move from Azure to AWS, and own the Terraform and GitOps repositories for 34 services on AWS EKS.",
  ],
  github: "https://github.com/ItsManikantaGopi",
  linkedin: "https://www.linkedin.com/in/gopimanikanta/",
  email: "gopimanikanta50@gmail.com",
  site: "https://manikantagopi.com",
  booking: "https://topmate.io/gopi_manikanta",
  medium: "https://medium.com/@gopimanikanta",
};

export const stats = [
  { value: "~5 yrs", label: "backend engineering", detail: "Nov 2021 → present" },
  { value: "34", label: "services on the fleet", detail: "Terraform + Argo CD on AWS EKS" },
  {
    value: "2,330",
    label: "pull requests at Praja",
    detail: "18 repositories · 226 reviewed for others",
  },
  { value: "~30%", label: "off the AWS bill", detail: "≈$600/day → ≈$405–435/day, Oct–Nov 2026" },
];

export const results = [
  {
    value: "~30% / ~$5.5\u20136k/mo",
    label: "AWS bill reduction",
    detail:
      "\u2248$600/day \u2192 \u2248$405\u2013435/day with Karpenter spot-first pools and a 64-vCPU cap, right-sizing and GitOps drift fixes.",
  },
  {
    value: "703 \u2192 ~398 ms",
    label: "Posters-feed p50 latency",
    detail:
      "OpenTelemetry traces found it: OpenSearch p50 ~193 \u2192 51 ms and ~66 \u2192 2 queries per request.",
  },
  {
    value: "1.6 s \u2192 0.38 s",
    label: "GPU background removal p50",
    detail:
      "RMBG-1.4 on ONNX Runtime CUDA with InsightFace SCRFD; 2.2 \u2192 8.4 requests/s per pod.",
  },
  {
    value: "7 ms vs 514 ms",
    label: "Name plates without a browser",
    detail:
      "Go + libvips capture-service instead of headless Chrome, at 16\u201319 MB instead of 390\u2013605 MB.",
  },
  {
    value: "~72% smaller images",
    label: "WebP delivery at ~6.4M requests/day",
    detail: "\u2248200 KB \u2192 \u224855 KB per image; CDN transfer down 60\u201373%.",
  },
  {
    value: "~100\u00d7 cheaper",
    label: "AI poster ranking (o3 \u2192 JEV)",
    detail: "~$383 \u2192 ~$4 a month, and 40\u2013120 s \u2192 5\u20137 s per creative.",
  },
  {
    value: "~1/10 the cost",
    label: "Speech to text on our own cluster",
    detail:
      "A self-hosted model on CPU workers that scale to zero, matching Gemini Flash Lite accuracy in our tests while audio stays in our AWS account.",
  },
  {
    value: "5m05s \u2192 2m37s",
    label: "Rails test check in CI",
    detail:
      "No outside calls in specs and 12 workers on nodes that are ready before the image is built.",
  },
];

export const serviceOffer = [
  {
    title: "Cloud & infrastructure cost review",
    summary:
      "Find the workloads, storage and capacity decisions driving an unexpectedly high cloud bill, then fix the ones that matter.",
    deliverable: "Written findings, a ranked savings plan, and hands-on fixes if you want them.",
  },
  {
    title: "Backend architecture & bottleneck review",
    summary:
      "Trace a slow or unreliable workflow through services, queues, storage and infrastructure to find the constraint that actually matters.",
    deliverable: "Architecture notes, the root cause with evidence, and a prioritised plan.",
  },
  {
    title: "Kubernetes, AWS & migrations",
    summary:
      "Review or set up deployment, autoscaling, GitOps, observability and cloud migrations without a maintenance window.",
    deliverable:
      "A working, documented setup in your repositories \u2014 Terraform, Helm and runbooks.",
  },
  {
    title: "MVP & product builds",
    summary:
      "Design and ship a production-ready product end to end: client, API, data model, background jobs, infrastructure and launch.",
    deliverable: "A deployed product, source code you own, and a handover.",
  },
];

export const engagementSteps = [
  {
    step: "01",
    title: "Free 15-minute intro call",
    detail:
      "Book a slot on Topmate and describe the problem. I tell you honestly whether I can help and what a first step would look like.",
  },
  {
    step: "02",
    title: "Fixed-scope proposal",
    detail:
      "A written scope, timeline and fixed price before any work starts — no open-ended hourly billing surprises.",
  },
  {
    step: "03",
    title: "Delivery & handover",
    detail:
      "Regular written updates, work in your repositories, and documentation so your team owns the result.",
  },
];

export type Product = {
  name: string;
  company: string;
  summary: string;
  status: string;
  href: string;
  stack: string[];
};

export const products: Product[] = [
  {
    name: "SoloSync",
    company: "SoloSyncTech",
    summary:
      "A developer platform for the WhatsApp messaging APIs — connection management, wallet, API keys and production messaging from one workspace.",
    status: "Founder · early access",
    href: "https://app.solosync.live",
    stack: ["APIs", "Queues", "Background jobs", "WhatsApp Business"],
  },
  {
    name: "Nivaro Recruiter",
    company: "SoloSyncTech",
    summary:
      "An AI hiring-operations workspace: resume intelligence, job-specific matching, technical assessments and one structured candidate pipeline.",
    status: "Founder · MVP",
    href: "https://screen.solosync.live",
    stack: ["AI screening", "Multi-tenant workspaces", "Assessments"],
  },
];

export type Problem = {
  title: string;
  summary: string;
  evidence: string;
  href?: string;
};

export const problems: Problem[] = [
  {
    title: "Infrastructure costs are too high",
    summary:
      "Find the expensive workload, storage lifecycle or capacity decision instead of cutting infrastructure blindly.",
    evidence:
      "Cut the AWS bill ~30% (≈$600/day → ≈$405–435/day), found on-demand nodes worth 39% of 14-day EC2 compute at ~14% CPU, and shipped WebP delivery that cut CDN transfer 60–73%.",
    href: "#results",
  },
  {
    title: "Scaling backend workloads",
    summary:
      "Move capacity decisions from guesswork to the signal that actually represents work in the system.",
    evidence:
      "KEDA queue autoscaling for the poster pipeline: 49,995 posters with 0 failures in 3 min 40 s, plus capacity fixes for 2-lakh-user campaigns.",
    href: "#work",
  },
  {
    title: "Distributed systems",
    summary:
      "Design boundaries, fan-out paths and asynchronous workflows without hiding the operational cost.",
    evidence:
      "Founded the real-time messaging service (NestJS, Socket.IO, per-user Redis pub/sub fan-out), plus Go and NestJS services around the core platform.",
    href: "#work",
  },
  {
    title: "Infrastructure and migrations",
    summary:
      "Change the underlying platform while keeping the product moving and the blast radius controlled.",
    evidence:
      "Production migration from Azure AKS to AWS EKS (Aurora via DMS, CloudFront), then all 34 services moved from Flux to Argo CD with zero uninstalls.",
    href: "#work",
  },
  {
    title: "Performance and observability",
    summary:
      "Measure the slow path, make it legible, and verify that the fix improved the right thing.",
    evidence:
      "OpenTelemetry tracing that cut posters-feed p50 from 703 to ~398 ms, and a Prometheus, Grafana, Loki and Tempo stack run in production.",
    href: "#work",
  },
  {
    title: "Applied ML infrastructure",
    summary:
      "Take an ML capability from an external black box to an operationally owned service when the economics or control justify it.",
    evidence:
      "Background removal moved from Azure Computer Vision to a self-hosted RMBG-1.4 ONNX service on GPU nodes: p50 1.6 s → 0.38 s.",
    href: "#work",
  },
];

export type Project = {
  slug: string;
  title: string;
  summary: string;
  period: string;
  stack: string[];
  kind: "Platform" | "Infrastructure" | "Backend" | "ML" | "Open source";
  href?: string;
};

export const projects: Project[] = [
  {
    slug: "video-poster-platform",
    title: "A video-poster pipeline, built three times as volume grew",
    summary:
      "An AWS Lambda with FFmpeg, then NestJS/Bull queue workers on ARM64 Graviton with separate user and bulk-campaign pods, then a Lambda container from the same code. A 10-photo render went from 83 s to 33 s.",
    period: "2024 \u2013 present",
    stack: ["NestJS", "Bull", "FFmpeg", "sharp", "AWS Lambda", "Graviton"],
    kind: "Platform",
  },
  {
    slug: "browserless-posters",
    title: "Campaign posters without a browser",
    summary:
      "Headless Chrome, then a sharp compositor, then a Go capture-service with libvips, Pango for Indic text and an Asynq queue on Dragonfly. Name plates in 7 ms instead of 514 ms; 49,995 posters with 0 failures in 3 min 40 s.",
    period: "2026",
    stack: ["Go", "libvips", "Pango", "Asynq", "KEDA"],
    kind: "Platform",
  },
  {
    slug: "ffmpeg-hls",
    title: "Replacing AWS MediaConvert with FFmpeg",
    summary:
      "Adaptive-bitrate HLS for app video uploads, matched segment for segment against MediaConvert (11 of 11, chunk sizes within 0.02 MiB), with MediaConvert kept behind a routing flag.",
    period: "2026",
    stack: ["FFmpeg", "HLS", "NestJS", "S3", "CloudFront"],
    kind: "Platform",
  },
  {
    slug: "background-removal",
    title: "GPU background removal, from a vendor API to our own service",
    summary:
      "RMBG-1.4 fp16 on ONNX Runtime CUDA on T4 spot nodes with an EFS model cache. Swapping in InsightFace SCRFD took p50 from 1.6 s to 0.38 s, checked on 200 production images.",
    period: "2025 \u2013 2026",
    stack: ["Python", "ONNX Runtime", "RMBG-1.4", "SCRFD", "EKS GPU"],
    kind: "ML",
  },
  {
    slug: "speech-to-text",
    title: "Speech to text, from a hosted model to our own service",
    summary:
      "A Python service that splits recordings at pauses and transcribes them on CPU, behind a BullMQ queue with retries and dead-worker recovery. KEDA scales workers from zero to 20. Same accuracy as Gemini Flash Lite in our tests, at about a tenth of the cost.",
    period: "2026",
    stack: ["Python", "BullMQ", "FFmpeg", "KEDA", "Bazel"],
    kind: "ML",
  },
  {
    slug: "aws-cost-optimization",
    title: "Taking ~30% off the AWS bill without touching the product",
    summary:
      "Karpenter capped at 64 vCPU with spot-first pools after on-demand nodes at ~14% CPU cost 39% of 14-day EC2 compute, Redpanda disks right-sized, and Helm drift audited across 60 releases.",
    period: "2026",
    stack: ["AWS EKS", "Karpenter", "EC2 Spot", "Helm", "Cost Explorer"],
    kind: "Infrastructure",
  },
  {
    slug: "feed-performance",
    title: "Following the traces to a faster feed",
    summary:
      "OpenTelemetry on the Rails API, exported to SigNoz, showed ~66 queries per request and a slow scoring script. After the fixes: p50 703 \u2192 ~398 ms, OpenSearch p50 ~193 \u2192 51 ms.",
    period: "2026",
    stack: ["OpenTelemetry", "SigNoz", "OpenSearch", "Ruby on Rails"],
    kind: "Backend",
  },
  {
    slug: "poster-ranking-jev",
    title: "Measure first, then ask the model: replacing OpenAI o3",
    summary:
      "Font and colour ranking for personalized posters: exact WCAG contrast on real pixels, a diverse 24-candidate shortlist, one batched vision-model request. ~$383 \u2192 ~$4 a month.",
    period: "2026",
    stack: ["Ruby on Rails", "Sidekiq", "JEV", "WCAG"],
    kind: "ML",
  },
  {
    slug: "multi-cloud-migration",
    title: "Moving production from Azure to AWS, service by service",
    summary:
      "A new EKS cluster with Karpenter, every service recreated in Terraform and Helm, MySQL replicated to Aurora Serverless v2 with AWS DMS, CloudFront in front, then Azure decommissioned.",
    period: "2025",
    stack: ["Terraform", "AWS EKS", "Aurora", "DMS", "CloudFront"],
    kind: "Infrastructure",
  },
  {
    slug: "gitops-fleet",
    title: "Running a 34-service fleet from Git",
    summary:
      "Every service described in Helm and Terraform. All 34 moved from Flux to Argo CD with zero uninstalls, and ingress cut over from ingress-nginx to a hardened APISIX.",
    period: "2024 \u2013 present",
    stack: ["Kubernetes", "Helm", "Argo CD", "APISIX", "KEDA"],
    kind: "Infrastructure",
  },
  {
    slug: "realtime-messaging",
    title: "Founding Praja's real-time messaging service",
    summary:
      "NestJS, Socket.IO, MongoDB and BullMQ, with per-user and per-circle Redis pub/sub channels so each pod delivers only to the sockets it holds. 387 of its 454 commits.",
    period: "2023 \u2013 present",
    stack: ["NestJS", "Socket.IO", "MongoDB", "Redis", "BullMQ"],
    kind: "Backend",
  },
  {
    slug: "mongodb-upgrade",
    title: "MongoDB 6 to 8 under a live chat service",
    summary:
      "Six rolling steps with a backup before each one, after moving the app to a driver that speaks both versions. All 475 tests passed against 8.0 before the database moved. No outage.",
    period: "2026",
    stack: ["MongoDB", "Kubernetes", "Terraform", "NestJS"],
    kind: "Backend",
  },
  {
    slug: "seeker",
    title: "Seeker: a search engine built from first principles",
    summary:
      "An inverted index, BM25, Levenshtein automata, FSTs, BKD trees and a byte-level segment format \u2014 ~20,000 lines of TypeScript with a 43-chapter book.",
    period: "2026",
    stack: ["TypeScript", "Next.js"],
    kind: "Open source",
  },
  {
    slug: "sidekiq-assured-jobs",
    title: "sidekiq-assured-jobs: not losing the job when the worker dies",
    summary:
      "A Ruby gem that tracks in-flight Sidekiq jobs and re-enqueues whatever a killed worker was holding. Four releases, 4,197 downloads, running in Praja's production.",
    period: "2025 \u2013 2026",
    stack: ["Ruby", "Sidekiq", "Redis"],
    kind: "Open source",
    href: "https://github.com/praja/sidekiq-assured-jobs",
  },
];

export const roles = [
  {
    company: "Circleapp Online Services (Praja)",
    title: "Founding Engineer \u00b7 Senior Software Engineer",
    period: "Apr 2025 \u2013 Present",
    summary:
      "Owner of the media platform, the Terraform and GitOps repositories, CI/CD and observability for 34 services on AWS EKS.",
    highlights: [
      "Led the Azure \u2192 AWS migration: EKS with Karpenter, Aurora Serverless v2 through DMS, CloudFront in front of all traffic.",
      "Built the video-poster, FFmpeg HLS, GPU background-removal and browserless poster pipelines on NestJS, Go and Python.",
      "Moved all 34 services from Flux to Argo CD with zero uninstalls; cut ingress over to a hardened APISIX.",
      "Cut the AWS bill ~30% and posters-feed p50 from 703 to ~398 ms with OpenTelemetry traces.",
      "Moved call transcription onto a self-hosted speech-to-text service at about a tenth of the cost.",
    ],
  },
  {
    company: "Circleapp Online Services (Praja)",
    title: "Software Engineer",
    period: "May 2022 \u2013 Mar 2025",
    summary:
      "Backend work on the Rails monolith and the services around it, growing into infrastructure ownership.",
    highlights: [
      "Founded the real-time messaging service: NestJS, Socket.IO, Redis pub/sub fan-out, MongoDB, BullMQ.",
      "Built direct messaging and its anti-spam engine, private groups and channels, and subscription charge recovery.",
      "Wrote the GitHub Actions deploy pipelines for the API's move to Azure, with GitOps image promotion.",
    ],
  },
  {
    company: "Circleapp Online Services (Praja)",
    title: "Software Engineer Intern",
    period: "Nov 2021 \u2013 Apr 2022",
    summary: "Started on the Flutter client, then moved toward the API that fed it.",
    highlights: [],
  },
  {
    company: "Continual Engine",
    title: "Machine Learning Intern",
    period: "Nov 2020 \u2013 Oct 2021",
    summary:
      "Applied-ML internship on image understanding for accessibility tooling \u2014 image-to-text models in PyTorch, and the evaluation that decided whether a change was an improvement.",
    highlights: [],
  },
];

export const skillGroups = [
  {
    name: "Languages",
    items: ["TypeScript", "Ruby", "Go", "Python", "Dart", "SQL", "HCL"],
  },
  {
    name: "Backend & data",
    items: [
      "NestJS",
      "Ruby on Rails",
      "Socket.IO",
      "BullMQ",
      "Sidekiq",
      "Asynq",
      "Aurora MySQL",
      "MongoDB",
      "Redis",
      "Dragonfly",
      "OpenSearch",
    ],
  },
  {
    name: "Web & mobile",
    items: ["Next.js", "Flutter", "Remotion"],
  },
  {
    name: "Infrastructure & cloud",
    items: [
      "AWS",
      "Azure",
      "Kubernetes",
      "Terraform",
      "Helm",
      "Argo CD",
      "Karpenter",
      "KEDA",
      "APISIX",
      "CloudFront",
    ],
  },
  {
    name: "CI/CD & observability",
    items: [
      "GitHub Actions",
      "Jenkins",
      "CircleCI",
      "OpenTelemetry",
      "Prometheus",
      "Grafana",
      "Loki",
      "Tempo",
      "k6",
    ],
  },
  {
    name: "Media & AI",
    items: [
      "FFmpeg",
      "sharp / libvips",
      "ONNX Runtime",
      "RMBG-1.4",
      "SCRFD",
      "Speech to text",
      "Gemini on Vertex AI",
      "JEV",
    ],
  },
];

export const education = [
  {
    institution: "Rajiv Gandhi University of Knowledge Technologies",
    qualification: "B.Tech, Computer Science",
    year: "2022",
    detail: "GPA 9.3 / 10",
  },
];

/* ------------------------------------------------------------------ *
 * Research-page content.
 * The homepage shows only three things: expertise, research, contact.
 * Everything below is the source for the first two.
 * ------------------------------------------------------------------ */

export const researchStatement = [
  "I treat the hard parts of production systems as questions rather than opinions: what is actually expensive, what is actually slow, and what the smallest change is that moves it.",
];

export type Expertise = {
  area: string;
  keywords: string[];
};

export const expertise: Expertise[] = [
  {
    area: "Distributed backend systems",
    keywords: ["Ruby on Rails", "NestJS", "Go", "Sidekiq"],
  },
  {
    area: "Kubernetes & cloud platform",
    keywords: ["Kubernetes", "Helm", "Terraform", "GitOps"],
  },
  {
    area: "Cost & capacity engineering",
    keywords: ["FinOps", "EC2 Spot", "Cost Explorer", "Storage lifecycle"],
  },
  {
    area: "Media & rendering pipelines",
    keywords: ["FFmpeg / HLS", "sharp / libvips", "Go capture-service", "CloudFront"],
  },
  {
    area: "Applied ML infrastructure",
    keywords: ["ONNX Runtime", "RMBG-1.4 / SCRFD", "Speech to text", "GPU nodes"],
  },
  {
    area: "Search & information retrieval",
    keywords: ["Inverted index", "BM25", "FSTs", "BKD trees"],
  },
];

export type ResearchNote = {
  id: string;
  figure: string;
  title: string;
  question: string;
  finding: string;
  status: string;
  href?: string;
};

export const research: ResearchNote[] = [
  {
    id: "rendering",
    figure: "01",
    title: "Rendering posters without a browser",
    question:
      "Does a personalized poster need a headless browser at all, or can it be composed from layers and typeset directly?",
    finding:
      "A Go capture-service on libvips and Pango draws a name plate in 7 ms against 514 ms in headless Chrome, in 16\u201319 MB instead of 390\u2013605 MB. Under KEDA it rendered 49,995 posters with 0 failures in 3 min 40 s.",
    status: "Shipped, 2026",
  },
  {
    id: "ranking",
    figure: "02",
    title: "Measuring contrast before asking a model",
    question:
      "How much of a vision model\u2019s judgement about readable colour is actually just measurement?",
    finding:
      "~$383 \u2192 ~$4 a month \u2014 roughly 100\u00d7 cheaper \u2014 and 40\u2013120 s \u2192 5\u20137 s per creative, with more readable picks and more colour variety than the model chose on its own.",
    status: "Shipped, 2026",
  },
  {
    id: "delivery",
    figure: "03",
    title: "Converting images on request instead of backfilling",
    question:
      "Serve 6.4M images a day in a smaller format: convert the archive up front, or convert each one the first time it is asked for?",
    finding:
      "Images ~72% smaller (\u2248200 KB \u2192 \u224855 KB), CDN transfer down 60\u201373%, ~$700\u2013760/month saved at our rate \u2014 with the original files untouched.",
    status: "Shipped, 2026",
  },
  {
    id: "capacity",
    figure: "04",
    title: "Buying capacity by the signal, not the guess",
    question:
      "After a 192-vCPU on-demand burst, what should decide how much compute a cluster is allowed to buy?",
    finding:
      "\u2248$600/day \u2192 \u2248$405\u2013435/day across the account, with EC2 compute down from \u2248$120/day to $35\u201360/day. Every change checked against Cost Explorer and Savings Plan coverage.",
    status: "Shipped, 2026",
  },
  {
    id: "search",
    figure: "05",
    title: "A search engine from first principles",
    question:
      "What is actually inside a search engine, once you stop treating the index as a library call?",
    finding:
      "~20,000 lines of TypeScript and a 43-chapter book explaining each part \u2014 the reference I now reason from when a retrieval system misbehaves.",
    status: "Open source, 2026",
  },
];

export type ResearchEntry = {
  id: string;
  title: string;
  /** The question the work set out to answer, in one sentence. */
  question: string;
  /** What came back. Leave it out while the work is still open. */
  finding?: string;
  /** Free text, e.g. "Open", "In review", "Shipped, 2026". */
  status: string;
  /** Written out, e.g. "December 2026". */
  date?: string;
  /** Where the full write-up lives, if it has one yet. */
  href?: string;
};

/**
 * Long-form research, newest first. Empty on purpose: /research renders a
 * placeholder while this is empty, so entries can be added one at a time
 * without touching the route.
 */
export const researchEntries: ResearchEntry[] = [];
