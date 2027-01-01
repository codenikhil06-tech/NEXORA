/*
 * Opening scene: the NEXORA platform in glass, with a module for each product
 * connected to it. Light travels along the cables from the modules inward.
 */
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useDark } from "../../lib/theme";
import { Glass, Pool, Slab, softTexture } from "../glass";
import { screenTexture } from "../screens";
import { stage } from "../stage";
import { world } from "../uniforms";

const { damp } = THREE.MathUtils;
const TURN = -Math.PI / 4;
const FONT = '"Host Grotesk Variable", Arial, sans-serif';

// Icon outlines on a 24 x 24 grid, from Lucide (ISC).
const ICONS = {
  erp: "M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z M7 16.5l-4.74-2.85 M7 16.5l5-3 M7 16.5v5.17 M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z M17 16.5l-5-3 M17 16.5l4.74-2.85 M17 16.5v5.17 M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z M12 8L7.26 5.15 M12 8l4.74-2.85 M12 13.5V8",
  hrms: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M16 3.128a4 4 0 0 1 0 7.744 M22 21v-2a4 4 0 0 0-3-3.87 M13 7a4 4 0 1 1-8 0a4 4 0 1 1 8 0",
  crm: "M11 17l2 2a1 1 0 1 0 3-3 M14 14l2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4 M21 3l1 11h-2 M3 3L2 14l6.5 6.5a1 1 0 1 0 3-3 M3 4h8",
  trade: "M12 17V7 M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8 M4 3a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v18l-2.7-1.4-2.6 1.4-2.7-1.4-2.7 1.4-2.6-1.4L4 21z",
  transport: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2 M15 18H9 M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14 M19 18a2 2 0 1 1-4 0a2 2 0 1 1 4 0 M9 18a2 2 0 1 1-4 0a2 2 0 1 1 4 0",
  automation: "M5 3h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M7 11v4a2 2 0 0 0 2 2h4 M15 13h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z",
  excel: "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M3 9h18 M3 15h18 M9 9v12 M15 9v12",
  sheets: "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M3 9h18 M9 3v18",
  database: "M21 5a9 3 0 1 1-18 0a9 3 0 1 1 18 0 M3 5v14a9 3 0 0 0 18 0V5 M3 12a9 3 0 0 0 18 0",
  api: "M18 16l4-4-4-4 M6 8l-4 4 4 4 M14.5 4l-5 16",
  software: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M14 4v4 M18 4v4 M2 8h20",
  message: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
};

// at: where the module stands [x, z]. side: the face its name is on.
// dock: where its cable meets the platform.
const MODULES = [
  { id: "crm", label: "CRM & Leads", at: [-4.15, -1.55], side: "right", dock: [-2.1, -0.7] },
  { id: "hrms", label: "HR & Payroll", at: [-4.2, 1.75], side: "right", dock: [-1.9, 0.95] },
  { id: "trade", label: "Purchase & Sales", at: [-1.6, 3.75], side: "right", dock: [-0.75, 2.1] },
  { id: "transport", label: "Transport", at: [4.1, -1.75], side: "left", dock: [2.1, -0.7] },
  { id: "erp", label: "ERP & Inventory", at: [4.35, 1.45], side: "left", dock: [1.95, 0.95] },
  { id: "automation", label: "Automation", at: [2.05, 3.65], side: "left", dock: [0.95, 1.95] },
];

// The same six places, for the systems a business already uses.
const SOURCES = [
  ["excel", "Excel files"],
  ["sheets", "Google Sheets"],
  ["software", "Your software"],
  ["database", "Databases"],
  ["message", "WhatsApp"],
  ["api", "APIs"],
].map(([id, label], i) => ({ ...MODULES[i], id, label }));

const textures = new Map();
function picture(key, w, h, draw) {
  if (!textures.has(key)) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    textures.set(key, t);
  }
  return textures.get(key);
}
const nameTexture = (text, dark) =>
  picture(`name-${text}-${dark}`, 512, 128, (g, w, h) => {
    g.fillStyle = dark ? "#f1f5f9" : "#12275c";
    g.textAlign = "center";
    g.textBaseline = "middle";
    let size = 70;
    do g.font = `600 ${size--}px ${FONT}`;
    while (g.measureText(text).width > w - 16);
    g.fillText(text, w / 2, h / 2);
  });
