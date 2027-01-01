/* The product screens as a stack. Each takes a turn at the front. */
import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { SOLUTIONS } from "../../data";
import { Pool } from "../glass";
import { Chip, Screen } from "../Screen";
import { clamp01, smooth, stage } from "../stage";
import { world } from "../uniforms";

const { damp } = THREE.MathUtils;
const COUNT = SOLUTIONS.length;
const HOLD = 4.2; // seconds each screen stays in front
const SHOWN = 3;

// What stands out in each product.
const CHIPS = { erp: "orders", hrms: "payslip", crm: "followup", trade: "approve", transport: "trip", automation: "message", custom: "revenue" };

function Slab({ id, index }) {
  const ref = useRef(null);
  const chip = useRef(null);
  const narrow = useThree((s) => s.size.width < s.size.height * 1.5);

  useFrame(() => {
    const t = stage.still ? 0 : world.uTime.value / HOLD;
    const at = Math.floor(t) + smooth(clamp01((t % 1) * HOLD - (HOLD - 0.9)));
    // 0 is the front; the one leaving counts from COUNT back down to COUNT - 1.
    const rank = (((index - at) % COUNT) + COUNT) % COUNT;
    const leaving = rank > COUNT - 1 ? COUNT - rank : 0;
    const g = ref.current;
    g.visible = stage.warm || rank < SHOWN || leaving > 0;
    const depth = leaving ? 0 : rank;
    g.position.set(depth * 0.62, 1.35 + depth * 0.5 - leaving * 0.9, 0.5 - depth * 1.25 + leaving * 0.6);
    // The front screen folds away; the last in line grows in behind the others.
    g.scale.setScalar(leaving ? Math.max(1 - leaving, 0.001) : smooth(clamp01(SHOWN - rank)) || 0.001);
    const near = leaving ? 1 - leaving : clamp01(1 - rank * 2);
    chip.current.visible = stage.warm || near > 0.01;
    chip.current.material.opacity = near;
    chip.current.position.set(1.75 * (narrow ? 0.85 : 1), -1.4, 0.15 + 0.7 * near);
  });

  return (
    <group ref={ref}>
      <Screen id={id} />
      <Chip id={CHIPS[id]} ref={chip} scale={[1.75, 1, 1]} />
    </group>
  );
}

export default function Dashboards() {
  const group = useRef(null);
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const r = group.current.rotation;
    const { x, y } = stage.still ? { x: 0, y: 0 } : stage.pointer;
    r.y = damp(r.y, -0.3 + x * 0.16, 3, dt);
    r.x = damp(r.x, 0.03 + y * 0.07, 3, dt);
  });
  return (
    <>
      <Pool size={10} opacity={0.4} position-y={-0.98} />
      <group ref={group}>
        {SOLUTIONS.map((s, i) => (
          <Slab key={s.id} id={s.id} index={i} />
        ))}
      </group>
    </>
  );
}
