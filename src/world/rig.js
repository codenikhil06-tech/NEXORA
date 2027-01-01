import { clamp01 } from "./stage";

/*
 * The camera path. Within a page, entries follow the order of its sections;
 * sections that are not on the current page are skipped. Each entry ties a page section to a place
 * in the world. While a section fills the screen the camera eases from `a` to
 * `b`; between sections it moves to the next place. Positions are relative to
 * `at`.
 *
 * shift moves the subject on screen as a fraction of the viewport, so it can
 * sit beside the text on wide screens and above it on narrow ones (mshift).
 * mfar steps back further on narrow screens for wide subjects.
 * The tone of the whole world follows the site theme.
 */
export const KEYS = [
  {
    id: "home",
    at: [0, 0, 0],
    a: { pos: [0, 8.9, 16.6], look: [0, 0.75, 0] },
    b: { pos: [0, 7.8, 15.2], look: [0, 0.75, 0] },
    shift: [0.19, -0.005],
    mshift: [0, 0.245],
    mfar: 1.3,
    floor: 0.35,
  },
  {
    id: "problem",
    at: [0, 0, -140],
    a: { pos: [0, 1.5, 12.6], look: [0, 1.6, 0] },
    b: { pos: [1.4, 1.6, 11.4], look: [0, 1.7, 0] },
    shift: [0.19, 0],
    mshift: [0, 0.18],
    mfar: 1.32,
    floor: 0.7,
  },
  {
    id: "work",
    at: [0, 0, -280],
    a: { pos: [0, 0, 8.4], look: [0, 0, 0] },
    b: { pos: [0, 0, 8.4], look: [0, 0, 0] },
    shift: [-0.155, -0.035],
    mshift: [0, 0.2],
    floor: 0,
  },
  {
    id: "why",
    at: [0, 0, -420],
    a: { pos: [-1.6, 0.4, 10.8], look: [0, 0.1, 0] },
    b: { pos: [1.6, 0.4, 10.8], look: [0, 0.1, 0] },
    shift: [0.16, 0.06],
    mshift: [0, 0.27],
    mfar: 1.2,
    floor: 0.5,
  },
  {
    id: "services",
    at: [0, 0, -70],
    a: { pos: [0, 1.8, 11.6], look: [0, 1.55, 0] },
    b: { pos: [0, 1.9, 10.6], look: [0, 1.55, 0] },
    shift: [0.21, 0],
    mshift: [0, 0.22],
    mfar: 1.18,
    floor: 0.6,
  },
  {
    id: "catalogue",
    at: [0, 0, -210],
    a: { pos: [0, 2.7, 10.2], look: [0, 0.75, 0] },
    b: { pos: [0, 2.7, 10.2], look: [0, 0.75, 0] },
    shift: [-0.24, 0.13],
    mshift: [0, 0.14],
    mfar: 1.18,
    floor: 0.6,
  },
  {
    id: "tech",
    at: [0, 0, -350],
    a: { pos: [0, 0, 8.6], look: [0, 0, 0] },
    b: { pos: [0, 0, 8.6], look: [0, 0, 0] },
    shift: [0.17, -0.035],
    mshift: [0, 0.18],
    mfar: 1.18,
    floor: 0,
  },
  {
    id: "integration",
    at: [0, 0, -490],
    a: { pos: [0, 8.9, 16.6], look: [0, 0.75, 0] },
    b: { pos: [0, 7.8, 15.2], look: [0, 0.75, 0] },
    shift: [0.19, -0.005],
    mshift: [0, 0.245],
    mfar: 1.3,
    floor: 0.35,
  },
];

/** How much further back the camera stands on narrower screens. */
export const standBack = (aspect) =>
  aspect < 0.95 ? Math.min(1.75, 1.02 / aspect ** 0.72) : aspect < 1.5 ? 1.5 / aspect : 1;

/**
 * Where the page is along the path: { i, j, k } meaning "between key i and
 * key j, k of the way", plus progress through whichever section is held.
 */
export function locate(vh, progress) {
  const spans = [];
  KEYS.forEach((key, n) => {
    const el = document.getElementById(key.id);
    if (!el) return;
    const r = el.getBoundingClientRect();
    let [start, end] = [r.top, r.bottom - vh];
    if (end < start) start = end = (start + end) / 2;
    progress[key.id] = end > start ? clamp01(-start / (end - start)) : start > 0 ? 0 : 1;
    spans.push({ n, start, end });
  });
  if (!spans.length) return { i: 0, j: 0, k: 0 };
  for (let s = 0; s < spans.length; s++) {
    const cur = spans[s];
    if (cur.start > 0) {
      const prev = spans[s - 1];
      if (!prev) return { i: cur.n, j: cur.n, k: 0 };
      const gap = cur.start - prev.end;
      if (gap < vh * 1.9) return { i: prev.n, j: cur.n, k: -prev.end / gap };
      // Other sections lie between: wait in open space while they pass.
      const leave = clamp01(-prev.end / (vh * 0.9));
      const arrive = clamp01(1 - cur.start / (vh * 0.9));
      return { i: prev.n, j: cur.n, k: (leave + arrive) / 2, open: true };
    }
    if (cur.end >= 0) return { i: cur.n, j: cur.n, k: 0 };
  }
  const last = spans.at(-1).n;
  return { i: last, j: last, k: 0 };
}

/** True when an opaque section covers the whole screen, so 3D can rest. */
export function isCovered(vh) {
  for (const el of document.querySelectorAll("[data-cover]")) {
    const r = el.getBoundingClientRect();
    if (r.top <= 0 && r.bottom >= vh) return true;
  }
  return false;
}
