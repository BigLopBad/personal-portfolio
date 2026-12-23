
import { NavLink, Outlet } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import "../App.css";

const navigation = [
  { label: "HOME", path: "/" },
  { label: "ABOUT", path: "/about" },
  { label: "PROJECTS", path: "/projects" },
  { label: "EXPERTISE", path: "/expertise" },
  { label: "ARCHIVE", path: "/archive" },
  { label: "CONTACT", path: "/contact" },
];

function App() {
  return (
    <>
      <header className="site-header">
        <NavLink to="/" className="brand">
          <span className="brand-mark">A.</span>
          <span className="brand-caption">
            PERSONAL
            <br />
            ARCHIVE
          </span>
        </NavLink>

        <nav className="main-nav">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <a
          href="mailto:hello@example.com"
          className="header-contact"
        >
          LET'S TALK <ArrowUpRight size={14} />
        </a>
      </header>

      <Outlet />

      <footer className="site-footer">
        <span>PERSONAL ARCHIVE © 2026</span>
        <span>BUILT WITH CURIOSITY.</span>
      </footer>
    </>
  );
}

export default App;
