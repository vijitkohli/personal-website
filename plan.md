# Plan — Mobile Responsiveness (iPhone Pro, portrait + landscape)

## Goal
Make the RDR2-themed site usable and good-looking on a standard **iPhone Pro** in **both portrait (~393×852) and landscape (~874×402)**, without regressing the existing desktop layout. Presentation/layout only — no changes to `ProjectData`, `ProjectGrid` state logic (`selectedProject` / derived `isModalOpen`), the portal, or scroll-lock behavior.

## Decisions (locked with user)
- **Mobile nav:** slim top bar (name + hamburger) → tapping opens a **full-screen angled nav overlay** reusing the RDR2 aesthetic. Sidebar is hidden on mobile.
- **Aesthetic:** **keep the angled look** (clip-path slant, paint/holes textures, red gradient) in the mobile overlay. The desktop diagonal **seam stroke is NOT reused** on mobile (its gradient is calibrated to a fixed `rotate(-6deg)` and full-screen position — see project_summary "do not re-flip seam gradient"). Overlay covers the full screen so no seam is needed.
- **Background image:** shown on mobile but **dimmed** — a dark overlay over the bg for text contrast.
- **Scope:** **portrait + landscape** for iPhone Pro. (No dedicated tablet breakpoint in this pass.)

---

## Core strategy — one breakpoint, two enforcement paths

The layout mixes **Tailwind classes** (can use responsive variants) with **inline `style={{}}`** (clip-path, seam, background images — cannot be hit by Tailwind variants). And landscape iPhone is *wider* than Tailwind's `md` (768px) but very short, so a width-only breakpoint fails. Therefore:

### 1. Single media-query definition, used in two places
Define **one** "mobile" condition and reuse the exact same string everywhere so CSS and JS never drift:

```
(max-width: 767px), (max-height: 600px) and (max-width: 950px)
```
- First clause: narrow width → phone portrait (and small windows).
- Second clause: short **and** not-huge width → phone landscape (~874×402 hits this; a wide 1440×500 desktop window does not, because of the `max-width: 950px` guard).

### 2. CSS custom variant (for pure-Tailwind components)
Add to `src/index.css` (Tailwind v4 supports `@custom-variant`; no `tailwind.config.js` — respects the "do not add a config" rule):
```css
@custom-variant mobile {
  @media (max-width: 767px), (max-height: 600px) and (max-width: 950px) {
    @slot;
  }
}
```
Then in JSX use `mobile:` like any variant, e.g. `grid-cols-2 mobile:grid-cols-1`.

### 3. JS hook `useIsMobile` (for inline-styled / conditionally-rendered parts)
`GameMenu` needs to *conditionally render* the sidebar vs. the top-bar+overlay and to swap inline styles (bg image inset, clip-path). Use `useSyncExternalStore` over `matchMedia` (React-recommended pattern for external stores — no effect flash, no stale first paint):

```ts
// src/hooks/useIsMobile.ts
import { useSyncExternalStore } from 'react'

const QUERY = '(max-width: 767px), (max-height: 600px) and (max-width: 950px)'

function subscribe(cb: () => void) {
  const mql = window.matchMedia(QUERY)
  mql.addEventListener('change', cb)
  return () => mql.removeEventListener('change', cb)
}

export function useIsMobile() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false, // CSR-only app; SSR fallback unused
  )
}
```
**Keep `QUERY` identical to the `@custom-variant` media string.** Add a comment in both files pointing at the other.

---

## File-by-file changes

