import Icon from "./Icon";
import { AFTER_ITEMS, BEFORE_ITEMS, BENEFITS } from "../data";

export default function Transform() {
  return (
    <section className="alt bg-[#f1f3ff] dark:bg-[#0a1129]">
      <div className="w">
        <h2 className="text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.18] tracking-[-0.025em] max-w-[760px] font-bold">
          Transform the Way You Run Your Business
        </h2>
        <p className="text-mut max-w-[620px] mt-3.5 mb-9">
          Less chasing, fewer gaps and decisions based on what is happening today.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {BENEFITS.map((b) => (
            <article
              key={b.title}
              className="card rv bg-white dark:bg-[#0f1833] border border-line rounded-[14px] p-3.5 sm:p-4 shadow-[0_8px_24px_#2a32700a] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_#0a66ff1f]"
            >
              <span className="w-9 h-9 rounded-[10px] bg-tint text-blue grid place-items-center">
                <Icon name={b.icon} className="w-[18px] h-[18px]" />
              </span>
              <h3 className="text-[0.95rem] leading-[1.35] mt-2 mb-1 font-bold">
                {b.title}
              </h3>
              <p className="text-mut text-[0.82rem] leading-[1.5]">{b.desc}</p>
            </article>
          ))}
        </div>

        <div className="grid grid-cols-1 min-[701px]:grid-cols-[1fr_auto_1fr] gap-4 items-center mt-9">
          {/* Before automation */}
          <div className="card vs old rv bg-white dark:bg-[#0f1833] border border-line rounded-[14px] p-0 overflow-hidden self-stretch shadow-[0_8px_24px_#2a32700a]">
            <div className="flex gap-3 items-center px-[18px] py-2.5 bg-[#fff6f7] dark:bg-[#2a1530]">
              <span className="w-[34px] h-[34px] rounded-[10px] grid place-items-center bg-[#ffe4e9] text-[#d63d5e] flex-none">
                <Icon name="triangle-alert" className="w-[18px] h-[18px]" />
              </span>
              <div>
                <h3 className="m-0 text-[1.02rem] font-bold">Before automation</h3>
                <p className="text-[0.82rem] opacity-85">
                  Slow, manual and hard to track
                </p>
              </div>
            </div>
            <ul className="list-none px-[18px] py-0.5 m-0">
              {BEFORE_ITEMS.map((item, idx) => (
                <li
                  key={item.title}
                  className={`flex gap-3 items-center py-1.5 ${
                    idx < BEFORE_ITEMS.length - 1 ? "border-b border-line" : ""
                  }`}
                >
                  <span className="w-[30px] h-[30px] rounded-[10px] bg-[#fff0f3] dark:bg-[#2a1530] text-[#d63d5e] grid place-items-center flex-none">
                    <Icon name={item.icon} className="w-[18px] h-[18px]" />
                  </span>
                  <div className="min-[1100px]:flex min-[1100px]:gap-2.5 min-[1100px]:items-baseline min-[1100px]:flex-wrap">
                    <b className="text-[0.88rem] text-ink block leading-[1.35]">
                      {item.title}
                    </b>
                    <p className="text-mut text-[0.82rem] leading-[1.35]">
                      {item.desc}
                    </p>
                  </div>
                  <Icon
                    name="circle-x"
                    className="w-[18px] h-[18px] text-[#d63d5e] ml-auto flex-none"
                  />
                </li>
              ))}
            </ul>
          </div>

          {/* Arrow */}
          <div
            className="w-10 h-10 rounded-full bg-[#ebe8ff] dark:bg-[#0f1833] text-[#0754d6] dark:text-ink border border-transparent dark:border-line grid place-items-center shadow-[0_0_0_6px_#00a3ff0f] mx-auto rotate-90 min-[701px]:rotate-0"
            aria-hidden="true"
          >
            <Icon name="arrow-right" className="w-[18px] h-[18px]" />
          </div>

          {/* After automation */}
          <div className="card vs new rv bg-white dark:bg-[#0f1833] border border-[#cfc6ff] dark:border-line rounded-[14px] p-0 overflow-hidden self-stretch shadow-[0_10px_28px_#00a3ff14]">
            <div className="flex gap-3 items-center px-[18px] py-2.5 bg-[#eaf3ff] dark:bg-[#13234a] text-ink">
              <span className="w-[34px] h-[34px] rounded-[10px] grid place-items-center bg-[#d6e9ff] dark:bg-[#0a66ff33] text-[#0754d6] dark:text-vio flex-none">
                <Icon name="rocket" className="w-[18px] h-[18px]" />
              </span>
              <div>
                <h3 className="m-0 text-[1.02rem] font-bold">After automation</h3>
                <p className="text-[0.82rem] opacity-85">
                  Fast, connected and visible
                </p>
              </div>
            </div>
            <ul className="list-none px-[18px] py-0.5 m-0">
              {AFTER_ITEMS.map((item, idx) => (
                <li
                  key={item.title}
                  className={`flex gap-3 items-center py-1.5 ${
                    idx < AFTER_ITEMS.length - 1 ? "border-b border-line" : ""
                  }`}
                >
                  <span className="w-[30px] h-[30px] rounded-[10px] bg-[#e8f8f0] dark:bg-[#0f946026] text-[#0f9460] grid place-items-center flex-none">
                    <Icon name={item.icon} className="w-[18px] h-[18px]" />
                  </span>
                  <div className="min-[1100px]:flex min-[1100px]:gap-2.5 min-[1100px]:items-baseline min-[1100px]:flex-wrap">
                    <b className="text-[0.88rem] text-ink block leading-[1.35]">
                      {item.title}
                    </b>
                    <p className="text-mut text-[0.82rem] leading-[1.35]">
                      {item.desc}
                    </p>
                  </div>
                  <Icon
                    name="circle-check"
                    className="w-[18px] h-[18px] text-[#0f9460] ml-auto flex-none"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
