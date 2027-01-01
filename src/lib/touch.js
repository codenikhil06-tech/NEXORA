import { useEffect } from "react";
import { prefersReducedMotion } from "./motion";
import { stage } from "../world/stage";

const PRESSABLE = "a, button, .plate, .client, tr";
const RELEASE = 500; // long enough for the press effect to finish

/**
 * Touch stand-ins for what the mouse does elsewhere. A press marks what is
 * under the finger with data-touch, which the hover styles answer to on touch
 * screens, and the 3D scenes lean toward the finger.
 */
export function useTouchMotion() {
  useEffect(() => {
    let from = null;
    const pressed = new Map();
    const release = (el) => {
      clearTimeout(pressed.get(el));
      pressed.delete(el);
      el.removeAttribute("data-touch");
    };
    const lean = (t) => {
      stage.pointer.x = t.clientX / window.innerWidth - 0.5;
      stage.pointer.y = t.clientY / window.innerHeight - 0.5;
    };
    const start = (e) => {
      const t = e.touches[0];
      lean(t);
      from = { x: t.clientX, y: t.clientY };
      [...pressed.keys()].forEach(release);
      for (let el = e.target.closest?.(PRESSABLE); el; el = el.parentElement?.closest(PRESSABLE)) {
        pressed.set(el, 0);
        el.setAttribute("data-touch", "");
      }
    };
    const move = (e) => {
      const t = e.touches[0];
      lean(t);
      // The finger is scrolling, not pressing.
      if (from && Math.hypot(t.clientX - from.x, t.clientY - from.y) > 10) [...pressed.keys()].forEach(release);
    };
    const end = () => {
      stage.pointer.x = stage.pointer.y = 0;
      from = null;
      pressed.forEach((_, el) => pressed.set(el, setTimeout(release, RELEASE, el)));
    };
    const on = { passive: true };
    document.addEventListener("touchstart", start, on);
    document.addEventListener("touchmove", move, on);
    document.addEventListener("touchend", end, on);
    document.addEventListener("touchcancel", end, on);
    return () => {
      document.removeEventListener("touchstart", start);
      document.removeEventListener("touchmove", move);
      document.removeEventListener("touchend", end);
      document.removeEventListener("touchcancel", end);
      [...pressed.keys()].forEach(release);
    };
  }, []);
}

/** Without a mouse, cards lift as they pass the middle of the screen. */
export function useLiftInView(root) {
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches || prefersReducedMotion()) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute("data-near", e.isIntersecting)),
      { rootMargin: "-40% 0px -40% 0px" },
    );
    root.current.querySelectorAll(".is-lift, .fact").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [root]);
}
