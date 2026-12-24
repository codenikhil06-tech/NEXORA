import { PROCESS_STEPS } from "../data";

export default function Process() {
  return (
    <section id="process">
      <div className="w">
        <h2 className="text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.18] tracking-[-0.025em] max-w-[760px] font-bold mb-9">
          How We Work
        </h2>
        <div className="rv grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={step.title}
              className="border-t-[3px] border-line pt-4 transition-colors hover:border-vio"
            >
              <span
                className="grid place-items-center w-10 h-10 rounded-full text-white font-extrabold"
                style={{ background: "var(--grad)" }}
              >
                {idx + 1}
              </span>
              <h3 className="text-[1.08rem] leading-[1.35] mt-2.5 mb-1.5 font-bold">
                {step.title}
              </h3>
              <p className="text-mut text-[0.9rem]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