### 1. `index.html`
- Add `viewport-fit=cover` to the viewport meta so `env(safe-area-inset-*)` works under the notch / Dynamic Island / home indicator:
  ```html
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  ```
  (Leave zoom enabled — no `maximum-scale`/`user-scalable=no`; that's an a11y anti-pattern.)

### 2. `src/index.css`
- Add the `@custom-variant mobile { ... }` block (above).
- Optional: a small safe-area utility or just use arbitrary values inline (`pt-[env(safe-area-inset-top)]`).
- `drop-cap`: consider a `mobile:` size reduction if the 3.5em cap crowds narrow columns (tune during build).
- No token changes needed — the dark-overlay dim uses an inline rgba layer, not a new token.

### 3. `src/components/GameMenu.tsx` — the big one
Split into desktop (unchanged) vs. mobile branches driven by `useIsMobile()`.

- **Root wrapper:** keep `relative h-screen w-screen overflow-hidden bg-rdr-dark`. On mobile switch flex direction to column so the top bar stacks above content: `flex mobile:flex-col` (or branch in JS).
- **Background image div:**
  - Desktop: unchanged (`right-0 w-[80%]`).
  - Mobile: make it full-bleed (`inset-0 w-full`) so it reads as a backdrop, **plus a dim overlay** — an extra `absolute inset-0 z-0` div with `background: rgba(2,0,2,0.6)` (tune 0.5–0.7) for contrast. Both `pointer-events-none`.
- **Desktop sidebar (`<aside>`) + seam div:** render **only when not mobile** (`{!isMobile && (...)}`). Keeps all the delicate clip-path / seam / texture code exactly as-is for desktop (no re-tuning, respects the don't-list).
- **New: mobile top bar** (rendered when `isMobile`):
  - Sticky top, full width, slim (~56px + safe-area). `pt-[env(safe-area-inset-top)]`.
  - Left: "VIJIT KOHLI" (smaller than the 36px desktop label, ~20–24px).
  - Right: hamburger button (3 lines or an icon), `aria-label="Open menu"`, `aria-expanded`.
  - Semi-transparent dark bg so bg image peeks through; thin red bottom border for RDR2 flavor.
- **New: mobile nav overlay** (rendered when `isMobile && menuOpen`), reusing the angled aesthetic:
  - `fixed inset-0 z-50`, `animate-fade-in`.
  - Panel with the **same clip-path slant + red gradient + paint/holes texture overlays** as the desktop sidebar (extract those decorative layers so both share them, or duplicate — keep it simple, duplication is fine for 2 layers). **Do not re-flip the clip-path** (keep `polygon(0 0, 75% 0, 100% 100%, 0 100%)` or a full-width-friendly variant; verify slant still looks right full-width).
  - **No seam stroke** (see decision).
  - Nav items: reuse `NavItem` but at a smaller size for 393px width (e.g. ~36–40px instead of 54px) — parametrize `NavItem` font-size via a prop or a `mobile:` class, keeping the jagged `paddingLeft` steps.
  - Include `LINKEDIN` / `GITHUB` external links (same as desktop).
  - Close on: tapping the ✕, tapping a nav item (then it also switches tab), tapping the backdrop, and `Escape`.
  - **Body scroll-lock while open** (same technique as `ProjectGrid`: set `document.body.style.overflow = 'hidden'` in an effect, restore on cleanup). Respect safe areas top/bottom.
- **State:** add `const [menuOpen, setMenuOpen] = useState(false)`. Selecting a tab sets `activeTab` **and** `setMenuOpen(false)`.
- **Auto-close guard:** if the viewport crosses back to desktop while the overlay is open, force `menuOpen = false` (effect on `isMobile`) so a rotate-to-landscape→desktop transition can't leave a stuck overlay.
- **`<main>` content window:** unchanged classes; on mobile it's full width (no sidebar sibling). Placeholder text for CERTS/BLOGS/ABOUT is `72px` — scale down on mobile (`text-[72px] mobile:text-[32px]`).

### 4. `src/components/ProjectGrid.tsx`
- Grid: `grid-cols-2 mobile:grid-cols-1`.
- Rows: desktop `auto-rows-[calc(40.5vh-1.5rem)]` is tuned for a 2×2 fill; on mobile single-column, switch to auto height with a min per card so `ProjectCard`'s `flex-1` photo still has room: `mobile:auto-rows-auto`.
- Width/padding: `max-w-[81%]` → `mobile:max-w-full`; `p-6` → `mobile:p-4`; keep `w-full` (**load-bearing per project_summary — do not remove**) and `m-auto`.
- The `overflow-y-auto` when modal closed already gives vertical scroll for a tall single column — good on mobile. No logic changes.

### 5. `src/components/ProjectCard.tsx`
- Single-column cards are wider; existing font sizes (32px headline, 15px kicker) are fine — spot-check, only shrink if needed.
- Give mobile cards a real height so the `flex-1` halftone photo doesn't collapse under `auto-rows-auto`: add `mobile:min-h-[62vh]` (portrait) — tune. In landscape the short-height media clause still classifies as mobile; a `min-h` in `vh` stays proportional, verify it isn't absurdly tall.
- Hover filters are `onMouseEnter/Leave` — no hover on touch, so cards stay in the default grayscale state (fine; tap opens the modal). No change needed, but note: don't rely on hover to convey anything essential.

### 6. `src/components/CardView.tsx`
- Backdrop/behavior unchanged (`fixed inset-0 z-100`, click-to-close, `stopPropagation`, Escape via ProjectGrid). Reduce outer padding: `p-8 mobile:p-3`.
- Panel: `max-h-[88vh]` fine portrait; in landscape 88vh≈354px is tight — that's acceptable since body will scroll. Keep `max-w-7xl` (won't be hit on mobile).
- **Body layout:** currently `flex` (two columns, each independently `overflow-y-auto`). On mobile:
  - Stack: `flex mobile:flex-col`.
  - Divider: `border-r-2` → `mobile:border-r-0 mobile:border-b-2` on the (now top) block.
  - **Scroll:** stacked independent-scroll columns feel broken. Make the whole body one scroll container on mobile: body gets `mobile:overflow-y-auto`, and each column drops its own scroll (`overflow-y-auto mobile:overflow-visible`). Photo first, then article.
- Masthead title `text-[52px]` → `mobile:text-[34px]`; deck line `16px` fine.
- Photo `maxHeight: 28vh` (inline) — fine portrait; in landscape 28vh≈112px is small but OK. Optionally bump to `40vh` on mobile via a class instead of inline (or leave; tune during build).
- Links block `grid-cols-2` — two bordered CTA cells at 393px are narrow but workable; keep 2-col, or `mobile:grid-cols-1` if cramped (decide visually). `min-h-18` stays.
- Tech box + drop-cap article: fine; check drop-cap doesn't crowd (see index.css note).

### 7. (Optional) extract shared decorative layers
The paint-stroke + holes texture overlays appear in both the desktop sidebar and the mobile overlay. Optional tiny `SidebarTexture` component to avoid duplication. Not required — duplicating two `<div>`s is acceptable and lower-risk.

---

## Edge cases / watch-outs
- **Landscape = mobile:** verified by the `(max-height: 600px) and (max-width: 950px)` clause. Test rotate both ways; ensure the overlay auto-closes on the mobile↔desktop transition.
- **Safe areas:** notch/Dynamic Island (top) and home indicator (bottom) — pad the top bar and overlay with `env(safe-area-inset-*)`. Needs `viewport-fit=cover` (step 1).
- **Scroll-lock stacking:** the CardView modal and the nav overlay both lock body scroll — they won't be open at once, but confirm cleanup restores `overflow` correctly if one opens over the other's leftover state.
- **`100vh` on iOS Safari:** the URL bar makes `100vh` taller than the visible area. Root uses `h-screen` (=100vh). If content gets cut under the toolbar, switch the mobile root to `h-dvh` (dynamic viewport height) — Tailwind v4 supports `h-dvh`. Flagged; apply if observed.
- **Touch has no hover:** photo hover-recolor and CTA hover-fill won't fire on tap — acceptable, nothing critical depends on them.
- **project_summary "do NOT" list respected:** no re-flip of sidebar clip-path or seam gradient (seam simply not rendered on mobile), no reset of nav `paddingLeft`, no bump of tuned opacities, no split of `isModalOpen`, no `tailwind.config.js` (custom variant lives in `@theme`/CSS), SVG rough filter still only on bg layers.

---

## Suggested build order
1. `index.html` viewport-fit + `index.css` `@custom-variant mobile` + `useIsMobile` hook. (Foundation; verify `mobile:` classes and the hook both fire at the right sizes.)
2. `GameMenu.tsx` — conditional sidebar vs. top-bar+overlay, dimmed full-bleed bg, `menuOpen` state, scroll-lock, auto-close guard.
3. `ProjectGrid.tsx` — 1-col + auto rows + padding on mobile.
4. `ProjectCard.tsx` — mobile min-height so photo doesn't collapse.
5. `CardView.tsx` — stack columns, single scroll, size-downs.
6. `tsc -b` typecheck, then device-test in Chrome DevTools iPhone Pro portrait + landscape (and a real device if possible). Tune sizes, dim opacity, safe-area padding, `h-dvh` if needed.

## Open questions
1. **Top-bar bg** — semi-transparent dark (bg image peeks through) vs. solid `rdr-dark`? (Plan assumes semi-transparent.)
2. **Overlay nav size** — target ~36–40px; confirm or give a preferred size for 393px width.
3. **CardView CTAs on mobile** — keep 2-up or stack 1-column if they look cramped? (Decide visually during build.)
