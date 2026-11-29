import React, { useEffect, useRef, useState } from "react";
import "./record.css";
import CardFx from "../common/CardFx";
import DotGrid from "../common/DotGrid";
import Fireworks from "../common/Fireworks";
import Aos from "aos";
import "aos/dist/aos.css";
Aos.init();

// Twinkling stars in each education card: x %, y %, size px, colour, delay s
// Firework bursts on the right side of each Education card: [x %, y %, radius px, tone, delay s]
const EDU_FIREWORKS = [
  [[84, 26, 30, "v", 0], [68, 70, 22, "c", -1.4], [93, 78, 18, "p", -2.8]],
  [[88, 30, 26, "c", -0.7], [70, 76, 20, "p", -2.1], [92, 72, 16, "v", -3.5]],
  [[82, 24, 28, "p", -1.1], [72, 72, 20, "v", -2.5], [94, 66, 18, "c", -3.9]],
];

// Content taken from Akib_Rahman_Resume.pdf
const EXPERIENCE = [
  {
    role: "QA & Product Management Support",
    org: "Tenels | Falaq Food",
    place: "Dhaka",
    date: "Jun 2026 – Present",
    year: 2026, // shown in the big rolling year while this card is on screen
    current: true,
    points: [
      ["Joined daily Scrum and business analysis meetings with client teams, defined ", "60+", " backlog items and tracked priority-based releases."],
      ["Prepared BRDs, acceptance criteria, business logic and QA checklists; executed UAT, sanity, smoke and regression testing and reported bugs in Jira."],
      ["Analysed Falaq Food's business and custom ERP/CRM system and authored ", "100+", " business & software requirements in Confluence."],
    ],
    tools: ["Scrum", "Jira", "Confluence", "UAT", "BRD"],
  },
  {
    role: "Business Analyst - Compliance",
    org: "First4Freelancers (MNC)",
    place: "Dhaka",
    date: "Dec 2024 – Mar 2026",
    year: 2025,
    points: [
      ["Analysed and maintained documents for ", "250+", " client files, meeting internal audit standards with high accuracy."],
      ["Managed and validated data & files in Excel, Google Sheets and Zoho to ensure data integrity and regulatory compliance."],
    ],
    tools: ["Excel", "Google Sheets", "Zoho", "Audit"],
  },
  {
    role: "Software Test Engineer (Internship)",
    org: "A1QA",
    place: "Remote",
    date: "May 2024 – Aug 2024",
    year: 2024,
    points: [
      ["Applied software testing techniques under the supervision of experienced QA mentors."],
      ["Prepared test plans, test scenarios and detailed bug reports in Jira."],
      ["Designed and executed manual test cases from business & functional requirements."],
    ],
    tools: ["Manual Testing", "Test Plans", "Jira"],
  },
  {
    role: "Assistant Director (IT)",
    org: "BRAC University Business Club (BizBee)",
    place: "Extracurricular",
    date: "May 2022 – Aug 2023",
    year: 2022,
    points: [["Managed the IT team and supported cross-functional teams to organise events & projects."]],
    tools: ["Leadership", "Event Ops"],
  },
];

const EDUCATION = [
  {
    degree: "B.Sc. in Computer Science & Engineering",
    school: "BRAC University",
    date: "2019 – 2024",
    grade: "CGPA 3.24",
    outOf: "/ 4.00",
  },
  {
    degree: "H.S.C, Science",
    school: "Cantonment College Jessore",
    date: "2016 – 2018",
    grade: "GPA 4.25",
    outOf: "/ 5.00",
  },
  {
    degree: "S.S.C, Science",
    school: "Zilla School Jessore",
    date: "2007 – 2016",
    grade: "GPA 5.00",
    outOf: "/ 5.00",
  },
];

// Render a bullet, highlighting the number in the middle (if any)
const Point = ({ parts }) => (
  <li>
    {parts.map((p, i) => (i === 1 ? <strong key={i}>{p}</strong> : <React.Fragment key={i}>{p}</React.Fragment>))}
  </li>
);

