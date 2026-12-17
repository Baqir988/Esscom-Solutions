import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { Handshake } from "lucide-react";
import { publishedClients } from "@/data/clients";
import { publishedPartners } from "@/data/partners";
import { PageHero } from "@/components/ui/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { PrimaryButton } from "@/components/ui/buttons";
import { ContactCTA } from "@/components/ui/contact-cta";
import { IndustrySection } from "@/components/sections/industry-section";
import { ProcessScene } from "@/components/visuals/page-scenes";
import { RelationshipGrid } from "@/components/sections/relationship-grid";
import { ProjectPreview } from "@/components/sections/project-preview";

const hasRecords = publishedClients.length + publishedPartners.length > 0;

export const metadata: Metadata = {
  ...pageMetadata("Clients & Partners | ESSCOM Pakistan", "Organizations ESSCOM works with in Islamabad, Lahore and across Pakistan.", "/clients-partners/"),
  // Kept out of search results until there are real records to show.
  ...(hasRecords ? {} : { robots: { index: false, follow: true } }),
};
export default function ClientsPartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="CLIENTS & PARTNERS"
        title="Who we work with"
        highlight="work with"
        description="Clients and technology partners across Pakistan."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Clients & Partners", href: "/clients-partners/" }]}
        illustration={<ProcessScene />}
      />
      {publishedClients.length > 0 && (
        <SectionWrapper className="section-white">
          <div className="section-top"><SectionHeading eyebrow="CLIENTS" title="Our clients" /></div>
          <RelationshipGrid items={publishedClients} />
        </SectionWrapper>
      )}
      {publishedPartners.length > 0 && (
        <SectionWrapper>
          <div className="section-top"><SectionHeading eyebrow="PARTNERS" title="Technology partners" /></div>
          <RelationshipGrid items={publishedPartners} />
        </SectionWrapper>
      )}
      {!hasRecords && (
        <SectionWrapper className="section-white">
          <div className="collection-empty">
            <Handshake size={38} strokeWidth={1.4} aria-hidden="true" />
            <h2>Interested in working together?</h2>
            <p>We name clients and partners only with their permission. If you would like to buy from us or work with us, please get in touch.</p>
            <PrimaryButton href="/contact/#enquiry">Get in touch</PrimaryButton>
          </div>
        </SectionWrapper>
      )}
      <ProjectPreview />
      <IndustrySection />
      <ContactCTA />
    </>
  );
}
