
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { lazy, Suspense } from "react";
import ChessArtifact from "../../components/art/ChessArtifact/ChessArtifact";

const HomeScene = lazy(() => import("../../scenes/HomeScene"));

const projects = [
  {
    number: "01",
    name: "FADAK",
    category: "DATA SCIENCE / MACHINE LEARNING",
    path: "/projects/fadak",
  },
  {
    number: "02",
    name: "TOSKA",
    category: "DATA ANALYSIS / WEATHER",
    path: "/projects/toska",
  },
  {
    number: "03",
    name: "MOKH_ZANI",
    category: "PYTHON / DESKTOP APPLICATION",
    path: "/projects/mokh-zani",
  },
  {
    number: "04",
    name: "FACEBLUR",
    category: "COMPUTER VISION / OPENCV",
    path: "/projects/faceblur",
  },
];

function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-topline">
          <span>INDEPENDENT MIND / CREATIVE TECHNOLOGIST</span>
          <span>EST. 2026</span>
        </div>

        <div className="hero-content">
                    
            <div className="hero-copy">
            <span className="eyebrow">
                AN ONGOING STUDY OF IDEAS & SYSTEMS
            </span>

            <h1>
                Thought
                <br />
                into
                <br />
                <span>Form.</span>
            </h1>

            <p className="hero-description">
                Exploring the structures behind ideas, building systems
                from questions, and turning curiosity into creation.
            </p>

            <div className="hero-actions">
                <Link to="/projects" className="button-primary">
                EXPLORE WORKS <ArrowUpRight size={16} />
                </Link>

                <Link to="/about" className="text-link">
                THE MIND BEHIND IT
                </Link>
            </div>
            </div>


          <div className="hero-art">
            <Suspense fallback={<div className="home-scene" />}>
              <HomeScene />
            </Suspense>
          </div>
        </div>

        <div className="hero-bottom">
          <span>DESIGNED TO EXPLORE</span>
          <span className="scroll-indicator">
            SCROLL TO DISCOVER <ArrowDown size={14} />
          </span>
          <span>01 — 06</span>
        </div>
      </section>

      <section className="intro-section">
        <div className="section-index">01 / THE APPROACH</div>

        <div className="intro-content">
          <span className="eyebrow">THINK · BUILD · QUESTION</span>

          <h2>
            Curiosity is the
            <br />
            beginning of <span>creation.</span>
          </h2>

          <p>
            A space for ideas turned into experiments, problems
            turned into systems, and questions that lead somewhere
            unexpected.
          </p>

          <Link to="/about" className="underlined-link">
            MORE ABOUT ME <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      <section className="works-section">
        <div className="works-heading">
          <div>
            <span className="eyebrow">A SELECTION OF CREATIONS</span>
            <h2>Selected Works<span className="gold">.</span></h2>
          </div>

          <Link to="/projects" className="underlined-link">
            ALL PROJECTS <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <Link
              to={project.path}
              className="project-row"
              key={project.number}
            >
              <span className="project-number">{project.number}</span>
              <h3>{project.name}</h3>
              <span className="project-category">{project.category}</span>
              <ArrowUpRight className="project-arrow" size={20} />
            </Link>
          ))}
        </div>
      </section>

      <section className="closing-section">
        <div className="closing-inner">

          <div className="closing-content">
            <span className="eyebrow">
              THERE IS ALWAYS MORE TO EXPLORE
            </span>

            <h2>
              The archive
              <br />
              is never <span>complete.</span>
            </h2>

            <Link to="/archive" className="underlined-link">
              ENTER THE ARCHIVE <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="closing-artifact">
            <ChessArtifact />
          </div>

        </div>
      </section>
    </div>
  );
}

export default Home;
