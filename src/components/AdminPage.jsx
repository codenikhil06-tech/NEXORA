import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Building2,
  Calendar,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  User,
  Users,
} from "lucide-react";
import { LOGO_MARK } from "../data";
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
  const [showPassword, setShowPassword] = useState(false);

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
      <section className="min-h-screen pt-28 pb-16 px-4 flex items-center justify-center">
        <div className="w-full max-w-[420px] bg-white dark:bg-[#101a3e] border border-line rounded-[10px] overflow-hidden ">
          <div className="h-1.5 w-full" style={{ background: "var(--grad)" }} />
          <div className="p-6 sm:p-8">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-[0.82rem] font-semibold text-mut hover:text-blue mb-6 cursor-pointer bg-transparent border-0 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Website
            </button>

            <div className="flex items-center gap-3 mb-6">
              <img
                src={LOGO_MARK}
                alt="NEXORA"
                className="w-12 h-12 object-contain flex-none"
              />
              <div>
                <h2 className="text-2xl font-medium text-ink leading-tight">
                  Admin Login
                </h2>
                <p className="text-mut text-[0.84rem]">
                  Sign in to view submitted enquiries
                </p>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <label className="block font-semibold text-[0.84rem] text-ink">
                Username
                <div className="relative mt-1.5">
                  <User className="w-4 h-4 text-mut absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    required
                    autoComplete="username"
                    className="w-full pl-10 pr-3.5 py-2.5 border border-[#ccd0e6] dark:border-line rounded-xl text-[15px] bg-[#fafbff] dark:bg-[#17234a] text-ink focus:bg-white dark:focus:bg-[#17234a] transition-colors"
                  />
                </div>
              </label>

              <label className="block font-semibold text-[0.84rem] text-ink">
                Password
                <div className="relative mt-1.5">
                  <Lock className="w-4 h-4 text-mut absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    required
                    autoComplete="current-password"
                    className="w-full pl-10 pr-10 py-2.5 border border-[#ccd0e6] dark:border-line rounded-xl text-[15px] bg-[#fafbff] dark:bg-[#17234a] text-ink focus:bg-white dark:focus:bg-[#17234a] transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-mut hover:text-ink bg-transparent border-0 cursor-pointer p-0.5"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </label>

              {error && (
                <p className="text-[#b4213d] bg-[#fff0f3] dark:bg-[#2a1530] px-3 py-2 rounded-lg text-[0.83rem] font-semibold">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn p w-full py-3 rounded-xl text-[0.92rem]  disabled:opacity-60 mt-2"
              >
                {loading ? "Logging in..." : "Sign In"}
              </button>
            </form>
          </div>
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
            <h2 className="text-2xl sm:text-3xl font-medium text-ink tracking-tight">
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
          <div className="bg-white dark:bg-[#101a3e] border border-line rounded-[10px] p-4 flex items-center gap-4 ">
            <span className="w-11 h-11 rounded-xl bg-tint text-blue grid place-items-center flex-none">
              <Users className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[0.78rem] font-semibold uppercase tracking-wider text-mut">
                Total Enquiries
              </p>
              <p className="text-2xl font-medium text-ink">{enquiries.length}</p>
            </div>
          </div>

          <div className="bg-white dark:bg-[#101a3e] border border-line rounded-[10px] p-4 flex items-center gap-4 ">
            <span className="w-11 h-11 rounded-xl bg-tint text-blue grid place-items-center flex-none">
              <Building2 className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[0.78rem] font-semibold uppercase tracking-wider text-mut">
                Industries
              </p>
              <p className="text-2xl font-medium text-ink">{uniqueIndustries}</p>
            </div>
          </div>

          <div className="bg-white dark:bg-[#101a3e] border border-line rounded-[10px] p-4 flex items-center gap-4 ">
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
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-[#101a3e] border border-line rounded-xl text-[0.88rem] text-ink placeholder:text-mut"
          />
        </div>

        {error && (
          <p className="text-[#b4213d] text-[0.9rem] font-semibold mb-4">
            {error}
          </p>
        )}

        {/* Table */}
        <div className="bg-white dark:bg-[#101a3e] border border-line rounded-[10px] overflow-hidden ">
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
