---
target: project cards newspaper sections
total_score: 20
max_score: 32
na_heuristics: 7,10
p0_count: 0
p1_count: 3
target_identity: "file:/Users/vijitkohli/Projects/personal-website/src/components/ProjectGrid.tsx"
target_fingerprint: "sha256:f1e6ae0fba3fa3559bad22c7e037ee475d3d35c2acafa83363bffc92706349f1"
target_path: /Users/vijitkohli/Projects/personal-website/src/components/ProjectGrid.tsx
timestamp: 2026-10-18T03-41-00Z
slug: src-components-projectgrid-tsx
closed: true
---
Method: dual-agent (A: c3463398-fb4b-4033-8502-61f86a601c9c · B: f4428c10-bf31-4fb8-b2b7-9d2f5ee6074b)

## Design Health Score

Experience surface. Heuristics 7 and 10 are n/a. Applicable maximum is 32.

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | PROJECTS reads as the current section and the modal is obvious. The opened card has no open state, and focus never moves into the dialog. |
| 2 | Match System / Real World | 2 | The chrome is a western menu. The work is four identical tiles with stack labels, so it never behaves like sections of a paper. |
| 3 | User Control and Freedom | 3 | Escape, the backdrop, and Close all dismiss the modal. Close is a small target with no focus ring. |
| 4 | Consistency and Standards | 3 | Card chrome matches itself exactly. Live Site is a real URL on Presto and `href="#"` on Focus Forge and Artemis IQ. |
| 5 | Error Prevention | 2 | Placeholder `#` links use the same border, icon, and label as working ones. |
| 6 | Recognition Rather Than Recall | 3 | Titles are on the cards. Focus Forge’s picture is a picsum mountain, so the lead cannot be recognized from its image. |
| 7 | Flexibility and Efficiency | n/a | One path — scan, open, read — is the whole job of this portfolio. |
| 8 | Aesthetic and Minimalist Design | 2 | The menu is disciplined. The grid is four equal frames, and on a phone each frame is about half empty mat. |
| 9 | Error Recovery | 2 | A `#` Live Site fails silently. Certifications, Blogs, and About render the literal string `[CONTENT WINDOW: …]`. |
| 10 | Help and Documentation | n/a | A showcase has no help task. The work is the page. |
| **Total** | | **20/32** | **Acceptable (62%)** |

## Design Specificity Verdict

**LLM assessment.** The red angled menu, Chinese Rocks, and the dark paper tokens belong to this portfolio. The projects grid could be dropped onto any dark “editorial” template. `ProjectGrid` is `grid-cols-2` with `auto-rows-[calc(40.5vh-1.5rem)]`, and the comment in that file says the rows are sized so exactly four cards fill the screen. `ProjectCard` always renders the same stack: 20px padding, a full-width red kicker, a 32px headline, a `flex-1` photo in a 3px cream frame, and a 10px centered caption. The tear is `feTurbulence` at `baseFrequency 0.02` and `scale 8`, with no `seed`, so every edge wobbles the same way. An inset glow (`rgba(184,164,124,0.5)`, 30px) then softens that edge back into a polished rectangle. The modal is the only broadsheet on the site: 52px tracked nameplate, italic deck, drop cap, Georgia column. The index you click to get there is a tile set.

**Deterministic scan.** The static detector on the four components returned `[]` (exit 0). It missed the issues that only show up in computed style. The in-page detector, injected on a fresh tab at the projects grid, reported 8 overlays: `clipped-overflow-container` once, `dark-glow` four times, `all-caps-body` three times.

- `dark-glow` agrees with the review. Each paper layer sets `boxShadow: 'inset 0 0 30px rgba(184,164,124,0.5)'`. That glow is why the tear reads as a finished card.
- `all-caps-body` fired on the three 10px caption strips (`text-[10px] uppercase tracking-[0.2em]`). Calling them body text is a stretch. The legibility problem is real: the only line that says what a project is sits at 10px, tracked out, in `#7A7468`.
- `clipped-overflow-container` is a false positive. The full-screen `overflow-hidden` shell clips decorative layers that extend past the viewport.

