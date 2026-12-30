import { ChevronLeft, ChevronRight, Inbox, Mail, MessageCircle, Phone, RefreshCw } from "lucide-react";
import { countBy, filterRows, formatDate, initials } from "./stats";

const PAGE = 10;

function Select({ label, all, value, options, onChange }) {
  return (
    <div className="field">
      <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{all}</option>
        {options.map((o) => (
          <option key={o.name} value={o.name}>
            {o.name} ({o.count})
          </option>
        ))}
      </select>
    </div>
  );
}

export function WhatsApp({ phone }) {
  const clean = String(phone || "").replace(/\D/g, "");
  if (!clean) return null;
  return (
    <a className="button is-chat is-small" href={`https://wa.me/${clean}`} target="_blank" rel="noopener noreferrer">
      <MessageCircle aria-hidden="true" /> WhatsApp
    </a>
  );
}

export default function Enquiries({ rows, loading, filters, onFilters, page, onPage, onRefresh, onOpenRow }) {
  const found = filterRows(rows, filters);
  const pages = Math.max(1, Math.ceil(found.length / PAGE));
  const at = Math.min(page, pages - 1);
  const shown = found.slice(at * PAGE, (at + 1) * PAGE);
  const filtered = filters.search.trim() || filters.industry || filters.service;
  const reset = () => onFilters({ search: "", industry: "", service: "" });

  return (
    <section className="list plate">
      <div className="list-tools">
        <p aria-live="polite">
          <strong>{found.length}</strong> {found.length === 1 ? "enquiry" : "enquiries"}
          {filtered && (
            <button type="button" className="link" onClick={reset}>
              Clear filters
            </button>
          )}
        </p>
        <Select label="Industry" all="All industries" value={filters.industry} options={countBy(rows, "industry")} onChange={(industry) => onFilters({ ...filters, industry })} />
        <Select label="Service" all="All services" value={filters.service} options={countBy(rows, "service")} onChange={(service) => onFilters({ ...filters, service })} />
        <button type="button" className="button is-outline is-small" onClick={onRefresh} disabled={loading}>
          <RefreshCw aria-hidden="true" className={loading ? "is-spinning" : ""} /> Refresh
        </button>
      </div>

      {shown.length ? (
        <div className="table-scroll">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Client</th>
                <th scope="col">Contact</th>
                <th scope="col">Industry &amp; service</th>
                <th scope="col">Message</th>
                <th scope="col">Date</th>
                <th scope="col">
                  <span className="sr-only">Reply</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {shown.map((row) => (
                <tr key={row.id}>
                  <td>
                    <button type="button" className="client" onClick={() => onOpenRow(row)}>
                      <span className="person" aria-hidden="true">
                        {initials(row.name)}
                      </span>
                      <strong>{row.name}</strong>
                      <span>{row.business}</span>
                    </button>
                  </td>
                  <td data-label="Contact">
                    <a href={`tel:${row.phone}`}>
                      <Phone aria-hidden="true" /> {row.phone}
                    </a>
                    <a href={`mailto:${row.email}`}>
                      <Mail aria-hidden="true" /> {row.email}
                    </a>
                  </td>
                  <td data-label="Interest">
                    <span className="badge">{row.industry}</span>
                    <span className="table-service">{row.service}</span>
                  </td>
                  <td data-label="Message">
                    <p className="table-message">{row.message}</p>
                  </td>
                  <td data-label="Date" className="table-date">
                    {formatDate(row.created_at)}
                  </td>
                  <td>
                    <WhatsApp phone={row.phone} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : loading ? (
        <div className="list-loading" aria-busy="true" aria-label="Loading enquiries">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton" />
          ))}
        </div>
      ) : (
        <div className="empty">
          <span className="tile" aria-hidden="true">
            <Inbox />
          </span>
          <h2>{filtered ? "No matching enquiries" : "No enquiries yet"}</h2>
          <p>{filtered ? "Try another search, or clear the filters." : "Enquiries sent from the website will appear here."}</p>
          {filtered && (
            <button type="button" className="button is-outline is-small" onClick={reset}>
              Clear filters
            </button>
          )}
        </div>
      )}

      {pages > 1 && (
        <nav className="pager" aria-label="Pages">
          <span>
            {at * PAGE + 1} to {at * PAGE + shown.length} of {found.length}
          </span>
          <button type="button" className="icon-button" aria-label="Previous page" disabled={at === 0} onClick={() => onPage(at - 1)}>
            <ChevronLeft />
          </button>
          <b>
            Page {at + 1} of {pages}
          </b>
          <button type="button" className="icon-button" aria-label="Next page" disabled={at === pages - 1} onClick={() => onPage(at + 1)}>
            <ChevronRight />
          </button>
        </nav>
      )}
    </section>
  );
}
