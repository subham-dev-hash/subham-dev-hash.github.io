import { ArrowUpRight, Star } from "lucide-react";
import { OPEN_SOURCE_ARCHIVE, PROFILE } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function OpenSourceSection() {
  return (
    <section
      id="open-source"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20"
    >
      <Reveal>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C43B1B]">
              Public Code
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#161614] sm:text-4xl">
              Selected Open Source
            </h2>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start border border-[#161614] bg-[#FAF7F0] px-4 py-2 font-mono text-xs text-[#161614] transition-colors hover:bg-[#161614] hover:text-[#F6F2E9]"
          >
            <span>github.com/{PROFILE.githubHandle}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {OPEN_SOURCE_ARCHIVE.slice(0, 4).map((repo, idx) => (
          <Reveal key={repo.name} delay={idx * 0.04}>
            <a
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col justify-between border border-[#161614] bg-[#FAF7F0] p-5 transition-colors hover:border-[#C43B1B]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-semibold text-[#161614] group-hover:text-[#C43B1B]">
                    {repo.name}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#524E47] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C43B1B]" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#524E47]">
                  {repo.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#CFC7B8] pt-3 font-mono text-[11px]">
                <span className="text-[#161614]">{repo.language}</span>
                <div className="flex items-center gap-2.5 text-[#524E47]">
                  {repo.stars ? (
                    <span className="inline-flex items-center gap-1 text-[#C43B1B]">
                      <Star className="h-3 w-3" />
                      {repo.stars}
                    </span>
                  ) : null}
                  <span className="text-[#1E40AF]">{repo.highlight}</span>
                </div>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
