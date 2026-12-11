"use client";

import { ImagePlus, Monitor, Smartphone } from "lucide-react";
import type { ProjectCaseStudy } from "@/data/portfolio";

export function DeviceMockup({ project }: { project: ProjectCaseStudy }) {
  const isPhone = project.frameType === "phone";

  if (isPhone) {
    return (
      <div className="relative flex items-center justify-center rounded-xl border border-white/10 bg-[#07090D] p-4 bg-dot-matrix">
        <div className="relative w-44 overflow-hidden rounded-[26px] border-2 border-zinc-700/80 bg-zinc-950 p-2 shadow-2xl">
          {/* Top speaker notch */}
          <div className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-zinc-800" />
          <div className="relative aspect-[9/15] w-full overflow-hidden rounded-[18px] border border-white/10 bg-gradient-to-b from-slate-900 to-zinc-950">
            {project.screenshotSrc ? (
              <img
                src={project.screenshotSrc}
                alt={`${project.title} mobile screenshot`}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full flex-col justify-between p-3">
                <div className="flex items-center justify-between">
                  <span className="h-2 w-10 rounded-full bg-sky-400/40" />
                  <Smartphone className="h-3.5 w-3.5 text-sky-400/70" />
                </div>

                {/* Realistic schematic app blocks */}
                <div className="space-y-2 my-auto">
                  <div className="rounded-lg border border-sky-400/20 bg-sky-400/5 p-2 text-center">
                    <ImagePlus className="mx-auto mb-1.5 h-5 w-5 text-sky-400/80" />
                    <p className="font-mono text-[9px] leading-tight text-zinc-300">
                      SCREENSHOT SLOT
                    </p>
                    <p className="mt-1 font-mono text-[8px] leading-tight text-zinc-500 break-words">
                      {project.screenshotPlaceholderLabel}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="h-8 rounded border border-white/5 bg-white/[0.03]" />
                    <div className="h-8 rounded border border-white/5 bg-white/[0.03]" />
                  </div>
                </div>

                <div className="flex justify-around border-t border-white/10 pt-2">
                  <span className="h-1.5 w-5 rounded-full bg-zinc-700" />
                  <span className="h-1.5 w-5 rounded-full bg-sky-400/50" />
                  <span className="h-1.5 w-5 rounded-full bg-zinc-700" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col justify-center rounded-xl border border-white/10 bg-[#07090D] p-4 bg-dot-matrix">
      <div className="overflow-hidden rounded-xl border border-zinc-700/80 bg-zinc-950 shadow-2xl">
        {/* Browser chrome */}
        <div className="flex items-center justify-between border-b border-white/10 bg-zinc-900/90 px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          </div>
          <div className="flex items-center gap-1.5 rounded border border-white/10 bg-zinc-950 px-2.5 py-0.5 font-mono text-[10px] text-zinc-400">
            <Monitor className="h-3 w-3 text-sky-400" />
            <span>{project.id}.app</span>
          </div>
          <div className="w-8" />
        </div>

        <div className="relative aspect-[16/10] w-full bg-gradient-to-br from-slate-950 via-zinc-950 to-slate-900">
          {project.screenshotSrc ? (
            <img
              src={project.screenshotSrc}
              alt={`${project.title} web screenshot`}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full flex-col justify-between p-4">
              <div className="grid grid-cols-3 gap-2">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-md border border-white/10 bg-white/[0.02] px-2 py-1.5"
                  >
                    <div className="font-mono text-xs font-semibold text-sky-300">
                      {m.value}
                    </div>
                    <div className="font-mono text-[9px] text-zinc-500">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="my-auto rounded-lg border border-dashed border-sky-400/30 bg-sky-400/[0.04] p-3 text-center">
                <ImagePlus className="mx-auto mb-1.5 h-5 w-5 text-sky-400" />
                <p className="font-mono text-[10px] font-medium text-zinc-200">
                  PRODUCT SCREENSHOT PLACEHOLDER
                </p>
                <p className="mt-1 font-mono text-[9px] text-zinc-400">
                  {project.screenshotPlaceholderLabel}
                </p>
              </div>

              <div className="flex items-center justify-between font-mono text-[9px] text-zinc-500">
                <span>STATUS: READY FOR DROP-IN ASSET</span>
                <span className="text-emerald-400">● 60 FPS / STATIC</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
