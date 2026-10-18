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
- **Nav items**: `PROJECTS`, `CERTIFICATIONS`, `BLOGS`, `ABOUT` — shared `NavItem` button component. Plus `LINKEDIN`/`GITHUB` external links below.
  - Each item has its own `paddingLeft` (0, 5, 10, 15px steps) for jagged left-indent. **Do not reset paddingLeft on active items** — reverted once already.
  - Active: `text-rdr-cream`. Inactive: `text-rdr-dark`. Hover: `text-rdr-cream/75`.
  - No sub-dropdown. Clicking PROJECTS just sets `activeTab = 'PROJECTS'`.
- **Content window** (`<main>`, `relative z-10 flex-1 overflow-hidden`): renders `<ProjectGrid />` for PROJECTS tab, placeholder text for others. **No bg on `<main>`** — background image shows through.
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

## Next agent — refine this newspaper

The structure is accepted. The join is not. It should look like one printed sheet tucked against the painted seam, with the landscape as a thin even margin, and no type or plate crossing either the tear or the menu.

Read `GameMenu.tsx` (aside, seam) and `FrontPage.tsx` (sheet) together before editing. Check a wide desktop and a window near 1100px, where `min-w-65` makes the sidebar a larger share of the screen. Also check the stacked pane under `@[42rem]`.

### 1. Get the menu off the paper

The overlap is the seam, not a random z-index bug. See "Why the menu covers the paper" above.

- Keep the clip-path, the seam asset, its `-6deg` rotation, and its gradient.
- Inset the sheet so the torn left edge, including `scale 12` displacement and the filter's `-3%` region, clears the seam's painted pixels for the full height.
- A single left padding will not do this. The sidebar is narrow at the top and full width at the bottom, so a constant gutter leaves a hole at the top or still covers the E2EE band at the bottom. The sheet's left edge needs to follow that same diagonal (a clip, a skew on the margin, or equivalent), with the type inset again inside the tear.
- After the move, a sliver of `rdr2_bg_upscaled.jpg` should show between the seam and the tear from top to bottom. The stroke should sit in that gutter, not across "FOCUS FORGE" or the picture band.
- The rectangular `box-shadow` on the filtered paper reads as a second box under the seam. Keep a shadow only if it follows the tear. A hard offset rectangle goes.

### 2. Stop the sections colliding with the tear and each other

- Column rules currently run to the edge of the grid and disappear into the displacement. Stop them inside a margin so each rule meets paper, not the wobble.
- The picture band (E2EE title + folio) is the usual victim at the bottom-left. Give it padding past the tear and past the seam. The title must be fully on the paper band, not on the screenshot and not under the menu.
- The lead's left column is a short lede with a folio shoved to the bottom by `mt-auto`, so a dead gap opens under the paragraphs whenever the row is tall. The pull quote should share that column's vertical rhythm (centered in the leftover space is the current attempt; it still looks unfinished). Fill the column or shorten the row. Do not leave a floating folio.
- Presto's plate is `flex-1` + `object-cover` inside a tall cell, so the crop is mostly the landing page's empty cream, then a heavy halftone. Crop to the wordmark. The plate should not be an empty frame.
- Artemis is acceptable as a top strip plus classified lines. The paragraph still clamps mid-sentence (`line-clamp`). End on a whole sentence or drop the clamped paragraph and keep the tagline.
- Folio type is 13px ink-warm. Keep it that light color or lighter only if contrast on `#1E1C19` stays at least 4.5:1. Do not put small red type on the paper (`#B90303` on `#1E1C19` fails). Red stays a rule or a large fill.

### 3. Make the printing agree

- One tear for the whole sheet. Do not go back to a per-card filter.
- If `scale` changes, re-measure the content inset. The wobble must not eat glyphs.
- Resting photos stay halftone and sepia. The hover/focus ease toward color already lives in `.plate`. The part of the screenshot that identifies the project (Presto wordmark, E2EE headline, Artemis "perfect world") has to be recognizable in the resting state.
- Modal photos are full color. That difference is fine. The front-page crop and the modal crop should still be the same product.
- When a real Focus Forge image exists (a file under `public/`, path starting with `/`), the lead's right column becomes that plate and the pull quote leaves. Do not block the polish on that asset, and do not put the picsum mountain back.

### 4. Leave these alone unless the join forces a one-line change

- Sidebar textures, opacities, nav indent, Chinese Rocks on the menu.
- Story buttons, dialog focus trap, focus return, `inert` on the sheet, and hiding `#` links. Re-test Escape and a keyboard open after any layout shift, because the trigger has to remain the story button.
- Modal masthead (52px title, italic deck). The "Technical Briefing" kicker can change later; it is not this pass.
- CERTIFICATIONS, BLOGS, and ABOUT. They still render `[CONTENT WINDOW: …]`.

### Done when

On a wide desktop the seam and the tear are parallel, nothing from the menu paints on a headline or a plate, and the four departments still read as one issue: lead, brief, picture, listings. Narrow the window until the pane stacks and confirm the same stories scroll in that order with no `62vh` empty frames.
