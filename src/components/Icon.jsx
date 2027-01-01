import {
  Activity,
  AlertTriangle,
  AppWindow,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Boxes,
  Briefcase,
  Building2,
  CalendarClock,
  CheckCircle2,
  Clock,
  CodeXml,
  Copy,
  Database,
  EyeOff,
  Factory,
  FileQuestion,
  Handshake,
  HardHat,
  Headphones,
  Home,
  Hourglass,
  IndianRupee,
  Layers,
  LayoutDashboard,
  ListChecks,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  MousePointerClick,
  Network,
  NotebookPen,
  Package,
  PackageX,
  Phone,
  Plug,
  Plus,
  Receipt,
  Rocket,
  Search,
  Sheet,
  ShieldCheck,
  ShoppingCart,
  Shuffle,
  Sprout,
  Store,
  Sun,
  Table2,
  Target,
  TrendingUp,
  Truck,
  UserCheck,
  Users,
  UserX,
  Warehouse,
  Workflow,
  XCircle,
  BarChart3,
} from "lucide-react";

const ICON_MAP = {
  "app-window": AppWindow,
  code: CodeXml,
  sheet: Sheet,
  table: Table2,
  "notebook-pen": NotebookPen,
  "chart-line": TrendingUp,
  "package-x": PackageX,
  "calendar-clock": CalendarClock,
  "user-x": UserX,
  "file-question": FileQuestion,
  shuffle: Shuffle,
  "indian-rupee": IndianRupee,
  "triangle-alert": AlertTriangle,
  clock: Clock,
  wallet: Package,
  search: Search,
  "layout-dashboard": LayoutDashboard,
  "user-check": UserCheck,
  "chart-column": BarChart3,
  package: Package,
  "trending-up": TrendingUp,
  "book-open": BookOpen,
  copy: Copy,
  "eye-off": EyeOff,
  hourglass: Hourglass,
  "circle-x": XCircle,
  "arrow-right": ArrowRight,
  rocket: Rocket,
  database: Database,
  workflow: Workflow,
  activity: Activity,
  "circle-check": CheckCircle2,
  "circle-check-big": CheckCircle2,
  users: Users,
  "building-2": Building2,
  boxes: Boxes,
  "shopping-cart": ShoppingCart,
  receipt: Receipt,
  "list-checks": ListChecks,
  truck: Truck,
  "message-circle": MessageCircle,
  mail: Mail,
  factory: Factory,
  store: Store,
  handshake: Handshake,
  network: Network,
  warehouse: Warehouse,
  "hard-hat": HardHat,
  briefcase: Briefcase,
  sprout: Sprout,
  target: Target,
  "mouse-pointer-click": MousePointerClick,
  layers: Layers,
  "shield-check": ShieldCheck,
  headphones: Headphones,
  plug: Plug,
  phone: Phone,
  "map-pin": MapPin,
  "arrow-up": ArrowUp,
  home: Home,
  plus: Plus,
  moon: Moon,
  sun: Sun,
};

export default function Icon({ name, className = "", ...props }) {
  if (name === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" {...props}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  if (name === "facebook") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" {...props}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }
  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" {...props}>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  const LucideIcon = ICON_MAP[name];
  if (!LucideIcon) return null;
  return <LucideIcon className={className} aria-hidden="true" {...props} />;
}
