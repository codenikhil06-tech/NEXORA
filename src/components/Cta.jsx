import Button, { Magnetic } from "./ui/Button";
import ScreenCanvas from "./ui/ScreenCanvas";
import { CONTACT } from "../data";

/** The closing invitation on every page but Contact. */
export default function Cta({ title, text, screen = "erp", onEnquire, service }) {
  return (
    <section className="cta soft" data-cover aria-label="Request a demo">
      <div className="wrap">
        <div className="cta-panel">
          <div>
            <h2 data-split>{title}</h2>
            <p>{text}</p>
            <div className="actions">
              <Magnetic>
                <Button href="/contact" variant="light" arrow onClick={() => service && onEnquire({ service })}>
                  Request a Demo
                </Button>
              </Magnetic>
              <Button href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" variant="clear">
                Chat on WhatsApp
              </Button>
            </div>
          </div>
          <div className="cta-screen">
            <ScreenCanvas id={screen} always />
          </div>
        </div>
      </div>
    </section>
  );
}
