import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PrimaryButton, SecondaryButton } from "@/components/ui/buttons";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { PortfolioVisual } from "@/components/sections/portfolio-visual";
import { ConnectedSystems } from "@/components/ui/connected-systems";
import { ContactCTA } from "@/components/ui/contact-cta";
import { ProductCategoryDirectory } from "@/components/catalog/category-directory";
import { IndustrySection } from "@/components/sections/industry-section";
import { EquipmentSection } from "@/components/sections/equipment-section";
import { ProjectPreview } from "@/components/sections/project-preview";
import { ClientPartnerPreview } from "@/components/sections/client-partner-preview";
import { WhyEsscom } from "@/components/sections/why-esscom";
import { companyIntroduction, capabilityHighlights } from "@/data/company";

export const metadata = pageMetadata(
  "Queue Management, Biometric Attendance & CCTV Systems in Pakistan | ESSCOM",
  "ESSCOM supplies queue management systems, biometric attendance, CCTV, POS and digital signage solutions in Islamabad, Lahore and across Pakistan. Contact us for a quote.",
  "/",
);
export default function Home() {
  return (
    <>
      <section className="home-hero">
        <Container>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow">
                <span /> TECHNOLOGY WITH PURPOSE
              </p>
              <h1>
                Queue Management &amp;
                <br />
                <span>Security Technology in Pakistan</span>
              </h1>
              <p className="hero-description">
                ESSCOM’s ESS-Queue Management System helps organizations plan ticketing and counter service flow. Explore queue management, biometric attendance, access control, CCTV, POS and digital signage categories, and contact our Islamabad or Lahore office to discuss your requirements.
              </p>
              <div className="hero-actions">
                <PrimaryButton href="/products/">
                  Explore Equipment
                </PrimaryButton>
                <SecondaryButton href="/about/">
                  About ESSCOM <ArrowRight size={18} aria-hidden="true" />
                </SecondaryButton>
              </div>
              <div className="hero-footnote">
                <span className="small-rule" />
                Queue management <span aria-hidden="true">/</span> Biometric attendance <span aria-hidden="true">/</span> CCTV <span aria-hidden="true">/</span> Digital signage
              </div>
            </div>
            <PortfolioVisual />
          </div>
          <div className="hero-bottom">
            <span>
              QUEUE MANAGEMENT &amp; BUSINESS TECHNOLOGY <span className="hero-bottom-separator">/</span> ISLAMABAD &amp; LAHORE
            </span>
            <Link href="#core-solutions">
              Discover the possibilities{" "}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
      <SectionWrapper
        id="core-solutions"
        aria-labelledby="core-solutions-heading"
      >
        <div className="section-top">
          <SectionHeading
            eyebrow="EXPLORE THE CATALOG"
            title="Technology for service, security and business operations."
            description="Explore queue management systems alongside equipment categories for attendance, access control, CCTV surveillance, point-of-sale and digital signage. Contact ESSCOM to discuss your organization’s needs."
            id="core-solutions-heading"
          />
          <Link className="text-link" href="/products/">
            Explore the product catalog <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ProductCategoryDirectory limit={6} />
        <div className="catalog-browse-footer"><span>Explore all documented equipment categories</span><Link className="button button-secondary" href="/products/">Open complete catalog <ArrowRight size={17}/></Link></div>
      </SectionWrapper>
      <SectionWrapper className="section-white">
        <div className="split-layout about-intro">
          <ConnectedSystems />
          <div className="editorial-copy">
            <SectionHeading
              eyebrow="ABOUT ESSCOM"
              title="Queue management for customer-facing service."
            />
            {companyIntroduction.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <ul className="capability-highlights">
              {capabilityHighlights.map((text) => (
                <li key={text}>
                  <Check size={17} aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
            <SecondaryButton href="/about/" arrow>
              Learn more about ESSCOM
            </SecondaryButton>
          </div>
        </div>
      </SectionWrapper>
      <IndustrySection />
      <WhyEsscom />
      <EquipmentSection />
      <ProjectPreview fallback />
      <ClientPartnerPreview />
      <ContactCTA />
    </>
  );
}
