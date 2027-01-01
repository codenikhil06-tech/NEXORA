import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import Atmosphere from "./Atmosphere";
import { fit, needsFit } from "./fit";
import { KEYS, isCovered, locate, standBack } from "./rig";
import { clamp01, lerp, smooth, stage } from "./stage";
import Ecosystem from "./stations/Ecosystem";
import Dashboards from "./stations/Dashboards";
import Emblem from "./stations/Emblem";
import Gallery from "./stations/Gallery";
import Hero, { Integration } from "./stations/Hero";
import Order from "./stations/Order";
import Pedestal from "./stations/Pedestal";
import { world } from "./uniforms";

// Scenes by name. Each is built the first time a page that needs it opens.
const STATIONS = { home: Hero, problem: Order, catalogue: Pedestal, work: Gallery, tech: Ecosystem, why: Emblem, services: Dashboards, integration: Integration };
const needed = (sections) => KEYS.filter((k) => sections.includes(k.id)).map((k) => k.id);

const v = { a: new THREE.Vector3(), b: new THREE.Vector3(), look: new THREE.Vector3(), look2: new THREE.Vector3() };

/** Camera pose of one key at its own progress. */
function pose(key, p, far, pos, look) {
  const e = smooth(p);
  for (let n = 0; n < 3; n++) {
    look.setComponent(n, key.at[n] + lerp(key.a.look[n], key.b.look[n], e));
    pos.setComponent(n, key.at[n] + lerp(key.a.pos[n], key.b.pos[n], e));
  }
  // Narrow screens stand further back so the subject still fits.
  pos.sub(look).multiplyScalar(far).add(look);
}

/** Frames each stop is drawn for while warming up. */
const WARM_FRAMES = 2;

function Rig({ groups, warmup, onReady, onSlow }) {
  const { camera, size } = useThree();
  const eased = useRef({ x: 0, y: 0 });
  const pace = useRef({ n: 0, sum: 0 });
  const placed = useRef({});

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    // The canvas keeps its height while a phone's address bar comes and goes.
    const vh = size.height;
    let { i, j, k, open } = locate(vh, stage.progress);
    if (stage.warm) {
      // Tour every stop, so the driver finishes each scene's shaders and
      // textures now and not when it first scrolls into view.
      const w = warmup.current;
      const stops = KEYS.map((_, n) => n).filter((n) => groups.current[KEYS[n].id]);
      i = j = stops[Math.min(Math.floor(w.frame / WARM_FRAMES), stops.length - 1)] ?? 0;
      k = 0;
      w.frame++;
      if (w.frame > stops.length * WARM_FRAMES) {
        stage.warm = false;
        onReady();
      }
    } else if (delta < 0.25) {
      // Lower the resolution if the machine cannot keep up.
      const p = pace.current;
      p.sum += delta;
      if (++p.n === 90) {
        if (p.sum / p.n > 1 / 42) onSlow();
        pace.current = { n: 0, sum: 0 };
      }
    }
    const t = smooth(k);
    const [A, B] = [KEYS[i], KEYS[j]];
    const aspect = size.width / size.height;
    const narrow = aspect < 0.95;
    const back = standBack(aspect);
    const far = (key) => back * (narrow ? (key.mfar ?? 1) : 1);
    // Where text and scene share little room, one scene shows at a time, set
    // into the page beside or above its text and scrolling along with it.
    const on = k < 0.5 ? A : B;
    const spot = needsFit(size.width, size.height) ? fit(on.id, size.width, size.height) : null;
    stage.fit = spot;
    const shown = i === j ? 1 : smooth(clamp01(k < 0.5 ? (0.5 - k) / 0.12 : (k - 0.5) / 0.2));

    KEYS.forEach((key, n) => {
      stage.weight[key.id] = n === i && n === j ? 1 : n === i ? 1 - t : n === j ? t : 0;
    });
    for (const id in STATIONS) {
      const g = groups.current[id];
      if (!g) continue;
      const w = stage.weight[id];
      if (spot) {
        const s = id === on.id && spot.zoom ? shown : 0;
        g.visible = s > 0;
        g.scale.setScalar(s || 1);
        continue;
      }
      // Across open space a scene dissolves before it is a speck in the distance.
      const s = open ? smooth(clamp01((w - 0.62) / 0.25)) : 1;
      g.visible = w > 0 && s > 0;
      g.scale.setScalar(s || 1);
    }

    const travel = !spot && i !== j && A.at[2] !== B.at[2] ? Math.sin(t * Math.PI) : 0;
    if (spot) {
      pose(on, stage.progress[on.id] ?? 0, 1, camera.position, v.look);
    } else {
      pose(A, stage.progress[A.id] ?? 0, far(A), v.a, v.look);
      pose(B, stage.progress[B.id] ?? 0, far(B), v.b, v.look2);
      camera.position.lerpVectors(v.a, v.b, t);
      camera.position.y += travel * 0.8;
      v.look.lerp(v.look2, t);
    }

    const e = eased.current;
    const goal = stage.still ? { x: 0, y: 0 } : stage.pointer;
    e.x = THREE.MathUtils.damp(e.x, goal.x, 3, dt);
    e.y = THREE.MathUtils.damp(e.y, goal.y, 3, dt);
    camera.position.x += e.x * 0.3;
    camera.position.y -= e.y * 0.16;
    camera.lookAt(v.look);
    camera.fov = 36 + travel * 5;
    if (spot) {
      // Crop the full view so the scene's box lands on its spot. A change of
      // text glides there; another section or screen size starts in place.
      const c = placed.current;
      const where = `${on.id} ${size.width} ${size.height}`;
      const zoom = spot.zoom || 1;
      const ease = (from, to) => (c.where !== where || stage.still || stage.warm ? to : THREE.MathUtils.damp(from, to, 7, dt));
      Object.assign(c, { zoom: ease(c.zoom, zoom), x: ease(c.x, spot.x), y: ease(c.y, spot.y), where });
      camera.setViewOffset(
        size.width, size.height,
        size.width / 2 + spot.cx * size.height - c.x / c.zoom,
        size.height / 2 - spot.cy * size.height - (c.y + spot.top) / c.zoom,
        size.width / c.zoom, size.height / c.zoom,
      );
    } else {
      const s = narrow ? "mshift" : "shift";
      camera.setViewOffset(
        size.width, size.height,
        -lerp(A[s][0], B[s][0], t) * size.width,
        lerp(A[s][1], B[s][1], t) * size.height,
        size.width, size.height,
      );
    }

    if (!stage.still) world.uTime.value += dt;
    // Cross-fade the backdrop when the theme changes.
    const light = stage.dark ? 0 : 1;
    world.uLight.value = stage.still || stage.warm ? light : THREE.MathUtils.damp(world.uLight.value, light, 9, dt);
    world.uAspect.value = aspect;
    world.uFloor.value = lerp(A.floor, B.floor, t);
    world.uFocus.value.copy(v.look);
    world.uPointer.value.set(e.x, -e.y);
  }, -1);
  return null;
}

