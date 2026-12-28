import { Link } from "react-router-dom";
import PageHeader from "../../components/ui/PageHeader";
import Reveal from "../../components/ui/Reveal";
import QuoteCard from "../../components/ui/QuoteCard";
import Stamp from "../../components/ui/Stamp";
import SpecimenPlate from "../../components/art/SpecimenPlate";
import { Botanical } from "../../components/art/Botanical";
import PaperFragment from "../../components/art/PaperFragment";
import { fragments } from "../../data/site";
import globeImg from "../../assets/images/hand-globe.webp";
import "../../styles/profile.css";

const interests = [
  { idx: "i", label: "Machine learning as a way of asking", meta: "Fadak" },
  { idx: "ii", label: "Data read as narrative", meta: "Toska" },
  { idx: "iii", label: "Seeing without showing", meta: "Faceblur" },
  { idx: "iv", label: "Software with a physical feel", meta: "Mokh_Zani" },
  { idx: "v", label: "Interfaces, type & motion", meta: "This archive" },
  { idx: "vi", label: "Reading, fragments, poetry", meta: "Ongoing" },
];

const inquiries = [
  "What does a system remember after its data is gone?",
  "Can an interface feel like an object rather than a screen?",
  "Where does analysis end and interpretation begin?",
  "What is the smallest true version of an idea?",
  "How much chaos does a dancing star require?",
];

const reading: { title: string; author: string }[] = [
  { title: "[ Title — to be added ]", author: "[ Author ]" },
  { title: "[ Title — to be added ]", author: "[ Author ]" },
  { title: "[ Title — to be added ]", author: "[ Author ]" },
];

export default function About() {
  return (
    <div className="about-page page-enter">
      <PageHeader
        index="02"
        eyebrow="Behind the mind"
        title="Behind the"
        titleAccent="Mind"
        intro="The person, the perspective, and the ideas behind the work. Personal facts are written as placeholders until they are supplied — nothing here is invented."
        meta="Profile · ongoing"
      >
        <Stamp text="THE MIND · BEHIND THE WORK · " center="A." />
      </PageHeader>

      {/* — manifesto — */}
      <section className="section container about-hero-grid">
        <Reveal className="about-plate" variant="left">
          <Botanical variant="engraving" className="about-engraving" />
          <SpecimenPlate
            src={globeImg}
            alt="A stone hand holding a glass sphere armillary containing pressed white flowers"
            catalog="PL. II"
            caption="The hand & the botanical globe — a pressed garden held in orbit"
            rotate={-1.2}
            sway={false}
            depth={9}
            phase={0.4}
          />
          <Botanical variant="blue" className="about-blue-specimen" />
        </Reveal>

        <div className="about-manifesto">
          <Reveal>
            <span className="label">
              <span className="idx">§ 1</span> Perspective
            </span>
            <div className="prose" style={{ marginTop: 20 }}>
              <p>
                I am <strong>[ full name ]</strong>, working from{" "}
                <strong>[ city ]</strong>. I build things that sit between
                analysis and artefact — programs that measure, interfaces that
                remember, and this archive that refuses to be finished.
              </p>
              <p>
                My work begins with unrest: a question that will not leave. I
                follow it into data, into code, into composition — and I document
                the trail as I go, because an undocumented experiment is a dream
                that evaporates on waking.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="about-pullquote">
            <p className="display about-camus">
              “{fragments.camus}”
            </p>
            <span className="label">— Albert Camus</span>
          </Reveal>

          <PaperFragment
            className="about-note"
            rotate={-2.2}
            depth={12}
            phase={1.1}
            label="READING NOTE / § 1"
            handwriting
          >
            <span>look twice. keep the question.</span>
          </PaperFragment>
        </div>
      </section>

      {/* — interests + inquiries — */}
      <section className="section container about-columns">
        <Reveal className="about-col">
          <div className="section-head">
            <h2>
              Focus<span className="cinnabar-dot">.</span>
            </h2>
            <span className="label">
              <span className="idx">§ 2</span> Interests
            </span>
          </div>
          <ul className="index-list">
            {interests.map((item) => (
              <li key={item.label}>
                <span className="il-idx">{item.idx}</span>
                <span className="il-label">{item.label}</span>
                <span className="il-meta">{item.meta}</span>
              </li>
            ))}
          </ul>
          <p className="marginalia" style={{ marginTop: 26 }}>
            Evidence column points at the work,
            <br />
            not at adjectives.
          </p>
        </Reveal>

        <Reveal className="about-col" delay={0.12}>
          <div className="section-head">
            <h2>
              Open <em>questions.</em>
            </h2>
            <span className="label">
              <span className="idx">§ 3</span> Inquiries
            </span>
          </div>
          <ul className="inquiry-list">
            {inquiries.map((q, i) => (
              <li key={q}>
                <span className="inquiry-no mono">Q.{String(i + 1).padStart(2, "0")}</span>
                <span className="inquiry-text">{q}</span>
              </li>
            ))}
          </ul>
          <div className="about-quote-slot">
            <QuoteCard
              fa={fragments.questions}
              rotate={1.1}
              depth={12}
              phase={1.9}
            />
          </div>
        </Reveal>
      </section>

      {/* — reading shelf — */}
      <section className="section about-reading">
        <div className="container about-reading-grid">
          <Reveal className="about-reading-head">
            <span className="label">
              <span className="idx">§ 4</span> The shelf
            </span>
            <h2 className="display about-reading-title">
              The pages I have <em>read.</em>
            </h2>
            <Botanical variant="pressed" className="about-reading-botanical" />
            <QuoteCard
              fa={fragments.pages}
              rotate={-1}
              depth={10}
              phase={2.4}
              className="about-reading-quote"
            />
          </Reveal>

          <Reveal className="shelf" delay={0.15} aria-label="Reading list placeholder">
            {reading.map((b, i) => (
              <div
                key={i}
                className="shelf-spine"
                style={{ ["--h" as string]: `${190 + ((i * 37) % 70)}px` }}
              >
                <span className="shelf-spine__title">{b.title}</span>
                <span className="shelf-spine__author">{b.author}</span>
              </div>
            ))}
            <div className="shelf-base mono">
              Shelf slot — three entries. Titles to be supplied.
            </div>
          </Reveal>
        </div>
      </section>

      {/* — cta — */}
      <section className="section container about-cta">
        <Reveal>
          <Link to="/projects" className="link-arrow">
            See what has been built <span aria-hidden="true">↗</span>
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
