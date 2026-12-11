import type { DiagramKind } from "@/data/portfolio";

interface DiagramNode {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  accent?: "sky" | "emerald" | "zinc";
}

interface DiagramEdge {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
}

interface DiagramSpec {
  caption: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

const DIAGRAMS: Record<DiagramKind, DiagramSpec> = {
  "cad-pipeline": {
    caption: "Bi-Directional 2D/3D CAD & WASM Geometry Pipeline",
    nodes: [
      {
        x: 18,
        y: 26,
        w: 132,
        h: 54,
        title: "2D Plan Canvas",
        sub: "Pan / Pinch / Walls",
        accent: "sky",
      },
      {
        x: 194,
        y: 26,
        w: 148,
        h: 54,
        title: "Three.js Mesh Cache",
        sub: "60 FPS · >90% Raycast Cut",
        accent: "emerald",
      },
      {
        x: 386,
        y: 26,
        w: 146,
        h: 54,
        title: "OpenCascade WASM",
        sub: "Parametric Cuts & PBR",
        accent: "sky",
      },
      {
        x: 106,
        y: 122,
        w: 150,
        h: 50,
        title: "AWS S3 + MongoDB",
        sub: "Multi-Floor Scene State",
        accent: "zinc",
      },
      {
        x: 300,
        y: 122,
        w: 150,
        h: 50,
        title: "AI Snapshot & PDF",
        sub: "Render + Client Export",
        accent: "zinc",
      },
    ],
    edges: [
      { x1: 150, y1: 53, x2: 194, y2: 53, label: "Sync" },
      { x1: 342, y1: 53, x2: 386, y2: 53, label: "B-Rep" },
      { x1: 245, y1: 80, x2: 195, y2: 122 },
      { x1: 295, y1: 80, x2: 355, y2: 122 },
    ],
  },
  "mobile-offline": {
    caption: "Offline-First Mobile Architecture & Async Worker Sync",
    nodes: [
      {
        x: 18,
        y: 26,
        w: 132,
        h: 54,
        title: "React Native UI",
        sub: "Android & iOS Client",
        accent: "sky",
      },
      {
        x: 192,
        y: 26,
        w: 150,
        h: 54,
        title: "SQLite / Realm Cache",
        sub: "<100ms Indexed Reads",
        accent: "emerald",
      },
      {
        x: 384,
        y: 26,
        w: 148,
        h: 54,
        title: "Node.js + Redis",
        sub: "50+ Services & OTP JWT",
        accent: "sky",
      },
      {
        x: 112,
        y: 122,
        w: 146,
        h: 50,
        title: "BullMQ Workers",
        sub: "-40% API Response Time",
        accent: "zinc",
      },
      {
        x: 302,
        y: 122,
        w: 152,
        h: 50,
        title: "FCM Push & Payments",
        sub: "Multi-Lang + CCAvenue",
        accent: "zinc",
      },
    ],
    edges: [
      { x1: 150, y1: 53, x2: 192, y2: 53, label: "Local" },
      { x1: 342, y1: 53, x2: 384, y2: 53, label: "Delta" },
      { x1: 420, y1: 80, x2: 225, y2: 122 },
      { x1: 465, y1: 80, x2: 390, y2: 122 },
    ],
  },
  "multiplayer-realtime": {
    caption: "Sub-100ms Socket.IO State Sync, WebRTC Voice & Off-Thread AI",
    nodes: [
      {
        x: 18,
        y: 26,
        w: 134,
        h: 54,
        title: "Match Clients",
        sub: "React Native + ELO",
        accent: "sky",
      },
      {
        x: 194,
        y: 26,
        w: 150,
        h: 54,
        title: "Socket.IO Gateway",
        sub: "<100ms Board State Sync",
        accent: "emerald",
      },
      {
        x: 386,
        y: 26,
        w: 146,
        h: 54,
        title: "WebRTC Voice Room",
        sub: "Subscription-Gated",
        accent: "sky",
      },
      {
        x: 108,
        y: 122,
        w: 156,
        h: 50,
        title: "Off-Thread Minimax",
        sub: "Alpha-Beta Pruning AI",
        accent: "zinc",
      },
      {
        x: 302,
        y: 122,
        w: 154,
        h: 50,
        title: "Play IAP Verifier",
        sub: "Server Receipt Check",
        accent: "zinc",
      },
    ],
    edges: [
      { x1: 152, y1: 53, x2: 194, y2: 53, label: "WS" },
      { x1: 344, y1: 53, x2: 386, y2: 53, label: "RTP" },
      { x1: 86, y1: 80, x2: 156, y2: 122 },
      { x1: 270, y1: 80, x2: 360, y2: 122 },
    ],
  },
  "monitoring-telemetry": {
    caption: "Cron Health Probe Scheduler & OpenTelemetry Pipeline",
    nodes: [
      {
        x: 18,
        y: 26,
        w: 134,
        h: 54,
        title: "Cron Scheduler",
        sub: "30s – 5m Intervals",
        accent: "sky",
      },
      {
        x: 194,
        y: 26,
        w: 150,
        h: 54,
        title: "Probe Workers",
        sub: "500+ Endpoints Tracked",
        accent: "emerald",
      },
      {
        x: 386,
        y: 26,
        w: 146,
        h: 54,
        title: "Prisma + Postgres",
        sub: "Uptime & Incident Logs",
        accent: "sky",
      },
      {
        x: 106,
        y: 122,
        w: 154,
        h: 50,
        title: "OTel + Grafana",
        sub: "Latency Span Tracing",
        accent: "zinc",
      },
      {
        x: 300,
        y: 122,
        w: 154,
        h: 50,
        title: "Alert & Billing",
        sub: "Instant Email + Cashfree",
        accent: "zinc",
      },
    ],
    edges: [
      { x1: 152, y1: 53, x2: 194, y2: 53, label: "Tick" },
      { x1: 344, y1: 53, x2: 386, y2: 53, label: "Write" },
      { x1: 245, y1: 80, x2: 195, y2: 122 },
      { x1: 295, y1: 80, x2: 355, y2: 122 },
    ],
  },
  "ai-pipeline": {
    caption: "Queued Multi-LLM Inference & Human-in-the-Loop Verification",
    nodes: [
      {
        x: 18,
        y: 26,
        w: 132,
        h: 54,
        title: "Inbound Payload",
        sub: "Lead / Text / Image",
        accent: "sky",
      },
      {
        x: 192,
        y: 26,
        w: 148,
        h: 54,
        title: "BullMQ / Encryption",
        sub: "Queued + Zero-PII",
        accent: "emerald",
      },
      {
        x: 382,
        y: 26,
        w: 150,
        h: 54,
        title: "LLM Router",
        sub: "Mistral · LLaMA · GPT-4m",
        accent: "sky",
      },
      {
        x: 108,
        y: 122,
        w: 152,
        h: 50,
        title: "Scoring / Verdict",
        sub: "0–100 Intent / Confidence",
        accent: "zinc",
      },
      {
        x: 300,
        y: 122,
        w: 154,
        h: 50,
        title: "Approval & Telemetry",
        sub: "Human Review + OTel",
        accent: "zinc",
      },
    ],
    edges: [
      { x1: 150, y1: 53, x2: 192, y2: 53, label: "Enqueue" },
      { x1: 340, y1: 53, x2: 382, y2: 53, label: "Infer" },
      { x1: 425, y1: 80, x2: 220, y2: 122 },
      { x1: 260, y1: 147, x2: 300, y2: 147 },
    ],
  },
  "saas-automation": {
    caption: "Event-Driven SaaS Workflow & Analytics Architecture",
    nodes: [
      {
        x: 18,
        y: 26,
        w: 134,
        h: 54,
        title: "React / TS Client",
        sub: "Command UI & Filters",
        accent: "sky",
      },
      {
        x: 194,
        y: 26,
        w: 150,
        h: 54,
        title: "Node.js API Layer",
        sub: "Rules & Campaign Engine",
        accent: "emerald",
      },
      {
        x: 386,
        y: 26,
        w: 146,
        h: 54,
        title: "Webhook / Drip Jobs",
        sub: "Automated Sequences",
        accent: "sky",
      },
      {
        x: 108,
        y: 122,
        w: 150,
        h: 50,
        title: "Lead / Stage Store",
        sub: "State & Version Tracking",
        accent: "zinc",
      },
      {
        x: 300,
        y: 122,
        w: 150,
        h: 50,
        title: "Conversion Metrics",
        sub: "Real-Time Funnel Stats",
        accent: "zinc",
      },
    ],
    edges: [
      { x1: 152, y1: 53, x2: 194, y2: 53, label: "REST" },
      { x1: 344, y1: 53, x2: 386, y2: 53, label: "Trigger" },
      { x1: 245, y1: 80, x2: 195, y2: 122 },
      { x1: 295, y1: 80, x2: 355, y2: 122 },
    ],
  },
};

function getStroke(accent: DiagramNode["accent"]) {
  if (accent === "emerald") return "#10B981";
  if (accent === "sky") return "#38BDF8";
  return "#3F3F46";
}

export function ArchitectureDiagram({ kind }: { kind: DiagramKind }) {
  const spec = DIAGRAMS[kind];

  return (
    <div className="rounded-xl border border-white/10 bg-[#07090D] p-3.5 bg-dot-matrix">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-sky-400">
          System Topology
        </span>
        <span className="font-mono text-[11px] text-zinc-500">
          {spec.caption}
        </span>
      </div>
      <svg
        viewBox="0 0 550 192"
        className="w-full h-auto"
        role="img"
        aria-label={spec.caption}
      >
        <defs>
          <marker
            id={`arrow-${kind}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#52525B" />
          </marker>
        </defs>

        {spec.edges.map((edge, idx) => {
          const mx = (edge.x1 + edge.x2) / 2;
          const my = (edge.y1 + edge.y2) / 2;
          return (
            <g key={idx}>
              <line
                x1={edge.x1}
                y1={edge.y1}
                x2={edge.x2}
                y2={edge.y2}
                stroke="#52525B"
                strokeWidth="1.4"
                strokeDasharray="3 3"
                markerEnd={`url(#arrow-${kind})`}
              />
              {edge.label ? (
                <text
                  x={mx}
                  y={my - 6}
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="9"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  {edge.label}
                </text>
              ) : null}
            </g>
          );
        })}

