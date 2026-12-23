import { Link } from "react-router-dom";
import PageHeader from "../../components/ui/PageHeader";
import Reveal from "../../components/ui/Reveal";
import Stamp from "../../components/ui/Stamp";
import Marquee from "../../components/ui/Marquee";
import { projects } from "../../data/projects";
import "../../styles/work.css";

/** deterministic character plate derived from the slug */
function slugPlate(slug: string): string {
  const pool = "·:-=+*#%@";
  let h = 0;
  for (const c of slug) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const cols = 14;
  const rows = 7;
  let out = "";
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      h = (h * 1103515245 + 12345) >>> 0;
      const v = (h >>> 16) % 100;
      const cx = (x - cols / 2) / cols;
      const cy = (y - rows / 2) / rows;
      const r = Math.hypot(cx * 1.6, cy);
      const score = v / 100 - r * 55;
      out += score > 30 ? pool[8] : score > 15 ? pool[5] : score > 0 ? pool[3] : " ";
    }
    out += "\n";
  }
  return out;
}

export default function Projects() {
  return (
    <div className="projects-page page-enter">
      <PageHeader
        index="03"
        eyebrow="Selected works"
        title="Project"
        titleAccent="Index"
        intro="Four works on record — data, vision, weather, and desktop tools. Each opens into a case-study drawer; documentation slots fill in as the work is written up, honestly."
        meta={`${projects.length} entries · case studies in preparation`}
      >
        <Stamp text="FOUR WORKS · ON RECORD · " center="№" />
      </PageHeader>

      <section className="container project-index">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={i * 0.07}>
            <Link
              to={`/projects/${project.slug}`}
              className="pindex-row"
              style={{ ["--accent" as string]: `var(--${project.accent})` }}
            >
              <span className="pindex-no mono">{project.number}</span>

              <div className="pindex-main">
                <h2 className="pindex-name">{project.name}</h2>
                <p className="pindex-summary">{project.summary}</p>
              </div>

              <div className="pindex-meta">
                <span className="pindex-cat mono">{project.category}</span>
                <span className="pindex-tags mono">
                  {project.tags.join(" · ")}
                </span>
                <span className="pindex-status mono">{project.status}</span>
              </div>

              <pre className="pindex-plate mono" aria-hidden="true">
                {slugPlate(project.slug)}
              </pre>

              <span className="pindex-arrow" aria-hidden="true">
                <svg width="18" height="18">
                  <use href="#i-arrow-ne" />
                </svg>
              </span>
            </Link>
          </Reveal>
        ))}
      </section>

      <Marquee
        items={[
          "Data · Vision · Weather · Desktop",
          "Case studies in preparation",
          "Open a drawer",
        ]}
        duration={48}
        separator="✳"
      />

      <section className="section container projects-outro">
        <Reveal>
          <p className="display projects-outro__text">
            Four entries today. The index is
            <em> a living document.</em>
          </p>
          <div className="projects-outro__actions">
            <Link to="/contact" className="btn-solid">
              Propose a collaboration
            </Link>
            <Link to="/archive" className="btn-ghost">
              Wander the archive
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
