import PageHeader from "../../components/ui/PageHeader";
import Reveal from "../../components/ui/Reveal";
import QuoteCard from "../../components/ui/QuoteCard";
import Stamp from "../../components/ui/Stamp";
import AsciiField from "../../components/art/AsciiField";
import { site, fragments } from "../../data/site";
import "../../styles/contact.css";

export default function Contact() {
  return (
    <div className="contact-page page-enter">
      <PageHeader
        index="06"
        eyebrow="Open channel"
        title="Let&rsquo;s"
        titleAccent="Correspond"
        intro="For meaningful conversations, collaborations, and new possibilities. The channel below is prepared — only the address is missing."
        meta="Response ritual: slow, considered, human"
      >
        <Stamp text="OPEN · CHANNEL · ALWAYS · " center="✉" />
      </PageHeader>

      <section className="container contact-main">
        {/* email slot */}
        <Reveal className="contact-email">
          {site.emailIsPlaceholder ? (
            <div className="contact-email__slot slot">
              <span className="slot__tag">Address slot — placeholder</span>
              <p className="contact-email__address">
                [ your@email.com ]
              </p>
              <p className="contact-email__hint">
                Replace <code>email</code> in{" "}
                <code>src/data/site.ts</code> — the button below will light up
                automatically.
              </p>
            </div>
          ) : (
            <a className="contact-email__live" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          )}
        </Reveal>

        {/* channels */}
        <Reveal className="contact-channels" delay={0.12}>
          <div className="section-head">
            <h2>
              Channels<span className="cinnabar-dot">.</span>
            </h2>
            <span className="label">Where to find me</span>
          </div>

          <ul className="contact-channel-list">
            <li className="contact-channel">
              <span className="contact-channel__no mono">C-01</span>
              <span className="contact-channel__label">Email</span>
              <span className="contact-channel__value mono">
                {site.emailIsPlaceholder ? "— address pending" : site.email}
              </span>
            </li>
            {site.socials.map((s, i) => (
              <li key={s.id} className="contact-channel">
                <span className="contact-channel__no mono">
                  C-{String(i + 2).padStart(2, "0")}
                </span>
                <span className="contact-channel__label">{s.label}</span>
                <span className="contact-channel__value mono">
                  {s.href ? (
                    <a href={s.href} target="_blank" rel="noreferrer noopener">
                      open ↗
                    </a>
                  ) : (
                    "— link pending"
                  )}
                </span>
              </li>
            ))}
            <li className="contact-channel">
              <span className="contact-channel__no mono">C-06</span>
              <span className="contact-channel__label">Response time</span>
              <span className="contact-channel__value mono">
                — to be supplied
              </span>
            </li>
          </ul>
        </Reveal>
      </section>

      {/* transmission + fragment */}
      <section className="section contact-lower">
        <div className="container contact-lower-grid">
          <Reveal className="contact-transmission">
            <span className="label">
              <span className="idx">FIG. 09</span> — Transmission plate
            </span>
            <div className="contact-dial">
              <AsciiField
                mode="glyph"
                cols={64}
                rows={24}
                label="Rotating ASCII dial"
              />
              <span className="contact-dial__cap mono">
                Listening on all frequencies — try moving across the plate
              </span>
            </div>
          </Reveal>

          <Reveal className="contact-fragment" delay={0.15}>
            <QuoteCard
              fa={fragments.tears}
              en={fragments.tearsEn}
              attribution="Fragment"
              rotate={1.4}
            />
            <p className="marginalia" style={{ marginTop: 30 }}>
              Correspondence is a slow art.
              <br />
              Letters welcome; haste forgiven.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
