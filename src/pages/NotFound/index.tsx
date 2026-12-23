import { Link } from "react-router-dom";
import AsciiField from "../../components/art/AsciiField";
import "../../styles/contact.css";

export default function NotFound() {
  return (
    <div className="notfound-page page-enter">
      <section className="container notfound-inner">
        <div className="notfound-copy">
          <span className="label">
            <span className="idx">404</span> — Specimen not found
          </span>
          <h1 className="notfound-title display">
            This drawer
            <br />
            is <em>empty.</em>
          </h1>
          <p className="notfound-text">
            The shelf you are looking for was never catalogued — or it has been
            moved deeper into the archive.
          </p>
          <div className="notfound-actions">
            <Link to="/" className="btn-solid">
              Return to the entrance
            </Link>
            <Link to="/archive" className="btn-ghost">
              Browse the archive
            </Link>
          </div>
        </div>
        <div className="notfound-field">
          <AsciiField
            mode="rain"
            cols={46}
            rows={20}
            label="Falling ASCII characters"
          />
          <span className="marginalia" style={{ marginTop: 14 }}>
            Characters falling through an empty drawer.
          </span>
        </div>
      </section>
    </div>
  );
}
