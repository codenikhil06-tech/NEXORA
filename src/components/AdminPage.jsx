import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Building2,
  Calendar,
  LogOut,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Users,
} from "lucide-react";
import { supabase } from "../lib/supabase";

export default function AdminPage({ onBack }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [enquiries, setEnquiries] = useState([]);
  const [fetching, setFetching] = useState(false);
  const [search, setSearch] = useState("");

  const fetchEnquiries = async () => {
    if (!supabase) return;
    setFetching(true);
    const { data, error: fetchErr } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    if (fetchErr) {
      setError(fetchErr.message);
    } else {
      setEnquiries(data || []);
    }
    setFetching(false);
  };

  useEffect(() => {
    if (loggedInUser) {
      fetchEnquiries();
    }
  }, [loggedInUser]);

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
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    setUsername("");
    setPassword("");
    setEnquiries([]);
    setSearch("");
    setError("");
  };

  if (!loggedInUser) {
    return (
      <section className="min-h-screen pt-28 pb-16 px-4 flex items-center justify-center bg-bg">
        <div className="w-full max-w-md bg-white dark:bg-[#0f1833] border border-line rounded-[24px] p-6 sm:p-8 shadow-[0_20px_50px_#14183a14]">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-blue mb-5 cursor-pointer bg-transparent border-0"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Website
          </button>

          <h2 className="text-2xl font-bold text-ink mb-1">Admin Login</h2>
          <p className="text-mut text-[0.88rem] mb-6">
            Sign in to view submitted enquiries.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <label className="block font-semibold text-[0.86rem] text-ink">
              Username
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoComplete="username"
                className="w-full mt-1.5 px-3 py-2.5 border border-[#ccd0e6] dark:border-line rounded-[10px] text-[15px] bg-white dark:bg-[#17234a] text-ink"
              />
            </label>

            <label className="block font-semibold text-[0.86rem] text-ink">
              Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                className="w-full mt-1.5 px-3 py-2.5 border border-[#ccd0e6] dark:border-line rounded-[10px] text-[15px] bg-white dark:bg-[#17234a] text-ink"
              />
            </label>

            {error && (
              <p className="text-[#b4213d] text-[0.85rem] font-semibold">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn p w-full py-2.5 rounded-xl disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>
      </section>
    );
  }

  const filtered = enquiries.filter((row) => {
    const q = search.toLowerCase().trim();
    if (!q) return true;
    return [row.name, row.business, row.email, row.phone, row.industry, row.service, row.message]
      .filter(Boolean)
      .some((v) => v.toLowerCase().includes(q));
  });

  const uniqueIndustries = new Set(enquiries.map((e) => e.industry).filter(Boolean)).size;
  const latestDate = enquiries[0]?.created_at
    ? new Date(enquiries[0].created_at).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "—";

  return (
    <section className="min-h-screen pt-24 pb-16 px-4 sm:px-8 bg-bg">
      <div className="w-full max-w-[1320px] mx-auto">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
              Enquiries Dashboard
            </h2>
            <p className="text-mut text-[0.88rem] mt-0.5">
              Signed in as <span className="font-semibold text-ink">{loggedInUser}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={fetchEnquiries}
              disabled={fetching}
              className="btn rounded-xl"
            >
              <RefreshCw className={`w-4 h-4 ${fetching ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button type="button" onClick={onBack} className="btn rounded-xl">
              <ArrowLeft className="w-4 h-4" /> Website
            </button>
            <button type="button" onClick={handleLogout} className="btn p rounded-xl">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white dark:bg-[#0f1833] border border-line rounded-[18px] p-4 flex items-center gap-4 shadow-[0_8px_24px_#14183a08]">
            <span className="w-11 h-11 rounded-xl bg-tint text-blue grid place-items-center flex-none">
              <Users className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[0.78rem] font-semibold uppercase tracking-wider text-mut">
                Total Enquiries
              </p>
              <p className="text-2xl font-extrabold text-ink">{enquiries.length}</p>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0f1833] border border-line rounded-[18px] p-4 flex items-center gap-4 shadow-[0_8px_24px_#14183a08]">
            <span className="w-11 h-11 rounded-xl bg-tint text-blue grid place-items-center flex-none">
              <Building2 className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[0.78rem] font-semibold uppercase tracking-wider text-mut">
                Industries
              </p>
              <p className="text-2xl font-extrabold text-ink">{uniqueIndustries}</p>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0f1833] border border-line rounded-[18px] p-4 flex items-center gap-4 shadow-[0_8px_24px_#14183a08]">
            <span className="w-11 h-11 rounded-xl bg-tint text-blue grid place-items-center flex-none">
              <Calendar className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[0.78rem] font-semibold uppercase tracking-wider text-mut">
                Latest Enquiry
              </p>
              <p className="text-lg font-bold text-ink">{latestDate}</p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="mb-4 relative max-w-md">
          <Search className="w-4 h-4 text-mut absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, business, email, industry..."
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-[#0f1833] border border-line rounded-xl text-[0.88rem] text-ink placeholder:text-mut"
          />
        </div>

        {error && (
          <p className="text-[#b4213d] text-[0.9rem] font-semibold mb-4">
            {error}
          </p>
        )}

        {/* Table */}
        <div className="bg-white dark:bg-[#0f1833] border border-line rounded-[20px] overflow-hidden shadow-[0_12px_36px_#14183a0d]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[0.85rem]">
              <thead>
                <tr className="bg-[#f1f3ff] dark:bg-[#17234a] text-ink border-b border-line text-[0.76rem] uppercase tracking-wider">
                  <th className="py-3.5 px-4 font-bold">Client</th>
                  <th className="py-3.5 px-4 font-bold">Contact</th>
                  <th className="py-3.5 px-4 font-bold">Industry &amp; Service</th>
                  <th className="py-3.5 px-4 font-bold">Message</th>
                  <th className="py-3.5 px-4 font-bold">Date</th>
                  <th className="py-3.5 px-4 font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-10 text-center text-mut">
                      {fetching ? "Loading enquiries..." : "No matching enquiries found."}
                    </td>
                  </tr>
                ) : (
                  filtered.map((row) => {
                    const initials = (row.name || "?")
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase();
                    const cleanPhone = (row.phone || "").replace(/\D/g, "");
                    return (
                      <tr
                        key={row.id}
                        className="border-b border-line last:border-0 hover:bg-[#fafbff] dark:hover:bg-[#13234a]/50 transition-colors"
                      >
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <span
                              className="w-9 h-9 rounded-full grid place-items-center text-white font-bold text-[0.78rem] flex-none"
                              style={{ background: "var(--grad)" }}
                            >
                              {initials}
                            </span>
                            <div>
                              <div className="font-bold text-ink">{row.name}</div>
                              <div className="text-[0.78rem] text-mut">{row.business}</div>
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <div className="space-y-1">
                            <a
                              href={`tel:${row.phone}`}
                              className="flex items-center gap-1.5 text-ink hover:text-blue transition-colors"
                            >
                              <Phone className="w-3.5 h-3.5 text-blue" />
                              {row.phone}
                            </a>
                            <a
                              href={`mailto:${row.email}`}
                              className="flex items-center gap-1.5 text-mut hover:text-blue transition-colors text-[0.8rem]"
                            >
                              <Mail className="w-3.5 h-3.5 text-blue" />
                              {row.email}
                            </a>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <div className="flex flex-col gap-1.5 items-start">
                            <span className="px-2.5 py-0.5 rounded-full text-[0.75rem] font-semibold bg-tint text-blue">
                              {row.industry}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full text-[0.75rem] font-semibold bg-[#f1f3ff] dark:bg-[#17234a] text-ink">
                              {row.service}
                            </span>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 text-mut max-w-[280px]">
                          <p className="line-clamp-2 leading-relaxed">{row.message}</p>
                        </td>

                        <td className="py-3.5 px-4 text-mut whitespace-nowrap text-[0.8rem]">
                          {row.created_at
                            ? new Date(row.created_at).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })
                            : "—"}
                        </td>

                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          {cleanPhone && (
                            <a
                              href={`https://wa.me/${cleanPhone}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366]/15 text-[#14945a] dark:text-[#25D366] font-semibold text-[0.78rem] hover:bg-[#25D366] hover:text-white transition-colors"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                              WhatsApp
                            </a>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
