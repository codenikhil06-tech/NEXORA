import { useRef, useState } from "react";
import { Code2, Compass, Headphones, MessageSquare, Rocket } from "lucide-react";
import { PROCESS_STEPS } from "../data";
import { gsap, useGSAP } from "../lib/motion";

const STEP_ICONS = [MessageSquare, Compass, Code2, Rocket, Headphones];

export default function Process() {
  const ref = useRef(null);
  const timelineRef = useRef(null);
  const hProgressRef = useRef(null);
  const vProgressRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setActiveStep(PROCESS_STEPS.length - 1);
        return;
      }

      gsap.to(hProgressRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 80%",
          end: "bottom 45%",
          scrub: 0.5,
          onUpdate: (self) => {
            const idx = Math.min(
              PROCESS_STEPS.length - 1,
              Math.floor(self.progress * PROCESS_STEPS.length)
            );
            setActiveStep(idx);
          },
        },
      });

      gsap.to(vProgressRef.current, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 80%",
          end: "bottom 45%",
          scrub: 0.5,
        },
      });
    },
    { scope: ref }
  );

  return (
    <section id="process" ref={ref} data-cover className="process soft">
      <div className="wrap">
        <div className="plate panel">
          <span className="eyebrow">5-step process</span>
          <h2 data-split>How you get started</h2>
          <div ref={timelineRef} className="process-track">
            <div className="process-rail is-wide" aria-hidden="true">
              <i ref={hProgressRef} />
            </div>
            <div className="process-rail" aria-hidden="true">
              <i ref={vProgressRef} />
            </div>
            <ol className="process-list">
              {PROCESS_STEPS.map((s, i) => {
                const Icon = STEP_ICONS[i] || MessageSquare;
                return (
                  <li
                    key={s.title}
                    className={`step ${i <= activeStep ? "is-done" : ""} ${i === activeStep ? "is-now" : ""}`}
                    onClick={() => setActiveStep(i)}
                  >
                    <b>
                      <Icon aria-hidden="true" />
                    </b>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
