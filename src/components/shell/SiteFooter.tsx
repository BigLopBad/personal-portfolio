import { Link } from "react-router-dom";
import { site } from "../../data/site";

const footerNav = [
  { idx: "01", label: "Home", path: "/" },
  { idx: "02", label: "About", path: "/about" },
  { idx: "03", label: "Projects", path: "/projects" },
  { idx: "04", label: "Expertise", path: "/expertise" },
  { idx: "05", label: "Archive", path: "/archive" },
  { idx: "06", label: "Contact", path: "/contact" },
];

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <p className="footer-statement">
            The archive is never <em>complete.</em>
          </p>
          <div className="social-row" style={{ marginTop: 28 }}>
            {site.socials.map((s) =>
              s.href ? (
                <a
                  key={s.id}
                  className="social-chip available"
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <svg aria-hidden="true">
                    <use href={`#i-${s.id}`} />
                  </svg>
                  {s.label}
                </a>
              ) : (
                <span
                  key={s.id}
                  className="social-chip"
                  title="Link to be added"
                >
                  <svg aria-hidden="true">
                    <use href={`#i-${s.id}`} />
                  </svg>
                  {s.label}
                  <span className="tbd">· tbd</span>
                </span>
              )
            )}
          </div>
        </div>

        <div className="footer-col">
          <h4>Index</h4>
          <ul>
            {footerNav.map((item) => (
              <li key={item.path}>
                <Link to={item.path}>
                  <span className="f-idx">{item.idx}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Colophon</h4>
          <ul>
            <li>
              <span style={{ color: "var(--bone-2)", fontSize: 13 }}>
                Set in Playfair Display, DM Sans, IBM&nbsp;Plex&nbsp;Mono
                &amp; Caveat. Persian in Vazirmatn.
              </span>
            </li>
            <li>
              <span style={{ color: "var(--bone-2)", fontSize: 13 }}>
                Built with React, canvas and curiosity — no templates were
                harmed.
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          Personal Archive <span className="sep-dot">©</span> {year}
        </span>
        <span>Built with curiosity.</span>
        <a
          href="#top"
          className="to-top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          Back to top
          <svg width="12" height="12" aria-hidden="true">
            <use href="#i-arrow-up" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
