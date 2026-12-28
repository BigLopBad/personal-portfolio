import { Link } from "react-router-dom";
import PageHeader from "../../components/ui/PageHeader";
import Reveal from "../../components/ui/Reveal";
import Stamp from "../../components/ui/Stamp";
import Marquee from "../../components/ui/Marquee";
import ProjectPlate from "../../components/art/ProjectPlate";
import { projects } from "../../data/projects";
import "../../styles/work.css";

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

              <ProjectPlate
                slug={project.slug}
                number={project.number}
                name={project.name}
                accent={`var(--${project.accent})`}
                className="pindex-plate"
              />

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
