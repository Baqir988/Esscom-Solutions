import Link from "next/link";
import { siteConfig } from "@/data/site";
import { navigation } from "@/data/navigation";
import { solutionNavigation } from "@/data/solutions";
import { publicCategories } from "@/data/products";
import { Container } from "@/components/ui/container";
import { Wordmark } from "./wordmark";
import { contactActions, directionsHref } from "@/lib/contact";
import { officialWebsite } from "@/lib/publication";

export function Footer() {
  const { contact } = siteConfig;
  const socials = siteConfig.socialLinks.flatMap((social) => {
    const url = officialWebsite(social.url);
    return url ? [{ ...social, url }] : [];
  });
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-grid">
          <div className="footer-brand">
            <Wordmark />
            <p>{siteConfig.description}</p>
            {socials.length > 0 && (
              <ul className="footer-socials">
                {socials.map((social) => (
                  <li key={social.url}>
                    <a href={social.url} rel="noopener noreferrer" target="_blank">{social.label}<span className="sr-only"> (opens in a new tab)</span></a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <h2>Solutions</h2>
            <ul>
              {solutionNavigation.map((solution) => <li key={solution.slug}><Link href={solution.href}>{solution.shortTitle}</Link></li>)}
            </ul>
            <h2 className="footer-subheading">Company</h2>
            <ul>
              {navigation.filter((item) => !["/", "/solutions/", "/products/"].includes(item.href)).map((item) => (
                <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Products</h2>
            <ul>
              {publicCategories.slice(0, 8).map((category) => <li key={category.id}><Link href={`/products/category/${category.id}/`}>{category.shortTitle}</Link></li>)}
              <li><Link href="/products/">All products</Link></li>
            </ul>
          </div>
          <div className="footer-contact">
            <h2>Get in touch</h2>
            {contactActions().map((action) => (
              <a key={action.id} href={action.href}>
                {action.id === "email" ? contact.email : action.id === "phone" ? contact.phoneDisplay ?? contact.phone : action.label}
              </a>
            ))}
            {contact.offices?.map((office) => {
              const directions = directionsHref(office.mapsUrl ?? undefined);
              return (
                <div className="footer-office" key={office.name}>
                  <strong>{office.name}</strong>
                  <address>{office.address}</address>
                  {directions && <a href={directions} target="_blank" rel="noopener noreferrer">Get directions<span className="sr-only"> to the {office.name} (opens Google Maps in a new tab)</span></a>}
                </div>
              );
            })}
            {siteConfig.openingHours.length > 0 && (
              <div className="footer-office">
                <strong>Office hours</strong>
                {siteConfig.openingHours.map((row) => <p key={row.label}>{row.label}: {row.display}</p>)}
                <p>Sunday: Closed</p>
              </div>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <Link href="/privacy/">Privacy Policy</Link>
        </div>
      </Container>
    </footer>
  );
}
