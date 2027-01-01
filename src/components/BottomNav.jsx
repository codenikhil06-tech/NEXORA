import Icon from "./Icon";
import { usePath } from "../lib/router";

const TABS = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/services", label: "Services", icon: "workflow" },
  { href: "/integration", label: "Integration", icon: "plug" },
  { href: "/contact", label: "Contact", icon: "phone" },
];

/** Thumb-reach page links on phones. */
export default function BottomNav() {
  const active = usePath();
  return (
    <nav className="bottom-nav" aria-label="Pages">
      {TABS.map((t) => (
        <a key={t.href} href={t.href} aria-current={active === t.href ? "page" : undefined}>
          <Icon name={t.icon} />
          {t.label}
        </a>
      ))}
    </nav>
  );
}
