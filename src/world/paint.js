/*
 * Draws the product interfaces shown on the 3D screens and, without WebGL, in
 * the page itself. Everything is painted to a canvas, so screens stay sharp
 * without image files. All figures are sample data.
 */
const FONT = '"Host Grotesk Variable", Arial, sans-serif';

const LIGHT = {
  bg: "#f5f8ff", side: "#ffffff", sideText: "#64748b", sideIcon: "#c3d3ee", sideBox: "#eef4ff",
  panel: "#ffffff", line: "#e2eaf5", soft: "#e6eefb", column: "#edf3fd",
  ink: "#111827", mut: "#64748b", blue: "#2563eb", sky: "#0284c7", steel: "#8b5cf6", good: "#059669", warn: "#c2680c",
  bar: "#bfd6fb", cell: "#93b8f8", off: "#c3d0e4", dot: "#dbe5f5", wire: "#93b4f0",
  map: "#e8f0fb", road: "#ffffff", park: "#d5ecdf", water: "#d3e6fb", okBg: "#e7f7f0", chipLine: "#d3e0f3",
};
const DARK = {
  bg: "#0a1428", side: "#0d1a33", sideText: "#9fb0cf", sideIcon: "#33497a", sideBox: "#152647",
  panel: "#111f3d", line: "#22365f", soft: "#1d2f55", column: "#0d1a35",
  ink: "#f1f5f9", mut: "#9fb0cf", blue: "#3b7bf6", sky: "#38bdf8", steel: "#a78bfa", good: "#34d399", warn: "#fbbf24",
  bar: "#2c4a86", cell: "#2b57ab", off: "#3a5080", dot: "#20335c", wire: "#4a6db5",
  map: "#0d1a35", road: "#22365f", park: "#133a35", water: "#13305a", okBg: "#10322f", chipLine: "#2b4274",
};
// The palette in use. Painting is synchronous, so it is set once per picture.
let C = LIGHT;

/** Drawn at w x h units; `k` sets the real pixel size. */
function painter(w, h, k = 1) {
  const canvas = document.createElement("canvas");
  canvas.width = w * k;
  canvas.height = h * k;
  const g = canvas.getContext("2d");
  g.scale(k, k);
  const p = {
    canvas, g,
    box(x, y, bw, bh, r, fill, stroke) {
      g.beginPath();
      g.roundRect(x, y, bw, bh, r);
      if (fill) { g.fillStyle = fill; g.fill(); }
      if (stroke) { g.strokeStyle = stroke; g.lineWidth = 1.5; g.stroke(); }
    },
    text(s, x, y, size = 22, color = C.ink, weight = 400, align = "left") {
      g.font = `${weight} ${size}px ${FONT}`;
      g.fillStyle = color;
      g.textAlign = align;
      g.fillText(s, x, y);
    },
    fade(x, y, x2, y2, ...stops) {
      const gr = g.createLinearGradient(x, y, x2, y2);
      stops.forEach((s, i) => gr.addColorStop(i / (stops.length - 1), s));
      return gr;
    },
    area(x, y, bw, bh, vals, color) {
      const pt = (i) => [x + (bw * i) / (vals.length - 1), y + bh - vals[i] * bh];
      const trace = () => {
        g.beginPath();
        g.moveTo(...pt(0));
        for (let i = 1; i < vals.length; i++) {
          const [ax, ay] = pt(i - 1);
          const [bx, by] = pt(i);
          g.bezierCurveTo((ax + bx) / 2, ay, (ax + bx) / 2, by, bx, by);
        }
      };
      trace();
      g.lineTo(x + bw, y + bh);
      g.lineTo(x, y + bh);
      g.fillStyle = p.fade(0, y, 0, y + bh, `${color}38`, `${color}00`);
      g.fill();
      trace();
      g.strokeStyle = color;
      g.lineWidth = 4;
      g.stroke();
      const [ex, ey] = pt(vals.length - 1);
      g.beginPath();
      g.arc(ex, ey, 8, 0, 7);
      g.fillStyle = color;
      g.fill();
    },
    bars(x, y, bw, bh, vals, hot = vals.length - 1) {
      const step = bw / vals.length;
      vals.forEach((v, i) =>
        p.box(x + i * step + step * 0.18, y + bh - v * bh, step * 0.64, v * bh, [7, 7, 0, 0],
          i === hot ? C.blue : C.bar));
    },
    ring(x, y, r, width, parts) {
      let a = -Math.PI / 2;
      g.lineWidth = width;
      g.lineCap = "butt";
      parts.forEach(([v, color]) => {
        g.beginPath();
        g.arc(x, y, r, a + 0.04, a + v * Math.PI * 2 - 0.04);
        g.strokeStyle = color;
        g.stroke();
        a += v * Math.PI * 2;
      });
    },
    meter(x, y, bw, v, color = C.blue) {
      p.box(x, y, bw, 9, 5, C.soft);
      p.box(x, y, bw * v, 9, 5, color);
    },
    pill(s, x, y, color) {
      g.font = `500 18px ${FONT}`;
      const w2 = g.measureText(s).width + 26;
      p.box(x - w2, y - 21, w2, 31, 16, `${color}1c`);
      p.text(s, x - w2 / 2, y, 18, color, 500, "center");
    },
  };
  return p;
}

