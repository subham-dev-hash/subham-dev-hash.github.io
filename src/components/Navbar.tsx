"use client";

import { useState } from "react";
import Link from "next/link";
import { FileText, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Systems", href: "/#work" },
  { label: "Playable Proof", href: "/#playable-proof" },
  { label: "Leadership", href: "/#experience" },
  { label: "Stack", href: "/#architecture" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#CFC7B8] bg-[#F6F2E9]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-sm font-medium tracking-tight text-[#161614]"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-[#161614] bg-[#FAF7F0] font-serif text-base font-semibold text-[#161614] transition-colors group-hover:border-[#C43B1B] group-hover:text-[#C43B1B]">
            S
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-base font-semibold">
              {PROFILE.name}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#524E47]">
              Balasore · Remote
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-xs uppercase tracking-wider text-[#524E47] transition-colors hover:text-[#C43B1B]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <Link
            href="/resume/"
            className="inline-flex items-center gap-1.5 border border-[#161614] bg-[#FAF7F0] px-3 py-1.5 font-mono text-xs text-[#161614] transition-colors hover:bg-[#161614] hover:text-[#F6F2E9]"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </Link>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center border border-[#CFC7B8] bg-[#FAF7F0] px-3 py-1.5 font-mono text-xs text-[#161614] transition-colors hover:border-[#161614]"
          >
            GitHub
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center border border-[#161614] bg-[#FAF7F0] text-[#161614] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="border-t border-[#CFC7B8] bg-[#FAF7F0] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#CFC7B8]/60 py-2 font-mono text-xs uppercase tracking-wider text-[#161614] hover:text-[#C43B1B]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-2 pt-2">
              <Link
                href="/resume/"
                onClick={() => setMobileOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 border border-[#161614] bg-[#161614] px-3 py-2 font-mono text-xs text-[#F6F2E9]"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>View Resume</span>
              </Link>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border border-[#161614] bg-[#FAF7F0] px-4 py-2 font-mono text-xs text-[#161614]"
              >
                GitHub
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
