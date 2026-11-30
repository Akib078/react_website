import React, { useEffect, useRef, useState } from "react";
import "./contact.css";
import {
  TbMail,
  TbPhone,
  TbMapPin,
  TbCalendarCheck,
  TbSend,
} from "react-icons/tb";
import DotGrid from "../common/DotGrid";
import Sparkles from "../common/Sparkles";

const EMAIL = "rahmanakib03@gmail.com";

const DETAILS = [
  { Icon: TbMapPin, label: "Location", value: "Mohakhali, Dhaka" },
  { Icon: TbMail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { Icon: TbPhone, label: "Phone", value: "01534363363", href: "tel:+8801534363363" },
  { Icon: TbCalendarCheck, label: "Open Hours", value: "Mon - Sun: 24/7" },
];

// Twinkling star sparkles: x/y position (%), size (px), colour, animation delay (s)
const FORM_SPARKLES = [
  [91, 7, 12, "v", 0], [70, 20, 8, "c", -1.2], [96, 46, 9, "v", -2.4], [78, 76, 7, "p", -3.3],
  [42, 91, 10, "c", -0.6], [46, 5, 7, "v", -1.9], [6, 4, 9, "c", -2.8], [27, 14, 6, "p", -0.3],
  [60, 44, 6, "v", -3.8], [88, 90, 11, "v", -1.5], [14, 93, 8, "p", -2.1], [62, 97, 6, "c", -4.1],
  [97, 26, 7, "c", -3.0], [35, 52, 5, "c", -1.0],
];
const CARD_SPARKLES = [
  [[90, 18, 10.8, "v", 0], [72, 78, 7.2, "c", -2.2], [96, 62, 7.2, "p", -1.1]],
  [[88, 22, 8.4, "c", -0.8], [64, 80, 10.8, "v", -2.9], [95, 70, 7.2, "p", -1.7]],
  [[92, 25, 9.6, "p", -1.4], [70, 74, 7.2, "v", -0.4], [82, 50, 6, "c", -3.1]],
  [[89, 20, 10.8, "v", -2.5], [66, 82, 7.2, "c", -1.0], [96, 64, 8.4, "v", -3.6]],
];
const EMPTY = { name: "", email: "", subject: "", message: "" };

const Contact = () => {
  const [form, setForm] = useState(EMPTY);
  const [sent, setSent] = useState(false);
  const [flying, setFlying] = useState(false);
  const boxRef = useRef(null);

  // Reveal the box (beam, staggered details and fields, drawing) once it is on screen.
  // The class is set directly so React re-renders never remove it.
  useEffect(() => {
    const box = boxRef.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          box.classList.add("is-in");
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(box);
    return () => io.disconnect();
  }, []);

  // Dotted trail: while the plane is on screen, drop an evenly spaced dot behind its tail
  // every few pixels. Each dot fades out by itself (CSS) and is then removed.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = boxRef.current;
    const plane = box.querySelector(".contact__plane");
    const trail = box.querySelector(".contact__trail");
    const GAP = 16; // px between dots
    let raf = 0;
    let prev = null; // plane centre last frame
    let lastDot = null; // where the last dot was placed
    let angle = null; // current heading of the plane, degrees
    let back = 0; // plane centre -> tail distance (px); measured once, it never changes

    // All reads happen first, then the writes, so the browser only has to work out
    // styles/layout once per frame (reading after writing forced it to do it twice).
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!back) back = parseFloat(getComputedStyle(plane).width) * 0.42;
      const b = box.getBoundingClientRect();
      const r = plane.getBoundingClientRect();
      const x = r.left + r.width / 2 - b.left;
      const y = r.top + r.height / 2 - b.top;
      const shown = parseFloat(getComputedStyle(plane).opacity) > 0.6;
      if (shown && prev) {
        const dx = x - prev.x;
        const dy = y - prev.y;
        const d = Math.hypot(dx, dy);
        if (d > 0.05 && d < 80) {
          // point the nose along the direction of travel (smoothed, shortest turn)
          const target = (Math.atan2(dy, dx) * 180) / Math.PI;
          angle = angle == null ? target : angle + ((((target - angle) % 360) + 540) % 360 - 180) * 0.15;
          plane.style.rotate = `${angle.toFixed(1)}deg`;
          const tx = x - (dx / d) * back;
          const ty = y - (dy / d) * back;
          if (!lastDot || Math.hypot(tx - lastDot.x, ty - lastDot.y) >= GAP) {
            const dot = document.createElement("i");
            dot.style.left = `${tx}px`;
            dot.style.top = `${ty}px`;
            dot.addEventListener("animationend", () => dot.remove());
            trail.appendChild(dot);
            lastDot = { x: tx, y: ty };
          }
        }
      }
      if (!shown) {
        lastDot = null;
        angle = null;
      }
      prev = { x, y };
    };
    // only run while the box is on screen
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      prev = null;
      back = 0; // re-measure (the text size may have changed while away)
      if (entry.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(box);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // No server: the form opens the visitor's email app with everything filled in.
  const submit = (e) => {
    e.preventDefault();
    const subject = form.subject.trim() || `Hello from ${form.name.trim()}`;
    const body = `${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setFlying(true);
    setTimeout(() => setFlying(false), 1100);
  };

  return (
    <section className="contact" id="contact">
      <DotGrid />
      <div className="contact__inner">
        <header className="contact__head" data-aos="fade-up" data-aos-duration="1000">
          <span className="contact__eyebrow">
            <span className="contact__dot" aria-hidden="true" />
            Get in touch
          </span>
          <h2 className="contact__title">
            Let&rsquo;s build something <span>great</span>
          </h2>
          <p className="contact__sub">
            Open to Product, QA and Business Analysis roles and projects. Send a message and I&rsquo;ll
            get back to you soon.
          </p>
        </header>

        <div className="contact__box" ref={boxRef}>
          <span className="contact__beam" aria-hidden="true">
            <i />
          </span>
          <span className="contact__trail" aria-hidden="true" />
          {/* paper plane that flies across the cards now and then */}
          <span className="contact__flight" aria-hidden="true">
            <span className="contact__flight-y">
              <svg className="contact__plane" viewBox="0 0 26 24">
                <path className="contact__plane-body" d="M25 12 L1 2 L6 12 L1 22 Z" />
                <path className="contact__plane-fold" d="M25 12 L6 12 L4 17" />
              </svg>
            </span>
          </span>
          {/* left: details */}
          <aside className="contact__info">
            <ul className="contact__list">
              {DETAILS.map(({ Icon, label, value, href }, i) => (
                <li key={label} className="contact__item" style={{ "--i": i }}>
                  <span className="contact__item-fx" aria-hidden="true">
                    <Sparkles list={CARD_SPARKLES[i]} />
                  </span>
                  <span className="contact__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="contact__text">
                    <span className="contact__label">{label}</span>
                    {href ? (
                      <a className="contact__value" href={href}>
                        {value}
                      </a>
                    ) : (
                      <span className="contact__value">{value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </aside>

          {/* right: message form */}
          <form
            className="contact__form"
            onSubmit={submit}
          >
            {/* soft decorative background: ripple lines, drifting glow, twinkling sparkles */}
            <span className="contact__fx" aria-hidden="true">
              <Sparkles list={FORM_SPARKLES} />
            </span>
            <div className="contact__row" style={{ "--i": 0 }}>
              <label className="field">
                <span className="field__label">Your name</span>
                <input
                  className="field__input"
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Jane Doe"
                  value={form.name}
                  onChange={update}
                  required
                />
              </label>
              <label className="field">
                <span className="field__label">Email address</span>
                <input
                  className="field__input"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="jane@company.com"
                  value={form.email}
                  onChange={update}
                  required
                />
              </label>
            </div>
            <label className="field" style={{ "--i": 1 }}>
              <span className="field__label">Subject</span>
              <input
                className="field__input"
                type="text"
                name="subject"
                placeholder="Job opportunity, project, question…"
                value={form.subject}
                onChange={update}
              />
            </label>
            <label className="field" style={{ "--i": 2 }}>
              <span className="field__label">Message</span>
              <textarea
                className="field__input field__input--area"
                name="message"
                rows={6}
                placeholder="Tell me a little about it…"
                value={form.message}
                onChange={update}
                required
              />
            </label>

            <div className="contact__actions" style={{ "--i": 3 }}>
              <button type="submit" className={`contact__submit${flying ? " is-flying" : ""}`}>
                Send message <TbSend aria-hidden="true" />
              </button>
              <p className="contact__note" role="status">
                {sent
                  ? "Your email app should open with the message ready to send."
                  : "Opens your email app with the message filled in."}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
