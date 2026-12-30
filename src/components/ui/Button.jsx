import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";

const SPRING = { stiffness: 220, damping: 18, mass: 0.4 };

/** Leans toward the pointer. Mouse only; Framer drops it for reduced motion. */
export function Magnetic({ children, strength = 0.1, className = "" }) {
  const ref = useRef(null);
  const x = useSpring(useMotionValue(0), SPRING);
  const y = useSpring(useMotionValue(0), SPRING);
  return (
    <motion.span
      ref={ref}
      className={`magnetic ${className}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/** The site's button. Renders a link when given `href`. */
export default function Button({ variant = "primary", arrow = false, className = "", children, ...props }) {
  const Tag = props.href ? "a" : "button";
  return (
    <Tag type={props.href ? undefined : "button"} className={`button is-${variant} ${className}`} {...props}>
      <span>{children}</span>
      {arrow && (
        <span className="button-arrow" aria-hidden="true">
          <ArrowRight />
          <ArrowRight />
        </span>
      )}
    </Tag>
  );
}
