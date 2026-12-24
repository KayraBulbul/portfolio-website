import { Link, NavLink, useLocation } from "react-router-dom";
import { toggleTheme } from "../lib/theme";

export default function Navbar() {
  const [section, slug] = useLocation().pathname.split("/").filter(Boolean);

  return (
    <header className="page site-header">
      <div className="prompt">
        <Link to="/" className="prompt__host">
          kayra-bulbul:~
        </Link>
        <span className="prompt__path">
          {section && (
            <>
              /<Link to={`/${section}`}>{section}</Link>
            </>
          )}
          {slug && `/${slug}`}
        </span>
      </div>
      <nav aria-label="Primary" className="site-nav">
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/devlog">Devlog</NavLink>
        <a href="/Kayra_Bulbul_Resume.pdf" target="_blank" rel="noreferrer">
          Resume
        </a>
        <button type="button" onClick={toggleTheme} title="Switch between light and dark">
          Theme
        </button>
      </nav>
    </header>
  );
}
