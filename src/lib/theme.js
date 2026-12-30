import { useSyncExternalStore } from "react";

const root = () => document.documentElement;
const subscribe = (cb) => {
  const mo = new MutationObserver(cb);
  mo.observe(root(), { attributes: true, attributeFilter: ["class"] });
  return () => mo.disconnect();
};

/** True in dark mode. For canvas and WebGL, which cannot read CSS variables. */
export const useDark = () => useSyncExternalStore(subscribe, () => root().classList.contains("dark"));
