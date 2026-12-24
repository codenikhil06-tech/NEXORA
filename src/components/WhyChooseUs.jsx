import Icon from "./Icon";
import { WHY_CHOOSE } from "../data";

export default function WhyChooseUs() {
  return (
    <section id="why" className="alt bg-[#f1f3ff] dark:bg-[#0a1129]">
      <div className="w">
        <h2 className="text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.18] tracking-[-0.025em] max-w-[760px] font-bold mb-9">
          Why Choose Us?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          {WHY_CHOOSE.map((item) => (
            <div
              key={item.title}
              className="card rv flex sm:block gap-3.5 items-center bg-white dark:bg-[#0f1833] border border-line rounded-[14px] p-3.5 sm:p-4 shadow-[0_8px_24px_#2a32700a] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_#0a66ff1f]"
            >
              <span className="w-9 h-9 rounded-[10px] bg-tint text-blue grid place-items-center flex-none">
                <Icon name={item.icon} className="w-[18px] h-[18px]" />
              </span>
              <h3 className="text-[0.98rem] sm:text-[0.95rem] leading-[1.35] m-0 sm:mt-2 sm:mb-1 font-bold">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
