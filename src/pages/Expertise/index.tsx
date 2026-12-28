import { Link } from "react-router-dom";
import PageHeader from "../../components/ui/PageHeader";
import Reveal from "../../components/ui/Reveal";
import Marquee from "../../components/ui/Marquee";
import AsciiField from "../../components/art/AsciiField";
import { instruments, method, families } from "../../data/expertise";
import "../../styles/profile.css";

const familyGlyph: Record<string, string> = {
  Language: "⟦L⟧",
  System: "⟦S⟧",
  Inquiry: "⟦Q⟧",
  Craft: "⟦C⟧",
};

export default function Expertise() {
  return (
    <div className="expertise-page page-enter">
      <PageHeader
        index="04"
        eyebrow="Knowledge & craft"
        title="The"
        titleAccent="Cabinet"
        intro="Disciplines as instruments — no progress bars, no invented percentages. Each drawer lists what it is, what it is for, and where it has actually been used."
        meta={`${instruments.length} instruments · evidence listed`}
      >
        <div className="cabinet-key mono">
          {families.map((f) => (
            <span key={f} className="cabinet-key__item">
              <span className="cabinet-key__glyph">{familyGlyph[f]}</span>
              {f}
            </span>
          ))}
        </div>
      </PageHeader>

      {/* — method strip — */}
      <section className="container method-strip">
        {method.map((m, i) => (
          <Reveal key={m.step} className="method-step" delay={i * 0.08}>
            <span className="method-step__no mono">{m.step}</span>
            <h3 className="method-step__label">{m.label}</h3>
            <p className="method-step__note mono">{m.note}</p>
          </Reveal>
        ))}
      </section>

      {/* — computational exhibit — */}
      <section className="section container computational-lab">
        <Reveal className="computational-lab__copy">
          <span className="label">
            <span className="idx">EXHIBIT / 01</span> Computation as a material
          </span>
          <h2 className="display computational-lab__title">
            A field that <em>answers.</em>
          </h2>
          <p className="prose">
            Two waves meet on a character grid. Move the pointer, or focus the
            plate and use the arrow keys, to disturb the interference pattern.
            The drawing is generated in the browser — no video, no pre-rendered
            frames.
          </p>
          <div className="computational-lab__legend mono">
            <span>INPUT · POINTER / KEYS</span>
            <span>OUTPUT · DENSITY / TONE</span>
            <span>MODE · INTERFERENCE</span>
          </div>
        </Reveal>
        <Reveal className="computational-lab__plate" delay={0.15}>
          <AsciiField
            mode="computational"
            cols={92}
            rows={38}
            interactive
            seed={7}
            label="Interactive computational ASCII interference field"
          />
          <div className="computational-lab__readout mono" aria-hidden="true">
            <span>GRID · LIVE</span>
            <span>24 FPS · CANVAS</span>
            <span>REDUCED MOTION · STATIC</span>
          </div>
        </Reveal>
      </section>

      {/* — the cabinet — */}
      <section className="section container">
        <div className="section-head">
          <h2>
            Instruments<span className="cinnabar-dot">.</span>
          </h2>
          <span className="label">Hover a drawer — evidence inside</span>
        </div>

        <div className="instrument-grid">
          {instruments.map((inst, i) => (
            <Reveal
              key={inst.no}
              className="instrument"
              delay={(i % 4) * 0.06}
            >
              <div className="instrument__top">
                <span className="instrument__glyph" aria-hidden="true">
                  {inst.glyph}
                </span>
                <span className="instrument__no mono">{inst.no}</span>
              </div>
              <h3 className="instrument__title">{inst.title}</h3>
              <p className="instrument__desc">{inst.description}</p>
              <div className="instrument__foot mono">
                <span className="instrument__family">{inst.family}</span>
                <span className="instrument__evidence">↳ {inst.evidence}</span>
              </div>
            </Reveal>
          ))}

          <Reveal className="instrument instrument--next" delay={0.1}>
            <div className="instrument__top">
              <span className="instrument__glyph instrument__glyph--next" aria-hidden="true">
                ＋
              </span>
              <span className="instrument__no mono">I—?</span>
            </div>
            <h3 className="instrument__title">Next instrument</h3>
            <p className="instrument__desc">
              The cabinet grows when a discipline earns a drawer. [ Suggest a
              direction — to be supplied. ]
            </p>
            <div className="instrument__foot mono">
              <span className="instrument__family">Vacant</span>
              <span className="instrument__evidence">↳ Ongoing</span>
            </div>
          </Reveal>
        </div>
      </section>

      <Marquee
        items={[
          "Observe — Question — Prototype — Document",
          "Evidence over adjectives",
          "The cabinet is never finished",
        ]}
        duration={50}
        separator="◇"
      />

      <section className="section container expertise-outro">
        <Reveal>
          <p className="display expertise-outro__text">
            Tools change. The habit of
            <em> looking twice</em> does not.
          </p>
          <div style={{ marginTop: 34 }}>
            <Link to="/projects" className="link-arrow">
              See the instruments at work
              <span aria-hidden="true"> ↗</span>
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
