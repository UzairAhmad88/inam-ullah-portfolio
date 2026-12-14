# Inam Ullah Hashami — Portfolio Website

A frontend-only, responsive personal portfolio starter built with Next.js App Router, React, TypeScript and CSS.

## Included

- Single-page portfolio with About, Work, Services, Skills and Contact sections
- Responsive desktop and mobile navigation
- Project showcase cards
- Contact via email link (`mailto:`)
- Social profile links
- SEO metadata starter
- No backend, database, admin panel, dashboard or authentication

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Personalize before publishing

1. Open `lib/site-data.ts` and replace all sample projects, services, skills and social links with verified information.
2. In `app/page.tsx`, update the email address `hello@example.com` to Inam's real professional email.
3. Update the location and availability statement in the hero section.
4. Replace the sample project visual treatments with real screenshots or optimized project images.
5. Add a real CV PDF in `public/` and add a resume download link if required.
6. Update the canonical domain and Open Graph metadata in `app/layout.tsx`.
7. Add the real domain and deployment settings in Vercel.

## Project structure

```text
inam-ullah-portfolio/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── mobile-nav.tsx
├── lib/
│   └── site-data.ts
├── public/
│   └── images/
├── .gitignore
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Notes

- This is a static frontend starter. The contact action opens the visitor's email application; it does not store submissions.
- The sample projects and social links are placeholders, not claims about Inam's actual work or profiles.
- Do not publish unverified skills, client names, testimonials, project outcomes or availability claims.
- For a simple portfolio, a backend or admin panel is not required.
