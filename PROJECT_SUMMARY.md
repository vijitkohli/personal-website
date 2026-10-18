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
- `--font-serif` = `Georgia, 'Times New Roman', serif` — article body, decks, folios. Front-page serif is `font-normal` so it isn't the site's default bold.

### Custom CSS utilities
- `.animate-fade-in` — keyframe fade for modal
- `.custom-scrollbar` — webkit scrollbar styling for CardView panels
- `.paper-grain::after` — SVG fractalNoise noise overlay (opacity 0.10, mix-blend-mode multiply) for aged paper texture on cards
- `.halftone::before` — radial-gradient dot screen (opacity 0.12, mix-blend-mode multiply) for newsprint photo effect
- `.drop-cap::first-letter` — Chinese Rocks font, 3.5em, float left, rdr-red color — used on article body in CardView
- `.story` — reset for each front-page story button. Focus ring is ink-warm, inset. Hover/focus turns that story's `h1`/`h2` to `rdr-cream`.
- `.plate` — resting grayscale+sepia on front-page photos. Hover and `:focus-visible` on `.story` ease the filter back toward color. No `onMouseEnter` handlers.
- `.issue ::selection` — red background, cream text.

## Layout — `src/components/GameMenu.tsx`

Root component, rendered by `App.tsx`. Two-pane layout:

- **Background image**: `rdr2_bg_upscaled.jpg` in a `pointer-events-none absolute` div covering right 80% of screen (`w-[80%] right-0 z-0`), `bg-cover bg-center`. Constrained to right 80% so `bg-cover` doesn't over-zoom on Retina — sidebar covers the left edge naturally.
- **Left sidebar** (`<aside>`, ~28% width, `min-w-65`): angled via `clip-path: polygon(0 0, 75% 0, 100% 100%, 0 100%)` (narrow top, wide bottom — **don't re-flip**). Background is a `135deg` gradient (dark top-left → bright red bottom-right, deliberately subtle alpha — **don't touch opacities**).
  - 2 decorative absolute-positioned overlay layers (z-0): rotated `menu_paint_stroke_bordered.png` texture + `sidebar_holes.png` sparse dark speckle.
  - A **seam element** (sibling of `<aside>`, not inside it) renders `border-stroke-seam.png` along the diagonal edge, rotated to match the slant.
- **Nav items**: `PROJECTS`, `ABOUT` — shared `NavItem` button component. Plus `LINKEDIN`/`GITHUB` external links below. CERTIFICATIONS and BLOGS were removed at the user's request.
  - Each item has its own `paddingLeft` (PROJECTS 0, ABOUT 5, LINKEDIN 10, GITHUB 15) for jagged left-indent. **Do not reset paddingLeft on active items** — reverted once already.
  - Active: `text-rdr-cream`. Inactive: `text-rdr-dark`. Hover: `text-rdr-cream/75`.
  - No sub-dropdown. Clicking PROJECTS just sets `activeTab = 'PROJECTS'`.
- **Content window** (`<main>`, `relative z-10 flex-1 overflow-hidden`): renders `<ProjectGrid />` for PROJECTS and `<About />` for ABOUT. **No bg on `<main>`** — background image shows through.
- **Why the menu covers the paper:** the aside's flex box is the full `28%` even though the clip only paints a diagonal (75% of that box at the top, 100% at the bottom). `<main>` therefore starts at the right edge of the unclipped box. The seam is a sibling at `z-20` (`left: 25.55%`, `width: 20vw`, `translateX(-50%) rotate(-6deg)`, stroke bitmap `180px` wide). Main is only `z-10`, and the sheet's left padding is `12px`. The stroke paints across the paper's left edge. Top of the screen shows a wedge of landscape inside the clipped-away part of the aside; bottom of the screen has the seam and the wide end of the red panel sitting on the type. That join is the polish job. Do not fix it by raising the paper above the seam.

## Projects — current front page

The 2×2 card grid and `ProjectCard.tsx` are gone. PROJECTS renders one newspaper that fills `<main>`.

### Files

- `src/components/ProjectGrid.tsx` — `selectedProject` state. `isModalOpen` is **derived** (`selectedProject !== null`). Do not split it into its own `useState`. Scroll-lock + Escape. On open, stores the clicked `<button>` in `triggerRef` and restores focus to it after close. While open, the sheet wrapper is `inert`. Modal via `createPortal(<CardView/>, document.body)`.
- `src/components/FrontPage.tsx` — the sheet. Four stories, hardcoded by id: `focusforge` lead, `presto-frontend` brief, `e2ee-chat` picture, `climate-intelligence` listings. A missing id renders nothing.
- `src/components/CardView.tsx` — the article. Unchanged masthead. See Modal below.