// Big year where each digit is a 0–9 column that rolls to the new digit
const RollingYear = ({ year }) => (
  <div className="xp-year" aria-hidden="true">
    {String(year)
      .split("")
      .map((d, i) => (
        <span className="xp-year__digit" key={i}>
          <span className="xp-year__col" style={{ "--d": d }}>
            {"0123456789".split("").map((n) => (
              <i key={n}>{n}</i>
            ))}
          </span>
        </span>
      ))}
  </div>
);

const Record = () => {
  const [active, setActive] = useState(0); // experience card currently in focus
  const listRef = useRef(null);

  // The card at the middle of the screen is active and sets the year: the last card
  // whose top has passed the middle of the screen (the first card until then).
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const items = listRef.current ? Array.from(listRef.current.children) : [];
      const line = window.innerHeight * 0.5;
      let idx = 0;
      items.forEach((el, i) => {
        if (el.getBoundingClientRect().top < line) idx = i;
      });
      setActive(idx);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="about" className="about">
      <DotGrid />
      <div className="about__inner">
        <header className="about__head" data-aos="fade-up" data-aos-duration="1000">
          <span className="about__eyebrow"><span className="dot" aria-hidden="true" />About me</span>
          <h2 className="about__title">
            Experience <span>&amp;</span> Education
          </h2>
          <p className="about__summary">
            Analytical, detail-oriented professional working across product management, QA and
            business analysis: turning business needs into clear requirements, and making sure
            what ships actually works.
          </p>
        </header>

        {/* ---------- Experience timeline ---------- */}
        <h3 className="about__group">
          <i className="fa fa-briefcase" aria-hidden="true" /> Work Experience
        </h3>
        <div className="xp-wrap">
        {/* pinned year on the left (top on phones) that rolls to the card in focus */}
        <div className="xp-wrap__year">
          <p className="xp-story__eyebrow">My story</p>
          <h3 className="xp-story__title">Let's go back in time.</h3>
          <RollingYear year={EXPERIENCE[active].year} />
        </div>
        <ol className="xp" ref={listRef}>
          {EXPERIENCE.map((job, idx) => (
            <li className={`xp__item${idx === active ? " is-on" : ""}`} key={job.role}>
              <span className={`xp__dot${job.current ? " xp__dot--live" : ""}`} aria-hidden="true" />
              <article className="about-card xp__card">
                <CardFx seed={idx} count={10} />
                <div className="about-card__body">
                <div className="xp__top">
                  <div>
                    <h4 className="xp__role">{job.role}</h4>
                    <p className="xp__org">
                      {job.org} <span className="xp__place">· {job.place}</span>
                    </p>
                  </div>
                  <span className={`pill${job.current ? " pill--live" : ""}`}>
                    <span className={job.current ? "pill__pulse" : "dot"} aria-hidden="true" />
                    {job.date}
                  </span>
                </div>
                <ul className="xp__points">
                  {job.points.map((parts, i) => (
                    <Point key={i} parts={parts} />
                  ))}
                </ul>
                <ul className="xp__tools" aria-label="Tools and skills">
                  {job.tools.map((t) => (
                    <li key={t}>
                      <span className="dot" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
                </div>
              </article>
            </li>
          ))}
        </ol>
        </div>

        {/* ---------- Education cards ---------- */}
        <h3 className="about__group">
          <i className="fa fa-graduation-cap" aria-hidden="true" /> Education
        </h3>
        <div className="edu">
          {EDUCATION.map((e, i) => (
            <article
              className="about-card edu__card"
              key={e.degree}
              data-aos="fade-up"
              data-aos-duration="900"
              data-aos-delay={i * 120}
            >
              <span className="edu__aurora" aria-hidden="true" />
              <Fireworks list={EDU_FIREWORKS[i % EDU_FIREWORKS.length]} />
              <div className="about-card__body">
              <span className="edu__date">
                <span className="dot" aria-hidden="true" />
                {e.date}
              </span>
              <h4 className="edu__degree">{e.degree}</h4>
              <p className="edu__school">{e.school}</p>
              <p className="edu__grade">
                {e.grade} <span>{e.outOf}</span>
              </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Record;
