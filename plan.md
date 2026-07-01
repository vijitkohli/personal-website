# Plan — Rustic 1900s Newspaper-Poster Redesign for Project Cards & Project View

## Goal
Replace the current "classified military dossier" look of `ProjectCard` (grid tile) and `CardView` (modal) with a **rustic, early-1900s newspaper / wanted-poster aesthetic**: aged paper, slab-serif headlines, ink-printed grayscale photos, column rules, and **rough torn/deckled edges**. The wanted-poster + frontier-newspaper motif is native to Red Dead Redemption 2, so this pulls the projects section into the same world as the sidebar instead of clashing with it.

This redesign touches **presentation only** — no changes to `ProjectData`, `ProjectGrid` state logic (`selectedProject` / derived `isModalOpen`), the portal, or scroll-lock. The data shape and component props stay identical.

---

## Design language

### Palette (new tokens in `src/index.css` `@theme`)
The site is dark; the cards become **light aged paper** that pops against the dark photo background. Add new tokens — do **not** repurpose existing `rdr-*` tokens (the sidebar depends on them):

| Token | Hex | Use |
|-------|-----|-----|
| `--color-paper` | `#E6DABE` | base aged-cream paper |
| `--color-paper-dark` | `#C8B690` | shadowed paper / sepia gutter, photo mat |
| `--color-paper-edge` | `#B8A47C` | torn-edge shadow tint |
| `--color-ink` | `#1C1610` | warm near-black newspaper ink (body text) |
| `--color-ink-soft` | `#4A4034` | faded ink (captions, datelines, secondary) |
| `--color-stamp` | reuse `--color-rdr-red` `#B90303` | red spot color: stamps, masthead rule, "FEATURED" |

(Existing `rdr-*` tokens remain untouched and keep working for the sidebar.)

### Typography
- **Headlines / masthead:** keep `Chinese Rocks` (existing display face — reads as western wood-type, perfect for poster headlines). Use it large, all-caps, tight tracking.
- **Body / article text:** newspapers need a **serif** body. Add a `--font-serif` token with a system serif stack first — `Georgia, 'Times New Roman', serif` — so we ship with **zero new font assets**. (Optional follow-up: drop in a real slab-serif `.woff2` like Zilla Slab / Roboto Slab later; the token swap is one line.)
- Use mixed sizes, **small-caps** for kickers/labels, and a **drop cap** on the article body in `CardView`.

### Texture & ink treatment (all pure CSS, no new image assets required)
1. **Rough/deckled edges** — SVG displacement filter. Define once in `index.css` (or a tiny inline `<svg>` in the component), apply only to a **background paper layer**, never the text layer:
   ```
   <filter id="rough-paper">
     <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" result="n"/>
     <feDisplacementMap in="SourceGraphic" in2="n" scale="9"/>
   </filter>
   ```
   The paper sits on an absolutely-positioned `::before`/sibling div with `filter: url(#rough-paper)`; content (`relative z-10`) stays crisp. This wobbles the rectangle edge into a torn look without distorting text. Tune `scale` (6–12) for subtlety vs. raggedness.
