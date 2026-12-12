import { featuredCatalogItems, publishedProducts } from "@/data/products";
import { ProductGrid } from "@/components/catalog/product-card";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { SecondaryButton } from "@/components/ui/buttons";
export function EquipmentSection() {
  return (
    <SectionWrapper>
      <div className="section-top">
        <SectionHeading
          eyebrow="EQUIPMENT IN FOCUS"
          title="The components behind the solution."
          description={
            publishedProducts.length
              ? "Explore equipment categories commonly used in modern business operations."
              : "Explore equipment categories for business operations."
          }
        />
        <SecondaryButton href="/products/" arrow>
          Explore the catalog
        </SecondaryButton>
      </div>
      <ProductGrid items={featuredCatalogItems} />
    </SectionWrapper>
  );
}
