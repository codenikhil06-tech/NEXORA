import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Problems from "./components/Problems";
import Transform from "./components/Transform";
import Services from "./components/Services";
import TechStack from "./components/TechStack";
import Industries from "./components/Industries";
import Process from "./components/Process";
import WhyChooseUs from "./components/WhyChooseUs";
import CtaBanner from "./components/CtaBanner";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BottomNav from "./components/BottomNav";
import AdminPage from "./components/AdminPage";

export default function App() {
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [showAdmin, setShowAdmin] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  }, [dark]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Navbar
        dark={dark}
        onToggleDark={() => setDark((d) => !d)}
        onOpenAdmin={() => setShowAdmin(true)}
        isAdmin={showAdmin}
      />
      {showAdmin ? (
        <AdminPage onBack={() => setShowAdmin(false)} />
      ) : (
        <>
          <main>
            <Hero />
            <Stats />
            <Problems />
            <Transform />
            <Services />
            <TechStack />
            <Industries onSelectIndustry={setSelectedIndustry} />
            <Process />
            <WhyChooseUs />
            <CtaBanner />
            <Contact selectedIndustry={selectedIndustry} />
          </main>
          <Footer />
          <BottomNav />
        </>
      )}
    </>
  );
}
