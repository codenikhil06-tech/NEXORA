import { useEffect, useRef, useState } from "react";
import { ORBIT_RINGS, TECH_ICONS, TECH_STACK } from "../data";

function TechIcon({ name, color, size = 18 }) {
  const src = TECH_ICONS[name];
  if (src) {
    return (
      <img
        src={src}
        alt=""
        width={size}
        height={size}
        className="dark:bg-white dark:rounded-[4px] dark:p-[1px]"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <i
      className="w-2.5 h-2.5 rounded-[3px] inline-block"
      style={{ background: color }}
    />
  );
}

export default function TechStack() {
  const orbitRef = useRef(null);
  const planetRefs = useRef([]);
  const pausedRef = useRef(false);
  const [dims, setDims] = useState({ w: 0, h: 0 });

  const allTechs = Object.values(TECH_STACK).flat();
  const planets = ORBIT_RINGS.flatMap((ring, r) =>
    ring.names.map((name, i, arr) => ({
      name,
      color: ring.color,
      rx: ring.rx,
      ry: ring.ry,
      speed: ring.speed,
      angle: (i / arr.length) * Math.PI * 2 + r * 0.6,
    }))
  );

  useEffect(() => {
    const box = orbitRef.current;
    if (!box) return;

    let W = box.clientWidth;
    let H = box.clientHeight;
    setDims({ w: W, h: H });

    let time = 0;
    let last = 0;
    let seen = true;
    let rafId = null;

    const draw = () => {
      planets.forEach((p, idx) => {
        const el = planetRefs.current[idx];
        if (!el) return;
        const a = p.angle + time * p.speed;
        const d = Math.sin(a);
        const x = W / 2 + Math.cos(a) * p.rx * (W / 2 - 44);
        const y = H / 2 + d * p.ry * H;
        el.style.transform = `translate(${x}px,${y}px) translate(-50%,-75%) scale(${0.9 + d * 0.16})`;
        el.style.zIndex = String(Math.round(100 + d * 90));
      });
    };

    const handleResize = () => {
      W = box.clientWidth;
      H = box.clientHeight;
      setDims({ w: W, h: H });
      draw();
    };

    draw();
    window.addEventListener("resize", handleResize);

    let io = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((entries) => {
        seen = entries[0].isIntersecting;
      });
      io.observe(box);
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (!reducedMotion) {
      const tick = (t) => {
        if (seen && !pausedRef.current) {
          time += Math.min(t - last, 50);
          draw();
        }
        last = t;
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      if (io) io.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="tech"
      className="bg-[radial-gradient(ellipse_at_85%_15%,#cfe8ff,transparent_50%),radial-gradient(ellipse_at_5%_90%,#dbe4ff,transparent_45%),#f7faff] dark:bg-[radial-gradient(ellipse_at_85%_15%,#0a66ff33,transparent_50%),var(--bg)] text-ink"
    >
      <div className="w">
        <h2 className="text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.18] tracking-[-0.025em] max-w-[760px] font-bold">
          Our Full-Stack Tech Stack
        </h2>
        <p className="text-mut max-w-[620px] mt-3.5 mb-[22px]">
          The languages, frameworks and tools we use to build your software.
        </p>

        {/* Infinite Marquee */}
        <div className="marquee py-1.5 mb-[26px]" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex w-max">
                {allTechs.map((item) => (
                  <span
                    key={`${dup}-${item.name}`}
                    className="flex gap-[9px] items-center mr-3.5 px-[18px] py-2.5 bg-white dark:bg-[#0f1833] border border-line rounded-[12px] font-semibold whitespace-nowrap"
                  >
                    <TechIcon name={item.name} color={item.color} size={22} />
                    {item.name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[22px] items-stretch">
          {/* Categorized Stack List */}
          <div className="bg-[#f6f9ff] dark:bg-[#0f1833] text-ink border border-[#cfdcfb] dark:border-line rounded-[22px] overflow-hidden shadow-[0_24px_50px_#0a66ff1f]">
            <div
              className="flex justify-between items-center px-5 py-4 text-white font-bold"
              style={{
                background:
                  "linear-gradient(180deg,#ffffff40,#ffffff0f 49%,#fff0 50%),linear-gradient(120deg,#0a1f66,#0a66ff)",
              }}
            >
              ⚡ Full-Stack Tech Stack
              <span className="text-[0.75rem] px-3 py-1 rounded-full bg-white/17">
                {Object.keys(TECH_STACK).length} Categories
              </span>
            </div>

            <div
              className="max-h-[420px] sm:max-h-[470px] overflow-auto p-3.5"
              tabIndex={0}
              aria-label="Technology list"
              style={{ scrollbarWidth: "thin" }}
            >
              {Object.entries(TECH_STACK).map(([category, items]) => (
                <div
                  key={category}
                  className="bg-white dark:bg-[#0f1833] border border-[#dfe7fb] dark:border-line rounded-[14px] pt-3 px-3.5 pb-1.5 mb-2.5"
                >
                  <h3 className="flex items-center gap-2 uppercase tracking-[0.08em] text-[0.74rem] text-blue m-0 mb-2.5 font-bold">
                    <span
                      className="w-1 h-3.5 rounded-[4px] inline-block"
                      style={{ background: "var(--grad)" }}
                    />
                    {category}
                  </h3>
                  <div>
                    {items.map((item) => (
                      <span
                        key={item.name}
                        className="inline-flex gap-[7px] items-center border border-line rounded-[11px] px-3 py-1.5 mr-2 mb-2 font-semibold text-[0.82rem] bg-gradient-to-b from-white to-[#f1f6ff] dark:bg-none dark:bg-[#17234a] transition-all duration-250 hover:-translate-y-[3px] hover:border-vio hover:shadow-[0_8px_18px_#00a3ff26]"
                      >
                        <TechIcon name={item.name} color={item.color} size={18} />
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Orbit Animation */}
          <div
            id="orbit"
            ref={orbitRef}
            onMouseEnter={() => {
              pausedRef.current = true;
            }}
            onMouseLeave={() => {
              pausedRef.current = false;
            }}
            aria-hidden="true"
            className="relative min-h-[340px] sm:min-h-[420px] lg:min-h-[500px] rounded-[22px] border border-[#cfdcfb] dark:border-line bg-[radial-gradient(circle,#cfe8ff,#fff_70%)] dark:bg-[radial-gradient(circle,#0a66ff4d,#0a1129_70%)] shadow-[0_24px_50px_#0a66ff1f] overflow-hidden isolate z-0"
          >
            <svg className="absolute inset-0 w-full h-full">
              {dims.w > 0 &&
                ORBIT_RINGS.map((ring, idx) => (
                  <ellipse
                    key={idx}
                    cx={dims.w / 2}
                    cy={dims.h / 2}
                    rx={ring.rx * (dims.w / 2 - 44)}
                    ry={ring.ry * dims.h}
                    fill="none"
                    stroke="#0a66ff59"
                    strokeDasharray="4 6"
                  />
                ))}
            </svg>

            <div className="sun-core absolute left-1/2 top-1/2 w-24 h-24 -m-12 z-[100] scale-75 sm:scale-100" />

            {planets.map((p, idx) => (
              <div
                key={p.name}
                ref={(el) => {
                  planetRefs.current[idx] = el;
                }}
                className={`planet absolute left-0 top-0 flex flex-col items-center gap-1 font-bold text-[0.63rem] sm:text-[0.8rem] whitespace-nowrap text-[#14183a] ${
                  idx % 2 === 1 ? "hidden sm:flex" : ""
                }`}
              >
                <b
                  className="bg-white rounded-full px-1.5 py-[1px] sm:px-[11px] sm:py-[3px] flex gap-1.5 items-center shadow-[0_6px_14px_#0a2a6626]"
                  style={{ border: `2px solid ${p.color}` }}
                >
                  <TechIcon name={p.name} color={p.color} size={15} />
                  {p.name}
                </b>
                <i
                  className="w-[11px] h-[11px] sm:w-[18px] sm:h-[18px] rounded-full"
                  style={{
                    background: `radial-gradient(circle at 30% 30%,#fff,${p.color} 75%)`,
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
