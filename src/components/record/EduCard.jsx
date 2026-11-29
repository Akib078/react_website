import React, { useEffect, useRef, useState } from "react";

// Faint study symbols that float up through each Education card:
// [symbol, x %, size px, duration s, delay s]
const GLYPHS = [
  [["∑", 70, 26, 11, 0], ["π", 86, 20, 13, -4], ["√x", 58, 16, 12, -8], ["∫", 92, 24, 14, -2], ["</>", 76, 14, 10, -6]],
  [["∞", 74, 24, 12, -1], ["Δ", 90, 18, 11, -5], ["π", 60, 16, 13, -9], ["{ }", 84, 16, 10, -3], ["∑", 66, 20, 14, -7]],
  [["√x", 82, 20, 11, -2], ["∫", 64, 24, 13, -6], ["%", 92, 16, 12, -10], ["λ", 72, 18, 10, -4], ["∞", 88, 22, 14, -8]],
];

const COUNT_MS = 1400;
const easeOut = (k) => 1 - Math.pow(1 - k, 3);

// One Education card: a light beam runs around the border, symbols float up in the
// background, a spotlight follows the mouse, and once the card is in view the grade
// counts up while the ring beside it fills to grade / out-of.
const EduCard = ({ e, i }) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const value = parseFloat(e.grade.replace(/[^\d.]/g, ""));
  const max = parseFloat(e.outOf.replace(/[^\d.]/g, ""));
  const label = e.grade.replace(/[\d.]+/, "").trim(); // "CGPA" / "GPA"
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.45 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(value);
      return;
    }
    let raf = 0;
    const t0 = performance.now() + i * 150; // same stagger as the ring
    const step = (now) => {
      const k = Math.min(1, Math.max(0, (now - t0) / COUNT_MS));
      setShown(value * easeOut(k));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, i]);

  const onMove = (ev) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${ev.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${ev.clientY - r.top}px`);
  };

  return (
    <article
      ref={ref}
      className={`about-card edu__card${inView ? " is-in" : ""}`}
      style={{ "--p": value / max, "--i": i }}
      onMouseMove={onMove}
    >
      <span className="edu__aurora" aria-hidden="true" />
      <span className="edu__beam" aria-hidden="true" />
      <span className="edu__spot" aria-hidden="true" />
      <span className="edu__glyphs" aria-hidden="true">
        {GLYPHS[i % GLYPHS.length].map(([g, x, size, dur, delay], k) => (
          <i key={k} style={{ left: `${x}%`, fontSize: `${size}px`, "--dur": `${dur}s`, "--delay": `${delay}s` }}>
            {g}
          </i>
        ))}
      </span>
      <div className="about-card__body">
        <span className="edu__date">
          <span className="dot" aria-hidden="true" />
          {e.date}
        </span>
        <h4 className="edu__degree">{e.degree}</h4>
        <p className="edu__school">{e.school}</p>
        <div className="edu__foot">
          <p className="edu__grade" aria-label={`${e.grade} ${e.outOf}`}>
            <span aria-hidden="true">
              {label} <b>{shown.toFixed(2)}</b>
            </span>{" "}
            <span className="edu__out" aria-hidden="true">{e.outOf}</span>
          </p>
          <span className="edu__ring" aria-hidden="true">
            <svg viewBox="0 0 64 64">
              <defs>
                <linearGradient id={`edu-ring-${i}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#6c63ff" />
                  <stop offset="1" stopColor="#00d4ff" />
                </linearGradient>
              </defs>
              <circle className="edu__ring-track" cx="32" cy="32" r="27" />
              <circle
                className="edu__ring-fill"
                cx="32"
                cy="32"
                r="27"
                pathLength="100"
                stroke={`url(#edu-ring-${i})`}
              />
            </svg>
            <i className="fa fa-graduation-cap" />
          </span>
        </div>
      </div>
    </article>
  );
};

export default EduCard;
