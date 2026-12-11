"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "mailto" | "error"
  >("idle");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const hasConfiguredKey =
      PROFILE.web3formsAccessKey &&
      PROFILE.web3formsAccessKey !== "YOUR_WEB3FORMS_ACCESS_KEY";

    if (!hasConfiguredKey) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      setStatus("mailto");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: PROFILE.web3formsAccessKey,
          name,
          email,
          message,
          subject: `Portfolio Inquiry from ${name}`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <footer id="contact" className="border-t border-white/10 bg-[#09090B]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
                05 // Contact
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
                Let&apos;s Build Something Reliable
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Looking for an engineer who can own React Native performance,
                Next.js interfaces, and Node.js/AWS distributed backends end to
                end? Reach out directly.
              </p>

              {/* Direct Email Copy Box */}
              <div className="mt-6 rounded-xl border border-white/10 bg-[#0D1117] p-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Direct Email
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-mono text-sm text-zinc-100 hover:text-sky-300"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-zinc-200 transition-colors hover:border-sky-400/40 hover:text-sky-300"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0D1117] px-3.5 py-2 font-mono text-xs text-zinc-200 transition-colors hover:border-white/25"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0D1117] px-3.5 py-2 font-mono text-xs text-zinc-200 transition-colors hover:border-sky-400/40"
                >
                  <Linkedin className="h-4 w-4 text-sky-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.resumePdfPath}
                  download="Subham_Sahoo_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0D1117] px-3.5 py-2 font-mono text-xs text-zinc-200 transition-colors hover:border-emerald-400/40"
                >
                  <Download className="h-4 w-4 text-emerald-400" />
                  <span>Resume PDF</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Static-Compatible Contact Form (Web3Forms + mailto fallback) */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-white/10 bg-[#0D1117] p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-zinc-300">
                    <Mail className="h-4 w-4 text-sky-400" />
                    Send a Message
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500">
                    Static Web3Forms / Mailto Ready
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs text-zinc-400"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter or Founder"
                      className="mt-1.5 w-full rounded-lg border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-sky-400/60 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs text-zinc-400"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-lg border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-sky-400/60 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs text-zinc-400"
                  >
                    Project or Role Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role scope, timeline, or technical challenges..."
                    className="mt-1.5 w-full rounded-lg border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-sky-400/60 focus:outline-none"
                  />
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-sky-300 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {status === "submitting" ? "Sending..." : "Send Message"}
                    </span>
                  </button>

                  {status === "sent" ? (
                    <span className="font-mono text-xs text-emerald-400">
                      Message received! I&apos;ll reply shortly.
                    </span>
                  ) : null}
                  {status === "mailto" ? (
                    <span className="font-mono text-xs text-sky-300">
                      Opened your email client with the draft.
                    </span>
                  ) : null}
                  {status === "error" ? (
                    <span className="font-mono text-xs text-amber-300">
                      Submission failed — please email {PROFILE.email} directly.
                    </span>
                  ) : null}
                </div>
              </form>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-xs text-zinc-500 sm:flex-row">
          <p className="font-mono">
            © {new Date().getFullYear()} {PROFILE.name}. Built with Next.js
            Static Export.
          </p>
          <p className="font-mono">
            Deployed via GitHub Actions → subham-dev-hash.github.io
          </p>
        </div>
      </div>
    </footer>
  );
}
