# TODO_ASSETS — Missing Screenshots, Links & Config

Every placeholder has been removed from the UI. Elements without a verified asset or URL are hidden cleanly until supplied.

## 1. Verified Assets & Links Already Integrated
- `public/images/projects/hindu-calendar.webp` — Telugu Calendar Panchangam
- `public/images/projects/astroavastha.webp` — AstroAvastha & BullMQ (`https://astroavastha.com/`)
- `public/images/projects/daadi-game.webp` — Daadi Multiplayer Strategy Game (`https://play.google.com/store/apps/details?id=com.playdaadi.game`)
- `public/images/projects/scamcops.webp` — Scamcops AI Fraud Scanner
- TopSkyll live URL — `https://topskyll.com/`

## 2. Screenshots Still Needed (`public/images/projects/`)
1. **Browser 2D/3D Architectural CAD Studio** (`cad-2d-3d-studio`): Export a 16:10 screenshot of the 2D floor plan + 3D Three.js viewport and set `screenshotSrc` in `src/data/portfolio.ts`.
2. **Distributed Uptime & Telemetry Platform** (`uptime-monitoring-platform`): Export a 16:10 screenshot of the uptime/Grafana dashboard and set `screenshotSrc`.
3. **AI Lead-Scoring & Outreach Pipeline** (`ai-sales-automation`): Export a 16:10 screenshot of the lead-scoring or approval dashboard and set `screenshotSrc`.
4. **TopSkyll Technical Assessment Engine** (`topskyll-code-engine`): Export or import `topskyll-1.webp` if you want a visual preview inside the expanded index row.

## 3. Live Links Still Needed (`src/data/portfolio.ts`)
1. **Telugu Calendar Panchangam** (`cultural-almanac-mobile`): Add the official Google Play Store URL (`liveUrl` + `liveUrlLabel`).
2. **Scamcops AI Fraud Scanner** (`ai-scam-scanner`): Add Play Store / App Store URL if publicly listed.
3. **Browser 2D/3D Architectural CAD Studio** (`cad-2d-3d-studio`): Add live web URL if publicly accessible.
4. **Distributed Uptime & Telemetry Platform** (`uptime-monitoring-platform`): Add live web URL if publicly accessible.
5. **AI Lead-Scoring & Outreach Pipeline** (`ai-sales-automation`): Add live web URL or demo video link if publicly accessible.

## 4. Optional Contact Form Key
- Add `NEXT_PUBLIC_WEB3FORMS_KEY` as a GitHub Actions Repository Secret (and pass it to `npm run build` in `.github/workflows/deploy.yml`) for direct JSON submissions; otherwise the form falls back cleanly to a pre-filled `mailto:` draft.