### Sheet — `FrontPage.tsx`

One paper, torn once. Filter `id="rough-issue"` (`baseFrequency 0.012`, `seed 4`, `scale 12`) sits only on the background div, with `box-shadow: 8px 14px 32px rgba(0,0,0,0.5)`. Grain is the sibling `.paper-grain` layer. Content is `z-10` and is not filtered.

Outer scroller: `px-3 pt-3`, bottom padding respects the safe area. The sheet is a flex child (`min-h-full flex-1`) so the grid fills the pane. `@container` on `.issue`. At `@[42rem]` (the pane, not the viewport) the grid is `1.62fr 1fr` columns and `1fr 1.08fr` rows. Narrower than that, the four stories stack in the same order and the pane scrolls. Do not switch this to the viewport `mobile:` breakpoint; the sidebar already eats 28%.

Each story is a `<button class="story">`. Accessible name is `Open {title}, {category}`. Images are `alt=""`. Headlines are Chinese Rocks, uppercase. Decks, ledes, and folios are Georgia, normal weight, sentence case. Folio is category on the left and year on the right, under a hairline. No red label above a headline.

| Role | Id | What it is now |
|---|---|---|
| Lead | `focusforge` | `h1` across the cell, short red rule + hairline (max 14rem), two paragraphs of `description` (`line-clamp-8`), pull quote of `tagline` in the right column. Folio pinned to the bottom. A local image (`src` starts with `/`) replaces the pull quote. The picsum URL does not. |
| Brief | `presto-frontend` | `h2`, italic tagline, then the landing screenshot as a `flex-1` plate, `object-cover` centered. |
| Picture | `e2ee-chat` | Image bleeds to the cell (`object-cover object-top`). Title and folio sit on a solid paper band at the bottom. |
| Listings | `climate-intelligence` | Image is a top strip (`h-[42%]` at the wide breakpoint, `object-[center_36%]`). Title, a rule, italic tagline, clamped first paragraph, folio. |

Plates use `.halftone` plus `.plate`.

### Data — `src/data/projects.ts`

```ts
interface ProjectData {
  id: string
  title: string
  year: string
  category: string       // folio line, not a label above the headline
  image: string          // front-page plate + modal photo (unless modalImage set)
  modalImage?: string    // modal photo override
  tagline?: string       // pull quote on the lead; deck under other headlines; modal deck
  description: string    // modal article; lead uses the first two paragraphs
  tech: string[]         // modal tech list (bullet-separated)
  status?: string        // unused in UI (was in "The Dispatch" box, now removed)
  priority?: string      // unused in UI
  liveUrl?: string       // "Live Site" only when the value is http(s)
  sourceUrl?: string     // "Source Code" only when the value is http(s)
  screenshots?: string[] // optional extra gallery images in CardView left col
}
```

`#` is not a link. `CardView` drops it. Front page treats an image as real only when `image` starts with `/`.

1. `focusforge` — "Focus Forge", 2026, Electron. `image` is still `picsum.photos`, so the lead has no plate. `sourceUrl` is the GitHub repo. `liveUrl` is `#`.
2. `presto-frontend` — "Presto", 2026. `image` `/presto_landing_page.png`, `modalImage` `/presto_slide_deck.png`. Live: `https://presto-frontend-flame.vercel.app/dashboard`. Source: `https://github.com/vijitkohli/presto-frontend`.
3. `e2ee-chat` — "E2EE Chat Platform", 2024. `image` `/E2EE_main.png` (a marketing page, not a terminal). `sourceUrl` is `#`. No `liveUrl`.
4. `climate-intelligence` — "Artemis IQ", 2024. `image` `/artemis_landing.png`, `modalImage` `/artemis_result.png`. Both URLs are `#`.

### Modal — `src/components/CardView.tsx`

Broadsheet article. `fixed inset-0 z-100`, `animate-fade-in`, click backdrop to close, `stopPropagation` on the panel.

**Panel**: `role="dialog"`, `aria-modal="true"`, labelled by the masthead `h2`. `max-h-[88vh] max-w-7xl`, paper background, offset shadow `0 18px 48px rgba(0,0,0,0.55)`. No torn-paper filter. On open, focus moves to Close. Tab cycles inside the panel. Escape is handled in `ProjectGrid`.

**Masthead** (`border-b-4` in ink-warm):
- Close: `h-11 w-11` hit area, top-right, two ink-warm strokes, no box around the icon. Focus ring in ink-warm.
- `project.title` in Chinese Rocks 52px, centered, all-caps, ink-warm. 34px on the mobile breakpoint.
- `project.tagline` as italic serif deck, quoted, under the title.

