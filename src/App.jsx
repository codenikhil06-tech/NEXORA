import { lazy, Suspense, useCallback, useEffect, useInsertionEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BottomNav from "./components/BottomNav";
import Cursor from "./components/ui/Cursor";
import WorldBoundary from "./components/WorldBoundary";
import { useScrollReveals } from "./lib/hooks";
import { EASE, ScrollTrigger, prefersReducedMotion } from "./lib/motion";
import { redirectOldHash, usePath } from "./lib/router";
import { scrollToId, useSmoothScroll } from "./lib/scroll";
import { VIEWS } from "./pages";
import { PAGES } from "./routes";
import { useLiftInView, useTouchMotion } from "./lib/touch";
import { canRunWorld, giveUpWorld, stage } from "./world/stage";

redirectOldHash();
let opened = false;

const World = lazy(() => import("./world/World"));
const AdminPage = lazy(() => import("./components/AdminPage"));

function Site({ path, prefill, onEnquire }) {
  const root = useRef(null);
  const main = useRef(null);
  const View = VIEWS[path];
  // Before any section sets up its reveals: at the previous page's scroll
  // position, those below the fold would all play at once, unseen.
  useInsertionEffect(() => {
    if (!opened) return;
    window.scrollTo(0, 0);
    ScrollTrigger.update();
  }, []);
  useSmoothScroll(path);
  useScrollReveals(root);
  useLiftInView(root);

  useEffect(() => {
    document.title = PAGES[path].title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", PAGES[path].description);
    // Later pages start at their top, and screen readers start there too.
    if (opened) main.current.focus({ preventScroll: true });
    opened = true;
    const id = window.location.hash.slice(1);
    if (!id) return;
    const t = setTimeout(() => scrollToId(id, { immediate: true }), 120);
    return () => clearTimeout(t);
  }, [path]);

  return (
    <div ref={root}>
      <main id="main" ref={main} tabIndex={-1}>
        <View prefill={prefill} onEnquire={onEnquire} />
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
      return localStorage.getItem("nexora-mode") === "dark";
    } catch {
      return false;
    }
  });
  const path = usePath();
  // Fields to prefill in the enquiry form, set by "enquire" links site-wide.
  const [prefill, setPrefill] = useState(null);
  const [showAdmin, setShowAdmin] = useState(false);
  const [world, setWorld] = useState(canRunWorld);
  // The page is usable at once; the 3D fades in when it is ready.
  const [ready, setReady] = useState(false);
  const [mount, setMount] = useState(false);
  const show = useCallback(() => setReady(true), []);
  useTouchMotion();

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
      if (e.pointerType === "touch") return; // see useTouchMotion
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
            onFail={() => {
              giveUpWorld();
              setWorld(false);
            }}
          >
            <Suspense fallback={null}>
              <World sections={PAGES[path].sections} onReady={show} />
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
          <motion.div key={path} className="page">
            <Curtain />
            <Site path={path} prefill={prefill} onEnquire={setPrefill} />
          </motion.div>
        )}
      </AnimatePresence>
      {!showAdmin && <BottomNav />}
      <Cursor />
    </MotionConfig>
  );
}
