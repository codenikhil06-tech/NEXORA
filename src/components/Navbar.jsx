import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import Button from "./ui/Button";
import { CONTACT, LOGO_MARK } from "../data";
import { useActiveSection } from "../lib/hooks";
import { EASE } from "../lib/motion";
import { lockScroll } from "../lib/scroll";

const LINKS = [
  { id: "solutions", label: "Solutions" },
  { id: "services", label: "Services" },
  { id: "work", label: "Portfolio" },
  { id: "tech", label: "Tech Stack" },
  { id: "industries", label: "Industries" },
  { id: "why", label: "Why Choose Us" },
];
const MENU = [
  { id: "about", label: "About" },
  { id: "benefits", label: "Benefits" },
  { id: "problem", label: "The problem" },
  ...LINKS.slice(0, 2),
  { id: "automation", label: "Automation" },
  ...LINKS.slice(2, 5),
  { id: "process", label: "Process" },
  LINKS[5],
  { id: "contact", label: "Contact" },
];
const IDS = LINKS.map((l) => l.id);

export default function Navbar({ dark, onToggleDark, onOpenAdmin }) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const active = useActiveSection(IDS);
  const toggle = useRef(null);
  const marker = hovered ?? active;

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 1240px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      lockScroll(false);
    };
  }, [open]);

  return (
    <>
      <header className="header">
        <div className="header-bar">
          <a href="#home" className="brand" aria-label="NEXORA, home" onClick={() => setOpen(false)}>
            <img src={LOGO_MARK} alt="" width="38" height="38" />
            <span>{CONTACT.brand}</span>
          </a>

          <nav className="header-nav" aria-label="Main" onPointerLeave={() => setHovered(null)}>
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                onPointerEnter={() => setHovered(l.id)}
              >
                {marker === l.id && (
                  <motion.i layoutId="nav-marker" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                <span>{l.label}</span>
              </a>
            ))}
          </nav>

          <div className="header-tools">
            <button type="button" className="header-admin" onClick={onOpenAdmin}>
              Admin Login
            </button>
            <button type="button" className="icon-button" onClick={onToggleDark} aria-label="Dark mode" aria-pressed={dark}>
              {dark ? <Sun /> : <Moon />}
            </button>
            <Button href="#contact" className="header-cta">
              Request a demo
            </Button>
            <button
              ref={toggle}
              type="button"
              className="icon-button menu-toggle"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="site-menu"
            >
              <i />
              <i />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            className="menu"
            data-lenis-prevent
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <motion.nav
              className="wrap"
              aria-label="All sections"
              initial="off"
              animate="on"
              variants={{ on: { transition: { staggerChildren: 0.03, delayChildren: 0.12 } } }}
            >
              {MENU.map((l) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  variants={{ off: { opacity: 0, y: 18 }, on: { opacity: 1, y: 0 } }}
                >
                  {l.label}
                </motion.a>
              ))}
              <motion.button
                type="button"
                variants={{ off: { opacity: 0 }, on: { opacity: 1 } }}
                onClick={() => {
                  setOpen(false);
                  onOpenAdmin();
                }}
              >
                Admin Login
              </motion.button>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
