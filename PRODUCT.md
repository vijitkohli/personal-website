# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters evaluating Vijit Kohli as a software engineering candidate. They arrive from a LinkedIn profile or GitHub link, scan the first viewport in seconds, and decide whether to read further or move on. The visit is short, high-stakes, and usually on a laptop.

## Product Purpose

A personal portfolio that presents four software engineering projects as a single newspaper issue — a broadsheet you open, not a list you scroll. The goal is to earn a recruiter's attention long enough to read one project article, then make it easy to find source code and live demos.

## Positioning

The RDR2-newspaper aesthetic earns the time to read, and the depth of each project write-up rewards it. Each project gets a real article with technical substance, not a card with three bullet points. The combination of committed visual world and genuine content depth is the differentiator.

## Operating Context

- Recruiters land from LinkedIn or GitHub. First impression is the sidebar + newspaper front page.
- Clicking a story opens a modal broadsheet article with photo, description, tech stack, and links.
- The nav has two tabs: PROJECTS (the front page) and ABOUT (a short profile drawn from the resume), plus LinkedIn and GitHub links. Certifications and Blogs were removed.
- The site is static — no backend, no auth, no dynamic data.

## Capabilities and Constraints

- **Four projects**: Focus Forge (Electron, 2026), Presto (web app, 2026), E2EE Chat Platform (CLI/crypto, 2024), Artemis IQ (web app, 2024).
- Focus Forge has no product screenshot yet (using picsum placeholder). When a real image exists, the lead's right column becomes that plate.
- Some project URLs are `#` (not live) — the UI already hides these.
- The sidebar clip-path, seam asset, paint texture, and their opacities/rotations are calibrated and must not be regenerated or re-flipped.
- Tailwind v4 CSS-based config — no `tailwind.config.js`.
- Chinese Rocks is the display font (two real `@font-face` weights). Georgia is the body serif.
- The SVG displacement filter applies only to the paper background div, never to text or content.

## Brand Commitments

- **Name**: Vijit Kohli
- **Visual world**: Red Dead Redemption 2 — the sidebar is a painted game menu panel, the content area is a torn newspaper broadsheet. This is a binding aesthetic, not a suggestion.
- **Fonts**: Chinese Rocks (display/nav), Georgia (article body). Both are committed.
- **Palette**: Dark theme — `rdr-dark` (#020002) background, `paper` (#1E1C19) newspaper, `rdr-red` (#B90303) accent, `ink-warm` (#C8BFA8) text on paper, `rdr-cream` (#FFFEFF) text on dark.

## Evidence on Hand

- Four project descriptions with real technical depth (not placeholder copy).
- Product screenshots for Presto, E2EE Chat, and Artemis IQ in `public/`.
- No Focus Forge screenshot yet — do not fabricate one.
- No testimonials, case studies, or press.
- Live deployment at `https://vijitkohli.pages.dev/`.

## Product Principles

1. **Earn the read** — The aesthetic must be strong enough that a recruiter pauses instead of bouncing.
2. **Reward the read** — Every project article contains real technical substance, not marketing copy.
3. **One sheet, not a grid** — Projects are departments of a newspaper, not interchangeable cards.
4. **The menu is the game, the paper is the work** — The sidebar sets the mood; the broadsheet delivers the content.
5. **Honest gaps** — Missing screenshots, dead URLs, and unbuilt tabs are acknowledged, not hidden behind fake content.

## Accessibility & Inclusion

- Story buttons with accessible names, focus-visible rings, keyboard navigation.
- Dialog with `role="dialog"`, `aria-modal`, focus trap, and focus restoration.
- `inert` on background content while modal is open.
- `prefers-reduced-motion` disables transitions.
- Contrast targets: body text ≥4.5:1, large text ≥3:1 on paper background.
