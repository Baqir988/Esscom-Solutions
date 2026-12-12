import { pageMetadata } from "@/lib/metadata";
import { Building2, Network } from "lucide-react";
import { publishedClients } from "@/data/clients";
import { publishedPartners } from "@/data/partners";
import { PageHero } from "@/components/ui/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactCTA } from "@/components/ui/contact-cta";
import { IndustrySection } from "@/components/sections/industry-section";
import { RelationshipGrid } from "@/components/sections/relationship-grid";
import { ProjectPreview } from "@/components/sections/project-preview";
export const metadata = pageMetadata("Clients & Technology Partners | ESSCOM Pakistan", "Contact ESSCOM to discuss a technology project, client inquiry or potential business partnership in Islamabad, Lahore and Pakistan.", "/clients-partners/");
export default function ClientsPartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="BUSINESS RELATIONSHIPS"
        title="Clients, industries & technology partners."
        description="Relevant technology begins with an understanding of the organizations and environments it serves."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Clients & Partners", href: "/clients-partners/" },
        ]}
      />
      <IndustrySection />
      <SectionWrapper className="section-white">
        <div className="section-top">
          <SectionHeading
            eyebrow="OUR CLIENTS"
            title="References built on clear attribution."
            description="Contact ESSCOM to discuss your organization’s needs and project requirements."
          />
        </div>
        {publishedClients.length ? (
          <RelationshipGrid items={publishedClients} />
        ) : (
          <div className="relationship-pending">
            <Building2 size={30} aria-hidden="true" />
            <div>
              <h3>Discuss a project with ESSCOM.</h3>
              <p>
                Share the application, organization and technology requirements you would like to discuss.
              </p>
            </div>
          </div>
        )}
      </SectionWrapper>
      <SectionWrapper>
        <div className="section-top">
          <SectionHeading
            eyebrow="TECHNOLOGY PARTNERS"
            title="Relationships with a defined role."
            description="Get in touch to discuss a technology partnership or business collaboration."
          />
        </div>
        {publishedPartners.length ? (
          <RelationshipGrid items={publishedPartners} />
        ) : (
          <div className="relationship-pending">
            <Network size={30} aria-hidden="true" />
            <div>
              <h3>Explore a business partnership.</h3>
              <p>
                Contact ESSCOM to introduce your organization and the partnership you have in mind.
              </p>
            </div>
          </div>
        )}
      </SectionWrapper>
      <ProjectPreview />
      <ContactCTA
        title="Explore technology for your organization."
        description="Discover solution applications across workplaces, service environments, and commercial spaces."
      />
    </>
  );
}
