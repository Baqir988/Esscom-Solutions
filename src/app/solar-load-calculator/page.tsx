import { pageMetadata } from "@/lib/metadata";
import { catalogItems } from "@/data/products";
import { solarAssumptions } from "@/lib/solar";
import { PageHero } from "@/components/ui/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { PrimaryButton } from "@/components/ui/buttons";
import { FAQList } from "@/components/ui/faq-list";
import { ContactCTA } from "@/components/ui/contact-cta";
import { ProductGrid } from "@/components/catalog/product-card";
import { CalculatorScene } from "@/components/visuals/page-scenes";
import { SolarCalculator } from "@/components/visuals/solar-calculator";

export const metadata = pageMetadata("Solar Load Calculator Pakistan | ESSCOM", "Work out your daily electricity use in kWh, a suitable inverter size and how many solar panels you may need. Free solar load calculator for homes and shops.", "/solar-load-calculator/");

const faqs = [
  { question: "Where do I find the watts for an appliance?", answer: "Look at the sticker or plate on the back or underneath. If it shows amps instead, multiply amps by 220 to get an approximate figure in watts." },
  { question: "How is the number of panels worked out?", answer: `We divide your daily use by what one ${solarAssumptions.panelWatts} W panel produces in ${solarAssumptions.sunHours.low} to ${solarAssumptions.sunHours.high} hours of full sun, after allowing for heat, dust and wiring losses.` },
  { question: "Why should the inverter be larger than my load?", answer: "The extra margin leaves room for short peaks. Fridges, pumps and air conditioners can need several times their normal power for a moment when they start, so tell us about them when you ask for a quote." },
  { question: "Does this include batteries?", answer: "No. Battery size depends on which items must run at night or during load shedding and for how long. Mention this in your message and we will include it." },
];

export default function SolarCalculatorPage() {
  const products = catalogItems.filter((item) => item.categoryId === "solar-products").slice(0, 3);
  return (
    <>
      <PageHero
        eyebrow="FREE TOOL"
        title="Solar load calculator"
        highlight="calculator"
        description="Add what you want to run and see your daily use, a suitable inverter size and a range for the number of panels."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Solar Calculator", href: "/solar-load-calculator/" }]}
        illustration={<CalculatorScene />}
        actions={<PrimaryButton href="#calculator">Start calculating</PrimaryButton>}
      />
      <SectionWrapper className="section-white" id="calculator">
        <SolarCalculator />
      </SectionWrapper>
      <SectionWrapper>
        <div className="split-layout faq-layout">
          <SectionHeading eyebrow="COMMON QUESTIONS" title="Understanding your result" />
          <FAQList items={faqs} />
        </div>
      </SectionWrapper>
      {products.length > 0 && (
        <SectionWrapper className="section-white">
          <div className="section-top"><SectionHeading eyebrow="PRODUCTS" title="Solar equipment" /></div>
          <ProductGrid items={products} showCategory={false} />
        </SectionWrapper>
      )}
      <ContactCTA topic="Solar Products" title="Want someone to check your numbers?" description="Send us your load list and city, and we will reply with suitable options." />
    </>
  );
}