const iconTexture = (id) =>
  picture(`icon-${id}`, 192, 192, (g, w) => {
    const gr = g.createLinearGradient(0, 0, w, w);
    gr.addColorStop(0, "#5aa2ff");
    gr.addColorStop(1, "#2459e6");
    g.fillStyle = gr;
    g.beginPath();
    g.roundRect(8, 8, w - 16, w - 16, 40);
    g.fill();
    g.translate(43, 43);
    g.scale(4.4, 4.4);
    g.strokeStyle = "#ffffff";
    g.lineWidth = 1.7;
    g.lineCap = g.lineJoin = "round";
    g.stroke(new Path2D(ICONS[id]));
  });

/** A word printed on the front-left or front-right face of a block. */
function Name({ text, side, reach, y, w }) {
  const dark = useDark();
  const right = side === "right";
  return (
    <mesh position={right ? [reach, y, 0] : [0, y, reach]} rotation-y={right ? Math.PI / 2 : 0} renderOrder={8}>
      <planeGeometry args={[w, w / 4]} />
      <meshBasicMaterial map={nameTexture(text, dark)} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

function Module({ id, label, at, side }) {
  return (
    <group position={[at[0], 0, at[1]]}>
      <Pool size={4.4} opacity={0.34} position-y={0.005} />
      <group rotation-y={TURN}>
        <Slab w={2.02} h={0.1} r={0.34} alpha={0.55} order={1} />
        <Slab w={1.8} h={0.1} r={0.3} alpha={0.6} order={2} position-y={0.13} />
        <Slab w={1.52} h={0.74} r={0.16} alpha={0.66} order={3} position-y={0.26} />
        <Name text={label} side={side} reach={0.775} y={0.6} w={1.36} />
        <group position-y={1.05} rotation-y={side === "right" ? 0.95 : 0.6}>
          <mesh position-y={0.42} rotation-x={Math.PI / 2} renderOrder={6}>
            <boxGeometry args={[0.92, 0.07, 0.92]} />
            <Glass alpha={0.5} height={0.07} />
          </mesh>
          <mesh position={[0, 0.42, 0.05]} renderOrder={7}>
            <planeGeometry args={[0.7, 0.7]} />
            <meshBasicMaterial map={iconTexture(id)} transparent depthWrite={false} toneMapped={false} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function Cables({ modules }) {
  const dark = useDark();
  const pulses = useRef([]);
  const curves = useMemo(
    () =>
      modules.map(({ at, dock }) => {
        const [a, b] = [new THREE.Vector3(at[0], 0.12, at[1]), new THREE.Vector3(dock[0], 0.12, dock[1])];
        // Two straight runs with a rounded corner, like a cable laid on a floor.
        const run = (Math.abs(b.x - a.x) + Math.abs(b.z - a.z)) / 2;
        const corner = new THREE.Vector3(a.x + Math.sign(b.x - a.x) * run, 0.12, a.z + Math.sign(b.z - a.z) * run * 0.35);
        const path = new THREE.CurvePath();
        const [p, q] = [a.clone().lerp(corner, 0.72), corner.clone().lerp(b, 0.28)];
        path.add(new THREE.LineCurve3(a, p));
        path.add(new THREE.QuadraticBezierCurve3(p, corner, q));
        path.add(new THREE.LineCurve3(q, b));
        return path;
      }),
    [modules],
  );
  const tubes = useMemo(() => curves.map((c) => new THREE.TubeGeometry(c, 60, 0.045, 8)), [curves]);

  useFrame(() => {
    const t = world.uTime.value;
    pulses.current.forEach((m, i) => {
      if (!m) return;
      const k = stage.still ? 0.62 : (t * 0.22 + i * 0.37) % 1;
      m.position.copy(curves[i].getPoint(k));
      m.material.opacity = Math.sin(k * Math.PI) ** 0.5;
    });
  });

  return curves.map((_, i) => (
    <group key={modules[i].id}>
      <mesh geometry={tubes[i]} renderOrder={0}>
        <meshBasicMaterial color={dark ? "#2f7be0" : "#8fd3fb"} transparent opacity={0.85} depthWrite={false} toneMapped={false} />
      </mesh>
      <sprite
        ref={(el) => {
          pulses.current[i] = el;
        }}
        scale={0.46}
        renderOrder={0.5}
      >
        <spriteMaterial map={softTexture()} color={dark ? "#9fe4ff" : "#17b1ff"} transparent depthWrite={false} toneMapped={false} />
      </sprite>
    </group>
  ));
}

const CUBES = [[-0.62, -0.62, 3], [0.62, -0.62, 3.2], [-0.62, 0.62, 3.4], [0.62, 0.62, 3.8]];

function Platform({ caption }) {
  const dark = useDark();
  return (
    <group>
      <Pool size={11} opacity={0.5} position-y={0.002} />
      <group rotation-y={TURN}>
        <Slab w={4.5} h={0.14} r={0.7} alpha={0.55} order={1} rim={0.016} />
        <Slab w={4.15} h={0.16} r={0.62} alpha={0.6} order={1.4} position-y={0.17} rim={0.016} />
        <Slab w={3.75} h={0.72} r={0.42} alpha={0.74} order={2} position-y={0.36} rim={0.018} />
        <Slab w={3.3} h={0.1} r={0.32} tone="blue" alpha={0.92} order={2.4} position-y={1.1} />
        <Name text="NEXORA" side="left" reach={1.89} y={0.72} w={1.9} />
        <Name text={caption} side="right" reach={1.89} y={0.72} w={1.7} />
        {CUBES.map(([x, z, order], i) => (
          <Slab key={i} w={1.12} h={i === 3 ? 0.86 : 1.02} r={0.09} tone="cyan" alpha={0.42} order={order} position={[x, 1.22, z]} />
        ))}
        <Slab w={0.5} h={0.44} r={0.06} tone="cyan" alpha={0.95} order={3.6} position={[0.62, 1.42, 0.62]} />
        <sprite position={[0.62, 1.66, 0.62]} scale={dark ? 2.3 : 1.9} renderOrder={5}>
          <spriteMaterial map={softTexture()} color={dark ? "#6fd6ff" : "#ffffff"} transparent opacity={0.85} depthWrite={false} depthTest={false} toneMapped={false} />
        </sprite>
      </group>
    </group>
  );
}

function Display() {
  const dark = useDark();
  const ref = useRef(null);
  useFrame(() => {
    if (!stage.still) ref.current.position.y = 3.75 + Math.sin(world.uTime.value * 0.7) * 0.05;
  });
  return (
    <group ref={ref} position={[0.1, 3.75, -1.1]} rotation={[-0.16, 0.3, 0]}>
      <mesh rotation-x={Math.PI / 2} position-z={-0.05} renderOrder={2.6}>
        <boxGeometry args={[4.34, 0.08, 2.8]} />
        <Glass alpha={0.55} height={0.08} />
      </mesh>
      <mesh renderOrder={2.7}>
        <planeGeometry args={[4.08, 2.55]} />
        <meshBasicMaterial map={screenTexture("erp", dark)} transparent opacity={0.94} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Scene({ modules, caption }) {
  const group = useRef(null);
  useFrame((_, delta) => {
    const { x, y } = stage.pointer;
    const r = group.current.rotation;
    const dt = Math.min(delta, 0.05);
    r.y = stage.still ? 0 : damp(r.y, x * 0.14, 3, dt);
    r.x = stage.still ? 0 : damp(r.x, y * 0.05, 3, dt);
  });
  return (
    <group ref={group} position-y={-0.98}>
      <Cables modules={modules} />
      {modules.map((m) => (
        <Module key={m.id} {...m} />
      ))}
      <Platform caption={caption} />
      <Display />
    </group>
  );
}

export default function Hero() {
  return <Scene modules={MODULES} caption="One system" />;
}
export function Integration() {
  return <Scene modules={SOURCES} caption="All your data" />;
}
