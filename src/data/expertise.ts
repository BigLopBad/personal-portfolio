/**
 * Disciplines drawn strictly from evidence in this repository:
 * the four project categories + the stack this very site is built with.
 * No percentages, no fabricated proficiency levels.
 */

export interface Instrument {
  no: string;
  glyph: string;
  title: string;
  family: "Language" | "System" | "Inquiry" | "Craft";
  description: string;
  /** evidence — where this shows up */
  evidence: string;
}

export const instruments: Instrument[] = [
  {
    no: "I-01",
    glyph: "Py",
    title: "Python",
    family: "Language",
    description:
      "Primary instrument for analysis, automation, and building desktop tools.",
    evidence: "Fadak · Toska · Mokh_Zani",
  },
  {
    no: "I-02",
    glyph: "Ts",
    title: "TypeScript",
    family: "Language",
    description:
      "Typed interface work — this archive itself is written in TypeScript.",
    evidence: "This website",
  },
  {
    no: "I-03",
    glyph: "◉",
    title: "Computer Vision",
    family: "Inquiry",
    description:
      "Detection and anonymization of faces with OpenCV — seeing without showing.",
    evidence: "Faceblur",
  },
  {
    no: "I-04",
    glyph: "∿",
    title: "Machine Learning",
    family: "Inquiry",
    description:
      "Models as questions: train, measure, listen to what the data refuses to say.",
    evidence: "Fadak",
  },
  {
    no: "I-05",
    glyph: "▤",
    title: "Data Analysis",
    family: "Inquiry",
    description:
      "Reading records as narrative — weather, signal, anomaly, season.",
    evidence: "Toska",
  },
  {
    no: "I-06",
    glyph: "▣",
    title: "React & Vite",
    family: "System",
    description:
      "Component systems, routing, and fast tooling for living interfaces.",
    evidence: "This website",
  },
  {
    no: "I-07",
    glyph: "⬢",
    title: "Three.js / WebGL",
    family: "System",
    description:
      "Real-time 3D objects in the browser — the brass artifact in the hero is one.",
    evidence: "This website",
  },
  {
    no: "I-08",
    glyph: "⌨",
    title: "Desktop Software",
    family: "System",
    description:
      "Native-feeling tools built in Python for everyday workflows.",
    evidence: "Mokh_Zani",
  },
  {
    no: "I-09",
    glyph: "✎",
    title: "Interface Design",
    family: "Craft",
    description:
      "Editorial layout, typography, and motion — composition before decoration.",
    evidence: "This website",
  },
  {
    no: "I-10",
    glyph: "∞",
    title: "Self-directed Study",
    family: "Craft",
    description:
      "The cabinet is never finished: new instruments are added as they are earned.",
    evidence: "Ongoing",
  },
];

export const method = [
  { step: "01", label: "Observe", note: "Look until the obvious becomes strange." },
  { step: "02", label: "Question", note: "Live with the questions long enough." },
  { step: "03", label: "Prototype", note: "Build the smallest true version." },
  { step: "04", label: "Document", note: "Leave the trail for the next reader." },
];

export const families: Instrument["family"][] = [
  "Language",
  "System",
  "Inquiry",
  "Craft",
];
