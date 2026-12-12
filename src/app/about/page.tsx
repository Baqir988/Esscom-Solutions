import { pageMetadata } from "@/lib/metadata";
import { Target, Telescope } from "lucide-react";
import { companyIntroduction, proposedDirection } from "@/data/company";
import { publishedSolutions } from "@/data/solutions";
import { PageHero } from "@/components/ui/page-hero";
import { AboutHeroVisual } from "@/components/sections/about-hero-visual";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { PrimaryButton } from "@/components/ui/buttons";
import { ContactCTA } from "@/components/ui/contact-cta";
import { SolutionGrid } from "@/components/solutions/solution-card";
import { IndustrySection } from "@/components/sections/industry-section";
import { ApproachSection } from "@/components/sections/approach-section";

export const metadata = pageMetadata("About ESSCOM | Queue Management Solutions in Pakistan", "Learn about ESSCOM and its queue management technology for customer-facing service environments. Contact our Islamabad or Lahore office to discuss your requirements.", "/about/");
export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT ESSCOM"
        title="About ESSCom Solutions."
        description="ESSCOM provides queue management technology for organizations serving customers at counters and service points."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about/" },
        ]}
        visual={<AboutHeroVisual />}
        actions={
          <PrimaryButton href="/solutions/">
            Explore our solutions
          </PrimaryButton>
        }
      />
      <SectionWrapper className="section-white">
        <div className="split-layout overview-layout">
          <SectionHeading
            eyebrow="ABOUT ESSCOM"
            title="Queue management for customer service."
          />
          <div className="editorial-copy">
            {companyIntroduction.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </SectionWrapper>
      <SectionWrapper>
        <div className="background-panel">
          <div>
            <p className="eyebrow">COMPANY BACKGROUND</p>
            <h2>Technology for organized service.</h2>
          </div>
          <div className="editorial-copy">
            <p>
              ESSCOM’s queue management system brings together ticketing and counter-display concepts for service environments. A suitable configuration starts with understanding the visitor journey, waiting area, and counter workflow.
            </p>
          </div>
        </div>
      </SectionWrapper>
      <SectionWrapper className="section-white">
        <div className="section-top">
          <SectionHeading
            eyebrow="OUR APPROACH"
            title="Start with the way your service works."
          />
        </div>
        <div className="direction-grid">
          <article>
            <Target size={29} strokeWidth={1.5} aria-hidden="true" />
            <h3>Understand the service</h3>
            <p>{proposedDirection.mission}</p>
          </article>
          <article>
            <Telescope size={29} strokeWidth={1.5} aria-hidden="true" />
            <h3>Plan for clear information</h3>
            <p>{proposedDirection.vision}</p>
          </article>
        </div>
      </SectionWrapper>
      <SectionWrapper>
        <div className="section-top">
          <SectionHeading
            eyebrow="IDENTIFIED SOLUTION"
            title="The ESS-Queue Management System."
            description="Explore ticketing and counter-display concepts for customer-facing service environments."
          />
        </div>
        <SolutionGrid solutions={publishedSolutions} />
      </SectionWrapper>
      <ApproachSection />
      <IndustrySection title="Technology considered in its setting." />
      <ContactCTA />
    </>
  );
}
