import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Button from "./ui/Button";
import { SOLUTIONS } from "../data";
import { useSteps } from "../lib/useSteps";

import automation from "../assets/screen-automation.webp";
import crm from "../assets/screen-crm.webp";
import custom from "../assets/screen-custom.webp";
import erp from "../assets/screen-erp.webp";
import hrms from "../assets/screen-hrms.webp";
import trade from "../assets/screen-trade.webp";
import transport from "../assets/screen-transport.webp";

// Shown only where the 3D screens cannot run.
const POSTERS = { automation, crm, custom, erp, hrms, trade, transport };

export default function Solutions({ request, onEnquire }) {
  const ref = useRef(null);
  const tabs = useRef([]);
  const [index, go] = useSteps(ref, SOLUTIONS.length);
  const s = SOLUTIONS[index];

  // A product picked elsewhere on the page.
  useEffect(() => {
    if (request) go(request.index, true);
  }, [request, go]);

  // Keep the current tab in view where the row scrolls sideways.
  useEffect(() => {
    const tab = tabs.current[index];
    const row = tab.parentElement;
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [index]);

  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (index + step + SOLUTIONS.length) % SOLUTIONS.length;
    go(next);
    tabs.current[next].focus({ preventScroll: true });
  };

  return (
    <section id="solutions" className="solutions tall" ref={ref} style={{ "--tall": 5.6 }}>
      <div className="stick">
        <div className="wrap solutions-inner">
          <h2 className="sr-only">Our products</h2>
          <div className="solutions-tabs" role="tablist" aria-label="Products" onKeyDown={onKeyDown}>
            {SOLUTIONS.map((x, i) => (
              <button
                key={x.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${x.id}`}
                aria-selected={i === index}
                aria-controls="solution-panel"
                tabIndex={i === index ? 0 : -1}
                onClick={() => go(i)}
              >
                {x.label}
                {i === index && <motion.i layoutId="solution-mark" />}
              </button>
            ))}
          </div>
          <div id="solution-panel" role="tabpanel" aria-labelledby={`tab-${s.id}`} className="solutions-body">
            <motion.div key={s.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
              <p className="solutions-name">{s.name}</p>
              <h3>{s.title}</h3>
              <ul>
                {s.features.map((f) => (
                  <li key={f}>
                    <Check aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="solutions-use">{s.useCase}</p>
              <Button href="#contact" arrow onClick={() => onEnquire({ service: s.service })}>
                Request a Demo
              </Button>
            </motion.div>
            <img className="flat" src={POSTERS[s.id]} alt="" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