/** Renders on GSAP-independent frames, resting whenever nothing can be seen. */
function Ticker() {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    let id;
    let n = 0;
    let covered = false;
    const loop = () => {
      id = requestAnimationFrame(loop);
      if (n++ % 10 === 0) covered = isCovered(window.innerHeight);
      if (!covered || stage.warm) invalidate();
    };
    loop();
    return () => cancelAnimationFrame(id);
  }, [invalidate]);
  return null;
}

/**
 * Compiles every material and uploads every texture before the world is shown,
 * so nothing stalls later when a section scrolls into view.
 */
function Warmup({ onCompiled }) {
  const { gl, scene, camera } = useThree();
  useEffect(() => {
    let live = true;
    let called = false;
    const done = () => {
      if (!live || called) return;
      called = true;
      scene.traverse((o) => {
        const m = o.material;
        if (!m) return;
        if (m.map) gl.initTexture(m.map);
        for (const u of Object.values(m.uniforms ?? {})) if (u.value?.isTexture) gl.initTexture(u.value);
      });
      onCompiled();
    };
    gl.compileAsync(scene, camera).then(done, done);
    // Some drivers never report a program as finished; go ahead regardless.
    const limit = setTimeout(done, 2500);
    return () => {
      live = false;
      clearTimeout(limit);
    };
  }, [gl, scene, camera, onCompiled]);
  return null;
}

export default function World({ sections, onReady }) {
  const groups = useRef({});
  const [built, setBuilt] = useState(() => needed(sections));
  const missing = needed(sections).filter((id) => !built.includes(id));
  if (missing.length) setBuilt([...built, ...missing]);
  const warmup = useRef({ frame: 0 });
  // Nothing is drawn until the shaders are ready: drawing sooner would make
  // the driver build them one by one on the main thread.
  const [compiled, setCompiled] = useState(false);
  const start = useCallback(() => setCompiled(true), []);
  const [low] = useState(() => window.innerWidth < 800 || (navigator.hardwareConcurrency ?? 8) <= 4);
  const [dpr, setDpr] = useState(low ? 1.25 : 1.5);

  return (
    <Canvas
      dpr={Math.min(dpr, window.devicePixelRatio)}
      frameloop={compiled ? "demand" : "never"}
      camera={{ fov: 36, near: 0.1, far: 90, position: [0, 1, 12] }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.NeutralToneMapping;
      }}
    >
      <Ticker />
      <Rig
        groups={groups}
        warmup={warmup}
        onReady={onReady}
        onSlow={() => setDpr((d) => Math.max(0.85, d - 0.2))}
      />
      <Atmosphere />

      <ambientLight intensity={0.35} color="#dfe6f5" />
      <directionalLight position={[6, 9, 8]} intensity={2} color="#ffffff" />
      <directionalLight position={[-9, 3, -6]} intensity={1.2} color="#8fb0ff" />
      <Environment resolution={256} frames={1} environmentIntensity={0.85}>
        <color attach="background" args={["#8fa6d6"]} />
        <Lightformer intensity={3.4} position={[0, 7, 2]} rotation-x={Math.PI / 2} scale={[9, 5, 1]} color="#e8edff" />
        <Lightformer intensity={3.2} position={[-7, 1, 3]} rotation-y={Math.PI / 2.4} scale={[2, 8, 1]} color="#c9d8ff" />
        <Lightformer intensity={3} position={[7, 1, 1]} rotation-y={-Math.PI / 2.2} scale={[2, 8, 1]} color="#dfe7f7" />
        <Lightformer intensity={1.6} position={[1, 1, 8]} rotation-y={Math.PI} scale={[5, 2, 1]} />
      </Environment>

      <Suspense fallback={null}>
        {built.map((id) => {
          const Station = STATIONS[id];
          return (
          <group
            key={id}
            position={KEYS.find((k) => k.id === id).at}
            ref={(el) => {
              groups.current[id] = el;
            }}
          >
            <Suspense fallback={null}>
              <Station />
            </Suspense>
          </group>
          );
        })}
        <Warmup onCompiled={start} />
      </Suspense>
    </Canvas>
  );
}
