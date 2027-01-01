import { ArrowRight, TriangleAlert } from "lucide-react";
import Button from "./ui/Button";
import { GAPS } from "../data";

/** What shows up when two records of the same thing are compared. */
export default function Gaps() {
  return (
    <section id="gaps" className="gaps soft" data-cover>
      <div className="wrap gaps-inner">
        <div>
          <h2 data-split>Find the losses hiding between your files.</h2>
          <p data-reveal>
            When dispatch, billing and stock sit in separate sheets, nobody sees where they disagree. One system compares
            them for you and shows what needs attention.
          </p>
          <Button href="/integration" variant="outline" arrow>
            See how your data connects
          </Button>
        </div>
        <figure className="report plate">
          <figcaption>
            <strong>Differences to check</strong>
            <span className="badge">Sample data</span>
          </figcaption>
          <ul data-stagger>
            {GAPS.map((g) => (
              <li key={g.name}>
                <h3>{g.name}</h3>
                <p>
                  <span>
                    {g.a[0]} <b>{g.a[1]}</b>
                  </span>
                  <ArrowRight aria-label="compared with" />
                  <span>
                    {g.b[0]} <b>{g.b[1]}</b>
                  </span>
                </p>
                <span className="badge is-warn">
                  <TriangleAlert aria-hidden="true" /> {g.found}
                </span>
              </li>
            ))}
          </ul>
        </figure>
      </div>
    </section>
  );
}