2. **Paper grain** — faint `feTurbulence` noise SVG data-URI as a low-opacity (`~0.12`) `mix-blend-mode: multiply` overlay on the paper (reuse the technique from the earlier weathered-bg experiment, much lower opacity).
3. **Ink-printed photos** — project `image` rendered grayscale+sepia: `filter: grayscale(1) sepia(0.35) contrast(1.15) brightness(0.95)`, plus a **halftone dot overlay** (`repeating radial-gradient` of tiny dots, `mix-blend-mode: multiply`, `opacity ~0.15`) to fake newsprint dot-screen. Wrap in a thick paper "mat" border with a caption strip underneath.
4. **Aged tint / vignette** — subtle inner box-shadow (`inset`) in `paper-edge` tone so edges look darkened/handled.
5. **Pinned-clipping feel** — each grid card gets a small deterministic rotation (`-1.5deg … +1.5deg`, derived from index so it's stable across renders) and straightens to `0` on hover.

---

## Component-by-component changes

### 1. `src/index.css`
- Add the new `--color-paper*`, `--color-ink*`, `--font-serif` tokens under `@theme`.
- Add the `#rough-paper` SVG filter (either an injected hidden `<svg>` in `App`/`GameMenu` or a CSS `filter` referencing an inline data-URI — prefer a single hidden `<svg defs>` mounted once).
- Add helper utilities: `.paper-rough` (applies the displacement filter + paper bg + grain), `.halftone` (dot overlay), `.deckle-shadow` (inset edge shadow), `.drop-cap` (first-letter styling). Keep them in the existing "custom CSS utilities" section alongside `.custom-scrollbar` / `.animate-fade-in`.

### 2. `src/components/ProjectCard.tsx` — "newspaper clipping"
Restructure the tile from *full-bleed photo with text overlay* → *paper clipping with a printed photo block*:
- **Layer 0 (bg):** `paper-rough` layer — aged paper + torn edges + grain. Absolutely positioned, `filter: url(#rough-paper)`, `z-0`.
- **Layer 1 (content, `relative z-10`), top-to-bottom:**
  - **Kicker row:** category in red small-caps on the left, `year` as a dateline on the right, separated from the headline by a thin `ink` rule (`border-b`).
  - **Headline:** `title`, big `Chinese Rocks`, `ink` color, tight leading — the main draw.
  - **Photo block:** the `image` as an ink-printed halftone photo inside a `paper-dark` mat with a 1px ink keyline; a thin caption strip below it ("FIG. 01 — {category}" or the tagline).
  - Optional small red **"FEATURED" / wax-stamp** corner mark for the two filled projects (could gate on a new optional `featured?` flag later — for now skip or apply to all).
- **Hover ("freshly printed / pick up the clipping")** — reinterpret the existing wake-up effect in newsprint terms, keep it **snappy (200–300ms, matching the durations we just tuned)**:
  - card straightens (`rotate → 0`) and lifts (`-translate-y-1` + a soft drop shadow as if peeled off the board);
  - photo gains contrast / loses a touch of sepia (un-fades, "fresh ink");
  - red keyline/accent strengthens.
  - Drop the old `grayscale→color blur` mechanic; newsprint stays monochrome by design.
- Keep `onClick={() => onClick(project)}`, `cursor-pointer`, and `group` for hover.

### 3. `src/components/CardView.tsx` — "front-page broadsheet"
Re-skin the modal as a single newspaper front page on torn paper instead of the red-header dossier:
- **Backdrop:** keep `animate-fade-in`, `fixed inset-0 z-[100]`, click-to-close, `stopPropagation` on the inner panel — **behavior unchanged**. Darken/blur backdrop stays.
- **Panel:** swap dark `bg-rdr-dark` + `border-rdr-red` for the `paper-rough` panel (aged paper, torn edges via `#rough-paper`, grain, `deckle-shadow`). Keep `max-h-[85vh] max-w-7xl`, internal scroll, `custom-scrollbar`.
- **Masthead (replaces red header bar):**
  - Tiny top rule: `EST. 1899 · VOL. I · NO. {index} · PRICE 5¢` style dateline in `ink-soft` small-caps, with a double horizontal rule (thick+thin) under it.
  - Center masthead: `project.title` in huge `Chinese Rocks`, all-caps — the paper's name.
  - Sub-headline: `tagline ?? title` as a serif italic deck line.
  - **Close** becomes `[ DISMISS ]` (or an ✕ wax stamp) in `ink`, top-right, hover → red. Keep `onClick={onClose}`.
- **Body — multi-column broadsheet** (keep the existing two-region flex, restyle):
  - **Lead column(s):** `description` as serif article text with a **drop cap** on the first letter, `column-rule` divider between columns, justified text. Tech list reimagined as an inline **"SET IN:" / index line** in small-caps, or a boxed "THE TOOLS" classified panel.
  - **Photo:** the `image` as a large ink-printed halftone "FIGURE" with a caption (`"PICTURED: {title}"`), paper mat, keyline. `screenshots` become a row of smaller captioned cuts ("PLATES").
  - **Sidebar facts box** (replaces "Deployment Specs"): a ruled box titled **"THE DISPATCH"** listing `Status` and `Priority` (same fallbacks: `'Active Operation'` / `'High Stakes'`) as `ink` small-caps rows.
  - **CTAs** (`liveUrl` / `sourceUrl`, still conditional): restyle as old-press buttons — `liveUrl` → **"VISIT THE EXHIBIT →"**, `sourceUrl` → **"READ THE LEDGER"** — bordered ink boxes, hover inverts to ink-on-cream or red. Same `target="_blank" rel="noreferrer"`, same conditional rendering.
- All copy keywords (Confidential / Project File / Technical Briefing / Deployment Specs / Launch Project / View Source) are **rewritten into period press vocabulary** as above.

### 4. `src/components/ProjectGrid.tsx`
- **No logic changes.** Optionally tweak the grid framing so cards read as clippings pinned to the dark board: keep `auto-rows-[calc(37.5vh-1.5rem)]`, `grid-cols-2`, `w-full`, `max-w-[75%]`, `m-auto` (the `w-full` is load-bearing — documented in PROJECT_SUMMARY). Maybe bump `gap` slightly so rotated cards don't overlap.

---

## Assets
**None required** for v1 — all texture (paper grain, halftone, torn edges) is CSS/SVG. If we later want richer realism, optional additions: a real torn-paper PNG mask, a coffee-stain/foxing PNG overlay, and a slab-serif `.woff2`. These are nice-to-haves, not blockers.

---

## Risks / watch-outs
- **`filter: url(#rough-paper)` on text** → wobbles letters. Mitigation: apply the displacement filter **only to the background paper layer**, keep content on a separate crisp `relative z-10` layer.
- **Drop shadow + `overflow-hidden`** on the panel can clip the torn edge. Mitigation: let the torn-edge layer extend slightly (`inset: -2px`) inside the clip, or move `overflow` to an inner scroll container so the deckled border isn't cropped.
- **Light cards over the dark right-side photo bg** — verify contrast/legibility; the paper should sit on the dark frontier photo nicely, but check the seam where sidebar meets content.
- **Performance:** SVG displacement filters are GPU-cheap at this scale (a handful of elements) but avoid animating `baseFrequency`/`scale`. Animate only `transform`/`opacity`/`box-shadow` on hover.
- Respect PROJECT_SUMMARY "do not do" list — none of this re-flips the sidebar clip-path/seam, resets nav `paddingLeft`, splits `isModalOpen`, bumps the tuned overlay opacities, or adds a `tailwind.config.js`. New theme tokens go in `@theme` (the sanctioned config location).

---

## Suggested build order
1. `index.css` — add tokens, `#rough-paper` filter, helper utilities (`.paper-rough`, `.halftone`, `.deckle-shadow`, `.drop-cap`), `--font-serif`. Mount the hidden `<svg defs>` once.
2. `ProjectCard.tsx` — rebuild as newspaper clipping; verify hover stays snappy and rotations are stable.
3. `CardView.tsx` — rebuild as front-page broadsheet; verify scroll, close, CTAs, conditional rendering.
4. (Optional) `ProjectGrid.tsx` — gap/framing tweak only.
5. `tsc -b` typecheck + visual pass on Retina; tune `scale`, grain/halftone opacity, sepia amount, rotation range.

---

## Open questions for the user
1. **Masthead text** — use each project's own `title` as the paper name (per-project front pages), or one fixed masthead (e.g. "THE KOHLI GAZETTE") with the project title as the lead headline beneath it?
2. **Photos** — commit to fully monochrome/sepia newsprint (most authentic), or keep a hint of color on hover?
3. **Real slab-serif font** now, or ship with the Georgia/Times system stack and swap later?
4. **`featured` stamp** — want a red "FEATURED"/wax stamp on the two real projects (needs a new optional `featured?` field), or keep all cards uniform?
