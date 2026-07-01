# Project Summary — RDR2-themed Personal Website

Handoff doc for the next agent/chat. Read this before touching anything.

## Stack

React 19 + TypeScript + Vite 8 + Tailwind v4 (`@tailwindcss/vite` plugin, CSS-based config — **no `tailwind.config.js`**, all theme tokens live in `src/index.css` under `@theme`). No router, no test framework, no backend. `oxlint` for linting.

Build: `npm run build` (runs `tsc -b && vite build`). Dev: `npm run dev`.

Tab title (`index.html`): "Vijit Kohli | Penultimate Year SWE Student".

## Deploy

- GitHub repo: `git@github.com:vijitkohli/personal-website.git`, branch `main`.
- Hosted on Cloudflare Pages, project renamed to `vijitkohli` → live at `https://vijitkohli.pages.dev/`. Pages `.pages.dev` slug is fixed at project creation — renaming project later does NOT change it, only deleting + recreating does.
- Build command: `npm run build`. Output dir: `dist`. Auto-deploys on push to `main`.
- Deploy method is Pages build (framework preset), NOT `wrangler deploy` (that's for Workers — wrong path if setup skips asking for framework/output dir).
- Known gotcha: `npm ci` on Cloudflare can fail with `EUSAGE`/missing `@emnapi/core`, `@emnapi/runtime` if `package-lock.json` is stale relative to optional native deps (Vite/Tailwind oxide binaries resolved differently per-platform). Fix: `rm -rf node_modules package-lock.json && npm install`, then commit+push the regenerated lock. A plain `npm install` with `node_modules/` still present won't fix it if lock is already "up to date" locally.
- Also watch for: Cloudflare "Retry deployment" reruns the **same old commit** — it does not pull latest. Push a new commit and let it auto-trigger, don't rely on retry after a code fix.

## Theme — `src/index.css`

### RDR2 site tokens (`--color-rdr-*`)
Used for sidebar/nav, global bg — do not repurpose for newspaper cards:
- `rdr-dark` `#020002` — global bg
- `rdr-surface` `#0A0A0A` — card/panel bg
- `rdr-ink` `#2A2A2A` — borders/dividers
- `rdr-cream` `#FFFEFF` — main text
- `rdr-dim` `#9E9985` — subtext/tags
- `rdr-red` `#B90303` — sidebar/accent/kickers
- `rdr-redDark` `#BD081A` — deep red tint
- `rdr-gold` `#FEAC01` — accent gold

### Newspaper/poster tokens (`--color-paper*`, `--color-ink*`)
Dark palette — inverted from the original beige, now warm dark gray to complement the RDR2 dark theme:
- `paper` `#1E1C19` — base card/modal bg
- `paper-dark` `#2A2723` — shadowed paper / photo mat bg
- `paper-edge` `#3A3630` — torn-edge shadow tint
- `ink-warm` `#C8BFA8` — main text on cards (light cream on dark paper)
- `ink-soft` `#7A7468` — faded text (captions, secondary labels)

### Fonts
- `--font-sans` = `'Chinese Rocks'` (custom, two real `@font-face` weights — Regular from `public/fonts/chinese_rocks/`, Bold from `public/fonts/Chinese Rocks Bold/`). `body { font-weight: bold }` so bold is default everywhere. **No synthetic bold.**
- `--font-serif` = `Georgia, 'Times New Roman', serif` — used for article body, captions, labels in ProjectCard and CardView.

### Custom CSS utilities
- `.animate-fade-in` — keyframe fade for modal
- `.custom-scrollbar` — webkit scrollbar styling for CardView panels
- `.paper-grain::after` — SVG fractalNoise noise overlay (opacity 0.10, mix-blend-mode multiply) for aged paper texture on cards
- `.halftone::before` — radial-gradient dot screen (opacity 0.12, mix-blend-mode multiply) for newsprint photo effect
- `.drop-cap::first-letter` — Chinese Rocks font, 3.5em, float left, rdr-red color — used on article body in CardView

## Layout — `src/components/GameMenu.tsx`

Root component, rendered by `App.tsx`. Two-pane layout:

- **Background image**: `rdr2_bg_upscaled.jpg` in a `pointer-events-none absolute` div covering right 80% of screen (`w-[80%] right-0 z-0`), `bg-cover bg-center`. Constrained to right 80% so `bg-cover` doesn't over-zoom on Retina — sidebar covers the left edge naturally.
- **Left sidebar** (`<aside>`, ~28% width, `min-w-65`): angled via `clip-path: polygon(0 0, 75% 0, 100% 100%, 0 100%)` (narrow top, wide bottom — **don't re-flip**). Background is a `135deg` gradient (dark top-left → bright red bottom-right, deliberately subtle alpha — **don't touch opacities**).
  - 2 decorative absolute-positioned overlay layers (z-0): rotated `menu_paint_stroke_bordered.png` texture + `sidebar_holes.png` sparse dark speckle.
  - A **seam element** (sibling of `<aside>`, not inside it) renders `border-stroke-seam.png` along the diagonal edge, rotated to match the slant.
- **Nav items**: `PROJECTS`, `CERTIFICATIONS`, `BLOGS`, `ABOUT` — shared `NavItem` button component. Plus `LINKEDIN`/`GITHUB` external links below.
  - Each item has its own `paddingLeft` (0, 5, 10, 15px steps) for jagged left-indent. **Do not reset paddingLeft on active items** — reverted once already.
  - Active: `text-rdr-cream`. Inactive: `text-rdr-dark`. Hover: `text-rdr-cream/75`.
  - No sub-dropdown. Clicking PROJECTS just sets `activeTab = 'PROJECTS'`.
- **Content window** (`<main>`, `relative z-10 flex-1`): renders `<ProjectGrid />` for PROJECTS tab, placeholder text for others. **No bg on `<main>`** — background image shows through.

## Projects — the main recent work

### Data — `src/data/projects.ts`

```ts
interface ProjectData {
  id: string
  title: string
  year: string
  category: string       // card kicker (red, above headline)
  image: string          // card photo + modal photo
  tagline?: string       // modal deck line (italic, under masthead title)
  description: string    // modal article body text
  tech: string[]         // modal tech list (bullet-separated)
  status?: string        // unused in UI currently (was in "The Dispatch" box, now removed)
  priority?: string      // unused in UI currently
  liveUrl?: string       // renders "Live Site" CTA if present
  sourceUrl?: string     // renders "Source Code" CTA if present
  screenshots?: string[] // optional extra gallery images in CardView left col
}
```

**Filled:**
1. `focusforge` — "Focus Forge", Electron desktop app, `sourceUrl: 'https://github.com/vijitkohli/uni-agent'`, `liveUrl: '#'` (placeholder, no real deployed URL — Electron app).
2. `presto-frontend` — "Presto", React slides.com clone, no liveUrl/sourceUrl.

**Stubs** (`project-three`, `project-four`) — fake data, `picsum.photos` images, `liveUrl`/`sourceUrl` are `'#'`. **Waiting on real data from user.**

### Grid — `src/components/ProjectGrid.tsx`

- `selectedProject` state (`isModalOpen` is **derived** — don't split into two states).
- 2-column grid: `grid-cols-2 auto-rows-[calc(40.5vh-1.5rem)] gap-4 p-6`, capped at `max-w-[81%]`, centered. **`w-full` on the grid is load-bearing** — cards have no intrinsic width, removing it collapses the grid.
- Scroll-lock + Escape-to-close in `useEffect`. Modal via `createPortal(<CardView/>, document.body)`.

### Card — `src/components/ProjectCard.tsx`

Newspaper clipping aesthetic. No tilt/rotation. Structure:
1. **Inline SVG filter** per card (`id="rough-{project.id}"`) — `feTurbulence` + `feDisplacementMap` at `scale=8` for torn-paper edge wobble.
2. **Bg layer** (`absolute inset-0 z-0`): `--color-paper` fill + the rough SVG filter + inset box-shadow. Filter applied here only — content stays crisp.
3. **Grain overlay** (`paper-grain absolute inset-0 z-0`).
4. **Content** (`relative z-10 flex h-full flex-col p-5`):
   - **Kicker row**: `project.category` in red serif 15px, tracking `0.12em`. No year. Border-bottom rule in ink-warm.
   - **Headline**: `project.title`, Chinese Rocks 32px, ink-warm.
   - **Photo block**: `halftone` class, border in ink-warm. Image default filter: `grayscale(1) sepia(0.4) contrast(1.15) brightness(0.92) saturate(0.2)`. Hover filter (onMouseEnter/Leave on `<img>`): `grayscale(0.3) sepia(0.25) contrast(1.1) brightness(0.95) saturate(0.6)`.
   - **Caption**: centered, 10px, italic, uppercase, `{project.tagline ?? project.category}`, no "Fig." prefix.

### Modal — `src/components/CardView.tsx`

Broadsheet front-page aesthetic. `fixed inset-0 z-100`, `animate-fade-in`, click backdrop to close, `stopPropagation` on inner panel.

**Panel**: `max-h-[88vh] max-w-7xl`, `backgroundColor: --color-paper`, large drop shadow. No SVG filter, no torn-paper effect — plain bg only.

**Masthead** (`border-b-4` in ink-warm):
- Close button: absolute top-right, SVG cross icon (ink-warm lines + ink-soft rect border).
- `project.title` in Chinese Rocks 52px, centered, all-caps, ink-warm.
- `project.tagline` as italic serif deck line below (if present).

**Body** — two-column flex:

**Left col** (`flex flex-col flex-[1.2] p-8`, border-right in ink-warm):
- Ink-printed photo: `halftone` class, border, `mb-6`, grayscale+sepia filter, inset vignette shadow. No "Confidential" banner. No caption text.
- Optional screenshots grid (2-col, if `project.screenshots` present).
- **Links block** (`mt-auto grid grid-cols-2 gap-3 pt-6`): two equal-width bordered cells, `min-h-18`, centered content with icon + label.
  - Left cell: Live Site (globe icon, rdr-red border, hover fills red).
  - Right cell: Source Code (GitHub octocat icon, ink-warm border, hover fills ink-warm).
  - Each conditionally rendered — only shows if `liveUrl`/`sourceUrl` present.

**Right col** (`flex flex-col flex-1 p-8`):
- **Kicker**: "Technical Briefing", rdr-red, serif, 18px, tracking `0.15em`.
- **Article body**: `drop-cap` class, serif, 19px, ink-warm, justified.
- **Tech list** (`mt-auto min-h-18 border-2 p-5`, ink-warm border): tech items separated by `•` bullets (ink-soft color), centered, 14px uppercase serif. No individual chip borders.

Both bottom blocks (`mt-auto`) are pinned to the bottom of their flex columns so link box and tech box align horizontally. Both use `min-h-18` for consistent height.

## Assets — `public/`

- `rdr2_bg_upscaled.jpg` — main background image, right 80% of screen.
- `menu_paint_stroke_bordered.png` — sidebar texture overlay. Many iterations of processing — **don't regenerate from scratch**.
- `border-stroke-seam.png` — diagonal seam stroke, tinted rdr-red, binary alpha, vertical gradient (dark top → bright bottom calibrated to `rotate(-6deg)` — if rotation changes, gradient direction may need re-flipping).
- `sidebar_holes.png` — sparse dark speckle, color `#020002`, currently at 25% of original density.
- `border-stroke.png`, `border-stroke-red.png`, `menu_paint_stroke.png`, etc. — intermediate files, not all live in components. Check `GameMenu.tsx` before deleting any.
- `fonts/chinese_rocks/` (Regular) and `fonts/Chinese Rocks Bold/` (Bold) — both wired in `index.css`.

## Things to NOT do without explicit re-confirmation
- Don't re-flip sidebar clip-path or seam gradient direction.
- Don't reset `paddingLeft` to 0 on active nav items.
- Don't bump gradient/overlay opacities back up.
- Don't split `isModalOpen` back into its own `useState`.
- Don't add a `tailwind.config.js`.
- Don't apply the SVG rough/displacement filter to text or content layers — only ever to the background div.
- Don't add back "The Dispatch" status/priority box, "Confidential" banner, or photo caption text — all intentionally removed.

## Pending / next steps
1. Real data for `project-three` and `project-four` stubs.
2. Real `image` URLs for all 4 projects (currently all `picsum.photos` placeholders).
3. Real `liveUrl` for Focus Forge if/when one exists (currently `'#'` placeholder).
4. `sourceUrl` for Presto if the repo is public.
5. CERTIFICATIONS/BLOGS/ABOUT tabs have no real content yet.
