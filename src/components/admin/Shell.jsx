import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Bell, ChevronRight, Globe, Inbox, LayoutDashboard, LogOut, Menu, Moon, PanelLeft, Search, Sun, X } from "lucide-react";
import Popover from "./Popover";
import { initials, timeAgo } from "./stats";
import { CONTACT, LOGO_MARK } from "../../data";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "enquiries", label: "Enquiries", icon: Inbox },
];
const read = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore storage errors
  }
};

/** Sidebar and header around every admin screen. */
export default function Shell({ user, view, onView, rows, now, search, onSearch, onOpenRow, onBack, onLogout, dark, onToggleDark, children }) {
  const [slim, setSlim] = useState(() => read("nexora-admin-slim") === "1");
  const [drawer, setDrawer] = useState(false);
  // Enquiries newer than the last time the bell was opened in this browser.
  const [seen, setSeen] = useState(() => Number(read("nexora-admin-seen")) || 0);
  const fresh = rows.filter((r) => new Date(r.created_at ?? 0).getTime() > seen);
  const title = NAV.find((n) => n.id === view).label;

  useEffect(() => {
    if (!drawer) return;
    const onKey = (e) => e.key === "Escape" && setDrawer(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawer]);

  const markSeen = () => {
    const latest = Math.max(seen, ...rows.map((r) => new Date(r.created_at ?? 0).getTime() || 0));
    write("nexora-admin-seen", String(latest));
    return latest;
  };

  return (
    <div className={`admin soft ${slim ? "is-slim" : ""} ${drawer ? "has-drawer" : ""}`}>
      <button type="button" className="admin-scrim" aria-label="Close menu" tabIndex={-1} onClick={() => setDrawer(false)} />
      <aside className="sidebar plate is-glass">
        <div className="sidebar-top">
          <div className="brand">
            <img src={LOGO_MARK} alt="" width="38" height="38" />
            <span>{CONTACT.brand}</span>
          </div>
          <button type="button" className="icon-button sidebar-close" aria-label="Close menu" onClick={() => setDrawer(false)}>
            <X />
          </button>
        </div>
        <nav aria-label="Admin">
          {NAV.map((item) => {
            const NavIcon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                title={slim ? item.label : undefined}
                aria-current={view === item.id ? "page" : undefined}
                onClick={() => {
                  onView(item.id);
                  setDrawer(false);
                }}
              >
                {view === item.id && <motion.i layoutId="sidebar-pill" transition={{ duration: 0.35 }} />}
                <NavIcon aria-hidden="true" />
                <span>{item.label}</span>
                {item.id === "enquiries" && rows.length > 0 && <em>{rows.length}</em>}
              </button>
            );
          })}
        </nav>
        <div className="sidebar-foot">
          <button type="button" title={slim ? "Website" : undefined} onClick={onBack}>
            <Globe aria-hidden="true" />
            <span>Website</span>
          </button>
          <button type="button" title={slim ? "Logout" : undefined} onClick={onLogout}>
            <LogOut aria-hidden="true" />
            <span>Logout</span>
          </button>
          <button
            type="button"
            className="sidebar-slim"
            aria-pressed={slim}
            title={slim ? "Expand sidebar" : undefined}
            onClick={() => {
              write("nexora-admin-slim", slim ? "0" : "1");
              setSlim(!slim);
            }}
          >
            <PanelLeft aria-hidden="true" />
            <span>Collapse sidebar</span>
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-header plate is-glass">
          <button type="button" className="icon-button admin-menu" aria-label="Open menu" onClick={() => setDrawer(true)}>
            <Menu />
          </button>
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li>Admin</li>
              <li aria-current="page">
                <ChevronRight aria-hidden="true" />
                {title}
              </li>
            </ol>
          </nav>
          <div className="field admin-search">
            <div className="input-icon">
              <Search aria-hidden="true" />
              <input
                type="search"
                aria-label="Search enquiries"
                placeholder="Search enquiries"
                value={search}
                onChange={(e) => onSearch(e.target.value)}
              />
            </div>
          </div>
          <button type="button" className="icon-button" onClick={onToggleDark} aria-label="Dark mode" aria-pressed={dark}>
            {dark ? <Sun /> : <Moon />}
          </button>
          <Popover
            className="icon-button"
            label={fresh.length ? `Notifications, ${fresh.length} new` : "Notifications"}
            trigger={
              <>
                <Bell />
                {fresh.length > 0 && <b className="bell-count">{fresh.length > 9 ? "9+" : fresh.length}</b>}
              </>
            }
          >
            {(close) => (
              <div className="notices">
                <h2>{fresh.length ? "New enquiries" : "You're up to date"}</h2>
                {fresh.length ? (
                  <ul>
                    {fresh.slice(0, 6).map((r) => (
                      <li key={r.id}>
                        <button
                          type="button"
                          onClick={() => {
                            close();
                            setSeen(markSeen());
                            onOpenRow(r);
                          }}
                        >
                          <strong>{r.name}</strong>
                          <span>{r.service}</span>
                          <small>{timeAgo(r.created_at, now)}</small>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>New enquiries from the website appear here.</p>
                )}
                {fresh.length > 0 && (
                  <button
                    type="button"
                    className="link"
                    onClick={() => {
                      setSeen(markSeen());
                      close();
                    }}
                  >
                    Mark all as read
                  </button>
                )}
              </div>
            )}
          </Popover>
          <Popover className="avatar" label={`Account, ${user}`} trigger={initials(user)}>
            {() => (
              <div className="account">
                <p>
                  Signed in as <strong>{user}</strong>
                </p>
                <button type="button" onClick={onBack}>
                  <Globe aria-hidden="true" /> Website
                </button>
                <button type="button" onClick={onLogout}>
                  <LogOut aria-hidden="true" /> Logout
                </button>
              </div>
            )}
          </Popover>
        </header>
        <motion.main key={view} className="admin-body" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          {children}
        </motion.main>
      </div>
    </div>
  );
}
