import { useRef } from "react";
import { motion } from "framer-motion";
import Button from "./ui/Button";
import ScreenCanvas from "./ui/ScreenCanvas";
import { PROJECTS } from "../projects";
import { useSteps } from "../lib/useSteps";

export default function Showcase({ onEnquire }) {
  const ref = useRef(null);
  const [index, go] = useSteps(ref, PROJECTS.length);
  const p = PROJECTS[index];

  return (
    <section id="work" className="work tall" ref={ref} style={{ "--tall": 3.4 }}>
      <div className="stick">
        <div className="wrap work-inner">
          {p.screen ? <ScreenCanvas id={p.screen} /> : <img className="flat" src={p.image} alt="" loading="lazy" />}
          <div className="work-body">
            <h2>Dashboards for real work</h2>
            <div className="work-text" aria-live="polite">
              <motion.div key={p.title} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
                <h3>{p.title}</h3>
                <p className="work-sector">
                  {p.sector}
                  {p.concept && <i>Concept project</i>}
                </p>
                <dl>
                  <dt>Before</dt>
                  <dd>{p.before}</dd>
                  <dt>Now</dt>
                  <dd>{p.result}</dd>
                </dl>
              </motion.div>
            </div>
            <Button href="/contact" variant="outline" arrow onClick={() => onEnquire({ service: p.service })}>
              Request a similar system
            </Button>
            <div className="work-dots" role="group" aria-label="Choose a project">
              {PROJECTS.map((x, i) => (
                <button key={x.title} type="button" aria-label={x.title} aria-pressed={i === index} onClick={() => go(i)} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
