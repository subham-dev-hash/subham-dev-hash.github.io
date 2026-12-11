"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  ADJACENCY,
  NODE_COORDS,
  applyMorrisMove,
  chooseBestAiMove,
  countPieces,
  createInitialMorrisState,
  getLegalMoves,
  type MorrisMove,
  type MorrisState,
} from "@/lib/morris";
import { Reveal } from "./Reveal";

export function MorrisBoard() {
  const [game, setGame] = useState<MorrisState>(createInitialMorrisState);
  const [selectedFrom, setSelectedFrom] = useState<number | null>(null);
  const [workerMs, setWorkerMs] = useState<number | null>(null);
  const [aiThinking, setAiThinking] = useState(false);
  const workerRef = useRef<Worker | null>(null);

  useEffect(() => {
    try {
      const worker = new Worker(
        new URL("../workers/morris.worker.ts", import.meta.url)
      );
      workerRef.current = worker;
      return () => {
        worker.terminate();
        workerRef.current = null;
      };
    } catch {
      return undefined;
    }
  }, []);

  const legalMoves = useMemo(() => getLegalMoves(game), [game]);

  const legalDestinations = useMemo(() => {
    const set = new Set<number>();
    if (game.turn !== "W" || game.winner) return set;

    if (game.pendingCapture || game.toPlace.W > 0) {
      legalMoves.forEach((m) => set.add(m.to));
      return set;
    }

    if (selectedFrom !== null) {
      legalMoves
        .filter((m) => m.from === selectedFrom)
        .forEach((m) => set.add(m.to));
    }
    return set;
  }, [game, legalMoves, selectedFrom]);

  const runAiTurn = useCallback((state: MorrisState) => {
    if (state.winner || state.turn !== "B") return;
    setAiThinking(true);

    const applyAiChoice = (move: MorrisMove | null, ms: number) => {
      setWorkerMs(ms);
      setAiThinking(false);
      if (!move) return;
      setGame((prev) => {
        if (prev.turn !== "B" || prev.winner) return prev;
        return applyMorrisMove(prev, move);
      });
    };

    const worker = workerRef.current;
    if (worker) {
      const onMsg = (
        evt: MessageEvent<{ move: MorrisMove | null; elapsedMs: number }>
      ) => {
        worker.removeEventListener("message", onMsg);
        applyAiChoice(evt.data.move, evt.data.elapsedMs);
      };
      worker.addEventListener("message", onMsg);
      worker.postMessage({ state });
    } else {
      const started = performance.now();
      const move = chooseBestAiMove(state);
      applyAiChoice(move, Math.max(1, Math.round(performance.now() - started)));
    }
  }, []);

  useEffect(() => {
    if (game.turn === "B" && !game.winner && !aiThinking) {
      const timer = window.setTimeout(() => runAiTurn(game), 220);
      return () => window.clearTimeout(timer);
    }
  }, [game, aiThinking, runAiTurn]);

  function handleNodeClick(idx: number) {
    if (game.turn !== "W" || game.winner || aiThinking) return;

    if (game.pendingCapture) {
      if (legalDestinations.has(idx)) {
        setGame((prev) => applyMorrisMove(prev, { type: "capture", to: idx }));
        setSelectedFrom(null);
      }
      return;
    }

    if (game.toPlace.W > 0) {
      if (legalDestinations.has(idx)) {
        setGame((prev) => applyMorrisMove(prev, { type: "place", to: idx }));
      }
      return;
    }

    // Moving / flying phase
    if (game.board[idx] === "W") {
      setSelectedFrom((prev) => (prev === idx ? null : idx));
      return;
    }

    if (selectedFrom !== null && legalDestinations.has(idx)) {
      const from = selectedFrom;
      setSelectedFrom(null);
      setGame((prev) => applyMorrisMove(prev, { type: "move", from, to: idx }));
    }
  }

  function handleReset() {
    setSelectedFrom(null);
    setAiThinking(false);
    setWorkerMs(null);
    setGame(createInitialMorrisState());
  }

  const userCount = countPieces(game.board, "W");
  const aiCount = countPieces(game.board, "B");
  const phaseLabel = game.winner
    ? game.winner === "W"
      ? "You Win"
      : "AI Wins"
    : game.pendingCapture
      ? "Capture"
      : game.toPlace.W > 0 || game.toPlace.B > 0
        ? "Phase 1 · Placement"
        : userCount === 3
          ? "Phase 3 · Flying"
          : "Phase 2 · Movement";

  // Deduplicated SVG edges
  const boardEdges: [number, number][] = [];
  for (let i = 0; i < 24; i++) {
    for (const j of ADJACENCY[i]) {
      if (i < j) boardEdges.push([i, j]);
    }
  }

  return (
    <section
      id="playable-proof"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20"
    >
      <Reveal>
        <div className="border border-[#161614] bg-[#FAF7F0] shadow-[4px_4px_0px_#CFC7B8]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#161614] bg-[#ECE6D8] px-5 py-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C43B1B]">
                Playable Proof · Same game engine architecture as in my Daadi
                multiplayer app
              </p>
              <h2 className="mt-0.5 font-serif text-2xl font-medium text-[#161614]">
                9 Men&apos;s Morris vs. Off-Thread Minimax AI
              </h2>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 border border-[#161614] bg-[#FAF7F0] px-3 py-1.5 font-mono text-xs text-[#161614] transition-colors hover:bg-[#161614] hover:text-[#F6F2E9]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Match</span>
            </button>
          </div>

          <div className="grid items-center gap-8 p-5 lg:grid-cols-12 lg:p-6">
            {/* Interactive Board */}
            <div className="mx-auto w-full max-w-[360px] lg:col-span-6">
              <div className="relative aspect-square w-full border border-[#CFC7B8] bg-[#F6F2E9] bg-draft-dots">
                <svg
                  viewBox="0 0 100 100"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  {boardEdges.map(([a, b]) => (
                    <line
                      key={`${a}-${b}`}
                      x1={NODE_COORDS[a].x}
                      y1={NODE_COORDS[a].y}
                      x2={NODE_COORDS[b].x}
                      y2={NODE_COORDS[b].y}
                      stroke="#1E40AF"
                      strokeOpacity="0.6"
                      strokeWidth="0.7"
                    />
                  ))}
                </svg>

                {NODE_COORDS.map((coord, idx) => {
                  const stone = game.board[idx];
                  const isSelected = selectedFrom === idx;
                  const isValidTarget = legalDestinations.has(idx);
                  const isUserStone = stone === "W";
                  const canSelectPiece =
                    game.turn === "W" &&
                    !game.winner &&
                    !game.pendingCapture &&
                    game.toPlace.W === 0 &&
                    isUserStone;

                  return (
                    <button
                      key={coord.label}
                      type="button"
                      onClick={() => handleNodeClick(idx)}
                      aria-label={`Intersection ${coord.label}: ${
                        stone === "W"
                          ? "Your stone"
                          : stone === "B"
                            ? "AI stone"
                            : "Empty"
                      }${isValidTarget ? " (legal move)" : ""}`}
                      style={{
                        left: `${coord.x}%`,
                        top: `${coord.y}%`,
                      }}
                      className="group absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#C43B1B]"
                    >
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border transition-transform ${
                          stone === "W"
                            ? `border-[#161614] bg-[#C43B1B] shadow-sm ${
                                isSelected
                                  ? "scale-125 ring-2 ring-[#1E40AF]"
                                  : canSelectPiece
                                    ? "group-hover:scale-110"
                                    : ""
                              }`
                            : stone === "B"
                              ? `border-[#161614] bg-[#161614] shadow-sm ${
                                  isValidTarget
                                    ? "ring-2 ring-[#C43B1B] scale-110"
                                    : ""
                                }`
                              : isValidTarget
                                ? "h-3.5 w-3.5 border-[#1E40AF] bg-[#1E40AF]/20 group-hover:scale-125"
                                : "h-2 w-2 border-[#1E40AF]/60 bg-[#FAF7F0]"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Game State & Engineering Notes */}
            <div className="space-y-4 lg:col-span-6">
              <div className="border border-[#161614] bg-[#F6F2E9] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#CFC7B8] pb-2 font-mono text-xs">
                  <span className="font-semibold uppercase tracking-wider text-[#1E40AF]">
                    {phaseLabel}
                  </span>
                  <span className="text-[#524E47]">
                    {aiThinking
                      ? "Worker pruning..."
                      : workerMs !== null
                        ? `Web Worker · ${workerMs}ms`
                        : "Web Worker Ready"}
                  </span>
                </div>

                <p
                  aria-live="polite"
                  className="mt-3 font-serif text-lg font-medium text-[#161614]"
                >
                  {game.winner
                    ? game.winner === "W"
                      ? "Match complete — you beat the Alpha-Beta AI!"
                      : "Match complete — AI captured enough stones to win."
                    : game.lastMoveLabel}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3 font-mono text-xs">
                  <div className="border border-[#CFC7B8] bg-[#FAF7F0] p-3">
                    <div className="flex items-center gap-2 font-semibold text-[#C43B1B]">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#C43B1B]" />
                      <span>You (Vermilion)</span>
                    </div>
                    <div className="mt-1.5 text-[#524E47]">
                      On board: <strong>{userCount}</strong> · Hand:{" "}
                      <strong>{game.toPlace.W}</strong>
                    </div>
                  </div>
                  <div className="border border-[#CFC7B8] bg-[#FAF7F0] p-3">
                    <div className="flex items-center gap-2 font-semibold text-[#161614]">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#161614]" />
                      <span>AI (Sumi Ink)</span>
                    </div>
                    <div className="mt-1.5 text-[#524E47]">
                      On board: <strong>{aiCount}</strong> · Hand:{" "}
                      <strong>{game.toPlace.B}</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-l-2 border-[#1E40AF] pl-4 text-sm leading-relaxed text-[#383530]">
                <p>
                  <strong>Why this runs in a Web Worker:</strong> In my
                  production React Native game (Daadi), running depth-bounded
                  Minimax with Alpha-Beta Pruning directly on the JS thread
                  stalled touch animations. Isolating the search off-thread
                  keeps 60 FPS gestures smooth while the AI computes.
                </p>
              </div>

              <p className="font-mono text-[11px] text-[#524E47]">
                Rules: Place 9 stones → form 3-in-a-row mills to capture an
                opponent stone → slide along lines (or fly anywhere when down to
                3 stones).
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
