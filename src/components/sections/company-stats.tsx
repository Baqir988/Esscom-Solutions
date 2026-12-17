import { companyStats } from "@/data/company";
import { SectionWrapper } from "@/components/ui/section-wrapper";

/** Hidden until real company figures are added to src/data/company.ts. */
export function CompanyStats() {
  if (!companyStats.length) return null;
  return (
    <SectionWrapper className="section-navy">
      <dl className="company-stats">
        {companyStats.map((stat) => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}
      </dl>
    </SectionWrapper>
  );
}
