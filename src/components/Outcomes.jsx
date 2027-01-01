import { ArrowUpRight } from "lucide-react";
import Icon from "./Icon";
import { OUTCOMES } from "../data";

/** Each solution, told as the change an owner notices. */
export default function Outcomes() {
  return (
    <section id="outcomes" className="outcomes soft" data-cover>
      <div className="wrap">
        <div className="head">
          <h2 data-split>What would you like to stop chasing?</h2>
          <p data-reveal>Start with one area or connect them all. Every solution feeds the same dashboard.</p>
        </div>
        <ul className="outcomes-grid" data-stagger>
          {OUTCOMES.map((o) => (
            <li key={o.name}>
              <a href={o.href} className="outcome plate is-lift">
                <span className="tile" aria-hidden="true">
                  <Icon name={o.icon} />
                </span>
                <ArrowUpRight className="outcome-go" aria-hidden="true" />
                <h3>{o.name}</h3>
                <p>{o.result}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
