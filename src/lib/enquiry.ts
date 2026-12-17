import { siteConfig } from "../data/site";

export type EnquiryValues = {
  name: string;
  phone: string;
  organization: string;
  city: string;
  topic: string;
  product: string;
  message: string;
};
export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;

export const emptyEnquiry: EnquiryValues = { name: "", phone: "", organization: "", city: "", topic: "", product: "", message: "" };
const limits = { product: 120, topic: 80, message: 1500 };

/** Reads pre-filled values from the page address. Lengths are capped because anyone can edit a link. */
export function enquiryFromParams(params: { get(name: string): string | null } | null): EnquiryValues {
  const read = (key: keyof typeof limits) => (params?.get(key) ?? "").slice(0, limits[key]).trim();
  return { ...emptyEnquiry, product: read("product"), topic: read("topic"), message: read("message") };
}

export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (values.name.trim().length < 2) errors.name = "Enter your name so we know who to reply to.";
  const digits = values.phone.replace(/\D/g, "");
  if (values.phone.trim() && (!/^[+\d\s().-]+$/.test(values.phone.trim()) || digits.length < 7 || digits.length > 15))
    errors.phone = "Enter a valid phone number, for example 0300 1234567, or leave this empty.";
  if (values.message.trim().length < 10) errors.message = "Tell us a little more about what you need (at least 10 characters).";
  return errors;
}

/** The text that opens in WhatsApp. Empty fields are left out. */
export function enquiryText(values: EnquiryValues) {
  const line = (label: string, value: string) => (value.trim() ? [`${label}: ${value.trim()}`] : []);
  return [
    `Hello ${siteConfig.name},`,
    "",
    values.message.trim(),
    "",
    ...line("Product", values.product),
    ...line("Topic", values.topic),
    ...line("Name", values.name),
    ...line("Organization", values.organization),
    ...line("City", values.city),
    ...line("Phone", values.phone),
  ].join("\n").trim();
}
