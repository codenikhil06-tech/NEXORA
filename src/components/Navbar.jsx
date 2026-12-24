import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { CONTACT, LOGO_MARK } from "../data";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#why", label: "Why Choose Us" },
  { href: "#services", label: "Services" },
  { href: "#tech", label: "Tech Stack" },
  { href: "#industries", label: "Industries" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({ dark, onToggleDark, onOpenAdmin, isAdmin = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-[1000] px-4 pointer-events-none">
      <nav className="pointer-events-auto w-full max-w-[1320px] mx-auto flex items-center justify-between h-[56px] px-4 sm:px-6 rounded-full bg-white/95 dark:bg-[#0f1833]/95 backdrop-blur-md shadow-[0_8px_30px_#14183a14] border border-line">
        <a
          href="#home"
          className="font-extrabold text-[1.15rem] flex gap-2 items-center tracking-[0.2em] text-ink"
        >
          <img className="w-[34px] h-auto" src={LOGO_MARK} alt="" />
          <span>{CONTACT.brand}</span>
        </a>

        {!isAdmin && (
          <div
            onClick={(e) => {
              const a = e.target.closest("a");
              if (a) {
                setActiveHref(a.getAttribute("href"));
                setMenuOpen(false);
              }
            }}
            className={`${
              menuOpen ? "flex" : "hidden"
            } xl:flex flex-col xl:flex-row items-stretch xl:items-center gap-1 xl:gap-1 font-semibold text-[0.88rem] absolute xl:static top-[64px] left-4 right-4 bg-white dark:bg-[#0f1833] xl:bg-[#f1f3ff] dark:xl:bg-[#17234a] rounded-2xl xl:rounded-full p-3 xl:p-1 max-h-[calc(100dvh-80px)] xl:max-h-none overflow-auto xl:overflow-visible shadow-[0_20px_30px_#0001] xl:shadow-none border border-line xl:border-0`}
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 xl:py-1.5 rounded-full transition-all ${
                    isActive
                      ? "bg-[#f1f3ff] xl:bg-white dark:bg-[#17234a] dark:xl:bg-[#0f1833] text-ink shadow-sm"
                      : "text-mut hover:text-ink"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenAdmin();
              }}
              className="xl:hidden px-4 py-2 rounded-full text-left text-blue font-semibold cursor-pointer bg-transparent border-0"
            >
              Admin Login
            </button>
          </div>
        )}

        <div className="flex items-center gap-2">
          {!isAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="hidden xl:inline-flex btn p rounded-full px-4 py-1.5 text-[0.82rem]"
            >
              Admin Login
            </button>
          )}
          <button
            id="mode"
            type="button"
            onClick={onToggleDark}
            aria-label="Switch dark or light mode"
            aria-pressed={dark}
            className="w-9 h-9 rounded-full border border-line bg-[#f1f3ff] dark:bg-[#17234a] text-ink cursor-pointer flex-none grid place-items-center"
          >
            {dark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
          </button>

          {!isAdmin && (
            <button
              id="tog"
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="xl:hidden grid place-items-center w-10 h-10 bg-transparent border-0 text-[1.5rem] text-ink cursor-pointer"
            >
              ☰
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
