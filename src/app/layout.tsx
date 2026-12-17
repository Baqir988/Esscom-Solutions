import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";
import "./ui.css";
import "./scenes.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BackToTop } from "@/components/layout/back-to-top";
import { Motion } from "@/components/layout/motion";
import { QuickContact } from "@/components/layout/quick-contact";
import { JsonLd } from "@/components/ui/json-ld";
import { siteConfig } from "@/data/site";
import { navigation } from "@/data/navigation";
import { solutionNavigation } from "@/data/solutions";
import { publicCategories } from "@/data/products";
import { deployment } from "@/lib/deployment";
import { organizationStructuredData } from "@/lib/structured-data";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  ...(deployment.indexable && deployment.url === "https://esscom.com.pk" ? { metadataBase: new URL(deployment.url) } : {}),
  title: {
    default: "Queue Management System in Pakistan | ESSCOM",
    template: "%s | ESSCOM",
  },
  description: siteConfig.description,
  icons: { icon: "/icons/queue-favicon.svg" },
  // Google Search Console ownership. Removing this loses access to the site's search reports.
  verification: { google: "31C0EPckgnctKmrAHLRLOR-CeHKSio4HmSZ5jEU-7xY" },
  openGraph: {
    type: "website", siteName: siteConfig.name, locale: "en_PK",
    ...(deployment.url ? { url: deployment.url, images: [{ url: new URL("/images/esscom-og.png", deployment.url).href, width: 1200, height: 630, alt: "ESSCOM queue management and business technology" }] } : {}),
  },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#0b1f3a" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body>
        <JsonLd data={organizationStructuredData()} />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar
          navigation={navigation}
          solutions={solutionNavigation}
          categories={publicCategories.map(({ id, shortTitle, menuText }) => ({ id, shortTitle, menuText }))}
        />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
        <QuickContact />
        <BackToTop />
        <Motion />
      </body>
    </html>
  );
}
