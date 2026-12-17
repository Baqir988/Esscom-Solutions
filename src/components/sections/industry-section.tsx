import { Building2, Factory, GraduationCap, HeartPulse, Landmark, Store } from "lucide-react";
import { industries } from "@/data/industries";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";

const icons = { bank: Landmark, health: HeartPulse, public: Building2, retail: Store, education: GraduationCap, industry: Factory };

export function IndustrySection({ title = "Where these systems are used", className = "" }: { title?: string; className?: string }) {
  return (
    <SectionWrapper className={className}>
      <div className="section-top">
        <SectionHeading eyebrow="INDUSTRIES" title={title} />
      </div>
      <div className="industry-grid">
        {industries.map((industry) => {
          const Icon = icons[industry.icon];
          return (
            <article className="industry-card" key={industry.id}>
              <Icon size={27} strokeWidth={1.5} aria-hidden="true" />
              <h3>{industry.title}</h3>
              <p>{industry.description}</p>
            </article>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
