import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { emailHref, telephoneHref } from "@/lib/contact";
import { PageHero } from "@/components/ui/page-hero";
import { SectionWrapper } from "@/components/ui/section-wrapper";

export const metadata: Metadata = {
  ...pageMetadata(
    "Privacy Policy",
    "How the ESSCOM website handles information when you browse the site or choose to contact the company.",
    "/privacy/",
  ),
  robots: { index: false, follow: false },
};

const sections = [
  {
    title: "Introduction",
    body: [
      "This policy explains how the ESSCOM website handles information. The site is a public, frontend-only company website. It does not provide accounts, online purchasing, or a website contact form.",
      "When you choose to contact ESSCOM, your message is sent using the communication method you select. This policy describes the website implementation and does not replace the privacy terms of your email, telephone, or messaging provider.",
    ],
  },
  {
    title: "Information We Collect",
    body: [
      "The website does not ask visitors to create an account or submit information through a form. ESSCOM does not receive a message merely because you browse a page. Information you choose to share through a direct email, phone call, or WhatsApp conversation is handled through that communication service.",
    ],
  },
  {
    title: "Personal Information Provided by Users",
    body: [
      "If you contact ESSCOM, you may choose to provide details such as your name, business contact information, and inquiry. The website itself has no form or application database that stores those details. Your email or messaging provider may process the message under its own terms and privacy policy.",
    ],
  },
  {
    title: "Automatically Collected Information",
    body: [
      "The application code does not include analytics, advertising pixels, or visitor profiling. As with ordinary website delivery, technical request information may be processed by the hosting, network, or security infrastructure needed to serve the pages. The website does not expose this information as a visitor account or profile.",
    ],
  },
  {
    title: "How We Use Information",
    body: [
      "Information you voluntarily send to ESSCOM can be used to understand and respond to that inquiry. The website code does not collect information for advertising, analytics, automated profiling, or online transactions.",
    ],
  },
  {
    title: "Cookies and Similar Technologies",
    body: [
      "No analytics or advertising cookie implementation was found in the website code. The application does not use browser storage for visitor tracking. Browser or hosting infrastructure may use technical mechanisms required to deliver and protect a website; those are controlled by the relevant provider.",
    ],
  },
  {
    title: "Data Sharing and Third-Party Services",
    body: [
      "The website has no backend, database, account system, or payment service. If you activate an email or WhatsApp link, the selected provider processes the communication. Website hosting and delivery providers may process technical request data to operate their services. Their own privacy notices govern that processing.",
    ],
  },
  {
    title: "Data Security",
    body: [
      "The site does not maintain a website database of visitor inquiries. Use care when sending sensitive information through email or messaging, and review the security options offered by your chosen provider. No online transmission or storage method can be described as completely risk-free.",
    ],
  },
  {
    title: "Data Retention",
    body: [
      "The website application does not store inquiry submissions. Retention of messages you send is managed through the communication service used and any subsequent business correspondence. Technical hosting records, if generated, follow the relevant provider's settings and retention policy; a specific duration is not configured in this project.",
    ],
  },
  {
    title: "External Website Links",
    body: [
      "Some links may open an external communication or information service. ESSCOM does not control the content, security, or privacy practices of external websites. Review the destination provider's policies before sharing information there.",
    ],
  },
  {
    title: "Your Choices and Requests",
    body: [
      "You can browse without contacting ESSCOM. If you have a privacy question about information you sent directly to the company, use the email address below and describe your request. Information held by an email or messaging provider must be managed with that provider.",
    ],
  },
  {
    title: "Children's Privacy",
    body: [
      "This corporate website is intended for organizations and business visitors; it is not designed to collect information from children. The website does not include an account or submission form intended for children.",
    ],
  },
  {
    title: "Updates to This Privacy Policy",
    body: [
      "This policy may be revised when the website or its information practices change. The date at the top of this page indicates when this version was last updated.",
    ],
  },
  {
    title: "Contact Information",
    body: [
      `For questions about this policy or information you have sent to ESSCOM, contact ${siteConfig.name} using the verified business channels below.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  const email = siteConfig.contact.email;
  const phone = telephoneHref();
  const mail = emailHref("ESSCOM Privacy Policy Inquiry", "Hello ESSCOM, I have a question about the Privacy Policy.");

  return (
    <>
      <PageHero
        eyebrow="WEBSITE INFORMATION"
        title="Privacy Policy"
        description="A clear explanation of what happens when you visit this website or choose to contact ESSCOM."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy", href: "/privacy/" },
        ]}
      />
      <SectionWrapper className="section-white privacy-policy-section">
        <article className="privacy-policy">
          <div className="privacy-policy-intro">
            <p className="eyebrow">ESSCOM WEBSITE</p>
            <p>
              This policy reflects the current website implementation. It does not claim
              that the site has a contact form, analytics, advertising, accounts, or a
              database.
            </p>
            <p className="privacy-updated">Last updated: December 4, 2026</p>
          </div>
          <div className="privacy-policy-sections">
            {sections.map((section, index) => (
              <section className="privacy-policy-card" key={section.title}>
                <span aria-hidden="true" className="privacy-policy-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2>{section.title}</h2>
                  {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.title === "Contact Information" && (
                    <div className="privacy-contact-links">
                      {phone && (
                        <a href={phone}>
                          <Phone size={17} aria-hidden="true" />
                          {siteConfig.contact.phoneDisplay ?? siteConfig.contact.phone}
                        </a>
                      )}
                      {email && mail && (
                        <a href={mail}>
                          <Mail size={17} aria-hidden="true" />
                          {email}
                        </a>
                      )}
                      <Link href="/contact/">Contact page</Link>
                    </div>
                  )}
                </div>
              </section>
            ))}
          </div>
        </article>
      </SectionWrapper>
    </>
  );
}
