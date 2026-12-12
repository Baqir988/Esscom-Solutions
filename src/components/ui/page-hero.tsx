import { Container } from "./container";
import { Breadcrumb } from "./breadcrumb";
import type { NavigationItem } from "@/types/site";
import type { ReactNode } from "react";
import { deployment } from "@/lib/deployment";
export function PageHero({
  title,
  description,
  breadcrumbs,
  eyebrow,
  visual,
  actions,
}: {
  title: string;
  description: string;
  breadcrumbs: NavigationItem[];
  eyebrow?: string;
  visual?: ReactNode;
  actions?: ReactNode;
}) {
  const breadcrumbStructuredData = deployment.indexable && deployment.url === "https://esscom.com.pk"
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.label,
          item: new URL(item.href, deployment.url).href,
        })),
      }
    : undefined;
  return (
    <section className="page-hero">
      <Container>
        <Breadcrumb items={breadcrumbs} />
        {breadcrumbStructuredData && (
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData).replace(/</g, "\\u003c") }} />
        )}
        <div className={visual ? "page-hero-grid" : undefined}>
          <div>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1>{title}</h1>
            <p className="page-hero-description">{description}</p>
            {actions && <div className="hero-actions">{actions}</div>}
          </div>
          {visual}
        </div>
      </Container>
    </section>
  );
}
