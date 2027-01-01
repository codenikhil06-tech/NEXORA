/*
 * One object per service, built from primitives in the NEXORA palette.
 * Each sits on y = 0 and is roughly two units tall.
 */
import { RoundedBox } from "@react-three/drei";

const PEARL = "#f2f6ff";
const BLUE = "#2563eb";
const STEEL = "#7cb8f7";
const NAVY = "#2c4a9a";
const MINT = "#10b981";

function Mat({ c, glow = 0 }) {
  return <meshPhysicalMaterial color={c} roughness={0.28} metalness={0.12} clearcoat={1} clearcoatRoughness={0.14} emissive={c} emissiveIntensity={glow || (c === PEARL ? 0.04 : 0.1)} />;
}
function B({ s, c = PEARL, r = 0.05, glow, ...p }) {
  return (
    <RoundedBox args={s} radius={Math.min(r, ...s.map((v) => v * 0.45))} smoothness={3} {...p}>
      <Mat c={c} glow={glow} />
    </RoundedBox>
  );
}
function Cyl({ a, c = PEARL, glow, ...p }) {
  return (
    <mesh {...p}>
      <cylinderGeometry args={[...a, 40]} />
      <Mat c={c} glow={glow} />
    </mesh>
  );
}
function Ball({ r, c = PEARL, glow, ...p }) {
  return (
    <mesh {...p}>
      <sphereGeometry args={[r, 32, 24]} />
      <Mat c={c} glow={glow} />
    </mesh>
  );
}
function Person({ c, s = 1, ...p }) {
  return (
    <group scale={s} {...p}>
      <mesh position-y={0.42}>
        <capsuleGeometry args={[0.27, 0.36, 8, 32]} />
        <Mat c={c} />
      </mesh>
      <Ball r={0.23} c={c} position-y={1.18} />
    </group>
  );
}

const People = () => (
  <>
    <Person c={BLUE} s={1.3} />
    <Person c={PEARL} position={[-0.86, 0, 0.12]} />
    <Person c={PEARL} position={[0.86, 0, 0.12]} />
    <Person c={STEEL} s={0.8} position={[0.1, 0, 0.98]} />
  </>
);
const Tower = () =>
  [0, 1, 2, 3].map((f) => (
    <group key={f} position-y={0.12 + f * 0.54} rotation-y={f * 0.16}>
      <B s={[1.9 - f * 0.18, 0.16, 1.9 - f * 0.18]} c={f === 3 ? BLUE : PEARL} />
      {[-1, 1].flatMap((x) =>
        [-1, 1].map((z) => <B key={`${x}${z}`} s={[0.16, 0.36, 0.16]} c={NAVY} position={[x * 0.62, 0.27, z * 0.62]} />),
      )}
      <B s={[0.42, 0.3, 0.42]} c={f % 2 ? STEEL : BLUE} glow={0.5} position={[f % 2 ? 0.2 : -0.2, 0.24, 0]} />
    </group>
  ));
const Network = () => (
  <group position-y={1.05}>
    <Ball r={0.46} c={BLUE} glow={0.4} />
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const a = (i / 6) * Math.PI * 2;
      const y = i % 2 ? 0.5 : -0.38;
      return (
        <group key={i} rotation-y={-a}>
          <Ball r={i % 3 === 0 ? 0.25 : 0.19} c={i % 3 === 0 ? STEEL : PEARL} position={[1.24, y, 0]} />
          <mesh position={[0.66, y * 0.5, 0]} rotation-z={Math.atan2(y, 1.24) - Math.PI / 2}>
            <cylinderGeometry args={[0.025, 0.025, 1.2, 10]} />
            <meshBasicMaterial color="#8ea3c9" />
          </mesh>
        </group>
      );
    })}
  </group>
);
const Crates = () =>
  [[-0.5, 0.42, 0.34, PEARL], [0.44, 0.42, 0.42, BLUE], [-0.32, 0.42, -0.6, PEARL], [0.6, 0.42, -0.52, NAVY], [0.02, 1.27, 0, STEEL]].map(([x, y, z, c], i) => (
    <group key={i} position={[x, y, z]} rotation-y={i === 4 ? 0.4 : i * 0.06}>
      <B s={[0.84, 0.84, 0.84]} c={c} />
      <B s={[0.17, 0.86, 0.86]} c={c === PEARL ? BLUE : PEARL} r={0.02} />
    </group>
  ));
