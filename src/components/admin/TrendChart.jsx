import { useState } from "react";
import { motion } from "framer-motion";
import { formatDate } from "./stats";

const [W, H, TOP] = [720, 220, 14];
const short = { day: "numeric", month: "short" };

/** Enquiries per week as one line, read by pointer or arrow keys. */
export default function TrendChart({ weeks }) {
  const [at, setAt] = useState(null);
  const top = Math.max(4, Math.ceil(Math.max(...weeks.map((w) => w.count)) / 4) * 4);
  const x = (i) => (i / (weeks.length - 1)) * W;
  const y = (n) => TOP + (1 - n / top) * (H - TOP);
  const line = weeks.map((w, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(w.count).toFixed(1)}`).join(" ");
  const label = (w) => `${formatDate(w.from, short)} to ${formatDate(w.to, short)}`;
  const last = weeks.length - 1;
  const shown = at ?? last;

  const pick = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setAt(Math.max(0, Math.min(last, Math.round(((e.clientX - r.left) / r.width) * last))));
  };
  const onKeyDown = (e) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    setAt(Math.max(0, Math.min(last, shown + step)));
  };

  return (
    <div className="trend">
      <div className="trend-scale" aria-hidden="true">
        {[1, 0.5, 0].map((k) => (
          <span key={k} style={{ top: `${(y(top * k) / H) * 100}%` }}>
            {top * k}
          </span>
        ))}
      </div>
      <div
        className="trend-plot"
        role="slider"
        tabIndex={0}
        aria-label="Enquiries per week"
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={shown}
        aria-valuetext={`${label(weeks[shown])}: ${weeks[shown].count}`}
        onPointerMove={pick}
        onPointerDown={pick}
        onPointerLeave={() => setAt(null)}
        onBlur={() => setAt(null)}
        onKeyDown={onKeyDown}
      >
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="trend-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" style={{ stopColor: "var(--royal)", stopOpacity: 0.22 }} />
              <stop offset="1" style={{ stopColor: "var(--royal)", stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          {[0, 0.5, 1].map((k) => (
            <path key={k} className="trend-grid" d={`M0 ${y(top * k)}H${W}`} />
          ))}
          <motion.path
            d={`${line} L${W} ${H} L0 ${H}Z`}
            fill="url(#trend-fill)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          />
          <motion.path className="trend-line" d={line} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9 }} />
          {at !== null && <path className="trend-cross" d={`M${x(at)} 0V${H}`} />}
        </svg>
        <i className="trend-dot" style={{ left: `${(x(shown) / W) * 100}%`, top: `${(y(weeks[shown].count) / H) * 100}%` }} />
        {at !== null && (
          <div className="trend-tip" style={{ left: `${(x(at) / W) * 100}%`, "--shift": `${-(at / last) * 100}%` }}>
            <strong>{weeks[at].count}</strong> {label(weeks[at])}
          </div>
        )}
      </div>
      <div className="trend-dates" aria-hidden="true">
        {[0, Math.floor(last / 2), last].map((i) => (
          <span key={i}>{formatDate(weeks[i].from, short)}</span>
        ))}
      </div>
    </div>
  );
}
