import Icon from "./Icon";
import { CONTACT, LOGO_FULL } from "../data";

const COMPANY = [
  ["about", "About"],
  ["benefits", "Benefits"],
  ["solutions", "Solutions"],
  ["services", "Services"],
  ["work", "Portfolio"],
  ["process", "Process"],
  ["industries", "Industries"],
  ["tech", "Tech Stack"],
  ["why", "Why Choose Us"],
  ["contact", "Contact"],
];

export default function Footer() {
  const waHref = `https://wa.me/${CONTACT.whatsapp}`;
  return (
    <footer data-cover className="footer on-dark">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#home" aria-label="NEXORA, back to top">
              <img src={LOGO_FULL} alt="NEXORA. Innovate beyond limits." width="440" height="296" loading="lazy" />
            </a>
          </div>
          <nav aria-label="Company">
            <h2>Company</h2>
            {COMPANY.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
          <div>
            <h2>Contact</h2>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={`tel:${CONTACT.phone.replace(/ /g, "")}`}>{CONTACT.phone}</a>
            <a href={waHref} target="_blank" rel="noopener noreferrer">
              WhatsApp us
            </a>
            <p>{CONTACT.address}</p>
          </div>
        </div>
        <div className="footer-bar">
          <span>&copy; {CONTACT.brand}. Custom business software and automation.</span>
          <div>
            {Object.entries(CONTACT.social).map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
                <Icon name={name} />
              </a>
            ))}
            <a href="#home" className="footer-top">
              Back to top <Icon name="arrow-up" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
