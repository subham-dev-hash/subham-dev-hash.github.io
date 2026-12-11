# TODO_ASSETS — Missing Screenshots, Links & Config

Every placeholder has been removed from the live UI. Elements without a verified asset or URL are hidden cleanly until you add them.

## 1. Screenshots Already Imported (from `poulimainfo.tech/portfolio`)
- `public/images/projects/hindu-calendar.webp` — Telugu Calendar Panchangam
- `public/images/projects/astroavastha.webp` — AstroAvastha Consultation Platform
- `public/images/projects/daadi-game.webp` — Daadi Multiplayer Strategy Game
- `public/images/projects/scamcops.webp` — Scamcops AI Fraud Scanner

## 2. Screenshots Still Needed (`public/images/projects/`)
1. **Browser 2D/3D Architectural CAD Studio** (`cad-2d-3d-studio`): Export a 16:10 screenshot of the 2D floor plan + 3D Three.js viewport and set `screenshotSrc` in `src/data/portfolio.ts`.
2. **Distributed Uptime & Telemetry Platform** (`uptime-monitoring-platform`): Export a 16:10 screenshot of the uptime/Grafana dashboard and set `screenshotSrc`.
3. **AI Lead-Scoring & Outreach Pipeline** (`ai-sales-automation`): Export a 16:10 screenshot of the lead-scoring or approval dashboard and set `screenshotSrc`.
4. **CreatorDM** (`creator-dm-saas`): Export a 16:10 screenshot of the CreatorDM campaign analytics UI and set `screenshotSrc`.
5. **Career Vault** (`career-vault`): Export a 16:10 screenshot of the Career Vault pipeline board and set `screenshotSrc`.

## 3. Live Links Still Needed (`src/data/portfolio.ts`)
1. **Telugu Calendar Panchangam** (`cultural-almanac-mobile`): Add the official Google Play Store URL (`liveUrl` + `liveUrlLabel`).
2. **Scamcops** (`ai-scam-scanner`): Add Play Store / App Store URL if publicly listed.
3. **Browser 2D/3D Architectural CAD Studio** (`cad-2d-3d-studio`): Add live web URL (if publicly accessible).
4. **Distributed Uptime & Telemetry Platform** (`uptime-monitoring-platform`): Add live web URL (if publicly accessible).
5. **AI Lead-Scoring & Outreach Pipeline** (`ai-sales-automation`): Add live web URL or demo video link (if publicly accessible).
6. **CreatorDM** & **Career Vault**: Add live demo URLs if deployed.

## 4. Static Contact Form Key
- Optional: Add `NEXT_PUBLIC_WEB3FORMS_KEY` as a GitHub Actions Repository Secret (and pass it to `npm run build` in `.github/workflows/deploy.yml`) to enable direct JSON form submissions without opening `mailto:`.
