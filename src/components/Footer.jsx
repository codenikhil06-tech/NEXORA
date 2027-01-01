import Icon from "./Icon";
import Button from "./ui/Button";
import { CONTACT, LOGO_MARK, OUTCOMES } from "../data";
import { PAGES } from "../routes";

const SECTIONS = [
  ["about", "About"],
  ["work", "Portfolio"],
  ["why", "Why Choose Us"],
  ["process", "Process"],
  ["tech", "Tech Stack"],
];

export default function Footer() {
  const waHref = `https://wa.me/${CONTACT.whatsapp}`;
  return (
    <footer data-cover className="footer soft">
      <div className="wrap footer-card plate">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="/" className="brand" aria-label="NEXORA, home">
              <img src={LOGO_MARK} alt="" width="38" height="38" loading="lazy" />
              <span>{CONTACT.brand}</span>
            </a>
            <p>Stop managing paperwork. Start managing your business.</p>
            <address>
              <span>
                <Icon name="map-pin" /> {CONTACT.address}
              </span>
              <a href={`tel:${CONTACT.phone.replace(/ /g, "")}`}>
                <Icon name="phone" /> {CONTACT.phone}
              </a>
            </address>
          </div>
          <nav aria-label="Services">
            <h2>Services</h2>
            {OUTCOMES.slice(0, 5).map((o) => (
              <a key={o.name} href={o.href}>
                {o.name}
              </a>
            ))}
          </nav>
          <nav aria-label="Pages">
            <h2>Pages</h2>
            {Object.entries(PAGES).map(([path, page]) => (
              <a key={path} href={path}>
                {page.label}
              </a>
            ))}
          </nav>
          <nav aria-label="More about us">
            <h2>Company</h2>
            {SECTIONS.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
          <div>
            <h2>Get in touch</h2>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={waHref} target="_blank" rel="noopener noreferrer">
              WhatsApp us
            </a>
            <Button href="/contact" arrow className="is-small">
              Request a Demo
            </Button>
          </div>
        </div>
        <div className="footer-bar">
          <span>&copy; {CONTACT.brand}. Custom business software and automation.</span>
          <a href="#main" className="footer-top">
            Back to top <Icon name="arrow-up" />
          </a>
          <div className="footer-social">
            {Object.entries({ ...CONTACT.social, whatsapp: waHref }).map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} className={`is-${name}`}>
                <Icon name={name === "whatsapp" ? "message-circle" : name} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <p className="footer-mark" aria-hidden="true">
        {CONTACT.brand}
      </p>
    </footer>
  );
}
