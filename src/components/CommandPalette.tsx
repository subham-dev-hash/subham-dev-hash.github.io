"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Command, Search, X } from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";

interface PaletteItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  action: () => void;
}

export function CommandPalette({ showTrigger = false }: { showTrigger?: boolean }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const router = useRouter();

  const items: PaletteItem[] = useMemo(() => {
    const base: PaletteItem[] = [
      {
        id: "nav-work",
        group: "Sections",
        label: "Flagship System Docs",
        hint: "#work",
        action: () => {
          document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-morris",
        group: "Sections",
        label: "Playable 9 Men's Morris (Web Worker AI)",
        hint: "#playable-proof",
        action: () => {
          document
            .getElementById("playable-proof")
            ?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-lead",
        group: "Sections",
        label: "How I Lead & Experience",
        hint: "#experience",
        action: () => {
          document
            .getElementById("experience")
            ?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-stack",
        group: "Sections",
        label: "Architecture & Technical Stack",
        hint: "#architecture",
        action: () => {
          document
            .getElementById("architecture")
            ?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-contact",
        group: "Sections",
        label: "Contact & Direct Email",
        hint: "#contact",
        action: () => {
          document
            .getElementById("contact")
            ?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "page-resume",
        group: "Actions",
        label: "Open Printable Resume",
        hint: "/resume/",
        action: () => {
          router.push("/resume/");
        },
      },
      {
        id: "action-pdf",
        group: "Actions",
        label: "Download Resume PDF",
        hint: "PDF",
        action: () => {
          const link = document.createElement("a");
          link.href = PROFILE.resumePdfPath;
          link.download = "Subham_Sahoo_Resume.pdf";
          link.click();
        },
      },
      {
        id: "action-email",
        group: "Actions",
        label: `Copy Email (${PROFILE.email})`,
        hint: "Clipboard",
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
        },
      },
      {
        id: "action-offline",
        group: "Actions",
        label: "Toggle Service Worker Offline Mode",
        hint: "SW Cache",
        action: () => {
          window.dispatchEvent(new CustomEvent("portfolio:toggle-offline"));
        },
      },
    ];

    const projectItems: PaletteItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: "Projects",
      label: `${p.docNumber} · ${p.title}`,
      hint: p.category,
      action: () => {
        const el = document.getElementById(`project-${p.id}`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        } else {
          document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
        }
      },
    }));

    return [...base, ...projectItems];
  }, [router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
        return;
      }
      if (
        e.key === "/" &&
        !open &&
        !(
          document.activeElement instanceof HTMLInputElement ||
          document.activeElement instanceof HTMLTextAreaElement
        )
      ) {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };

    const onOpenTrigger = () => setOpen(true);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("portfolio:open-palette", onOpenTrigger);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("portfolio:open-palette", onOpenTrigger);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      setQuery("");
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  function handleSelect(item: PaletteItem) {
    setOpen(false);
    item.action();
  }

  return (
    <>
      {showTrigger ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open command palette (Ctrl+K)"
          className="inline-flex items-center gap-1 border border-[#CFC7B8] bg-[#FAF7F0] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#161614] transition-colors hover:border-[#161614]"
        >
          <Command className="h-2.5 w-2.5 text-[#C43B1B]" />
          <span>K · Jump</span>
        </button>
      ) : null}

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command palette"
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#161614]/45 px-4 pt-20 backdrop-blur-[2px]"
          onClick={() => setOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg border-2 border-[#161614] bg-[#FAF7F0] shadow-[8px_8px_0px_#161614]"
          >
            <div className="flex items-center gap-2.5 border-b border-[#CFC7B8] px-4 py-3">
              <Search className="h-4 w-4 text-[#C43B1B]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActiveIndex((prev) =>
                      filtered.length === 0 ? 0 : (prev + 1) % filtered.length
                    );
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActiveIndex((prev) =>
                      filtered.length === 0
                        ? 0
                        : (prev - 1 + filtered.length) % filtered.length
                    );
                  } else if (e.key === "Enter" && filtered[activeIndex]) {
                    e.preventDefault();
                    handleSelect(filtered[activeIndex]);
                  }
                }}
                placeholder="Jump to system doc, resume, offline toggle, contact..."
                className="w-full bg-transparent text-sm text-[#161614] placeholder:text-[#8A8377] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command palette"
                className="border border-[#CFC7B8] p-1 text-[#524E47] hover:border-[#161614] hover:text-[#161614]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-[#CFC7B8]/70">
              {filtered.length === 0 ? (
                <div className="px-4 py-6 text-center font-mono text-xs text-[#524E47]">
                  No matching section or project.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(item)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors ${
                        isActive
                          ? "bg-[#161614] text-[#F6F2E9]"
                          : "bg-[#FAF7F0] text-[#161614]"
                      }`}
                    >
                      <div className="min-w-0">
                        <span
                          className={`mr-2 font-mono text-[10px] uppercase tracking-wider ${
                            isActive ? "text-[#F6F2E9]/70" : "text-[#C43B1B]"
                          }`}
                        >
                          {item.group}
                        </span>
                        <span className="text-sm font-medium">{item.label}</span>
                      </div>
                      <span
                        className={`shrink-0 font-mono text-[10px] ${
                          isActive ? "text-[#F6F2E9]/80" : "text-[#524E47]"
                        }`}
                      >
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#CFC7B8] bg-[#ECE6D8] px-4 py-2 font-mono text-[10px] text-[#524E47]">
              <span>↑↓ Navigate · Enter Select · Esc Close</span>
              <span>Cmd / Ctrl + K</span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
