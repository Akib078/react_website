import React, { useEffect, useRef, useState } from "react";
import "./header.css";
import logo from "../pic/logo.png";

// The build uses relative asset paths (homepage "./"). A relative url() inside a CSS variable
// is resolved from the stylesheet folder, which breaks the logo in production, so make it absolute.
const logoUrl = new URL(logo, document.baseURI).href;

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("home");
  const lastY = useRef(0);
  // Night (dark) is the default; morning (light) is remembered in localStorage.
  // public/index.html sets data-theme before React loads, so read it from there.
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "dark"
  );

  useEffect(() => {
    const html = document.documentElement;
    html.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {
      /* storage blocked: the theme just will not be remembered */
    }
  }, [theme]);

  const toggleTheme = () => {
    const html = document.documentElement;
    // smooth colour fade only while switching (not on every hover)
    html.classList.add("theme-anim");
    setTheme((t) => (t === "dark" ? "light" : "dark"));
    window.setTimeout(() => html.classList.remove("theme-anim"), 500);
  };
  const isLight = theme === "light";

  // Darker on scroll; hide while scrolling down, show again when scrolling up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 10);
      setHidden(y > lastY.current && y > 120);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Underline follows the section currently in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu with Escape
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const shellClass = [
    "navbar-shell",
    scrolled && "is-scrolled",
    hidden && !open && "is-hidden",
    open && "is-open",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={shellClass}>
      <nav className="navbar-pill" aria-label="Main navigation">
        <a href="#home" className="navbar-brand" aria-label="Akib Rahman, back to top">
          <span
            className="navbar-logo"
            role="img"
            aria-label="Akib Rahman"
            style={{ "--logo-url": `url(${logoUrl})` }}
          />
        </a>

        <ul className="navbar-links">
          {LINKS.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} className={`nav-link${active === id ? " is-active" : ""}`}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar-actions">
        {/* day/night switch: sun + clouds by day, the sun slides over and becomes a moon at night */}
        <button
          type="button"
          role="switch"
          aria-checked={!isLight}
          className={`theme-switch ${isLight ? "is-day" : "is-night"}`}
          onClick={toggleTheme}
          aria-label="Night mode"
          title={isLight ? "Switch to night mode" : "Switch to morning mode"}
        >
          <span className="theme-switch__stars" aria-hidden="true">
            <i></i><i></i><i></i><i></i><i></i>
          </span>
          <span className="theme-switch__clouds" aria-hidden="true">
            <i></i><i></i><i></i><i></i>
          </span>
          <span className="theme-switch__knob" aria-hidden="true">
            <i></i><i></i><i></i>
          </span>
        </button>

        <button
          type="button"
          className={`navbar-toggle${open ? " is-open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="hamburger" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
        </div>
      </nav>

      <div id="mobile-menu" className="mobile-menu">
        {LINKS.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={active === id ? "is-active" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </div>
    </header>
  );
}

export default Header;
