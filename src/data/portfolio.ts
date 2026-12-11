export type ProjectCategory =
  | "Mobile"
  | "Web & Systems"
  | "AI & Automation"
  | "Open Source";

export type DiagramKind =
  | "cad-pipeline"
  | "mobile-offline"
  | "multiplayer-realtime"
  | "monitoring-telemetry"
  | "ai-pipeline"
  | "saas-automation";

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  tags: string[];
  visibility: "Company Product" | "Public Open Source";
  frameType: "phone" | "browser";
  diagramKind: DiagramKind;
  screenshotSrc: string | null;
  liveUrl: string | null;
  liveUrlLabel: string | null;
  repoUrl: string | null;
  problem: string;
  architecture: string[];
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
    detail: "Shipping mobile, WebGL & cloud systems",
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
    title: "Telugu Calendar Panchangam",
    subtitle: "Offline-first cultural almanac utility engineered for low-RAM Android",
    category: "Mobile",
    tags: ["Mobile", "Offline-First"],
    visibility: "Company Product",
    frameType: "phone",
    diagramKind: "mobile-offline",
    screenshotSrc: "/images/projects/hindu-calendar.webp",
    liveUrl: null,
    liveUrlLabel: null,
    repoUrl: null,
    problem:
      "Deliver instant daily calendar, festival, and panchang lookups on entry-level, low-RAM Android devices in areas with unreliable mobile connectivity.",
    architecture: [
      "Engineered an offline-first SQLite data layer with composite indexed queries achieving sub-100ms screen loads.",
      "Eliminated startup bottlenecks by trimming JS bundle weight and optimizing native cold-start initialization on older Android versions.",
      "Integrated Google AdMob monetization with lifecycle-aware preloading so ad renders never stutter low-RAM scroll performance.",
    ],
    metrics: [
      { label: "Play Rating", value: "4.2★" },
      { label: "Query Speed", value: "<100ms" },
      { label: "Storage", value: "SQLite" },
    ],
    stack: ["React Native", "TypeScript", "SQLite", "Node.js", "AdMob"],
  },
  {
    id: "cad-2d-3d-studio",
    title: "Browser 2D/3D Architectural CAD Studio",
    subtitle: "Bi-directional floor plan & WebGL parametric modeling engine",
    category: "Web & Systems",
    tags: ["Web & Systems", "3D / CAD"],
    visibility: "Company Product",
    frameType: "browser",
    diagramKind: "cad-pipeline",
    screenshotSrc: null,
    liveUrl: null,
    liveUrlLabel: null,
    repoUrl: null,
    problem:
      "Desktop CAD tools lock architectural interior workflows behind heavy installs; browser alternatives frequently drop below 20 FPS on complex multi-floor scenes.",
    architecture: [
      "Built bi-directional state synchronization linking 2D floor-plan edits directly to a 3D Three.js WebGL scene graph.",
      "Sustained fluid 60 FPS viewport interaction by caching mesh hierarchies, removing redundant scene traversals, and throttling raycasting by over 90%.",
      "Integrated OpenCascade.js WASM for parametric cabinetry geometry, multi-part PBR materials, AWS S3 multi-floor persistence, AI snapshot rendering, and client-side architectural PDF exports.",
    ],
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
    title: "AstroAvastha Consultation Platform",
    subtitle: "High-concurrency live WebSocket chat, 3D planetary views & billing",
    category: "Mobile",
    tags: ["Mobile", "Web & Systems"],
    visibility: "Company Product",
    frameType: "phone",
    diagramKind: "mobile-offline",
    screenshotSrc: "/images/projects/astroavastha.webp",
    liveUrl: "https://astroavastha.com/",
    liveUrlLabel: "Visit Live Platform",
    repoUrl: null,
    problem:
      "Support real-time paid consultations, interactive 3D visualizations, and multi-language push notifications under traffic spikes without dropping WebSocket frames.",
    architecture: [
      "Architected shared Node.js/TypeScript services backed by MongoDB, Redis caching, and BullMQ queues on AWS (EC2, S3, RDS).",
      "Added offline caching with Realm, Redux Persist, and Fast Image alongside localized Firebase push notifications, lifting user engagement by 35%.",
      "Implemented phone OTP + JWT auth, CCAvenue payment flows, and automated consultant KYC bank verification.",
    ],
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
    title: "Daadi Multiplayer Strategy Game",
    subtitle: "Sub-100ms Socket.IO state sync, WebRTC voice & off-thread AI",
    category: "Mobile",
    tags: ["Mobile", "Real-Time"],
    visibility: "Company Product",
    frameType: "phone",
    diagramKind: "multiplayer-realtime",
    screenshotSrc: "/images/projects/daadi-game.webp",
    liveUrl: "https://play.google.com/store/apps/details?id=com.playdaadi.game",
    liveUrlLabel: "Google Play Store",
    repoUrl: null,
    problem:
      "Keep competitive 9 Men's Morris matches responsive across flaky mobile networks while running AI opponents and live voice channels simultaneously.",
    architecture: [
      "Synchronized board state over Socket.IO at sub-100ms with resilient reconnect handling across network drops and app background switches.",
      "Moved Minimax + Alpha-Beta Pruning search off the main React Native JS thread so touch animations remain uninterrupted.",
      "Built subscription-gated WebRTC voice channels, ELO matchmaking queues, AdMob rewarded ads, and Google Play IAP with server-side receipt verification.",
    ],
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
    title: "Distributed Uptime & Telemetry Platform",
    subtitle: "Cron-scheduled endpoint health checks & OpenTelemetry tracing",
    category: "Web & Systems",
    tags: ["Web & Systems", "Observability"],
    visibility: "Company Product",
    frameType: "browser",
    diagramKind: "monitoring-telemetry",
    screenshotSrc: null,
    liveUrl: null,
    liveUrlLabel: null,
    repoUrl: null,
    problem:
      "Provide small-to-mid engineering teams affordable 30-second health checks, instant outage alerting, and full latency history without heavy enterprise tooling.",
    architecture: [
      "Designed a cron-scheduled monitoring engine executing 30-second to 5-minute probes via Next.js API routes and Prisma ORM.",
      "Dispatched automated downtime and recovery email alerts within seconds of failed health thresholds.",
      "Wired NextAuth.js authentication, Cashfree subscription billing (Free, Pro, Business), and OpenTelemetry + Grafana observability.",
    ],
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
    title: "AI Lead-Scoring & Outreach Pipeline",
    subtitle: "Multi-LLM lead qualification with human-in-the-loop approval",
    category: "AI & Automation",
    tags: ["AI & Automation", "Web & Systems"],
    visibility: "Company Product",
    frameType: "browser",
    diagramKind: "ai-pipeline",
    screenshotSrc: null,
    liveUrl: null,
    liveUrlLabel: null,
    repoUrl: null,
    problem:
      "Manual B2B lead triage and personalized follow-up drafting bottlenecked sales velocity and created inconsistent response tracking.",
    architecture: [
      "Orchestrated asynchronous lead qualification, email drafting, and reply sentiment analysis using Mistral, LLaMA 3.1, and OpenAI APIs on BullMQ workers.",
      "Built a 0–100 intent scoring engine ranking leads by budget, company size, and project requirements.",
      "Added a human-in-the-loop approval dashboard for reviewing, editing, or regenerating AI drafts before dispatch, plus OpenTelemetry pipeline tracing.",
    ],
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
    title: "Scamcops AI Fraud Scanner",
    subtitle: "Cross-platform message & screenshot fraud detector",
    category: "AI & Automation",
    tags: ["AI & Automation", "Mobile"],
    visibility: "Company Product",
    frameType: "phone",
    diagramKind: "ai-pipeline",
    screenshotSrc: "/images/projects/scamcops.webp",
    liveUrl: null,
    liveUrlLabel: null,
    repoUrl: null,
    problem:
      "Users receive suspicious SMS and WhatsApp screenshots daily and need immediate fraud verdicts without exposing personal data to permanent server logs.",
    architecture: [
      "Built a cross-platform React Native chat interface supporting both raw text and screenshot uploads.",
      "Integrated ImageKit.io for transient encrypted image URL generation and OpenAI GPT-4 mini for structured confidence-rated scam verdicts.",
      "Enforced a strict zero-PII storage policy where user messages and screenshots are never persisted.",
    ],
    metrics: [
      { label: "Platforms", value: "iOS & Android" },
      { label: "Inference", value: "GPT-4 mini" },
      { label: "Retention", value: "Zero PII" },
    ],
    stack: ["React Native", "TypeScript", "OpenAI API", "ImageKit.io"],
  },
  {
    id: "creator-dm-saas",
    title: "CreatorDM",
    subtitle: "Open-source Instagram comment-to-DM & drip automation SaaS",
    category: "Open Source",
    tags: ["Open Source", "Web & Systems"],
    visibility: "Public Open Source",
    frameType: "browser",
    diagramKind: "saas-automation",
    screenshotSrc: null,
    liveUrl: null,
    liveUrlLabel: null,
    repoUrl: "https://github.com/subham-dev-hash/CreatorDM",
    problem:
      "Creators lose inbound leads buried in post comments; manual DM replies do not scale during viral spikes.",
    architecture: [
      "Built an automation engine triggering personalized DMs from Instagram comment keywords with configurable drip follow-ups.",
      "Implemented lead capture pipelines, campaign state management, and conversion analytics on a Node.js backend + React/Vite frontend.",
    ],
    metrics: [
      { label: "Repo Status", value: "Pinned" },
      { label: "Workflow", value: "Comment → DM" },
      { label: "Stack", value: "Node + React" },
    ],
    stack: ["Node.js", "React", "Vite", "JavaScript", "REST APIs"],
  },
  {
    id: "career-vault",
    title: "Career Vault",
    subtitle: "Developer-first TypeScript command center for job pipelines",
    category: "Open Source",
    tags: ["Open Source", "Web & Systems"],
    visibility: "Public Open Source",
    frameType: "browser",
    diagramKind: "saas-automation",
    screenshotSrc: null,
    liveUrl: null,
    liveUrlLabel: null,
    repoUrl: "https://github.com/subham-dev-hash/carrer-vault",
    problem:
      "Spreadsheets break down when tracking tailored resumes, interview stages, and response rates across dozens of applications.",
    architecture: [
      "Designed a TypeScript application tracker with structured pipeline stages, progress visualization, and resume version management.",
    ],
    metrics: [
      { label: "Repo Status", value: "Pinned" },
      { label: "Language", value: "TypeScript" },
      { label: "Focus", value: "Pipeline UX" },
    ],
    stack: ["TypeScript", "React", "State Management"],
  },
];

