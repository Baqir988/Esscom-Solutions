import { featuredCatalogItems, publishedProducts } from "@/data/products";
import { ProductGrid } from "@/components/catalog/product-card";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { SecondaryButton } from "@/components/ui/buttons";

export function EquipmentSection({ className }: { className?: string }) {
  if (!featuredCatalogItems.length) return null;
  return (
    <SectionWrapper className={className}>
      <div className="section-top">
        <SectionHeading eyebrow="FROM THE CATALOG" title="A few places to start" description="One product from each of our main categories." />
        <SecondaryButton href="/products/" arrow>Browse all {publishedProducts.length} products</SecondaryButton>
      </div>
      <ProductGrid items={featuredCatalogItems} />
    </SectionWrapper>
  );
}
