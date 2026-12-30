import { useState } from "react";
import Dashboard from "./admin/Dashboard";
import Enquiries from "./admin/Enquiries";
import EnquiryDialog from "./admin/EnquiryDialog";
import Login from "./admin/Login";
import Shell from "./admin/Shell";
import { supabase } from "../lib/supabase";

const NO_FILTERS = { search: "", industry: "", service: "" };

export default function AdminPage({ onBack, dark, onToggleDark }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [enquiries, setEnquiries] = useState([]);
  const [fetching, setFetching] = useState(false);
  // When the list was last read; times on screen are relative to it.
  const [now, setNow] = useState(Date.now);
  const [view, setView] = useState("dashboard");
  const [filters, setFilters] = useState(NO_FILTERS);
  const [page, setPage] = useState(0);
  const [openRow, setOpenRow] = useState(null);

  const fetchEnquiries = async () => {
    if (!supabase) return;
    setFetching(true);
    setError("");
    const { data, error: fetchErr } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    if (fetchErr) {
      setError(fetchErr.message);
    } else {
      setEnquiries(data || []);
    }
    setNow(Date.now());
    setFetching(false);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Username and password are required.");
      return;
    }

    if (!supabase) {
      setError("Supabase is not configured.");
      return;
    }

    setLoading(true);
    const { data, error: authErr } = await supabase
      .from("admin_users")
      .select("id, username")
      .eq("username", username.trim())
      .eq("password", password)
      .maybeSingle();

    setLoading(false);

    if (authErr) {
      setError(authErr.message);
      return;
    }

    if (!data) {
      setError("Invalid username or password.");
      return;
    }

    setLoggedInUser(data.username);
    fetchEnquiries();
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    setUsername("");
    setPassword("");
    setEnquiries([]);
    setFilters(NO_FILTERS);
    setPage(0);
    setView("dashboard");
    setOpenRow(null);
    setError("");
  };

  if (!loggedInUser) {
    return (
      <Login
        {...{ username, password, setUsername, setPassword, error, loading, onBack, dark, onToggleDark }}
        onSubmit={handleLogin}
      />
    );
  }

  const applyFilters = (next) => {
    setFilters(next);
    setPage(0);
  };
  const showList = (some) => {
    applyFilters({ ...NO_FILTERS, ...some });
    setView("enquiries");
  };

  return (
    <Shell
      user={loggedInUser}
      view={view}
      onView={setView}
      rows={enquiries}
      now={now}
      search={filters.search}
      onSearch={(search) => {
        applyFilters({ ...filters, search });
        setView("enquiries");
      }}
      onOpenRow={setOpenRow}
      onBack={onBack}
      onLogout={handleLogout}
      dark={dark}
      onToggleDark={onToggleDark}
    >
      <h1 className="admin-title">{view === "dashboard" ? "Enquiries Dashboard" : "Enquiries"}</h1>
      {error && (
        <p className="alert" role="alert">
          {error}
        </p>
      )}
      {view === "dashboard" ? (
        <Dashboard
          rows={enquiries}
          now={now}
          loading={fetching}
          onRefresh={fetchEnquiries}
          onBack={onBack}
          onPick={showList}
          onOpenRow={setOpenRow}
        />
      ) : (
        <Enquiries
          rows={enquiries}
          loading={fetching}
          filters={filters}
          onFilters={applyFilters}
          page={page}
          onPage={setPage}
          onRefresh={fetchEnquiries}
          onOpenRow={setOpenRow}
        />
      )}
      {openRow && <EnquiryDialog row={openRow} onClose={() => setOpenRow(null)} />}
    </Shell>
  );
}
