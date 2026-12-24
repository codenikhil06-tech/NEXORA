import Icon from "./Icon";
import { INDUSTRIES } from "../data";

export default function Industries({ onSelectIndustry }) {
  return (
    <section id="industries" className="alt bg-[#f1f3ff] dark:bg-[#0a1129]">
      <div className="w">
        <h2 className="text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.18] tracking-[-0.025em] max-w-[760px] font-bold">
          Industries We Serve
        </h2>
        <p className="text-mut max-w-[620px] mt-3.5 mb-9">
          If your business has stock, staff, orders or vehicles to track, we can
          shape a system around it.
        </p>

        <div className="rv grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5">
          {INDUSTRIES.map((ind) => (
            <a
              key={ind.name}
              href="#contact"
              onClick={() => onSelectIndustry(ind.name)}
              className="group flex gap-3.5 items-center p-[13px] sm:p-4 bg-white dark:bg-[#0f1833] border border-line rounded-[14px] transition-all duration-250 hover:-translate-y-1 hover:shadow-[0_14px_28px_#2a32701a]"
              style={{ "--c": ind.color }}
            >
              <span
                className="w-[46px] h-[46px] flex-none grid place-items-center rounded-[12px]"
                style={{
                  background: `color-mix(in srgb, ${ind.color} 11%, #fff)`,
                  color: ind.color,
                }}
              >
                <Icon name={ind.icon} className="w-5 h-5" />
              </span>
              <div>
                <h3 className="m-0 text-[0.95rem] font-bold">{ind.name}</h3>
                <p className="text-mut text-[0.8rem] leading-[1.45]">
                  {ind.desc}
                </p>
              </div>
              <Icon
                name="arrow-right"
                className="ml-auto flex-none w-[18px] opacity-35 transition-all duration-250 group-hover:opacity-100 group-hover:translate-x-1"
                style={{ color: ind.color }}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
