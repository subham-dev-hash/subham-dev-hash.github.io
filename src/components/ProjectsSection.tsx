"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, ExternalLink, FolderGit2 } from "lucide-react";
import { PROJECTS, type ProjectCaseStudy } from "@/data/portfolio";
import { DeviceMockup } from "./DeviceMockup";
import { Reveal } from "./Reveal";
import { SystemDocDiagram } from "./SystemDocDiagram";

function FlagshipSystemDoc({ project }: { project: ProjectCaseStudy }) {
  const hasScreenshot = Boolean(project.screenshotSrc);

  return (
    <Reveal>
      <article
        id={`project-${project.id}`}
        className="border border-[#161614] bg-[#FAF7F0] shadow-[4px_4px_0px_#CFC7B8]"
      >
        {/* Doc Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#161614] bg-[#ECE6D8] px-5 py-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-semibold text-[#C43B1B]">
              {project.docNumber}
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-[#524E47]">
              {project.category} · {project.visibility}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {project.liveUrl && project.liveUrlLabel ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#161614] px-3 py-1 font-mono text-[11px] text-[#F6F2E9] transition-colors hover:bg-[#C43B1B]"
              >
                <ExternalLink className="h-3 w-3" />
                <span>{project.liveUrlLabel}</span>
              </a>
            ) : null}
          </div>
        </div>

        <div className="grid gap-6 p-5 lg:grid-cols-12 lg:p-6">
          {/* Left: Structured System Doc Write-up */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h3 className="font-serif text-2xl font-medium tracking-tight text-[#161614] sm:text-3xl">
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-[#524E47]">{project.subtitle}</p>

              {/* Metrics Strip */}
              <div className="mt-5 grid grid-cols-3 divide-x divide-[#CFC7B8] border border-[#161614] bg-[#F6F2E9]">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="px-3 py-2.5">
                    <div className="font-mono text-base font-semibold text-[#C43B1B]">
                      {metric.value}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#524E47]">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Problem / Constraint / Decision / Result */}
              <dl className="mt-5 space-y-3 border-t border-[#CFC7B8] pt-4 text-sm">
                <div className="grid gap-1 sm:grid-cols-12">
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1E40AF] sm:col-span-3">
                    Problem
                  </dt>
                  <dd className="leading-relaxed text-[#383530] sm:col-span-9">
                    {project.problem}
                  </dd>
                </div>
                <div className="grid gap-1 sm:grid-cols-12">
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1E40AF] sm:col-span-3">
                    Constraint
                  </dt>
                  <dd className="leading-relaxed text-[#383530] sm:col-span-9">
                    {project.constraint}
                  </dd>
                </div>
                <div className="grid gap-1 sm:grid-cols-12">
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1E40AF] sm:col-span-3">
                    Decision
                  </dt>
                  <dd className="leading-relaxed text-[#383530] sm:col-span-9">
                    {project.decision}
                  </dd>
                </div>
                <div className="grid gap-1 sm:grid-cols-12">
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C43B1B] sm:col-span-3">
                    Result
                  </dt>
                  <dd className="font-medium leading-relaxed text-[#161614] sm:col-span-9">
                    {project.result}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#CFC7B8] pt-4">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[#CFC7B8] bg-[#F6F2E9] px-2 py-0.5 font-mono text-[11px] text-[#161614]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Interactive System Diagram + Optional Verified Screenshot */}
          <div className="space-y-4 lg:col-span-6">
            <SystemDocDiagram
              kind={project.diagramKind}
              hasLatencyToggle={project.hasLatencyToggle}
            />
            {hasScreenshot ? <DeviceMockup project={project} /> : null}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function CompactIndexRow({ project }: { project: ProjectCaseStudy }) {
  const [open, setOpen] = useState(false);

  return (
    <div id={`project-${project.id}`} className="border-b border-[#CFC7B8] last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#ECE6D8]/60"
      >
        <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-mono text-xs text-[#C43B1B]">
            {project.docNumber}
          </span>
          <span className="font-serif text-lg font-medium text-[#161614]">
            {project.title}
          </span>
          <span className="text-xs text-[#524E47]">{project.subtitle}</span>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="hidden text-[#1E40AF] sm:inline">
            {project.metrics[0]?.value} · {project.metrics[0]?.label}
          </span>
          {open ? (
            <ChevronUp className="h-4 w-4 text-[#161614]" />
          ) : (
            <ChevronDown className="h-4 w-4 text-[#524E47]" />
          )}
        </div>
      </button>

      {open ? (
        <div className="border-t border-[#CFC7B8] bg-[#F6F2E9] p-5">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-3 text-sm lg:col-span-7">
              <p className="text-[#383530]">
                <strong className="font-mono text-[11px] uppercase tracking-wider text-[#1E40AF]">
                  Problem:{" "}
                </strong>
                {project.problem}
              </p>
              <p className="text-[#383530]">
                <strong className="font-mono text-[11px] uppercase tracking-wider text-[#1E40AF]">
                  Constraint:{" "}
                </strong>
                {project.constraint}
              </p>
              <p className="text-[#383530]">
                <strong className="font-mono text-[11px] uppercase tracking-wider text-[#1E40AF]">
                  Decision:{" "}
                </strong>
                {project.decision}
              </p>
              <p className="font-medium text-[#161614]">
                <strong className="font-mono text-[11px] uppercase tracking-wider text-[#C43B1B]">
                  Result:{" "}
                </strong>
                {project.result}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#CFC7B8] bg-[#FAF7F0] px-2 py-0.5 font-mono text-[11px] text-[#161614]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.liveUrl || project.repoUrl ? (
                <div className="flex flex-wrap gap-2.5 pt-2">
                  {project.liveUrl && project.liveUrlLabel ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#161614] px-3 py-1.5 font-mono text-xs text-[#F6F2E9] transition-colors hover:bg-[#C43B1B]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>{project.liveUrlLabel}</span>
                    </a>
                  ) : null}
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[#161614] bg-[#FAF7F0] px-3 py-1.5 font-mono text-xs text-[#161614]"
                    >
                      <FolderGit2 className="h-3.5 w-3.5 text-[#C43B1B]" />
                      <span>GitHub Repo</span>
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>

            <div className="lg:col-span-5">
              {project.screenshotSrc ? (
                <DeviceMockup project={project} />
              ) : (
                <SystemDocDiagram kind={project.diagramKind} />
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function ProjectsSection() {
  const flagships = PROJECTS.filter((p) => p.isFlagship);
  const additional = PROJECTS.filter((p) => !p.isFlagship);

  return (
    <section id="work" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C43B1B]">
          System Docs
        </p>
        <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#161614] sm:text-4xl">
          Flagship Production Systems
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[#524E47] sm:text-base">
          Three flagship architectures—click any schematic node to inspect why
          it exists, trace a request path, or compare BullMQ before/after
          latency.
        </p>
      </Reveal>

      <div className="mt-8 space-y-8">
        {flagships.map((project) => (
          <FlagshipSystemDoc key={project.id} project={project} />
        ))}
      </div>

      {/* Compact Almanac Register for Additional Systems */}
      <Reveal>
        <div className="mt-12 border border-[#161614] bg-[#FAF7F0]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#161614] bg-[#ECE6D8] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#161614]">
            <span>Additional Production Systems Index</span>
            <span className="text-[#524E47]">Select row to expand spec</span>
          </div>
          <div>
            {additional.map((project) => (
              <CompactIndexRow key={project.id} project={project} />
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
