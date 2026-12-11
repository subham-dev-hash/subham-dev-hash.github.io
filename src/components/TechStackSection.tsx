import { TECH_STACK } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function TechStackSection() {
  return (
    <section
      id="architecture"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20"
    >
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C43B1B]">
          Technical Register
        </p>
        <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#161614] sm:text-4xl">
          Architecture &amp; Core Stack
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[#524E47] sm:text-base">
          Production-tested across mobile native bridges, 60 FPS WebGL
          viewports, distributed worker queues, and cloud observability.
        </p>
      </Reveal>

      <div className="mt-8 border border-[#161614] bg-[#FAF7F0]">
        <div className="divide-y divide-[#CFC7B8]">
          {TECH_STACK.map((domain) => (
            <div
              key={domain.title}
              className="grid gap-4 p-5 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-4">
                <h3 className="font-serif text-lg font-medium text-[#161614]">
                  {domain.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#524E47]">
                  {domain.subtitle}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 md:col-span-8">
                {domain.items.map((item) => (
                  <span
                    key={item}
                    className="border border-[#CFC7B8] bg-[#F6F2E9] px-2.5 py-1 font-mono text-[11px] text-[#161614]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
