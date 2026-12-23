# Design Notes — "The Living Archive"

Working record of major creative and technical decisions for the redesign
(branch `arena/b8c9248b-personal-portfolio`).

## 1. Reference collection — access report (honesty first)

| Reference | Access result |
|---|---|
| All 26 `pinterest.com/pin/…` links + `pin.it/1Tb3WrJop` | ❌ **Inaccessible** — HTTP 403 from every Pinterest regional domain, AMP path, and short link (Pinterest blocks this environment's network). No Wayback Machine snapshots exist for the tested pins; search engines do not index the pin IDs. **Content was NOT invented.** |
| Instagram reel `DhMTXg1KtWV`, TikTok discover `ascii-art-animated`, X post `2114611049702011197` | ❌ Inaccessible — HTTP 400/403. |
| Google `imgres` ASCII-art links (Product Hunt "Image to ASCII", koi/jellyfish ASCII, block-effect tutorial) | ✅ Partially inspected — fetched the Product Hunt result page and viewed ASCII-art search imagery (animated ASCII koi on teal water, terminal ASCII aquarium, ASCII block/grain effects, ASCII typography covers). |
| Literary fragments supplied in the message (Forough-style line, Camus, Rilke, Shakespeare, questions/answers, “pages I’ve read”, Persian ghazal couplets, “tears → smile”) | ✅ Full text provided directly — used verbatim as Archive/Home fragments with attribution where the author is well known. |
| Existing repository assets | ✅ Inspected directly: letter-collage with poppy (`playyy-image-1`), ASCII koi artwork (`playyy-image-2`, `hero.png`), plaster hand + botanical globe (`playyy-image-3`), collage variant (`playyy-image-4`), mechanical chess-king engraving (`horological-sketch.png`). |
| Image-search grounding (dark-academia botanical/engraving collages, ASCII art) | ✅ Viewed — used only to triangulate the *mood* of the inaccessible pins. |

**Conclusion:** the accessible material points consistently to one direction —
natural-history museum cataloguing + torn-paper manuscript collage + live ASCII/terminal
art + bilingual literary marginalia. The Pinterest boards themselves could not be read.

## 2. Creative direction — "The Living Archive"

> Field notes from a digital cabinet of curiosities.

- **Ground:** ink black `#0B0B0D`, bone text `#EAE4D6` — the existing dark editorial base, kept.
- **Paper moments:** parchment panels `#E7DFCE` with ink `#191713` — collage, quotes, specimen labels live on paper; the botanical plate (white ground) is composited with `multiply` on paper.
- **Accents:** brass `#C5A46D` demoted to hairlines and micro-marks (no more gold ornamentation); **cinnabar `#C74A31`** becomes the voice of the site — stamps, active states, index numbers, underlines.
- **Type:** Playfair Display (display serif, existing) + DM Sans (UI, existing) + **IBM Plex Mono** (catalog/terminal layer) + **Vazirmatn** (Persian RTL fragments). All self-hosted via `@fontsource` (npm) — the render-blocking Google Fonts `@import` is removed.
- **Motifs:** catalog numbers (`№`, `FIG.`, `PLATE`, `ARC-…`), hairline rules, marginalia (rotated mono notes), tape corners, circular cinnabar stamps, live ASCII fields, specimen plates, ledger rows.
- **Motion:** editorial reveals (IntersectionObserver), a slow ticker marquee, independent botanical sway, pointer-shy ASCII koi, refined Three.js brass artifact. Everything gated by `prefers-reduced-motion`.

## 3. Major decisions

1. Kept routes, the Three.js hero scene, the chess artifact, the headline “Thought into Form.”, and the dark palette; recomposed rather than replaced.
2. New shared shell: sticky header with catalog-numbered nav + full-screen mobile menu; expanded footer with inline icon sprite (from existing `public/icons.svg` symbols).
3. Project data extracted to `src/data/projects.ts` (single source of truth). No fabricated metrics: case-study fields render honest “to be documented” slots.
4. Images optimized to WebP (ImageMagick); unused template files (`react.svg`, `vite.svg`, `hero.png` low-res copy) removed; dead duplicate `src/App.tsx` removed.
5. `gsap` dependency removed — motion is CSS + IntersectionObserver + rAF (smaller, sufficient).
6. TypeScript `strict` enabled; lint kept green.
7. Font files come from `@fontsource/*` packages on npm (verified available) instead of fonts.googleapis.com, which is unreachable from this environment and render-blocking in production.

## 4. Page-by-page intent (summary)

- **Home** — recomposed hero, ticker band, approach + Persian/English quote card, ledger works with ASCII plates, live ASCII-koi paper interlude, chess closing with cinnabar stamp.
- **Archive** — the centerpiece: collage hero, filterable curated grid mixing quote slips, specimen plates, live ASCII exhibits, typed fragments.
- **About** — editorial manifesto built around the supplied quotes; hand-and-globe plate; interests/inquiries as indexes; bracketed placeholders where personal facts are unavailable.
- **Expertise** — “cabinet of instruments”: no progress bars, no percentages; instrument cards + working-method strip.
- **Projects** — grand index rows with generated ASCII plates per project.
- **Project detail** — reusable case-study template with honest documentation slots and per-project accent.
- **Contact** — correspondence page: large mailto slot, channel list, Persian fragment, stamp.

## 5. Delivery status (final)

- All 8 routes redesigned and verified in a headless browser: **0 console errors**,
  no horizontal overflow at 1440 / 1024 / 768 / 390 px, self-hosted fonts load,
  mobile full-screen menu navigates + closes, archive filters work
  (15 → 2 → 15 cards), chess artifact responds to keyboard, reveals fire
  (21/21 at human scroll speed; the earlier partial counts were a test-harness
  artifact of ~14,000 px/s scrolling).
- `npm run lint` ✅ · `npm run build` (tsc strict + vite) ✅ · `npm ci` 0 vulnerabilities.
- Assets: 10.6 MB → 1.5 MB (WebP, originals removed); dead files deleted
  (`src/App.tsx`, `src/App.css`, `RoutePlaceholder`, template SVGs, `gsap`).
- Known cosmetic warning: `THREE.Clock deprecated` — emitted by the
  drei/three stack inside `HomeScene`; upstream fix pending.
- **Screenshot caveat:** the Arena image-display pipeline became stuck serving a
  stale image mid-session, so the agent could not eyeball final captures.
  Visual correctness was instead verified programmatically: DOM geometry
  (bounding boxes, overlaps, overflow), computed styles, font loading,
  interaction state changes, and pixel-band analysis of the final PNGs
  (paper/ink band distribution matches the design intent).
  Final captures live in `dist/audit2/` for human review.
