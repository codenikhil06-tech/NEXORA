/** A short numbered sequence, with an optional aside. */
export default function Steps({ id, title, lead, steps, aside }) {
  return (
    <section id={id} className="steps soft" data-cover>
      <div className="wrap">
        <div className="head">
          <h2 data-split>{title}</h2>
          {lead && <p data-reveal>{lead}</p>}
        </div>
        <div className={`steps-body ${aside ? "has-aside" : ""}`}>
          <ol data-stagger>
            {steps.map((s, i) => (
              <li key={s.title} className="plate">
                <b aria-hidden="true">{i + 1}</b>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
          {aside && (
            <aside className="plate" data-reveal>
              <h3>{aside.title}</h3>
              <ul>
                {aside.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
