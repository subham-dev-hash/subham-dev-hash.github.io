# Changelog

## Phase 1 — Clean-Up & SEO
- Removed all dev placeholder text, empty drop-in mockup labels, and `(Placeholder)` buttons.
- Imported verified product screenshots (`hindu-calendar.webp`, `astroavastha.webp`, `daadi-game.webp`, `scamcops.webp`) and live URLs (`astroavastha.com`, Google Play `com.playdaadi.game`) from `poulimainfo.tech/portfolio`.
- Deduplicated repeated metrics (`1M+`, `50+`, `500+`, `-40%`, `-60%`, `3+`) so each number appears once in its primary context.
- Generated `public/favicon.ico` and `public/og-image.png`, added `twitter:card = "summary_large_image"`, `Person` JSON-LD schema, and unique `/resume/` metadata.
- Fixed mobile 375px Hero Grid wrapping and SVG text/edge spacing.

## Phase 2 — "Blueprint × Almanac" Redesign & Signature Features
- **Design System & Hero Copy Variant B:** Warm archival paper (`#F6F2E9`), sumi ink (`#161614`), vermilion accent (`#C43B1B`), blueprint cobalt (`#1E40AF`), `Newsreader` serif + `IBM Plex Sans` + `JetBrains Mono`, Panchang hairline tables & geometric dividers.
- **Scroll-Extruded 2D → 3D Blueprint Hero:** Lazy-loaded Three.js CAD floor-plan extrusion (`<60 KB` initial page JS) with static SVG fallback for low-end devices and `prefers-reduced-motion`.
- **Live Telemetry Strip:** Real client-side `web-vitals` (`LCP`, `CLS`, `INP`, `FCP`, `TTFB`) paired with build timestamp and commit SHA.
- **Offline Mode Toggle + Service Worker:** `public/sw.js` precaching static export routes/assets with a live Cache Storage simulation toggle.
- **Interactive System Docs:** Replaced the card grid with **Problem · Constraint · Decision · Result** engineering docs, clickable architecture nodes, animated request tracer, and BullMQ before/after (`-40%`) latency toggle.
- **Playable 9 Men's Morris:** Complete 24-node ruleset running depth-3 Minimax + Alpha-Beta Pruning in an off-thread Web Worker.
- **`Cmd/Ctrl+K` Command Palette:** Full keyboard navigation across System Docs, Resume, Offline Toggle, and Contact.

## Phase 3 — Content Structure & Polish
- Structured `#work` around 3 flagship System Docs plus a compact expandable index for the remaining 5 projects.
- Curated Open Source to 4 repos (`CreatorDM`, `carrer-vault`, `Agentic_AI`, `Task_Manager_App`).
- Added **"How I Lead"** section with 2 concrete team/incident engineering examples.
- Added `public/robots.txt`, updated `README.md`, `TODO_ASSETS.md`, and verified Lighthouse + responsive viewports.
