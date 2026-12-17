import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { companyIntroduction } from "@/data/company";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/container";
import { PrimaryButton, SecondaryButton } from "@/components/ui/buttons";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactCTA } from "@/components/ui/contact-cta";
import { HeroScene } from "@/components/visuals/hero-scene";
import { OfficesMap } from "@/components/visuals/offices-map";
import { CapabilitiesSection } from "@/components/sections/capabilities-section";
import { HowWeWork } from "@/components/sections/how-we-work";
import { EquipmentSection } from "@/components/sections/equipment-section";
import { IndustrySection } from "@/components/sections/industry-section";
import { CompanyStats } from "@/components/sections/company-stats";
import { ProjectPreview } from "@/components/sections/project-preview";
import { ClientLogoStrip } from "@/components/sections/client-logo-strip";

export const metadata = pageMetadata(
  "Queue Management, Biometric & CCTV in Islamabad | ESSCOM",
  "ESSCOM supplies queue management systems, biometric attendance, CCTV, POS and digital signage in Islamabad, Lahore and across Pakistan. Contact us for a quote.",
  "/",
);
export default function Home() {
  const cities = (siteConfig.contact.offices ?? []).flatMap((office) => office.city ?? []);
  return (
    <>
      <section className="home-hero">
        <Container>
          <div className="hero-grid">
            <div className="hero-copy">
              <h1>Queue Management, Biometric &amp; CCTV <span>Systems in Pakistan</span></h1>
              <p className="hero-description">
                Organise your service counters, record attendance accurately and see what is happening on site. Tell us what you need and we will help you choose the right system.
              </p>
              <div className="hero-actions">
                <PrimaryButton href="/contact/#enquiry">Get a Quote</PrimaryButton>
                <SecondaryButton href="/solutions/">Explore Solutions</SecondaryButton>
              </div>
              <p className="hero-footnote"><MapPin size={17} aria-hidden="true" />Offices in {cities.join(" and ")}</p>
            </div>
            <HeroScene />
          </div>
        </Container>
      </section>
      <CapabilitiesSection className="section-white" id="core-solutions" />
      <CompanyStats />
      <HowWeWork />
      <EquipmentSection className="section-white" />
      <IndustrySection />
      <SectionWrapper className="section-white">
        <div className="solar-teaser">
          <div>
            <p className="eyebrow">FREE TOOL</p>
            <h2>How much solar do you need?</h2>
            <p>List your fans, lights and appliances to see your daily use, a suitable inverter size and a range for the number of panels.</p>
          </div>
          <PrimaryButton href="/solar-load-calculator/">Open the solar calculator</PrimaryButton>
        </div>
      </SectionWrapper>
      <ProjectPreview />
      <ClientLogoStrip />
      <SectionWrapper>
        <div className="split-layout">
          <div className="editorial-copy">
            <SectionHeading eyebrow="ABOUT ESSCOM" title={`Based in ${cities.join(" and ")}`} />
            {companyIntroduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <Link className="text-link" href="/about/">More about us <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
          <OfficesMap />
        </div>
      </SectionWrapper>
      <ContactCTA />
    </>
  );
}
