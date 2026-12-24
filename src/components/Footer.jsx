import Icon from "./Icon";
import { CONTACT, LOGO_FULL, SERVICES } from "../data";

export default function Footer() {
  const waHref = `https://wa.me/${CONTACT.whatsapp}`;
  const mailHref = `mailto:${CONTACT.email}`;
  const telHref = `tel:${CONTACT.phone.replace(/ /g, "")}`;

  return (
    <footer className="py-6 px-4 text-[0.83rem] bg-transparent">
      <div className="w-full max-w-[1360px] mx-auto bg-white dark:bg-[#0f1833] rounded-[24px] p-5 sm:p-7 shadow-[0_18px_50px_#14183a12] border border-line">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr_1fr_1fr] gap-5">
          {/* Brand & Address */}
          <div>
            <a className="inline-flex items-center" href="#home">
              <img
                src={LOGO_FULL}
                alt="NEXORA"
                className="w-[130px] max-w-full h-auto"
              />
            </a>
            <p className="text-mut mt-3 leading-relaxed">
              Custom business software and automation that replaces paperwork
              with clear workflows and real-time reports.
            </p>
            <div className="mt-4 space-y-2 text-mut">
              <p className="flex gap-2.5 items-start">
                <Icon name="map-pin" className="w-4 h-4 mt-0.5 flex-none text-blue" />
                <span>{CONTACT.address}</span>
              </p>
              <a href={telHref} className="flex gap-2.5 items-center hover:text-blue transition-colors">
                <Icon name="phone" className="w-4 h-4 flex-none text-blue" />
                <span>{CONTACT.phone}</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[0.75rem] font-bold uppercase tracking-[0.08em] text-blue mb-3.5">
              Quick Links
            </h4>
            <div className="space-y-1 text-mut">
              <a className="block hover:text-blue transition-colors" href="#home">Home</a>
              <a className="block hover:text-blue transition-colors" href="#why">Why Choose Us</a>
              <a className="block hover:text-blue transition-colors" href="#services">Services</a>
              <a className="block hover:text-blue transition-colors" href="#tech">Tech Stack</a>
              <a className="block hover:text-blue transition-colors" href="#industries">Industries</a>
              <a className="block hover:text-blue transition-colors" href="#contact">Contact</a>
            </div>
          </div>

          {/* Services Part 1 */}
          <div>
            <h4 className="text-[0.75rem] font-bold uppercase tracking-[0.08em] text-blue mb-3.5">
              Services
            </h4>
            <div className="space-y-1 text-mut">
              {SERVICES.slice(0, 5).map((s) => (
                <a
                  key={s.title}
                  className="block hover:text-blue transition-colors"
                  href="#services"
                >
                  {s.title}
                </a>
              ))}
            </div>
          </div>

          {/* Services Part 2 */}
          <div>
            <h4 className="text-[0.75rem] font-bold uppercase tracking-[0.08em] text-blue mb-3.5">
              Solutions
            </h4>
            <div className="space-y-1 text-mut">
              {SERVICES.slice(5).map((s) => (
                <a
                  key={s.title}
                  className="block hover:text-blue transition-colors"
                  href="#services"
                >
                  {s.title}
                </a>
              ))}
            </div>
          </div>

          {/* Get in Touch */}
          <div>
            <h4 className="text-[0.75rem] font-bold uppercase tracking-[0.08em] text-blue mb-3.5">
              Get In Touch
            </h4>
            <div className="space-y-2 text-mut mb-4">
              <a href={mailHref} className="block hover:text-blue transition-colors break-all">
                {CONTACT.email}
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-blue transition-colors"
              >
                WhatsApp Us
              </a>
            </div>
            <a
              href="#contact"
              className="btn p rounded-full px-5 py-2.5 text-[0.82rem] inline-flex items-center gap-1.5"
            >
              Get Free Consultation <Icon name="arrow-right" className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-wrap justify-between items-center gap-4 mt-5 pt-4 border-t border-line text-mut text-[0.82rem]">
          <span>
            &copy; {CONTACT.brand} &mdash; Custom Business Software &amp; Automation
          </span>

          <div className="flex items-center gap-2.5">
            {Object.entries(CONTACT.social).map(([name, url]) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="w-9 h-9 rounded-full grid place-items-center bg-tint text-blue hover:bg-blue hover:text-white transition-all"
              >
                <Icon name={name} className="w-4 h-4" />
              </a>
            ))}
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-9 h-9 rounded-full grid place-items-center bg-[#25D366]/15 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all"
            >
              <Icon name="message-circle" className="w-4 h-4" />
            </a>
            <a
              href="#home"
              className="ml-2 inline-flex gap-1 items-center font-semibold text-blue hover:underline"
            >
              Back to top <Icon name="arrow-up" className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
