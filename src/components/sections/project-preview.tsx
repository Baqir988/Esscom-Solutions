import { publishedProjects } from "@/data/projects";
import { publishedSolutions } from "@/data/solutions";
import { ProjectGrid } from "@/components/projects/project-card";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { SecondaryButton } from "@/components/ui/buttons";

/** Hidden until src/data/projects.ts has approved records. */
export function ProjectPreview({ solutionId }: { solutionId?: string }) {
  const items = publishedProjects.filter((project) => !solutionId || project.solutionIds.includes(solutionId)).slice(0, 3);
  if (!items.length) return null;
  return (
    <SectionWrapper className="section-white">
      <div className="section-top">
        <SectionHeading eyebrow="PROJECTS" title="Recent work" />
        <SecondaryButton href="/projects/" arrow>View all projects</SecondaryButton>
      </div>
      <ProjectGrid items={items} categories={publishedSolutions.map((item) => ({ id: item.slug, name: item.shortTitle }))} />
    </SectionWrapper>
  );
}
