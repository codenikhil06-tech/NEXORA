/* The NEXORA mark on a quiet plinth, turning only as the page scrolls. */
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import NexoraMark from "../NexoraMark";
import { stage } from "../stage";

export default function Emblem() {
  const mark = useRef(null);
  useFrame((_, delta) => {
    const goal = -0.55 + (stage.progress.why ?? 0) * 0.7 + stage.pointer.x * 0.25;
    const r = mark.current.rotation;
    r.y = stage.still ? goal : THREE.MathUtils.damp(r.y, goal, 3, Math.min(delta, 0.05));
  });
  return (
    <group position-y={0.35}>
      <group ref={mark}>
        <NexoraMark scale={1.2} />
      </group>
    </group>
  );
}
