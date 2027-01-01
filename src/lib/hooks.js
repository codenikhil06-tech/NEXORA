import { useEffect, useState, useSyncExternalStore } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP, MOTION_OK } from "./motion";

export function useMediaQuery(query) {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
  );
}

/** True while the element is within `margin` of the viewport. */
export function useInView(ref, { margin = "0px", once = false } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && once) io.disconnect();
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin, once]);
  return inView;
}

/** The id of the section crossing the middle of the viewport. */
export function useActiveSection(ids) {
  const [active, setActive] = useState("");
  const key = ids.join(",");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
          else setActive((cur) => (cur === e.target.id ? "" : cur));
        });
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    key.split(",").forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [key]);
  return active;
}

/**
 * Site-wide scroll reveals, declared in markup:
 *   data-split    heading lines rise out of a mask
 *   data-reveal   block fades up
 *   data-stagger  direct children fade up in sequence; on phones, where the
 *                 list is taller than the screen, each as it comes into view
 * Nothing is hidden in CSS, so content stays visible without motion or JS.
 */
export function useScrollReveals(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const splits = [];
        gsap.utils.toArray("[data-split]").forEach((el) => {
          splits.push(
            SplitText.create(el, {
              type: "lines",
              mask: "lines",
              linesClass: "split-line",
              autoSplit: true,
              onSplit: (self) =>
                gsap.from(self.lines, {
                  yPercent: 105,
                  duration: 1.1,
                  ease: "power4.out",
                  stagger: 0.09,
                  scrollTrigger: { trigger: el, start: "top 86%", once: true },
                }),
            }),
          );
        });
        gsap.utils.toArray("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 28,
            autoAlpha: 0,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
        const narrow = window.matchMedia("(max-width: 959px)").matches;
        gsap.utils.toArray("[data-stagger]").forEach((el) => {
          if (narrow) {
            let column = 0;
            [...el.children].forEach((child, i, all) => {
              column = i && child.offsetTop === all[i - 1].offsetTop ? column + 1 : 0;
              gsap.from(child, {
                y: 24,
                autoAlpha: 0,
                duration: 0.8,
                delay: column * 0.06,
                scrollTrigger: { trigger: child, start: "top 92%", once: true },
              });
            });
            return;
          }
          gsap.from(el.children, {
            y: 24,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.06,
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          });
        });
        return () => splits.forEach((s) => s.revert());
      });
      // Web fonts change line heights, so measure again once they are in.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    },
    { scope },
  );

  useEffect(() => {
    // Losing the 3D world shortens the page, which moves every trigger.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("nexora:no-world", refresh);
    // So does choosing another tab on phones, where panels differ in height.
    let height = document.body.offsetHeight;
    let later;
    const ro = new ResizeObserver(() => {
      if (document.body.offsetHeight === height || !window.matchMedia("(max-width: 1023px)").matches) return;
      height = document.body.offsetHeight;
      clearTimeout(later);
      // "true" waits for scrolling to stop, so a flick is never interrupted.
      later = setTimeout(() => ScrollTrigger.refresh(true), 200);
    });
    ro.observe(document.body);
    return () => {
      window.removeEventListener("nexora:no-world", refresh);
      ro.disconnect();
      clearTimeout(later);
    };
  }, []);
}
