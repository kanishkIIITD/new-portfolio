# Kanishk Singh — Software Engineer Portfolio

Fast, minimal, single-page developer portfolio live at **[kanishksingh-portfolio.vercel.app](https://kanishksingh-portfolio.vercel.app/)**, built with **React 18**, **TypeScript** (`strict`), **Vite**, and **Tailwind CSS v3**. Every project summary, specification, and architecture diagram is grounded directly in the linked source repositories, with constructive trade-offs and next-phase roadmap notes inside each project drawer.

## Highlights

- **Single Source of Truth:** All profile details, projects, experience, education, and skills live in [`src/data/portfolio.ts`](src/data/portfolio.ts) with strict TypeScript interfaces in [`src/types/portfolio.ts`](src/types/portfolio.ts).
- **Zero-FOUC Dark / Light Theme:** Dark mode by default with an accessible Sun/Moon toggle, `localStorage` persistence (`ks-theme`), OS preference fallback, and blocking frame-0 `<head>` styles in [`index.html`](index.html).
- **Theme-Aware Architecture Diagrams:** Custom inline SVGs in [`src/components/diagrams/ArchitectureDiagram.tsx`](src/components/diagrams/ArchitectureDiagram.tsx) styled with CSS variables so every node, arrow, and label adapts instantly between themes.
- **Accessible Interactive Drawers:** Slide-over **Architecture & Implementation** panels with `Escape` close, `Tab`/`Shift+Tab` focus trapping, focus restoration, and multi-diagram tab switching (Playdex Bot).
- **Clean Navigation & Scroll Spy:** Deterministic `requestAnimationFrame`-throttled scroll spy (`aria-current="location"`) with smooth JS scrolling that keeps the browser URL free of `#hash` fragments.
- **Production SEO & Deployment:** Includes canonical URL, OpenGraph/Twitter preview image (`public/og-image.png`), `sitemap.xml`, `robots.txt`, SVG favicon, in-browser resume PDF viewing, and [`vercel.json`](vercel.json) deployment config.

## Featured Projects

1. **[Remote Code Execution Platform](https://remote-code-execution-frontend.vercel.app/)** — 6-language Dockerode sandboxed execution engine, Bull v4 Redis queue, cross-process pub/sub cancellation, SSE streaming, Monaco multi-file IDE, Judge mode, and 14 integration tests.
2. **[Playdex Bot](https://playdex-bot.vercel.app/)** — Multi-service monorepo handling 2–3M monthly AWS Lambda requests, 900 wallets, 1,000 user collections, and 250k recorded MongoDB transactions (179 Express endpoints, 23 Mongoose models, 91 registered Discord slash commands, React 18 + Zustand + React Query dashboard, 17 ECharts views, and 123 Jest tests).
3. **[BestiesPeek](https://bestiespeek.vercel.app/)** — Automated Twitch Helix & YouTube Data API v3 monitoring hub with `node-cron`, IST-aware dynamic Redis TTL caching, YouTube rate limiting, and dark mode.

## Project Structure

```text
.
├── .github/workflows/ci.yml   # Typecheck, lint, and build CI
├── public/
│   ├── favicon.svg
│   ├── Kanishk_Singh_Resume_2026.pdf
│   ├── og-image.png
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── diagrams/ArchitectureDiagram.tsx
│   │   ├── icons/SocialIcons.tsx
│   │   ├── ContactFooter.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── SkillsSection.tsx
│   ├── context/ThemeContext.tsx
│   ├── data/portfolio.ts      # Single source of truth for content
│   ├── types/portfolio.ts
│   ├── utils/scroll.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── tailwind.config.js
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Verification Commands

```bash
npm run typecheck   # Strict TypeScript check (tsc --noEmit)
npm run lint        # ESLint (strict TypeScript + React hooks rules)
npm run build       # Typecheck + production bundle to dist/
npm run preview     # Preview production dist/ locally
```

## Customization

- **Update content:** Edit [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **Replace the resume PDF:** Overwrite `public/Kanishk_Singh_Resume_2026.pdf` (keep the filename, or update `profile.resumePath` and `profile.resumeFileName` in `src/data/portfolio.ts`).
- **Update theme colors:** Adjust the hex and RGB channel variables inside [`src/index.css`](src/index.css) (`:root` and `.dark`).

## Deployment

Hosted on **Vercel** (`https://kanishksingh-portfolio.vercel.app/`). [`vercel.json`](vercel.json) configures Vite (`npm run build`, output `dist/`, SPA rewrites, and immutable asset caching).

## Links

- **Live Portfolio:** [kanishksingh-portfolio.vercel.app](https://kanishksingh-portfolio.vercel.app/)
- **GitHub:** [github.com/kanishkIIITD](https://github.com/kanishkIIITD)
- **LeetCode:** [leetcode.com/u/kanishkIIITD](https://leetcode.com/u/kanishkIIITD/)
- **LinkedIn:** [linkedin.com/in/kanishk18044](https://www.linkedin.com/in/kanishk18044/)
- **Email:** [kanishk18044@gmail.com](mailto:kanishk18044@gmail.com)

## License

Licensed under the [MIT License](LICENSE).
