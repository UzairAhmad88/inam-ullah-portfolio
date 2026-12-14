# Testing Report — Phase 1 Audit

## 1. Environment Verification
| Check | Result |
| :--- | :--- |
| **OS** | Windows |
| **Node.js** | `v24.18.0` |
| **npm** | `11.16.0` |
| **Package Installation (`npm install`)** | Passed (306 packages installed; `npm warn deprecated eslint@9.39.5`; 2 vulnerabilities: 1 moderate, 1 high) |
| **Next.js Version** | `15.5.29` (from `^15.1.0`) |
| **React / React DOM** | `19.0.0` |
| **TypeScript** | `5.7.2` |

## 2. TypeScript Validation (`npx tsc --noEmit`)
- **Status:** **PASSED** (exit code `0`, 0 errors).

## 3. ESLint Validation (`npm run lint`)
- **Status:** **FAILED** (exit code `1` — 1 error, 6 warnings).
- **Details:**
  - `app/page.tsx:6:3` — Warning: `'Github' is defined but never used` (`@typescript-eslint/no-unused-vars`)
  - `app/page.tsx:7:3` — Warning: `'Linkedin' is defined but never used` (`@typescript-eslint/no-unused-vars`)
  - `app/page.tsx:8:3` — Warning: `'Mail' is defined but never used` (`@typescript-eslint/no-unused-vars`)
  - `app/page.tsx:9:3` — Warning: `'Menu' is defined but never used` (`@typescript-eslint/no-unused-vars`)
  - `app/page.tsx:14:3` — Warning: `'X' is defined but never used` (`@typescript-eslint/no-unused-vars`)
  - `app/page.tsx:71:43` — **Error:** `Comments inside children section of tag should be placed inside braces` (`react/jsx-no-comment-textnodes`)
  - `eslint.config.mjs:9:1` — Warning: `Assign array to a variable before exporting as module default` (`import/no-anonymous-default-export`)

## 4. Production Build (`npm run build`)
- **Status:** **FAILED** (exit code `1`).
- **Details:**
  - Webpack compilation succeeded with 1 CSS warning:
    `app/globals.css (100:31) autoprefixer: end value has mixed support, consider using flex-end instead`
  - Build failed during `Linting and checking validity of types ...` due to the `react/jsx-no-comment-textnodes` ESLint error at `app/page.tsx:71:43`.

## 5. Browser Inspection (`http://localhost:3000` via `npm run dev`)
- **HTTP Status:** `200 OK`
- **Console Errors:** `0`
- **Failed Network Requests:** `0`
- **Google Fonts:** `DM Mono`, `DM Sans`, and `Space Grotesk` loaded (`200 OK`).
- **Images:** `0` `<img>` tags rendered (all visuals are CSS/SVG).
- **Navigation:** Desktop anchor links (`#about`, `#work`, `#services`, `#skills`, `#contact`) scroll cleanly below the `82px` sticky header.

## 6. Responsive Inspection
- **Desktop (`1440x900`):**
  - 0 horizontal overflow.
  - `.chip-top` ("Creative thinking") overlaps `inam.dev` inside `.code-window`.
- **Desktop (`1280x800`):**
  - 0 horizontal overflow.
  - `.chip-top` overlaps `inam.dev` inside `.code-window`.
  - `SCROLL TO EXPLORE` sits below the `800px` above-the-fold boundary.
- **Mobile (`375x812`):**
  - **Horizontal overflow detected** due to decorative `.orbit-one`, `.orbit-two`, `.orbit-three`, and `.art-glow` elements exceeding the `375px` viewport width.
  - Hamburger menu opens/closes via toggle button (`aria-expanded` toggles properly); clicking a nav link scrolls to the section, though menu auto-close behavior on mobile tap should be re-verified in Phase 2.
  - `.hero-kicker` wraps with a trailing middot at the end of line 1; `"experiences."` in `h1` sits close to the right viewport edge.

## 7. Known Problems Summary
1. **Blocker (P0):** Production build fails on `app/page.tsx:71` (`react/jsx-no-comment-textnodes`).
2. **High (P1):** Mobile horizontal scroll overflow in `.hero-art`; desktop `.chip-top` badge overlap; unused imports in `app/page.tsx`; misleading `ArrowUpRight` icons on non-interactive service rows; placeholder content live on page.
3. **Improvement (P2):** CSS `align-items: end` autoprefixer warning; `eslint.config.mjs` anonymous default export warning; CSS `@import` font loading instead of `next/font/google`; missing `:focus-visible` styles and skip link.
