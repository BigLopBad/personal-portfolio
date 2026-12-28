# Design Notes — The Living Archive

Implementation record for branch `arena/b8c9248b-personal-portfolio`.
The current brief is an evolution of the existing portfolio, not a from-zero
redesign. Reference collection and Pinterest browsing are explicitly out of
scope; the direction is implemented from the supplied art-direction brief.

## 1. Visual system

- **Foundation:** `#090909` background, `#141414` surface, `#E6DFD0` bone,
  `#858078` muted text, `#C5A46D` gold, `rgba(230,223,208,.13)` hairlines.
- **Accents:** cinnabar `#A33A35` and desaturated botanical blue `#536D80`.
- **Materials:** matte dark surfaces, aged paper with fibre noise, irregular
  torn edges, ink, fine SVG engraving, restrained metallic details, and a
  static subtle grain layer. No glass effect system or stock floral backgrounds.
- **Type:** Playfair Display, DM Sans, IBM Plex Mono, Vazirmatn, and
  self-hosted Caveat for handwritten notes. Persian remains RTL with Vazirmatn.

## 2. Original artwork

- `Botanical.tsx` contains original blue-flower, engraving, pressed-flower,
  and fragment drawings, plus the Hero's surreal botanical skeleton / orbital
  specimen. The Hero keeps the existing “Thought into Form.” typography and
  art slot; the botanical object has independent pointer depth and restrained
  motion.
- `asciiSamplers.ts` defines continuous procedural fields rather than random
  frame replacement: `specimen`, `bloom`, `koi`, `figure`, `archive`,
  `computational`, and the 404's `rain` study.
- `AsciiField.tsx` renders one canvas, measures the monospace advance, preserves
  cell proportions, pauses offscreen, and draws a static frame for reduced
  motion. Expertise also supports arrow-key exploration.
- `PaperFragment.tsx`, `QuoteCard`, and `SpecimenPlate` use independent depth
  and phase values. Paper layers do not inherit a single parent animation.
- `ProjectPlate.tsx` provides deterministic abstract project identifiers. It
  is labelled as abstract index artwork, not unavailable project imagery.
- The existing `ChessArtifact` remains near “The archive is never complete.”;
  its five independently moving layers and keyboard/pointer interaction are
  preserved.

## 3. Route art direction

- **Home:** botanical Hero, one unique ASCII specimen on torn paper, literary
  and botanical introduction, clear Selected Works, preserved chess closing.
- **About:** readable literary biography, supplied Persian fragments, paper
  notes, and varied botanical plates; personal facts stay placeholders.
- **Projects / detail:** structured index and per-project abstract identifiers;
  no forced decorative system or fabricated results.
- **Expertise:** employer-legible instrument cabinet plus an interactive
  computational interference exhibit.
- **Archive:** the most expressive route, with distinct bloom, koi, figure,
  and digital-archive ASCII experiments, poetry, notes, and botanical plates.
- **Contact:** minimal correspondence page without a decorative exhibit.

## 4. Literature policy

The supplied Persian lines and the three supplied English passages are stored
verbatim in `src/data/site.ts`. No author is attached to an unattributed
Persian fragment. The previous unsupported “After …” attributions and altered
wording were removed.

## 5. Validation record

- `npm run lint` — clean.
- `npm run build` — strict TypeScript and production Vite build pass.
- Vite preview accepts the Arena host; all eight routes return HTTP 200.
- Server-render smoke tests pass for Home, About, Projects, ProjectDetail,
  Expertise, Archive, Contact, and NotFound.
- Home SVG smoke check: 119 paths, no invalid path character sets; botanical
  specimen, chess artifact, and one ASCII canvas are present.
- Exact-quote check: nine supplied strings match; Archive ASCII modes are
  unique (`koi`, `figure`, `archive`, `bloom`).
- Browser-based visual QA is not available in this sandbox. Validation therefore
  uses compile checks, SSR smoke tests, route responses, SVG/path checks, and
  deterministic character-grid previews; no browser console or screenshot
  result is claimed here.
