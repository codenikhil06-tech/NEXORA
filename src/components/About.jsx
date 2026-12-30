import { useRef } from "react";
import { Building2, Layers, Users } from "lucide-react";
import { INDUSTRIES, SERVICES } from "../data";
import { gsap, SplitText, useGSAP, MOTION_OK } from "../lib/motion";

const FACTS = [
  { value: 12, suffix: "+", label: "Clients", tag: "Active", icon: Users },
  { value: SERVICES.length, suffix: "", label: "Solution areas", tag: "Modules", icon: Layers },
  { value: INDUSTRIES.length, suffix: "", label: "Industries", tag: "Sectors", icon: Building2 },
];

export default function About() {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const split = SplitText.create(".about-statement", { type: "words" });
        gsap.from(split.words, {
          opacity: 0.2,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: ".about-statement", start: "top 78%", end: "bottom 60%", scrub: 0.4 },
        });
        gsap.utils.toArray(".fact").forEach((el, i) => {
          const num = el.querySelector("b");
          const target = FACTS[i].value;
          const count = { n: 0 };
          gsap.to(count, {
            n: target,
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
            onStart: () => (num.textContent = "0"),
            onUpdate: () => (num.textContent = Math.round(count.n)),
          });
        });
        return () => split.revert();
      });
    },
    { scope: ref }
  );

  return (
    <section
      id="about"
      className="about relative py-20 lg:py-28 bg-transparent text-[#0f172a] dark:text-white overflow-hidden transition-colors duration-300"
      ref={ref}
      data-cover
    >
      <div className="wrap relative z-10">
        <div className="rounded-[28px] overflow-hidden border border-[#dbeafe] dark:border-[#1d346b] bg-gradient-to-br from-[#ffffff] via-[#f8fbff] to-[#eef4ff] dark:from-[#0d1a3d] dark:via-[#091330] dark:to-[#071029] shadow-[0_24px_60px_rgba(15,23,42,0.08)] dark:shadow-[0_24px_60px_rgba(2,8,23,0.55)] transition-colors duration-300">
          <div className="h-1.5 w-full bg-gradient-to-r from-[#2563eb] via-[#38bdf8] to-[#2563eb]" />
          <div className="p-7 sm:p-10 lg:p-12">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#eff6ff] dark:bg-[#132659] border border-[#bfdbfe] dark:border-[#254594] text-[#1d4ed8] dark:text-[#7dd3fc] text-[0.75rem] font-bold uppercase tracking-[0.12em] mb-5">
              One Unified System
            </span>

            <h2 className="about-statement text-2xl sm:text-4xl lg:text-[2.6rem] font-bold leading-[1.2] tracking-tight text-[#0f172a] dark:text-white max-w-4xl">
              Registers, spreadsheets and follow-up calls slow a business down. We
              replace them with one system that fits how you work.
            </h2>

            <p className="mt-4 text-[0.98rem] text-[#475569] dark:text-[#94a3b8] max-w-2xl">
              From inventory and billing to HR, payroll, and dispatch — everything stays connected in real time.
            </p>

            <dl className="facts grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-10 pt-8 border-t border-[#e2e8f0] dark:border-[#1d346b]">
              {FACTS.map((f) => {
                const Icon = f.icon;
                return (
                  <div
                    key={f.label}
                    className="fact group relative flex items-center justify-between gap-4 rounded-2xl bg-white dark:bg-[#0b1636]/90 border border-[#dbeafe] dark:border-[#1c3268] p-6 shadow-[0_8px_24px_rgba(37,99,235,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#3b82f6] hover:shadow-[0_18px_36px_rgba(37,99,235,0.16)]"
                  >
                    <div className="flex items-center gap-4">
                      <span className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2563eb] to-[#0ea5e9] text-white grid place-items-center flex-none shadow-[0_8px_20px_rgba(37,99,235,0.35)] group-hover:scale-105 transition-transform">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div>
                        <dd className="text-3xl sm:text-4xl font-extrabold text-[#1d4ed8] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-white dark:to-[#93c5fd] leading-none m-0">
                          <b>{f.value}</b>
                          {f.suffix}
                        </dd>
                        <dt className="text-[0.86rem] font-semibold text-[#475569] dark:text-[#94a3b8] mt-1.5">
                          {f.label}
                        </dt>
                      </div>
                    </div>
                    <span className="text-[0.68rem] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#eff6ff] dark:bg-[#132659] text-[#2563eb] dark:text-[#7dd3fc] border border-[#bfdbfe] dark:border-[#254594]">
                      {f.tag}
                    </span>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
