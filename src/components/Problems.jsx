import Icon from "./Icon";
import { PAIN_ITEMS } from "../data";

export default function Problems() {
  return (
    <section id="problem">
      <div className="w">
        <h2 className="text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.18] tracking-[-0.025em] max-w-[760px] font-bold">
          The Biggest Business Losses Are Often the Ones You Never See.
        </h2>
        <p className="text-mut max-w-[620px] mt-3.5 mb-9">
          Are you still managing your business manually? Every re-typed entry,
          missed record and delayed report costs time and money. Errors pile up,
          expenses go unnoticed and opportunities pass before you see them.
        </p>
        <ul className="pain-ledger rv">
          {PAIN_ITEMS.map((item) => (
            <li key={item.text}>
              <Icon
                name={item.icon}
                className="w-9 h-9 lg:w-[42px] lg:h-[42px] p-2 lg:p-2.5 rounded-full bg-gradient-to-br from-[#ff7b93] to-[#d2365a] text-white flex-none"
              />
              {item.text}
            </li>
          ))}
          <li className="hub">
            <div className="pain-hub-inner">
              <Icon
                name="triangle-alert"
                className="w-[70px] h-[70px] p-[18px] rounded-full border border-white/50 text-white"
                style={{
                  background:
                    "linear-gradient(180deg,#ffffff8c,#ffffff1a 49%,#fff0 50%),var(--grad)",
                  animation: "beatHub 1.8s ease-in-out infinite alternate",
                }}
              />
              <strong className="text-[1.25rem] leading-[1.3]">
                Manual Business Problems
              </strong>
              <span className="text-[0.8rem] text-[#d6e6ff]">
                Time, money and control slip away
              </span>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
