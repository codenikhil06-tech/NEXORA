import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Icon from "./Icon";
import Button from "./ui/Button";
import { SOURCES } from "../data";

/** Pick what the business uses today and see where its data ends up. */
export default function Sources({ onEnquire }) {
  const [at, setAt] = useState(0);
  const tabs = useRef([]);
  const s = SOURCES[at];

  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (at + step + SOURCES.length) % SOURCES.length;
    setAt(next);
    tabs.current[next].focus();
  };

  return (
    <section id="sources" className="sources soft" data-cover>
      <div className="wrap">
        <div className="head">
          <h2 data-split>What are you using today?</h2>
          <p data-reveal>You do not have to throw it away. Choose one to see how it joins the central system.</p>
        </div>
        <div className="sources-body plate">
          <motion.div layoutScroll className="sources-tabs" role="tablist" aria-label="Current tools" onKeyDown={onKeyDown}>
            {SOURCES.map((x, i) => (
              <button
                key={x.name}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`source-tab-${i}`}
                aria-selected={i === at}
                aria-controls="source-panel"
                tabIndex={i === at ? 0 : -1}
                onClick={() => setAt(i)}
              >
                {i === at && <motion.i layoutId="source-pill" />}
                <Icon name={x.icon} />
                <span>{x.name}</span>
              </button>
            ))}
          </motion.div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={at}
              className="sources-panel"
              id="source-panel"
              role="tabpanel"
              aria-labelledby={`source-tab-${at}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.35 }}
            >
              <div>
                <h3>{s.title}</h3>
                <ul>
                  {s.how.map((h) => (
                    <li key={h}>
                      <Check aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
                <Button href="/contact" variant="outline" arrow onClick={() => onEnquire({ service: "System Integration" })}>
                  Ask about your setup
                </Button>
              </div>
              <div className="flow">
                <div className="flow-card is-from">
                  <small>Today</small>
                  <strong>{s.from[0]}</strong>
                  {s.from.slice(1).map((r) => (
                    <span key={r}>{r}</span>
                  ))}
                </div>
                <div className="flow-wire" aria-hidden="true">
                  <ArrowRight />
                </div>
                <div className="flow-card is-to">
                  <small>In one system</small>
                  <strong>{s.to[0]}</strong>
                  {s.to.slice(1).map((r) => (
                    <span key={r}>{r}</span>
                  ))}
                </div>
                <p>Sample data</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
