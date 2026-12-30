import LOGO_MARK from "./assets/nexora-mark.png";
import LOGO_FULL from "./assets/nexora-logo.png";

export { LOGO_MARK, LOGO_FULL };

// Contact & Brand Details
export const CONTACT = {
  brand: "NEXORA",
  email: "hello@yourbrand.com",
  phone: "+91 00000 00000",
  whatsapp: "910000000000",
  address: "Your business address, City, State",
  social: {
    linkedin: "https://www.linkedin.com",
    facebook: "https://www.facebook.com",
    instagram: "https://www.instagram.com",
  },
};

export const BENEFITS = [
  { title: "Manage your business from one place", desc: "One system instead of many registers and spreadsheets." },
  { title: "Reduce operational mistakes", desc: "No repeated entry, no mismatched records." },
  { title: "Reduce manual work", desc: "Approvals, alerts and reports run themselves." },
  { title: "Save time and improve productivity", desc: "Your team works. The system follows up." },
  { title: "Track every operation in real time", desc: "Know who did what, and when." },
  { title: "Get complete business visibility", desc: "Sales, stock, staff and money on one dashboard." },
];

// Pairs with AFTER_ITEMS by position.
export const BEFORE_ITEMS = [
  "Paper registers",
  "The same data, typed twice",
  "Reports compiled by hand",
  "Missed tasks",
  "Stock that doesn't match",
];

export const AFTER_ITEMS = [
  "Digital records",
  "Enter once, use everywhere",
  "Instant reports",
  "Every task tracked",
  "Live stock",
];

export const SERVICES = [
  {
    icon: "users",
    title: "HR & Payroll Management",
    line: "From attendance to payslip, handled.",
    features: [
      "Employee records",
      "Attendance management",
      "Salary calculations",
      "Deductions and payroll reports",
      "Performance tracking",
    ],
  },
  {
    icon: "building-2",
    title: "ERP & Business Management",
    line: "Every department, one source of truth.",
    features: [
      "Centralized operations",
      "Multiple departments",
      "Real-time reports",
      "Role-based access",
      "Workflow automation",
    ],
  },
  {
    icon: "handshake",
    title: "CRM & Customer Management",
    line: "No enquiry forgotten.",
    features: [
      "Lead and enquiry tracking",
      "Follow-up reminders",
      "Customer history",
      "Quotation status",
      "Party-wise outstanding",
    ],
  },
  {
    icon: "boxes",
    title: "Inventory Management",
    line: "Know your stock to the last unit.",
    features: [
      "Item and stock management",
      "Purchases and sales",
      "Purchase and sales returns",
      "Stock tracking",
      "Low-stock and dead-stock alerts",
      "Party-wise inventory reports",
    ],
  },
  {
    icon: "shopping-cart",
    title: "Purchase Management",
    line: "Order right. Pay right.",
    features: [
      "Purchase orders",
      "Vendor management",
      "Purchase approvals",
      "Purchase tracking",
      "Outstanding management",
    ],
  },
  {
    icon: "receipt",
    title: "Sales & Billing",
    line: "Quote to invoice in minutes.",
    features: [
      "Quotations",
      "Sales orders",
      "Challans and invoices",
      "Customer management",
      "Sales reports",
      "Sales workflow automation",
    ],
  },
  {
    icon: "list-checks",
    title: "Checklist & Task Delegation",
    line: "Work assigned. Work done.",
    features: [
      "Task assignment",
      "Daily checklists",
      "Employee accountability",
      "Task approvals",
      "Pending task reminders",
      "Performance monitoring",
    ],
  },
  {
    icon: "truck",
    title: "Transport & Logistics",
    line: "Every vehicle, trip and expense.",
    features: [
      "Vehicle and driver management",
      "Dispatch tracking",
      "Transport expenses",
      "Delivery status",
      "Trip management",
      "Transport reports",
    ],
  },
  {
    icon: "workflow",
    title: "Custom Business Automation",
    line: "Your rules, running themselves.",
    features: [
      "Custom dashboards",
      "Business-specific workflows",
      "API integrations",
      "WhatsApp integrations",
      "Automated notifications",
      "Custom reports and modules",
    ],
  },
  {
    icon: "message-circle",
    title: "WhatsApp Integration",
    line: "Updates where people read them.",
    features: [
      "Automatic order and invoice messages",
      "Payment reminders",
      "Task and follow-up alerts",
      "Daily report sharing",
      "Customer and vendor notifications",
    ],
  },
  {
    icon: "mail",
    title: "Email Integration",
    line: "The right mail, on time.",
    features: [
      "Quotation and invoice emails",
      "Purchase order emails to vendors",
      "Scheduled report emails",
      "Approval notifications",
      "Payment and due reminders",
    ],
  },
];

