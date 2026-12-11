"use client";

import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";
import { EDUCATION, EXPERIENCE, PROFILE, TECH_STACK } from "@/data/portfolio";

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#09090B] py-8 px-4 text-zinc-100 print:bg-white print:p-0 print:text-zinc-900">
      {/* Toolbar */}
      <div className="no-print mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0D1117] px-3.5 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono text-xs text-zinc-200 transition-colors hover:border-white/30"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print</span>
          </button>
          <a
            href={PROFILE.resumePdfPath}
            download="Subham_Sahoo_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-4 py-2 font-mono text-xs font-semibold text-zinc-950 transition-colors hover:bg-sky-300"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* Resume Sheet */}
      <article className="mx-auto max-w-4xl rounded-2xl border border-white/10 bg-[#0D1117] p-8 shadow-2xl sm:p-10 print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none">
        <header className="border-b border-white/10 pb-5 print:border-zinc-300">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50 print:text-zinc-950">
            {PROFILE.name}
          </h1>
          <p className="mt-1 text-base font-medium text-sky-400 print:text-sky-700">
            {PROFILE.role}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-zinc-400 print:text-zinc-600">
            <span>{PROFILE.location}</span>
            <span>·</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-zinc-100 print:text-zinc-800"
            >
              {PROFILE.email}
            </a>
            <span>·</span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-100 print:text-zinc-800"
            >
              github.com/{PROFILE.githubHandle}
            </a>
            <span>·</span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-100 print:text-zinc-800"
            >
              LinkedIn
            </a>
          </div>
        </header>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400 print:text-sky-700">
            Summary
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300 print:text-zinc-800">
            {PROFILE.summary}
          </p>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400 print:text-sky-700">
            Experience
          </h2>
          {EXPERIENCE.map((exp) => (
            <div key={exp.company} className="mt-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-zinc-100 print:text-zinc-950">
                    {exp.role} — {exp.company}
                  </h3>
                  <p className="font-mono text-xs text-zinc-400 print:text-zinc-600">
                    {exp.location} · {exp.teamSize}
                  </p>
                </div>
                <span className="font-mono text-xs text-zinc-300 print:text-zinc-700">
                  {exp.period}
                </span>
              </div>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-zinc-300 print:text-zinc-800">
                {exp.highlights.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400 print:text-sky-700">
            Selected Production Highlights (Anonymized Client/Company Products)
          </h2>
          <div className="mt-3 space-y-3 text-sm text-zinc-300 print:text-zinc-800">
            <div>
              <span className="font-semibold text-zinc-100 print:text-zinc-950">
                Offline-First Cultural Almanac App (1M+ Downloads, 4.2★):
              </span>{" "}
              Engineered indexed SQLite offline screens for sub-100ms loads on
              low-RAM Android devices, trimmed cold-start &amp; bundle size, and
              integrated AdMob.
            </div>
            <div>
              <span className="font-semibold text-zinc-100 print:text-zinc-950">
                Browser 2D/3D Architectural CAD Studio:
              </span>{" "}
              Built bi-directional 2D/3D Three.js + OpenCascade.js WASM studio
              sustaining 60 FPS via mesh hierarchy caching and &gt;90% raycast
              throttling, with AWS S3 multi-floor saves and client PDF exports.
            </div>
            <div>
              <span className="font-semibold text-zinc-100 print:text-zinc-950">
                Live Consultation &amp; Astrology Platform (50+ Microservices):
              </span>{" "}
              Built 50+ Node.js/TypeScript services with Redis caching, BullMQ
              queues, WebSocket chat, Realm/Redux Persist offline support (+35%
              engagement), CCAvenue payments, and KYC verification on AWS.
            </div>
            <div>
              <span className="font-semibold text-zinc-100 print:text-zinc-950">
                Real-Time Multiplayer Game &amp; WebRTC Voice:
              </span>{" "}
              Synced Socket.IO game state at sub-100ms, moved Minimax
              Alpha-Beta AI off the JS thread, and added subscription-gated
              WebRTC voice and server-verified Google Play IAP.
            </div>
            <div>
              <span className="font-semibold text-zinc-100 print:text-zinc-950">
                Distributed Uptime &amp; AI Sales Automation Platforms:
              </span>{" "}
              Monitored 500+ websites (30s–5m probes, OpenTelemetry + Grafana,
              Cashfree billing) and built a multi-LLM (Mistral, LLaMA 3.1,
              OpenAI) 0–100 lead scoring &amp; approval workflow cutting manual
              follow-ups by 60%.
            </div>
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400 print:text-sky-700">
            Technical Skills
          </h2>
          <div className="mt-3 space-y-2 text-sm text-zinc-300 print:text-zinc-800">
            {TECH_STACK.map((group) => (
              <div key={group.title}>
                <span className="font-semibold text-zinc-100 print:text-zinc-950">
                  {group.title}:{" "}
                </span>
                <span>{group.items.join(", ")}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400 print:text-sky-700">
            Education
          </h2>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2 text-sm">
            <div>
              <span className="font-semibold text-zinc-100 print:text-zinc-950">
                {EDUCATION.institution}
              </span>{" "}
              <span className="text-zinc-300 print:text-zinc-700">
                — {EDUCATION.degree}
              </span>
            </div>
            <span className="font-mono text-xs text-zinc-400 print:text-zinc-600">
              {EDUCATION.period} · {EDUCATION.grade}
            </span>
          </div>
        </section>
      </article>
    </div>
  );
}
