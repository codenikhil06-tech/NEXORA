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
  { title: "All your business data in one place", desc: "Registers, sheets and apps feed one central system." },
  { title: "Fewer costly mistakes", desc: "Enter it once. No retyping, no totals that disagree." },
  { title: "Routine work runs itself", desc: "Approvals, reminders and reports go out without chasing." },
  { title: "More done in the same day", desc: "Your team serves customers instead of copying data." },
  { title: "Know who did what, and when", desc: "Every entry, change and approval has a name and a time." },
  { title: "Decide from accurate numbers", desc: "Sales, stock, staff and money, live on one dashboard." },
];

// Pairs with AFTER_ITEMS by position.
export const BEFORE_ITEMS = [
  "Paper registers in every department",
  "The same data typed into three sheets",
  "Reports compiled by hand at month-end",
  "Apps that do not talk to each other",
  "Stock that doesn't match the register",
];

export const AFTER_ITEMS = [
  "One digital record for everyone",
  "Entered once, used everywhere",
  "Reports ready whenever you ask",
  "Every platform connected",
  "Live stock you can trust",
];

// The solutions by name, each with the result an owner notices.
export const OUTCOMES = [
  { icon: "building-2", name: "ERP", result: "See orders, stock, dispatch and accounts together, without calling each department.", href: "/services#service-erp" },
  { icon: "handshake", name: "CRM", result: "No enquiry is forgotten in a notebook or a personal phone.", href: "/services#service-crm" },
  { icon: "users", name: "HR & Payroll", result: "Attendance becomes salary without a month-end spreadsheet.", href: "/services#service-hr" },
  { icon: "boxes", name: "Inventory", result: "Know what is in stock before you promise it.", href: "/services#service-inventory" },
  { icon: "shopping-cart", name: "Purchase", result: "Approve every order and compare every rate.", href: "/services#service-purchase" },
  { icon: "receipt", name: "Sales", result: "Go from quotation to invoice without retyping.", href: "/services#service-sales" },
  { icon: "truck", name: "Transport", result: "Trips, fuel and deliveries on one screen.", href: "/services#service-transport" },
  { icon: "layers", name: "Custom Business Management Systems", result: "When no ready-made software fits, we build around the way you already work.", href: "/services#service-software" },
];

// Illustrative comparisons, shown on the page as sample data.
export const GAPS = [
  { name: "Goods sent but not billed", a: ["Dispatch sheet", "48"], b: ["Invoices", "45"], found: "3 not billed" },
  { name: "Stock that went missing", a: ["Register", "860"], b: ["Counted", "842"], found: "18 units short" },
  { name: "Paying more than last time", a: ["Last rate", "₹58"], b: ["This order", "₹62"], found: "₹4 a kg higher" },
  { name: "Customers nobody called", a: ["Follow-ups due", "24"], b: ["Done", "19"], found: "5 waiting" },
];

// What businesses use today, and where that data ends up. Rows are samples.
export const SOURCES = [
  {
    icon: "sheet",
    name: "Excel files",
    title: "Your Excel sheets become live records.",
    how: ["Old sheets are cleaned and imported", "Duplicate and missing entries are flagged", "New entries go straight into the system", "Export to Excel whenever you need it"],
    from: ["Stock_final_v7.xlsx", "Steel Rods 12mm, 1420", "steel rod 12 mm, 1380", "Copper Coil 4mm, blank"],
    to: ["Inventory", "Steel Rods 12mm: 1,420 units", "1 duplicate merged", "1 quantity to confirm"],
  },
  {
    icon: "table",
    name: "Google Sheets",
    title: "Shared sheets, without the overwritten cells.",
    how: ["Connected through the Google Sheets API", "New rows arrive on a schedule", "Everyone sees only what their role allows", "Each change keeps a name and a time"],
    from: ["Site enquiries sheet", "Row 212: new enquiry", "Row 213: new enquiry", "Row 214: phone missing"],
    to: ["CRM", "2 leads assigned", "Follow-up set for today", "1 lead needs a phone number"],
  },
  {
    icon: "app-window",
    name: "Existing software",
    title: "Keep the software that already works.",
    how: ["Connected by API, database or export file", "Accounts, billing and attendance data brought together", "Data can flow one way or both ways", "Replaced only if you decide to"],
    from: ["Accounting software", "Payment received ₹1,80,000", "Party: Shree Traders", "Not visible to sales"],
    to: ["Sales dashboard", "INV-2041 marked paid", "Outstanding updated", "Sales team informed"],
  },
  {
    icon: "database",
    name: "Databases",
    title: "Data locked in an old system, back in use.",
    how: ["Read from common databases such as MySQL and PostgreSQL", "Fields are matched to the new system", "History is kept, not lost", "Totals are checked before you switch"],
    from: ["Old billing database", "Customers table", "Invoices table", "No reports since the update"],
    to: ["Reports", "Customer history restored", "Party-wise outstanding", "Year-on-year sales"],
  },
  {
    icon: "code",
    name: "APIs",
    title: "Other platforms, talking to yours.",
    how: ["Payment gateways, websites and online portals", "Orders and payments arrive as they happen", "Failed transfers are retried and reported", "Access keys stay on the server"],
    from: ["Website order", "Order received 10:42", "Payment confirmed", "Copied by hand at 5 pm"],
    to: ["Orders", "Order created 10:42", "Stock reserved", "Dispatch informed"],
  },
  {
    icon: "message-circle",
    name: "WhatsApp and email",
    title: "Updates sent by the system, not from memory.",
    how: ["Invoices and order updates sent automatically", "Payment reminders before the due date", "Daily summary for the owner", "Approvals from your phone"],
    from: ["Messages typed one by one", "Send invoice to party", "Remind about payment", "Report to owner at 8 pm"],
    to: ["Automated messages", "Invoice sent on dispatch", "Reminder 3 days before due", "Owner summary at 8 pm"],
  },
];

