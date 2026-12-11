import { chooseBestAiMove, type MorrisState } from "@/lib/morris";

self.addEventListener("message", (event: MessageEvent<{ state: MorrisState }>) => {
  const started = performance.now();
  const move = chooseBestAiMove(event.data.state);
  const elapsedMs = Math.max(1, Math.round(performance.now() - started));
  self.postMessage({ move, elapsedMs });
});
