# Subham Sahoo — Developer Portfolio

Static Next.js (App Router, TypeScript, Tailwind CSS) portfolio built in the **Blueprint × Almanac** design system for GitHub Pages (`https://subham-dev-hash.github.io/`).

## How the Signature Features Work

1. **Scroll-Extruded 2D → 3D Blueprint Hero (`BlueprintExtrusionHero` + `BlueprintExtrusionCanvas`)**
   - Renders a lightweight 2D CAD floor-plan SVG (`<60 KB` page JS on initial load) so `three` is never included in initial hydration.
   - On scroll or manual elevation scrub (when WebGL is available, `hardwareConcurrency > 2`, and `prefers-reduced-motion` is off), dynamically loads `BlueprintExtrusionCanvas` via `next/dynamic(..., { ssr: false })` and extrudes walls smoothly in 3D.

2. **Live Telemetry Strip (`TelemetryStrip`)**
   - Uses `web-vitals` (`onLCP`, `onCLS`, `onINP`, `onFCP`, `onTTFB`) in the browser to display actual session Core Web Vitals (`—` until reported).
   - Displays `NEXT_PUBLIC_COMMIT_SHA` and `NEXT_PUBLIC_BUILD_TIME` injected at build time by `next.config.ts` and `.github/workflows/deploy.yml`.

3. **Offline Mode Toggle & Service Worker (`public/sw.js` + `OfflineToggle`)**
   - Registers `/sw.js`, precaches `/`, `/resume/`, `/Subham_Sahoo_Resume.pdf`, `/og-image.png`, and project `.webp` assets, and warms active `/_next/static/*` chunks.
   - Toggling **Offline Mode** instructs the Service Worker via `MessageChannel`/`postMessage` to serve exclusively from Cache Storage so visitors can test offline resilience live.

4. **Interactive System Docs (`ProjectsSection` + `SystemDocDiagram`)**
   - Leads with 3 flagship systems formatted as **Problem · Constraint · Decision · Result** engineering docs, followed by a compact expandable index for the remaining systems.
   - Clicking any schematic node reveals why it exists and its failure mode; **Trace Request** animates the request path; **AstroAvastha & BullMQ** includes a **Before / After (-40%)** latency toggle.

5. **Playable 9 Men's Morris (`src/lib/morris.ts` + `src/workers/morris.worker.ts` + `MorrisBoard`)**
   - Full rules (placement, sliding, flying at 3 stones, mill detection & capture, win detection) with depth-3 Minimax + Alpha-Beta Pruning running off the main thread in a Web Worker.

6. **`Cmd/Ctrl+K` Command Palette (`CommandPalette`)**
   - Full keyboard navigation (`Cmd/Ctrl+K` or `/`, `ArrowUp/Down`, `Enter`, `Esc`) to jump to any System Doc, Playable Proof, Resume, PDF download, email copy, or Offline Mode toggle.

## Local Verification & Deployment

```bash
npm install
npm run typecheck
npm run build
```

`.github/workflows/deploy.yml` builds `./out` on push to `main` and deploys via `actions/deploy-pages@v4`.
