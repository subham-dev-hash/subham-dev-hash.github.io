import { Cpu } from "lucide-react";
import { TECH_STACK } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function TechStackSection() {
  return (
    <section
      id="architecture"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24"
    >
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
          03 // Technical Stack
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
          Architecture &amp; Core Technologies
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-zinc-400 sm:text-base">
          Production-tested across mobile native bridges, 60 FPS WebGL
          viewports, distributed worker queues, and cloud observability.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TECH_STACK.map((domain, idx) => (
          <Reveal key={domain.title} delay={idx * 0.05}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0D1117] p-5 transition-colors hover:border-sky-400/30">
              <div>
                <div className="flex items-center gap-2 text-sky-400">
                  <Cpu className="h-4 w-4" />
                  <h3 className="text-base font-semibold text-zinc-100">
                    {domain.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {domain.subtitle}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {domain.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/10 bg-zinc-950/80 px-2.5 py-1 font-mono text-[11px] text-zinc-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