const Order = () => (
  <group rotation={[-0.32, 0.3, 0]} position={[0, 1.02, 0]}>
    {[0, 1, 2].map((i) => (
      <B key={i} s={[1.42, 1.86, 0.06]} c={i === 2 ? PEARL : i ? STEEL : BLUE} r={0.03} position={[(2 - i) * 0.15, (2 - i) * 0.09, i * 0.16]} />
    ))}
    {[0.55, 0.28, 0.01].map((y, i) => (
      <B key={y} s={[[0.72, 0.98, 0.84][i], 0.09, 0.03]} c={i ? "#bcd0f5" : BLUE} position={[[-0.18, -0.05, -0.12][i], y, 0.37]} />
    ))}
    <B s={[0.5, 0.24, 0.05]} c={MINT} glow={0.5} position={[0.32, -0.58, 0.38]} />
  </group>
);
const Billing = () => (
  <>
    {[0.62, 1.02, 0.82, 1.5].map((h, i) => (
      <B key={i} s={[0.36, h, 0.36]} c={i === 3 ? BLUE : PEARL} glow={i === 3 ? 0.5 : 0} position={[-0.86 + i * 0.5, h / 2, -0.34]} />
    ))}
    {[[-0.55, 5], [0.2, 3], [0.86, 6]].flatMap(([x, n], k) =>
      Array.from({ length: n }, (_, i) => <Cyl key={`${k}${i}`} a={[0.31, 0.31, 0.09]} c={k === 1 ? PEARL : STEEL} position={[x, 0.05 + i * 0.115, 0.6]} />),
    )}
  </>
);
const Check = () => (
  <group rotation={[-0.22, -0.28, 0]} position={[0, 1.1, 0]}>
    <B s={[1.7, 2, 0.12]} c={NAVY} r={0.06} />
    <B s={[0.6, 0.2, 0.2]} c={STEEL} position={[0, 1, 0.06]} />
    {[0.52, 0.02, -0.48].map((y, i) => (
      <group key={y} position={[0, y, 0.1]}>
        <B s={[0.32, 0.32, 0.1]} c={i < 2 ? MINT : PEARL} glow={i < 2 ? 0.5 : 0} position-x={-0.52} />
        <B s={[[0.9, 0.7, 0.82][i], 0.11, 0.05]} c={PEARL} position-x={[0.22, 0.12, 0.18][i]} />
      </group>
    ))}
  </group>
);
const Truck = () => (
  <group position-y={0.28} rotation-y={0.25} scale={1.12}>
    <B s={[1.7, 1.12, 0.96]} c={PEARL} position={[-0.42, 0.72, 0]} />
    <B s={[1.72, 0.16, 0.98]} c={BLUE} position={[-0.42, 0.5, 0]} glow={0.4} />
    <B s={[0.66, 0.84, 0.9]} c={BLUE} r={0.12} position={[0.86, 0.56, 0]} />
    <B s={[0.1, 0.34, 0.74]} c={NAVY} position={[1.16, 0.7, 0]} />
    <B s={[0.05, 0.12, 0.2]} c="#fff3c8" glow={1.6} position={[1.2, 0.3, 0.3]} />
    <B s={[0.05, 0.12, 0.2]} c="#fff3c8" glow={1.6} position={[1.2, 0.3, -0.3]} />
    {[-0.86, -0.3, 0.86].map((x) => (
      <Cyl key={x} a={[0.25, 0.25, 1.06]} c={NAVY} rotation-x={Math.PI / 2} position={[x, 0.02, 0]} />
    ))}
  </group>
);
function Gear({ r, teeth, c, ...p }) {
  return (
    <group {...p}>
      <mesh>
        <torusGeometry args={[r * 0.72, r * 0.2, 20, 60]} />
        <Mat c={c} />
      </mesh>
      {Array.from({ length: teeth }, (_, i) => {
        const a = (i / teeth) * Math.PI * 2;
        return <B key={i} s={[r * 0.3, r * 0.3, r * 0.32]} c={c} position={[Math.cos(a) * r * 0.98, Math.sin(a) * r * 0.98, 0]} rotation-z={a} />;
      })}
      <mesh rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[r * 0.2, r * 0.2, r * 0.4, 28]} />
        <Mat c={PEARL} glow={0.3} />
      </mesh>
    </group>
  );
}
const Gears = () => (
  <group rotation-y={-0.35}>
    <Gear r={0.88} teeth={12} c={BLUE} position={[-0.4, 1.0, 0]} />
    <Gear r={0.56} teeth={8} c={STEEL} position={[0.92, 1.66, 0.05]} rotation-z={0.2} />
    <Gear r={0.44} teeth={7} c={PEARL} position={[0.86, 0.54, 0.12]} />
  </group>
);
const Chat = () => (
  <group rotation-y={-0.3} position-y={0.1}>
    <group position={[-0.24, 1.32, 0]}>
      <B s={[1.7, 1, 0.34]} c="#2f9e6e" r={0.17} glow={0.28} />
      <mesh position={[-0.52, -0.58, 0]} rotation-z={Math.PI}>
        <coneGeometry args={[0.2, 0.36, 4]} />
        <Mat c="#2f9e6e" glow={0.28} />
      </mesh>
      {[-0.42, 0, 0.42].map((x) => <Ball key={x} r={0.12} c="#ffffff" glow={0.4} position={[x, 0, 0.18]} />)}
    </group>
    <B s={[1.2, 0.62, 0.28]} c={PEARL} r={0.14} position={[0.46, 0.42, 0.4]} />
    <B s={[0.7, 0.09, 0.04]} c={BLUE} position={[0.4, 0.5, 0.56]} />
    <B s={[0.46, 0.09, 0.04]} c="#bcd0f5" position={[0.28, 0.32, 0.56]} />
  </group>
);
const Mail = () => (
  <group rotation={[-0.12, 0.35, 0.05]} position-y={1.06}>
    <B s={[2, 1.32, 0.24]} c={PEARL} r={0.09} />
    {[1, -1].map((s) => (
      <B key={s} s={[1.18, 0.1, 0.07]} c={BLUE} glow={0.4} position={[s * 0.48, 0.24, 0.14]} rotation-z={s * 0.58} />
    ))}
    <Ball r={0.27} c={STEEL} glow={0.6} position={[1, 0.66, 0.14]} />
  </group>
);

/** Chosen by `model` of each service in data.js. */
export const SERVICE_MODELS = [People, Tower, Network, Crates, Order, Billing, Check, Truck, Gears, Chat, Mail];
