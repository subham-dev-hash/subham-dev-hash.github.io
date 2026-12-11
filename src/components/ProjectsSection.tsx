"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Layers,
  Lock,
} from "lucide-react";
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
  const [viewMode, setViewMode] = useState<"mockup" | "diagram">("mockup");
  const [expanded, setExpanded] = useState(false);

  const isAnonymized = project.visibility === "Anonymized Company Product";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D1117]/90 p-5 transition-colors hover:border-white/20"
    >
      <div>
        {/* Top Meta Bar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
              isAnonymized
                ? "border-amber-400/25 bg-amber-400/10 text-amber-300"
                : "border-emerald-400/25 bg-emerald-400/10 text-emerald-300"
            }`}
          >
            {isAnonymized ? (
              <Lock className="h-3 w-3" />
            ) : (
              <GitBranch className="h-3 w-3" />
            )}
            <span>{project.visibility}</span>
          </span>

          <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-zinc-950 p-0.5 font-mono text-[11px]">
            <button
              type="button"
              onClick={() => setViewMode("mockup")}
              className={`rounded-md px-2 py-1 transition-colors ${
                viewMode === "mockup"
                  ? "bg-white/10 text-zinc-100"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              Preview
            </button>
            <button
              type="button"
              onClick={() => setViewMode("diagram")}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 transition-colors ${
                viewMode === "diagram"
                  ? "bg-sky-400/15 text-sky-300"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              <Layers className="h-3 w-3" />
              <span>Architecture</span>
            </button>
          </div>
        </div>

        {/* Visual Frame: Device Mockup OR Custom SVG Architecture Diagram */}
        <div className="mb-5">
          {viewMode === "mockup" ? (
            <DeviceMockup project={project} />
          ) : (
            <ArchitectureDiagram kind={project.diagramKind} />
          )}
        </div>

        {/* Title & Subtitle */}
        <h3 className="text-lg font-semibold tracking-tight text-zinc-100">
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-zinc-400">{project.subtitle}</p>

        {/* Scale Metrics */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-lg border border-white/10 bg-zinc-950/70 px-2.5 py-2"
            >
              <div className="font-mono text-sm font-semibold text-sky-300">
                {metric.value}
              </div>
              <div className="font-mono text-[10px] text-zinc-500">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* Problem */}
        <div className="mt-4">
          <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            Problem
          </div>
          <p className="mt-1 text-sm leading-relaxed text-zinc-300">
            {project.problem}
          </p>
        </div>

        {/* Collapsible Architecture Breakdown */}
        <div className="mt-3">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-400 transition-colors hover:text-sky-300"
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
            <ul className="mt-2.5 space-y-2 border-l border-sky-400/30 pl-3 text-xs leading-relaxed text-zinc-300">
              {project.architecture.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>

      {/* Footer: Stack & Links */}
      <div className="mt-5 border-t border-white/10 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-400/10 px-3 py-1.5 font-mono text-xs text-sky-300 transition-colors hover:bg-sky-400/20"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>{project.liveUrlLabel}</span>
            </a>
          ) : (
            <span
              title="Add liveUrl in src/data/portfolio.ts when ready to publish"
              className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-zinc-700 bg-zinc-900/50 px-3 py-1.5 font-mono text-[11px] text-zinc-500"
            >
              <ExternalLink className="h-3 w-3" />
              <span>{project.liveUrlLabel}</span>
            </span>
          )}

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
            >
              <FolderGit2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>GitHub Repo</span>
            </a>
          ) : null}
        </div>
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
    <section id="work" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <Reveal>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              01 // Proof of Work
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
              Production Case Studies &amp; Systems
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400 sm:text-base">
              Client and employer products are anonymized to respect
              confidentiality while detailing real architecture, throughput, and
              scale. Toggle any card to inspect its system topology diagram.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#0D1117] p-1">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                    isActive
                      ? "text-zinc-950 font-semibold"
                      : "text-zinc-400 hover:text-zinc-100"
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
                      className="absolute inset-0 rounded-lg bg-sky-400"
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <motion.div
        layout
        className="mt-10 grid gap-6 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