export const CONNECT_STEPS = [
  { title: "List", desc: "We note every file, register and app, and who uses it." },
  { title: "Clean", desc: "Duplicates, blanks and mismatched names are found and fixed with you." },
  { title: "Connect", desc: "Each source is linked, imported or replaced, one at a time." },
  { title: "Check", desc: "Old and new totals are compared before anyone switches over." },
];

export const NEXT_STEPS = [
  { title: "You explain", desc: "Tell us which registers, sheets and apps you use, and what goes wrong." },
  { title: "We map it", desc: "We mark the repeated entry, the gaps and what can be automated." },
  { title: "You see it", desc: "We show you a demo based on your own process, and you decide." },
];

/*
 * Everything we offer, each service once. `id` is its link on the Services page
 * and `model` picks the 3D object (see SERVICE_MODELS).
 */
export const SERVICE_GROUPS = [
  {
    name: "Business systems",
    items: [
      {
        id: "service-erp",
        icon: "building-2",
        model: 1,
        title: "ERP & Business Management",
        line: "Every department, one source of truth.",
        features: ["Live stock, orders and accounts", "Multiple departments", "Real-time reports", "Role-based access", "Workflow automation"],
        before: "Each department keeps its own file.",
        after: "One screen shows all of them.",
      },
      {
        id: "service-hr",
        icon: "users",
        model: 0,
        title: "HR & Payroll Management",
        line: "From attendance to payslip, handled.",
        features: ["Employee records", "Attendance and leave", "Salary calculations", "Deductions and payslips", "Payroll reports", "Performance tracking"],
        before: "Month-end goes into salary sheets.",
        after: "Attendance becomes salary by itself.",
      },
      {
        id: "service-crm",
        icon: "handshake",
        model: 2,
        title: "CRM & Customer Management",
        line: "No enquiry forgotten.",
        features: ["Lead and enquiry tracking", "Follow-up reminders", "Customer history", "Quotation status", "Party-wise outstanding"],
        before: "Enquiries sit in notebooks and phones.",
        after: "Every lead has an owner and a next call.",
      },
      {
        id: "service-tasks",
        icon: "list-checks",
        model: 6,
        title: "Checklist & Task Delegation",
        line: "Work assigned. Work done.",
        features: ["Task assignment", "Daily checklists", "Employee accountability", "Task approvals", "Pending task reminders", "Performance monitoring"],
        before: "You ask three times if it is done.",
        after: "You see what is done and what is late.",
      },
    ],
  },
  {
    name: "Stock & sales",
    items: [
      {
        id: "service-inventory",
        icon: "boxes",
        model: 3,
        title: "Inventory Management",
        line: "Know your stock to the last unit.",
        features: ["Item and stock management", "Purchases and sales", "Purchase and sales returns", "Stock tracking", "Low-stock and dead-stock alerts", "Party-wise inventory reports"],
        before: "The register and the godown disagree.",
        after: "Live stock you can promise from.",
      },
      {
        id: "service-purchase",
        icon: "shopping-cart",
        model: 4,
        title: "Purchase Management",
        line: "Order right. Pay right.",
        features: ["Purchase orders", "Vendor management", "Purchase approvals", "Purchase tracking", "Outstanding management"],
        before: "Orders go out on a phone call.",
        after: "Every order is approved and on record.",
      },
      {
        id: "service-sales",
        icon: "receipt",
        model: 5,
        title: "Sales & Billing",
        line: "Quote to invoice without retyping.",
        features: ["Quotations", "Sales orders", "Challans and invoices", "Customer management", "Sales reports", "Sales workflow automation"],
        before: "The same order is typed again and again.",
        after: "A quotation turns into the invoice.",
      },
      {
        id: "service-transport",
        icon: "truck",
        model: 7,
        title: "Transport & Logistics",
        line: "Every vehicle, trip and expense.",
        features: ["Vehicles and drivers", "Dispatch tracking", "Fuel and trip expenses", "Delivery status", "Trip management", "Transport reports"],
        before: "You call the driver to find the truck.",
        after: "Trips and fuel are on one screen.",
      },
    ],
  },
  {
    name: "Automation",
    items: [
      {
        id: "service-automation",
        icon: "workflow",
        model: 8,
        title: "Business Process Automation",
        line: "Approvals, reminders and reports that move on their own.",
        features: ["Approval flows", "Business-specific workflows", "Automated notifications", "Scheduled reports", "Low-stock triggers"],
        before: "Work waits until somebody remembers.",
        after: "The system reminds, approves and reports.",
      },
      {
        id: "service-integration",
        icon: "network",
        model: 2,
        title: "System Integration",
        line: "Your sheets, software and apps sharing one set of data.",
        features: ["Excel and Google Sheets", "Existing software", "Databases and APIs", "WhatsApp and email"],
        before: "One order is typed in three places.",
        after: "Entered once, every department has it.",
      },
      {
        id: "service-whatsapp",
        icon: "message-circle",
        model: 9,
        title: "WhatsApp Integration",
        line: "Updates where people read them.",
        features: ["Order and invoice messages", "Payment reminders", "Task and follow-up alerts", "Daily report sharing", "Customer and vendor notifications"],
        before: "Updates are typed one by one.",
        after: "Messages go out when work moves.",
      },
      {
        id: "service-email",
        icon: "mail",
        model: 10,
        title: "Email Integration",
        line: "The right mail, on time.",
        features: ["Quotation and invoice emails", "Purchase orders to vendors", "Scheduled report emails", "Approval notifications", "Payment and due reminders"],
        before: "Someone has to remember to send it.",
        after: "It is sent on time, with the file.",
      },
    ],
  },
  {
    name: "Build & support",
    items: [
      {
        id: "service-software",
        icon: "layers",
        model: 1,
        title: "Custom Software Development",
        line: "Software shaped to your process, so your team does not have to change how it works.",
        features: ["Built around your workflow", "Role-based access", "Web and mobile screens", "Custom modules and reports"],
        before: "Ready-made software fits half the job.",
        after: "One system follows your whole process.",
      },
      {
        id: "service-dashboards",
        icon: "chart-column",
        model: 5,
        title: "Dashboard Development",
        line: "The numbers you ask for every day, live on one screen.",
        features: ["Sales, stock and cash", "Gaps and losses", "Department-wise view", "Works on your phone"],
        before: "You call four people to know the day.",
        after: "You open one dashboard and know.",
      },
      {
        id: "service-support",
        icon: "headphones",
        model: 9,
        title: "Ongoing Support",
        line: "Help, fixes and new features after the system goes live.",
        features: ["Staff training", "Fixes and updates", "New reports", "Changes as you grow"],
        before: "The developer disappears after delivery.",
        after: "The people who built it look after it.",
      },
    ],
  },
];

