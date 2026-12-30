import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Solutions from "./components/Solutions";
import Services from "./components/Services";
import Showcase from "./components/Showcase";
import TechStack from "./components/TechStack";
import Process from "./components/Process";
import WhyChooseUs from "./components/WhyChooseUs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BottomNav from "./components/BottomNav";
import Cursor from "./components/ui/Cursor";
import WorldBoundary from "./components/WorldBoundary";
import { useScrollReveals } from "./lib/hooks";
import { EASE, prefersReducedMotion } from "./lib/motion";
import { scrollToId, useSmoothScroll } from "./lib/scroll";
import { canRunWorld, stage } from "./world/stage";

const World = lazy(() => import("./world/World"));
const AdminPage = lazy(() => import("./components/AdminPage"));

function Site() {
  const root = useRef(null);
  // Fields to prefill in the enquiry form, set by "enquire" links site-wide.
  const [prefill, setPrefill] = useState(null);
  useSmoothScroll();
  useScrollReveals(root);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const t = setTimeout(() => scrollToId(id, { immediate: true }), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div ref={root}>
      <main id="main">
        <Hero />
        <About />
        <Solutions onEnquire={setPrefill} />
        <Services onEnquire={setPrefill} />
        <Showcase onEnquire={setPrefill} />
        <TechStack />
        <Process />
        <WhyChooseUs />
        <Contact prefill={prefill} />
      </main>
      <Footer />
    </div>
  );
}

/** Panels that sweep over the screen when moving between pages. */
function Curtain() {
  return (
    <motion.div
      className="curtain"
      aria-hidden="true"
      initial={{ y: "0%" }}
      animate={{ y: "-105%", transition: { duration: 0.8, ease: EASE, delay: 0.1 } }}
      exit={{ y: ["105%", "0%"], transition: { duration: 0.6, ease: EASE } }}
    />
  );
}

export default function App() {
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem("nexora-mode");
      if (saved) return saved === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch {
      return false;
    }
  });
  const [showAdmin, setShowAdmin] = useState(false);
  const [world, setWorld] = useState(canRunWorld);
  // The page is usable at once; the 3D fades in when it is ready.
  const [ready, setReady] = useState(false);
  const [mount, setMount] = useState(false);
  const show = useCallback(() => setReady(true), []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#070f21" : "#f5f8ff");
    stage.dark = dark;
    try {
      localStorage.setItem("nexora-mode", dark ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  }, [dark]);

  useEffect(() => {
    document.documentElement.classList.toggle("no-world", !world);
    if (!world) window.dispatchEvent(new Event("nexora:no-world"));
  }, [world]);

  useEffect(() => {
    stage.still = prefersReducedMotion();
    const move = (e) => {
      if (e.pointerType === "touch") return;
      stage.pointer.x = e.clientX / window.innerWidth - 0.5;
      stage.pointer.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", move, { passive: true });
    // Let the text and buttons settle first.
    const later = setTimeout(() => setMount(true), 350);
    return () => {
      window.removeEventListener("pointermove", move);
      clearTimeout(later);
    };
  }, []);

  const toggleDark = useCallback(() => setDark((d) => !d), []);
  const openAdmin = useCallback(() => setShowAdmin(true), []);
  const closeAdmin = useCallback(() => {
    if (window.location.hash) window.history.replaceState(null, "", window.location.pathname);
    setShowAdmin(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.5, ease: EASE }}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className={`world ${ready ? "is-ready" : ""}`} aria-hidden="true">
        {world && mount && (
          <WorldBoundary
            onFail={() => setWorld(false)}
          >
            <Suspense fallback={null}>
              <World onReady={show} />
            </Suspense>
          </WorldBoundary>
        )}
      </div>
      {!showAdmin && <Navbar dark={dark} onToggleDark={toggleDark} onOpenAdmin={openAdmin} />}
      <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
        {showAdmin ? (
          <motion.div key="admin" className="page is-admin" data-cover>
            <Curtain />
            <Suspense fallback={<div className="min-h-screen" />}>
              <AdminPage onBack={closeAdmin} dark={dark} onToggleDark={toggleDark} />
            </Suspense>
          </motion.div>
        ) : (
          <motion.div key="site" className="page">
            <Curtain />
            <Site />
          </motion.div>
        )}
      </AnimatePresence>
      {!showAdmin && <BottomNav />}
      <Cursor />
    </MotionConfig>
  );
}
