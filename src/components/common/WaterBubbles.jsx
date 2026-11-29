import React from "react";
import "./waterbubbles.css";

// Card backdrop: clear, glossy water bubbles rising from the bottom of the card,
// wobbling side to side and fading out near the top. Layout is fixed per `seed`.
const WaterBubbles = ({ seed = 0, count = 9 }) => (
  <span className="wb" aria-hidden="true">
    {Array.from({ length: count }, (_, i) => {
      const k = i + seed * 5;
      const size = Math.round((14 + ((k * 7) % 30)) * 0.85); // 12–37px
      return (
        <span
          key={i}
          className="wb__bubble"
          style={{
            left: `${(4 + k * 29) % 92}%`,
            "--size": `${size}px`,
            "--dur": `${10 + ((k * 3) % 8) + size / 10}s`, // bigger bubbles rise a bit slower
            "--delay": `-${(k * 2.3) % 14}s`, // negative: already mid-way on load
            "--sway": `${8 + ((k * 5) % 14)}px`,
            "--wobble": `${2.4 + ((k * 3) % 5) * 0.4}s`,
          }}
        >
          <span className="wb__ball" />
        </span>
      );
    })}
  </span>
);

export default WaterBubbles;
