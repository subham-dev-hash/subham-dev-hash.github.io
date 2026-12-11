export type ProjectCategory =
  | "Mobile"
  | "Web & Systems"
  | "AI & Automation";

export type DiagramKind =
  | "cad-pipeline"
  | "mobile-offline"
  | "bullmq-realtime"
  | "multiplayer-realtime"
  | "monitoring-telemetry"
  | "ai-pipeline";

export interface ProjectCaseStudy {
  id: string;
  docNumber: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  isFlagship: boolean;
  hasLatencyToggle?: boolean;
  visibility: "Company Product" | "Public Open Source";
  frameType: "phone" | "browser";
  diagramKind: DiagramKind;
  screenshotSrc: string | null;
  liveUrl: string | null;
  liveUrlLabel: string | null;
  repoUrl: string | null;
  problem: string;
  constraint: string;
  decision: string;
  result: string;
  metrics: { label: string; value: string }[];
  stack: string[];
}

export interface OpenSourceRepo {
  name: string;
  description: string;
  language: string;
  stars?: number;
  url: string;
  highlight: string;
}

export interface LeadershipExample {
  title: string;
  context: string;
  action: string;
  outcome: string;
}

export const PROFILE = {
  name: "Subham Sahoo",
  shortName: "subham.dev",
  role: "Full-Stack & React Native Product Engineer",
  experienceYears: "3+",
  location: "Balasore, Odisha, India (Remote)",
  email: "subham.sahoo.soro@gmail.com",
  githubHandle: "subham-dev-hash",
  githubUrl: "https://github.com/subham-dev-hash",
  linkedinUrl: "https://www.linkedin.com/in/subham-sahoo-37089222b",
  resumePdfPath: "/Subham_Sahoo_Resume.pdf",
  availability: "Open to Senior Product, Full-Stack & Mobile Roles",
  heroHeadline:
    "Full-stack and React Native engineer shipping software from sub-100ms local SQLite to 50-service Node.js backends.",
  heroHowIWork:
    "I like owning the whole seam between client and server—whether that means keeping touch animations smooth while Minimax AI runs off-thread, or tracing 500 monitored sites through OpenTelemetry. I lead a five-person team the same way I write code: clear schemas upfront, fast reviews, and measurable fixes over guesswork.",
  summary:
    "Full-stack and React Native engineer shipping software from sub-100ms local SQLite to 50-service Node.js backends.",
  web3formsAccessKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "",
};

