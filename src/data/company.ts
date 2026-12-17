import type { ContentPoint } from "@/types/solution";

export const companyIntroduction = [
  "ESSCOM supplies queue management systems in Pakistan: ticket kiosks, counter displays and operator keypads for places where people wait to be served. We also supply biometric attendance, access control, CCTV, point-of-sale equipment and digital displays.",
  "We work from our main office in G-14, Islamabad, and a second office in Wapda Town, Lahore. Tell us what you need to solve and we will help you choose equipment that fits your space, your team and your budget.",
];

/** Built from the categories ESSCOM lists in its own company profile. */
export const capabilities: (ContentPoint & { icon: "queue" | "fingerprint" | "camera" | "pos" | "display" | "gate"; href: string })[] = [
  { icon: "queue", title: "Queue and counter service", description: "Ticket kiosks, counter displays and operator keypads.", href: "/solutions/queue-management/" },
  { icon: "fingerprint", title: "Attendance and door access", description: "Fingerprint, face and card terminals with electric locks.", href: "/solutions/biometric-access-control/" },
  { icon: "camera", title: "CCTV and monitoring", description: "Indoor, outdoor and PTZ cameras with video recorders.", href: "/solutions/cctv-surveillance/" },
  { icon: "pos", title: "Point of sale", description: "POS terminals, scanners, receipt printers and cash drawers.", href: "/products/category/pos-retail/" },
  { icon: "display", title: "LED and digital displays", description: "Indoor and outdoor screens for adverts and information.", href: "/products/category/digital-signage/" },
  { icon: "gate", title: "Gates and barriers", description: "Turnstiles, sliding gates, road blockers and parking barriers.", href: "/products/category/physical-security/" },
];

/**
 * "How we work" steps. Only confirmed steps are shown.
 * OWNER INPUT NEEDED: set `confirmed: true` for site survey, installation and support if ESSCOM provides them.
 */
export const processSteps: (ContentPoint & { confirmed: boolean })[] = [
  { title: "Consultation", description: "Call or WhatsApp us and explain what you want to improve.", confirmed: true },
  { title: "Requirements", description: "We go through your space, number of users and existing equipment.", confirmed: true },
  { title: "Site survey", description: "We visit the site to check positions, cabling and power.", confirmed: false },
  { title: "System design", description: "We suggest equipment that works together and fits the purpose.", confirmed: true },
  { title: "Quotation", description: "You receive a quotation for the equipment and scope discussed.", confirmed: true },
  { title: "Installation", description: "The system is fitted, configured and tested on site.", confirmed: false },
  { title: "Support", description: "We stay available for questions, training and maintenance.", confirmed: false },
];
export const publicProcessSteps = processSteps.filter((step) => step.confirmed);

/**
 * Company figures such as years in business or systems delivered.
 * OWNER INPUT NEEDED: leave empty until the numbers are real; the section stays hidden while empty.
 */
export const companyStats: { value: string; label: string }[] = [];
