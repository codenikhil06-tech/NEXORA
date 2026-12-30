import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { TECH_STACK, TECHS } from "../data";
import { TECH_ICONS } from "../techIcons";
import { stage } from "../world/stage";

const NAMES = { Auth: "Authentication" };
const CATEGORIES = [null, ...Object.keys(TECH_STACK)];

export default function TechStack() {
  const [category, setCategory] = useState(null);
  const drag = useRef(null);

  useEffect(() => {
    stage.category = category;
  }, [category]);

  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const s = stage.spin;
    const [dx, dy, dt] = [(e.clientX - d.x) * 0.006, (e.clientY - d.y) * 0.004, Math.max(e.timeStamp - d.t, 8) / 1000];
    s.y += dx;
    s.x = Math.max(-0.9, Math.min(0.9, s.x + dy));
    s.vx = Math.max(-4, Math.min(4, dx / dt));
    s.vy = Math.max(-2, Math.min(2, dy / dt));
    drag.current = { x: e.clientX, y: e.clientY, t: e.timeStamp };
  };
  const release = () => {
    drag.current = null;
    stage.spin.dragging = false;
  };

  return (
    <section id="tech" className="tech tall" style={{ "--tall": 1.7 }}>
      <div className="stick">
        <div className="tech-labels" aria-hidden="true">
          {TECHS.map((t, i) => (
            <span
              key={t.name}
              ref={(el) => {
                stage.labels[i] = el;
              }}
            >
              {TECH_ICONS[t.name] && <img src={TECH_ICONS[t.name]} alt="" />}
              {t.name}
            </span>
          ))}
        </div>
        <div
          className="tech-drag"
          data-cursor="Drag"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = { x: e.clientX, y: e.clientY, t: e.timeStamp };
            stage.spin.dragging = true;
          }}
          onPointerMove={onPointerMove}
          onPointerUp={release}
          onPointerCancel={release}
        />
        <div className="wrap tech-inner">
          <h2 data-split>Engineered on proven technology.</h2>
          <div className="tech-filter" role="group" aria-label="Highlight a category">
            {CATEGORIES.map((c) => (
              <button key={c ?? "all"} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>
                {category === c && <motion.i layoutId="tech-pill" />}
                <span>{c ? (NAMES[c] ?? c) : "Everything"}</span>
              </button>
            ))}
          </div>
          <p className="tech-names">
            {TECHS.filter((t) => !category || t.category === category).map((t) => t.name).join(", ")}
          </p>
        </div>
      </div>
    </section>
  );
}
