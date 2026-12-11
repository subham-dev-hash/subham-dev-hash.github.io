import { Briefcase, GraduationCap, Users } from "lucide-react";
import { EDUCATION, EXPERIENCE } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t border-white/10 bg-[#0B0D12]/60 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            02 // Experience &amp; Ownership
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
            Engineering Timeline
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {EXPERIENCE.map((exp) => (
              <Reveal key={exp.company}>
                <div className="relative rounded-2xl border border-white/10 bg-[#0D1117] p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
                    <div>
                      <div className="flex items-center gap-2 text-sky-400">
                        <Briefcase className="h-4 w-4" />
                        <span className="font-mono text-xs uppercase tracking-wider">
                          {exp.company} · {exp.location}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-xl font-semibold text-zinc-50">
                        {exp.role}
                      </h3>
                    </div>

                    <div className="flex flex-col items-start gap-1.5 sm:items-end">
                      <span className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-200">
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
                        <Users className="h-3.5 w-3.5" />
                        {exp.teamSize}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-400">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="lg:col-span-4">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-white/10 bg-[#0D1117] p-6">
                <div className="flex items-center gap-2 text-sky-400">
                  <GraduationCap className="h-4 w-4" />
                  <span className="font-mono text-xs uppercase tracking-wider">
                    Education
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-zinc-100">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">
                  {EDUCATION.institution}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs">
                  <span className="text-zinc-400">{EDUCATION.period}</span>
                  <span className="rounded border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 text-emerald-300">
                    {EDUCATION.grade}
                  </span>
                </div>

                <div className="mt-6 rounded-xl border border-white/10 bg-zinc-950/70 p-4">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Leadership Focus
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                    Mentoring a 5-engineer pod on schema design, composite DB
                    indexing, React Native performance profiling, and
                    zero-downtime AWS releases.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
