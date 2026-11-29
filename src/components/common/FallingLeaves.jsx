import React from "react";
import "./fallingleaves.css";

// Card backdrop: soft pink leaves drifting down, swaying side to side and
// tumbling as they fall. Layout is fixed per `seed`.
// Parent must be position: relative with overflow hidden.
// base colours of the site: violet, cyan, pink
const LEAF_COLORS = ["#6c63ff", "#00d4ff", "var(--role)"];

const FallingLeaves = ({ seed = 0, count = 4 }) => (
  <span className="fl" aria-hidden="true">
    {Array.from({ length: count }, (_, i) => {
      const k = i + seed * 5;
      const size = 20 + ((k * 7) % 14); // 20–33px
      return (
        <span
          key={i}
          className="fl__leaf"
          style={{
            left: `${(3 + k * 31) % 94}%`,
            "--size": `${size}px`,
            "--leaf": LEAF_COLORS[k % LEAF_COLORS.length],
            "--dur": `${11 + ((k * 3) % 7)}s`, // time to fall the whole card
            "--delay": `-${(k * 2.1) % 15}s`, // negative: already mid-fall on load
            "--sway": `${14 + ((k * 5) % 18)}px`,
            "--sway-dur": `${2.6 + ((k * 3) % 5) * 0.4}s`,
            "--spin": `${4 + ((k * 7) % 5)}s`,
            "--tilt": `${(k * 47) % 360}deg`,
          }}
        >
          <span className="fl__sway">
            <svg className="fl__shape" viewBox="0 0 24 24">
              <path
                className="fl__blade"
                d="M12 1.5C17.5 5 19.5 10 18 15c-1.2 4-4 6.5-6 7.5C10 21.5 7.2 19 6 15 4.5 10 6.5 5 12 1.5z"
              />
              <path className="fl__vein" d="M12 4v18M12 10l3-2.5M12 14l-3.4-2.6M12 17.5l2.8-2" />
            </svg>
          </span>
        </span>
      );
    })}
  </span>
);

export default FallingLeaves;
