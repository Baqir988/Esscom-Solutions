import Link from "next/link";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { PrimaryButton, SecondaryButton } from "@/components/ui/buttons";
import { solutionNavigation } from "@/data/solutions";

// Next.js automatically adds a noindex robots directive to not-found responses.
export const metadata = { title: "Page not found" };
export default function NotFound() {
  return (
    <SectionWrapper className="not-found">
      <div className="not-found-inner">
        <p className="not-found-ticket" aria-hidden="true"><small>Ticket</small>404</p>
        <div>
          <h1>We could not find that page</h1>
          <p>It may have been moved or removed. Try one of these instead.</p>
          <div className="hero-actions">
            <PrimaryButton href="/products/">Search products</PrimaryButton>
            <SecondaryButton href="/">Go to the homepage</SecondaryButton>
          </div>
          <ul>
            {solutionNavigation.map((solution) => <li key={solution.slug}><Link className="text-link" href={solution.href}>{solution.shortTitle}</Link></li>)}
            <li><Link className="text-link" href="/contact/">Contact us</Link></li>
          </ul>
        </div>
      </div>
    </SectionWrapper>
  );
}
