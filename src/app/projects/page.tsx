import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { publishedProjects } from "@/data/projects";
import { publishedSolutions } from "@/data/solutions";
import { PageHero } from "@/components/ui/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactCTA } from "@/components/ui/contact-cta";
import { SolutionsScene } from "@/components/visuals/page-scenes";
import { ProjectCollection } from "@/components/projects/project-collection";
import { ProjectEmpty } from "@/components/projects/project-empty";
import { SolutionGrid } from "@/components/solutions/solution-card";

export const metadata: Metadata = {
  ...pageMetadata("Projects | ESSCOM Pakistan", "Queue management, CCTV and attendance projects by ESSCOM in Pakistan.", "/projects/"),
  // Kept out of search results until there are real projects to show.
  ...(publishedProjects.length ? {} : { robots: { index: false, follow: true } }),
};
export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="PROJECTS"
        title="Our projects"
        highlight="projects"
        description="Queue management, CCTV and attendance systems at work."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects", href: "/projects/" }]}
        illustration={<SolutionsScene />}
      />
      <SectionWrapper className="section-white" id="project-collection">
        {publishedProjects.length ? (
          <ProjectCollection items={publishedProjects} categories={publishedSolutions.map((item) => ({ id: item.slug, name: item.shortTitle }))} />
        ) : <ProjectEmpty />}
      </SectionWrapper>
      <SectionWrapper>
        <div className="section-top"><SectionHeading eyebrow="SOLUTIONS" title="Systems we supply" /></div>
        <SolutionGrid solutions={publishedSolutions} />
      </SectionWrapper>
      <ContactCTA />
    </>
  );
}
