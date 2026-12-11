"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";

const LazyBlueprintCanvas = dynamic(
  () => import("./BlueprintExtrusionCanvas"),
  { ssr: false }
);

function StaticFloorPlanSvg({ progress }: { progress: number }) {
  const lift = Math.round(progress * 18);
  return (
    <svg
      viewBox="0 0 360 250"
      className="h-full w-full"
      role="img"
      aria-label="2D architectural floor plan blueprint"
    >
      <g transform={`translate(0, ${-lift * 0.3})`}>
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
      </g>
    </svg>
  );
}

export function BlueprintExtrusionHero() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [manualOverride, setManualOverride] = useState<number | null>(null);
  const [canMountThree, setCanMountThree] = useState(false);
  const [threeActivated, setThreeActivated] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const progress = manualOverride !== null ? manualOverride : scrollProgress;

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const lowCores =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 2;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    const saveData = Boolean(conn?.saveData);

    if (!reducedMotion && !lowCores && !saveData) {
      setCanMountThree(true);
    }

    const onScroll = () => {
      const y = window.scrollY;
      const ratio = Math.min(Math.max(y / 380, 0), 1);
      setScrollProgress(ratio);
      if (y > 8 && !reducedMotion && !lowCores && !saveData) {
        setThreeActivated(true);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleFallback = useCallback(() => {
    setWebglFailed(true);
  }, []);

  const showThree = canMountThree && threeActivated && !webglFailed;
  const elevationMm = Math.round(progress * 2800);

  return (
    <div className="relative border border-[#161614] bg-[#FAF7F0] p-4 shadow-[4px_4px_0px_#CFC7B8]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#CFC7B8] pb-2 font-mono text-[11px] uppercase tracking-wider text-[#524E47]">
        <span>Fig. 1 — Floor Plan → 3D Extrusion</span>
        <span className="text-[#1E40AF]">
          {showThree ? `3D ELEV +${elevationMm}mm` : "2D PLAN · SCALE 1:50"}
        </span>
      </div>

      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border border-[#CFC7B8] bg-[#F6F2E9] bg-draft-dots">
        {showThree ? (
          <LazyBlueprintCanvas
            progress={progress}
            onFallback={handleFallback}
          />
        ) : (
          <div className="h-full w-full p-4">
            <StaticFloorPlanSvg progress={progress} />
          </div>
        )}

        {canMountThree && !threeActivated && !webglFailed ? (
          <button
            type="button"
            onClick={() => {
              setThreeActivated(true);
              setManualOverride(0.75);
            }}
            className="absolute bottom-3 right-3 border border-[#161614] bg-[#FAF7F0]/95 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#161614] transition-colors hover:bg-[#161614] hover:text-[#F6F2E9]"
          >
            Extrude 3D
          </button>
        ) : null}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <label
          htmlFor="cad-elevation-range"
          className="font-mono text-[10px] uppercase tracking-wider text-[#524E47]"
        >
          Scroll or scrub elevation ({Math.round(progress * 100)}%)
        </label>
        <input
          id="cad-elevation-range"
          type="range"
          min={0}
          max={100}
          value={Math.round(progress * 100)}
          onChange={(e) => {
            const val = Number(e.target.value) / 100;
            setManualOverride(val);
            if (canMountThree) setThreeActivated(true);
          }}
          aria-label="Extrude 2D floor plan into 3D model"
          className="h-1.5 w-32 cursor-pointer accent-[#C43B1B]"
        />
      </div>
    </div>
  );
}
