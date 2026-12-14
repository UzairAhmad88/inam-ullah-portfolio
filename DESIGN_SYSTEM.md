# Design System — Inam Ullah Hashami Portfolio Website

> **Status:** Phase 1 Audit Documentation (Existing Design Documented; Finalization Deferred to Phase 2)

---

## 1. Existing Design Tokens (`app/globals.css`)

### Color Palette
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg` | `#10110f` | Primary page background |
| `--surface` | `#171916` | Secondary section/card surface (`work-section`, `skills-section` use `#171a16`) |
| `--surface-2` | `#1d201b` | Elevated surface token (defined in `:root`, currently unused) |
| `--text` | `#f1f0e9` | Primary body & heading text |
| `--muted` | `#a1a49a` | Secondary descriptions & notes |
| `--line` | `rgba(238, 239, 226, 0.13)` | Hairline borders & dividers |
| `--accent` | `#c5f277` | Primary lime accent (CTAs, eyebrow labels, status dot, intro strip) |
| `--accent-dark` | `#1b2610` | Dark accent token (defined in `:root`, currently unused) |
| Project Visuals | `#bdb0e6` (lilac), `#c3d6a0` (green), `#e3b995` (orange) | Placeholder project card artwork backgrounds |

*Observation:* Several hardcoded hex colors appear in `app/globals.css` instead of CSS variables (e.g., `#171a16`, `#171b16`, `#242a20`, `#20241d`, `#858a7e`, `#c3c5bb`). Phase 2 should consolidate these into semantic CSS variables.

### Typography
- **Display (`--display`):** `"Space Grotesk", Arial, sans-serif` — Used for `h1`, `h2`, `h3`, brand wordmark, and large copy.
- **Sans (`--sans`):** `"DM Sans", Arial, sans-serif` — Used for body copy, buttons, and navigation links.
- **Mono (`--mono`):** `"DM Mono", monospace` — Used for eyebrows, kickers, indices, code window, tags, and metadata.
- **Serif (`--serif`):** `Georgia, "Times New Roman", serif` — Used for `em` italic highlights inside `h1` and `h2` and the `✳` strip symbol.

*Scale & Tracking Observations:*
- `h1`: `clamp(58px, 7.1vw, 94px)`, `line-height: 0.99`, `letter-spacing: -4px` (`-3px` on mobile).
- `h2`: `clamp(45px, 5.4vw, 70px)`, `line-height: 1.06`, `letter-spacing: -4px`.
- Body & small text sizes are notably small in several places:
  - `.desktop-nav`: `12px`
  - `.eyebrow`: `10px`
  - `.hero-kicker`, `.hero-meta`, `.tag-row span`: `9px`
  - `.service-copy p`, `.project-info p:last-child`, `.fact p`: `12px`
  - Phase 2 should evaluate readability and bump sub-`12px` text where appropriate for accessibility.

### Layout & Spacing
- **Container:** `.section-wrap` = `width: min(1160px, calc(100% - 64px)); margin: 0 auto;`
- **Section Vertical Padding:** `.section-pad` = `125px` top/bottom on desktop; `85px` on `<= 650px`.
- **Sticky Header:** `height: 82px` (`70px` on mobile), `backdrop-filter: blur(18px)`, `rgba(16,17,15,0.88)`.

### Responsive Breakpoints
- **Desktop:** `> 850px` (2-column Hero, 2-column About/Skills/Project grids).
- **Tablet:** `<= 850px` (Hero art scaled to `0.83`, reduced grid gaps).
- **Mobile:** `<= 650px` (Single-column layouts, desktop nav hidden, `MobileNav` hamburger menu enabled, `.section-wrap` max `500px`).

---

## 2. Proposed Design Direction (For Phase 2)
*Do not finalize yet — to be approved and refined in Phase 2.*
1. **Preserve the Editorial Dark + Lime Identity:** Maintain the `#10110f` / `#c5f277` aesthetic, Space Grotesk + DM Sans + DM Mono pairing, and numbered section rhythm (`01`–`05`).
2. **Token Consolidation:** Replace hardcoded color literals in `app/globals.css` with consistent CSS custom properties.
3. **Font Loading Modernization:** Migrate Google Fonts from CSS `@import` to `next/font/google` in `app/layout.tsx` to eliminate render-blocking requests and layout shift.
4. **Layout & Overflow Fixes:**
   - Fix `.hero-art` orbit overflow on mobile (`<= 650px`).
   - Reposition `.chip-top` in `.hero-art` so it never overlaps `inam.dev` in `.code-window`.
   - Ensure `SCROLL TO EXPLORE` fits cleanly above the fold on `1280x800` viewports.
5. **Accessibility & Interactive Clarity:**
   - Add clear `:focus-visible` outlines using `--accent`.
   - Remove misleading `ArrowUpRight` affordances on non-clickable Service rows (or make them interactive if appropriate).
   - Review small font sizes (`9px`–`11px`) for legibility and WCAG contrast compliance.
