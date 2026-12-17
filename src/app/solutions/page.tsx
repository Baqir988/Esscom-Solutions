import { pageMetadata } from "@/lib/metadata";
import { publishedSolutions } from "@/data/solutions";
import { solutionMedia } from "@/data/media";
import { PageHero } from "@/components/ui/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { PrimaryButton } from "@/components/ui/buttons";
import { ContactCTA } from "@/components/ui/contact-cta";
import { SolutionGrid } from "@/components/solutions/solution-card";
import { ProductCategoryDirectory } from "@/components/catalog/category-directory";
import { HowWeWork } from "@/components/sections/how-we-work";
import { IndustrySection } from "@/components/sections/industry-section";
import { ApprovedImage } from "@/components/ui/approved-image";

const heroImage = solutionMedia("queue-management");

export const metadata = pageMetadata("Queue, CCTV & Biometric Solutions in Pakistan | ESSCOM", "Compare ESSCOM solutions for queue management, CCTV surveillance and biometric attendance in Islamabad, Lahore and across Pakistan, with clear guides for each.", "/solutions/");
export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="SOLUTIONS"
        title="Queue, CCTV and attendance solutions"
        description="Simple guides to the systems we supply: what they do, where they fit and what to think about before you buy."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions/" }]}
        visual={heroImage && (
          <figure className="solution-hero-art">
            <ApprovedImage image={heroImage} label="ESS-Queue Management System" visual="queue" sizes="(max-width: 699px) 100vw, 42vw" priority />
            <figcaption>{heroImage.caption}</figcaption>
          </figure>
        )}
        actions={<PrimaryButton href="#solution-categories">See the solutions</PrimaryButton>}
      />
      <SectionWrapper className="section-white" id="solution-categories">
        <div className="section-top">
          <SectionHeading eyebrow="CHOOSE A SOLUTION" title="What would you like to improve?" />
        </div>
        <SolutionGrid solutions={publishedSolutions} detailed />
      </SectionWrapper>
      <SectionWrapper>
        <div className="section-top">
          <SectionHeading eyebrow="MORE EQUIPMENT" title="Looking for something else?" description="Our catalog also covers point of sale, displays, gates, solar, power backup and office equipment." />
        </div>
        <ProductCategoryDirectory />
      </SectionWrapper>
      <HowWeWork className="section-white" />
      <IndustrySection />
      <ContactCTA title="Not sure which system you need?" />
    </>
  );
}
