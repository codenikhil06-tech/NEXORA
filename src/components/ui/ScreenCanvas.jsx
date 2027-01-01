import { useEffect, useRef } from "react";
import { useDark } from "../../lib/theme";
import { canRunWorld } from "../../world/stage";
import { paintScreen } from "../../world/paint";

/** A product screen drawn in the page: `always`, or only where the 3D cannot run. */
export default function ScreenCanvas({ id, always = false }) {
  const ref = useRef(null);
  const dark = useDark();

  useEffect(() => {
    let live = true;
    // The 3D world may also stop after loading, so draw whenever it is absent.
    const draw = () => {
      if (!live || (!always && canRunWorld() && !document.documentElement.classList.contains("no-world"))) return;
      const source = paintScreen(id, dark);
      const canvas = ref.current;
      canvas.width = source.width;
      canvas.height = source.height;
      canvas.getContext("2d").drawImage(source, 0, 0);
    };
    document.fonts.ready.then(draw);
    window.addEventListener("nexora:no-world", draw);
    return () => {
      live = false;
      window.removeEventListener("nexora:no-world", draw);
    };
  }, [id, dark, always]);

  return <canvas ref={ref} className={always ? undefined : "flat"} width="1280" height="800" aria-hidden="true" />;
}
