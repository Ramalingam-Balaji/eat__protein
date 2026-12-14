import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

// Shared inquiry form used on the Contact page and the Shipping / Refunds policy page.
// Sends through the same EmailJS template (VITE_EMAILJS_* variables).

const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

export const SUPPORT_EMAIL = "support@eatprotein.in";

const inputClass =
  "mt-2 w-full rounded-xl border border-theme-border bg-white px-4 py-3 text-sm font-medium text-theme-ink outline-none transition placeholder:text-theme-ink-muted/60 focus:border-theme-primary focus:ring-4 focus:ring-theme-surface-alt";

const errorInputClass = "border-red-400 focus:border-red-500 focus:ring-red-100";

const emptyForm = {
  fullName: "",
  phone: "",
  email: "",
  orderId: "",
  subject: "",
  message: "",
};

// Returns an error message, or "" when the email is valid (same rules as the franchise and store pages).
const getEmailError = (rawValue) => {
  const value = String(rawValue ?? "").trim();

  if (!value) return "Email address is required.";
  if (value.length > 254) return "Email address cannot exceed 254 characters.";
  if (/\s/.test(value)) return "Email address cannot contain spaces.";
  if (/[A-Z]/.test(value))
    return "Email address must be in lowercase letters only.";

  const invalidEmail =
    "Enter a valid email address, for example name@example.com.";
  const parts = value.split("@");
  if (parts.length !== 2) return invalidEmail;

  const [local, domain] = parts;

  // Local part: allowed characters, max 64 chars, no leading/trailing/consecutive dots.
  if (
    !local ||
    local.length > 64 ||
    !/^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/.test(local)
  )
    return invalidEmail;

  // Domain: dot-separated labels (letters, digits, hyphens; no leading/trailing hyphen),
  // ending in an alphabetic TLD of at least 2 letters.
  const labels = domain.split(".");
  if (
    labels.length < 2 ||
    !labels.every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)) ||
    !/^[a-z]{2,}$/.test(labels[labels.length - 1])
  )
    return invalidEmail;

  return "";
};

const validateField = (name, value, subjects) => {
  const trimmedValue = value.trim();

  switch (name) {
    case "fullName":
      if (!trimmedValue) return "Please enter your full name.";
      if (trimmedValue.length < 2) return "Name must contain at least 2 characters.";
      if (trimmedValue.length > 100) return "Name cannot exceed 100 characters.";
      if (!/^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]*$/u.test(trimmedValue))
        return "Use letters, spaces, apostrophes, periods, or hyphens only.";
      return "";

    case "phone": {
      if (!trimmedValue) return "Please enter your phone number.";
      // Allow digits, spaces, +, hyphens, and parentheses.
      if (!/^[+\d\s()-]+$/.test(trimmedValue)) return "Please enter a valid phone number.";
      const digits = trimmedValue.replace(/\D/g, "");
      // Accept 10-digit Indian mobile numbers or 91 + 10 digits.
      if (!/^[6-9]\d{9}$/.test(digits) && !/^91[6-9]\d{9}$/.test(digits))
        return "Enter a valid 10-digit Indian mobile number.";
      return "";
    }

    case "email":
      return getEmailError(trimmedValue);

    case "orderId":
      // Optional; only checked when filled in.
      if (!trimmedValue) return "";
      if (trimmedValue.length > 40) return "Order ID cannot exceed 40 characters.";
      if (!/^[A-Za-z0-9#/_-]+$/.test(trimmedValue))
        return "Use letters, numbers, #, /, _ or - only.";
      return "";

    case "subject":
      if (!trimmedValue) return "Please select a subject.";
      if (!subjects.includes(trimmedValue)) return "Please select a valid subject.";
      return "";

    case "message":
      if (!trimmedValue) return "Please enter your message.";
      if (trimmedValue.length < 10) return "Message must contain at least 10 characters.";
      if (trimmedValue.length > 3000) return "Message cannot exceed 3,000 characters.";
      return "";

    default:
      return "";
  }
};

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs leading-5 text-red-600">
      {message}
    </p>
  );
}