**Visual overlays.** Injection succeeded. Overlays were visible on the **[Human]** tab during the scan: a clip outline on the shell, glow outlines on the four cards, and all-caps outlines on the captions. The live detector server (port 8400) was stopped after the scan.

## Overall Impression

The menu feels like a place. The grid feels like a component library. Four stories — a desktop coach, a slides editor, a terminal crypto demo, a country-ranking tool — are forced through one clipping, so none of them has a section of its own. The single biggest opportunity is to stop tiling and set the index as one issue of a paper: a lead, a short column, a picture, and a listings block.

## What's Working

- The sidebar is specific. Angled red panel, paint and speckle, Chinese Rocks, stepped indent, cream on the active item. That is this site, and it should stay put.
- The modal’s reading column is already a broadsheet: tracked nameplate, italic deck, red drop cap, Georgia on a comfortable measure, ink `#C8BFA8` on paper `#1E1C19`.
- The displacement filter stays on the paper div. Type stays sharp, grain is quiet, and red is reserved for kickers and the live action. The system can support uneven sections. The grid just refuses to use it differently per story.

## Priority Issues

### [P1] Four identical clippings where a front page should be

**Why it matters.** A recruiter scanning the first viewport cannot tell the piece you would hand them from the filler. Same cell, same 32px headline, same full-width rule. Presto and Artemis IQ even share the kicker “Full Stack Web App.” The portfolio has no point of view about its own work.

**Fix.** Treat the content well as one sheet of `--color-paper`, torn once around the outside. Keep the filter on that background div only. Inside, divide the sheet with ink-warm column rules. Give each project a department based on what it actually is, not on a repeated card template.

- **Lead — Focus Forge.** About two-thirds of the top band. Headline near 60px in Chinese Rocks. The tagline becomes a Georgia italic deck in sentence case. A short kicker rule, with `2026` in ink-soft at its end (the year is already on the data and is never printed). Photo beside the type, `object-cover`, bleeding to the torn edge. Padding on the type side, none on the photo side.
- **Brief — Presto.** The right-hand column beside the lead. Headline near 22px. A short crop of the landing wordmark, `object-cover`, not a tall framed slab. Kicker as a short red rule, not a bar across the column. Tagline at about 13px Georgia, left aligned, two lines.
- **Picture — E2EE Chat Platform.** Bottom left, wider than the listings. The terminal shot is the section: image fills the area, halftone a little stronger, no 3px mat. Headline on a paper band along the bottom, around 20px. Kicker “CLI / Cryptography” as a small red folio.
- **Listings — Artemis IQ.** Bottom right. A small square thumb, headline around 18px, three hairline rules, “Full Stack Web App · 2024” on one line, tagline as a short left-aligned serif paragraph. Density here is what makes the lead feel like the front page.

On a phone, drop `mobile:min-h-[62vh]`. Lead keeps a 16:9 cover and a smaller headline. Presto becomes a short horizontal row. E2EE is a 4:3 bleed. Artemis is type and rules. If the stories stay as separate clippings instead of one sheet, give each `feTurbulence` its own `seed` and a different `scale`, and replace the warm inset glow with a short dark edge so the tear actually darkens.

### [P1] The photo block is a mounted print in an empty frame

**Why it matters.** Every image uses `object-contain object-top` inside a `flex-1` box with a 3px cream border. On a phone that box is most of a `62vh` card and the picture occupies roughly the top half, so every story ends in the same dark void. The sepia wash then turns the three real UI shots into the same gray slab. Focus Forge’s source is still `picsum.photos`, a mountain that does not depict the app. The modal shows that mountain again, in color, while the card was halftone. The two surfaces do not feel like the same printing process.

**Fix.** `object-cover` and a fixed aspect per department, as above. Crop Presto to the wordmark, E2EE to the terminal, Artemis to a thumb. Point Focus Forge at a real product image before it plays the lead. Keep grayscale-sepia as the resting state on the index. Let the modal stay in color once the picture is actually the work.

### [P1] A keyboard or screen-reader user cannot open a project

