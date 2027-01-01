import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "./Icon";
import Button, { Magnetic } from "./ui/Button";
import { CONTACT, INDUSTRIES, SERVICES } from "../data";

const INITIAL_FORM = {
  name: "",
  business: "",
  phone: "",
  email: "",
  industry: "",
  service: "",
  message: "",
};

const FIELDS = [
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "business", label: "Business name", autoComplete: "organization" },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
  { name: "email", label: "Email address", type: "email", autoComplete: "email" },
  { name: "industry", label: "Industry", placeholder: "Select industry", options: INDUSTRIES.map((i) => i.name) },
  { name: "service", label: "Required software or service", placeholder: "Select service", options: SERVICES.map((s) => s.title) },
  { name: "message", label: "What slows your business down?", multiline: true },
];

const validateField = (name, value) => {
  const v = value.trim();
  if (!v) return "This field is required.";
  if (name === "phone" && v.replace(/\D/g, "").length < 8) return "Enter a valid phone number.";
  if (name === "email" && !/^\S+@\S+\.\S+$/.test(v)) return "Enter a valid email address.";
  if (name === "message" && v.length < 10) return "Please write at least 10 characters.";
  return "";
};

function Field({ field, value, error, onChange }) {
  const { name, label, options, placeholder, multiline, ...input } = field;
  const id = `field-${name}`;
  const shared = {
    id,
    name,
    value,
    onChange,
    required: true,
    "aria-invalid": !!error,
    "aria-describedby": error ? `${id}-error` : undefined,
  };
  return (
    <div className={`field ${multiline ? "is-full" : ""}`}>
      <label htmlFor={id}>{label}</label>
      {options ? (
        <select {...shared}>
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : multiline ? (
        <textarea rows={3} {...shared} />
      ) : (
        <input {...input} {...shared} />
      )}
      <small id={`${id}-error`}>{error}</small>
    </div>
  );
}

export default function Contact({ prefill, heading: Heading = "h1" }) {
  const [form, setForm] = useState({ ...INITIAL_FORM, ...prefill });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null); // { name, waUrl, saved }
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const doneRef = useRef(null);

  // Apply a new prefill (chosen industry or service) as soon as it arrives.
  const [applied, setApplied] = useState(prefill);
  if (prefill !== applied) {
    setApplied(prefill);
    setForm((f) => ({ ...f, ...prefill }));
    setErrors((e) => ({ ...e, ...Object.fromEntries(Object.keys(prefill).map((k) => [k, ""])) }));
  }

  const waBase = `https://wa.me/${CONTACT.whatsapp}`;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const found = {};
    Object.entries(form).forEach(([k, v]) => {
      const msg = validateField(k, v);
      if (msg) found[k] = msg;
    });
    setErrors(found);
    const firstBad = Object.keys(found)[0];
    if (firstBad) {
      formEl.elements[firstBad]?.focus();
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    let saved = false;
    try {
      const { supabase } = await import("../lib/supabase");
      if (supabase) {
        const { error } = await supabase.from("enquiries").insert([
          {
            name: form.name.trim(),
            business: form.business.trim(),
            phone: form.phone.trim(),
            email: form.email.trim(),
            industry: form.industry,
            service: form.service,
            message: form.message.trim(),
          },
        ]);
        if (error) throw error;
        saved = true;
      }
    } catch (error) {
      const offline = /fetch|network/i.test(error?.message ?? "");
      setSubmitError(
        (!offline && error?.message) || "Could not send your enquiry. Check your connection and try again, or use WhatsApp.",
      );
      setSubmitting(false);
      return;
    }

    const text = Object.entries(form)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");
    setSent({ name: form.name.trim(), waUrl: `${waBase}?text=${encodeURIComponent(text)}`, saved });
    setSubmitting(false);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSent(null);
  };

  return (
    <section id="contact" className="contact soft" data-cover>
      <div className="wrap contact-grid">
        <div className="contact-info">
          <Heading data-split>Tell us where the paperwork slows you down.</Heading>
          <p data-reveal>
            Request a demo or a free consultation. We look at how your data moves today and show you what one system would change.
          </p>
          <div className="contact-links">
            <a href={waBase} target="_blank" rel="noopener noreferrer">
              <Icon name="message-circle" /> Chat on WhatsApp
            </a>
            <a href={`mailto:${CONTACT.email}`}>
              <Icon name="mail" /> {CONTACT.email}
            </a>
            <a href={`tel:${CONTACT.phone.replace(/ /g, "")}`}>
              <Icon name="phone" /> {CONTACT.phone}
            </a>
            <p>
              <Icon name="map-pin" /> {CONTACT.address}
            </p>
          </div>
        </div>

        <div className="contact-panel plate">
          <AnimatePresence mode="wait" initial={false}>
            {!sent ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                noValidate
                exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
              >
                {FIELDS.map((f) => (
                  <Field key={f.name} field={f} value={form[f.name]} error={errors[f.name]} onChange={handleChange} />
                ))}
                {submitError && (
                  <p className="form-error" role="alert">
                    {submitError}
                  </p>
                )}
                <Magnetic className="is-full">
                  <Button type="submit" arrow disabled={submitting}>
                    {submitting ? "Submitting..." : "Request a Demo"}
                  </Button>
                </Magnetic>
              </motion.form>
            ) : (
              <motion.div
                key="done"
                ref={doneRef}
                role="status"
                tabIndex={-1}
                className="contact-done"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                onAnimationComplete={() => doneRef.current?.focus({ preventScroll: true })}
              >
                <Icon name="circle-check-big" />
                <h3>{sent.saved ? `Thanks, ${sent.name}. We have your enquiry.` : `Thanks, ${sent.name}. One more step.`}</h3>
                <p>
                  {sent.saved
                    ? "We'll be in touch. For a quicker reply, message us on WhatsApp."
                    : "Your details have not been sent yet. Send them on WhatsApp to reach us."}
                </p>
                <div className="actions">
                  <Button href={sent.waUrl} target="_blank" rel="noopener noreferrer">
                    Send via WhatsApp
                  </Button>
                  <Button variant="outline" onClick={handleReset}>
                    Fill another enquiry
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
