import Icon from "./Icon";
import { SERVICES } from "../data";

function ServiceCard({ service, index }) {
  return (
    <article className="card w-[232px] sm:w-[250px] mr-3.5 bg-white dark:bg-[#0f1833] border border-line rounded-[14px] p-3.5 sm:p-4 shadow-[0_8px_24px_#2a32700a] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_#0a66ff1f]">
      <div className="prev bg-bg dark:bg-[#070c1f] border border-line rounded-[12px] p-2 text-[0.72rem] text-mut">
        {service.previewLabel}
        <div className="bars flex items-end gap-1.5 h-8 mt-1">
          {[0, 1, 2, 3, 4, 5, 6].map((k) => (
            <i
              key={k}
              style={{ "--h": `${30 + ((index * 17 + k * 29) % 70)}%` }}
            />
          ))}
        </div>
      </div>
      <h3 className="flex gap-2.5 items-center mt-4 mb-1 text-[0.95rem] leading-[1.35] font-bold">
        <span className="w-9 h-9 rounded-[10px] bg-tint text-blue grid place-items-center flex-none">
          <Icon name={service.icon} className="w-[18px] h-[18px]" />
        </span>
        {service.title}
      </h3>
      <ul className="pl-[18px] mt-2 list-disc">
        {service.features.map((feat) => (
          <li key={feat} className="text-mut text-[0.82rem] leading-[1.5]">
            {feat}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Services() {
  const row1 = SERVICES.slice(0, 5);
  const row2 = SERVICES.slice(5);

  return (
    <section id="services">
      <div className="w">
        <h2 className="text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.18] tracking-[-0.025em] max-w-[760px] font-bold">
          Custom Software Solutions
        </h2>
        <p className="text-mut max-w-[620px] mt-3.5 mb-9">
          Every solution is customized to your actual business workflow: your
          fields, approvals, roles and reports.
        </p>

        <div>
          {[row1, row2].map((row, rowIndex) => (
            <div key={rowIndex} className="srow">
              <div className={`strack ${rowIndex === 1 ? "rev" : ""}`}>
                <div className="flex w-max">
                  {row.map((svc, idx) => (
                    <ServiceCard
                      key={svc.title}
                      service={svc}
                      index={rowIndex * 5 + idx}
                    />
                  ))}
                </div>
                <div className="flex w-max" aria-hidden="true">
                  {row.map((svc, idx) => (
                    <ServiceCard
                      key={`dup-${svc.title}`}
                      service={svc}
                      index={rowIndex * 5 + idx}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
