import type { ReactNode } from "react";
import { ArrowRight, Check } from "lucide-react";
import { getRelatedSolutions, solutionHref } from "@/data/solutions";
import type { Solution } from "@/types/solution";
import { solutionDiagrams } from "@/data/diagrams";
import { HowWeWork } from "@/components/sections/how-we-work";
import { PageHero } from "@/components/ui/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { EquipmentIllustration } from "@/components/ui/equipment-illustration";
import { PrimaryButton, SecondaryButton } from "@/components/ui/buttons";
import { ContactCTA } from "@/components/ui/contact-cta";
import { FAQList } from "@/components/ui/faq-list";
import { JsonLd } from "@/components/ui/json-ld";
import { SolutionGrid } from "./solution-card";
import { getProductCategory } from "@/data/product-categories";
import { getProduct, publishedProducts, toProductCard } from "@/data/products";
import { ProductGrid } from "@/components/catalog/product-card";
import { ProjectPreview } from "@/components/sections/project-preview";
import { equipmentMedia } from "@/data/media";
import { ApprovedImage } from "@/components/ui/approved-image";
import { AttendanceScene, CctvScene, QueueScene, SolutionsScene } from "@/components/visuals/page-scenes";
import { StepDiagram } from "@/components/visuals/step-diagram";
import { CameraCoverage } from "@/components/visuals/camera-coverage";
import { enquiryHref } from "@/lib/contact";
import { solutionStructuredData } from "@/lib/structured-data";

const heroScenes: Record<string, ReactNode> = {
  "queue-management": <QueueScene />,
  "cctv-surveillance": <CctvScene />,
  "biometric-access-control": <AttendanceScene />,
};

/** Product whose photo represents each part of a system. Parts without a suitable photo use a drawing. */
const equipmentProducts: Record<string, string> = {
  "ticket-equipment": "queue-ticket-kiosk",
  "queue-displays": "queue-counter-display",
  "counter-arrangement": "queue-operator-keypad",
  "cctv-cameras": "es-900p-weatherproof-camera",
  "video-recording": "video-recording-system",
  "attendance-terminals": "facial-attendance-terminals",
  "rfid-reader": "rfid-attendance-readers-cards",
  "electric-lock": "magnetic-door-lock",
};

