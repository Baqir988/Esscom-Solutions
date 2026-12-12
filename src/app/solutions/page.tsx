import { pageMetadata } from "@/lib/metadata";
import { Check } from "lucide-react";
import { publishedSolutions } from "@/data/solutions";
import { PageHero } from "@/components/ui/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { PrimaryButton } from "@/components/ui/buttons";
import { ContactCTA } from "@/components/ui/contact-cta";
import { ConnectedSystems } from "@/components/ui/connected-systems";
import { SolutionGrid } from "@/components/solutions/solution-card";
import { IndustrySection } from "@/components/sections/industry-section";
import { ApprovedImage } from "@/components/ui/approved-image";
import { solutionMedia } from "@/data/media";

const queueImage = solutionMedia("queue-management");

export const metadata = pageMetadata("Queue Management Solutions for Service Environments | ESSCOM", "Explore ESSCOM queue management technology, ticketing and counter displays for customer-facing service in Islamabad, Lahore and Pakistan.", "/solutions/");
export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="ESSCOM SOLUTIONS"
        title="Queue Management Systems for Customer Service"
        description="Explore ESSCOM queue management technology, including ticketing and counter-display concepts for service environments."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Solutions", href: "/solutions/" },
        ]}
        visual={queueImage ? (
          <figure className="solution-hero-art">
            <ApprovedImage
              image={queueImage}
              label="ESS-Queue Management System"
              visual="queue"
              sizes="(max-width: 699px) 100vw, 42vw"
              priority
            />
            <figcaption>{queueImage.caption}</figcaption>
          </figure>
        ) : <ConnectedSystems />}
        actions={
          <PrimaryButton href="#solution-categories">
            Explore the categories
          </PrimaryButton>
        }
      />
      <SectionWrapper className="section-white" id="solution-categories">
        <div className="section-top">
          <SectionHeading
            eyebrow="THE SOLUTION DIRECTORY"
            title="Start with what your organization needs to do."
            description="Browse queue ticketing and counter-display concepts for banking, healthcare and public service environments."
          />
        </div>
        <SolutionGrid solutions={publishedSolutions} detailed />
        <p className="content-note">
          Contact ESSCOM to discuss the queue management equipment and service flow that fit your organization.
        </p>
      </SectionWrapper>
      <IndustrySection />
      <SectionWrapper className="section-white">
        <div className="split-layout integration-layout">
          <ConnectedSystems />
          <div className="editorial-copy">
            <SectionHeading
              eyebrow="WHY INTEGRATION MATTERS"
              title="Individual devices. A shared environment."
            />
            <p>
              Technology rarely operates in isolation. A service area may need ticket issuing, a queue display, and visitor information. Considering how those parts fit the service flow can help identify requirements and boundaries before equipment is selected.
            </p>
            <p>
              An integrated view is a planning approach, not a promise that
              every device or software platform will connect automatically. The
              interfaces, information flows, and responsibilities need to be
              confirmed for the actual system.
            </p>
            <ul className="capability-highlights">
              {[
                "Review the workflow as well as the equipment",
                "Check compatibility with existing systems",
                "Define the scope and operating requirements",
              ].map((item) => (
                <li key={item}>
                  <Check size={17} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionWrapper>
      <ContactCTA
        title="Start with your operational requirements."
        description="Explore a solution guide or view ESSCOM contact information as the next step in understanding a suitable system."
      />
    </>
  );
}
