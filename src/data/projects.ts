/**
 * Single source of truth for project entries.
 *
 * NOTE: only name / category / slug are known from the original site copy.
 * All case-study fields are honest documentation slots — nothing is fabricated.
 */

export type ProjectSectionKey =
  | "overview"
  | "problem"
  | "approach"
  | "architecture"
  | "process"
  | "results";

export interface Project {
  number: string;
  slug: string;
  name: string;
  category: string;
  tags: string[];
  status: "In preparation";
  /** One factual line derived from the original category label. */
  summary: string;
  accent: "brass" | "cinnabar" | "moss" | "bone";
  /** Documentation slots — null means "not yet written". */
  sections: Record<ProjectSectionKey, string | null>;
  links: { label: string; href: string | null }[];
  hasVisuals: boolean;
}

export const projects: Project[] = [
  {
    number: "01",
    slug: "fadak",
    name: "Fadak",
    category: "Data Science / Machine Learning",
    tags: ["Python", "Machine Learning", "Data Science"],
    status: "In preparation",
    summary:
      "A study in drawing signal from data — model, measure, and iterate.",
    accent: "brass",
    sections: {
      overview:
        "Fadak sits at the intersection of data science and machine learning. Full overview to be documented.",
      problem: null,
      approach: null,
      architecture: null,
      process: null,
      results: null,
    },
    links: [
      { label: "Repository", href: null },
      { label: "Live demo", href: null },
    ],
    hasVisuals: false,
  },
  {
    number: "02",
    slug: "toska",
    name: "Toska",
    category: "Data Analysis / Weather",
    tags: ["Python", "Data Analysis", "Meteorology"],
    status: "In preparation",
    summary:
      "Weather records read as narrative — patterns, anomalies, and the shape of a season.",
    accent: "cinnabar",
    sections: {
      overview:
        "Toska explores weather data through analysis and visualization. Full overview to be documented.",
      problem: null,
      approach: null,
      architecture: null,
      process: null,
      results: null,
    },
    links: [
      { label: "Repository", href: null },
      { label: "Live demo", href: null },
    ],
    hasVisuals: false,
  },
  {
    number: "03",
    slug: "mokh-zani",
    name: "Mokh_Zani",
    category: "Python / Desktop Application",
    tags: ["Python", "Desktop", "Tooling"],
    status: "In preparation",
    summary:
      "A desktop instrument built in Python — software as a physical-feeling tool.",
    accent: "moss",
    sections: {
      overview:
        "Mokh_Zani is a Python desktop application. Full overview to be documented.",
      problem: null,
      approach: null,
      architecture: null,
      process: null,
      results: null,
    },
    links: [
      { label: "Repository", href: null },
      { label: "Screenshots", href: null },
    ],
    hasVisuals: false,
  },
  {
    number: "04",
    slug: "faceblur",
    name: "Faceblur",
    category: "Computer Vision / OpenCV",
    tags: ["OpenCV", "Computer Vision", "Privacy"],
    status: "In preparation",
    summary:
      "Seeing without showing — real-time face detection and anonymization with OpenCV.",
    accent: "bone",
    sections: {
      overview:
        "Faceblur applies computer vision to obscure identities in imagery. Full overview to be documented.",
      problem: null,
      approach: null,
      architecture: null,
      process: null,
      results: null,
    },
    links: [
      { label: "Repository", href: null },
      { label: "Live demo", href: null },
    ],
    hasVisuals: false,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function adjacentProjects(slug: string): {
  prev?: Project;
  next?: Project;
} {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) return {};
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  };
}
