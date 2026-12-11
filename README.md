# Subham Sahoo — Developer Portfolio

Static Next.js (App Router, TypeScript, Tailwind CSS, Framer Motion) portfolio configured for GitHub Pages (`subham-dev-hash.github.io`).

## Static Export & GitHub Pages Configuration

- **`next.config.ts`**: Configured with `output: "export"`, `trailingSlash: true`, and `images: { unoptimized: true }`.
- **CI/CD**: `.github/workflows/deploy.yml` builds `./out` on push to `main` and deploys via `actions/deploy-pages@v4`.
- **GitHub Pages Settings**: Ensure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**.

## Updating Placeholders (Screenshots, Links & Contact Form)

1. **Project Screenshots:**
   - Drop your real app/product screenshots into `public/images/projects/` (e.g., `public/images/projects/cad-studio.png`).
   - Open `src/data/portfolio.ts` and set `screenshotSrc: "/images/projects/cad-studio.png"` on the matching project entry.
2. **Live Store / Deployment Links:**
   - Open `src/data/portfolio.ts` and replace `liveUrl: null` with your Play Store, App Store, or web deployment URL.
3. **Contact Form (Web3Forms):**
   - Create a free access key at [web3forms.com](https://web3forms.com/).
   - Either replace `YOUR_WEB3FORMS_ACCESS_KEY` in `src/data/portfolio.ts` or add `NEXT_PUBLIC_WEB3FORMS_KEY` in GitHub Repository Secrets (and pass it to `npm run build` in `.github/workflows/deploy.yml`).
   - Until a key is set, submitting the form gracefully opens a pre-filled `mailto:` draft.
4. **Public Resume:**
   - Static PDF download: `public/Subham_Sahoo_Resume.pdf`
   - Printable web resume route: `/resume/`

## Local Development

```bash
npm install
npm run dev
npm run typecheck
npm run build
```
