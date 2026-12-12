import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { siteConfig } from "@/data/site";
import { solutionNavigation } from "@/data/solutions";
import { deployment } from "@/lib/deployment";
import { organizationStructuredData } from "@/lib/structured-data";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  ...(deployment.url ? { metadataBase: new URL(deployment.url) } : {}),
  title: {
    default: "Queue Management, Biometric Attendance & CCTV Systems in Pakistan | ESSCOM",
    template: "%s | ESSCOM",
  },
  description: "ESSCOM supplies queue management systems, biometric attendance, CCTV, POS and digital signage solutions in Islamabad, Lahore and across Pakistan. Contact us for a quote.",
  robots: {
    index: deployment.indexable,
    follow: deployment.indexable,
    googleBot: { index: deployment.indexable, follow: deployment.indexable },
  },
    icons: { icon: "/icons/queue-favicon.svg" },
  openGraph: {
    type: "website", siteName: siteConfig.name, locale: "en_PK",
    ...(deployment.url ? { url: deployment.url, images: [{ url: new URL("/images/esscom-og.png", deployment.url).href, width: 1200, height: 630, alt: "ESSCOM queue management and business technology" }] } : {}),
  },
  twitter: { card: "summary_large_image" },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  const structuredData = organizationStructuredData();
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body>
        {structuredData && (
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        )}
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navbar solutions={solutionNavigation} />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
