import { useCallback, useEffect, useState } from "react";
import { canRunWorld } from "../world/stage";
import { scrollToY } from "./scroll";

/**
 * How far the section scrolls while its content is held. Measured from the
 * sticky box: a phone's window height changes as its address bar hides.
 */
const travelOf = (el) => el.offsetHeight - (el.querySelector(".stick")?.offsetHeight ?? window.innerHeight);

/**
 * Turns a tall section with sticky content into `count` steps. Returns the
 * current step and a function that travels to one. Where the 3D world is
 * unavailable the section is not tall, so steps change directly instead.
 */
export function useSteps(ref, count, start = 0) {
  const [step, setStep] = useState(start);
  const flat = !canRunWorld();

  useEffect(() => {
    if (flat) return;
    const read = () => {
      // A scroll can still arrive while the page is being swapped out.
      if (!ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / travelOf(ref.current)));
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
      scrollToY(window.scrollY + r.top + (next / (count - 1)) * travelOf(ref.current));
    },
    [ref, count, flat],
  );
  return [step, go];
}
