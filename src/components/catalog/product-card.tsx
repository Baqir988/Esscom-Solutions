import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import type { CatalogItem } from "@/types/catalog";
import { ApprovedImage } from "@/components/ui/approved-image";

export function ProductCard({ item, action, showCategory = true }: { item: CatalogItem; action?: ReactNode; showCategory?: boolean }) {
  const specs = item.specs?.slice(0, 3) ?? [];
  return (
    <article className="equipment-card catalog-card">
      <Link href={item.href} className="catalog-card-image" tabIndex={-1} aria-hidden="true">
        <ApprovedImage image={item.image} label={item.name} visual={item.visual} />
      </Link>
      <div className="equipment-copy">
        {showCategory && <p className="category-badge">{item.category}</p>}
        <h3><Link href={item.href}>{item.name}</Link></h3>
        <p>{item.description}</p>
        {specs.length > 0 && (
          <dl className="card-specs">
            {specs.map((spec) => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}
          </dl>
        )}
        {action}
        <div className="catalog-card-actions">
          <Link className="text-link" href={item.href} aria-label={`View details for ${item.name}`}>
            View details <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          {item.quoteHref && (
            <Link className="button button-quiet" href={item.quoteHref} rel="nofollow" prefetch={false} aria-label={`Request quote for ${item.name}`}>Request quote</Link>
          )}
        </div>
      </div>
    </article>
  );
}
export function ProductGrid({ items, showCategory }: { items: CatalogItem[]; showCategory?: boolean }) {
  return (
    <div className="equipment-grid">
      {items.map((item) => <ProductCard item={item} key={item.id} showCategory={showCategory} />)}
    </div>
  );
}
