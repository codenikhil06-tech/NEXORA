import { useRef } from "react";
import {
  Boxes,
  Cog,
  LayoutDashboard,
  ShoppingCart,
  TrendingUp,
  Truck,
  Users,
} from "lucide-react";
import Button from "./ui/Button";
import { SERVICES, SOLUTIONS } from "../data";
import { gsap, ScrollTrigger, useGSAP } from "../lib/motion";

const PRODUCT_ICONS = {
  erp: Boxes,
  hrms: Users,
  crm: TrendingUp,
  trade: ShoppingCart,
  transport: Truck,
  automation: Cog,
  custom: LayoutDashboard,
};

const PREVIEWS = {
  erp: [
    {
      title: "Live Stock & Godown",
      badge: "3 Warehouses",
      rows: [
        { k: "Steel Rods 12mm", v: "1,420 units", s: "In Stock", ok: true },
        { k: "Copper Coil 4mm", v: "18 units", s: "Low Stock", ok: false },
        { k: "Packing Cartons", v: "860 units", s: "In Stock", ok: true },
      ],
    },
    {
      title: "Orders & Dispatch",
      badge: "Today",
      rows: [
        { k: "SO-2041 · Apex Traders", v: "₹1,42,000", s: "Dispatched", ok: true },
        { k: "SO-2042 · Metro Mart", v: "₹84,500", s: "Packed", ok: true },
        { k: "SO-2043 · Star Build", v: "₹2,10,000", s: "Pending", ok: false },
      ],
    },
    {
      title: "Automated Accounts",
      badge: "Real-time",
      metric: "₹38.2L",
      sub: "Stock value synced across all branches",
      bars: [42, 65, 54, 78, 88, 96],
    },
  ],
  hrms: [
    {
      title: "Daily Attendance",
      badge: "82 / 89 Present",
      rows: [
        { k: "Amit Sharma", v: "09:02 AM", s: "On Time", ok: true },
        { k: "Rohit Verma", v: "09:18 AM", s: "Late", ok: false },
        { k: "Neha Gupta", v: "08:55 AM", s: "On Time", ok: true },
      ],
    },
    {
      title: "Payroll Auto-Sync",
      badge: "1-Click",
      rows: [
        { k: "Basic + HRA", v: "₹14,20,000", s: "Calculated", ok: true },
        { k: "Overtime & Bonus", v: "₹1,18,500", s: "Approved", ok: true },
        { k: "PF / Deductions", v: "₹94,200", s: "Synced", ok: true },
      ],
    },
    {
      title: "Team Performance",
      badge: "This Month",
      metric: "94%",
      sub: "Attendance & task completion rate",
      bars: [60, 72, 68, 85, 90, 94],
    },
  ],
  crm: [
    {
      title: "Multi-Source Leads",
      badge: "Auto-Captured",
      rows: [
        { k: "IndiaMART", v: "₹4.2L", s: "Assigned", ok: true },
        { k: "WhatsApp Bot", v: "₹1.8L", s: "Qualified", ok: true },
        { k: "Website Form", v: "₹3.1L", s: "Follow-up", ok: true },
      ],
    },
    {
      title: "Follow-up Pipeline",
      badge: "This Week",
      rows: [
        { k: "Quotation Sent", v: "14 Deals", s: "Active", ok: true },
        { k: "Negotiation", v: "6 Deals", s: "Hot", ok: true },
        { k: "Overdue", v: "0 Deals", s: "On Track", ok: true },
      ],
    },
    {
      title: "Conversion Rate",
      badge: "This Month",
      metric: "34.6%",
      sub: "Enquiries that became orders",
      bars: [35, 48, 52, 67, 79, 92],
    },
  ],
  trade: [
    {
      title: "Purchase Orders",
      badge: "Vendor Sync",
      rows: [
        { k: "PO-881 · Steel Corp", v: "₹6,40,000", s: "Approved", ok: true },
        { k: "PO-882 · PackWell", v: "₹92,000", s: "Received", ok: true },
        { k: "PO-883 · Global Chem", v: "₹2,15,000", s: "In Transit", ok: true },
      ],
    },
    {
      title: "Sales & Billing",
      badge: "GST Ready",
      rows: [
        { k: "INV-4091", v: "₹1,85,000", s: "Paid", ok: true },
        { k: "INV-4092", v: "₹74,200", s: "Sent", ok: true },
        { k: "INV-4093", v: "₹3,10,000", s: "Due 3d", ok: false },
      ],
    },
    {
      title: "Monthly Margin",
      badge: "Live P&L",
      metric: "₹12.4L",
      sub: "Purchase, sales & outstanding reconciled",
      bars: [50, 58, 70, 64, 82, 95],
    },
  ],
  transport: [
    {
      title: "Fleet & Trips",
      badge: "18 Active",
      rows: [
        { k: "MH-12-AB-4410", v: "Pune → Surat", s: "On Route", ok: true },
        { k: "GJ-05-CD-9012", v: "Nashik → Vapi", s: "Delivered", ok: true },
        { k: "DL-01-EF-2209", v: "Jaipur → Delhi", s: "Loading", ok: true },
      ],
    },
    {
      title: "Trip Expenses",
      badge: "Verified",
      rows: [
        { k: "Diesel & Fuel", v: "₹48,200", s: "Logged", ok: true },
        { k: "Toll & Fastag", v: "₹9,450", s: "Synced", ok: true },
        { k: "Driver Allowance", v: "₹16,000", s: "Approved", ok: true },
      ],
    },
    {
      title: "On-Time Delivery",
      badge: "Fleet KPI",
      metric: "96.8%",
      sub: "Live trip status & POD tracking",
      bars: [70, 76, 82, 88, 91, 97],
    },
  ],
  automation: [
    {
      title: "WhatsApp Triggers",
      badge: "Instant",
      rows: [
        { k: "Order Confirmation", v: "Auto-Sent", s: "Delivered", ok: true },
        { k: "Payment Reminder", v: "Scheduled", s: "Active", ok: true },
        { k: "Daily Owner Report", v: "08:00 PM", s: "Automated", ok: true },
      ],
    },
    {
      title: "Email & Approvals",
      badge: "By Rule",
      rows: [
        { k: "PO to Vendor", v: "PDF + Mail", s: "Sent", ok: true },
        { k: "Leave Request", v: "1-Click", s: "Approved", ok: true },
        { k: "Low Stock Alert", v: "Threshold", s: "Active", ok: true },
      ],
    },
    {
      title: "Runs This Week",
      badge: "Automatic",
      metric: "214",
      sub: "Messages, approvals and reports sent",
      bars: [40, 55, 68, 75, 89, 98],
    },
  ],
  custom: [
    {
      title: "Custom Modules",
      badge: "Tailored",
      rows: [
        { k: "Role Permissions", v: "12 Roles", s: "Secured", ok: true },
        { k: "Custom Fields", v: "Unlimited", s: "Active", ok: true },
        { k: "Audit Logs", v: "100%", s: "Tracked", ok: true },
      ],
    },
    {
      title: "API & Integrations",
      badge: "Connected",
      rows: [
        { k: "Tally / Accounting", v: "2-Way Sync", s: "Live", ok: true },
        { k: "Payment Gateway", v: "Webhook", s: "Active", ok: true },
        { k: "Barcode / QR", v: "Scanner", s: "Ready", ok: true },
      ],
    },
    {
      title: "Jobs Completed",
      badge: "This Month",
      metric: "148",
      sub: "Built for your exact business workflow",
      bars: [85, 88, 92, 95, 98, 99],
    },
  ],
};

