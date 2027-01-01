/*
 * The pages, and which page each section lives on. Links to a section, such as
 * "#process", keep working from anywhere: the router opens its page first.
 * Also read by vite.config.js, so each address is a real file when hosted.
 */
export const PAGES = {
  "/": {
    label: "Home",
    title: "Stop Managing Paperwork. Start Managing Your Business. | NEXORA",
    description:
      "NEXORA replaces paper registers, Excel sheets and repeated data entry with one custom system, so business owners see sales, stock, staff and money on one dashboard.",
    sections: ["home", "about", "outcomes", "gaps", "work", "why"],
  },
  "/services": {
    label: "Services",
    title: "ERP, CRM, HR, Inventory, Automation and Custom Software Services | NEXORA",
    description:
      "ERP, CRM, HR and payroll, inventory, purchase, sales and transport systems, with business process automation, system integration, dashboards, custom software and ongoing support.",
    sections: ["services", "catalogue", "solutions", "process", "tech"],
  },
  "/integration": {
    label: "Integration",
    title: "Connect Excel, Google Sheets, Databases and Apps | NEXORA",
    description:
      "Bring Excel, Google Sheets, existing software, databases, APIs and messaging into one centralized system, without retyping data between them.",
    sections: ["integration", "sources", "connect"],
  },
  "/contact": {
    label: "Contact",
    title: "Request a Demo | NEXORA",
    description: "Tell us which paperwork, sheets or repeated entry slows your business down and request a demo of a system that replaces it.",
    sections: ["contact", "next"],
  },
};

/** Addresses from before Solutions joined Services. They still open. */
export const MOVED = { "/solutions": "/services" };
const MOVED_IDS = { "solutions-top": "services", modules: "catalogue", changes: "catalogue" };
export const idNow = (id) => MOVED_IDS[id] ?? id;

/** The page a section belongs to. Home shows every section, so it comes last. */
export const pageOf = (id) =>
  Object.keys(PAGES)
    .filter((path) => path !== "/")
    .concat("/")
    .find((path) => PAGES[path].sections.includes(id.startsWith("service-") ? "catalogue" : id));

// Home continues through the other pages, in order.
PAGES["/"].sections.push(...Object.values(PAGES).slice(1).flatMap((page) => page.sections));

/** "/services/" and "/services/index.html" are the same page as "/services", and so is a moved one. */
export const clean = (path) => {
  const p = path.replace(/\/index\.html$/, "/").replace(/(.)\/+$/, "$1");
  return MOVED[p] ?? p;
};
