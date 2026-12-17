import { pageMetadata } from "@/lib/metadata";
import { companyIntroduction } from "@/data/company";
import { publishedSolutions } from "@/data/solutions";
import { PageHero } from "@/components/ui/page-hero";
import { ProcessScene } from "@/components/visuals/page-scenes";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { PrimaryButton } from "@/components/ui/buttons";
import { ContactCTA } from "@/components/ui/contact-cta";
import { SolutionGrid } from "@/components/solutions/solution-card";
import { IndustrySection } from "@/components/sections/industry-section";
import { HowWeWork } from "@/components/sections/how-we-work";
import { CompanyStats } from "@/components/sections/company-stats";
import { OfficesMap } from "@/components/visuals/offices-map";

export const metadata = pageMetadata("About ESSCOM | Queue, Attendance & CCTV in Islamabad", "ESSCOM supplies queue management, biometric attendance and CCTV systems from its main office in G-14 Islamabad and a second office in Wapda Town Lahore.", "/about/");
export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT US"
        title="About ESSCOM"
        highlight="ESSCOM"
        description="We help organizations in Pakistan run calmer counters, accurate attendance and safer sites."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us", href: "/about/" }]}
        illustration={<ProcessScene />}
        actions={<PrimaryButton href="/solutions/">Explore our solutions</PrimaryButton>}
      />
      <SectionWrapper className="section-white">
        <div className="split-layout">
          <div className="editorial-copy">
            <SectionHeading eyebrow="WHO WE ARE" title="Practical systems, explained simply" />
            {companyIntroduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <OfficesMap />
        </div>
      </SectionWrapper>
      <CompanyStats />
      <HowWeWork />
      <SectionWrapper className="section-white">
        <div className="section-top">
          <SectionHeading eyebrow="SOLUTIONS" title="What we know best" />
        </div>
        <SolutionGrid solutions={publishedSolutions} />
      </SectionWrapper>
      <IndustrySection title="Who we can help" />
      <ContactCTA />
    </>
  );
}
