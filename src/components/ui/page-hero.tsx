import { Container } from "./container";
import { Breadcrumb } from "./breadcrumb";
import { JsonLd } from "./json-ld";
import type { NavigationItem } from "@/types/site";
import type { ReactNode } from "react";
import { deployment } from "@/lib/deployment";
export function PageHero({
  title,
  highlight,
  description,
  breadcrumbs,
  eyebrow,
  illustration,
  actions,
}: {
  title: string;
  /** Part of the title shown in cyan. It must appear in the title word for word. */
  highlight?: string;
  description: string;
  breadcrumbs: NavigationItem[];
  eyebrow?: string;
  /** A looping scene, or a photo inside `photo-stage`. */
  illustration?: ReactNode;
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
  const [before, after] = highlight && title.includes(highlight) ? [title.slice(0, title.indexOf(highlight)), title.slice(title.indexOf(highlight) + highlight.length)] : [title, ""];
  return (
    <section className="page-hero">
      <Container>
        <Breadcrumb items={breadcrumbs} />
        <JsonLd data={breadcrumbStructuredData} />
        <div className={illustration ? "page-hero-grid" : undefined}>
          <div>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1>{before}{highlight && before !== title && <span>{highlight}</span>}{after}</h1>
            <p className="page-hero-description">{description}</p>
            {actions && <div className="hero-actions">{actions}</div>}
          </div>
          {illustration}
        </div>
      </Container>
    </section>
  );
}
