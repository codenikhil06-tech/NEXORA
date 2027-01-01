import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./motion";
import { navigate, resolve } from "./router";

let lenis = null;

/** Scroll to a section by id, through Lenis when it is running. */
export function scrollToId(id, { immediate = false } = {}) {
  const el = document.getElementById(id);
  if (!el) return false;
  const top = id === "home" || id === "main" ? 0 : null;
  // Both paths leave room for the header through CSS scroll-padding-top.
  if (lenis) {
    lenis.start();
    lenis.scrollTo(top ?? el, { immediate, force: true, duration: 1.2 });
  } else if (top === 0) {
    window.scrollTo(0, 0);
  } else {
    el.scrollIntoView();
  }
  return true;
}

/** Freeze or release page scrolling (used by the full-screen menu). */
export function lockScroll(locked) {
  document.documentElement.classList.toggle("scroll-locked", locked);
  if (locked) lenis?.stop();
  else lenis?.start();
}

/** Lenis driven by GSAP's ticker, plus smooth handling of in-page links. */
export function useSmoothScroll(page) {
  useEffect(() => {
    let tick;
    if (!prefersReducedMotion()) {
      lenis = new Lenis({ lerp: 0.12, autoRaf: false });
      lenis.on("scroll", ScrollTrigger.update);
      tick = (t) => lenis?.raf(t * 1000);
      gsap.ticker.add(tick);
      // Lenis needs the true time to smooth a wheel. Touch scrolls natively, so
      // there a busy moment pauses an entrance instead of skipping it.
      if (window.matchMedia("(hover: none)").matches) gsap.ticker.lagSmoothing(80, 80);
      else gsap.ticker.lagSmoothing(0);
    }

    const onClick = (e) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = e.target.closest?.("a[href]");
      if (!link || link.target) return;
      const to = resolve(link.getAttribute("href"));
      if (!to) return;
      e.preventDefault();
      if (to.path !== page) {
        navigate(to.path, to.id);
        return;
      }
      const id = to.id || "main";
      if (!document.getElementById(id)) return;
      scrollToId(id);
      window.history.pushState(null, "", id === "main" ? page : `#${id}`);
      // Move keyboard focus with the viewport, as a native jump would.
      const target = document.getElementById(id);
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };
    const onPop = () => scrollToId(window.location.hash.slice(1) || "main", { immediate: true });

    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPop);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, [page]);
}

/** Scroll to an absolute position with the same easing as in-page links. */
export function scrollToY(y) {
  if (lenis) lenis.scrollTo(y, { duration: 1.1, force: true });
  else window.scrollTo(0, y);
}