const [W, H] = [1600, 1000];

/** Window chrome shared by every screen: sidebar, search and profile. */
function frame(name, nav, active) {
  const p = painter(W, H, 0.8);
  p.box(0, 0, W, H, 0, C.bg);
  p.box(0, 0, 250, H, 0, C.side);
  p.box(249, 0, 1.5, H, 0, C.line);
  const { g } = p;
  g.lineWidth = 11;
  g.lineJoin = "round";
  g.strokeStyle = C.blue;
  g.beginPath(); g.moveTo(40, 78); g.lineTo(40, 42); g.lineTo(72, 78); g.lineTo(72, 42); g.stroke();
  p.text("NEXORA", 94, 69, 25, C.ink, 600);
  nav.forEach((n, i) => {
    const y = 158 + i * 60;
    if (i === active) p.box(20, y - 35, 210, 50, 10, C.blue);
    p.box(40, y - 19, 18, 18, 5, i === active ? "#ffffff" : C.sideIcon);
    p.text(n, 74, y - 3, 22, i === active ? "#fff" : C.sideText, i === active ? 500 : 400);
  });
  p.box(20, H - 92, 210, 66, 12, C.sideBox);
  p.box(34, H - 78, 38, 38, 19, C.steel);
  p.text("Owner view", 84, H - 52, 20, C.ink, 500);
  p.text(name, 290, 74, 38, C.ink, 500);
  p.box(1010, 34, 330, 54, 27, C.panel, C.line);
  p.text("Search records", 1046, 69, 20, C.mut);
  p.box(1362, 34, 54, 54, 27, C.panel, C.line);
  p.box(1432, 34, 54, 54, 27, C.panel, C.line);
  p.box(1502, 34, 54, 54, 27, C.blue);
  return p;
}

function kpi(p, x, y, w, label, value, delta, color = C.good) {
  p.box(x, y, w, 144, 18, C.panel, C.line);
  p.text(label, x + 26, y + 44, 21, C.mut);
  p.text(value, x + 26, y + 102, 42, C.ink, 500);
  p.pill(delta, x + w - 22, y + 48, color);
}
function panel(p, x, y, w, h, title, note) {
  p.box(x, y, w, h, 18, C.panel, C.line);
  p.text(title, x + 28, y + 48, 25, C.ink, 500);
  if (note) p.text(note, x + w - 28, y + 47, 19, C.mut, 400, "right");
}
function rows(p, x, y, w, data, gap = 58) {
  data.forEach((r, i) => {
    const yy = y + i * gap;
    if (i) p.box(x, yy - 37, w, 1.5, 0, C.line);
    p.text(r[0], x, yy, 21, C.ink, 500);
    if (r[1]) p.text(r[1], x + w * 0.47, yy, 20, C.mut);
    p.pill(r[2], x + w, yy, r[3]);
  });
}

