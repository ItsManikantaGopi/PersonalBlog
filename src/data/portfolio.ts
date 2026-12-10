export const profile = {
  name: "Manikanta Gopi",
  role: "Founding Engineer · Backend & Platform",
  tagline: "I build backend systems that stay reliable as they scale.",
  location: "Hyderabad, India",
  description:
    "Backend, platform and infrastructure engineering focused on cost, performance, reliability and systems that remain understandable in production.",
  intro: [
    "I help startups cut cloud spend, fix backend bottlenecks and ship production-ready products.",
    "Founding engineer at Praja since 2021 \u2014 a large Rails platform, Go and NestJS services, media pipelines and a GitOps-managed Kubernetes fleet on AWS.",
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
  { value: "24", label: "services on the fleet", detail: "GitOps-managed on AWS EKS" },
  { value: "3", label: "clouds worked across", detail: "AWS primary, GCP and Azure" },
  { value: "~30%", label: "off the AWS bill", detail: "≈$600/day → ≈$405–435/day, Oct–Nov 2026" },
];

export const results = [
  {
    value: "~30% / ~$5.5\u20136k/mo",
    label: "AWS bill reduction",
    detail:
      "\u2248$600/day \u2192 \u2248$405\u2013435/day with Karpenter spot-first pools and caps, right-sizing and GitOps drift fixes.",
  },
  {
    value: "~72% smaller images",
    label: "WebP delivery at ~6.4M requests/day",
    detail: "\u2248200 KB \u2192 \u224855 KB per image; CDN transfer down 60\u201373%.",
  },
  {
    value: "~100\u00d7 cheaper",
    label: "AI poster ranking (o3 \u2192 JEV)",
    detail: "~$0.074 \u2192 ~$0.0007 per creative, and 40\u2013120 s \u2192 5\u20137 s.",
  },
  {
    value: "~$18k \u2192 ~$1.8k/mo",
    label: "Video processing infrastructure",
    detail: "Moved the workload from Lambda + FFmpeg to in-house Kubernetes workers.",
  },
  {
    value: "~$800 saved",
    label: "S3 storage, first month",
    detail: "Added expiry for ephemeral media and stopped storage growing unchecked.",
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
      "Cut the AWS bill ~30% (≈$600/day → ≈$405–435/day) and video-processing infrastructure from roughly $18k/month to ~$1.8k/month, plus WebP delivery that cut CDN transfer 60–73%.",
    href: "#results",
  },
  {
    title: "Scaling backend workloads",
    summary:
      "Move capacity decisions from guesswork to the signal that actually represents work in the system.",
    evidence:
      "KEDA-scaled media workers driven by queue depth, plus seasonal capacity planning for festival-day peaks.",
    href: "#work",
  },
  {
    title: "Distributed systems",
    summary:
      "Design boundaries, fan-out paths and asynchronous workflows without hiding the operational cost.",
    evidence:
      "Real-time messaging with Socket.IO and Redis pub/sub, plus separate Go and NestJS services around the core platform.",
    href: "#work",
  },
  {
    title: "Infrastructure and migrations",
    summary:
      "Change the underlying platform while keeping the product moving and the blast radius controlled.",
    evidence:
      "Production migration from Azure AKS to AWS EKS with Terraform, service-by-service cutover, DNS/CDN moves and deliberate decommissioning.",
    href: "#work",
  },
  {
    title: "Performance and observability",
    summary:
      "Measure the slow path, make it legible, and verify that the fix improved the right thing.",
    evidence:
      "Rails and Sidekiq workload tuning, OpenSearch-backed systems, CI timing splits, and New Relic / Prometheus / Grafana / Loki instrumentation.",
    href: "#work",
  },
  {
    title: "Applied ML infrastructure",
    summary:
      "Take an ML capability from an external black box to an operationally owned service when the economics or control justify it.",
    evidence:
      "Background removal moved from a hosted vision API to a self-hosted ONNX GPU service in the Kubernetes cluster.",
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
    slug: "aws-cost-optimization",
    title: "Taking ~30% off the AWS bill without touching the product",
    summary:
      "Karpenter capped at 64 vCPU with spot-first pools after a 192-vCPU on-demand burst, OpenSearch 6 \u2192 4 nodes, paid gp3 IOPS removed, and Helm/Flux drift audited across 60 releases \u2014 every change checked against Cost Explorer.",
    period: "2026",
    stack: ["AWS EKS", "Karpenter", "EC2 Spot", "Helm", "Cost Explorer"],
    kind: "Infrastructure",
  },
  {
    slug: "webp-delivery",
    title: "On-the-fly WebP for ~6.4M image requests a day",
    summary:
      "The image service converts the S3 original to WebP on request and CloudFront caches it \u2014 no backfill. Rolled out internal \u2192 10% \u2192 100% with cohort analytics.",
    period: "2026",
    stack: ["Node.js", "CloudFront", "S3", "Ruby on Rails"],
    kind: "Backend",
  },
  {
    slug: "poster-ranking-jev",
    title: "Measure first, then ask the model: replacing OpenAI o3",
    summary:
      "Font and colour ranking for personalized posters: exact WCAG contrast on real pixels, a diverse 24-candidate shortlist, one batched vision-model request.",
    period: "2026",
    stack: ["Ruby on Rails", "Sidekiq", "Vision models", "WCAG"],
    kind: "ML",
  },
  {
    slug: "realtime-poster-rendering",
    title: "Realtime poster rendering instead of a batch farm",
    summary:
      "On-demand rendering behind JWT-signed CDN URLs, with a browser-free Takumi + sharp renderer at ~9\u201315 ms per poster against ~114\u2013300 ms in headless Chrome.",
    period: "2026",
    stack: ["NestJS", "Takumi", "sharp", "CloudFront"],
    kind: "Backend",
  },
  {
    slug: "multi-cloud-migration",
    title: "Moving production from Azure to AWS, service by service",
    summary:
      "A live migration from AKS to EKS \u2014 Terraform for the new estate, one service at a time, DNS and CDN last, then a deliberate decommission. No maintenance window.",
    period: "2024 \u2013 2025",
    stack: ["Terraform", "AWS EKS", "Azure AKS", "Route 53"],
    kind: "Infrastructure",
  },
  {
    slug: "gitops-fleet",
    title: "Running a 24-service fleet from a Git repository",
    summary:
      "Helm charts, per-environment values and automated image bumps describing every service in production.",
    period: "2024 \u2013 present",
    stack: ["Kubernetes", "Helm", "ArgoCD", "KEDA", "Karpenter"],
    kind: "Infrastructure",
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
      "A Ruby gem that tracks in-flight Sidekiq jobs and re-enqueues whatever a killed worker was holding, because Kubernetes evicts pods and Sidekiq does not remember what it lost.",
    period: "2025",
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
      "Platform and infrastructure ownership alongside product work: the Kubernetes fleet, the media generation pipeline, and the release path everything ships through.",
    highlights: [
      "Cut the AWS bill ~30% (\u2248$600/day \u2192 \u2248$405\u2013435/day) with Karpenter spot-first pools, right-sizing and GitOps drift fixes.",
      "Shipped on-the-fly WebP delivery for ~6.4M image requests a day: images ~72% smaller, CDN transfer down 60\u201373%.",
      "Replaced an OpenAI o3 call with a contrast-first vision-model ranking pipeline: ~100\u00d7 cheaper and 40\u2013120 s \u2192 5\u20137 s.",
      "Own the GitOps repository describing ~24 services on the production AWS cluster.",
    ],
  },
  {
    company: "Circleapp Online Services (Praja)",
    title: "Software Engineer",
    period: "May 2022 \u2013 Mar 2025",
    summary:
      "Backend feature work on the Rails monolith and the services around it, growing into the multi-cloud migration and the platform work that came with it.",
    highlights: [
      "Built and ran the real-time messaging service \u2014 NestJS, Socket.IO, Redis pub/sub fan-out, MongoDB persistence.",
      "Led the migration of production from Azure AKS to AWS EKS, service by service, with no maintenance window.",
      "Implemented the subscription lifecycle: charge scheduling, grace periods, refunds, idempotent gateway callbacks.",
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
    period: "2021",
    summary:
      "Applied-ML internship on image understanding for accessibility tooling \u2014 image-to-text models in PyTorch, and the evaluation that decided whether a change was an improvement.",
    highlights: [],
  },
];

export const skillGroups = [
  {
    name: "Languages",
    items: ["Ruby", "TypeScript", "Go", "Python", "SQL"],
  },
  {
    name: "Backend & data",
    items: ["Ruby on Rails", "NestJS", "Sidekiq", "Aurora MySQL", "Redis", "MongoDB", "OpenSearch"],
  },
  {
    name: "Infrastructure & cloud",
    items: ["Kubernetes", "Helm", "Terraform", "KEDA", "Karpenter", "ArgoCD", "CloudFront", "AWS"],
  },
  {
    name: "Media, AI & delivery",
    items: ["sharp / libvips", "FFmpeg", "ONNX Runtime", "Vision models", "CircleCI", "Grafana"],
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
    keywords: ["sharp / libvips", "FFmpeg", "WebP", "CloudFront"],
  },
  {
    area: "Applied vision & ML infrastructure",
    keywords: ["ONNX Runtime", "Vision models", "WCAG contrast", "GPU nodes"],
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
      "Must a personalized poster be rendered ahead of time by a farm of headless browsers, or can it be rendered when it is asked for?",
    finding:
      "~9\u201315 ms per poster against ~114\u2013300 ms in headless Chrome; 75,000 posters at ~57\u201371/s with 100% success. Projected cost ~$91 \u2192 ~$5 per million posters.",
    status: "In review",
  },
  {
    id: "ranking",
    figure: "02",
    title: "Measuring contrast before asking a model",
    question:
      "How much of a vision model\u2019s judgement about readable colour is actually just measurement?",
    finding:
      "~$0.074 \u2192 ~$0.0007 per creative \u2014 roughly 100\u00d7 cheaper \u2014 and 40\u2013120 s \u2192 5\u20137 s, with more readable picks and more colour variety than the model chose on its own.",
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
