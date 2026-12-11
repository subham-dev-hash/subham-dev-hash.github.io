"use client";

import { useEffect, useState } from "react";
import type { Metric } from "web-vitals";

interface VitalsState {
  lcp: string;
  cls: string;
  inp: string;
  fcp: string;
  ttfb: string;
}

function formatMs(val: number): string {
  if (!Number.isFinite(val)) return "—";
  return val < 1000 ? `${Math.round(val)}ms` : `${(val / 1000).toFixed(2)}s`;
}

function formatBuildTime(iso?: string): string {
  if (!iso) return "local";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toISOString().slice(0, 16).replace("T", " ") + "Z";
}

export function TelemetryStrip({
  rightSlot,
}: {
  rightSlot?: React.ReactNode;
}) {
  const [vitals, setVitals] = useState<VitalsState>({
    lcp: "—",
    cls: "—",
    inp: "—",
    fcp: "—",
    ttfb: "—",
  });

  useEffect(() => {
    let active = true;
    import("web-vitals").then(({ onCLS, onFCP, onINP, onLCP, onTTFB }) => {
      if (!active) return;

      const update = (key: keyof VitalsState) => (metric: Metric) => {
        if (!active) return;
        const formatted =
          key === "cls" ? metric.value.toFixed(3) : formatMs(metric.value);
        setVitals((prev) => ({ ...prev, [key]: formatted }));
      };

      onLCP(update("lcp"), { reportAllChanges: true });
      onCLS(update("cls"), { reportAllChanges: true });
      onINP(update("inp"), { reportAllChanges: true });
      onFCP(update("fcp"));
      onTTFB(update("ttfb"));
    });

    return () => {
      active = false;
    };
  }, []);

  const commitSha = process.env.NEXT_PUBLIC_COMMIT_SHA || "local";
  const buildTime = formatBuildTime(process.env.NEXT_PUBLIC_BUILD_TIME);

  return (
    <aside
      aria-label="Live runtime telemetry"
      className="border-b border-[#CFC7B8] bg-[#ECE6D8]/85"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 font-mono text-[11px] text-[#524E47] sm:px-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#161614]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1E40AF]" />
            <span>Live Vitals</span>
          </span>
          <span>
            LCP <strong className="text-[#161614]">{vitals.lcp}</strong>
          </span>
          <span>
            INP <strong className="text-[#161614]">{vitals.inp}</strong>
          </span>
          <span>
            CLS <strong className="text-[#161614]">{vitals.cls}</strong>
          </span>
          <span className="hidden sm:inline">
            FCP <strong className="text-[#161614]">{vitals.fcp}</strong>
          </span>
          <span className="hidden md:inline">
            TTFB <strong className="text-[#161614]">{vitals.ttfb}</strong>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="hidden lg:inline">
            BUILD <strong className="text-[#161614]">{buildTime}</strong>
          </span>
          <span>
            SHA <strong className="text-[#9F2B11]">{commitSha}</strong>
          </span>
          {rightSlot}
        </div>
      </div>
    </aside>
  );
}