const PAINT = {
  erp() {
    const p = frame("Business overview", ["Overview", "Sales", "Purchase", "Inventory", "Dispatch", "Accounts", "Reports"], 0);
    kpi(p, 290, 126, 300, "Revenue", "₹12.48L", "+12%");
    kpi(p, 612, 126, 300, "Orders", "326", "+8%");
    kpi(p, 934, 126, 300, "Stock value", "₹38.2L", "82%", C.sky);
    kpi(p, 1256, 126, 300, "Pending", "14", "Today", C.warn);
    panel(p, 290, 294, 826, 380, "Revenue", "Last 9 months");
    [0, 1, 2, 3].forEach((i) => p.box(318, 390 + i * 74, 770, 1.5, 0, C.line));
    p.area(318, 372, 770, 270, [0.18, 0.3, 0.26, 0.48, 0.42, 0.62, 0.55, 0.78, 0.94], C.sky);
    panel(p, 1138, 294, 418, 380, "Stock health");
    p.ring(1347, 482, 88, 32, [[0.72, C.blue], [0.18, C.steel], [0.1, C.warn]]);
    p.text("82%", 1347, 496, 42, C.ink, 500, "center");
    p.text("In stock   Reserved   Low", 1347, 640, 19, C.mut, 400, "center");
    panel(p, 290, 696, 640, 278, "Orders today");
    rows(p, 318, 794, 584, [["SO-2041", "Dealer 07", "Packed", C.good], ["SO-2042", "Dealer 12", "In progress", C.sky], ["SO-2043", "Dealer 03", "Approval", C.warn]]);
    panel(p, 952, 696, 604, 278, "Department load");
    [["Production", 0.84], ["Dispatch", 0.62], ["Accounts", 0.41]].forEach(([n, v], i) => {
      p.text(n, 980, 792 + i * 60, 21, C.ink);
      p.meter(1140, 780 + i * 60, 380, v, i ? C.blue : C.steel);
    });
    return p.canvas;
  },
  crm() {
    const p = frame("Leads and customers", ["Leads", "Customers", "Follow-ups", "Quotations", "Payments", "Reports"], 0);
    kpi(p, 290, 126, 408, "Open enquiries", "48", "+9");
    kpi(p, 720, 126, 408, "Quotations out", "₹21.6L", "17", C.sky);
    kpi(p, 1150, 126, 406, "Follow-ups due", "6", "Today", C.warn);
    const cols = [
      ["New", C.sky, [["Shree Traders", "₹1.8L"], ["Metro Retail", "₹90K"], ["Apex Build", "₹3.2L"]]],
      ["Quoted", C.steel, [["Orbit Foods", "₹2.4L"], ["City Motors", "₹1.1L"]]],
      ["Negotiation", C.warn, [["Unity Steel", "₹5.6L"], ["Prime Agro", "₹2.0L"], ["Nova Pharma", "₹1.4L"]]],
      ["Won", C.good, [["Delta Pack", "₹4.1L"], ["Zen Textiles", "₹2.7L"]]],
    ];
    cols.forEach(([n, color, cards], c) => {
      const x = 290 + c * 319;
      p.box(x, 294, 309, 680, 18, C.column, C.line);
      p.box(x, 294, 309, 5, 3, color);
      p.text(n, x + 24, 344, 24, C.ink, 500);
      p.text(String(cards.length), x + 285, 344, 21, C.mut, 400, "right");
      cards.forEach(([who, amt], i) => {
        const y = 372 + i * 194;
        p.box(x + 14, y, 281, 176, 14, C.panel, C.line);
        p.box(x + 32, y + 20, 40, 40, 20, color);
        p.text(who[0], x + 52, y + 48, 21, "#fff", 600, "center");
        p.text(who, x + 84, y + 48, 21, C.ink, 500);
        p.text(amt, x + 32, y + 108, 30, C.ink, 500);
        p.meter(x + 32, y + 138, 245, 0.35 + ((c * 3 + i * 2) % 6) / 10, color);
      });
    });
    return p.canvas;
  },
  hrms() {
    const p = frame("People", ["Overview", "Attendance", "Leave", "Payroll", "Performance", "Documents"], 1);
    kpi(p, 290, 126, 408, "Present today", "82 / 89", "92%");
    kpi(p, 720, 126, 408, "Payroll this month", "₹18.9L", "Ready");
    kpi(p, 1150, 126, 406, "Leave requests", "3", "Review", C.warn);
    panel(p, 290, 294, 800, 680, "Attendance", "This month");
    const names = ["Production", "Dispatch", "Accounts", "Sales", "Warehouse", "Admin", "Service", "Quality"];
    names.forEach((n, r) => {
      const y = 372 + r * 71;
      p.text(n, 318, y + 33, 20, C.mut);
      for (let d = 0; d < 13; d++) {
        const v = (d * 7 + r * 5) % 17;
        p.box(456 + d * 47, y, 39, 50, 9, d % 7 === 6 ? C.soft : v === 0 ? C.warn : v < 5 ? C.cell : v < 12 ? C.blue : C.sky);
      }
    });
    panel(p, 1112, 294, 444, 326, "Salary split");
    p.ring(1236, 474, 76, 28, [[0.64, C.blue], [0.22, C.steel], [0.14, C.good]]);
    [["Basic", C.blue], ["Allowance", C.steel], ["Overtime", C.good]].forEach(([n, color], i) => {
      p.box(1358, 414 + i * 50, 16, 16, 5, color);
      p.text(n, 1386, 430 + i * 50, 21, C.ink);
    });
    panel(p, 1112, 642, 444, 332, "Payslips");
    rows(p, 1140, 742, 388, [["Production", "", "Sent", C.good], ["Dispatch", "", "Sent", C.good], ["Sales", "", "In review", C.sky], ["Warehouse", "", "2 to check", C.warn]], 60);
    return p.canvas;
  },
  trade() {
    const p = frame("Purchase and sales", ["Quotations", "Sales orders", "Invoices", "Purchase", "Vendors", "Payments", "Reports"], 2);
    kpi(p, 290, 126, 300, "Invoiced", "₹12.48L", "+12%");
    kpi(p, 612, 126, 300, "Purchases", "₹7.15L", "23");
    kpi(p, 934, 126, 300, "To collect", "₹6.2L", "11 parties", C.warn);
    kpi(p, 1256, 126, 300, "To approve", "4", "Today", C.sky);
    panel(p, 290, 294, 826, 680, "Invoices", "This week");
    ["Invoice", "Customer", "Amount"].forEach((h, i) => p.text(h, [318, 500, 770][i], 392, 19, C.mut));
    p.text("Status", 1088, 392, 19, C.mut, 400, "right");
    [["INV-2041", "Shree Traders", "₹1,80,000", "Paid", C.good], ["INV-2040", "Prime Agro", "₹2,04,500", "Sent", C.sky], ["INV-2039", "Metro Retail", "₹90,000", "Paid", C.good], ["INV-2038", "Unity Steel", "₹5,60,000", "Due 3 days", C.warn], ["INV-2037", "Zen Textiles", "₹2,70,000", "Paid", C.good], ["INV-2036", "Orbit Foods", "₹1,12,000", "Paid", C.good], ["INV-2035", "Delta Pack", "₹4,10,000", "Sent", C.sky]].forEach(([no, who, amt, st, color], i) => {
      const y = 456 + i * 74;
      p.box(318, y - 46, 770, 1.5, 0, C.line);
      p.text(no, 318, y, 21, C.blue, 500);
      p.text(who, 500, y, 21, C.ink);
      p.text(amt, 770, y, 21, C.ink, 500);
      p.pill(st, 1088, y, color);
    });
    panel(p, 1138, 294, 418, 320, "Sales against purchase");
    p.bars(1160, 370, 374, 216, [0.6, 0.38, 0.72, 0.44, 0.66, 0.5, 0.96, 0.55], 6);
    panel(p, 1138, 636, 418, 338, "Waiting for approval");
    rows(p, 1166, 738, 362, [["PO-1187", "₹3.4L", "Review", C.warn], ["PO-1186", "₹82K", "Review", C.warn], ["PO-1185", "₹1.9L", "Approved", C.good], ["PO-1184", "₹46K", "Approved", C.good]], 60);
    return p.canvas;
  },
  transport() {
    const p = frame("Transport", ["Live trips", "Vehicles", "Drivers", "Expenses", "Deliveries", "Reports"], 0);
    kpi(p, 290, 126, 300, "On the road", "18 / 24", "75%", C.sky);
    kpi(p, 612, 126, 300, "Trips today", "42", "+6");
    kpi(p, 934, 126, 300, "Fuel this week", "₹1.86L", "-4%");
    kpi(p, 1256, 126, 300, "Delayed", "2", "Check", C.warn);
    panel(p, 290, 294, 760, 680, "Live map");
    const { g } = p;
    g.save();
    g.beginPath(); g.roundRect(312, 366, 716, 586, 12); g.clip();
    p.box(312, 366, 716, 586, 0, C.map);
    g.strokeStyle = C.road;
    for (const [w, d] of [[16, "M300 520 L700 470 L1040 560"], [16, "M480 360 L520 640 L460 960"], [16, "M800 360 L760 620 L880 960"], [9, "M300 760 L620 700 L1040 780"], [9, "M640 360 L660 960"], [9, "M300 420 L1040 400"], [9, "M300 880 L1040 890"]]) {
      g.lineWidth = w;
      g.stroke(new Path2D(d));
    }
    p.box(842, 640, 170, 110, 12, C.park);
    p.box(336, 566, 128, 150, 12, C.water);
    g.strokeStyle = C.blue;
    g.lineWidth = 7;
    g.lineJoin = "round";
    g.stroke(new Path2D("M392 508 L516 492 L520 640 L494 730 L620 700 L770 726 L880 750"));
    [[392, 508, C.blue], [620, 700, C.blue], [760, 620, C.good], [900, 520, C.good], [470, 880, C.warn]].forEach(([x, y, color]) => {
      g.beginPath(); g.arc(x, y, 17, 0, 7); g.fillStyle = "#fff"; g.fill();
      g.beginPath(); g.arc(x, y, 11, 0, 7); g.fillStyle = color; g.fill();
    });
    g.restore();
    panel(p, 1072, 294, 484, 680, "Trips", "Now");
    [["GJ 05 2217", "Surat to Vapi", 0.72, "On time", C.good], ["GJ 01 8840", "Ahmedabad to Rajkot", 0.45, "On time", C.good], ["MH 04 1196", "Thane to Pune", 0.88, "Arriving", C.sky], ["GJ 06 3051", "Vadodara to Indore", 0.3, "Late 40 min", C.warn]].forEach(([no, way, v, st, color], i) => {
      const y = 408 + i * 144;
      if (i) p.box(1100, y - 52, 428, 1.5, 0, C.line);
      p.text(no, 1100, y, 22, C.ink, 500);
      p.pill(st, 1528, y, color);
      p.text(way, 1100, y + 34, 20, C.mut);
      p.meter(1100, y + 56, 428, v, color === C.warn ? C.warn : C.blue);
    });
    return p.canvas;
  },
  custom() {
    const p = frame("Production floor", ["Job cards", "Machines", "Quality", "Checklists", "Approvals", "Add module"], 0);
    kpi(p, 290, 126, 408, "Jobs running", "27", "+5");
    kpi(p, 720, 126, 408, "Passed quality", "98.2%", "Today");
    kpi(p, 1150, 126, 406, "Machine downtime", "42 min", "M-07", C.warn);
    panel(p, 290, 294, 838, 680, "Job cards", "Built for your process");
    const stages = ["Cutting", "Assembly", "Finishing", "Dispatch"];
    stages.forEach((n, i) => p.text(n, 540 + i * 146, 394, 19, C.mut, 400, "center"));
    [["JC-318", "Panel frames", 3], ["JC-319", "Control boxes", 2], ["JC-320", "Brackets", 2], ["JC-321", "Mounting kits", 1], ["JC-322", "Door sets", 4], ["JC-323", "Cable trays", 1]].forEach(([no, what, done], r) => {
      const y = 458 + r * 88;
      p.box(318, y - 48, 782, 1.5, 0, C.line);
      p.text(no, 318, y - 4, 21, C.ink, 500);
      p.text(what, 318, y + 24, 19, C.mut);
      p.box(540, y - 1, 438, 6, 3, C.soft);
      p.box(540, y - 1, 146 * (done - 1), 6, 3, C.blue);
      stages.forEach((_, i) => p.box(527 + i * 146, y - 11, 26, 26, 13, i < done ? C.blue : C.panel, i < done ? C.blue : C.off));
    });
    panel(p, 1150, 294, 406, 390, "Machines");
    Array.from({ length: 12 }, (_, i) => {
      const [x, y] = [1178 + (i % 4) * 90, 372 + Math.floor(i / 4) * 98];
      const color = i === 6 ? C.warn : i === 10 ? C.steel : C.good;
      p.box(x, y, 78, 84, 12, `${color}1c`);
      p.text(`M-${String(i + 1).padStart(2, "0")}`, x + 39, y + 40, 19, C.ink, 500, "center");
      p.box(x + 27, y + 56, 24, 8, 4, color);
    });
    panel(p, 1150, 706, 406, 268, "Shift checklist");
    [["Safety check", 1], ["Material issued", 1], ["First piece approved", 0]].forEach(([n, ok], i) => {
      const y = 800 + i * 56;
      p.box(1178, y - 22, 28, 28, 8, ok ? C.good : C.panel, ok ? C.good : C.off);
      p.text(n, 1224, y, 21, ok ? C.ink : C.mut);
    });
    return p.canvas;
  },
  automation() {
    const p = frame("Workflows", ["All flows", "Approvals", "Reminders", "WhatsApp", "Email", "Run history"], 0);
    panel(p, 290, 126, 1266, 520, "Order to payment", "Active");
    const { g } = p;
    for (let x = 320; x < 1540; x += 34) for (let y = 196; y < 630; y += 34) p.box(x, y, 2.5, 2.5, 1, C.dot);
    const nodes = [
      [330, 330, "Order confirmed", C.sky], [640, 226, "Reserve stock", C.blue], [640, 450, "Create invoice", C.steel],
      [950, 338, "Notify customer", C.good], [1262, 226, "Assign dispatch", C.blue], [1262, 450, "Payment reminder", C.warn],
    ];
    [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5]].forEach(([a, b]) => {
      const [x1, y1] = [nodes[a][0] + 250, nodes[a][1] + 46];
      const [x2, y2] = [nodes[b][0], nodes[b][1] + 46];
      g.beginPath();
      g.moveTo(x1, y1);
      g.bezierCurveTo((x1 + x2) / 2, y1, (x1 + x2) / 2, y2, x2, y2);
      g.strokeStyle = C.wire;
      g.lineWidth = 4;
      g.stroke();
    });
    nodes.forEach(([x, y, n, color]) => {
      p.box(x, y, 256, 92, 16, C.panel, color);
      p.box(x + 18, y + 27, 38, 38, 11, color);
      p.text(n, x + 70, y + 54, 20, C.ink, 500);
    });
    panel(p, 290, 668, 620, 306, "Runs this week");
    p.bars(312, 742, 576, 206, [0.42, 0.58, 0.5, 0.74, 0.66, 0.9, 0.78], 5);
    panel(p, 932, 668, 624, 306, "Latest runs");
    rows(p, 960, 766, 568, [["Invoice sent", "10:42", "Done", C.good], ["Low stock alert", "10:15", "Done", C.good], ["Purchase approval", "09:58", "Waiting", C.warn]], 62);
    return p.canvas;
  },
};

