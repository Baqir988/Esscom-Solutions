import { pageMetadata } from "@/lib/metadata";
import { catalogItems, publishedProducts } from "@/data/products";
import { PageHero } from "@/components/ui/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { CatalogHeroVisual } from "@/components/catalog/catalog-hero-visual";
import { PrimaryButton } from "@/components/ui/buttons";
import { ContactCTA } from "@/components/ui/contact-cta";
import { ProductCatalog } from "@/components/catalog/product-catalog";
import { ProductCategoryDirectory } from "@/components/catalog/category-directory";
export const metadata = pageMetadata("Business Technology Products & Equipment | ESSCOM Pakistan", "Explore queue management equipment and business technology categories for attendance, access control, CCTV surveillance, POS and digital signage.", "/products/");
export default function ProductsPage() {
  const hasProducts = publishedProducts.length > 0;
  return (
    <>
      <PageHero
        eyebrow="PRODUCTS & EQUIPMENT"
        title="Explore Business Technology & Equipment"
        description="Browse equipment categories for customer flow, attendance, access, surveillance, retail and workplace operations. Contact ESSCOM to discuss your requirements."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products/" },
        ]}
        visual={<CatalogHeroVisual />}
        actions={
          <PrimaryButton href="#equipment-catalog">
            Browse the catalog
          </PrimaryButton>
        }
      />
      <SectionWrapper id="equipment-catalog" className="section-white">
        <div className="catalog-category-intro"><SectionHeading eyebrow="BROWSE BY CATEGORY" title="Start with the equipment area." description="Open a category to explore related equipment types and images. Contact ESSCOM to discuss suitability for your requirements." /></div>
        <ProductCategoryDirectory />
        <div className="section-top">
          <SectionHeading
            eyebrow={hasProducts ? "COMPLETE CATALOG" : "EQUIPMENT EXPLORER"}
            title={
              hasProducts
                ? "Search across equipment categories."
                : "Browse equipment and technology categories."
            }
            description="Search by name or keyword, or filter the equipment directory by category."
          />
          <p className="context-note">
            {hasProducts
              ? "Explore equipment types and images, then contact ESSCOM to discuss your requirements."
              : "Explore equipment categories for customer flow, security, attendance, retail and workplace operations."}
          </p>
        </div>
        <ProductCatalog items={catalogItems} />
      </SectionWrapper>
      <SectionWrapper>
        <div className="split-layout overview-layout">
          <SectionHeading
            eyebrow="A CONSIDERED SELECTION"
            title="Equipment makes sense in context."
          />
          <div className="editorial-copy">
            <p>
              Consider the task, installation environment, and existing systems
              before choosing a model. The solution pages explain how each
              category can fit into an organization’s workflow.
            </p>
            <p>
              Contact ESSCOM to discuss current specifications, compatibility,
              and supply for the equipment that fits your requirements.
            </p>
          </div>
        </div>
      </SectionWrapper>
      <ContactCTA
        title="Start with what your organization needs."
        description="Explore the wider solution, then consider the equipment and operating requirements together."
      />
    </>
  );
}