/** A small window onto one part of the product. */
function Preview({ card }) {
  return (
    <article className="preview plate is-lift">
      <header>
        <h4>{card.title}</h4>
        <span className="badge">{card.badge}</span>
      </header>
      {card.rows ? (
        card.rows.map((r) => (
          <div key={r.k} className="preview-row">
            <strong>{r.k}</strong>
            <span>{r.v}</span>
            <span className={`badge ${r.ok ? "is-ok" : "is-warn"}`}>{r.s}</span>
          </div>
        ))
      ) : (
        <>
          <div className="preview-metric">{card.metric}</div>
          <p>{card.sub}</p>
          <div className="preview-bars" aria-hidden="true">
            {card.bars.map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
        </>
      )}
    </article>
  );
}

export default function Solutions({ onEnquire }) {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = cardsRef.current.filter(Boolean);
        if (cards.length < 2) return;

        gsap.set(cards.slice(1), { yPercent: 105 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: `+=${(cards.length - 1) * 100}%`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
          },
        });

        cards.forEach((card, i) => {
          if (i === 0) return;
          tl.to(
            cards[i - 1],
            {
              scale: 0.94,
              opacity: 0.65,
              y: -18,
              duration: 1,
              ease: "power2.inOut",
            },
            i - 1
          ).to(
            card,
            {
              yPercent: 0,
              duration: 1,
              ease: "power2.inOut",
            },
            i - 1
          );
        });
      });

      // Phones and tablets: the same deck, with each card held by CSS once it has
      // been read to its end while the next one slides over it.
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = cardsRef.current.filter(Boolean);
        const hold = () => {
          const foot = (document.querySelector(".bottom-nav")?.offsetHeight ?? 0) + 16;
          const room = document.documentElement.clientHeight - foot;
          cards.forEach((c) => c.style.setProperty("--hold", `${Math.min(84, room - c.offsetHeight)}px`));
        };
        hold();
        ScrollTrigger.addEventListener("refreshInit", hold);
        cards.slice(1).forEach((card, i) => {
          gsap.to(cards[i], {
            scale: 0.94,
            opacity: 0.65,
            y: -18,
            ease: "power2.inOut",
            scrollTrigger: { trigger: card, start: "top bottom", end: "top 84px", scrub: 0.6 },
          });
          // Two cards down it is fully covered; the faded one above it must not
          // let it show through.
          if (i) {
            ScrollTrigger.create({
              trigger: card,
              start: "top bottom",
              end: "max",
              toggleClass: { targets: cards[i - 1], className: "is-under" },
            });
          }
        });
        return () => ScrollTrigger.removeEventListener("refreshInit", hold);
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section id="solutions" ref={containerRef} data-cover className="deck soft">
      <div className="wrap deck-stack">
        {SOLUTIONS.map((s, i) => {
          const Icon = PRODUCT_ICONS[s.id] || Boxes;
          return (
            <article
              key={s.id}
              ref={(el) => {
                cardsRef.current[i] = el;
              }}
              style={{ zIndex: i + 1 }}
              className="deck-card plate"
            >
              <div className="deck-info">
                <div className="deck-name">
                  <span className="tile" aria-hidden="true">
                    <Icon />
                  </span>
                  {s.name}
                </div>
                <h2>{s.title}</h2>
                <p>{s.useCase}</p>
                <div className="actions">
                  <Button href="/contact" arrow onClick={() => onEnquire({ service: s.service })}>
                    Request a Demo
                  </Button>
                  <Button href={`#${SERVICES.find((x) => x.title === s.service).id}`} variant="outline">
                    What&rsquo;s included
                  </Button>
                </div>
              </div>
              <div className="previews">
                {(PREVIEWS[s.id] || PREVIEWS.erp).map((card) => (
                  <Preview key={card.title} card={card} />
                ))}
                <p className="previews-note">Screens show sample data.</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
