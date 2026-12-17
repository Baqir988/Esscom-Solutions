import { organizations } from "@/data/organizations";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { ApprovedImage } from "@/components/ui/approved-image";

/** Logos from src/data/clients.ts and partners.ts. Hidden while there are no approved records. */
export function ClientLogoStrip() {
  if (!organizations.length) return null;
  return (
    <SectionWrapper className="section-white">
      <SectionHeading eyebrow="CLIENTS & PARTNERS" title="Organizations we work with" />
      <ul className="logo-strip">
        {organizations.map((item) => (
          <li key={item.id}><ApprovedImage image={item.logo} label={item.name} sizes="180px" /></li>
        ))}
      </ul>
    </SectionWrapper>
  );
}
