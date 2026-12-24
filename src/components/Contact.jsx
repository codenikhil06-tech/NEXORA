import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { CONTACT, INDUSTRIES, SERVICES } from "../data";
import { supabase } from "../lib/supabase";

const INITIAL_FORM = {
  name: "",
  business: "",
  phone: "",
  email: "",
  industry: "",
  service: "",
  message: "",
};

export default function Contact({ selectedIndustry }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedName, setSubmittedName] = useState("");
  const [waUrl, setWaUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const okRef = useRef(null);

  useEffect(() => {
    if (selectedIndustry) {
      setForm((prev) => ({ ...prev, industry: selectedIndustry }));
    }
  }, [selectedIndustry]);

  const waBase = `https://wa.me/${CONTACT.whatsapp}`;
  const mailHref = `mailto:${CONTACT.email}`;
  const telHref = `tel:${CONTACT.phone.replace(/ /g, "")}`;

  const validateField = (name, value) => {
    const v = value.trim();
    if (!v) return "This field is required.";
    if (name === "phone" && v.replace(/\D/g, "").length < 8) {
      return "Enter a valid phone number.";
    }
    if (name === "email" && !/^\S+@\S+\.\S+$/.test(v)) {
      return "Enter a valid email address.";
    }
    if (name === "message" && v.length < 10) {
      return "Please write at least 10 characters.";
    }
    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    Object.entries(form).forEach(([k, v]) => {
      const msg = validateField(k, v);
      if (msg) newErrors[k] = msg;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      const firstBad = Object.keys(newErrors)[0];
      const el = e.target.elements[firstBad];
      if (el) el.focus();
      return;
    }

    setSubmitting(true);
    setSubmitError("");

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
      if (error) {
        setSubmitError(error.message || "Could not save enquiry. Please try again.");
        setSubmitting(false);
        return;
      }
    }

    const text = Object.entries(form)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");
    setWaUrl(`${waBase}?text=${encodeURIComponent(text)}`);
    setSubmittedName(form.name.trim());
    setSubmitting(false);
    setTimeout(() => okRef.current?.focus(), 0);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedName("");
  };

  const inputClass =
    "w-full mt-1 px-3 py-2 border border-[#ccd0e6] dark:border-line rounded-[10px] text-[15px] bg-white dark:bg-[#0f1833] text-ink";

  return (
    <section id="contact">
      <div className="w grid grid-cols-1 lg:grid-cols-[0.75fr_1.25fr] gap-8 lg:gap-10 items-start">
        <div className="info dark:bg-[#0f1833] dark:p-6 dark:rounded-[14px] dark:border dark:border-line">
          <h2 className="text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.18] tracking-[-0.025em] max-w-[760px] font-bold">
            Book your free consultation
          </h2>
          <p className="text-mut max-w-[620px] mt-3.5 mb-6 block">
            Tell us where work gets stuck. We&apos;ll discuss what can be automated
            first.
          </p>
          <a
            className="btn p w-full sm:w-auto inline-flex mb-6"
            href={waBase}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="message-circle" className="w-[18px] h-[18px]" />
            Chat on WhatsApp
          </a>
          <a
            href={mailHref}
            className="flex gap-3 items-center mb-3.5 font-semibold"
          >
            <Icon name="mail" className="w-[18px] h-[18px]" />
            <span>{CONTACT.email}</span>
          </a>
          <a
            href={telHref}
            className="flex gap-3 items-center mb-3.5 font-semibold"
          >
            <Icon name="phone" className="w-[18px] h-[18px]" />
            <span>{CONTACT.phone}</span>
          </a>
          <p className="flex gap-3 items-center mb-3.5 font-semibold">
            <Icon name="map-pin" className="w-[18px] h-[18px]" />
            <span>{CONTACT.address}</span>
          </p>
        </div>

        <div className="card rv bg-white dark:bg-[#0f1833] border border-line rounded-[14px] p-3.5 sm:p-4 shadow-[0_8px_24px_#2a32700a]">
          {!submittedName ? (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 content-start"
            >
              <label className="font-semibold text-[0.86rem]">
                Full Name
                <input
                  name="name"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={!!errors.name}
                  className={`${inputClass} ${errors.name ? "!border-[#d33a55]" : ""}`}
                />
                <small className="block text-[#b4213d] min-h-[18px]">
                  {errors.name || ""}
                </small>
              </label>

              <label className="font-semibold text-[0.86rem]">
                Business Name
                <input
                  name="business"
                  required
                  autoComplete="organization"
                  value={form.business}
                  onChange={handleChange}
                  aria-invalid={!!errors.business}
                  className={`${inputClass} ${errors.business ? "!border-[#d33a55]" : ""}`}
                />
                <small className="block text-[#b4213d] min-h-[18px]">
                  {errors.business || ""}
                </small>
              </label>

              <label className="font-semibold text-[0.86rem]">
                Phone Number
                <input
                  name="phone"
                  type="tel"
                  required
                  pattern="\+?[0-9 ()\-]{8,18}"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={handleChange}
                  aria-invalid={!!errors.phone}
                  className={`${inputClass} ${errors.phone ? "!border-[#d33a55]" : ""}`}
                />
                <small className="block text-[#b4213d] min-h-[18px]">
                  {errors.phone || ""}
                </small>
              </label>

              <label className="font-semibold text-[0.86rem]">
                Email Address
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={!!errors.email}
                  className={`${inputClass} ${errors.email ? "!border-[#d33a55]" : ""}`}
                />
                <small className="block text-[#b4213d] min-h-[18px]">
                  {errors.email || ""}
                </small>
              </label>

              <label className="font-semibold text-[0.86rem]">
                Industry
                <select
                  name="industry"
                  required
                  value={form.industry}
                  onChange={handleChange}
                  aria-invalid={!!errors.industry}
                  className={`${inputClass} ${errors.industry ? "!border-[#d33a55]" : ""}`}
                >
                  <option value="">Select industry</option>
                  {INDUSTRIES.map((ind) => (
                    <option key={ind.name} value={ind.name}>
                      {ind.name}
                    </option>
                  ))}
                </select>
                <small className="block text-[#b4213d] min-h-[18px]">
                  {errors.industry || ""}
                </small>
              </label>

              <label className="font-semibold text-[0.86rem]">
                Required Software / Service
                <select
                  name="service"
                  required
                  value={form.service}
                  onChange={handleChange}
                  aria-invalid={!!errors.service}
                  className={`${inputClass} ${errors.service ? "!border-[#d33a55]" : ""}`}
                >
                  <option value="">Select service</option>
                  {SERVICES.map((svc) => (
                    <option key={svc.title} value={svc.title}>
                      {svc.title}
                    </option>
                  ))}
                </select>
                <small className="block text-[#b4213d] min-h-[18px]">
                  {errors.service || ""}
                </small>
              </label>

              <label className="font-semibold text-[0.86rem] sm:col-span-2">
                Tell Us About Your Business Challenges
                <textarea
                  name="message"
                  rows={2}
                  required
                  minLength={10}
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={!!errors.message}
                  className={`${inputClass} ${errors.message ? "!border-[#d33a55]" : ""}`}
                />
                <small className="block text-[#b4213d] min-h-[18px]">
                  {errors.message || ""}
                </small>
              </label>

              {submitError && (
                <p className="sm:col-span-2 text-[#b4213d] text-[0.86rem] font-semibold">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn p sm:col-span-2 disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Request Free Consultation"}
              </button>
            </form>
          ) : (
            <div
              ref={okRef}
              role="status"
              tabIndex={-1}
              className="text-center py-12 px-6"
            >
              <Icon
                name="circle-check-big"
                className="w-14 h-14 text-[#14945a] mx-auto"
              />
              <h3 className="text-[1.08rem] font-bold mt-2.5 mb-1.5">
                Thanks, {submittedName}. Your enquiry is ready.
              </h3>
              <p className="text-mut text-[0.9rem]">
                This prototype has not sent your details yet. Send them on
                WhatsApp to reach us.
              </p>
              <p className="mt-[18px] flex flex-wrap justify-center gap-2">
                <a
                  className="btn p w-full sm:w-auto"
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Send via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="btn w-full sm:w-auto"
                >
                  Fill another enquiry
                </button>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