        {spec.nodes.map((node, idx) => (
          <g key={idx}>
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height={node.h}
              rx="8"
              fill="#0F172A"
              fillOpacity="0.85"
              stroke={getStroke(node.accent)}
              strokeOpacity="0.7"
              strokeWidth="1.2"
            />
            <circle
              cx={node.x + 12}
              cy={node.y + 18}
              r="3"
              fill={getStroke(node.accent)}
            />
            <text
              x={node.x + 21}
              y={node.y + 21}
              fill="#F4F4F5"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="var(--font-inter), sans-serif"
            >
              {node.title}
            </text>
            <text
              x={node.x + 12}
              y={node.y + 39}
              fill="#94A3B8"
              fontSize="9"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              {node.sub}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function HeroSystemDiagram() {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0B0F17]/90 p-5 shadow-2xl shadow-black/60 backdrop-blur-md">
      <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-xs text-zinc-300">
            production_architecture.svg
          </span>
        </div>
        <span className="rounded border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] text-sky-300">
          3+ YRS SHIPPED
        </span>
      </div>

      <svg
        viewBox="0 0 460 320"
        className="w-full h-auto"
        role="img"
        aria-label="Full-stack and React Native production architecture diagram"
      >
        <defs>
          <marker
            id="hero-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38BDF8" />
          </marker>
        </defs>

        {/* Layer 1: Clients */}
        <text
          x="14"
          y="18"
          fill="#64748B"
          fontSize="10"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          01 // CLIENT RUNTIMES
        </text>
        <rect
          x="14"
          y="28"
          width="206"
          height="62"
          rx="8"
          fill="#0F172A"
          stroke="#38BDF8"
          strokeOpacity="0.55"
        />
        <text x="28" y="51" fill="#F8FAFC" fontSize="12" fontWeight="600">
          React Native (iOS / Android)
        </text>
        <text
          x="28"
          y="71"
          fill="#94A3B8"
          fontSize="10"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          SQLite · Realm · WebRTC · 1M+ DL
        </text>

        <rect
          x="240"
          y="28"
          width="206"
          height="62"
          rx="8"
          fill="#0F172A"
          stroke="#38BDF8"
          strokeOpacity="0.55"
        />
        <text x="254" y="51" fill="#F8FAFC" fontSize="12" fontWeight="600">
          Next.js + Three.js / WASM
        </text>
        <text
          x="254"
          y="71"
          fill="#94A3B8"
          fontSize="10"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          60 FPS CAD · Static / App Router
        </text>

        {/* Arrows Down */}
        <line
          x1="117"
          y1="90"
          x2="165"
          y2="128"
          stroke="#38BDF8"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          markerEnd="url(#hero-arrow)"
        />
        <line
          x1="343"
          y1="90"
          x2="295"
          y2="128"
          stroke="#38BDF8"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          markerEnd="url(#hero-arrow)"
        />

        {/* Layer 2: Services & Queues */}
        <text
          x="14"
          y="120"
          fill="#64748B"
          fontSize="10"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          02 // DISTRIBUTED SERVICES
        </text>
        <rect
          x="14"
          y="130"
          width="432"
          height="68"
          rx="8"
          fill="#0F172A"
          stroke="#10B981"
          strokeOpacity="0.55"
        />
        <text x="28" y="155" fill="#F8FAFC" fontSize="12" fontWeight="600">
          Node.js / TypeScript Core · 50+ Production APIs
        </text>
        <text
          x="28"
          y="177"
          fill="#6EE7B7"
          fontSize="10"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          BullMQ Workers (-40% Latency) · Socket.IO (&lt;100ms) · Redis Cache
        </text>

        {/* Arrows Down */}
        <line
          x1="130"
          y1="198"
          x2="130"
          y2="236"
          stroke="#38BDF8"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          markerEnd="url(#hero-arrow)"
        />
        <line
          x1="330"
          y1="198"
          x2="330"
          y2="236"
          stroke="#38BDF8"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          markerEnd="url(#hero-arrow)"
        />

        {/* Layer 3: Data, AI & Cloud */}
        <text
          x="14"
          y="228"
          fill="#64748B"
          fontSize="10"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          03 // DATA, LLM &amp; CLOUD OPS
        </text>
        <rect
          x="14"
          y="238"
          width="206"
          height="66"
          rx="8"
          fill="#111827"
          stroke="#3F3F46"
        />
        <text x="28" y="262" fill="#F8FAFC" fontSize="12" fontWeight="600">
          MongoDB · PostgreSQL · AI
        </text>
        <text
          x="28"
          y="283"
          fill="#94A3B8"
          fontSize="10"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          OpenAI · Mistral · LLaMA 3.1
        </text>

        <rect
          x="240"
          y="238"
          width="206"
          height="66"
          rx="8"
          fill="#111827"
          stroke="#3F3F46"
        />
        <text x="254" y="262" fill="#F8FAFC" fontSize="12" fontWeight="600">
          AWS + Docker + Telemetry
        </text>
        <text
          x="254"
          y="283"
          fill="#94A3B8"
          fontSize="10"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          EC2/S3/RDS · GitHub CI · OTel
        </text>
      </svg>
    </div>
  );
}
