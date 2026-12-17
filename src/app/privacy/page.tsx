import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { emailHref, telephoneHref } from "@/lib/contact";
import { PrivacyScene } from "@/components/visuals/page-scenes";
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
      "This policy explains how the ESSCOM website handles information. The site is a public, frontend-only company website. It does not provide accounts or online purchasing. The enquiry form prepares a WhatsApp message on your own device; the website itself does not receive it.",
      "When you choose to contact ESSCOM, your message is sent using the communication method you select. This policy describes the website and does not replace the privacy terms of your telephone or messaging provider.",
    ],
  },
  {
    title: "Information We Collect",
    body: [
      "The website does not ask visitors to create an account, and ESSCOM does not receive a message merely because you browse a page. Details you type into the enquiry form stay in your browser until you press “Continue in WhatsApp”. They are then placed in a WhatsApp message, which ESSCOM receives only if you send it. Phone calls and WhatsApp conversations are handled through those services.",
    ],
  },
  {
    title: "Personal Information Provided by Users",
    body: [
      "If you contact ESSCOM, you may choose to provide details such as your name, business contact information, and inquiry. The website has no database and does not store those details. WhatsApp or your telephone provider may process the message or call under its own terms and privacy policy.",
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
      "The website does not set analytics or advertising cookies. It does not use browser storage for visitor tracking. Browser or hosting infrastructure may use technical mechanisms required to deliver and protect a website; those are controlled by the relevant provider.",
    ],
  },
  {
    title: "Data Sharing and Third-Party Services",
    body: [
      "The website has no backend, database, account system, or payment service. If you use a WhatsApp, Google Maps or Facebook link, or continue an enquiry in WhatsApp, that provider processes the information involved. Website hosting and delivery providers may process technical request data to operate their services. Their own privacy notices govern that processing.",
    ],
  },
  {
    title: "Data Security",
    body: [
      "The site does not maintain a website database of visitor inquiries. Use care when sending sensitive information through a messaging service, and review the security options offered by your chosen provider. No online transmission or storage method can be described as completely risk-free.",
    ],
  },
  {
    title: "Data Retention",
    body: [
      "The website does not store enquiries. Retention of messages you send is managed through the communication service used and any subsequent business correspondence. Technical hosting records, if generated, follow the relevant provider's settings and retention policy.",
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
      "You can browse without contacting ESSCOM. If you have a privacy question about information you sent directly to the company, use the contact details below and describe your request. Information held by a messaging provider must be managed with that provider.",
    ],
  },
  {
    title: "Children's Privacy",
    body: [
      "This corporate website is intended for organizations and business visitors; it is not designed to collect information from children. The website does not include an account or form intended for children.",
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
      `For questions about this policy or information you have sent to ESSCOM, contact ${siteConfig.name} using the details below.`,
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
        highlight="Policy"
        description="A clear explanation of what happens when you visit this website or choose to contact ESSCOM."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy", href: "/privacy/" },
        ]}
        illustration={<PrivacyScene />}
      />
      <SectionWrapper className="section-white privacy-policy-section">
        <article className="privacy-policy">
          <div className="privacy-policy-intro">
            <p className="eyebrow">ESSCOM WEBSITE</p>
            <p>
              In short: browsing this site does not send us your details, there is no
              advertising or analytics tracking, and the enquiry form only prepares a
              WhatsApp message for you to send.
            </p>
            <p className="privacy-updated">Last updated: December 17, 2026</p>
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
