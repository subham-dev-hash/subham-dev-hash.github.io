"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp, ExternalLink, FolderGit2 } from "lucide-react";
import {
  PROJECTS,
  type ProjectCaseStudy,
  type ProjectCategory,
} from "@/data/portfolio";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { DeviceMockup } from "./DeviceMockup";
import { Reveal } from "./Reveal";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Mobile",
  "Web & Systems",
  "AI & Automation",
  "Open Source",
];

function ProjectCard({ project }: { project: ProjectCaseStudy }) {
  const hasScreenshot = Boolean(project.screenshotSrc);
  const [viewMode, setViewMode] = useState<"mockup" | "diagram">(
    hasScreenshot ? "mockup" : "diagram"
  );
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col justify-between border border-[#161614] bg-[#FAF7F0] p-5"
    >
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#CFC7B8] pb-3">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#1E40AF]">
            {project.visibility}
          </span>

          {hasScreenshot ? (
            <div className="flex items-center gap-1 border border-[#CFC7B8] bg-[#F6F2E9] p-0.5 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setViewMode("mockup")}
                className={`px-2 py-1 transition-colors ${
                  viewMode === "mockup"
                    ? "bg-[#161614] text-[#F6F2E9]"
                    : "text-[#524E47] hover:text-[#161614]"
                }`}
              >
                Preview
              </button>
              <button
                type="button"
                onClick={() => setViewMode("diagram")}
                className={`px-2 py-1 transition-colors ${
                  viewMode === "diagram"
                    ? "bg-[#161614] text-[#F6F2E9]"
                    : "text-[#524E47] hover:text-[#161614]"
                }`}
              >
                Architecture
              </button>
            </div>
          ) : null}
        </div>

        <div className="mb-5">
          {viewMode === "mockup" && hasScreenshot ? (
            <DeviceMockup project={project} />
          ) : (
            <ArchitectureDiagram kind={project.diagramKind} />
          )}
        </div>

        <h3 className="font-serif text-xl font-medium tracking-tight text-[#161614]">
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-[#524E47]">{project.subtitle}</p>

        <div className="mt-4 grid grid-cols-3 divide-x divide-[#CFC7B8] border border-[#CFC7B8] bg-[#F6F2E9]">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="px-2.5 py-2">
              <div className="font-mono text-sm font-semibold text-[#C43B1B]">
                {metric.value}
              </div>
              <div className="font-mono text-[10px] text-[#524E47]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#524E47]">
            Problem
          </div>
          <p className="mt-1 text-sm leading-relaxed text-[#383530]">
            {project.problem}
          </p>
        </div>

        <div className="mt-3">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#C43B1B] transition-colors hover:underline"
          >
            {expanded ? (
              <>
                <ChevronUp className="h-3.5 w-3.5" />
                <span>Hide Engineering Details</span>
              </>
            ) : (
              <>
                <ChevronDown className="h-3.5 w-3.5" />
                <span>Read Architecture &amp; Impact</span>
              </>
            )}
          </button>

          {expanded ? (
            <ul className="mt-2.5 space-y-2 border-l-2 border-[#C43B1B] pl-3 text-xs leading-relaxed text-[#383530]">
              {project.architecture.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>

      <div className="mt-5 border-t border-[#CFC7B8] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="border border-[#CFC7B8] bg-[#F6F2E9] px-2 py-0.5 font-mono text-[11px] text-[#161614]"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.liveUrl || project.repoUrl ? (
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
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
                className="inline-flex items-center gap-1.5 border border-[#161614] bg-[#F6F2E9] px-3 py-1.5 font-mono text-xs text-[#161614] transition-colors hover:bg-[#ECE6D8]"
              >
                <FolderGit2 className="h-3.5 w-3.5 text-[#C43B1B]" />
                <span>GitHub Repo</span>
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All"
  );

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter(
          (p) => p.category === activeCategory || p.tags.includes(activeCategory)
        );

  return (
    <section id="work" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <Reveal>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C43B1B]">
              Systems &amp; Proof of Work
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#161614] sm:text-4xl">
              Production Case Studies
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1 border border-[#161614] bg-[#FAF7F0] p-1 lg:flex-nowrap">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative whitespace-nowrap px-2.5 py-1.5 font-mono text-xs transition-colors ${
                    isActive
                      ? "font-medium text-[#F6F2E9]"
                      : "text-[#524E47] hover:text-[#161614]"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 bg-[#161614]"
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
