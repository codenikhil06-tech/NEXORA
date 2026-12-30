import Icon from "./Icon";
import { WHY_CHOOSE } from "../data";

/** Four reasons placed around the 3D mark. */
export default function WhyChooseUs() {
  return (
    <section id="why" className="why tall" style={{ "--tall": 1.6 }}>
      <div className="stick">
        <div className="wrap why-inner">
          <h2 data-split>Why businesses choose NEXORA</h2>
          <dl>
            {WHY_CHOOSE.map((w) => (
              <div key={w.title} className="why-card plate is-glass" data-reveal>
                <dt>
                  <Icon name={w.icon} />
                  {w.title}
                </dt>
                <dd>{w.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
