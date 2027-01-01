import { useRef } from "react";
import Icon from "./Icon";
import { INDUSTRIES } from "../data";
import { gsap, useGSAP, MOTION_OK } from "../lib/motion";

/** Choosing an industry opens the enquiry form with it already selected. */
export default function Industries({ onEnquire }) {
  const ref = useRef(null);

  // Rows slide against each other with the scroll.
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.utils.toArray(".industries-row").forEach((row, i) => {
          const room = () => Math.max(0, row.scrollWidth - row.parentElement.clientWidth);
          const [from, to] = i % 2 ? [() => -room(), 0] : [0, () => -room()];
          gsap.fromTo(row, { x: from }, {
            x: to,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top 85%", end: "bottom 15%", scrub: 0.6, invalidateOnRefresh: true },
          });
        });
      });
    },
    { scope: ref },
  );

  const rows = [INDUSTRIES.slice(0, 3), INDUSTRIES.slice(3, 6), INDUSTRIES.slice(6)];
  return (
    <section id="industries" className="industries soft" ref={ref} data-cover>
      <div className="wrap">
        <h2 data-split>Your industry has its own paperwork. We know where to start.</h2>
      </div>
      <div className="industries-list">
        {rows.map((row, r) => (
          <ul key={r} className="industries-row">
            {row.map((ind) => (
              <li key={ind.name}>
                <a href="/contact" onClick={() => onEnquire({ industry: ind.name })}>
                  <Icon name={ind.icon} />
                  <span>{ind.name}</span>
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