const CHIPS = {
  revenue(p) {
    p.text("Revenue this month", 34, 58, 25, C.mut);
    p.text("₹12,48,000", 34, 122, 54, C.ink, 500);
    p.area(34, 160, 492, 130, [0.2, 0.35, 0.28, 0.55, 0.5, 0.72, 0.95], C.sky);
  },
  orders(p) {
    p.text("Orders", 34, 58, 25, C.mut);
    p.text("326", 34, 122, 54, C.ink, 500);
    p.bars(210, 60, 320, 230, [0.4, 0.58, 0.46, 0.72, 0.65, 0.96]);
  },
  stock(p) {
    p.ring(140, 166, 82, 30, [[0.72, C.blue], [0.18, C.steel], [0.1, C.warn]]);
    p.text("82%", 140, 180, 40, C.ink, 500, "center");
    p.text("Stock health", 268, 128, 27, C.ink, 500);
    p.text("14 items low", 268, 172, 25, C.warn);
    p.meter(268, 206, 240, 0.82, C.sky);
  },
  message(p) {
    p.box(34, 40, 66, 66, 20, "#1fa866");
    p.box(50, 58, 34, 24, 9, "#fff");
    p.text("WhatsApp", 122, 68, 26, C.ink, 500);
    p.text("Just now", 122, 100, 22, C.mut);
    p.box(34, 136, 492, 144, 16, C.okBg);
    p.text("Invoice INV-2041 is ready.", 62, 194, 28, C.ink, 500);
    p.text("Sent to customer", 62, 240, 24, C.good);
  },
  payslip(p) {
    p.text("August payroll", 34, 62, 28, C.ink, 500);
    p.text("89 payslips ready", 34, 104, 24, C.mut);
    p.text("₹18,90,000", 34, 184, 48, C.ink, 500);
    p.meter(34, 222, 492, 1, C.good);
    p.text("Sent by email", 34, 272, 24, C.good, 500);
  },
  followup(p) {
    p.text("Follow up today", 34, 62, 28, C.ink, 500);
    [["Unity Steel", "11:00"], ["Prime Agro", "14:30"], ["Metro Retail", "16:00"]].forEach(([n, t], i) => {
      p.box(34, 98 + i * 64, 492, 1.5, 0, C.line);
      p.text(n, 34, 140 + i * 64, 25, C.ink);
      p.text(t, 526, 140 + i * 64, 24, C.blue, 500, "right");
    });
  },
  trip(p) {
    p.text("GJ 05 2217", 34, 62, 28, C.ink, 500);
    p.text("Surat to Vapi, 14 drops", 34, 104, 24, C.mut);
    p.text("10 delivered", 34, 184, 48, C.ink, 500);
    p.meter(34, 222, 492, 0.72, C.blue);
    p.text("On time", 34, 272, 24, C.good, 500);
  },
  approve(p) {
    p.text("Purchase approval", 34, 62, 28, C.ink, 500);
    p.text("PO-1187, raw material", 34, 104, 24, C.mut);
    p.text("₹3,40,000", 34, 180, 48, C.ink, 500);
    p.box(34, 218, 234, 70, 14, C.blue);
    p.text("Approve", 151, 263, 26, "#fff", 500, "center");
    p.box(288, 218, 234, 70, 14, null, C.line);
    p.text("Hold", 405, 263, 26, C.mut, 500, "center");
  },
};

/** Paints one product screen (1600 x 1000 units) and returns its canvas. */
export function paintScreen(id, dark) {
  C = dark ? DARK : LIGHT;
  return PAINT[id]();
}

/** Paints one small notification card (560 x 320 units). */
export function paintChip(id, dark) {
  C = dark ? DARK : LIGHT;
  const p = painter(560, 320);
  p.box(1, 1, 558, 318, 26, C.panel, C.chipLine);
  CHIPS[id](p);
  return p.canvas;
}
