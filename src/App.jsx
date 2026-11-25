import { useEffect, useState } from "react";
import "./App.css";
const pages = [
  ["/", "Home"],
  ["/about", "About"],
  ["/services", "Services"],
  ["/careers", "Careers"],
  ["/contact-us", "Contact"],
];
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import Careers from "./pages/Careers.jsx";
import Contact from "./pages/Contact.jsx";
import Link from "./components/Link.jsx";
function current() {
  const p = window.location.hash.slice(1) || window.location.pathname;
  return pages.some(([url]) => url === p) ? p : "/";
}
export default function App() {
  const [page, setPage] = useState(current);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    function change() {
      setPage(current());
      setMenu(false);
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    document.title =
      (pages.find(([p]) => p === page)?.[1] || "Home") + " | Pillars Transport";
  }, [page]);
  const View =
    {
      "/": Home,
      "/about": About,
      "/services": Services,
      "/careers": Careers,
      "/contact-us": Contact,
    }[page] || Home;
  return (
    <>
      <a
        className="skip"
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main-content").focus();
        }}
      >
        Skip to content
      </a>
      <div className="top">
        <div className="wrap">TRANSPORTATION / LOGISTICS / CAREERS</div>
      </div>
      <header className="wrap nav">
        <Link to="/" className="brand">
          <span className="mark">PT</span>
          <span className="brandWords">
            Pillars <em>Transport</em>
          </span>
        </Link>
        <button
          type="button"
          className="menu"
          aria-expanded={menu}
          aria-controls="navigation"
          onClick={() => setMenu(!menu)}
        >
          Menu
        </button>
        <nav
          id="navigation"
          aria-label="Main navigation"
          className={"links" + (menu ? " open" : "")}
        >
          {pages
            .filter(([url]) => url !== "/services")
            .map(([url, label]) => (
              <a
                key={url}
                href={"#" + url}
                aria-current={page === url ? "page" : undefined}
              >
                {label}
              </a>
            ))}
          <Link to="/contact-us" className="btn">
            Get a quote ↗
          </Link>
        </nav>
      </header>
      <main id="main-content" tabIndex={-1}>
        <View key={page} />
      </main>
      <footer className="footer">
        <div className="wrap">
          <div>
            <strong>PILLARS TRANSPORT</strong>
            <small>
              © {new Date().getFullYear()} Pillars Transport. Website preview.
            </small>
          </div>
          <nav aria-label="Footer navigation">
            {pages
              .filter(([url]) => url !== "/services")
              .map(([url, label]) => (
                <Link key={url} to={url}>
                  {label}
                </Link>
              ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
