import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

export default function BottomNav() {
  const [popOpen, setPopOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      let cur = "home";
      ["services", "industries", "contact"].forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.5) {
          cur = id;
        }
      });
      setActiveTab(cur);
    };

    const onClickOutside = (e) => {
      if (navRef.current && (!navRef.current.contains(e.target) || e.target.closest("a"))) {
        setPopOpen(false);
      }
    };

    const onKeyDown = (e) => {
      if (e.key === "Escape") setPopOpen(false);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("click", onClickOutside);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("click", onClickOutside);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const tabClass = (id) =>
    `flex flex-col items-center gap-[3px] min-h-[48px] justify-center text-[0.68rem] font-semibold ${
      activeTab === id ? "text-blue" : "text-mut"
    }`;

  return (
    <nav
      ref={navRef}
      aria-label="Mobile navigation"
      className={`min-[701px]:hidden grid grid-cols-[1fr_1fr_76px_1fr_1fr] items-center fixed left-0 right-0 bottom-0 z-[1001] h-[calc(68px+env(safe-area-inset-bottom,0px))] pb-[env(safe-area-inset-bottom,0px)] bg-white dark:bg-[#0f1833] rounded-t-[22px] shadow-[0_-8px_28px_#14183a1f]`}
    >
      <a className={tabClass("home")} href="#home">
        <Icon name="home" className="w-[23px] h-[23px]" />
        Home
      </a>
      <a className={tabClass("services")} href="#services">
        <Icon name="boxes" className="w-[23px] h-[23px]" />
        Services
      </a>

      <button
        type="button"
        onClick={() => setPopOpen((prev) => !prev)}
        aria-label="More sections"
        aria-expanded={popOpen}
        className="hex-btn w-[66px] h-[72px] -mt-[34px] mx-auto border-0 cursor-pointer text-white grid place-items-center"
        style={{ background: "var(--grad)" }}
      >
        <Icon
          name="plus"
          className={`w-[30px] h-[30px] transition-transform duration-250 ${
            popOpen ? "rotate-45" : ""
          }`}
        />
      </button>

      <a className={tabClass("industries")} href="#industries">
        <Icon name="factory" className="w-[23px] h-[23px]" />
        Industries
      </a>
      <a className={tabClass("contact")} href="#contact">
        <Icon name="phone" className="w-[23px] h-[23px]" />
        Contact
      </a>

      <div
        role="menu"
        className={`absolute bottom-[calc(100%+40px)] left-1/2 -translate-x-1/2 w-[min(460px,96vw)] grid grid-cols-4 px-1.5 py-2 rounded-[24px] bg-[#1d1b4f] dark:bg-[#0f1833] shadow-[0_18px_40px_#14183a59] transition-all duration-250 ${
          popOpen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible translate-y-3"
        }`}
      >
        <a
          href="#problem"
          className="flex flex-col items-center gap-1 text-white text-[0.66rem] font-semibold text-center"
        >
          <span className="w-[38px] h-[38px] rounded-full grid place-items-center bg-white text-[#2d2a7a]">
            <Icon name="triangle-alert" className="w-[19px] h-[19px]" />
          </span>
          Problems
        </a>
        <a
          href="#tech"
          className="flex flex-col items-center gap-1 text-white text-[0.66rem] font-semibold text-center"
        >
          <span className="w-[38px] h-[38px] rounded-full grid place-items-center bg-white text-[#2d2a7a]">
            <Icon name="layers" className="w-[19px] h-[19px]" />
          </span>
          Tech Stack
        </a>
        <a
          href="#process"
          className="flex flex-col items-center gap-1 text-white text-[0.66rem] font-semibold text-center"
        >
          <span className="w-[38px] h-[38px] rounded-full grid place-items-center bg-white text-[#2d2a7a]">
            <Icon name="workflow" className="w-[19px] h-[19px]" />
          </span>
          Process
        </a>
        <a
          href="#why"
          className="flex flex-col items-center gap-1 text-white text-[0.66rem] font-semibold text-center"
        >
          <span className="w-[38px] h-[38px] rounded-full grid place-items-center bg-white text-[#2d2a7a]">
            <Icon name="shield-check" className="w-[19px] h-[19px]" />
          </span>
          Why Us
        </a>
      </div>
    </nav>
  );
}