export function SolutionDetail({ solution }: { solution: Solution }) {
  const related = getRelatedSolutions(solution);
  const products = publishedProducts.filter((item) => item.categoryId === solution.slug).slice(0, 3);
  const diagram = solutionDiagrams[solution.slug];
  const topic = getProductCategory(solution.slug)?.shortTitle ?? solution.shortTitle;
  return (
    <>
      <JsonLd data={solutionStructuredData(solution)} />
      <PageHero
        eyebrow={solution.title}
        title={solution.heroTitle}
        highlight={solution.heroHighlight}
        description={solution.heroDescription}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Solutions", href: "/solutions/" },
          { label: solution.shortTitle, href: solutionHref(solution.slug) },
        ]}
        illustration={heroScenes[solution.slug] ?? <SolutionsScene />}
        actions={<>
          <PrimaryButton href={enquiryHref({ topic })} rel="nofollow">Get a quote</PrimaryButton>
          <SecondaryButton href={diagram ? "#how-it-works" : "#solution-overview"}>See how it works</SecondaryButton>
        </>}
      />
      <SectionWrapper className="section-white" id="solution-overview">
        <div className="split-layout overview-layout">
          <SectionHeading eyebrow="OVERVIEW" title={solution.headings?.overview ?? `What ${solution.shortTitle.toLowerCase().replace("cctv", "CCTV")} does`} />
          <div className="editorial-copy">
            {solution.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </SectionWrapper>
      {diagram && (
        <SectionWrapper id="how-it-works">
          <div className="section-top"><SectionHeading eyebrow={diagram.eyebrow} title={diagram.title} description={diagram.description} /></div>
          <StepDiagram steps={diagram.steps} label={diagram.title} />
        </SectionWrapper>
      )}
      {solution.slug === "cctv-surveillance" && (
        <SectionWrapper className="section-white" id="camera-coverage">
          <div className="section-top"><SectionHeading eyebrow="CAMERA COVERAGE" title="Where should cameras go?" description="Choose a type of site, then switch cameras on and off to see what each one covers." /></div>
          <CameraCoverage />
        </SectionWrapper>
      )}
      <SectionWrapper>
        <SectionHeading eyebrow="FEATURES" title={solution.headings?.features ?? "What you can expect"} />
        <div className="feature-grid">
          {solution.features.map((feature, index) => (
            <article className="feature-item" key={feature.title}>
              <span className="process-number">0{index + 1}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </SectionWrapper>
      <SectionWrapper className="section-white">
        <div className="section-top"><SectionHeading eyebrow="EQUIPMENT" title={solution.headings?.equipment ?? "What is in the system"} /></div>
        <div className="equipment-grid detail-equipment">
          {solution.equipment.map((item) => {
            const image = getProduct(equipmentProducts[item.id] ?? "")?.images[0] ?? equipmentMedia(item.id);
            return (
              <article className="equipment-card" key={item.id}>
                <div className="equipment-art">
                  {image ? <ApprovedImage image={image} label={item.title} visual={item.visual} /> : <EquipmentIllustration variant={item.visual} label={item.title} />}
                </div>
                <div className="equipment-copy">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </SectionWrapper>
      <SectionWrapper>
        <div className="section-top"><SectionHeading eyebrow="WHERE IT FITS" title={solution.headings?.applications ?? "Common uses"} /></div>
        <div className="use-case-grid">
          {solution.applications.map((item) => (
            <article key={item.title}>
              <ArrowRight size={21} aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </SectionWrapper>
      <SectionWrapper className="section-white">
        <div className="split-layout benefits-layout">
          <div>
            <SectionHeading eyebrow="BENEFITS" title={solution.headings?.benefits ?? "Why it is worth doing"} />
            <div className="benefit-list">
              {solution.benefits.map((benefit) => (
                <article key={benefit.title}>
                  <Check size={19} aria-hidden="true" />
                  <div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <aside className="selection-panel">
            <p className="eyebrow">BEFORE YOU CHOOSE</p>
            <h2>Questions worth answering first</h2>
            <ol>
              {solution.considerations.map((question, index) => <li key={question}><span>0{index + 1}</span>{question}</li>)}
            </ol>
            <p className="selection-note">Not sure about the answers? Send us what you know and we will help with the rest.</p>
          </aside>
        </div>
      </SectionWrapper>
      {products.length > 0 && (
        <SectionWrapper>
          <div className="section-top">
            <SectionHeading eyebrow="PRODUCTS" title="Products for this solution" />
            <SecondaryButton href={`/products/category/${solution.slug}/`} arrow>View the category</SecondaryButton>
          </div>
          <ProductGrid items={products.map(toProductCard)} showCategory={false} />
        </SectionWrapper>
      )}
      {solution.priceGuide && (
        <SectionWrapper className="section-white" id="price">
          <div className="section-top">
            <SectionHeading eyebrow="PRICE" title={solution.priceGuide.title} description={solution.priceGuide.description} />
            <PrimaryButton href={enquiryHref({ topic })} rel="nofollow">Ask for a price</PrimaryButton>
          </div>
          <div className="use-case-grid">
            {solution.priceGuide.points.map((point) => (
              <article key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </article>
            ))}
          </div>
        </SectionWrapper>
      )}
      <HowWeWork />
      <ProjectPreview solutionId={solution.slug} />
      <SectionWrapper className="section-white">
        <div className="split-layout faq-layout">
          <SectionHeading eyebrow="COMMON QUESTIONS" title={solution.headings?.faqs ?? "Good to know"} />
          <FAQList items={solution.faqs} />
        </div>
      </SectionWrapper>
      {related.length > 0 && (
        <SectionWrapper>
          <div className="section-top"><SectionHeading eyebrow="RELATED SOLUTIONS" title="Often planned together" /></div>
          <SolutionGrid solutions={related} />
        </SectionWrapper>
      )}
      <ContactCTA
        inquiry={{ kind: "solution", name: solution.title }}
        topic={topic}
        title={`Planning a ${solution.slug === "queue-management" ? "queue management" : solution.slug === "cctv-surveillance" ? "CCTV" : "biometric attendance"} system?`}
      />
    </>
  );
}
