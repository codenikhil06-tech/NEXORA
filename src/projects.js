/*
 * The project showcase. These are concept projects with sample data: replace
 * the text and image (3:2) with client work as it is approved, and drop
 * `concept` and `screen` from each real project. `screen` shows one of the
 * drawn product screens, which follow the theme, in place of the image.
 */
import image1 from "./assets/project-1.webp";
import image2 from "./assets/project-2.webp";
import image3 from "./assets/project-3.webp";
import image4 from "./assets/project-4.webp";

export const PROJECTS = [
  {
    title: "Factory Control",
    sector: "ERP for manufacturing",
    before: "Job cards on paper, stock counted by hand.",
    result: "Production, stock and dispatch on one screen.",
    service: "ERP & Business Management",
    image: image1,
    screen: "custom",
    concept: true,
  },
  {
    title: "Dealer Desk",
    sector: "CRM for distributors",
    before: "Leads in notebooks and personal phones.",
    result: "Every dealer, quotation and follow-up in view.",
    service: "CRM & Customer Management",
    image: image2,
    screen: "crm",
    concept: true,
  },
  {
    title: "Fleet Desk",
    sector: "Transport management",
    before: "Drivers called all day for updates.",
    result: "Live trips, expenses and delivery status.",
    service: "Transport & Logistics",
    image: image3,
    screen: "transport",
    concept: true,
  },
  {
    title: "Payday",
    sector: "HR and payroll",
    before: "Month-end spent on salary spreadsheets.",
    result: "Attendance to payslip in one flow.",
    service: "HR & Payroll Management",
    image: image4,
    screen: "hrms",
    concept: true,
  },
];
