import React from "react";
import "./fireworks.css";

// Small firework bursts that pop and fade on a loop (used in the Education cards).
// list: [x %, y %, burst radius px, tone ("v" violet, "c" cyan, "p" pink), delay s]
// Each burst has 12 sparks: long streaks alternate with short dots for a fuller look.
const SPARKS = Array.from({ length: 12 }, (_, k) => k * 30);

const Fireworks = ({ list }) => (
  <span className="fireworks" aria-hidden="true">
    {list.map(([x, y, size, tone, delay], i) => (
      <span
        key={i}
        className={`firework firework--${tone}`}
        style={{ left: `${x}%`, top: `${y}%`, "--fw-r": `${size}px`, "--fw-d": `${delay}s` }}
      >
        {SPARKS.map((a) => (
          <i key={a} style={{ "--fw-a": `${a}deg` }} />
        ))}
      </span>
    ))}
  </span>
);

export default Fireworks;
