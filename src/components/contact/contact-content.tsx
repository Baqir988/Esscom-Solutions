import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { publicCategories } from "@/data/products";
import type { SiteContact } from "@/types/site";
import { contactActions, directionsHref, normalizePhone } from "@/lib/contact";
import { PageHero } from "@/components/ui/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { FAQList } from "@/components/ui/faq-list";
import { ContactActions } from "@/components/ui/contact-actions";
import { OfficesMap } from "@/components/visuals/offices-map";
import { EnquiryForm } from "./enquiry-form";

const icons = { phone: Phone, whatsapp: MessageCircle, email: Mail };
const titles = { phone: "Phone", whatsapp: "WhatsApp", email: "Email" };
const faqs = [
  { question: "What should I include in my message?", answer: "Tell us what you want to do, roughly how many people, doors, counters or cameras are involved, and your city. Photos or a simple sketch of the space help too." },
  { question: "How do I get a price?", answer: "Prices depend on the model, quantity and scope, so we quote each request individually. Send the form on this page or call us during office hours." },
  { question: "Can you confirm a product’s specifications?", answer: "Yes. Send us the product name and we will confirm the current model and its specifications before you order." },
  { question: "Do you work outside Islamabad and Lahore?", answer: "Our offices are in Islamabad and Lahore, and we take enquiries from other cities in Pakistan. Tell us your city and we will explain what is possible." },
];

export function ContactContent({ contact = siteConfig.contact }: { contact?: SiteContact }) {
  const actions = contactActions({ kind: "general" }, contact);
  const offices = contact.offices?.filter((office) => office.name.trim() && office.address.trim()) ?? [];
  const locations = offices.length ? offices : contact.address?.trim()
    ? [{ name: "Office", address: contact.address, mapsUrl: contact.mapsUrl }]
    : [];
  const whatsapp = normalizePhone(contact.whatsapp);
  const value = { phone: contact.phoneDisplay ?? contact.phone, whatsapp: contact.phoneDisplay ?? contact.whatsapp, email: contact.email };
  return (
    <>
      <PageHero
        eyebrow="CONTACT ESSCOM"
        title="Tell us what you need"
        description="Send an enquiry, call us or visit our offices in G-14 Islamabad and Wapda Town Lahore."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us", href: "/contact/" }]}
        actions={actions.length > 0 && <ContactActions contact={contact} />}
      />
      <SectionWrapper className="section-white" id="enquiry" aria-labelledby="enquiry-heading">
        <div className="contact-layout">
          {whatsapp && (
            <div>
              <SectionHeading id="enquiry-heading" eyebrow="GET A QUOTE" title="Send us your enquiry" description="Fill in what you know. We will come back to you with questions, options and a quotation." />
              <EnquiryForm topics={publicCategories.map((category) => category.shortTitle)} whatsapp={whatsapp} />
            </div>
          )}
          <div className="contact-side">
            <h2 id={whatsapp ? undefined : "enquiry-heading"}>Contact details</h2>
            {actions.map((action) => {
              const Icon = icons[action.id];
              return (
                <article className="contact-card" key={action.id}>
                  <Icon size={22} aria-hidden="true" />
                  <div>
                    <h3>{titles[action.id]}</h3>
                    <a href={action.href} aria-label={`${action.label}: ${value[action.id]}`}>{value[action.id]}</a>
                  </div>
                </article>
              );
            })}
            {siteConfig.openingHours.length > 0 && (
              <article className="contact-card">
                <Clock size={22} aria-hidden="true" />
                <div>
                  <h3>Office hours</h3>
                  {siteConfig.openingHours.map((row) => <p key={row.label}>{row.label}: {row.display}</p>)}
                  <p>Sunday: Closed</p>
                </div>
              </article>
            )}
          </div>
        </div>
      </SectionWrapper>
      {locations.length > 0 && (
        <SectionWrapper id="offices" aria-labelledby="offices-heading">
          <SectionHeading id="offices-heading" eyebrow="OUR OFFICES" title="Visit us in Islamabad or Lahore" />
          <div className="offices-layout">
            <div className="office-cards">
              {locations.map((office) => {
                const directions = directionsHref(office.mapsUrl ?? undefined);
                return (
                  <article className="contact-card office-card" key={office.name}>
                    <MapPin size={22} aria-hidden="true" />
                    <div>
                      <h3>{office.name}</h3>
                      <address>{office.address}</address>
                      {directions && (
                        <a className="button button-secondary" href={directions} target="_blank" rel="noopener noreferrer">
                          Get directions<span className="sr-only"> to the {office.name} (opens Google Maps in a new tab)</span>
                          <ArrowUpRight size={17} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
            <OfficesMap offices={offices} />
          </div>
        </SectionWrapper>
      )}
      <SectionWrapper className="section-white" aria-labelledby="contact-faq-heading">
        <div className="split-layout faq-layout">
          <SectionHeading id="contact-faq-heading" eyebrow="COMMON QUESTIONS" title="Before you get in touch" />
          <div>
            <FAQList items={faqs} />
            <p className="content-note">Please do not send passwords, access codes or detailed security layouts in your first message.</p>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
