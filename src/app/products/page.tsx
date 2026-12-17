import { pageMetadata } from "@/lib/metadata";
import { catalogItems } from "@/data/products";
import { PageHero } from "@/components/ui/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { CatalogHeroVisual } from "@/components/catalog/catalog-hero-visual";
import { PrimaryButton } from "@/components/ui/buttons";
import { ContactCTA } from "@/components/ui/contact-cta";
import { ProductCatalog } from "@/components/catalog/product-catalog";
import { ProductCategoryDirectory } from "@/components/catalog/category-directory";

export const metadata = pageMetadata("Security, Queue, POS & Office Equipment | ESSCOM Pakistan", "Search ESSCOM products: queue kiosks, biometric terminals, CCTV cameras, POS machines, LED screens, gates and solar equipment. Compare models and request a quote.", "/products/");
export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="PRODUCTS"
        title="Business technology and equipment"
        description="Search the catalog, compare models side by side and ask for a quotation on anything you see."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products", href: "/products/" }]}
        visual={<CatalogHeroVisual />}
        actions={<PrimaryButton href="#equipment-catalog">Search the catalog</PrimaryButton>}
      />
      <SectionWrapper id="equipment-catalog" className="section-white">
        <div className="section-top">
          <SectionHeading eyebrow="CATALOG" title="Find a product" description="Tick “Compare” on two or three products from the same category to see their specifications together." />
        </div>
        <ProductCatalog items={catalogItems} />
      </SectionWrapper>
      <SectionWrapper>
        <div className="section-top">
          <SectionHeading eyebrow="CATEGORIES" title="Browse by category" />
        </div>
        <ProductCategoryDirectory />
      </SectionWrapper>
      <ContactCTA title="Cannot find what you need?" description="Send us the product name or a photo and we will tell you what we can offer." />
    </>
  );
}