**Left col**: photo (`modalImage ?? image`) in a 3px ink frame, optional screenshots, then a `flex` row of only the real links. Live Site is a filled red control with cream type. Source Code is an ink outline that fills ink-warm on hover. One real link grows to the row width. Zero real links omits the row. Focus Forge therefore shows Source Code only. Presto shows both.

**Right col**: kicker is still the literal string "Technical Briefing" (red, 18px). Article is `drop-cap`, Georgia, 19px, ink-warm, `whitespace-pre-line`. Tech list is one bordered box, items separated by `•`.

Both bottom blocks use `mt-auto` and `min-h-18`. The masthead itself was left alone on purpose.

## Assets — `public/`

- `rdr2_bg_upscaled.jpg` — main background image, right 80% of screen.
- `menu_paint_stroke_bordered.png` — sidebar texture overlay. Many iterations of processing — **don't regenerate from scratch**.
- `border-stroke-seam.png` — diagonal seam stroke, tinted rdr-red, binary alpha, vertical gradient (dark top → bright bottom calibrated to `rotate(-6deg)` — if rotation changes, gradient direction may need re-flipping).
- `sidebar_holes.png` — sparse dark speckle, color `#020002`, currently at 25% of original density.
- `border-stroke.png`, `border-stroke-red.png`, `menu_paint_stroke.png`, etc. — intermediate files, not all live in components. Check `GameMenu.tsx` before deleting any.
- `fonts/chinese_rocks/` (Regular) and `fonts/Chinese Rocks Bold/` (Bold) — both wired in `index.css`.

## Things to NOT do without explicit re-confirmation
- Don't re-flip sidebar clip-path or seam gradient direction. Don't regenerate the seam or the paint texture.
- Don't reset `paddingLeft` to 0 on active nav items.
- Don't bump gradient/overlay opacities back up.
- Don't split `isModalOpen` back into its own `useState`.
- Don't add a `tailwind.config.js`.
- Don't apply the SVG rough/displacement filter to text or content layers — only ever to the background div.
- Don't add back "The Dispatch" status/priority box, "Confidential" banner, or a "Fig." caption.
- Don't put a red category label back above a headline.
- Don't return to four equal cards. The page is one sheet.
- Don't raise the newspaper's z-index over the seam to hide the overlap. The sheet moves; the seam stays.
- Don't put `clip-path` on `.issue` or on content layers. Only the paper layer inside `.issue-paper` is clipped.

## Recent Progress — Polish, Layout & Impeccable Pass

The following refinements from the critique and previous roadmap have been implemented and verified (`npm run build` passes):

1. **Seam join (second pass — replaces the old `.issue` clip)**:
   - The old `polygon(3rem 0, …, 0.5rem 100%)` clip on `.issue` was removed: it cut "FOCUS FORGE" and the lede's first letters, ran down the whole mobile stack, and slanted the wrong way (the -6° seam only enters the sheet in the **lower** half).
   - `index.css` now derives the tear from the seam's own numbers: `--tear-top` / `--tear-bottom` on `.issue` (seam centre 25.55vw, tan 6° = 0.1051, stroke reaches ~32px right of centre, `--seam-gap` 0.875rem). Both are 0 under the mobile media query. **If the seam's `left`, rotation, or `180px` size in `GameMenu.tsx` changes, update these formulas.**
   - `.issue-paper` (wrapper) carries `filter: url(#rough-issue) drop-shadow(…)`; its child (paper colour + `.paper-grain`) carries the clip, only at the `@[42rem]` container. The clip happens before the displacement, so the diagonal is torn too, and the shadow follows the torn outline. Content is never clipped.
   - The grid's left padding is `calc(var(--tear-inset) - 1rem)` (`--tear-inset` = tear at the bottom + 0.75rem), so the lead and the E2EE plate share one left edge that clears the tear. Scroller is `px-3` again.
