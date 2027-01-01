import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Button from "./ui/Button";
import { SERVICE_GROUPS, SERVICES } from "../data";
import { useSteps } from "../lib/useSteps";
import { stage } from "../world/stage";

const last = SERVICES.length - 1;

/** Every service by category. Scrolling or choosing one turns the 3D pedestal. */
export default function Catalogue({ onEnquire }) {
  const ref = useRef(null);
  const tabs = useRef(null);
  const [index, go] = useSteps(ref, SERVICES.length, () =>
    Math.max(0, SERVICES.findIndex((x) => `#${x.id}` === window.location.hash)),
  );
  const s = SERVICES[index];
  const group = SERVICE_GROUPS.find((g) => g.items.includes(s));

  useEffect(() => {
    stage.service = SERVICES[index].model;
  }, [index]);

  // On phones the categories are one row that scrolls sideways.
  useEffect(() => {
    const on = tabs.current.querySelector('[aria-pressed="true"]');
    tabs.current.scrollLeft = on.offsetLeft - 16;
  }, [group]);

  return (
    <section id="catalogue" className="services tall" ref={ref} style={{ "--tall": 5.2 }}>
      {/* Link targets: each sits where scrolling shows its service. */}
      {SERVICES.map((x, i) => (
        <span key={x.id} id={x.id} className="services-stop" style={{ "--at": i / last }} />
      ))}
      <div className="stick">
        <div className="wrap services-inner">
          <div className="services-side">
            <h2>Everything we can take off your desk</h2>
            <motion.div layoutScroll className="choices service-tabs" role="group" aria-label="Service categories" ref={tabs}>
              {SERVICE_GROUPS.map((g) => (
                <button key={g.name} type="button" aria-pressed={g === group} onClick={() => go(SERVICES.indexOf(g.items[0]))}>
                  {g === group && <motion.i layoutId="service-pill" />}
                  <span>{g.name}</span>
                </button>
              ))}
            </motion.div>
            <ul className="services-list">
              {group.items.map((x) => (
                <li key={x.id}>
                  <button type="button" aria-pressed={x === s} onClick={() => go(SERVICES.indexOf(x))}>
                    {x.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="services-card plate is-glass" aria-live="polite">
            <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
              <h3>{s.title}</h3>
              <p>{s.line}</p>
              <ul>
                {s.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <dl>
                <dt>Now</dt>
                <dd>{s.before}</dd>
                <dt>After</dt>
                <dd>{s.after}</dd>
              </dl>
            </motion.div>
            <div className="services-foot">
              <Button href="/contact" variant="text" arrow onClick={() => onEnquire({ service: s.title })}>
                Enquire
              </Button>
              <div>
                <button type="button" className="icon-button" aria-label="Previous" onClick={() => go(index - 1)}>
                  <ArrowLeft />
                </button>
                <button type="button" className="icon-button" aria-label="Next" onClick={() => go(index + 1)}>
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
