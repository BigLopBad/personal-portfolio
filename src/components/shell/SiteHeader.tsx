import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";

const navigation = [
  { idx: "01", label: "Home", path: "/" },
  { idx: "02", label: "About", path: "/about" },
  { idx: "03", label: "Projects", path: "/projects" },
  { idx: "04", label: "Expertise", path: "/expertise" },
  { idx: "05", label: "Archive", path: "/archive" },
  { idx: "06", label: "Contact", path: "/contact" },
];

function ArrowNE() {
  return (
    <svg width="12" height="12" aria-hidden="true">
      <use href="#i-arrow-ne" />
    </svg>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  // lock scroll while open
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="site-header">
        <Link to="/" className="brand" aria-label="Personal Archive — home">
          <span className="brand-mark">A.</span>
          <span className="brand-caption">
            Personal
            <br />
            Archive
          </span>
        </Link>

        <nav className="main-nav" aria-label="Primary">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <span className="nav-idx" aria-hidden="true">
                {item.idx}
              </span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact" className="header-cta">
          Let&rsquo;s talk <ArrowNE />
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="bars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          {open ? "Close" : "Menu"}
        </button>
      </header>

      {/* full-screen editorial menu (mobile / narrow) */}
      <div
        id="site-menu"
        className={`menu-overlay ${open ? "open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Menu">
          {navigation.map((item, i) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              tabIndex={open ? 0 : -1}
              className={({ isActive }) =>
                isActive ? "menu-item active" : "menu-item"
              }
              style={{ "--i": i } as React.CSSProperties}
              onClick={() => setOpen(false)}
            >
              <span className="m-idx">{item.idx}</span>
              {item.label}
              <span className="m-arrow" aria-hidden="true">
                ↗
              </span>
            </NavLink>
          ))}
        </nav>

        <div className="menu-foot">
          <span className="label">Thought into form — est. 2026</span>
          <span className="label">
            <span className="idx">№</span> 001—006
          </span>
        </div>
      </div>
    </>
  );
}
