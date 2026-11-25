import React, { useEffect, useState } from "react";
import "../certifications/certifications.css"; // shared full-size viewer styles
import "./project.css";
import CardFx from "../common/CardFx";
import DotGrid from "../common/DotGrid";
import {
  SiJira,
  SiSelenium,
  SiGithub,
  SiConfluence,
  SiFigma,
  SiPostman,
  SiGoogledocs,
  SiJavascript,
} from "react-icons/si";
import {
  TbChartHistogram,
  TbFileExcel,
  TbSql,
  TbArrowUpRight,
  TbTerminal2,
  TbZoomIn,
  TbX,
} from "react-icons/tb";

import shotErp from "../pic/projects/falaq-erp.jpg";
import shotStorefront from "../pic/projects/falaq-storefront.jpg";
import shotOla from "../pic/projects/ola.jpg";
import shotCoffee from "../pic/projects/maven-coffee.jpg";
import shotBooker from "../pic/projects/restful-booker.jpg";

import Aos from "aos";
import "aos/dist/aos.css";
Aos.init();

// Tool logos (brand colours) shown on the project cards
const T = {
  confluence: { name: "Confluence", Icon: SiConfluence, color: "#2684FF" },
  jira: { name: "Jira", Icon: SiJira, color: "#2684FF" },
  github: { name: "GitHub", Icon: SiGithub, color: "var(--heading)" },
  figma: { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
  selenium: { name: "Selenium", Icon: SiSelenium, color: "#43B02A" },
  excel: { name: "Excel", Icon: TbFileExcel, color: "#21A366" },
  postman: { name: "Postman", Icon: SiPostman, color: "#FF6C37" },
  powerbi: { name: "Power BI", Icon: TbChartHistogram, color: "#F2C811" },
  sql: { name: "SQL", Icon: TbSql, color: "#4FA3E0" },
  docs: { name: "Google Docs", Icon: SiGoogledocs, color: "#4285F4" },
  javascript: { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  newman: { name: "Newman", Icon: TbTerminal2, color: "#E6E6EA" },
};

// Projects from Akib_Rahman_Resume.pdf (links taken from the resume)
const PROJECTS = [
  {
    title: "Falaq Food — ERP/CRM Software Management",
    category: "Business Analysis · Product Management",
    summary:
      "Analysed business workflows and pain points to shape a custom ERP/CRM, taking it from requirements and backlog to tested releases.",
    stats: [
      { value: "80+", label: "Requirements" },
      { value: "30+", label: "Backlog items" },
      { value: "400+", label: "Test cases" },
    ],
    tools: ["Jira", "Confluence", "GitHub", "UAT"],
    icons: [T.confluence, T.jira, T.github, T.figma],
    link: "https://github.com/Akib078/Falaq_Food_Business_Analysis",
    image: shotErp,
  },
  {
    title: "Falaq Food E-Commerce — Software Testing",
    category: "QA & Automation",
    summary:
      "End-to-end testing of key storefront workflows, plus a Selenium (Java) suite to speed up regression.",
    stats: [
      { value: "40+", label: "Test cases" },
      { value: "E2E", label: "& UAT" },
    ],
    tools: ["Selenium", "Java", "Jira", "Test Plan"],
    icons: [T.selenium, T.excel, T.jira, T.postman],
    link: "https://github.com/Akib078/Falaq_Food_Storefront_Testing/",
    image: shotStorefront,
  },
  {
    title: "OLA — Growth & Business Analysis",
    category: "Business Intelligence",
    summary:
      "Cleaned ride data and built interactive dashboards on bookings, cancellations and revenue, backed by SQL analysis.",
    stats: [
      { value: "10K+", label: "Ride records" },
      { value: "SQL", label: "Behaviour analysis" },
    ],
    tools: ["Power BI", "SQL", "Excel", "Power Query"],
    icons: [T.powerbi, T.excel, T.sql],
    link: "https://github.com/Akib078/OLA_Data_Analysis",
    image: shotOla,
  },
  {
    title: "Maven Coffee Shop — Data Analysis",
    category: "Data Analysis",
    summary:
      "Turned 150,000 sales rows into an interactive Excel dashboard tracking sales, revenue, product performance and customer trends.",
    stats: [
      { value: "150K", label: "Sales rows" },
      { value: "1", label: "Interactive dashboard" },
    ],
    tools: ["Excel", "Power Query", "Pivot Tables"],
    icons: [T.excel, T.docs],
    link: "https://github.com/Akib078/Maven_Coffee_Analysis",
    image: shotCoffee,
  },
  {
    title: "Restful Booker — REST API Testing & Automation",
    category: "API Testing · Automation",
    summary:
      "Tested a booking REST API with POST, GET, PUT and DELETE in Postman, automated response checks with JavaScript assertions and ran the collection with Newman for reports.",
    stats: [
      { value: "CRUD", label: "All 4 methods" },
      { value: "JS", label: "Automated assertions" },
      { value: "Newman", label: "CLI test reports" },
    ],
    tools: ["REST API", "Postman", "JavaScript", "Newman"],
    icons: [T.postman, T.javascript, T.newman],
    link: "https://github.com/Akib078/Booking_API_Testing",
    image: shotBooker,
  },
];

// Soft spotlight that follows the mouse inside a card
const trackSpotlight = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

const Project = () => {
  const [open, setOpen] = useState(null); // screenshot shown full-size

  // Close the full-size view with Escape, and stop the page scrolling behind it
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  // "Closed book" cards: the details page starts folded over the photo page, showing
  // a cover. Once the whole card is on screen the cover swings open (CSS transition on
  // .is-open). It closes again only when the card drops back below the screen, so
  // scrolling down past it a second time replays the opening. After the page has
  // finished turning, .is-flat settles the card back into the single-card layout.
  useEffect(() => {
    const cards = Array.from(document.querySelectorAll(".project-card"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia("(max-width: 900px)");
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      cards.forEach((card) => {
        if (reduce.matches || narrow.matches) {
          card.classList.add("is-open", "is-flat", "is-merged");
          return;
        }
        const r = card.getBoundingClientRect();
        const fullyInView = r.top >= 0 && r.bottom <= vh;
        const tallAndReached = r.height > vh * 0.9 && r.top <= vh * 0.1; // card taller than screen
        if (fullyInView || tallAndReached) card.classList.add("is-open");
        else if (r.top > vh) {
          clearTimeout(card.mergeTimer);
          card.classList.remove("is-open", "is-flat", "is-merged");
        }
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    // page finished opening -> merge into one card
    const onTurned = (e) => {
      if (e.propertyName !== "transform" || !e.target.classList.contains("project-card__page")) return;
      const card = e.target.closest(".project-card");
      if (!card.classList.contains("is-open")) return;
      card.classList.add("is-flat"); // one-card background fades in, columns resize
      // once it has faded in, drop the two pages' own backgrounds so no seam shows
      clearTimeout(card.mergeTimer);
      card.mergeTimer = setTimeout(() => {
        if (card.classList.contains("is-flat")) card.classList.add("is-merged");
      }, 650);
    };
    cards.forEach((c) => c.addEventListener("transitionend", onTurned));

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cards.forEach((c) => c.removeEventListener("transitionend", onTurned));
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="projects" className="projects">
      <DotGrid />
      <div className="projects__inner">
        <header className="projects__head" data-aos="fade-up" data-aos-duration="1000">
          <span className="projects__eyebrow">
            <span className="projects__dot" aria-hidden="true" />
            Projects
          </span>
          <h2 className="projects__title">
            Featured <span>Projects</span>
          </h2>
          <p className="projects__summary">
            Real work across business analysis, QA and data: from requirements and test suites
            to dashboards that drive decisions.
          </p>
        </header>

        <div className="projects__list">
          {PROJECTS.map((p, i) => (
            <article
              key={p.title}
              className="project-card"
              style={{ "--brand": p.icons[0].color }}
              onMouseMove={trackSpotlight}
            >
              {/* single-card background, faded in after the page has opened */}
              <span className="project-card__flatbg" aria-hidden="true">
                <CardFx seed={i + 2} count={7} />
              </span>

              {/* left page: screenshot in a small tilted browser-window frame */}
              <div className="project-card__left project-card__sheet">
              <CardFx seed={i + 2} count={5} />
              <span className="project-card__spotlight" aria-hidden="true" />
              <div className="project-card__media">
                <span className="project-card__glow" aria-hidden="true" />
                <button
                  type="button"
                  className="project-card__frame"
                  onClick={() => setOpen(p)}
                  aria-label={`View the ${p.title} screenshot full size`}
                >
                  <span className="project-card__bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="project-card__shot">
                    <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
                  </span>
                  <span className="project-card__zoom" aria-hidden="true">
                    <TbZoomIn />
                    View full size
                  </span>
                </button>
              </div>
              </div>

              {/* right page: turns like a book page — details on the front, cover on the back */}
              <div className="project-card__page">
              <div className="project-card__body project-card__sheet">
                <CardFx seed={i + 5} count={4} />
                {React.createElement(p.icons[0].Icon, {
                  className: "project-card__watermark",
                  "aria-hidden": true,
                })}
                <div className="project-card__top">
                  <span className="project-card__category">
                    <span className="projects__dot" aria-hidden="true" />
                    {p.category}
                  </span>
                  <span className="project-card__num">{String(i + 1).padStart(2, "0")}</span>
                </div>

                <ul className="project-card__icons" aria-label="Tools used">
                  {p.icons.map(({ name, Icon, color }) => (
                    <li key={name} className="project-card__icon" title={name} style={{ color }}>
                      <Icon aria-hidden="true" />
                      <span className="project-card__icon-name">{name}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="project-card__title">{p.title}</h3>
                <p className="project-card__summary">{p.summary}</p>

                <dl className="project-card__stats">
                  {p.stats.map((s) => (
                    <div key={s.label}>
                      <dt>{s.value}</dt>
                      <dd>{s.label}</dd>
                    </div>
                  ))}
                </dl>

                <div className="project-card__footer">
                  <ul className="project-card__tools" aria-label="Tools used">
                    {p.tools.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <a
                    className="project-card__link"
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${p.title} on GitHub`}
                  >
                    <SiGithub aria-hidden="true" />
                    View project
                    <TbArrowUpRight className="project-card__arrow" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="project-card__cover" aria-hidden="true">
                {React.createElement(p.icons[0].Icon, { className: "project-card__cover-mark" })}
                <span className="project-card__cover-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="project-card__cover-cat">{p.category}</span>
                <span className="project-card__cover-title">{p.title}</span>
                <span className="project-card__cover-icons">
                  {p.icons.map(({ name, Icon, color }) => (
                    <Icon key={name} style={{ color }} />
                  ))}
                </span>
              </div>
              </div>
            </article>
          ))}
        </div>

        <div className="projects__more" data-aos="fade-up" data-aos-duration="900">
          <a href="https://github.com/Akib078" target="_blank" rel="noopener noreferrer">
            <SiGithub aria-hidden="true" />
            See more on GitHub
            <TbArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* full-size viewer (styles shared with the certificate viewer) */}
      {open && (
        <div
          className="cert-viewer"
          role="dialog"
          aria-modal="true"
          aria-label={`${open.title} screenshot`}
          onClick={() => setOpen(null)}
        >
          <button
            type="button"
            className="cert-viewer__close"
            onClick={() => setOpen(null)}
            aria-label="Close"
            autoFocus
          >
            <TbX />
          </button>
          <figure className="cert-viewer__figure" onClick={(e) => e.stopPropagation()}>
            <img src={open.image} alt={`${open.title} screenshot`} />
            <figcaption>{open.title}</figcaption>
          </figure>
        </div>
      )}
    </section>
  );
};

export default Project;
