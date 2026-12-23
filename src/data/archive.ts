import { fragments } from "./site";

export type ArchiveKind = "fragment" | "plate" | "terminal" | "note";

export interface ArchiveEntry {
  id: string;
  catalog: string;
  kind: ArchiveKind;
  /** grid span hint for the curated wall */
  span: "wide" | "tall" | "normal";
  title: string;
  /** Persian text (RTL) when present */
  fa?: string;
  en?: string;
  attribution?: string;
  /** image src for plates */
  image?: string;
  imageCaption?: string;
  /** ascii mode for terminal entries */
  ascii?: "koi" | "field" | "glyph" | "rain";
  note?: string;
}

export const archiveEntries: ArchiveEntry[] = [
  {
    id: "arc-collage",
    catalog: "ARC-001",
    kind: "plate",
    span: "wide",
    title: "Correspondence, torn and re-assembled",
    image: "collage",
    imageCaption:
      "Mixed-media collage — letter fragments, glass, poppy. Collection of the archive.",
  },
  {
    id: "arc-forough",
    catalog: "ARC-002",
    kind: "fragment",
    span: "normal",
    title: "Chaos, and a dancing star",
    fa: fragments.forough,
    en: fragments.foroughEn,
    attribution: "After Forough Farrokhzad",
  },
  {
    id: "arc-koi",
    catalog: "ARC-003",
    kind: "terminal",
    span: "tall",
    title: "Koi, rendered in characters",
    ascii: "koi",
    note: "Exhibit A — a living ASCII field. Move your pointer; the fish are shy.",
  },
  {
    id: "arc-camus",
    catalog: "ARC-004",
    kind: "fragment",
    span: "normal",
    title: "Invincible summer",
    en: fragments.camus,
    attribution: "Albert Camus",
  },
  {
    id: "arc-rilke",
    catalog: "ARC-005",
    kind: "fragment",
    span: "wide",
    title: "The egg is the world",
    en: fragments.rilke,
    attribution: "Rainer Maria Rilke",
  },
  {
    id: "arc-globe",
    catalog: "ARC-006",
    kind: "plate",
    span: "normal",
    title: "The hand and the botanical globe",
    image: "globe",
    imageCaption: "Specimen under glass — a pressed garden held in orbit.",
  },
  {
    id: "arc-questions",
    catalog: "ARC-007",
    kind: "fragment",
    span: "normal",
    title: "Live with the questions",
    fa: fragments.questions,
    en: fragments.questionsEn,
    attribution: "Fragment",
  },
  {
    id: "arc-field",
    catalog: "ARC-008",
    kind: "terminal",
    span: "normal",
    title: "Signal field",
    ascii: "field",
    note: "Exhibit B — noise resolving into structure.",
  },
  {
    id: "arc-kisses",
    catalog: "ARC-009",
    kind: "fragment",
    span: "tall",
    title: "Kisses, framed like letters",
    fa: fragments.kisses,
    en: fragments.kissesEn,
    attribution: "Fragment",
  },
  {
    id: "arc-pages",
    catalog: "ARC-010",
    kind: "fragment",
    span: "normal",
    title: "The pages I have read",
    fa: fragments.pages,
    en: fragments.pagesEn,
    attribution: "After Seneca",
  },
  {
    id: "arc-note",
    catalog: "ARC-011",
    kind: "note",
    span: "normal",
    title: "Curator's note",
    note: "This drawer holds unfinished thoughts. Entries are added when they earn their place — never on a schedule.",
  },
  {
    id: "arc-shakespeare",
    catalog: "ARC-012",
    kind: "fragment",
    span: "wide",
    title: "Such stuff as dreams",
    en: fragments.shakespeare,
    attribution: "William Shakespeare",
  },
  {
    id: "arc-tears",
    catalog: "ARC-013",
    kind: "fragment",
    span: "normal",
    title: "Tears, knotted into a smile",
    fa: fragments.tears,
    en: fragments.tearsEn,
    attribution: "Fragment",
  },
  {
    id: "arc-rain",
    catalog: "ARC-014",
    kind: "terminal",
    span: "normal",
    title: "Glyph rain",
    ascii: "rain",
    note: "Exhibit C — characters falling into pattern.",
  },
  {
    id: "arc-flower",
    catalog: "ARC-015",
    kind: "fragment",
    span: "normal",
    title: "A single branch of flowers",
    fa: fragments.flower,
    en: fragments.flowerEn,
    attribution: "Fragment",
  },
];

export const archiveFilters: { id: "all" | ArchiveKind; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fragment", label: "Fragments" },
  { id: "plate", label: "Plates" },
  { id: "terminal", label: "Terminal" },
  { id: "note", label: "Notes" },
];
