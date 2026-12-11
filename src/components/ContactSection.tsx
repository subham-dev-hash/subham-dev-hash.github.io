"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Download, Mail, Send } from "lucide-react";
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

    const hasConfiguredKey = Boolean(PROFILE.web3formsAccessKey);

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
    <footer
      id="contact"
      className="border-t border-[#161614] bg-[#ECE6D8]/55"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C43B1B]">
                Contact
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#161614]">
                Get in Touch
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#383530]">
                Email me about senior React Native, full-stack TypeScript, or
                real-time and 3D product engineering roles—or send a hard
                systems problem worth solving.
              </p>

              <div className="mt-6 border border-[#161614] bg-[#FAF7F0] p-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#524E47]">
                  Direct Email
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-mono text-sm text-[#161614] hover:text-[#C43B1B]"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 border border-[#161614] bg-[#F6F2E9] px-3 py-1 font-mono text-xs text-[#161614] transition-colors hover:bg-[#161614] hover:text-[#F6F2E9]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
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

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#CFC7B8] bg-[#FAF7F0] px-3.5 py-2 font-mono text-xs text-[#161614] transition-colors hover:border-[#161614]"
                >
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#CFC7B8] bg-[#FAF7F0] px-3.5 py-2 font-mono text-xs text-[#161614] transition-colors hover:border-[#161614]"
                >
                  LinkedIn
                </a>
                <a
                  href={PROFILE.resumePdfPath}
                  download="Subham_Sahoo_Resume.pdf"
                  className="inline-flex items-center gap-1.5 border border-[#CFC7B8] bg-[#FAF7F0] px-3.5 py-2 font-mono text-xs text-[#161614] transition-colors hover:border-[#161614]"
                >
                  <Download className="h-3.5 w-3.5 text-[#C43B1B]" />
                  <span>Resume PDF</span>
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <form
                onSubmit={handleSubmit}
                className="border border-[#161614] bg-[#FAF7F0] p-6"
              >
                <div className="mb-4 flex items-center gap-2 border-b border-[#CFC7B8] pb-3 font-mono text-xs uppercase tracking-wider text-[#161614]">
                  <Mail className="h-4 w-4 text-[#C43B1B]" />
                  <span>Send a Direct Note</span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs text-[#524E47]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full border border-[#CFC7B8] bg-[#F6F2E9] px-3.5 py-2.5 text-sm text-[#161614] placeholder:text-[#8A8377] focus:border-[#161614] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs text-[#524E47]"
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
                      className="mt-1.5 w-full border border-[#CFC7B8] bg-[#F6F2E9] px-3.5 py-2.5 text-sm text-[#161614] placeholder:text-[#8A8377] focus:border-[#161614] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs text-[#524E47]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Role scope, product stage, or engineering challenge..."
                    className="mt-1.5 w-full border border-[#CFC7B8] bg-[#F6F2E9] px-3.5 py-2.5 text-sm text-[#161614] placeholder:text-[#8A8377] focus:border-[#161614] focus:outline-none"
                  />
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center gap-2 bg-[#161614] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#F6F2E9] transition-colors hover:bg-[#C43B1B] disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>
                      {status === "submitting" ? "Sending..." : "Send Message"}
                    </span>
                  </button>

                  {status === "sent" ? (
                    <span className="font-mono text-xs text-[#1E40AF]">
                      Message delivered. I&apos;ll reply shortly.
                    </span>
                  ) : null}
                  {status === "mailto" ? (
                    <span className="font-mono text-xs text-[#524E47]">
                      Opened your email draft to {PROFILE.email}.
                    </span>
                  ) : null}
                  {status === "error" ? (
                    <span className="font-mono text-xs text-[#C43B1B]">
                      Submission failed — email {PROFILE.email} directly.
                    </span>
                  ) : null}
                </div>
              </form>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-2 border-t border-[#CFC7B8] pt-6 font-mono text-xs text-[#524E47] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
          <p>Blueprint × Almanac · Static Export on GitHub Pages</p>
        </div>
      </div>
    </footer>
  );
}
