# The Living Archive

> An ongoing study of ideas and systems — *Thought into Form.*

A personal portfolio evolved into a **living archive**: dark editorial
typography, original botanical drawings, torn paper and handwritten notes,
literary fragments, live ASCII artwork, and the existing layered 2.5D chess
engraving.

## Structure

```
src/
  app/         router + app shell (header / footer / scroll restoration)
  components/
    shell/     SiteHeader (incl. full-screen menu), SiteFooter, IconSprite
    ui/        Reveal, PageHeader, QuoteCard, Marquee, Stamp
    art/       AsciiField + asciiSamplers, Botanical, PaperFragment,
               ProjectPlate, SpecimenPlate, ChessArtifact
  data/        site · projects · archive · expertise (single sources of truth)
  pages/       Home · About · Projects · ProjectDetail · Expertise · Archive
               · Contact · NotFound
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

The dev server binds `0.0.0.0` and allows the generated Arena preview host.

## Design system

- **Type:** Playfair Display (display), DM Sans (UI), IBM Plex Mono
  (catalog/terminal), Vazirmatn (Persian), and Caveat (handwritten notes) —
  all self-hosted through `@fontsource` packages.
- **Color:** ink `#090909` · surface `#141414` · bone `#E6DFD0` · muted
  `#858078` · gold `#C5A46D` · cinnabar `#A33A35` · botanical blue `#536D80`.
- **Physical world:** aged paper, irregular torn edges, ink, original SVG
  botanical plates, fine engraved lines, and independent paper parallax.
- **Digital world:** one-canvas character-grid ASCII exhibits with continuous
  procedural animation, pointer/keyboard interaction, responsive cell sizing,
  offscreen pausing, and static reduced-motion frames.
- **ASCII placement:** Home uses `specimen`; Expertise uses `computational`;
  Archive uses distinct `bloom`, `koi`, `figure`, and `archive` compositions;
  the 404 uses `rain`. No artwork is repeated across routes.
- **Literature:** the Persian and English passages in `src/data/site.ts` are
  kept verbatim. Unattributed Persian fragments have no invented author.
- **Honesty:** personal facts, project results, links, and imagery remain
  bracketed placeholders or explicit documentation slots until supplied.

See `DESIGN-NOTES.md` for the implementation record and validation notes.
