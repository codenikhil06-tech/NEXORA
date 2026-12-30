import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Button from "./ui/Button";
import { SERVICES } from "../data";
import { useSteps } from "../lib/useSteps";
import { stage } from "../world/stage";

export default function Services({ onEnquire }) {
  const ref = useRef(null);
  const [index, go] = useSteps(ref, SERVICES.length);
  const s = SERVICES[index];

  useEffect(() => {
    stage.service = index;
  }, [index]);

  return (
    <section id="services" className="services tall" ref={ref} style={{ "--tall": 4.2 }}>
      <div className="stick">
        <div className="wrap services-inner">
          <div className="services-side">
            <h2>Choose the modules you need</h2>
            <ul className="services-list">
              {SERVICES.map((x, i) => (
                <li key={x.title}>
                  <button type="button" aria-pressed={i === index} onClick={() => go(i)}>
                    {x.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="services-card plate is-glass" aria-live="polite">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                <h3>{s.title}</h3>
                <p>{s.line}</p>
                <ul>
                  {s.features.slice(0, 4).map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </motion.div>
            <div className="services-foot">
              <Button href="#contact" variant="text" arrow onClick={() => onEnquire({ service: s.title })}>
                Enquire
              </Button>
              <div>
                <button type="button" className="icon-button" aria-label="Previous service" onClick={() => go(index - 1)}>
                  <ArrowLeft />
                </button>
                <button type="button" className="icon-button" aria-label="Next service" onClick={() => go(index + 1)}>
                  <ArrowRight />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
