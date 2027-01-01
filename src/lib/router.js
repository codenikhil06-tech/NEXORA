import { useSyncExternalStore } from "react";
import { PAGES, clean, idNow, pageOf } from "../routes";

const EVENT = "nexora:navigate";
const current = () => {
  const path = clean(window.location.pathname);
  return PAGES[path] ? path : "/";
};
const subscribe = (cb) => {
  window.addEventListener("popstate", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener(EVENT, cb);
  };
};

/** The path of the page on screen. */
export const usePath = () => useSyncExternalStore(subscribe, current);

export function navigate(path, id = "") {
  window.history.pushState(null, "", path + (id ? `#${id}` : ""));
  window.dispatchEvent(new Event(EVENT));
}

/**
 * Where a link leads: { path, id }, or null when it leaves the site. A bare
 * "#section" resolves to the page that section is on.
 */
export function resolve(href) {
  const url = new URL(href, window.location.href);
  if (url.origin !== window.location.origin) return null;
  const id = idNow(url.hash.slice(1));
  if (href.startsWith("#")) {
    if (document.getElementById(id)) return { path: current(), id };
    const path = pageOf(id);
    return path ? { path, id: PAGES[path].sections[0] === id ? "" : id } : null;
  }
  const path = clean(url.pathname);
  return PAGES[path] ? { path, id } : null;
}

/** Corrects an old address, such as "/solutions" or "/contact#services", on arrival. */
export function redirectOldHash() {
  const id = idNow(window.location.hash.slice(1));
  const here = current();
  const path = (id && PAGES[here].sections.includes(id) ? here : id && pageOf(id)) || here;
  const to = path + (id && !(path !== "/" && PAGES[path].sections[0] === id) ? `#${id}` : "");
  const known = clean(window.location.pathname) === here;
  if (known && to !== window.location.pathname.replace(/(.)\/+$/, "$1") + window.location.hash) window.history.replaceState(null, "", to);
}