const ContactForm = forwardRef(function ContactForm(
  {
    subjects,
    showOrderId = false,
    eyebrow = "Send an inquiry",
    title = "Send us a message",
    description = "Fill in the details below and tell us how we can help.",
    messagePlaceholder = "Tell us how we can help you...",
    className = "",
  },
  ref
) {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle");
  const [submittedName, setSubmittedName] = useState("");
  const [submitError, setSubmitError] = useState("");

  const thankYouRef = useRef(null);
  const containerRef = useRef(null);

  const fields = showOrderId
    ? Object.keys(emptyForm)
    : Object.keys(emptyForm).filter((name) => name !== "orderId");

  // Move the thank-you message into view after successful submission.
  useEffect(() => {
    if (status === "success" && thankYouRef.current) {
      requestAnimationFrame(() => {
        thankYouRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, [status]);

  const resetForm = () => {
    setFormData({ ...emptyForm });
    setErrors({});
    setTouched({});
    setSubmitError("");
    setStatus("idle");
  };

  // Lets a parent page scroll to the form and focus the first field.
  useImperativeHandle(ref, () => ({
    focusForm() {
      if (status === "success") resetForm();
      containerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      // Focus without jumping, so the smooth scroll isn't interrupted.
      setTimeout(() => {
        document.getElementById("fullName")?.focus({ preventScroll: true });
      }, 400);
    },
  }));

  const handleChange = (event) => {
    const { name } = event.target;
    // Keep email lowercase as the user types or pastes.
    const value = name === "email" ? event.target.value.toLowerCase() : event.target.value;

    setFormData((previous) => ({ ...previous, [name]: value }));

    // Validate immediately after a field has been touched.
    if (touched[name]) {
      setErrors((previous) => ({ ...previous, [name]: validateField(name, value, subjects) }));
    }

    if (status === "error") setStatus("idle");
    setSubmitError("");
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((previous) => ({ ...previous, [name]: true }));
    setErrors((previous) => ({ ...previous, [name]: validateField(name, value, subjects) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;

    // Validate every field before attempting to send.
    const nextErrors = {};
    fields.forEach((name) => {
      const error = validateField(name, formData[name], subjects);
      if (error) nextErrors[name] = error;
    });

    setErrors(nextErrors);
    setTouched(Object.fromEntries(fields.map((name) => [name, true])));

    const firstInvalidField = fields.find((name) => nextErrors[name]);
    if (firstInvalidField) {
      document.getElementById(firstInvalidField)?.focus();
      return;
    }

    // Prevent a confusing failure if the .env configuration is missing.
    if (!EMAILJS.serviceId || !EMAILJS.templateId || !EMAILJS.publicKey) {
      setStatus("error");
      setSubmitError("Email service is not configured. Please contact support directly.");
      console.error("EmailJS configuration is missing. Check your VITE_EMAILJS_* variables.");
      return;
    }

    setStatus("sending");
    setSubmitError("");

    const orderId = showOrderId ? formData.orderId.trim() : "";
    const message = formData.message.trim();

    // The Order ID is added to the message so the existing EmailJS template needs no change.
    const params = {
      from_name: formData.fullName.trim(),
      from_phone: formData.phone.trim() || "Not provided",
      from_email: formData.email.trim(),
      subject: formData.subject,
      message: orderId ? `Order ID: ${orderId}\n\n${message}` : message,
      time: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST",
    };

    try {
      await emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, params, {
        publicKey: EMAILJS.publicKey,
      });

      setSubmittedName(params.from_name.split(/\s+/)[0]);
      setFormData({ ...emptyForm });
      setErrors({});
      setTouched({});
      setStatus("success");
    } catch (error) {
      console.error("EmailJS error:", error?.status, error?.text || error);
      setStatus("error");
      setSubmitError(
        "We couldn't send your message right now. Please try again or email us directly."
      );
    }
  };

  const startAnotherMessage = () => {
    resetForm();
    requestAnimationFrame(() => {
      containerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const fieldError = (name) => (errors[name] && touched[name] ? errors[name] : "");

  const inputProps = (name) => ({
    id: name,
    name,
    value: formData[name],
    onChange: handleChange,
    onBlur: handleBlur,
    "aria-invalid": Boolean(fieldError(name)),
    "aria-describedby": fieldError(name) ? `${name}-error` : undefined,
  });

  return (
    <div
      ref={containerRef}
      id="contact-form"
      className={`scroll-mt-24 rounded-3xl border border-theme-border/70 bg-theme-surface p-5 shadow-sm sm:p-8 lg:p-7 ${className}`}
    >
      {status === "success" ? (
        <div
          ref={thankYouRef}
          role="status"
          aria-live="polite"
          className="flex min-h-[28rem] scroll-mt-24 flex-col items-center justify-center px-3 py-10 text-center"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-theme-sparkle-soft text-theme-sparkle">
            <CheckCircle2 size={34} strokeWidth={1.8} />
          </div>

          <span className="mt-5 rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-theme-primary shadow-sm">
            Message sent successfully
          </span>

          <h2 className="mt-5 text-2xl font-bold text-theme-ink sm:text-3xl">
            Thank you{submittedName ? `, ${submittedName}` : ""}!
          </h2>

          <p className="mt-3 max-w-sm text-base font-medium leading-7 text-theme-ink-muted">
            Your message has been received. Our team will review it and
            <span className="font-semibold text-theme-ink"> get back to you within 24 hours</span>.
          </p>

          <div className="mt-5 rounded-2xl border border-theme-border bg-white p-4 text-sm font-medium leading-6 text-theme-ink-muted">
            <p>
              <span className="font-semibold text-theme-ink">Need help urgently?</span>
            </p>
            Call us at{" "}
            <a
              href="tel:+919440701380"
              className="font-semibold text-theme-primary hover:text-theme-primary-hover"
            >
              +91 9440701380
            </a>
          </div>

          <button
            type="button"
            onClick={startAnotherMessage}
            className="mt-7 rounded-xl bg-theme-primary px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-theme-primary-hover focus:outline-none focus:ring-4 focus:ring-theme-border"
          >
            Send another message
          </button>
        </div>
      ) : (
        <>
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-theme-primary">
              {eyebrow}
            </span>
            <h2 className="mt-2 text-2xl font-bold text-theme-ink sm:text-3xl">{title}</h2>
            <p className="mt-2 text-sm font-medium leading-6 text-theme-ink-muted">
              {description}
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="text-sm font-semibold text-theme-ink">
                  Full Name <span className="text-theme-accent">*</span>
                </label>
                <input
                  {...inputProps("fullName")}
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={100}
                  placeholder="Your full name"
                  className={`${inputClass} ${fieldError("fullName") ? errorInputClass : ""}`}
                />
                <FieldError id="fullName-error" message={fieldError("fullName")} />
              </div>

              <div>
                <label htmlFor="phone" className="text-sm font-semibold text-theme-ink">
                  Phone Number <span className="text-theme-accent">*</span>
                </label>
                <input
                  {...inputProps("phone")}
                  type="tel"
                  autoComplete="tel"
                  required
                  maxLength={20}
                  placeholder="+91 9876543210"
                  className={`${inputClass} ${fieldError("phone") ? errorInputClass : ""}`}
                />
                <FieldError id="phone-error" message={fieldError("phone")} />
              </div>
            </div>

            <div className={showOrderId ? "grid gap-5 sm:grid-cols-2" : ""}>
              <div>
                <label htmlFor="email" className="text-sm font-semibold text-theme-ink">
                  Email Address <span className="text-theme-accent">*</span>
                </label>
                <input
                  {...inputProps("email")}
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  placeholder="your.email@example.com"
                  className={`${inputClass} ${fieldError("email") ? errorInputClass : ""}`}
                />
                <FieldError id="email-error" message={fieldError("email")} />
              </div>

              {showOrderId && (
                <div>
                  <label htmlFor="orderId" className="text-sm font-semibold text-theme-ink">
                    Order ID{" "}
                    <span className="font-medium text-theme-ink-muted">(optional)</span>
                  </label>
                  <input
                    {...inputProps("orderId")}
                    type="text"
                    maxLength={40}
                    placeholder="e.g. EP12345"
                    className={`${inputClass} ${fieldError("orderId") ? errorInputClass : ""}`}
                  />
                  <FieldError id="orderId-error" message={fieldError("orderId")} />
                </div>
              )}
            </div>

            <div>
              <label htmlFor="subject" className="text-sm font-semibold text-theme-ink">
                Subject <span className="text-theme-accent">*</span>
              </label>

              <div className="relative">
                <select
                  {...inputProps("subject")}
                  required
                  className={`${inputClass} cursor-pointer appearance-none pr-11 ${
                    fieldError("subject") ? errorInputClass : ""
                  }`}
                >
                  <option value="" disabled>
                    Select a subject
                  </option>
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>

                <svg
                  className="pointer-events-none absolute right-4 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-theme-ink-muted"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="m5 7 5 5 5-5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <FieldError id="subject-error" message={fieldError("subject")} />
            </div>

            <div>
              <label htmlFor="message" className="text-sm font-semibold text-theme-ink">
                Message <span className="text-theme-accent">*</span>
              </label>
              <textarea
                {...inputProps("message")}
                required
                minLength={10}
                maxLength={3000}
                rows={5}
                placeholder={messagePlaceholder}
                className={`${inputClass} min-h-36 resize-y ${
                  fieldError("message") ? errorInputClass : ""
                }`}
              />
              <div className="mt-1.5 flex items-start justify-between gap-3">
                {fieldError("message") ? (
                  <p id="message-error" role="alert" className="text-xs leading-5 text-red-600">
                    {fieldError("message")}
                  </p>
                ) : (
                  <p className="text-xs font-medium text-theme-ink-muted">Minimum 10 characters</p>
                )}
                <p className="shrink-0 text-right text-xs font-medium text-theme-ink-muted">
                  {formData.message.length}/3000
                </p>
              </div>
            </div>

            {status === "error" && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-3 text-sm leading-6 text-red-700"
              >
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                <p>
                  {submitError || `Something went wrong. Please try again or email ${SUPPORT_EMAIL}.`}
                  {submitError.includes("directly") && (
                    <>
                      {" "}
                      <a href={`mailto:${SUPPORT_EMAIL}`} className="font-bold underline">
                        {SUPPORT_EMAIL}
                      </a>
                    </>
                  )}
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-theme-accent px-6 py-3.5 text-sm font-semibold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-theme-accent-hover hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-theme-accent/25 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 sm:text-base"
            >
              {status === "sending" ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={17} className="transition-transform group-hover:translate-x-1" />
                  Send Message
                </>
              )}
            </button>

            <p className="text-center text-xs font-medium leading-5 text-theme-ink-muted">
              Your information will be used to respond to your inquiry.
            </p>
          </form>
        </>
      )}
    </div>
  );
});

export default ContactForm;
