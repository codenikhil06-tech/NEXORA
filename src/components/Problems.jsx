import { useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AFTER_ITEMS, BEFORE_ITEMS } from "../data";
import { useSteps } from "../lib/useSteps";

/** Beside the 3D: loose sheets settling into a finished dashboard. */
export default function Problems() {
  const ref = useRef(null);
  const [step] = useSteps(ref, BEFORE_ITEMS.length);

  return (
    <section id="problem" className="problem tall" ref={ref} style={{ "--tall": 2.4 }}>
      <div className="stick">
        <div className="wrap problem-inner">
          <h2>
            Scattered papers and sheets, turned into one clear system.
          </h2>
          <div className="swap" aria-hidden="true">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 34, rotateX: -50 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -26, transition: { duration: 0.25 } }}
              >
                <s>{BEFORE_ITEMS[step]}</s>
                <strong>{AFTER_ITEMS[step]}</strong>
              </motion.div>
            </AnimatePresence>
          </div>
          <ul className="sr-only">
            {BEFORE_ITEMS.map((b, i) => (
              <li key={b}>
                From {b} to {AFTER_ITEMS[i]}
              </li>
            ))}
          </ul>
          <div className="ticks" aria-hidden="true">
            {BEFORE_ITEMS.map((b, i) => (
              <i key={b} className={i <= step ? "is-on" : ""} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
