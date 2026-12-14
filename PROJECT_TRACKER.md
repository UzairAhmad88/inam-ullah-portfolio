# Project Tracker — Inam Ullah Hashami Portfolio Website

## 1. Project Overview
- **Project Name:** Inam Ullah Hashami — Professional Portfolio Website
- **Owner:** Inam Ullah Hashami (Web Developer, Software Developer, UI/UX Designer)
- **Academic Background:** Bachelor of Computer Science (BCS), VII Semester, Institute of Management Sciences (IMSciences), Peshawar
- **Objectives:**
  1. Establish a professional personal brand.
  2. Showcase genuine development and design projects.
  3. Present technical skills and academic background.
  4. Attract potential employers and clients.
  5. Establish a credible international professional presence.

## 2. Approved Scope
**Frontend-Only Static Portfolio Website**
- Single-page / frontend-only Next.js App Router portfolio.
- Contact via verified `mailto:` email link and verified social profile links.
- **Strictly Excluded:** Backend, database, admin panel, dashboard, authentication, CRM, client portal, payment systems, server-side business APIs, unnecessary third-party integrations.

## 3. Technology Stack
- **Framework:** Next.js (`^15.1.0`, resolved `15.5.29`) with App Router
- **UI Library:** React (`^19.0.0`) & React DOM (`^19.0.0`)
- **Language:** TypeScript (`^5.7.2`, strict mode enabled)
- **Styling:** Custom CSS (`app/globals.css`)
- **Icons:** `lucide-react` (`^0.468.0`)
- **Fonts:** Google Fonts (`Space Grotesk`, `DM Sans`, `DM Mono`)
- **Linting:** ESLint (`^9.17.0`, resolved `9.39.5`) with `eslint-config-next` (`^15.1.0`)

## 4. Current Implementation Status
- **Overall Status:** Phase 1 Audit Complete — Starter template is functional in `next dev`, but **production build (`npm run build`) and `npm run lint` currently fail**, and all portfolio content (projects, contact email, social links, CV/resume, images) consists of starter placeholders.

### Completed Features (Starter Baseline)
- Sticky desktop header with brand mark (`IH inam.`) and section anchor navigation (`#about`, `#work`, `#services`, `#skills`, `#contact`).
- Mobile navigation component (`components/mobile-nav.tsx`) with toggle button and dropdown menu.
- Hero section with availability badge, headline, bio summary, CTAs, location/availability metadata, and decorative code-window illustration.
- Intro strip banner (`CURIOUS BY NATURE. BUILDER BY CHOICE.`).
- About section (`01 / A LITTLE ABOUT ME`) with education and focus fact rows.
- Selected Work section (`02 / SELECTED WORK`) rendering 3 project cards from `lib/site-data.ts`.
- Services section (`03 / WHAT I CAN DO`) rendering 4 service rows from `lib/site-data.ts`.
- Skills section (`04 / MY TOOLKIT`) rendering 3 skill categories from `lib/site-data.ts`.
- Contact section (`05 / HAVE A PROJECT IN MIND?`) with `mailto:` CTA and social links.
- Footer with brand mark, tagline, and dynamic copyright year.
- Reduced-motion media query support in `app/globals.css`.

### Missing Features & Assets
- Real project entries, descriptions, tech stacks, live/repo links, and project screenshots in `public/images/`.
- Verified professional email address (currently `hello@example.com`).
- Verified LinkedIn, GitHub, and Behance/portfolio URLs (currently generic domain roots).
- Downloadable CV / Resume PDF in `public/` and corresponding UI action (if desired).
- Real canonical domain, Open Graph image, and favicon/app icons in `app/layout.tsx` / `app/`.
- Proper `next/font/google` optimization (currently loaded via CSS `@import url(...)` in `app/globals.css`, which blocks render and bypasses Next.js font optimization).

### Known Bugs & Issues
- **P0:** `npm run build` and `npm run lint` fail on `react/jsx-no-comment-textnodes` in `app/page.tsx:71` (`// always learning, always building.`).
- **P1:** Unused icon imports in `app/page.tsx` (`Github`, `Linkedin`, `Mail`, `Menu`, `X`) triggering ESLint warnings.
- **P1:** Mobile horizontal overflow at `375px` viewport caused by `.orbit-one`, `.orbit-two`, `.orbit-three`, and `.art-glow` extending beyond the viewport in `.hero-art`.
- **P1:** Hero floating chip `.chip-top` ("Creative thinking") overlaps `inam.dev` in `.code-window` header on desktop (`1440x900` and `1280x800`).
- **P1:** Services rows display `ArrowUpRight` icons implying interactivity, but rows are non-interactive (`<article>` with no link or action).
- **P1:** Placeholder content and author reminder notes (`content-note` paragraphs) are visible in the live UI.
- **P2:** CSS autoprefixer warning in `app/globals.css:100` (`align-items: end` vs `flex-end`).
- **P2:** `eslint.config.mjs` triggers `import/no-anonymous-default-export` warning.
- **P2:** Accessibility & keyboard focus styles (`:focus-visible`) are not explicitly defined; skip-to-content link is absent.

## 5. Development Phases
| Phase | Name | Status | Summary |
| :--- | :--- | :--- | :--- |
| **Phase 1** | Complete Project Audit, Codebase Analysis & Technical Foundation | **Completed** | Recursive code/config/style/asset audit, environment & build verification, live browser inspection, documentation creation. |
| **Phase 2** | Technical Stabilization, Design System Refinement & Bug Fixes | **Pending Approval** | Fix ESLint/build blockers, resolve mobile overflow and hero overlap, refine design system, optimize fonts/metadata/a11y. |
| **Phase 3** | Content Integration & Asset Optimization | **Pending** | Integrate verified projects, bio, skills, email, social links, resume PDF, and real screenshots. |
| **Phase 4** | Final QA, Performance Audit & Deployment Readiness | **Pending** | Full responsive/a11y/Lighthouse verification, production build verification, and deployment checklist. |
