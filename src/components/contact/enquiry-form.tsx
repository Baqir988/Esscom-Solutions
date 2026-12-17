"use client";
import { Suspense, useCallback, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CircleCheck, MessageCircle } from "lucide-react";
import { emptyEnquiry, enquiryFromParams, enquiryText, validateEnquiry, type EnquiryErrors, type EnquiryValues } from "@/lib/enquiry";
import { whatsappHref } from "@/lib/contact";
import { useHydrated } from "@/hooks/use-hydrated";

type Props = { topics: string[]; whatsapp: string };
type TextField = "name" | "phone" | "organization" | "city" | "product";

/** Builds a WhatsApp message in the browser. Nothing is sent to or stored by this website. */
export function EnquiryForm(props: Props) {
  return (
    <Suspense fallback={<Form {...props} initial={emptyEnquiry} />}>
      <PrefilledForm {...props} />
    </Suspense>
  );
}
function PrefilledForm(props: Props) {
  const params = useSearchParams();
  // A different link starts a fresh form with its own details.
  return <Form key={params?.toString()} {...props} initial={enquiryFromParams(params)} />;
}

function Form({ topics, whatsapp, initial }: Props & { initial: EnquiryValues }) {
  const hydrated = useHydrated();
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sentHref, setSentHref] = useState<string>();
  const formRef = useRef<HTMLFormElement>(null);
  const focusOnce = useCallback((element: HTMLElement | null) => element?.focus(), []);
  const set = (key: keyof EnquiryValues, value: string) => {
    const next = { ...values, [key]: value };
    setValues(next);
    // Once an error is showing, it clears as soon as the answer is right.
    if (errors[key]) setErrors({ ...errors, [key]: validateEnquiry(next)[key] });
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    const first = (["name", "phone", "message"] as const).find((key) => found[key]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const href = whatsappHref(enquiryText(values), whatsapp);
    if (!href) return;
    window.open(href, "_blank", "noopener,noreferrer");
    setSentHref(href);
  };

  if (sentHref)
    return (
      <div className="enquiry-success" role="status" ref={focusOnce} tabIndex={-1}>
        <CircleCheck size={40} strokeWidth={1.5} aria-hidden="true" />
        <h3>Your message is ready in WhatsApp</h3>
        <p>Press send in WhatsApp to finish. If it did not open, use the button below.</p>
        <div className="hero-actions">
          <a className="button button-primary" href={sentHref} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" />Open WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>
          <button type="button" className="button button-secondary" onClick={() => setSentHref(undefined)}>Change my message</button>
        </div>
      </div>
    );

  const topicOptions = values.topic && !topics.includes(values.topic) ? [values.topic, ...topics] : topics;
  const field = (key: TextField, label: string, options: { required?: boolean; type?: string; autoComplete?: string } = {}) => (
    <div className="form-field">
      <label htmlFor={`enquiry-${key}`}>{label}{!options.required && <span className="optional"> (optional)</span>}</label>
      <input
        id={`enquiry-${key}`}
        name={key}
        type={options.type ?? "text"}
        autoComplete={options.autoComplete}
        maxLength={120}
        value={values[key]}
        disabled={!hydrated}
        required={options.required}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `enquiry-${key}-error` : undefined}
        onChange={(event) => set(key, event.target.value)}
      />
      {errors[key] && <p className="field-error" id={`enquiry-${key}-error`}>{errors[key]}</p>}
    </div>
  );
  return (
    <form className="enquiry-form" ref={formRef} onSubmit={submit} noValidate aria-label="Request a quote">
      <div className="form-row">
        {field("name", "Your name", { required: true, autoComplete: "name" })}
        {field("phone", "Phone number", { type: "tel", autoComplete: "tel" })}
      </div>
      <div className="form-row">
        {field("organization", "Organization", { autoComplete: "organization" })}
        {field("city", "City", { autoComplete: "address-level2" })}
      </div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="enquiry-topic">What is it about?<span className="optional"> (optional)</span></label>
          <select id="enquiry-topic" name="topic" value={values.topic} disabled={!hydrated} onChange={(event) => set("topic", event.target.value)}>
            <option value="">Choose a topic</option>
            {topicOptions.map((topic) => <option key={topic}>{topic}</option>)}
          </select>
        </div>
        {field("product", "Product")}
      </div>
      <div className="form-field">
        <label htmlFor="enquiry-message">What do you need?</label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={6}
          maxLength={1500}
          placeholder="For example: 4 cameras for a shop, with night recording."
          value={values.message}
          disabled={!hydrated}
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "enquiry-message-error" : undefined}
          onChange={(event) => set("message", event.target.value)}
        />
        {errors.message && <p className="field-error" id="enquiry-message-error">{errors.message}</p>}
      </div>
      <div className="form-submit">
        <button type="submit" className="button button-primary" disabled={!hydrated}><MessageCircle size={18} aria-hidden="true" />Continue in WhatsApp</button>
        <p>This opens WhatsApp with your message filled in. You can read it before you send it.</p>
      </div>
    </form>
  );
}
