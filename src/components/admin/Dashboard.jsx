import { ArrowRight, Building2, Calendar, CalendarRange, Globe, Inbox, RefreshCw, Users } from "lucide-react";
import { motion } from "framer-motion";
import TrendChart from "./TrendChart";
import { countBy, formatDate, initials, timeAgo, weekly } from "./stats";

function Kpi({ icon: KpiIcon, label, value, note }) {
  return (
    <div className="kpi plate is-lift">
      <span className="tile" aria-hidden="true">
        <KpiIcon />
      </span>
      <div>
        <h3>{label}</h3>
        <strong>{value}</strong>
        <p>{note}</p>
      </div>
    </div>
  );
}

/** Totals as bars. Choosing one opens the matching enquiries. */
function Breakdown({ title, items, onPick }) {
  const max = items[0]?.count ?? 1;
  return (
    <section className="widget plate">
      <h2>{title}</h2>
      {items.length ? (
        <ul className="bars">
          {items.slice(0, 6).map((it, i) => (
            <li key={it.name}>
              <button type="button" onClick={() => onPick(it.name)} title={`Show enquiries for ${it.name}`}>
                <span>{it.name}</span>
                <b>{it.count}</b>
                <i>
                  <motion.i
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: it.count / max }}
                    transition={{ duration: 0.7, delay: 0.1 + i * 0.05 }}
                  />
                </i>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="widget-empty">Counts appear with the first enquiry.</p>
      )}
    </section>
  );
}

export default function Dashboard({ rows, now, loading, onRefresh, onBack, onPick, onOpenRow }) {
  const weeks = weekly(rows, now);
  const [before, current] = weeks.slice(-2).map((w) => w.count);
  const industries = countBy(rows, "industry");
  const change = current - before;

  if (loading && !rows.length) {
    return (
      <div className="dash" aria-busy="true" aria-label="Loading dashboard">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="kpi skeleton" />
        ))}
        <div className="widget is-wide skeleton" />
        <div className="widget skeleton" />
      </div>
    );
  }

  return (
    <div className="dash">
      <Kpi icon={Users} label="Total enquiries" value={rows.length} note="All time" />
      <Kpi
        icon={CalendarRange}
        label="Last 7 days"
        value={current}
        note={change === 0 ? "Same as the week before" : `${Math.abs(change)} ${change > 0 ? "more" : "fewer"} than the week before`}
      />
      <Kpi icon={Building2} label="Industries" value={industries.length} note={industries[0] ? `Most from ${industries[0].name}` : "None yet"} />
      <Kpi
        icon={Calendar}
        label="Latest enquiry"
        value={formatDate(rows[0]?.created_at, { day: "numeric", month: "short" })}
        note={rows[0]?.name ?? "None yet"}
      />

      <section className="widget is-wide plate">
        <h2>Enquiries per week</h2>
        <TrendChart weeks={weeks} />
      </section>

      <section className="widget plate">
        <h2>Quick actions</h2>
        <div className="quick">
          <button type="button" onClick={() => onPick({})}>
            <Inbox aria-hidden="true" /> View all enquiries <ArrowRight aria-hidden="true" />
          </button>
          <button type="button" onClick={onRefresh} disabled={loading}>
            <RefreshCw aria-hidden="true" className={loading ? "is-spinning" : ""} /> Refresh data <ArrowRight aria-hidden="true" />
          </button>
          <button type="button" onClick={onBack}>
            <Globe aria-hidden="true" /> Open website <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </section>

      <Breakdown title="Requested services" items={countBy(rows, "service")} onPick={(service) => onPick({ service })} />
      <Breakdown title="By industry" items={industries} onPick={(industry) => onPick({ industry })} />

      <section className="widget plate">
        <h2>Recent activity</h2>
        {rows.length ? (
          <ol className="timeline">
            {rows.slice(0, 5).map((r) => (
              <li key={r.id}>
                <button type="button" onClick={() => onOpenRow(r)}>
                  <span className="person" aria-hidden="true">
                    {initials(r.name)}
                  </span>
                  <strong>{r.name}</strong>
                  <span>{r.service}</span>
                  <small>{timeAgo(r.created_at, now)}</small>
                </button>
              </li>
            ))}
          </ol>
        ) : (
          <p className="widget-empty">Enquiries sent from the website will be listed here.</p>
        )}
      </section>
    </div>
  );
}
