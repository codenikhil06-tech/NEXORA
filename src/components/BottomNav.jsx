import Icon from "./Icon";
import { useActiveSection } from "../lib/hooks";

const TABS = [
  { id: "home", label: "Home", icon: "home" },
  { id: "solutions", label: "Products", icon: "layout-dashboard" },
  { id: "industries", label: "Industries", icon: "factory" },
  { id: "contact", label: "Contact", icon: "phone" },
];
const IDS = TABS.map((t) => t.id);

/** Thumb-reach shortcuts on phones. Every other section is in the menu. */
export default function BottomNav() {
  const active = useActiveSection(IDS);
  return (
    <nav className="bottom-nav" aria-label="Quick links">
      {TABS.map((t) => (
        <a key={t.id} href={`#${t.id}`} aria-current={active === t.id ? "true" : undefined}>
          <Icon name={t.icon} />
          {t.label}
        </a>
      ))}
    </nav>
  );
}