export const SERVICES = SERVICE_GROUPS.flatMap((g) => g.items);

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
  { icon: "mouse-pointer-click", title: "Easy to use", desc: "Clear screens your team can follow." },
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
    useCase: "A manufacturer sees each order, its stock and its dispatch on one screen.",
    service: "ERP & Business Management",
  },
  {
    id: "hrms",
    icon: "users",
    label: "HR & Payroll",
    name: "HR & Payroll Management",
    title: "Close payroll without spreadsheets.",
    useCase: "Attendance flows into salaries, and payslips go out by email.",
    service: "HR & Payroll Management",
  },
  {
    id: "crm",
    icon: "handshake",
    label: "CRM & Leads",
    name: "CRM & Lead Management",
    title: "Never lose a lead again.",
    useCase: "Your sales team starts each day with a list of who to call.",
    service: "CRM & Customer Management",
  },
  {
    id: "trade",
    icon: "receipt",
    label: "Purchase & Sales",
    name: "Purchase & Sales Management",
    title: "From quotation to payment, on record.",
    useCase: "Owners approve a purchase from anywhere and see who still owes money.",
    service: "Sales & Billing",
  },
  {
    id: "transport",
    icon: "truck",
    label: "Transport",
    name: "Transport Management",
    title: "Know where every vehicle is.",
    useCase: "Dispatch sees a late trip early enough to tell the customer.",
    service: "Transport & Logistics",
  },
  {
    id: "automation",
    icon: "workflow",
    label: "Automation",
    name: "Business Automation",
    title: "Let routine work run itself.",
    useCase: "A confirmed order reserves stock, creates the invoice and informs the customer.",
    service: "Business Process Automation",
  },
  {
    id: "custom",
    icon: "layers",
    label: "Custom Software",
    name: "Custom Software Development",
    title: "Software shaped to your process.",
    useCase: "Job cards, quality checks and machine status, set up the way your floor runs.",
    service: "Custom Software Development",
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
