# The Personal Archive

> An ongoing study of ideas and systems — *Thought into Form.*

A redesign of the original portfolio site into a **digital cabinet of
curiosities**: dark editorial typography, parchment specimen plates, live
ASCII exhibits, bilingual literary fragments, and two interactive
centrepieces (a Three.js brass artifact and a layered 2.5D engraving).

## Structure

```
src/
  app/         router + app shell (header / footer / scroll restoration)
  components/
    shell/     SiteHeader (incl. full-screen menu), SiteFooter, IconSprite
    ui/        Reveal, PageHeader, QuoteCard, Marquee, Stamp
    art/       AsciiField (live character renderer), SpecimenPlate, ChessArtifact
  data/        site · projects · archive · expertise (single sources of truth)
  pages/       Home · About · Projects · ProjectDetail · Expertise · Archive
               · Contact · NotFound
  scenes/      HomeScene (react-three-fiber hero)
  styles/      shell · inner · home · archive · profile · work · contact
  assets/      optimized WebP artwork
```

## Commands

```bash
npm ci        # install
npm run dev   # dev server
npm run lint  # eslint
npm run build # tsc -b && vite build
npm run preview
```

## Design system

- **Type:** Playfair Display (display), DM Sans (UI), IBM Plex Mono
  (catalog/terminal), Vazirmatn (Persian) — all self-hosted via
  `@fontsource` packages (no external font requests).
- **Color:** ink `#0b0b0d` · bone `#eae4d6` · parchment `#e7dfce` ·
  brass `#c5a46d` (hairlines) · cinnabar `#c74a31` (voice/accent).
- **Motion:** IntersectionObserver reveals, CSS marquees, rAF ASCII fields,
  pointer-parallax WebGL — all guarded by `prefers-reduced-motion`.

See `DESIGN-NOTES.md` for the creative-direction record, reference-access
report, and implementation decisions.
