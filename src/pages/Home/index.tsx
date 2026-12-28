import { Link } from "react-router-dom";
import ChessArtifact from "../../components/art/ChessArtifact/ChessArtifact";
import AsciiField from "../../components/art/AsciiField";
import SpecimenPlate from "../../components/art/SpecimenPlate";
import { Botanical, BotanicalSpecimen } from "../../components/art/Botanical";
import PaperFragment from "../../components/art/PaperFragment";
import QuoteCard from "../../components/ui/QuoteCard";
import Marquee from "../../components/ui/Marquee";
import Reveal from "../../components/ui/Reveal";
import Stamp from "../../components/ui/Stamp";
import { fragments } from "../../data/site";
import { projects } from "../../data/projects";
import poppyCollage from "../../assets/art/flowers/poppy-collage.webp";
import "../../styles/home.css";

function ArrowNE() {
  return (
    <svg width="13" height="13" aria-hidden="true">
      <use href="#i-arrow-ne" />
    </svg>
  );
}

function ArrowDown() {
  return (
    <svg width="13" height="13" aria-hidden="true">
      <use href="#i-arrow-down" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="home-page page-enter">
      {/* ————————————————————— HERO ————————————————————— */}
      <section className="hero">
        <div className="hero-grid-bg" aria-hidden="true" />

        <div className="hero-topline">
          <span className="label">
            <span className="idx">FIG. 001</span> — The living archive /
            botanical &amp; computational study
          </span>
          <span className="label">Est. MMXXVI</span>
        </div>

        <div className="hero-content">
          <div className="hero-copy">
            <Reveal variant="mask" delay={0.1}>
              <span className="hero-eyebrow label">
                An ongoing study of ideas &amp; systems
              </span>
            </Reveal>

            <h1 className="hero-title display">
              <Reveal variant="mask" delay={0.2}>
                <span className="hero-line">Thought</span>
              </Reveal>
              <Reveal variant="mask" delay={0.32}>
                <span className="hero-line">into</span>
              </Reveal>
              <Reveal variant="mask" delay={0.44}>
                <span className="hero-line hero-line--accent">Form.</span>
              </Reveal>
            </h1>

            <Reveal delay={0.6}>
              <p className="hero-description">
                Exploring the structures behind ideas, building systems from
                questions, and turning curiosity into creation.
              </p>
            </Reveal>

            <Reveal delay={0.72}>
              <div className="hero-actions">
                <Link to="/projects" className="btn-solid">
                  Explore works <ArrowNE />
                </Link>
                <Link to="/about" className="btn-ghost">
                  The mind behind it
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="hero-art">
            <BotanicalSpecimen />
            <Botanical variant="fragment" className="hero-fragment" />
            <PaperFragment
              className="hero-note"
              rotate={-4}
              depth={7}
              phase={1.2}
              label="FIELD NOTE / 001"
              handwriting
            >
              <span>still becoming</span>
            </PaperFragment>
            <span className="art-label art-label--top mono">
              OBJ. 001 / SURREAL BOTANICAL
            </span>
            <span className="art-label art-label--bottom mono">
              FORM IS A LANGUAGE
            </span>
            <span className="art-label art-label--side marginalia marginalia--rot">
              pointer-sensitive · independent layers
            </span>
          </div>
        </div>

        <div className="hero-bottom">
          <span className="label">Designed to explore</span>
          <span className="hero-scroll label">
            Scroll to discover <ArrowDown />
          </span>
          <span className="label">
            <span className="idx">01</span> — 06
          </span>
        </div>
      </section>

      {/* ————————————————————— TICKER ————————————————————— */}
      <Marquee
        items={[
          "An ongoing study of ideas & systems",
          "Thought into form",
          "Data · Vision · Interfaces",
          "The archive is never complete",
          "Est. MMXXVI",
        ]}
      />

      {/* ————————————————————— APPROACH ————————————————————— */}
      <section className="section approach container">
        <div className="section-head">
          <h2>
            Curiosity is the
            <br />
            beginning of <em>creation.</em>
          </h2>
          <span className="label">
            <span className="idx">01</span> / The approach
          </span>
        </div>

        <div className="approach-grid">
          <Reveal className="approach-copy" variant="left">
            <span className="label">Think · Build · Question</span>
            <p className="prose" style={{ marginTop: 22 }}>
              A space for ideas turned into experiments, problems turned into
              systems, and questions that lead somewhere unexpected. Every
              project in this archive began as a small unrest — a thing worth
              looking at twice.
            </p>
            <div style={{ marginTop: 34 }}>
              <Link to="/about" className="link-arrow">
                More about me <ArrowNE />
              </Link>
            </div>

            <PaperFragment
              className="approach-note"
              rotate={2.2}
              depth={9}
              phase={0.7}
              label="MARGINALIA / 01"
              handwriting
            >
              <span>
                method, restlessness,
                <br />
                and the discipline of play.
              </span>
            </PaperFragment>
          </Reveal>

          <Reveal className="approach-specimen" delay={0.15}>
            <Botanical variant="engraving" className="approach-engraving" />
            <SpecimenPlate
              src={poppyCollage}
              alt="Mixed-media collage: torn handwritten letters, a dried poppy under glass, gold leaf"
              catalog="PL. VII"
              caption="Papaver & correspondence — mixed media, torn and re-assembled"
              rotate={1.4}
              depth={10}
              phase={0.8}
            />
          </Reveal>

          <Reveal className="approach-quote" delay={0.3}>
            <QuoteCard
              fa={fragments.forough}
              rotate={-1.6}
              depth={14}
              phase={1.7}
            />
            <Botanical variant="blue" className="approach-blue" />
          </Reveal>
        </div>
      </section>

      {/* ————————————————————— SELECTED WORKS ————————————————————— */}
      <section className="section works">
        <div className="container">
          <div className="section-head">
            <h2>
              Selected Works<span className="cinnabar-dot">.</span>
            </h2>
            <Link to="/projects" className="link-arrow">
              All projects <ArrowNE />
            </Link>
          </div>

          <div className="project-list">
            {projects.map((project, i) => (
              <Reveal key={project.slug} delay={i * 0.06}>
                <Link
                  to={`/projects/${project.slug}`}
                  className="project-row"
                >
                  <span className="project-no mono">{project.number}</span>
                  <h3 className="project-name">{project.name}</h3>
                  <span className="project-cat mono">{project.category}</span>
                  <span className="project-status mono">
                    {project.status}
                  </span>
                  <span className="project-arrow" aria-hidden="true">
                    <ArrowNE />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ————————————————————— INTERLUDE: PLATE ON PAPER ————————————————————— */}
      <section className="section interlude">
        <div className="container interlude-grid">
          <Reveal className="interlude-copy">
            <span className="label">
              <span className="idx">02</span> / Exhibit A
            </span>
            <h2 className="interlude-title display">
              A flower, rendered
              <br />
              in <em>characters.</em>
            </h2>
            <p className="prose" style={{ marginTop: 20 }}>
              The archive speaks two languages — ink and machine. This plate is
              printed live: a dense character field opening and closing like a
              specimen. Move across the paper and watch its contour answer.
            </p>
            <Botanical variant="pressed" className="interlude-botanical" />
            <Link to="/archive" className="link-arrow" style={{ marginTop: 30 }}>
              Enter the archive <ArrowNE />
            </Link>
          </Reveal>

          <Reveal className="interlude-plate" delay={0.15}>
            <PaperFragment
              className="interlude-paper"
              rotate={-0.7}
              depth={15}
              phase={2.1}
              tape
            >
              <AsciiField
                mode="specimen"
                cols={88}
                rows={36}
                paper
                label="Live ASCII botanical specimen opening and closing in characters"
              />
              <div className="interlude-caption mono">
                <span className="specimen__cat">PL. IV</span>
                <span>
                  Specimen in print — live type, ink on aged paper
                </span>
              </div>
            </PaperFragment>
          </Reveal>
        </div>
      </section>

      {/* ————————————————————— CLOSING ————————————————————— */}
      <section className="section closing">
        <div className="container closing-inner">
          <Reveal className="closing-copy">
            <span className="label">
              <span className="idx">03</span> / There is always more to explore
            </span>
            <h2 className="closing-title display">
              The archive
              <br />
              is never <em>complete.</em>
            </h2>
            <div className="closing-actions">
              <Link to="/archive" className="btn-solid">
                Enter the archive <ArrowNE />
              </Link>
              <Stamp text="THE ARCHIVE · IS NEVER COMPLETE · " center="№" />
            </div>
          </Reveal>

          <Reveal className="closing-artifact" delay={0.2}>
            <ChessArtifact />
            <span className="marginalia" style={{ marginTop: 18, textAlign: "center" }}>
              Mechanical king — five layers, one engraving.
              <br />
              Drag or use arrow keys.
            </span>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
