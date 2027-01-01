import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Icon from "./Icon";
import { AUTOMATIONS } from "../data";
import { useInView } from "../lib/hooks";
import { prefersReducedMotion } from "../lib/motion";

const ICONS = {
  Inventory: "boxes", Billing: "receipt", WhatsApp: "message-circle", Dashboard: "layout-dashboard", Purchase: "shopping-cart",
  Approvals: "shield-check", Email: "mail", Attendance: "calendar-clock", Payroll: "indian-rupee", Reports: "chart-column",
};
// Node centres in a 1200 x 420 field; the circuit weaves between them.
const AT = [[150, 300], [450, 110], [750, 300], [1050, 110]];
const PATH = "M -60 210 C 40 210 40 300 150 300 S 340 110 450 110 S 640 300 750 300 S 940 110 1050 110 S 1180 210 1260 210";
const STEP = 0.42;

export default function Automation() {
  const [flow, setFlow] = useState(0);
  const [still] = useState(prefersReducedMotion);
  const ref = useRef(null);
  const seen = useInView(ref, { margin: "0px 0px -25% 0px", once: true });
  const live = useInView(ref);
  const { steps } = AUTOMATIONS[flow];

  return (
    <section id="automation" className="automation soft" data-cover>
      <div className="wrap">
        <div className="automation-head">
          <h2 data-split>One action. Every department updated.</h2>
          <div className="automation-triggers" role="group" aria-label="Choose an event">
            {AUTOMATIONS.map((a, i) => (
              <button key={a.trigger} type="button" aria-pressed={flow === i} onClick={() => setFlow(i)}>
                {flow === i && <motion.i layoutId="trigger-pill" />}
                <span>{a.trigger}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="circuit" ref={ref} aria-live="polite">
          <svg viewBox="0 0 1200 420" aria-hidden="true">
            <defs>
              <linearGradient id="wire" x1="0" x2="1">
                <stop offset="0" style={{ stopColor: "var(--royal)" }} />
                <stop offset="0.55" style={{ stopColor: "var(--sky)" }} />
                <stop offset="1" style={{ stopColor: "var(--violet)" }} />
              </linearGradient>
            </defs>
            <path d={PATH} className="circuit-track" />
            {["circuit-glow", "circuit-wire"].map((c) => (
              <motion.path
                key={`${c}${flow}`}
                className={c}
                d={PATH}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: seen ? 1 : 0 }}
                transition={{ duration: STEP * 5, ease: "easeInOut" }}
              />
            ))}
            {!still && live &&
              [0].map((i) => (
                <circle key={i} r="5" fill="var(--raise)" className="circuit-spark">
                  <animateMotion dur="5.4s" begin={`${i * 1.8}s`} repeatCount="indefinite" path={PATH} />
                </circle>
              ))}
          </svg>
          <ol key={flow}>
            {steps.map((s, i) => (
              <motion.li
                key={s.where}
                className="plate"
                style={{ "--x": `${(AT[i][0] / 1200) * 100}%`, "--y": `${(AT[i][1] / 420) * 100}%` }}
                initial={{ opacity: 0, y: 18 }}
                animate={seen ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * STEP, duration: 0.5 }}
              >
                <b>
                  <Icon name={ICONS[s.where]} />
                </b>
                <span>{s.where}</span>
                <strong>{s.what}</strong>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
