import { useRef } from "react";
import Button, { Magnetic } from "./ui/Button";
import ScreenCanvas from "./ui/ScreenCanvas";
import { gsap, SplitText, useGSAP, MOTION_OK } from "../lib/motion";

export default function Hero() {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const split = SplitText.create("h1", {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit: (self) => gsap.from(self.lines, { yPercent: 105, duration: 1, ease: "power4.out", stagger: 0.08 }),
        });
        gsap.from(".hero-lead, .hero .actions", { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.1, delay: 0.25 });
        return () => split.revert();
      });
    },
    { scope: ref },
  );

  return (
    <section id="home" className="hero" ref={ref}>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <h1>Software that runs your business.</h1>
          <p className="hero-lead">
            ERP, HR, CRM, sales and transport systems, built around the way your company works.
          </p>
          <div className="actions">
            <Magnetic>
              <Button href="#contact" arrow>
                Request a Demo
              </Button>
            </Magnetic>
            <Button href="#solutions" variant="outline">
              Explore Solutions
            </Button>
          </div>
        </div>
        <ScreenCanvas id="erp" />
      </div>
    </section>
  );
}
