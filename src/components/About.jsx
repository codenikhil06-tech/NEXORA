import { useRef } from "react";
import { INDUSTRIES, SERVICES } from "../data";
import { gsap, SplitText, useGSAP, MOTION_OK } from "../lib/motion";

const FACTS = [
  { value: 12, suffix: "+", label: "Clients" },
  { value: SERVICES.length, suffix: "", label: "Solution areas" },
  { value: INDUSTRIES.length, suffix: "", label: "Industries" },
];

export default function About() {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const split = SplitText.create(".about-statement", { type: "words" });
        gsap.from(split.words, {
          opacity: 0.2,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: ".about-statement", start: "top 78%", end: "bottom 60%", scrub: 0.4 },
        });
        gsap.utils.toArray(".fact").forEach((el, i) => {
          const num = el.querySelector("b");
          const target = FACTS[i].value;
          const count = { n: 0 };
          gsap.to(count, {
            n: target,
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
            onStart: () => (num.textContent = "0"),
            onUpdate: () => (num.textContent = Math.round(count.n)),
          });
        });
        return () => split.revert();
      });
    },
    { scope: ref },
  );

  return (
    <section id="about" className="about" ref={ref} data-cover>
      <div className="wrap">
        <h2 className="about-statement">
          Registers, spreadsheets and follow-up calls slow a business down. We replace them with one system that fits how you work.
        </h2>
        <dl className="facts">
          {FACTS.map((f) => (
            <div key={f.label} className="fact">
              <dt>{f.label}</dt>
              <dd>
                <b>{f.value}</b>
                {f.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
