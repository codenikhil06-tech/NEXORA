import { useRef } from "react";
import Button, { Magnetic } from "./ui/Button";
import ScreenCanvas from "./ui/ScreenCanvas";
import { gsap, SplitText, useGSAP, MOTION_OK } from "../lib/motion";

/** The opening of a page: headline and actions beside a 3D scene. */
export default function PageHero({ id, title, accent, lead, secondary, screen = "erp", heading: Heading = "h1" }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const split = SplitText.create("h1, h2", {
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
    <section id={id} className="hero" ref={ref}>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <Heading>
            {title} {accent && <span>{accent}</span>}
          </Heading>
          <p className="hero-lead">{lead}</p>
          <div className="actions">
            <Magnetic>
              <Button href="/contact" arrow>
                Request a Demo
              </Button>
            </Magnetic>
            <Button href={secondary.href} variant="outline">
              {secondary.label}
            </Button>
          </div>
        </div>
        <ScreenCanvas id={screen} />
      </div>
    </section>
  );
}
