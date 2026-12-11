"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { HERO_METRICS, PROFILE } from "@/data/portfolio";
import { HeroSystemDiagram } from "./ArchitectureDiagram";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-blueprint-grid">
      {/* Subtle obsidian spotlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-sky-500/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 lg:pb-24 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-xs text-emerald-300">
                {PROFILE.availability}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.48,
                delay: 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-3xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
            >
              {PROFILE.role}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.48,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
            >
              I&apos;m <span className="font-medium text-zinc-100">{PROFILE.name}</span>.{" "}
              {PROFILE.summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-4 flex items-center gap-2 font-mono text-xs text-zinc-500"
            >
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              <span>{PROFILE.location}</span>
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.48,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-sky-300"
              >
                <span>View Proof of Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-white/30 hover:bg-white/[0.08]"
              >
                <Mail className="h-4 w-4 text-sky-400" />
                <span>Get in Touch</span>
              </a>
              <a
                href={PROFILE.resumePdfPath}
                download="Subham_Sahoo_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-900/70 px-4 py-2.5 font-mono text-xs text-zinc-300 transition-colors hover:border-sky-400/40 hover:text-sky-300"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Resume PDF</span>
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.26 }}
              className="mt-6 flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400"
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
              >
                <Github className="h-3.5 w-3.5 text-zinc-300" />
                <span>github.com/{PROFILE.githubHandle}</span>
              </a>
              <span className="text-zinc-700">/</span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
              >
                <Linkedin className="h-3.5 w-3.5 text-sky-400" />
                <span>LinkedIn</span>
              </a>
            </motion.div>
          </div>

          {/* Right column: Crisp SVG system topology */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="min-w-0 lg:col-span-5"
          >
            <HeroSystemDiagram />
          </motion.div>
        </div>

        {/* Key impact metrics strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-white/10 bg-[#0D1117]/80 p-4 backdrop-blur-sm transition-colors hover:border-sky-400/35"
            >
              <div className="font-mono text-2xl font-bold tracking-tight text-sky-300">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-medium text-zinc-100">
                {metric.label}
              </div>
              <div className="mt-1 font-mono text-[11px] text-zinc-500">
                {metric.detail}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
