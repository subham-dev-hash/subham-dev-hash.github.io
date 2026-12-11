"use client";

import { Monitor } from "lucide-react";
import type { ProjectCaseStudy } from "@/data/portfolio";

export function DeviceMockup({ project }: { project: ProjectCaseStudy }) {
  if (!project.screenshotSrc) return null;

  const isPhone = project.frameType === "phone";

  if (isPhone) {
    return (
      <div className="relative flex items-center justify-center rounded-xl border border-white/10 bg-[#07090D] p-5 bg-dot-matrix">
          <img
            src={project.screenshotSrc}
            alt={`${project.title} mobile screenshot`}
            width={540}
            height={1080}
            loading="lazy"
            className="h-72 w-auto rounded-2xl object-contain drop-shadow-[0_18px_35px_rgba(0,0,0,0.65)]"
          />
      </div>
    );
  }

  return (
    <div className="relative flex flex-col justify-center rounded-xl border border-white/10 bg-[#07090D] p-4 bg-dot-matrix">
      <div className="overflow-hidden rounded-xl border border-zinc-700/80 bg-zinc-950 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 bg-zinc-900/90 px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          </div>
          <div className="flex items-center gap-1.5 rounded border border-white/10 bg-zinc-950 px-2.5 py-0.5 font-mono text-[10px] text-zinc-400">
            <Monitor className="h-3 w-3 text-sky-400" />
            <span>{project.id}</span>
          </div>
          <div className="w-8" />
        </div>

        <div className="relative aspect-[16/10] w-full bg-zinc-950">
          <img
            src={project.screenshotSrc}
            alt={`${project.title} web screenshot`}
            width={1280}
            height={800}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}
