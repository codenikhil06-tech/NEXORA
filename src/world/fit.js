/*
 * Places a 3D scene in the space its section's text leaves free, like an image
 * in the page's layout. Wide desktop screens frame scenes by hand instead (see
 * `shift` in rig.js); everywhere else text and scene must never meet, whatever
 * the screen's shape or the length of the text.
 */

// box: what the scene covers as [left, bottom, right, top], in fractions of the
//      screen height from its centre, seen from the camera path in rig.js.
// text: the blocks it has to stay clear of.
// pad: extra room in pixels, for labels that stick out.
// max: how far it may be enlarged where there is plenty of room.
const HERO = { box: [-0.54, -0.44, 0.54, 0.35], text: ".hero-copy > *" };
const SCENES = {
  home: HERO,
  integration: HERO,
  services: { box: [-0.41, -0.4, 0.63, 0.37], text: ".hero-copy > *" },
  work: { box: [-0.48, -0.3, 0.48, 0.3], text: ".work-body > *" },
  why: { box: [-0.22, -0.17, 0.28, 0.29], text: "h2, .why-card", max: 0.8 },
  catalogue: { box: [-0.39, -0.42, 0.39, 0.19], text: ".services-side, .services-card" },
  tech: { box: [-0.5, -0.38, 0.5, 0.38], text: "h2, .tech-filter", pad: [30, 34] },
};
const GAP = 16;
/** Below this height in pixels a scene is a smudge, so it is left out. */
const MIN_HEIGHT = 56;

/** Width of the project screen in world units while its scene is fitted. */
export const FITTED_SCREEN = { ratio: 1.6, width: 0.96 * 2 * 8.4 * Math.tan(Math.PI / 10) };

export const needsFit = (w, h) => w < 1200 || w / h < 1.55;

const saved = new Map();

/** The largest picture of `box` proportions that fits around the obstacles. */
function largest([x0, y0, x1, y1], obstacles, [bw, bh], [px, py], max) {
  const within = (v, a, b) => v >= a && v <= b;
  const xs = [x0, x1, ...obstacles.flatMap((o) => [o[0], o[2]])].filter((v) => within(v, x0, x1));
  const ys = [y0, y1, ...obstacles.flatMap((o) => [o[1], o[3]])].filter((v) => within(v, y0, y1));
  let best = { zoom: 0, x: 0, y: 0, room: 0 };
  for (const l of xs)
    for (const r of xs)
      for (const t of ys)
        for (const b of ys) {
          if (r <= l || b <= t) continue;
          // Of equally good places take the roomiest, and stand in its middle.
          const zoom = Math.min(max, (r - l - 2 * px) / bw, (b - t - 2 * py) / bh);
          const room = (r - l) * (b - t);
          if (zoom < best.zoom || (zoom === best.zoom && room <= best.room)) continue;
          if (obstacles.some((o) => o[0] < r && o[2] > l && o[1] < b && o[3] > t)) continue;
          best = { zoom, x: (l + r) / 2, y: (t + b) / 2, room };
        }
  return best;
}

/**
 * Where scene `id` goes on a w x h screen: its zoom and centre in pixels. `y`
 * is measured from `top`, the section's own top edge, so the scene scrolls
 * with its section. Null when the section is not on the page.
 */
export function fit(id, w, h) {
  const scene = SCENES[id];
  const section = document.getElementById(id);
  if (!scene || !section) return null;
  const frame = (section.querySelector(".stick") ?? section).getBoundingClientRect();
  const head = document.querySelector(".header-bar")?.getBoundingClientRect().bottom ?? 0;
  const foot = document.querySelector(".bottom-nav")?.offsetHeight ?? 0;
  const obstacles = [...section.querySelectorAll(scene.text)]
    .map((el) => el.getBoundingClientRect())
    .filter((r) => r.width && r.height)
    .map((r) => [r.left - GAP, r.top - frame.top - GAP, r.right + GAP, r.bottom - frame.top + GAP].map(Math.round));
  const side = Math.max(GAP, section.querySelector(".wrap").getBoundingClientRect().left);
  const area = [side, head + GAP / 2, w - side, frame.height - foot - GAP / 2].map(Math.round);

  // Measuring is cheap; searching happens only when something has moved.
  const key = `${area}|${obstacles}|${h}`;
  let hit = saved.get(id);
  if (hit?.key !== key) {
    const [l, b, r, t] = scene.box;
    const size = [(r - l) * h, (t - b) * h];
    hit = { key, ...largest(area, obstacles, size, scene.pad ?? [0, 0], scene.max ?? 1.25), cx: (l + r) / 2, cy: (b + t) / 2 };
    if (hit.zoom * size[1] < MIN_HEIGHT) hit.zoom = 0;
    saved.set(id, hit);
  }
  return { ...hit, top: frame.top };
}
