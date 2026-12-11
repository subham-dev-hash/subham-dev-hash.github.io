"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Download, Mail } from "lucide-react";
import { HERO_METRICS, PROFILE } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="relative border-b border-[#CFC7B8] bg-cad-grid">
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 lg:pb-20 lg:pt-16">
        {/* Almanac Folio Header Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 border-y border-[#CFC7B8] py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#524E47]"
        >
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#C43B1B]" />
            <span>{PROFILE.availability}</span>
          </span>
          <span className="text-[#1E40AF]">
            {PROFILE.role} · {PROFILE.location}
          </span>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-3xl font-medium leading-[1.15] tracking-tight text-[#161614] sm:text-5xl"
            >
              {PROFILE.heroHeadline}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 border-l-2 border-[#C43B1B] pl-4"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C43B1B]">
                How I Work
              </p>
              <p className="mt-1.5 max-w-2xl text-base leading-relaxed text-[#383530]">
                {PROFILE.heroHowIWork}
              </p>
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 bg-[#161614] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#F6F2E9] transition-colors hover:bg-[#C43B1B]"
              >
                <span>Inspect Systems</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-[#161614] bg-[#FAF7F0] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#161614] transition-colors hover:bg-[#ECE6D8]"
              >
                <Mail className="h-3.5 w-3.5 text-[#C43B1B]" />
                <span>Get in Touch</span>
              </a>
              <a
                href={PROFILE.resumePdfPath}
                download="Subham_Sahoo_Resume.pdf"
                className="inline-flex items-center gap-2 border border-[#CFC7B8] bg-[#FAF7F0] px-4 py-2.5 font-mono text-xs text-[#524E47] transition-colors hover:border-[#161614] hover:text-[#161614]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Resume PDF</span>
              </a>
            </motion.div>

            {/* Links row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mt-5 flex flex-wrap items-center gap-4 font-mono text-xs text-[#524E47]"
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#CFC7B8] underline-offset-4 transition-colors hover:text-[#161614] hover:decoration-[#C43B1B]"
              >
                github.com/{PROFILE.githubHandle}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#CFC7B8] underline-offset-4 transition-colors hover:text-[#161614] hover:decoration-[#C43B1B]"
              >
                LinkedIn
              </a>
            </motion.div>
          </div>

          {/* Right column: Blueprint Sheet Frame (next commit upgrades to scroll-extruded 3D CAD) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="relative border border-[#161614] bg-[#FAF7F0] p-4 shadow-[4px_4px_0px_#CFC7B8]">
              <div className="mb-3 flex items-center justify-between border-b border-[#CFC7B8] pb-2 font-mono text-[11px] uppercase tracking-wider text-[#524E47]">
                <span>Fig. 1 — Floor Plan Schematic</span>
                <span className="text-[#1E40AF]">Scale 1:50</span>
              </div>
              <div className="flex aspect-[4/3] items-center justify-center border border-[#CFC7B8] bg-[#F6F2E9] bg-draft-dots p-4">
                <svg
                  viewBox="0 0 360 250"
                  className="h-full w-full"
                  role="img"
                  aria-label="2D architectural floor plan blueprint"
                >
                  <rect
                    x="36"
                    y="32"
                    width="288"
                    height="186"
                    fill="none"
                    stroke="#1E40AF"
                    strokeWidth="2"
                  />
                  <line
                    x1="176"
                    y1="32"
                    x2="176"
                    y2="148"
                    stroke="#1E40AF"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="36"
                    y1="138"
                    x2="132"
                    y2="138"
                    stroke="#1E40AF"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="216"
                    y1="118"
                    x2="324"
                    y2="118"
                    stroke="#1E40AF"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 176 148 A 28 28 0 0 1 148 176"
                    fill="none"
                    stroke="#C43B1B"
                    strokeDasharray="3 3"
                    strokeWidth="1.2"
                  />
                  <text
                    x="60"
                    y="92"
                    fill="#161614"
                    fontSize="11"
                    fontFamily="var(--font-jetbrains-mono), monospace"
                  >
                    STUDIO BAY
                  </text>
                  <text
                    x="212"
                    y="80"
                    fill="#161614"
                    fontSize="11"
                    fontFamily="var(--font-jetbrains-mono), monospace"
                  >
                    WORKSHOP
                  </text>
                  <text
                    x="212"
                    y="175"
                    fill="#524E47"
                    fontSize="10"
                    fontFamily="var(--font-jetbrains-mono), monospace"
                  >
                    ATRIUM · 2D PLAN
                  </text>
                </svg>
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-[#524E47]">
                <span>2D CAD LAYER</span>
                <span className="text-[#C43B1B]">60 FPS VIEWPORT SPEC</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Almanac Panchang-Style Metrics Table */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.22 }}
          className="mt-12 border border-[#161614] bg-[#FAF7F0]"
        >
          <div className="border-b border-[#161614] bg-[#ECE6D8] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#161614]">
            Production Ledger — Verified Scale &amp; Throughput
          </div>
          <div className="grid grid-cols-1 divide-y divide-[#CFC7B8] sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="p-4">
                <div className="font-serif text-3xl font-semibold tracking-tight text-[#C43B1B]">
                  {metric.value}
                </div>
                <div className="mt-1 font-mono text-xs font-medium uppercase tracking-wider text-[#161614]">
                  {metric.label}
                </div>
                <div className="mt-1 text-xs text-[#524E47]">
                  {metric.detail}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
