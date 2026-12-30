import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMediaQuery } from "../../lib/hooks";

const TRAIL = { stiffness: 420, damping: 34, mass: 0.5 };

/** Names the action over anything marked data-cursor="…", such as dragging. */
export default function Cursor() {
  const fine = useMediaQuery("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const [label, setLabel] = useState("");
  const x = useSpring(useMotionValue(-100), TRAIL);
  const y = useSpring(useMotionValue(-100), TRAIL);

  useEffect(() => {
    if (!fine) return;
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setLabel(e.target.closest?.("[data-cursor]")?.dataset.cursor ?? "");
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [fine, x, y]);

  if (!fine) return null;
  return (
    <motion.div className="cursor" style={{ x, y }} aria-hidden="true">
      <motion.span animate={{ opacity: label ? 1 : 0, scale: label ? 1 : 0.6 }} transition={{ duration: 0.2 }}>
        {label || "Drag"}
      </motion.span>
    </motion.div>
  );
}
