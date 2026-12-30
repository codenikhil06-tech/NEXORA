import { RoundedBox } from "@react-three/drei";
import { chipTexture, screenTexture } from "./screens";

const [SW, SH] = [5.6, 3.5];

/** A product screen in a slim metal frame. */
export function Screen({ id }) {
  return (
    <>
      <RoundedBox args={[SW + 0.13, SH + 0.13, 0.11]} radius={0.05} smoothness={2} position-z={-0.065}>
        <meshStandardMaterial color="#2a3a63" metalness={0.7} roughness={0.3} />
      </RoundedBox>
      <mesh>
        <planeGeometry args={[SW, SH]} />
        <meshBasicMaterial map={screenTexture(id)} toneMapped={false} />
      </mesh>
    </>
  );
}

/** A single notification or figure lifted off the screen. */
export function Chip({ id, ref, ...props }) {
  return (
    <mesh ref={ref} renderOrder={2} {...props}>
      <planeGeometry />
      <meshBasicMaterial map={chipTexture(id)} transparent toneMapped={false} depthWrite={false} />
    </mesh>
  );
}
