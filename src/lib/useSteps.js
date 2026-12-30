import { useCallback, useEffect, useState } from "react";
import { canRunWorld } from "../world/stage";
import { scrollToY } from "./scroll";

/**
 * Turns a tall section with sticky content into `count` steps. Returns the
 * current step and a function that travels to one. Where the 3D world is
 * unavailable the section is not tall, so steps change directly instead.
 */
export function useSteps(ref, count) {
  const [step, setStep] = useState(0);
  const flat = !canRunWorld();

  useEffect(() => {
    if (flat) return;
    const read = () => {
      const r = ref.current.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      setStep(Math.round(p * (count - 1)));
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, [ref, count, flat]);

  const go = useCallback(
    (i, travel) => {
      const next = (i + count) % count;
      if (flat) {
        setStep(next);
        if (travel) ref.current.scrollIntoView();
        return;
      }
      const r = ref.current.getBoundingClientRect();
      scrollToY(window.scrollY + r.top + (next / (count - 1)) * (r.height - window.innerHeight));
    },
    [ref, count, flat],
  );
  return [step, go];
}
