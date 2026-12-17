import { PrimaryButton } from "./buttons";
import { Container } from "./container";
import { ContactActions } from "./contact-actions";
import { enquiryHref, type Inquiry } from "@/lib/contact";

export function ContactCTA({
  inquiry,
  topic,
  title = "Tell us what you need. We will help you plan it.",
  description = "Share your requirement and city, and we will reply with suitable options and a quotation.",
}: {
  inquiry?: Inquiry;
  /** Pre-selects the topic on the enquiry form. */
  topic?: string;
  title?: string;
  description?: string;
}) {
  return (
    <section className="final-cta section-navy">
      <Container>
        <div className="final-cta-inner">
          <div>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          <div className="cta-actions">
            <PrimaryButton href={topic ? enquiryHref({ topic }) : "/contact/#enquiry"} rel={topic ? "nofollow" : undefined}>Get a quote</PrimaryButton>
            <ContactActions inquiry={inquiry} secondary />
          </div>
        </div>
      </Container>
    </section>
  );
}
