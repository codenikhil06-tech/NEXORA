/* Everything the dashboard shows is counted from the enquiries themselves. */
const DAY = 86400000;
const startOfDay = (t) => new Date(t).setHours(0, 0, 0, 0);

export const formatDate = (value, options = { day: "numeric", month: "short", year: "numeric" }) => {
  const d = new Date(value ?? NaN);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleDateString("en-IN", options);
};

export function timeAgo(value, now) {
  const t = new Date(value ?? NaN).getTime();
  if (Number.isNaN(t)) return "—";
  const mins = Math.max(0, Math.floor((now - t) / 60000));
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} min ago`;
  if (mins < 1440) return `${Math.floor(mins / 60)} hr ago`;
  const days = Math.floor(mins / 1440);
  return days < 8 ? `${days} ${days === 1 ? "day" : "days"} ago` : formatDate(value);
}

export const initials = (name) =>
  (name || "?").trim().split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

/** Totals per value of a field, largest first. */
export function countBy(rows, field) {
  const totals = new Map();
  rows.forEach((r) => r[field] && totals.set(r[field], (totals.get(r[field]) ?? 0) + 1));
  return [...totals].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** Enquiries per week for the last `weeks` weeks, the current one last. */
export function weekly(rows, now, weeks = 12) {
  const end = startOfDay(now) + DAY;
  const out = Array.from({ length: weeks }, (_, i) => ({ from: end - (weeks - i) * 7 * DAY, count: 0 }));
  rows.forEach((r) => {
    const t = new Date(r.created_at ?? NaN).getTime();
    const back = Math.floor((end - 1 - t) / (7 * DAY));
    if (back >= 0 && back < weeks) out[weeks - 1 - back].count++;
  });
  return out.map((w) => ({ ...w, to: w.from + 6 * DAY }));
}

const SEARCHED = ["name", "business", "email", "phone", "industry", "service", "message"];
export function filterRows(rows, { search, industry, service }) {
  const q = search.toLowerCase().trim();
  return rows.filter(
    (row) =>
      (!industry || row.industry === industry) &&
      (!service || row.service === service) &&
      (!q || SEARCHED.some((k) => row[k] && String(row[k]).toLowerCase().includes(q))),
  );
}
