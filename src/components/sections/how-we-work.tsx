import { publicProcessSteps } from "@/data/company";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";

export function HowWeWork({ className }: { className?: string }) {
  return (
    <SectionWrapper className={className} aria-labelledby="how-we-work-heading">
      <SectionHeading id="how-we-work-heading" eyebrow="HOW WE WORK" title="From first call to clear quotation" description="You do not need to know the technical terms. Explain the problem and we will take it from there." />
      <ol className="process-timeline">
        {publicProcessSteps.map((step, index) => (
          <li className="process-step" key={step.title}>
            <span className="process-dot" aria-hidden="true">{index + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </SectionWrapper>
  );
}
