import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { WhatsApp } from "./Enquiries";
import { formatDate, initials } from "./stats";

/** The full enquiry. The native dialog traps focus and closes on Escape. */
export default function EnquiryDialog({ row, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    el.showModal();
    return () => el.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="dialog plate"
      aria-labelledby="enquiry-name"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <div className="dialog-body">
        <header>
          <span className="person" aria-hidden="true">
            {initials(row.name)}
          </span>
          <div>
            <h2 id="enquiry-name">{row.name}</h2>
            <p>{row.business}</p>
          </div>
          <button type="button" className="icon-button" aria-label="Close" onClick={onClose}>
            <X />
          </button>
        </header>
        <dl>
          <div>
            <dt>Phone</dt>
            <dd>
              <a href={`tel:${row.phone}`}>{row.phone}</a>
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${row.email}`}>{row.email}</a>
            </dd>
          </div>
          <div>
            <dt>Industry</dt>
            <dd>{row.industry}</dd>
          </div>
          <div>
            <dt>Service</dt>
            <dd>{row.service}</dd>
          </div>
          <div>
            <dt>Received</dt>
            <dd>{formatDate(row.created_at)}</dd>
          </div>
          <div className="is-full">
            <dt>Message</dt>
            <dd className="dialog-message">{row.message}</dd>
          </div>
        </dl>
        <footer>
          <WhatsApp phone={row.phone} />
          <button type="button" className="button is-outline is-small" onClick={onClose}>
            Close
          </button>
        </footer>
      </div>
    </dialog>
  );
}