export const HERO_METRICS = [
  {
    value: "3+ yrs",
    label: "Production Engineering",
    detail: "Mobile, WebGL & cloud infrastructure",
  },
  {
    value: "1M+",
    label: "Mobile App Downloads",
    detail: "Scaled Android utility on low-RAM devices",
  },
  {
    value: "50+",
    label: "Production Services",
    detail: "Node.js, TypeScript, Redis & BullMQ on AWS",
  },
  {
    value: "-40%",
    label: "API Latency Cut",
    detail: "Offloaded heavy workloads to BullMQ workers",
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "cultural-almanac-mobile",
    docNumber: "DOC-01",
    title: "Telugu Calendar Panchangam",
    subtitle: "Offline-first cultural almanac utility engineered for low-RAM Android",
    category: "Mobile",
    isFlagship: true,
    visibility: "Company Product",
    frameType: "phone",
    diagramKind: "mobile-offline",
    screenshotSrc: "/images/projects/hindu-calendar.webp",
    liveUrl: null,
    liveUrlLabel: null,
    repoUrl: null,
    problem:
      "Deliver daily calendar, festival, and panchang lookups reliably in regions with intermittent cellular connectivity.",
    constraint:
      "Target users run entry-level Android phones with tight RAM ceilings where large JS bundles or network-bound queries stutter.",
    decision:
      "Replaced remote lookups with a local SQLite store using composite indexes, trimmed cold-start JS initialization, and preloaded AdMob slots off the scroll path.",
    result:
      "Sustained sub-100ms screen queries offline and scaled smoothly to a 4.2★ Play Store rating.",
    metrics: [
      { label: "Play Rating", value: "4.2★" },
      { label: "Query Speed", value: "<100ms" },
      { label: "Storage", value: "SQLite" },
    ],
    stack: ["React Native", "TypeScript", "SQLite", "Node.js", "AdMob"],
  },
  {
    id: "cad-2d-3d-studio",
    docNumber: "DOC-02",
    title: "Browser 2D/3D Architectural CAD Studio",
    subtitle: "Bi-directional floor plan & WebGL parametric modeling engine",
    category: "Web & Systems",
    isFlagship: true,
    visibility: "Company Product",
    frameType: "browser",
    diagramKind: "cad-pipeline",
    screenshotSrc: null,
    liveUrl: null,
    liveUrlLabel: null,
    repoUrl: null,
    problem:
      "Interior and architectural CAD workflows usually require heavy desktop installs because browser WebGL scenes stall on multi-floor geometry.",
    constraint:
      "Keep 2D plan edits synchronized in real time with 3D PBR cabinetry and parametric cuts without dropping viewport frames.",
    decision:
      "Cached Three.js mesh hierarchies, eliminated full-scene traversals, throttled pointer raycasting by >90%, and compiled parametric geometry through OpenCascade.js WASM with S3 + client PDF exports.",
    result:
      "Maintained 60 FPS viewport interaction across multi-floor scenes directly inside the browser.",
    metrics: [
      { label: "Viewport Rate", value: "60 FPS" },
      { label: "Raycast Cut", value: ">90%" },
      { label: "Geometry", value: "WASM CAD" },
    ],
    stack: [
      "Next.js",
      "Three.js",
      "OpenCascade.js",
      "TypeScript",
      "MongoDB",
      "AWS S3",
    ],
  },
  {
    id: "consultation-backend-app",
    docNumber: "DOC-03",
    title: "AstroAvastha & BullMQ Worker Architecture",
    subtitle: "High-concurrency live WebSocket chat, async job queues & billing",
    category: "Web & Systems",
    isFlagship: true,
    hasLatencyToggle: true,
    visibility: "Company Product",
    frameType: "phone",
    diagramKind: "bullmq-realtime",
    screenshotSrc: "/images/projects/astroavastha.webp",
    liveUrl: "https://astroavastha.com/",
    liveUrlLabel: "Visit Live Platform",
    repoUrl: null,
    problem:
      "Synchronous PDF chart generation, multi-language push dispatches, and KYC checks blocked shared Node.js API handlers during peak consultation traffic.",
    constraint:
      "Keep live WebSocket chat and OTP/JWT endpoints responsive while running heavy background workflows on AWS EC2/RDS.",
    decision:
      "Decoupled heavy jobs into BullMQ Redis worker queues, layered Redis caching ahead of MongoDB, and added Realm + Redux Persist offline caching in the mobile client.",
    result:
      "Cut blocking API latency via async worker offload and lifted mobile user engagement by 35%.",
    metrics: [
      { label: "Engagement", value: "+35%" },
      { label: "Cache Layer", value: "Redis" },
      { label: "Cloud Stack", value: "AWS EC2/RDS" },
    ],
    stack: [
      "React Native",
      "Node.js",
      "TypeScript",
      "Redis",
      "BullMQ",
      "Realm",
      "AWS",
    ],
  },
  {
    id: "multiplayer-board-voice",
    docNumber: "DOC-04",
    title: "Daadi Multiplayer Strategy Game",
    subtitle: "Sub-100ms Socket.IO state sync, WebRTC voice & off-thread AI",
    category: "Mobile",
    isFlagship: false,
    visibility: "Company Product",
    frameType: "phone",
    diagramKind: "multiplayer-realtime",
    screenshotSrc: "/images/projects/daadi-game.webp",
    liveUrl: "https://play.google.com/store/apps/details?id=com.playdaadi.game",
    liveUrlLabel: "Google Play Store",
    repoUrl: null,
    problem:
      "Keep competitive 9 Men's Morris matches synchronized across mobile network drops while running AI search and voice chat.",
    constraint:
      "Running Minimax search on the React Native JS thread froze touch animations during mid-game turns.",
    decision:
      "Moved Minimax + Alpha-Beta Pruning off the main JS thread, synced board state over Socket.IO with reconnect queues, and gated WebRTC voice + Google Play IAP via server-side receipt checks.",
    result:
      "Delivered <100ms multiplayer state sync with fluid touch interaction and verified in-app monetization.",
    metrics: [
      { label: "State Sync", value: "<100ms" },
      { label: "Voice", value: "WebRTC" },
      { label: "Billing", value: "Play IAP" },
    ],
    stack: [
      "React Native",
      "TypeScript",
      "Socket.IO",
      "WebRTC",
      "Node.js",
      "Docker",
    ],
  },
  {
    id: "uptime-monitoring-platform",
    docNumber: "DOC-05",
    title: "Distributed Uptime & Telemetry Platform",
    subtitle: "Cron-scheduled endpoint health checks & OpenTelemetry tracing",
    category: "Web & Systems",
    isFlagship: false,
    visibility: "Company Product",
    frameType: "browser",
    diagramKind: "monitoring-telemetry",
    screenshotSrc: null,
    liveUrl: null,
    liveUrlLabel: null,
    repoUrl: null,
    problem:
      "Small engineering teams needed 30-second outage detection and span latency history without heavy enterprise APM overhead.",
    constraint:
      "Run configurable 30s–5m checks across hundreds of URLs with multi-tier billing and fast alert dispatch.",
    decision:
      "Built cron-driven Next.js probes backed by Prisma ORM, NextAuth.js, Cashfree subscriptions, and OpenTelemetry + Grafana span tracing.",
    result:
      "Monitored 500+ endpoints with email incident alerts firing within seconds of downtime.",
    metrics: [
      { label: "Sites Tracked", value: "500+" },
      { label: "Probe Cadence", value: "30s–5m" },
      { label: "Tracing", value: "OTel + Grafana" },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "NextAuth.js",
      "OpenTelemetry",
      "Grafana",
    ],
  },
  {
    id: "ai-sales-automation",
    docNumber: "DOC-06",
    title: "AI Lead-Scoring & Outreach Pipeline",
    subtitle: "Multi-LLM lead qualification with human-in-the-loop approval",
    category: "AI & Automation",
    isFlagship: false,
    visibility: "Company Product",
    frameType: "browser",
    diagramKind: "ai-pipeline",
    screenshotSrc: null,
    liveUrl: null,
    liveUrlLabel: null,
    repoUrl: null,
    problem:
      "Manual B2B lead triage and follow-up email drafting created slow response loops and inconsistent qualification.",
    constraint:
      "Prevent unreviewed LLM hallucinations from reaching prospects while routing complex vs. simple tasks cost-effectively.",
    decision:
      "Queued Mistral, LLaMA 3.1, and OpenAI inference on BullMQ workers, added a 0–100 intent scorer, and gated outbound sends behind a human approval queue.",
    result:
      "Reduced manual follow-up effort by 60% with full OpenTelemetry pipeline visibility.",
    metrics: [
      { label: "Manual Follow-ups", value: "-60%" },
      { label: "Lead Scoring", value: "0–100" },
      { label: "Models", value: "3 LLMs" },
    ],
    stack: [
      "Next.js",
      "Node.js",
      "BullMQ",
      "Mistral / LLaMA 3.1",
      "OpenAI",
      "OpenTelemetry",
    ],
  },
  {
    id: "ai-scam-scanner",
    docNumber: "DOC-07",
    title: "Scamcops AI Fraud Scanner",
    subtitle: "Cross-platform message & screenshot fraud detector",
    category: "AI & Automation",
    isFlagship: false,
    visibility: "Company Product",
    frameType: "phone",
    diagramKind: "ai-pipeline",
    screenshotSrc: "/images/projects/scamcops.webp",
    liveUrl: null,
    liveUrlLabel: null,
    repoUrl: null,
    problem:
      "Mobile users needed immediate fraud checks on suspicious SMS and WhatsApp screenshots.",
    constraint:
      "Analyze screenshots accurately without storing sensitive personal conversations or PII on backend servers.",
    decision:
      "Built a React Native chat scanner pairing transient ImageKit.io uploads with OpenAI GPT-4 mini confidence verdicts and zero-PII retention.",
    result:
      "Shipped cross-platform iOS/Android scam detection with encrypted transit and zero persisted user data.",
    metrics: [
      { label: "Platforms", value: "iOS & Android" },
      { label: "Inference", value: "GPT-4 mini" },
      { label: "Retention", value: "Zero PII" },
    ],
    stack: ["React Native", "TypeScript", "OpenAI API", "ImageKit.io"],
  },
  {
    id: "topskyll-code-engine",
    docNumber: "DOC-08",
    title: "TopSkyll Technical Assessment Engine",
    subtitle: "Multi-language code execution sandbox & talent marketplace",
    category: "Web & Systems",
    isFlagship: false,
    visibility: "Company Product",
    frameType: "browser",
    diagramKind: "monitoring-telemetry",
    screenshotSrc: null,
    liveUrl: "https://topskyll.com/",
    liveUrlLabel: "Visit TopSkyll",
    repoUrl: null,
    problem:
      "Technical hiring workflows needed automated multi-language code evaluation and proctoring telemetry.",
    constraint:
      "Isolate untrusted candidate code execution while streaming real-time test results to employer dashboards.",
    decision:
      "Containerized multi-language execution workers behind Next.js/Node.js REST APIs with PostgreSQL persistence and live anti-cheat monitoring.",
    result:
      "Automated candidate submission grading and helped streamline employer evaluation workflows.",
    metrics: [
      { label: "Execution", value: "Docker Sandbox" },
      { label: "Frontend", value: "Next.js SSR" },
      { label: "Database", value: "PostgreSQL" },
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Docker", "REST APIs"],
  },
];

export const OPEN_SOURCE_ARCHIVE: OpenSourceRepo[] = [
  {
    name: "CreatorDM",
    description:
      "Production SaaS for Instagram comment-to-DM automation, drip campaigns, lead management, and conversion analytics.",
    language: "JavaScript",
    url: "https://github.com/subham-dev-hash/CreatorDM",
    highlight: "Pinned · Node + React",
  },
  {
    name: "carrer-vault",
    description:
      "Developer-first TypeScript command center for tracking job applications, visualizing funnel progress, and managing resume versions.",
    language: "TypeScript",
    url: "https://github.com/subham-dev-hash/carrer-vault",
    highlight: "Pinned · Career Vault",
  },
  {
    name: "Agentic_AI",
    description:
      "TypeScript exploration of tool-calling agent loops, structured prompt orchestration, and multi-step execution.",
    language: "TypeScript",
    url: "https://github.com/subham-dev-hash/Agentic_AI",
    highlight: "Agent Workflows",
  },
  {
    name: "Task_Manager_App",
    description:
      "Cross-platform task manager built with React Native, Firebase, Redux Toolkit, local SQLite storage, and Notifee notifications.",
    language: "TypeScript",
    url: "https://github.com/subham-dev-hash/Task_Manager_App",
    highlight: "Offline SQLite + Notifee",
  },
];

export const LEADERSHIP_EXAMPLES: LeadershipExample[] = [
  {
    title: "Schema & Composite Index Code Reviews",
    context:
      "During code review on high-frequency mobile feed and lookup endpoints, unindexed MongoDB/SQLite filters were causing full collection scans under load.",
    action:
      "Standardized PR review checklists around query explain plans, enforced composite indexes before merge, and mentored the 5-person pod on payload pagination.",
    outcome:
      "Prevented tail-latency regressions across low-RAM mobile clients and shared backend clusters.",
  },
  {
    title: "Production Incident Triage & Queue Isolation",
    context:
      "Heavy PDF exports and multi-language notification bursts intermittently starved shared Node.js API workers during peak consultation windows.",
    action:
      "Led incident root-cause isolation using CloudWatch/OpenTelemetry traces, moved bursty workloads onto dedicated BullMQ queues, and shipped automated threshold alerts.",
    outcome:
      "Stabilized live WebSocket traffic and gave the team predictable failure boundaries during traffic spikes.",
  },
];

export const EXPERIENCE = [
  {
    company: "Poulima Infotech",
    role: "Software Engineer (Full-Stack & React Native)",
    period: "Nov 2023 – Present",
    location: "Remote",
    teamSize: "Lead 5-member team",
    summary:
      "Own end-to-end architecture, mobile releases, backend throughput, and cloud deployments across production B2C mobile apps and SaaS web platforms.",
    highlights: [
      "Led a 5-member engineering team: scoped sprint tasks, ran PR code reviews, mentored developers on API schemas & composite DB indexing, and resolved production incidents.",
      "Owned React Native releases and production debugging across cultural utilities, live consultation platforms, multiplayer games, and AI fraud-detection apps.",
      "Offloaded blocking jobs into BullMQ background queues on shared Node.js/TypeScript backends to improve API throughput under peak load.",
      "Built Next.js production platforms spanning browser 2D/3D CAD viewports, automated website uptime monitoring, multi-language code execution, and LLM outreach workflows.",
      "Automated AWS (EC2, S3, RDS) + Docker deployments with GitHub Actions CI/CD and CloudWatch latency/storage alerting.",
    ],
  },
];

export const EDUCATION = {
  institution: "Amity University",
  degree: "Bachelor of Computer Applications (Online)",
  period: "Apr 2023 – 2026",
  grade: "CGPA 8.3 / 10",
};

export interface TechDomain {
  title: string;
  subtitle: string;
  items: string[];
}

export const TECH_STACK: TechDomain[] = [
  {
    title: "Mobile Engineering",
    subtitle: "Offline-first storage, native bridges, IAP & real-time media",
    items: [
      "React Native",
      "TypeScript",
      "SQLite",
      "Realm",
      "Redux Toolkit",
      "Firebase (Auth / FCM)",
      "Socket.IO",
      "WebRTC",
      "Google Play IAP",
      "AdMob",
      "Notifee",
    ],
  },
  {
    title: "Frontend & Interactive 3D",
    subtitle: "Static & SSR React architectures, WebGL scenes & WASM geometry",
    items: [
      "Next.js (App Router)",
      "React 19",
      "Tailwind CSS",
      "Framer Motion",
      "Three.js",
      "OpenCascade.js WASM",
      "Canvas / SVG",
    ],
  },
  {
    title: "Backend & Distributed Systems",
    subtitle: "High-throughput APIs, async job queues & caching layers",
    items: [
      "Node.js",
      "Express.js",
      "NestJS",
      "FastAPI",
      "BullMQ",
      "Redis",
      "WebSockets",
      "MongoDB",
      "PostgreSQL",
      "Prisma ORM",
    ],
  },
  {
    title: "Cloud, CI/CD & Observability",
    subtitle: "Containerized production infrastructure & latency tracing",
    items: [
      "AWS (EC2, S3, RDS)",
      "Docker",
      "GitHub Actions",
      "CloudWatch",
      "OpenTelemetry",
      "Grafana",
      "Vercel",
    ],
  },
  {
    title: "AI & Payment Integrations",
    subtitle: "Production LLM pipelines & verified checkout flows",
    items: [
      "OpenAI API",
      "Mistral",
      "LLaMA 3.1",
      "LangChain / LangGraph",
      "RAG Pipelines",
      "CCAvenue",
      "Cashfree",
    ],
  },
];
