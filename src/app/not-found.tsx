import Link from "next/link";
import { Container } from "@/components/ui/container";
import { PrimaryButton, SecondaryButton } from "@/components/ui/buttons";
import { NotFoundScene } from "@/components/visuals/page-scenes";
import { solutionNavigation } from "@/data/solutions";

// Next.js automatically adds a noindex robots directive to not-found responses.
export const metadata = { title: "Page not found" };
export default function NotFound() {
  return (
    <section className="page-hero not-found">
      <Container>
        <div className="page-hero-grid">
          <div>
            <p className="eyebrow">PAGE NOT FOUND</p>
            <h1>We could not find <span>that page</span></h1>
            <p className="page-hero-description">It may have been moved or removed. Try one of these instead.</p>
            <div className="hero-actions">
              <PrimaryButton href="/products/">Search products</PrimaryButton>
              <SecondaryButton href="/">Go to the homepage</SecondaryButton>
            </div>
            <ul className="not-found-links">
              {solutionNavigation.map((solution) => <li key={solution.slug}><Link href={solution.href}>{solution.shortTitle}</Link></li>)}
              <li><Link href="/contact/">Contact us</Link></li>
            </ul>
          </div>
          <NotFoundScene />
        </div>
      </Container>
    </section>
  );
}