export const OPEN_SOURCE_ARCHIVE: OpenSourceRepo[] = [
  {
    name: "Task_Manager_App",
    description:
      "Cross-platform task manager built with React Native, Firebase, Redux Toolkit, local SQLite storage, and Notifee scheduled notifications.",
    language: "TypeScript",
    url: "https://github.com/subham-dev-hash/Task_Manager_App",
    highlight: "Offline SQLite + Notifee",
  },
  {
    name: "PartOfSpeech_Recognition_App",
    description:
      "React Native NLP utility that parses user sentences and highlights grammatical parts of speech with color-coded tokens.",
    language: "JavaScript",
    url: "https://github.com/subham-dev-hash/PartOfSpeech_Recognition_App",
    highlight: "Pinned Mobile Repo",
  },
  {
    name: "Bus_Reservation_System",
    description:
      "Java & Spring Boot REST API handling bus routes, bookings, and role-based session validation across admin and user portals.",
    language: "Java",
    stars: 4,
    url: "https://github.com/subham-dev-hash/Bus_Reservation_System",
    highlight: "4★ · Spring Boot + MySQL",
  },
  {
    name: "Waste-Management-and-Recycling",
    description:
      "Data-driven urban waste and recycling analytics model paired with FastAPI & Flask dashboards for Indian city metrics.",
    language: "Jupyter / Python",
    url: "https://github.com/subham-dev-hash/Waste-Management-and-Recycling",
    highlight: "Pinned ML / FastAPI",
  },
  {
    name: "Cryptocurrency-Liquidity-Prediction",
    description:
      "ML regression pipeline engineering volatility, moving averages, and liquidity ratios served over FastAPI + Streamlit.",
    language: "Python / FastAPI",
    url: "https://github.com/subham-dev-hash/Cryptocurrency-Liquidity-Prediction",
    highlight: "Low-Latency Inference",
  },
  {
    name: "Agentic_AI",
    description:
      "Experimental TypeScript repository exploring tool-calling agent loops, prompt orchestration, and multi-step execution.",
    language: "TypeScript",
    url: "https://github.com/subham-dev-hash/Agentic_AI",
    highlight: "Agent Workflows",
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
      "Own end-to-end architecture, mobile releases, backend throughput, and cloud deployments across multiple production B2C mobile apps and SaaS web platforms.",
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