**Why it matters.** Each card is a `div` with `onClick` and no `role`, `tabIndex`, or key handler. Tab order is the menu. After a click, focus stays on `body`. The overlay has no `role="dialog"` or `aria-modal`, so the headings behind it stay in the tree. Image alts repeat the title, so the mountain is announced as “Focus Forge.” The red kicker `#B90303` on `#1E1C19` is about 2.5:1, and the 10px caption is about 3.7:1.

**Fix.** Make each story a `button` (or an anchor) named with the title and category. Move focus into the dialog on open, trap it, and restore it to that story on close. Add `role="dialog"` and `aria-modal="true"`. Give buttons and links a visible focus ring in ink-warm. Use empty alt where the headline already names the picture, or describe the picture when it adds something the title does not.

### [P2] “Live Site” and “Source Code” sometimes go nowhere

**Why it matters.** Focus Forge’s `liveUrl`, Artemis IQ’s `liveUrl` and `sourceUrl`, and E2EE’s `sourceUrl` are `'#'`. They render with the same bordered controls as Presto’s real URLs. The red Live Site button is the end of the visit, and it does not open a product.

**Fix.** Render a link only when the URL is absolute. A desktop app with no live URL simply has no Live Site cell.

### [P2] The modal is one dossier, and Close is a 20px target

**Why it matters.** Every story is labeled “Technical Briefing,” so the section you just chose disappears when the article opens. On a phone the sheet is almost full-bleed and Close stays a 20×20 SVG in the top corner, away from the thumb.

**Fix.** Let the modal kicker be the project’s own category. Give Close at least a 44×44px hit area. The masthead, drop cap, and Georgia column can stay. They are the part that already reads as a paper.

## Persona Red Flags

**Jordan (recruiter, first visit).** The menu is louder than the work. All four stories share a silhouette, and two say “Full Stack Web App.” Focus Forge, the first story, shows a mountain. The line that explains it is 10px, uppercase, and tracked out. Jordan opens it, reads a strong deck, then hits Live Site and gets `#`. Certifications, Blogs, and About look equally real and resolve to `[CONTENT WINDOW: …]`.

**Sam (keyboard and screen reader).** Tab never reaches a story. The four headlines are text inside click-only divs. The menu buttons show no focus ring. The modal does not take focus and is not a dialog. The red kicker fails contrast at 15px. Hover color on the photo is a `mouseenter` handler, so it does not exist from the keyboard.

**Casey (phone, one thumb).** Each card is forced to `62vh`, and a large share of that is empty photo mat. Four of those is a long flick through one layout. The hamburger and the 20px Close sit in the top bar. Live Site and Source Code are tall enough to tap, then Live Site does nothing.

## Minor Observations

- `year` is on every project and is never printed. A folio does more than another full-width rule.
- Card photos are halftone and sepia. The modal photo is a clean color rectangle. Same story, two printing processes.
- The article is a `div`, not a paragraph, and the page has no `h1`. Headings jump from the menu to an `h3`, then to an `h2` inside the modal.
- The code comment that sizes rows so four cards fill the screen is the reason they read as a set of tiles.

## Questions to Consider

- If Focus Forge is the piece you would hand someone, why does it occupy the same rectangle as Artemis IQ, and why is its picture a mountain?
- What happens to the menu’s confidence when the index becomes one issue — lead, brief, picture, listings — and the red panel stays the only navigation?
- The modal already knows how to be a broadsheet. What is the grid still protecting by keeping every clipping the same size?

## Cognitive load

4 checklist failures. High. Single focus fails because the 54px menu outweighs the 32px headlines and the grid has no lead. Chunking fails because the sidebar is one group of 6 destinations. Visual hierarchy fails because every story has the same weight. Minimal choices fails at that same menu: Projects, Certifications, Blogs, About, LinkedIn, and GitHub before a project is chosen. Grouping, one-thing-at-a-time, working memory, and progressive disclosure pass. The project choice itself is exactly four items, and those four look alike, so the choice is wide and flat.

## Emotional journey

The first viewport peaks on the red menu. It feels like a game you were invited into. The eye then lands on four matching clippings and the feeling drops. Opening Focus Forge recovers it: the masthead and the drop cap are the peak of the visit. The valley inside the modal is the left column, a stock landscape and a Live Site button that goes to `#`. The visit ends on a centered tech rule. The memory is a strong nameplate, then a README.