2. **Section cropping & collision fixes**:
   - **Presto (`Brief`)**: Image object position changed from `object-cover object-center` to `object-cover object-top` to display the landing page wordmark rather than an empty cream canvas.
   - **Artemis IQ (`Listings`)**: Removed the mid-sentence clamped description block; cleanly preserved the italic tagline ("Find your perfect country, live") and folio line.
   - **E2EE Chat (`Picture`)**: plate is `object-[left_top]` so the screenshot's left-aligned headline survives narrow cells. Band is plain `px-4` (the cell inset now clears the tear).
   - **Lead lede**: no more `line-clamp-8` + `whitespace-pre-line` (Chrome put a stray "…" mid-text). `paragraphs(description, 4)` renders real `<p>`s; paragraphs 3–4 only show at the wide container. The column is `overflow-hidden` with the `column-run` utility (bottom mask fade), so tall monitors fill the column instead of leaving a gap above the folio. Lede size is `clamp(15px, 0.6rem + 0.55cqi, 18px)`.
   - **Sidebar type**: desktop nav is `clamp(22px, 3.6vw - 9px, 54px)`, name is `clamp(18px, 2.6vw - 5px, 36px)`. Calibrated so CERTIFICATIONS clears the seam at 860 / 1100 / 1440 (sidebar hits `min-w-65` below ~929px while the seam keeps tracking vw). Paddings unchanged.
   - **Column & row rules**: Margins added (`@[42rem]:my-3 @[42rem]:ml-4`, etc.) so rules stop inside the paper boundaries instead of bleeding into the displacement filter's edge wobble.
3. **CardView Contrast & A11y**:
   - Changed modal "Technical Briefing" kicker from `var(--color-rdr-red)` (`#B90303`, failing contrast 2.49:1 on `#1E1C19`) to `var(--color-ink-warm)` (`#C8BFA8`, passing WCAG AA at 9.29:1).
4. **Impeccable & Product Foundation**:
   - `PRODUCT.md` created with confirmed product truth (audience: recruiters evaluating SWE candidacy; differentiator: RDR2 broadsheet format + technical depth; principles & constraints).
   - `.impeccable/config.json` configured with `"buildPath": "comp"`.

---

## Next agent — instructions & remaining roadmap

Read `PROJECT_SUMMARY.md`, `PRODUCT.md`, `GameMenu.tsx` (aside, seam), and `FrontPage.tsx` (sheet) before editing.

### 0. Weathered sheet (latest pass, user asked for less square + see-through)
- `#rough-issue` now tears **and** frays: displacement, then a blurred alpha (σ36) mixed with grit noise and run through a table, used as an `in` mask. Edges dissolve into the landscape over ~40px instead of ending on a line. The drop-shadow was removed (it read as a dark box under translucent paper).
- `.issue-paper { opacity: 0.8 }`: the paper is see-through, while content stays opaque for legibility. Opacity sits on the wrapper because the fray mask is calibrated for alpha = 1.
- `#rough-plate` (σ7, fine grit) frays every `.issue .halftone` plate; `.plate` resting brightness is 0.72.
- Content pulled in clear of the fray: `--tear-inset` = `max(2rem, tear-bottom + 1.75rem)`, top cells `mt-6`, right cells `mr-8`, bottom cells `mb-7`.
- E2EE `Picture` no longer overlays an opaque band on the photo. It's a flex column: plate `flex-1`, then title/folio on the paper.

### 1. Seam join — done
- Verified with Playwright screenshots at 1920×1080, 1440×900, 1100×800, 860×900 (stacked desktop) and 390×844. No type sits under the stroke; the landscape gap is a wedge at the top tapering to ~14px parallel to the seam from mid-height down.
- Not checked: Safari / Firefox rendering of `url()` + `drop-shadow` filter chains on HTML elements.

### 2. Lead vertical rhythm & assets
- **Focus Forge local screenshot**: Focus Forge currently uses `picsum.photos` as placeholder, so the Lead renders the pull quote instead of a photo. When a real screenshot is added under `public/` (path starting with `/`), FrontPage will automatically switch to displaying the plate.

### 3. About tab — done
- `src/components/Sheet.tsx` owns the scroller, `.issue`, both SVG filters and the paper layer. `FrontPage` and `About` both render inside it. Keep the filters there: CSS `url(#rough-issue)` / `url(#rough-plate)` need them in the DOM.
- `src/components/About.tsx`: name headline + red rule (same as the lead), italic deck, three short first-person paragraphs, then a right column of Education / Toolkit / Outside class and Email / LinkedIn / GitHub links. Every fact is from `Vijit_Kohli_Resume.pdf` (Oct 2026). The phone number was left off on purpose.
- Tab title in `index.html` still says "Penultimate Year"; the resume says final-year.

### 4. Git & Deploy status
- Current uncommitted working tree changes:
  - Modified: `src/components/CardView.tsx`, `src/components/FrontPage.tsx`, `src/components/GameMenu.tsx`, `src/index.css`, `PROJECT_SUMMARY.md`
  - Untracked: `PRODUCT.md`, `.impeccable/`
- Build verification: `npm run build` (`tsc -b && vite build`) must pass before pushing to `main` (Cloudflare Pages auto-deploys on push).
- Review git diff before committing.
