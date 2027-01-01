import { useRef } from "react";
import { BENEFITS } from "../data";
import { gsap, useGSAP, MOTION_OK } from "../lib/motion";

/* A small working illustration for each benefit, in the order of BENEFITS. */
const ART = [
  // Many entries become one.
  <svg key="0" viewBox="0 0 520 220">
    {[24, 62, 100, 138, 176].map((y, i) => (
      <g key={y}>
        <rect className="a-chip a-in" x={18 + (i % 2) * 26} y={y} width={104 - (i % 3) * 14} height="24" rx="7" />
        <path className="a-wire" d={`M150 ${y + 12} C 230 ${y + 12} 230 112 306 112`} pathLength="1" />
      </g>
    ))}
    <rect className="a-core" x="306" y="62" width="190" height="100" rx="18" />
    <rect className="a-line" x="330" y="90" width="84" height="10" rx="5" />
    <rect className="a-line is-dim" x="330" y="112" width="138" height="10" rx="5" />
    <rect className="a-line is-dim" x="330" y="134" width="110" height="10" rx="5" />
  </svg>,
  // Costs falling.
  <svg key="1" viewBox="0 0 300 200">
    <path className="a-area" d="M0 30 C 60 34 80 74 130 84 S 220 138 300 150 V200 H0Z" />
    <path className="a-wire is-thick" d="M0 30 C 60 34 80 74 130 84 S 220 138 300 150" pathLength="1" />
    <circle className="a-dot" cx="286" cy="148" r="9" />
  </svg>,
  // A loop that runs itself.
  <svg key="2" viewBox="0 0 300 200">
    <path id="loop" className="a-track" d="M150 100 C 190 40 270 40 270 100 S 190 160 150 100 S 30 40 30 100 S 110 160 150 100Z" />
    <path className="a-wire is-thick" d="M150 100 C 190 40 270 40 270 100 S 190 160 150 100 S 30 40 30 100 S 110 160 150 100Z" pathLength="1" />
    <circle className="a-dot a-runner" r="9">
      <animateMotion dur="4s" repeatCount="indefinite" path="M150 100 C 190 40 270 40 270 100 S 190 160 150 100 S 30 40 30 100 S 110 160 150 100Z" />
    </circle>
  </svg>,
  // Output rising.
  <svg key="3" viewBox="0 0 300 200">
    {[56, 82, 74, 116, 138, 178].map((h, i) => (
      <rect key={i} className={`a-bar ${i === 5 ? "is-hot" : ""}`} x={10 + i * 48} y={200 - h} width="34" height={h} rx="7" />
    ))}
  </svg>,
  // A log of who did what.
  <svg key="4" viewBox="0 0 300 200">
    <path className="a-track" d="M30 10 V190" />
    {[34, 82, 130, 176].map((y, i) => (
      <g key={y} className="a-in">
        <circle className={i === 3 ? "a-dot" : "a-node"} cx="30" cy={y} r="8" />
        <rect className="a-line" x="56" y={y - 12} width={[120, 94, 140, 108][i]} height="9" rx="4.5" />
        <rect className="a-line is-dim" x="56" y={y + 5} width={[196, 170, 210, 150][i]} height="7" rx="3.5" />
      </g>
    ))}
  </svg>,
  // Everything on one dashboard.
  <svg key="5" viewBox="0 0 520 250">
    <rect className="a-core" x="6" y="10" width="508" height="230" rx="18" />
    <rect className="a-chip" x="26" y="30" width="80" height="190" rx="12" />
    <path className="a-area" d="M126 170 C 170 160 180 110 226 116 S 290 60 336 50 V206 H126Z" />
    <path className="a-wire is-thick" d="M126 170 C 170 160 180 110 226 116 S 290 60 336 50" pathLength="1" />
    <circle className="a-track is-ring" cx="428" cy="98" r="46" />
    <circle className="a-ring" cx="428" cy="98" r="46" pathLength="1" transform="rotate(-90 428 98)" />
    <rect className="a-line" x="372" y="172" width="112" height="10" rx="5" />
    <rect className="a-line is-dim" x="372" y="194" width="80" height="10" rx="5" />
  </svg>,
];

export default function Benefits() {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.utils.toArray(".benefit").forEach((el, i) => {
          const q = gsap.utils.selector(el);
          const from = (sel, vars, at) => q(sel).length && tl.from(q(sel), vars, at);
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 84%", once: true }, delay: (i % 3) * 0.08 });
          tl.from(el, { y: 40, autoAlpha: 0, duration: 0.8 });
          from(".a-in", { x: -26, autoAlpha: 0, stagger: 0.08, duration: 0.6 }, 0.35);
          from(".a-wire", { strokeDashoffset: 1, duration: 1.4, stagger: 0.07, ease: "power2.inOut" }, 0.5);
          from(".a-ring", { strokeDashoffset: 1, duration: 1.4, ease: "power2.inOut" }, 0.7);
          from(".a-bar", { scaleY: 0, transformOrigin: "50% 100%", stagger: 0.08, duration: 0.9 }, 0.4);
          from(".a-area", { autoAlpha: 0, duration: 1 }, 0.9);
        });
      });
    },
    { scope: ref },
  );

  // One listener lights the edge of every tile from the pointer's position.
  const onPointerMove = (e) => {
    if (e.pointerType !== "mouse") return;
    for (const el of ref.current.querySelectorAll(".benefit")) {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--px", `${e.clientX - r.left}px`);
      el.style.setProperty("--py", `${e.clientY - r.top}px`);
    }
  };

  return (
    <section id="benefits" className="benefits soft" ref={ref} onPointerMove={onPointerMove} data-cover>
      <div className="wrap">
        <h2 data-split>What changes when it runs on one system</h2>
        <ul className="benefits-grid">
          {BENEFITS.map((b, i) => (
            <li key={b.title} className="benefit plate is-lift">
              <div className="benefit-art" aria-hidden="true">
                {ART[i]}
              </div>
              <h3>{b.title}</h3>
              <p>{b.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
