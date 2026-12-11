"use client";

import { useEffect, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import type { DiagramKind } from "@/data/portfolio";

interface InteractiveNode {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  why: string;
  failureMode: string;
  accent: "cobalt" | "vermilion" | "ink";
}

interface InteractiveEdge {
  from: string;
  to: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
}

interface InteractiveDiagramSpec {
  caption: string;
  traceSequence: string[];
  nodes: InteractiveNode[];
  edges: InteractiveEdge[];
}

const SPECS: Record<DiagramKind, InteractiveDiagramSpec> = {
  "mobile-offline": {
    caption: "Offline-First SQLite Storage & Sync Architecture",
    traceSequence: ["rn-ui", "sqlite-layer", "sync-delta", "node-api"],
    nodes: [
      {
        id: "rn-ui",
        x: 16,
        y: 24,
        w: 152,
        h: 56,
        title: "React Native UI",
        sub: "Low-RAM Android",
        why: "Thin presentation layer kept free of heavy startup hydration so cold starts stay fast.",
        failureMode: "Falls back to cached view snapshots without spinners.",
        accent: "cobalt",
      },
      {
        id: "sqlite-layer",
        x: 200,
        y: 24,
        w: 154,
        h: 56,
        title: "Indexed SQLite",
        sub: "<100ms Local Reads",
        why: "Composite B-tree indexes let panchang & festival queries complete locally without touching the network.",
        failureMode: "100% functional offline; zero blank screens in dead zones.",
        accent: "vermilion",
      },
      {
        id: "sync-delta",
        x: 386,
        y: 24,
        w: 146,
        h: 56,
        title: "Delta Sync Queue",
        sub: "Background Refresh",
        why: "Detects connectivity and syncs festival/calendar updates incrementally in small batches.",
        failureMode: "Retries with exponential backoff on flaky 3G/4G connections.",
        accent: "cobalt",
      },
      {
        id: "node-api",
        x: 200,
        y: 118,
        w: 154,
        h: 52,
        title: "Node.js + AdMob",
        sub: "Versioned Payloads",
        why: "Serves compact content diffs and lifecycle-aware ad preloads off the scroll thread.",
        failureMode: "Ad preload failures degrade silently without blocking UI.",
        accent: "ink",
      },
    ],
    edges: [
      { from: "rn-ui", to: "sqlite-layer", x1: 168, y1: 52, x2: 200, y2: 52, label: "Query" },
      { from: "sqlite-layer", to: "sync-delta", x1: 354, y1: 52, x2: 386, y2: 52, label: "Sync" },
      { from: "sync-delta", to: "node-api", x1: 440, y1: 80, x2: 354, y2: 138, label: "Pull" },
    ],
  },
  "cad-pipeline": {
    caption: "Bi-Directional 2D/3D Three.js & OpenCascade WASM Pipeline",
    traceSequence: ["plan-2d", "three-cache", "occt-wasm", "s3-export"],
    nodes: [
      {
        id: "plan-2d",
        x: 16,
        y: 24,
        w: 148,
        h: 56,
        title: "2D Plan Canvas",
        sub: "Pan / Pinch / Walls",
        why: "Captures precision architectural dimensions and gesture edits before syncing into 3D.",
        failureMode: "Debounces invalid wall intersections cleanly before extrusion.",
        accent: "cobalt",
      },
      {
        id: "three-cache",
        x: 196,
        y: 24,
        w: 162,
        h: 56,
        title: "Three.js Mesh Cache",
        sub: "60 FPS · Raycast Cut",
        why: "Caches mesh hierarchies and throttles pointer raycasting by >90% to eliminate scene-traversal stalls.",
        failureMode: "Drops to coarser bounding-box hits on slower GPUs.",
        accent: "vermilion",
      },
      {
        id: "occt-wasm",
        x: 388,
        y: 24,
        w: 146,
        h: 56,
        title: "OpenCascade WASM",
        sub: "Parametric Cuts",
        why: "Runs exact B-Rep cabinetry cutouts and PBR material mapping locally in WebAssembly.",
        failureMode: "Falls back to bounding-box preview while WASM tessellates.",
        accent: "cobalt",
      },
      {
        id: "s3-export",
        x: 196,
        y: 118,
        w: 162,
        h: 52,
        title: "S3 + Client PDF",
        sub: "Multi-Floor State",
        why: "Persists multi-floor scene graphs to MongoDB/S3 and compiles architectural PDF sheets client-side.",
        failureMode: "Autosaves local draft snapshot if S3 upload is interrupted.",
        accent: "ink",
      },
    ],
    edges: [
      { from: "plan-2d", to: "three-cache", x1: 164, y1: 52, x2: 196, y2: 52, label: "Sync" },
      { from: "three-cache", to: "occt-wasm", x1: 358, y1: 52, x2: 388, y2: 52, label: "B-Rep" },
      { from: "three-cache", to: "s3-export", x1: 277, y1: 80, x2: 277, y2: 118, label: "Save" },
    ],
  },
  "bullmq-realtime": {
    caption: "Node.js API + Redis Cache + BullMQ Async Worker Pipeline",
    traceSequence: ["client-app", "api-gateway", "redis-bullmq", "aws-rds"],
    nodes: [
      {
        id: "client-app",
        x: 16,
        y: 24,
        w: 146,
        h: 56,
        title: "Client + Realm",
        sub: "WebSocket & Cache",
        why: "Keeps interactive charts and chat instant locally with Realm + Redux Persist.",
        failureMode: "Buffers outbound chat retries across temporary drops.",
        accent: "cobalt",
      },
      {
        id: "api-gateway",
        x: 194,
        y: 24,
        w: 160,
        h: 56,
        title: "Node.js Core API",
        sub: "OTP · JWT · Socket",
        why: "Handles lightweight auth, WebSocket frames, and immediate HTTP 202 acknowledgments.",
        failureMode: "Isolated from CPU spikes once heavy jobs move to workers.",
        accent: "vermilion",
      },
      {
        id: "redis-bullmq",
        x: 386,
        y: 24,
        w: 148,
        h: 56,
        title: "Redis + BullMQ",
        sub: "Async Job Workers",
        why: "Decouples PDF reports, FCM multi-lang pushes, and KYC verification off the API event loop.",
        failureMode: "Dead-letter queue retries transient failures automatically.",
        accent: "cobalt",
      },
      {
        id: "aws-rds",
        x: 194,
        y: 118,
        w: 160,
        h: 52,
        title: "MongoDB / AWS RDS",
        sub: "CCAvenue & KYC",
        why: "Stores verified transactions, KYC records, and indexed consultation history.",
        failureMode: "Read queries hit Redis cache first during burst traffic.",
        accent: "ink",
      },
    ],
    edges: [
      { from: "client-app", to: "api-gateway", x1: 162, y1: 52, x2: 194, y2: 52, label: "WS/HTTP" },
      { from: "api-gateway", to: "redis-bullmq", x1: 354, y1: 52, x2: 386, y2: 52, label: "Enqueue" },
      { from: "redis-bullmq", to: "aws-rds", x1: 440, y1: 80, x2: 354, y2: 138, label: "Persist" },
    ],
  },
  "multiplayer-realtime": {
    caption: "Sub-100ms Socket.IO State Sync, WebRTC Voice & Off-Thread AI",
    traceSequence: ["client-app", "socket-gw", "ai-worker", "play-iap"],
    nodes: [
      {
        id: "client-app",
        x: 16,
        y: 24,
        w: 146,
        h: 56,
        title: "Match Clients",
        sub: "React Native + ELO",
        why: "Renders smooth 60 FPS piece drags and optimistic move previews.",
        failureMode: "Reconciles authoritative board state cleanly on reconnect.",
        accent: "cobalt",
      },
      {
        id: "socket-gw",
        x: 194,
        y: 24,
        w: 160,
        h: 56,
        title: "Socket.IO + WebRTC",
        sub: "<100ms State Sync",
        why: "Coordinates matchmaking queues, turn validation, and gated voice rooms.",
        failureMode: "Falls back to turn-based reconnect token if voice drops.",
        accent: "vermilion",
      },
      {
        id: "ai-worker",
        x: 386,
        y: 24,
        w: 148,
        h: 56,
        title: "Off-Thread AI",
        sub: "Minimax Alpha-Beta",
        why: "Runs game-tree pruning off the React Native JS thread so touch stays responsive.",
        failureMode: "Depth-bounded search guarantees bounded turn latency.",
        accent: "cobalt",
      },
      {
        id: "play-iap",
        x: 194,
        y: 118,
        w: 160,
        h: 52,
        title: "Google Play IAP",
        sub: "Receipt Verification",
        why: "Validates coin/subscription receipts server-side before unlocking voice rooms.",
        failureMode: "Idempotent receipt check prevents duplicate grants.",
        accent: "ink",
      },
    ],
    edges: [
      { from: "client-app", to: "socket-gw", x1: 162, y1: 52, x2: 194, y2: 52, label: "WS" },
      { from: "socket-gw", to: "ai-worker", x1: 354, y1: 52, x2: 386, y2: 52, label: "Prune" },
      { from: "socket-gw", to: "play-iap", x1: 274, y1: 80, x2: 274, y2: 118, label: "Verify" },
    ],
  },
  "monitoring-telemetry": {
    caption: "Scheduled Endpoint Probes & OpenTelemetry Span Tracing",
    traceSequence: ["cron-tick", "probe-worker", "prisma-db", "otel-grafana"],
    nodes: [
      {
        id: "cron-tick",
        x: 16,
        y: 24,
        w: 146,
        h: 56,
        title: "Cron Scheduler",
        sub: "30s – 5m Cadence",
        why: "Schedules tiered probe frequencies across Free, Pro, and Business plans.",
        failureMode: "Jittered dispatch prevents thundering-herd probe spikes.",
        accent: "cobalt",
      },
      {
        id: "probe-worker",
        x: 194,
        y: 24,
        w: 160,
        h: 56,
        title: "Probe Workers",
        sub: "500+ Endpoints",
        why: "Executes concurrent HTTP health checks with strict timeout budgets.",
        failureMode: "Confirms outage from second retry before firing alerts.",
        accent: "vermilion",
      },
      {
        id: "prisma-db",
        x: 386,
        y: 24,
        w: 148,
        h: 56,
        title: "Prisma + Postgres",
        sub: "Incident History",
        why: "Persists status transitions, uptime aggregates, and Cashfree plan state.",
        failureMode: "Batched status writes avoid connection pool exhaustion.",
        accent: "cobalt",
      },
      {
        id: "otel-grafana",
        x: 194,
        y: 118,
        w: 160,
        h: 52,
        title: "OTel + Grafana",
        sub: "Spans & Email Alert",
        why: "Exports trace spans and fires downtime/recovery notifications within seconds.",
        failureMode: "Alert dispatcher retries via queued mail transport.",
        accent: "ink",
      },
    ],
    edges: [
      { from: "cron-tick", to: "probe-worker", x1: 162, y1: 52, x2: 194, y2: 52, label: "Tick" },
      { from: "probe-worker", to: "prisma-db", x1: 354, y1: 52, x2: 386, y2: 52, label: "Log" },
      { from: "probe-worker", to: "otel-grafana", x1: 274, y1: 80, x2: 274, y2: 118, label: "Trace" },
    ],
  },
  "ai-pipeline": {
    caption: "Queued Multi-LLM Routing & Verification",
    traceSequence: ["inbound", "queue", "llm-router", "review"],
    nodes: [
      {
        id: "inbound",
        x: 16,
        y: 24,
        w: 146,
        h: 56,
        title: "Inbound Payload",
        sub: "Lead / Screenshot",
        why: "Normalizes incoming buyer signals or transient scam screenshots.",
        failureMode: "Rejects oversized payloads before queuing.",
        accent: "cobalt",
      },
      {
        id: "queue",
        x: 194,
        y: 24,
        w: 160,
        h: 56,
        title: "BullMQ / Zero-PII",
        sub: "Encrypted Transit",
        why: "Isolates external model latency and ensures sensitive user text isn't persisted.",
        failureMode: "Rate-limits model bursts cleanly.",
        accent: "vermilion",
      },
      {
        id: "llm-router",
        x: 386,
        y: 24,
        w: 148,
        h: 56,
        title: "Multi-LLM Router",
        sub: "Mistral · LLaMA · GPT",
        why: "Routes routine classification to open-source models and complex reasoning to OpenAI.",
        failureMode: "Falls back across providers if an endpoint times out.",
        accent: "cobalt",
      },
      {
        id: "review",
        x: 194,
        y: 118,
        w: 160,
        h: 52,
        title: "Approval & Score",
        sub: "0–100 / Confidence",
        why: "Keeps humans in the loop before outbound sales emails send.",
        failureMode: "Flags low-confidence outputs for manual review.",
        accent: "ink",
      },
    ],
    edges: [
      { from: "inbound", to: "queue", x1: 162, y1: 52, x2: 194, y2: 52, label: "Ingest" },
      { from: "queue", to: "llm-router", x1: 354, y1: 52, x2: 386, y2: 52, label: "Infer" },
      { from: "llm-router", to: "review", x1: 440, y1: 80, x2: 354, y2: 138, label: "Score" },
    ],
  },
};

function strokeColor(accent: InteractiveNode["accent"]) {
  if (accent === "vermilion") return "#C43B1B";
  if (accent === "cobalt") return "#1E40AF";
  return "#161614";
}

export function SystemDocDiagram({
  kind,
  hasLatencyToggle,
}: {
  kind: DiagramKind;
  hasLatencyToggle?: boolean;
}) {
  const spec = SPECS[kind];
  const [selectedId, setSelectedId] = useState<string>(spec.nodes[0].id);
  const [traceStep, setTraceStep] = useState<number | null>(null);
  const [latencyMode, setLatencyMode] = useState<"before" | "after">("after");

  const activeNode =
    spec.nodes.find((n) => n.id === selectedId) || spec.nodes[0];

  useEffect(() => {
    if (traceStep === null) return;
    if (traceStep >= spec.traceSequence.length) {
      const doneTimer = window.setTimeout(() => setTraceStep(null), 900);
      return () => window.clearTimeout(doneTimer);
    }

    const activeId = spec.traceSequence[traceStep];
    setSelectedId(activeId);

    const stepDelay =
      hasLatencyToggle && latencyMode === "before" ? 950 : 520;
    const timer = window.setTimeout(
      () => setTraceStep((prev) => (prev === null ? null : prev + 1)),
      stepDelay
    );
    return () => window.clearTimeout(timer);
  }, [traceStep, spec.traceSequence, hasLatencyToggle, latencyMode]);

  const highlightedId =
    traceStep !== null && traceStep < spec.traceSequence.length
      ? spec.traceSequence[traceStep]
      : selectedId;

  return (
    <div className="border border-[#CFC7B8] bg-[#F6F2E9] p-4 bg-draft-dots">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#CFC7B8] pb-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#524E47]">
          {spec.caption}
        </span>

        <div className="flex flex-wrap items-center gap-2">
          {hasLatencyToggle ? (
            <div
              role="group"
              aria-label="BullMQ before and after latency comparison"
              className="flex items-center border border-[#161614] bg-[#FAF7F0] p-0.5 font-mono text-[10px]"
            >
              <button
                type="button"
                onClick={() => {
                  setLatencyMode("before");
                  setTraceStep(0);
                }}
                className={`px-2 py-0.5 transition-colors ${
                  latencyMode === "before"
                    ? "bg-[#161614] text-[#F6F2E9]"
                    : "text-[#524E47] hover:text-[#161614]"
                }`}
              >
                Before: Sync Blocking
              </button>
              <button
                type="button"
                onClick={() => {
                  setLatencyMode("after");
                  setTraceStep(0);
                }}
                className={`px-2 py-0.5 transition-colors ${
                  latencyMode === "after"
                    ? "bg-[#C43B1B] text-[#F6F2E9]"
                    : "text-[#524E47] hover:text-[#161614]"
                }`}
              >
                After: BullMQ (-40%)
              </button>
            </div>
          ) : null}

          <button
            type="button"
            onClick={() => setTraceStep(0)}
            className="inline-flex items-center gap-1 border border-[#161614] bg-[#FAF7F0] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#161614] transition-colors hover:bg-[#161614] hover:text-[#F6F2E9]"
          >
            {traceStep !== null ? (
              <>
                <RotateCcw className="h-3 w-3" />
                <span>Tracing...</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3 text-[#C43B1B]" />
                <span>Trace Request</span>
              </>
            )}
          </button>
        </div>
      </div>

      {hasLatencyToggle ? (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border border-[#CFC7B8] bg-[#FAF7F0] px-3 py-1.5 font-mono text-[11px]">
          <span className="text-[#524E47]">
            {latencyMode === "before"
              ? "SYNC PATH: Express handler blocks on inline PDF/FCM work"
              : "ASYNC WORKER: Express returns immediately; BullMQ drains Redis queue"}
          </span>
          <span
            className={
              latencyMode === "after"
                ? "font-semibold text-[#C43B1B]"
                : "font-semibold text-[#524E47]"
            }
          >
            {latencyMode === "before"
              ? "Baseline API Response"
              : "-40% API Response Latency"}
          </span>
        </div>
      ) : null}

      <svg
        viewBox="0 0 550 184"
        className="w-full h-auto"
        role="img"
        aria-label={`${spec.caption} interactive architecture diagram`}
      >
        <defs>
          <marker
            id={`sys-arrow-${kind}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#1E40AF" />
          </marker>
        </defs>

        {spec.edges.map((edge, idx) => {
          const isEdgeActive =
            traceStep !== null &&
            (spec.traceSequence[traceStep] === edge.to ||
              spec.traceSequence[traceStep] === edge.from);
          const mx = (edge.x1 + edge.x2) / 2;
          const my = (edge.y1 + edge.y2) / 2;
          return (
            <g key={idx}>
              <line
                x1={edge.x1}
                y1={edge.y1}
                x2={edge.x2}
                y2={edge.y2}
                stroke={isEdgeActive ? "#C43B1B" : "#1E40AF"}
                strokeOpacity={isEdgeActive ? 1 : 0.45}
                strokeWidth={isEdgeActive ? "2" : "1.3"}
                strokeDasharray="3 3"
                markerEnd={`url(#sys-arrow-${kind})`}
              />
              {edge.label ? (
                <text
                  x={mx}
                  y={my - 6}
                  textAnchor="middle"
                  fill={isEdgeActive ? "#C43B1B" : "#524E47"}
                  fontSize="9"
                  fontFamily="var(--font-jetbrains-mono), monospace"
                >
                  {edge.label}
                </text>
              ) : null}
            </g>
          );
        })}

        {spec.nodes.map((node) => {
          const isSelected = highlightedId === node.id;
          const baseStroke = strokeColor(node.accent);
          return (
            <g
              key={node.id}
              role="button"
              tabIndex={0}
              aria-label={`${node.title}: ${node.sub}. Click to inspect why it exists.`}
              onClick={() => {
                setTraceStep(null);
                setSelectedId(node.id);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setTraceStep(null);
                  setSelectedId(node.id);
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="3"
                fill={isSelected ? "#161614" : "#FAF7F0"}
                stroke={isSelected ? "#C43B1B" : baseStroke}
                strokeWidth={isSelected ? "2" : "1.2"}
              />
              <circle
                cx={node.x + 12}
                cy={node.y + 19}
                r="3"
                fill={isSelected ? "#C43B1B" : baseStroke}
              />
              <text
                x={node.x + 21}
                y={node.y + 22}
                fill={isSelected ? "#F6F2E9" : "#161614"}
                fontSize="10.5"
                fontWeight="600"
                fontFamily="var(--font-plex-sans), sans-serif"
              >
                {node.title}
              </text>
              <text
                x={node.x + 12}
                y={node.y + 40}
                fill={isSelected ? "#CFC7B8" : "#524E47"}
                fontSize="9"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {node.sub}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Node Inspector Panel */}
      <div className="mt-3 border-t border-[#CFC7B8] pt-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C43B1B]">
            Node Spec: {activeNode.title}
          </span>
          <span className="font-mono text-[10px] text-[#524E47]">
            Click any node above to inspect
          </span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-[#161614]">
          <strong>Why it exists:</strong> {activeNode.why}
        </p>
        <p className="mt-1 font-mono text-[11px] text-[#524E47]">
          <strong>Resilience:</strong> {activeNode.failureMode}
        </p>
      </div>
    </div>
  );
}
