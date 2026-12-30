/* One large screen per product. Scrolling brings each one forward. */
import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { SOLUTIONS } from "../../data";
import { Chip, Screen } from "../Screen";
import { clamp01, stage } from "../stage";

const { damp } = THREE.MathUtils;

// What stands out in each product: [chip, position].
const CHIPS = {
  erp: ["orders", [1.8, -1.45, 0.75]],
  hrms: ["payslip", [1.8, -1.45, 0.75]],
  crm: ["followup", [1.8, -1.45, 0.75]],
  trade: ["approve", [1.8, -1.45, 0.75]],
  transport: ["trip", [1.8, -1.45, 0.75]],
  automation: ["message", [1.8, -1.45, 0.75]],
  custom: ["revenue", [1.8, -1.45, 0.75]],
};

function Slab({ id, index }) {
  const ref = useRef(null);
  const chip = useRef(null);
  const narrow = useThree((s) => s.size.width < s.size.height * 1.5);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const g = ref.current;
    const at = (stage.progress.solutions ?? 0) * (SOLUTIONS.length - 1);
    // Rest on each screen, move quickly between them.
    const base = Math.floor(at);
    const pos = base + THREE.MathUtils.smoothstep(at - base, 0.28, 0.72);
    const d = stage.warm ? 0 : index - pos;
    const near = clamp01(1 - Math.abs(d) * 1.4);
    const { x, y } = stage.pointer;
    g.visible = d > -0.98 && d < 1.6;
    // The one leaving clears the text on the left before it goes.
    g.position.set(d * (d < 0 ? 15 : 7.4), 1.6, -Math.abs(d) * 3.6);
    const ry = -d * 0.6 - 0.15 + x * 0.14;
    const rx = 0.01 + y * 0.07;
    g.rotation.y = stage.still ? ry : damp(g.rotation.y, ry, 7, dt);
    g.rotation.x = stage.still ? rx : damp(g.rotation.x, rx, 5, dt);
    const p = CHIPS[id][1];
    chip.current.position.set(p[0] * (narrow ? 0.85 : 1), p[1], 0.1 + p[2] * near);
    chip.current.material.opacity = near;
  });

  return (
    <group ref={ref}>
      <Screen id={id} />
      <Chip id={CHIPS[id][0]} ref={chip} scale={[1.75, 1, 1]} />
    </group>
  );
}

export default function Dashboards() {
  return SOLUTIONS.map((s, i) => <Slab key={s.id} id={s.id} index={i} />);
}
