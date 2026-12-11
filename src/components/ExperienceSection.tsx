import { EDUCATION, EXPERIENCE } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20"
    >
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C43B1B]">
          Experience &amp; Credentials
        </p>
        <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#161614] sm:text-4xl">
          Engineering Timeline
        </h2>
      </Reveal>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {EXPERIENCE.map((exp) => (
            <Reveal key={exp.company}>
              <div className="border border-[#161614] bg-[#FAF7F0] p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#CFC7B8] pb-4">
                  <div>
                    <div className="font-mono text-xs uppercase tracking-wider text-[#1E40AF]">
                      {exp.company} · {exp.location}
                    </div>
                    <h3 className="mt-1 font-serif text-2xl font-medium text-[#161614]">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex flex-col items-start gap-1 sm:items-end">
                    <span className="border border-[#161614] bg-[#F6F2E9] px-2.5 py-0.5 font-mono text-xs text-[#161614]">
                      {exp.period}
                    </span>
                    <span className="font-mono text-[11px] text-[#C43B1B]">
                      {exp.teamSize}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#383530]">
                  {exp.summary}
                </p>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#524E47]">
                  {exp.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C43B1B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="lg:col-span-4">
          <Reveal delay={0.08}>
            <div className="border border-[#161614] bg-[#FAF7F0] p-6">
              <div className="font-mono text-xs uppercase tracking-wider text-[#1E40AF]">
                Education
              </div>
              <h3 className="mt-2 font-serif text-xl font-medium text-[#161614]">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1 text-sm text-[#524E47]">
                {EDUCATION.institution}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-[#CFC7B8] pt-4 font-mono text-xs">
                <span className="text-[#524E47]">{EDUCATION.period}</span>
                <span className="border border-[#C43B1B]/40 bg-[#C43B1B]/10 px-2 py-0.5 text-[#C43B1B]">
                  {EDUCATION.grade}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
