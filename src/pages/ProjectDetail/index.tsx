import { Link, useParams } from "react-router-dom";
import Reveal from "../../components/ui/Reveal";
import ProjectPlate from "../../components/art/ProjectPlate";
import NotFound from "../NotFound";
import { adjacentProjects, getProject, type ProjectSectionKey } from "../../data/projects";
import "../../styles/work.css";

const sectionOrder: { key: ProjectSectionKey; label: string; no: string }[] = [
  { key: "overview", label: "Overview", no: "§1" },
  { key: "problem", label: "The problem", no: "§2" },
  { key: "approach", label: "Approach", no: "§3" },
  { key: "architecture", label: "Technical architecture", no: "§4" },
  { key: "process", label: "Development process", no: "§5" },
  { key: "results", label: "Results", no: "§6" },
];

const accentMap: Record<string, string> = {
  brass: "var(--brass)",
  cinnabar: "var(--cinnabar)",
  moss: "#7d8a6a",
  bone: "var(--bone)",
};

export default function ProjectDetail() {
  const { slug = "" } = useParams();
  const project = getProject(slug);

  if (!project) return <NotFound />;

  const { prev, next } = adjacentProjects(slug);
  const accent = accentMap[project.accent];

  return (
    <div
      className="detail-page page-enter"
      style={{ ["--accent" as string]: accent }}
    >
      {/* ————— header ————— */}
      <header className="container detail-head">
        <div className="detail-head__top">
          <Link to="/projects" className="link-arrow">
            <span aria-hidden="true">←</span> All projects
          </Link>
          <span className="label">
            Case file <span className="idx">{project.number}</span> / 04
          </span>
        </div>

        <Reveal variant="mask">
          <h1 className="detail-title display">{project.name}</h1>
        </Reveal>

        <div className="detail-sub">
          <Reveal>
            <span className="detail-cat mono">{project.category}</span>
            <span className="detail-status mono">{project.status}</span>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="detail-summary">{project.summary}</p>
          </Reveal>
        </div>

        {/* meta table */}
        <Reveal className="detail-meta" delay={0.2}>
          <div className="detail-meta__cell">
            <span className="detail-meta__k mono">Discipline</span>
            <span className="detail-meta__v">{project.category}</span>
          </div>
          <div className="detail-meta__cell">
            <span className="detail-meta__k mono">Stack</span>
            <span className="detail-meta__v">{project.tags.join(", ")}</span>
          </div>
          <div className="detail-meta__cell">
            <span className="detail-meta__k mono">Status</span>
            <span className="detail-meta__v">{project.status}</span>
          </div>
          <div className="detail-meta__cell">
            <span className="detail-meta__k mono">Year</span>
            <span className="detail-meta__v">— not supplied</span>
          </div>
        </Reveal>
      </header>

      {/* ————— hero visual slot ————— */}
      <section className="container">
        <Reveal variant="mask">
          <div className="detail-hero-slot">
            <ProjectPlate
              slug={project.slug}
              number={project.number}
              name={project.name}
              accent={accent}
              className="detail-project-plate"
            />
            <span className="detail-hero-slot__tag mono">
              Index plate — {project.slug} · abstract identifier, not case-study imagery
            </span>
          </div>
        </Reveal>
      </section>

      {/* ————— documentation sections ————— */}
      <section className="section container detail-body">
        <div className="detail-sections">
          {sectionOrder.map((s) => {
            const value = project.sections[s.key];
            return (
              <Reveal key={s.key} className="detail-section">
                <div className="detail-section__head">
                  <span className="detail-section__no mono">{s.no}</span>
                  <h2>{s.label}</h2>
                </div>
                {value ? (
                  <div className="prose detail-section__text">
                    <p>{value}</p>
                  </div>
                ) : (
                  <div className="slot">
                    <span className="slot__tag">Documentation slot</span>
                    <p>
                      {s.label} — to be documented. No claims are made until the
                      notes are written.
                    </p>
                  </div>
                )}
              </Reveal>
            );
          })}

          {/* screenshots */}
          <Reveal className="detail-section">
            <div className="detail-section__head">
              <span className="detail-section__no mono">§7</span>
              <h2>Screenshots</h2>
            </div>
            <div className="detail-shots">
              {[0, 1].map((i) => (
                <div key={i} className="detail-shot slot">
                  <span className="slot__tag">Visual slot {i + 1}</span>
                  <p>Screenshot pending — image to be supplied.</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* links */}
          <Reveal className="detail-section">
            <div className="detail-section__head">
              <span className="detail-section__no mono">§8</span>
              <h2>External links</h2>
            </div>
            <div className="detail-links">
              {project.links.map((l) =>
                l.href ? (
                  <a
                    key={l.label}
                    className="btn-solid"
                    href={l.href}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {l.label}
                  </a>
                ) : (
                  <span key={l.label} className="btn-ghost is-disabled" aria-disabled="true">
                    {l.label} — link to be added
                  </span>
                )
              )}
            </div>
          </Reveal>
        </div>

        {/* side marginalia */}
        <aside className="detail-aside">
          <div className="detail-aside__sticky">
            <span className="marginalia marginalia--rot detail-aside__note">
              file № {project.number} — {project.slug}
            </span>
          </div>
        </aside>
      </section>

      {/* ————— prev / next ————— */}
      <nav className="detail-pager" aria-label="Project pagination">
        <div className="container detail-pager__inner">
          {prev && (
            <Link to={`/projects/${prev.slug}`} className="detail-pager__link">
              <span className="label">
                <span className="idx">←</span> Previous
              </span>
              <span className="detail-pager__name">{prev.name}</span>
            </Link>
          )}
          <span className="detail-pager__mid mono">
            {project.number} / 04
          </span>
          {next && (
            <Link
              to={`/projects/${next.slug}`}
              className="detail-pager__link detail-pager__link--next"
            >
              <span className="label">
                Next <span className="idx">→</span>
              </span>
              <span className="detail-pager__name">{next.name}</span>
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
