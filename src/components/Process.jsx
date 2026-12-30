import { useRef } from "react";
import { PROCESS_STEPS } from "../data";
import { gsap, useGSAP } from "../lib/motion";

export default function Process() {
  const ref = useRef(null);

  // Steps rise into place one after another.
  useGSAP(
    () => {
      gsap.matchMedia().add("(min-width: 960px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.from(".process-list li", {
          y: 70,
          autoAlpha: 0,
          ease: "power2.out",
          stagger: 0.12,
          scrollTrigger: { trigger: ".process-list", start: "top 92%", end: "top 34%", scrub: 0.6 },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section id="process" className="process" ref={ref} data-cover>
      <div className="wrap">
        <h2 data-split>How you get started</h2>
        <ol className="process-list">
          {PROCESS_STEPS.map((s, i) => (
            <li key={s.title} style={{ "--i": i }}>
              <div className="step">
                <b aria-hidden="true">{i + 1}</b>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
