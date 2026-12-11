import { ArrowUpRight, GitFork, Github, Star } from "lucide-react";
import { OPEN_SOURCE_ARCHIVE, PROFILE } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function OpenSourceSection() {
  return (
    <section
      id="open-source"
      className="border-t border-white/10 bg-[#0B0D12]/60 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
                04 // Public Code
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
                Open-Source &amp; GitHub Archive
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-zinc-400">
                Selected public repositories from{" "}
                <span className="font-mono text-zinc-200">
                  @{PROFILE.githubHandle}
                </span>{" "}
                (59 public repos · 188 followers).
              </p>
            </div>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-xs text-zinc-200 transition-colors hover:border-sky-400/40 hover:text-sky-300"
            >
              <Github className="h-4 w-4" />
              <span>Explore All 59 Repos</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {OPEN_SOURCE_ARCHIVE.map((repo, idx) => (
            <Reveal key={repo.name} delay={idx * 0.04}>
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#0D1117] p-5 transition-colors hover:border-sky-400/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-zinc-100 group-hover:text-sky-300">
                      <GitFork className="h-3.5 w-3.5 text-sky-400" />
                      {repo.name}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300" />
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                    {repo.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px]">
                  <span className="text-zinc-300">{repo.language}</span>
                  <div className="flex items-center gap-2.5 text-zinc-400">
                    {repo.stars ? (
                      <span className="inline-flex items-center gap-1 text-amber-300">
                        <Star className="h-3 w-3 fill-amber-300/30" />
                        {repo.stars}
                      </span>
                    ) : null}
                    <span className="text-emerald-400">{repo.highlight}</span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
