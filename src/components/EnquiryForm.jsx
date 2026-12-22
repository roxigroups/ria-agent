import { useEffect, useRef, useState } from "react";
import { CONTACTS } from "../data/site.js";
import { PRODUCTS } from "../data/products.js";
import { formatINR, getPlanBySlug } from "../data/pricing.js";
import { trackEvent } from "../utils/analytics.js";
import {
  ENQUIRY_CATEGORIES,
  buildMailtoHref,
  getCategoryEmail,
  submitEnquiry,
} from "../utils/enquiry.js";
import { Link, useSearch } from "../utils/router.jsx";

const INITIAL_FORM = {
  name: "",
  business: "",
  country: "",
  email: "",
  phone: "",
  category: "",
  product: "",
  message: "",
  consent: false,
  website: "",
  source: "",
};

const COUNTRY_SUGGESTIONS = [
  "India",
  "United Arab Emirates",
  "Kenya",
  "Nigeria",
  "Indonesia",
  "Philippines",
  "Bangladesh",
  "Vietnam",
  "South Africa",
];

export function EnquiryAlert({ data, result }) {
  return (
    <div className="alert" role="alert">
      <strong>
        {result.status === "limited"
          ? "Too many attempts"
          : "Your enquiry was not sent"}
      </strong>
      <p>
        {result.status === "limited"
          ? "Please wait ten minutes and try again, or contact us directly."
          : result.status === "not_connected"
            ? "The form’s email service is not connected yet. You can send the same details from your own email."
            : "The connection failed. Your details are still here, so you can try again or send them by email."}
      </p>
      <p>
        <a className="btn line sm" href={buildMailtoHref(data)}>
          Send by email
        </a>{" "}
        <span>
          {getCategoryEmail(data.category) ?? CONTACTS.business} or{" "}
          <a href={CONTACTS.tel}>{CONTACTS.phone}</a>
        </span>
      </p>
    </div>
  );
}

