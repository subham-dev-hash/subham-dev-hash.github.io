"use client";

import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";
import { EDUCATION, EXPERIENCE, PROFILE, TECH_STACK } from "@/data/portfolio";

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#F6F2E9] py-8 px-4 text-[#161614] print:bg-white print:p-0">
      <div className="no-print mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 border border-[#161614] bg-[#FAF7F0] px-3.5 py-2 font-mono text-xs text-[#161614] transition-colors hover:bg-[#ECE6D8]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 border border-[#CFC7B8] bg-[#FAF7F0] px-3.5 py-2 font-mono text-xs text-[#161614] transition-colors hover:border-[#161614]"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print</span>
          </button>
          <a
            href={PROFILE.resumePdfPath}
            download="Subham_Sahoo_Resume.pdf"
            className="inline-flex items-center gap-2 bg-[#161614] px-4 py-2 font-mono text-xs text-[#F6F2E9] transition-colors hover:bg-[#C43B1B]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      <article className="mx-auto max-w-4xl border border-[#161614] bg-[#FAF7F0] p-8 shadow-[6px_6px_0px_#CFC7B8] sm:p-10 print:border-0 print:bg-white print:p-0 print:shadow-none">
        <header className="border-b-2 border-[#161614] pb-5">
          <h1 className="font-serif text-3xl font-medium tracking-tight text-[#161614]">
            {PROFILE.name}
          </h1>
          <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#C43B1B]">
            {PROFILE.role}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-[#524E47]">
            <span>{PROFILE.location}</span>
            <span>·</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="underline decoration-[#CFC7B8] underline-offset-4 hover:text-[#161614]"
            >
              {PROFILE.email}
            </a>
            <span>·</span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#CFC7B8] underline-offset-4 hover:text-[#161614]"
            >
              github.com/{PROFILE.githubHandle}
            </a>
            <span>·</span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#CFC7B8] underline-offset-4 hover:text-[#161614]"
            >
              LinkedIn
            </a>
          </div>
        </header>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C43B1B]">
            Summary
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#383530]">
            {PROFILE.heroHeadline} {PROFILE.heroHowIWork}
          </p>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C43B1B]">
            Experience
          </h2>
          {EXPERIENCE.map((exp) => (
            <div key={exp.company} className="mt-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-serif text-lg font-medium text-[#161614]">
                    {exp.role} — {exp.company}
                  </h3>
                  <p className="font-mono text-xs text-[#524E47]">
                    {exp.location} · {exp.teamSize}
                  </p>
                </div>
                <span className="font-mono text-xs text-[#161614]">
                  {exp.period}
                </span>
              </div>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#383530]">
                {exp.highlights.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C43B1B]">
            Selected Production Systems
          </h2>
          <div className="mt-3 space-y-3 text-sm text-[#383530]">
            <div>
              <span className="font-semibold text-[#161614]">
                Telugu Calendar Panchangam (1M+ Downloads, 4.2★):
              </span>{" "}
              Engineered indexed SQLite offline screens for sub-100ms loads on
              low-RAM Android devices, trimmed cold-start &amp; bundle size, and
              integrated AdMob.
            </div>
            <div>
              <span className="font-semibold text-[#161614]">
                Browser 2D/3D Architectural CAD Studio:
              </span>{" "}
              Built bi-directional 2D/3D Three.js + OpenCascade.js WASM studio
              sustaining 60 FPS via mesh hierarchy caching and &gt;90% raycast
              throttling, with AWS S3 multi-floor saves and client PDF exports.
            </div>
            <div>
              <span className="font-semibold text-[#161614]">
                AstroAvastha Consultation Platform (50+ Microservices):
              </span>{" "}
              Built shared Node.js/TypeScript services with Redis caching,
              BullMQ queues, WebSocket chat, Realm/Redux Persist offline support
              (+35% engagement), CCAvenue payments, and KYC verification on AWS.
            </div>
            <div>
              <span className="font-semibold text-[#161614]">
                Daadi Multiplayer Game &amp; WebRTC Voice:
              </span>{" "}
              Synced Socket.IO game state at sub-100ms, moved Minimax
              Alpha-Beta AI off the JS thread, and added subscription-gated
              WebRTC voice and server-verified Google Play IAP.
            </div>
            <div>
              <span className="font-semibold text-[#161614]">
                Distributed Uptime Monitor &amp; AI Sales Automation:
              </span>{" "}
              Monitored 500+ websites (30s–5m probes, OpenTelemetry + Grafana,
              Cashfree billing) and built a multi-LLM (Mistral, LLaMA 3.1,
              OpenAI) 0–100 lead scoring &amp; approval workflow cutting manual
              follow-ups by 60%.
            </div>
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C43B1B]">
            Technical Skills
          </h2>
          <div className="mt-3 space-y-2 text-sm text-[#383530]">
            {TECH_STACK.map((group) => (
              <div key={group.title}>
                <span className="font-semibold text-[#161614]">
                  {group.title}:{" "}
                </span>
                <span>{group.items.join(", ")}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C43B1B]">
            Education
          </h2>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2 text-sm">
            <div>
              <span className="font-semibold text-[#161614]">
                {EDUCATION.institution}
              </span>{" "}
              <span className="text-[#524E47]">— {EDUCATION.degree}</span>
            </div>
            <span className="font-mono text-xs text-[#524E47]">
              {EDUCATION.period} · {EDUCATION.grade}
            </span>
          </div>
        </section>
      </article>
    </div>
  );
}
