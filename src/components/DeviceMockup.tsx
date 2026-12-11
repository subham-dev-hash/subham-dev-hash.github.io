"use client";

import type { ProjectCaseStudy } from "@/data/portfolio";

export function DeviceMockup({ project }: { project: ProjectCaseStudy }) {
  if (!project.screenshotSrc) return null;

  const isPhone = project.frameType === "phone";

  if (isPhone) {
    return (
      <div className="relative flex items-center justify-center border border-[#CFC7B8] bg-[#ECE6D8]/70 p-5 bg-draft-dots">
        <img
          src={project.screenshotSrc}
          alt={`${project.title} mobile screenshot`}
          width={540}
          height={1080}
          loading="lazy"
          className="h-72 w-auto rounded-2xl object-contain drop-shadow-[0_14px_24px_rgba(22,22,20,0.18)]"
        />
      </div>
    );
  }

  return (
    <div className="relative flex flex-col justify-center border border-[#CFC7B8] bg-[#ECE6D8]/70 p-4 bg-draft-dots">
      <div className="overflow-hidden border border-[#161614] bg-[#FAF7F0] shadow-[4px_4px_0px_#CFC7B8]">
        <div className="flex items-center justify-between border-b border-[#CFC7B8] bg-[#ECE6D8] px-3 py-1.5 font-mono text-[10px] text-[#524E47]">
          <span>{project.id}</span>
          <span>VIEWPORT</span>
        </div>
        <div className="relative aspect-[16/10] w-full bg-[#F6F2E9]">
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
