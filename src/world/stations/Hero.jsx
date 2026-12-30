/* Opening scene: the product itself. ERP in front, CRM and HR behind it. */
import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Chip, Screen } from "../Screen";
import { stage } from "../stage";

const { damp } = THREE.MathUtils;
const BACK = [
  { id: "crm", pos: [-2.1, 2.5, -2.7], rot: 0.12 },
  { id: "hrms", pos: [2.5, 2.75, -4.4], rot: -0.3 },
];

export default function Hero() {
  const group = useRef(null);
  const chips = useRef(null);
  const narrow = useThree((s) => s.size.width < s.size.height * 1.5);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const { x, y } = stage.pointer;
    const p = stage.progress.home ?? 0;
    const [ry, rx] = [-0.27 + x * 0.16, 0.02 + y * 0.08];
    const g = group.current;
    g.rotation.y = stage.still ? -0.27 : damp(g.rotation.y, ry, 3, dt);
    g.rotation.x = stage.still ? 0.02 : damp(g.rotation.x, rx, 3, dt);
    // Layers part slightly as the page moves on.
    chips.current.position.z = p * 0.8;
  });

  const k = narrow ? 0.78 : 1;
  return (
    <group ref={group} position-y={0.1}>
      <group position={[0, 1.35, 0.4]}>
        <Screen id="erp" />
      </group>
      {BACK.map((b) => (
        <group key={b.id} position={b.pos} rotation-y={b.rot}>
          <Screen id={b.id} />
        </group>
      ))}
      <group ref={chips}>
        <Chip id="message" position={[1.75 * k, 0.02, 1.3]} scale={[1.75, 1, 1]} />
      </group>
    </group>
  );
}