export const INDUSTRIES = [
  { name: "Manufacturing", desc: "Production, raw material and stock tracking", icon: "factory", color: "#0a66ff" },
  { name: "Retail & Wholesale", desc: "Billing, counters and multi-item inventory", icon: "store", color: "#e0487e" },
  { name: "Trading Businesses", desc: "Purchases, sales and party outstanding", icon: "handshake", color: "#0f9460" },
  { name: "Distributors", desc: "Orders, dispatch and dealer records", icon: "network", color: "#00a3ff" },
  { name: "Warehousing", desc: "Inward, outward and location-wise stock", icon: "warehouse", color: "#d98206" },
  { name: "Transport & Logistics", desc: "Vehicles, trips, expenses and delivery status", icon: "truck", color: "#0891b2" },
  { name: "Construction", desc: "Site material, labour and project expenses", icon: "hard-hat", color: "#c2571a" },
  { name: "Service Businesses", desc: "Jobs, staff tasks and client follow-ups", icon: "briefcase", color: "#4f46e5" },
  { name: "Other Growing Businesses", desc: "A system shaped around your own workflow", icon: "sprout", color: "#15916f" },
];

export const PROCESS_STEPS = [
  { title: "Understand", desc: "We learn how you work." },
  { title: "Plan", desc: "We find what to automate." },
  { title: "Build", desc: "We develop your system." },
  { title: "Launch", desc: "We test it and go live." },
  { title: "Support", desc: "We keep improving it." },
];

export const WHY_CHOOSE = [
  { icon: "workflow", title: "Built for your workflow", desc: "No generic templates." },
  { icon: "mouse-pointer-click", title: "Easy to use", desc: "Learned in minutes, not weeks." },
  { icon: "shield-check", title: "Secure by role", desc: "People see only what they should." },
  { icon: "headphones", title: "Support that stays", desc: "Direct help after launch." },
];

export const TECH_STACK = {
  Languages: [
    { name: "JavaScript", color: "#e5b800" },
    { name: "HTML5", color: "#e34f26" },
    { name: "CSS3", color: "#1572b6" },
  ],
  Frameworks: [
    { name: "React.js", color: "#0ea5c6" },
    { name: "Next.js", color: "#111827" },
    { name: "Node.js", color: "#539e43" },
    { name: "Express.js", color: "#555b6e" },
    { name: "NestJS", color: "#e0234e" },
    { name: "Redux", color: "#764abc" },
    { name: "Tailwind CSS", color: "#06b6d4" },
    { name: "Bootstrap", color: "#7952b3" },
    { name: "Material UI", color: "#007fff" },
    { name: "Framer Motion", color: "#e6007a" },
    { name: "Spring Boot", color: "#6db33f" },
  ],
  Databases: [
    { name: "MongoDB", color: "#13aa52" },
    { name: "MySQL", color: "#00758f" },
    { name: "PostgreSQL", color: "#336791" },
    { name: "Supabase", color: "#3ecf8e" },
  ],
  Auth: [
    { name: "JWT Auth", color: "#c026d3" },
    { name: "OAuth Integration", color: "#4285f4" },
  ],
  Integrations: [
    { name: "REST APIs", color: "#0ea5e9" },
    { name: "Payment Gateways", color: "#d99a06" },
  ],
  Automation: [
    { name: "Google Apps Script", color: "#ea4335" },
  ],
  Tools: [
    { name: "Git", color: "#f05032" },
    { name: "GitHub", color: "#181717" },
    { name: "Postman", color: "#ff6c37" },
    { name: "Netlify", color: "#00ad9f" },
    { name: "Vercel", color: "#000000" },
    { name: "Render", color: "#22b98a" },
    { name: "npm", color: "#cb3837" },
  ],
};