export function EnquiryForm({ preset }) {
  const search = useSearch();
  const [form, setForm] = useState({ ...INITIAL_FORM, category: preset ?? "" });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef(null);
  const sentRef = useRef(null);

  useEffect(() => {
    const params = new URLSearchParams(search || location.search);
    const typeParam = params.get("type");
    const productParam = params.get("product");
    const launchPlan =
      params.get("plan") === "launch" && productParam
        ? getPlanBySlug(productParam)
        : undefined;
    setForm((prev) => ({
      ...prev,
      message:
        prev.message ||
        (launchPlan
          ? `I would like to start ${
              PRODUCTS.find((p) => p.slug === launchPlan.slug).name
            } at the launch offer of ${formatINR(
              launchPlan.launch,
            )} a month, with AI calling at ${formatINR(
              launchPlan.rate,
            )} per billable minute. Please send the next steps.`
          : ""),
      category: ENQUIRY_CATEGORIES.some((c) => c.id === typeParam)
        ? typeParam
        : prev.category,
      product: PRODUCTS.some((p) => p.slug === productParam)
        ? productParam
        : prev.product,
    }));
  }, [search]);

  useEffect(() => {
    if (result?.status === "sent") {
      sentRef.current?.focus();
    }
  }, [result]);

  const updateField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setResult(null);

    const res = await submitEnquiry({ ...form, source: "contact form" });
    setSubmitting(false);

    if (res.status === "invalid") {
      setErrors(res.errors);
      const firstErrorField = Object.keys(res.errors)[0];
      formRef.current?.elements.namedItem(firstErrorField)?.focus();
      return;
    }

    setErrors({});
    setResult(res);
    if (res.status === "sent") {
      trackEvent("enquiry_sent", { category: form.category });
      setForm(INITIAL_FORM);
    }
  };

  if (result?.status === "sent") {
    return (
      <div className="sent" ref={sentRef} tabIndex={-1} role="status">
        <h3>Thank you. We have received your enquiry.</h3>
        <p>
          Your reference is <strong>{result.id}</strong>. The right team will
          reply to the email address you gave.
        </p>
        <button
          type="button"
          className="btn line"
          onClick={() => setResult(null)}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const renderField = (name, label, opts = {}) => (
    <div className="field">
      <label htmlFor={`f-${name}`}>
        {label}
        {!opts.req && <small>Optional</small>}
      </label>
      <input
        id={`f-${name}`}
        name={name}
        type={opts.type ?? "text"}
        autoComplete={opts.auto}
        list={opts.list}
        value={String(form[name] ?? "")}
        aria-required={opts.req}
        aria-invalid={!!errors[name]}
        aria-describedby={
          errors[name] ? `e-${name}` : opts.hint ? `h-${name}` : undefined
        }
        onChange={(e) => updateField(name, e.target.value)}
      />
      {opts.hint && !errors[name] && (
        <p className="hint" id={`h-${name}`}>
          {opts.hint}
        </p>
      )}
      {errors[name] && (
        <p className="err" id={`e-${name}`}>
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form ref={formRef} className="form" noValidate onSubmit={handleSubmit}>
      {renderField("name", "Full name", { auto: "name", req: true })}
      {renderField("business", "Business name", { auto: "organization" })}
      {renderField("country", "Country", {
        auto: "country-name",
        req: true,
        list: "countries",
      })}
      {renderField("email", "Email", {
        type: "email",
        auto: "email",
        req: true,
      })}
      {renderField("phone", "Phone number", {
        type: "tel",
        auto: "tel",
        hint: "Include the country code, such as +91",
      })}

      <datalist id="countries">
        {COUNTRY_SUGGESTIONS.map((c) => (
          <option key={c} value={c} />
        ))}
      </datalist>

      <div className="field">
        <label htmlFor="f-category">What is this about?</label>
        <select
          id="f-category"
          name="category"
          value={form.category}
          aria-required
          aria-invalid={!!errors.category}
          aria-describedby={errors.category ? "e-category" : undefined}
          onChange={(e) => updateField("category", e.target.value)}
        >
          <option value="">Choose one</option>
          {ENQUIRY_CATEGORIES.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.label}
            </option>
          ))}
        </select>
        {errors.category && (
          <p className="err" id="e-category">
            {errors.category}
          </p>
        )}
      </div>

      <div className="field wide">
        <label htmlFor="f-product">
          Product of interest<small>Optional</small>
        </label>
        <select
          id="f-product"
          name="product"
          value={form.product}
          onChange={(e) => updateField("product", e.target.value)}
        >
          <option value="">Not sure yet</option>
          {PRODUCTS.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div className="field wide">
        <label htmlFor="f-message">What do you need?</label>
        <textarea
          id="f-message"
          name="message"
          rows={5}
          maxLength={3000}
          value={form.message}
          aria-required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "e-message" : undefined}
          onChange={(e) => updateField("message", e.target.value)}
        />
        {errors.message && (
          <p className="err" id="e-message">
            {errors.message}
          </p>
        )}
      </div>

      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            name="website"
            value={form.website}
            onChange={(e) => updateField("website", e.target.value)}
          />
        </label>
      </div>

      <div className="field wide check">
        <input
          id="f-consent"
          name="consent"
          type="checkbox"
          checked={form.consent}
          aria-invalid={!!errors.consent}
          aria-describedby={errors.consent ? "e-consent" : undefined}
          onChange={(e) => updateField("consent", e.target.checked)}
        />
        <label htmlFor="f-consent">
          I agree that RIA may use these details to reply to my enquiry.{" "}
          <Link href="/privacy">Privacy notice</Link>
        </label>
        {errors.consent && (
          <p className="err" id="e-consent">
            {errors.consent}
          </p>
        )}
      </div>

      {result && (
        <div className="wide">
          <EnquiryAlert data={form} result={result} />
        </div>
      )}

      <div className="wide">
        <button className="btn solid" type="submit" disabled={submitting}>
          {submitting ? "Sending…" : "Send enquiry"}
        </button>
        {form.category && (
          <p className="note">Goes to {getCategoryEmail(form.category)}</p>
        )}
      </div>
    </form>
  );
}
