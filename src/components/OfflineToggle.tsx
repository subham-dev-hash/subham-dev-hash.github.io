"use client";

import { useCallback, useEffect, useState } from "react";
import { Wifi, WifiOff } from "lucide-react";

export function OfflineToggle() {
  const [supported, setSupported] = useState(false);
  const [offlineActive, setOfflineActive] = useState(false);
  const [networkDown, setNetworkDown] = useState(false);
  const [cachedCount, setCachedCount] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);

  const syncSwState = useCallback(async (offline: boolean) => {
    if (!("serviceWorker" in navigator)) return;
    const reg = await navigator.serviceWorker.register("/sw.js", { scope: "/" });
    await navigator.serviceWorker.ready;

    const assetUrls = new Set<string>([
      "/",
      "/index.txt",
      "/resume/",
      "/resume/index.txt",
      "/Subham_Sahoo_Resume.pdf",
      "/favicon.ico",
      "/og-image.png",
    ]);

    // Capture all currently loaded same-origin resources (scripts, CSS, woff2 fonts, webp images)
    if (typeof performance !== "undefined" && performance.getEntriesByType) {
      performance.getEntriesByType("resource").forEach((entry) => {
        try {
          const u = new URL(entry.name);
          if (u.origin === window.location.origin) {
            assetUrls.add(u.pathname);
          }
        } catch {
          // ignore
        }
      });
    }

    document
      .querySelectorAll<HTMLElement>("script[src], link[rel='stylesheet'][href]")
      .forEach((el) => {
        const raw = el.getAttribute("src") || el.getAttribute("href") || "";
        if (raw.startsWith("/")) assetUrls.add(raw);
      });

    // Also parse /resume/ static chunk references so navigating offline to /resume/ has 0 misses
    if (offline) {
      try {
        const res = await fetch("/resume/", { cache: "no-store" });
        if (res.ok) {
          const html = await res.text();
          const matches = html.match(/\/_next\/static\/[^"'\s)]+/g) || [];
          matches.forEach((m) => assetUrls.add(m));
        }
      } catch {
        // ignore if already offline
      }
    }

    const worker = reg.active || navigator.serviceWorker.controller;
    if (!worker) return;

    await new Promise<void>((resolve) => {
      const channel = new MessageChannel();
      channel.port1.onmessage = (evt) => {
        if (typeof evt.data?.cachedCount === "number") {
          setCachedCount(evt.data.cachedCount);
        }
        resolve();
      };
      worker.postMessage(
        { type: "WARM_URLS", urls: Array.from(assetUrls) },
        [channel.port2]
      );
      setTimeout(resolve, 2000);
    });

    worker.postMessage({ type: "SET_OFFLINE", offline });
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setSupported("serviceWorker" in navigator);
    setNetworkDown(!navigator.onLine);

    const saved = window.sessionStorage.getItem("portfolio_offline_mode") === "1";
    if (saved) {
      setOfflineActive(true);
    }

    let cancelled = false;
    let idleId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    const registerSw = () => {
      if (cancelled || !("serviceWorker" in navigator)) return;
      navigator.serviceWorker
        .register("/sw.js", { scope: "/" })
        .then(() => syncSwState(saved))
        .catch(() => {});
    };

    if (saved) {
      registerSw();
    } else if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(registerSw, { timeout: 2500 });
    } else {
      timerId = globalThis.setTimeout(registerSw, 1800);
    }

    const onOnline = () => setNetworkDown(false);
    const onOffline = () => setNetworkDown(true);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      cancelled = true;
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== null) {
        globalThis.clearTimeout(timerId);
      }
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, [syncSwState]);

  async function handleToggle() {
    if (!supported || busy) return;
    const next = !offlineActive;
    setBusy(true);
    try {
      await syncSwState(next);
      window.sessionStorage.setItem("portfolio_offline_mode", next ? "1" : "0");
      setOfflineActive(next);
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    const onCustomToggle = () => {
      handleToggle();
    };
    window.addEventListener("portfolio:toggle-offline", onCustomToggle);
    return () => {
      window.removeEventListener("portfolio:toggle-offline", onCustomToggle);
    };
  });

  if (!supported) return null;

  const isOffline = offlineActive || networkDown;

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={busy}
      aria-pressed={isOffline}
      title="Cut network traffic via Service Worker cache to test offline-first reliability"
      className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider transition-colors ${
        isOffline
          ? "border-[#B53416] bg-[#B53416] text-[#F6F2E9]"
          : "border-[#161614] bg-[#FAF7F0] text-[#161614] hover:bg-[#161614] hover:text-[#F6F2E9]"
      }`}
    >
      {isOffline ? (
        <WifiOff className="h-3 w-3" />
      ) : (
        <Wifi className="h-3 w-3 text-[#1E40AF]" />
      )}
      <span>
        {busy
          ? "Caching..."
          : isOffline
            ? `Offline Mode On${cachedCount ? ` (${cachedCount})` : ""}`
            : "Offline Mode"}
      </span>
    </button>
  );
}