// The products, in showcase order. `id` picks the 3D screen, and `service` is
// the matching SERVICES title used to prefill the enquiry form.
export const SOLUTIONS = [
  {
    id: "erp",
    icon: "building-2",
    label: "ERP & Inventory",
    name: "ERP & Inventory Management",
    title: "Manage your business from one place.",
    features: ["Live stock levels", "Orders and dispatch", "Accounts and reports", "Role-based access"],
    useCase: "A manufacturer sees each order, its stock and its dispatch on one screen.",
    service: "ERP & Business Management",
  },
  {
    id: "hrms",
    icon: "users",
    label: "HR & Payroll",
    name: "HR & Payroll Management",
    title: "Close payroll without spreadsheets.",
    features: ["Attendance and leave", "Salary calculation", "Payslips and deductions", "Performance tracking"],
    useCase: "Attendance flows into salaries, and payslips go out by email.",
    service: "HR & Payroll Management",
  },
  {
    id: "crm",
    icon: "handshake",
    label: "CRM & Leads",
    name: "CRM & Lead Management",
    title: "Never lose a lead again.",
    features: ["Lead tracking", "Follow-up reminders", "Quotation status", "Customer history"],
    useCase: "Your sales team starts each day with a list of who to call.",
    service: "CRM & Customer Management",
  },
  {
    id: "trade",
    icon: "receipt",
    label: "Purchase & Sales",
    name: "Purchase & Sales Management",
    title: "From quotation to payment, on record.",
    features: ["Quotations and invoices", "Purchase orders", "Approvals", "Party-wise outstanding"],
    useCase: "Owners approve a purchase from anywhere and see who still owes money.",
    service: "Sales & Billing",
  },
  {
    id: "transport",
    icon: "truck",
    label: "Transport",
    name: "Transport Management",
    title: "Know where every vehicle is.",
    features: ["Trips and dispatch", "Vehicles and drivers", "Fuel and expenses", "Delivery status"],
    useCase: "Dispatch sees a late trip early enough to tell the customer.",
    service: "Transport & Logistics",
  },
  {
    id: "automation",
    icon: "workflow",
    label: "Automation",
    name: "Business Automation",
    title: "Let routine work run itself.",
    features: ["Approval flows", "WhatsApp and email alerts", "Scheduled reports", "Low-stock triggers"],
    useCase: "A confirmed order reserves stock, creates the invoice and informs the customer.",
    service: "Custom Business Automation",
  },
  {
    id: "custom",
    icon: "layers",
    label: "Custom Software",
    name: "Custom Software Development",
    title: "Software shaped to your process.",
    features: ["Your workflow", "Your reports", "Connects to your tools", "Grows with you"],
    useCase: "Job cards, quality checks and machine status, set up the way your floor runs.",
    service: "Custom Business Automation",
  },
];

export const AUTOMATIONS = [
  {
    trigger: "Order confirmed",
    steps: [
      { where: "Inventory", what: "Stock reserved" },
      { where: "Billing", what: "Invoice created" },
      { where: "WhatsApp", what: "Customer notified" },
      { where: "Dashboard", what: "Sales updated" },
    ],
  },
  {
    trigger: "Stock running low",
    steps: [
      { where: "Purchase", what: "Order drafted" },
      { where: "Approvals", what: "Manager approves" },
      { where: "Email", what: "Vendor notified" },
      { where: "Inventory", what: "Delivery expected" },
    ],
  },
  {
    trigger: "Month-end",
    steps: [
      { where: "Attendance", what: "Days totalled" },
      { where: "Payroll", what: "Salaries calculated" },
      { where: "Email", what: "Payslips sent" },
      { where: "Reports", what: "Payroll report ready" },
    ],
  },
];

export const TECHS = Object.entries(TECH_STACK).flatMap(([category, items]) =>
  items.map((t) => ({ ...t, category })),
);
