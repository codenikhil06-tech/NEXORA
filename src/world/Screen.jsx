import { RoundedBox } from "@react-three/drei";
import { useDark } from "../lib/theme";
import { chipTexture, screenTexture } from "./screens";

const [SW, SH] = [5.6, 3.5];

/** A product screen in a slim frame. */
export function Screen({ id }) {
  const dark = useDark();
  return (
    <>
      <RoundedBox args={[SW + 0.13, SH + 0.13, 0.11]} radius={0.05} smoothness={2} position-z={-0.065}>
        <meshStandardMaterial color={dark ? "#2a4580" : "#dbe8ff"} metalness={0.2} roughness={0.25} />
      </RoundedBox>
      <mesh>
        <planeGeometry args={[SW, SH]} />
        <meshBasicMaterial map={screenTexture(id, dark)} toneMapped={false} />
      </mesh>
    </>
  );
}

/** A single notification or figure lifted off the screen. */
export function Chip({ id, ref, ...props }) {
  const dark = useDark();
  return (
    <mesh ref={ref} renderOrder={2} {...props}>
      <planeGeometry />
      <meshBasicMaterial map={chipTexture(id, dark)} transparent toneMapped={false} depthWrite={false} />
    </mesh>
  );
}
