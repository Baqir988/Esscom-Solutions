/** Wording for the interactive step diagrams. General explanations of how each kind of system works. */
export type DiagramIcon = "enroll" | "scan" | "verify" | "log" | "report" | "camera" | "recorder" | "network" | "phone" | "ticket" | "wait" | "call" | "serve";
export type DiagramStep = { title: string; icon: DiagramIcon; description: string };
export type Diagram = { eyebrow: string; title: string; description: string; steps: DiagramStep[] };

const attendanceFlow: Diagram = {
  eyebrow: "HOW IT WORKS",
  title: "From first scan to attendance report",
  description: "Choose a step to see what happens.",
  steps: [
    { title: "Enroll", icon: "enroll", description: "Each person is added once. The terminal saves a fingerprint, face or card against their name or staff number." },
    { title: "Scan", icon: "scan", description: "On arrival they touch the sensor, look at the screen or tap their card. It takes a moment." },
    { title: "Verify", icon: "verify", description: "The terminal compares the scan with its saved records and accepts or refuses it. If it is linked to a lock, the door opens." },
    { title: "Log", icon: "log", description: "The person, date and time are stored in the terminal, so the record does not depend on a paper register." },
    { title: "Report", icon: "report", description: "Attendance software collects the records and shows late arrivals, absences and hours for payroll." },
  ],
};
const cctvArchitecture: Diagram = {
  eyebrow: "SYSTEM LAYOUT",
  title: "How the parts connect",
  description: "Choose a part to see what it does.",
  steps: [
    { title: "Cameras", icon: "camera", description: "Each camera sends its picture to the recorder. Outdoor and night positions need the right type of camera." },
    { title: "Recorder", icon: "recorder", description: "The video recorder (DVR or NVR) stores footage on a hard disk and lets you search it by date and time." },
    { title: "Network", icon: "network", description: "Connecting the recorder to your router makes it reachable from other devices. Local recording does not need the internet." },
    { title: "Mobile app", icon: "phone", description: "With a compatible recorder and an internet connection, authorised people can watch live and recorded video on a phone." },
  ],
};
const queueFlow: Diagram = {
  eyebrow: "HOW IT WORKS",
  title: "One visitor, four simple steps",
  description: "Choose a step to see what happens.",
  steps: [
    { title: "Take a ticket", icon: "ticket", description: "The visitor collects a numbered ticket from the kiosk when they arrive." },
    { title: "Wait", icon: "wait", description: "They can sit down instead of standing in line, because the ticket holds their place." },
    { title: "Get called", icon: "call", description: "Staff press a key and the display shows the next ticket number with the counter to visit." },
    { title: "Be served", icon: "serve", description: "The visitor goes to that counter. Staff call the next number when they are ready." },
  ],
};

/** Keyed by solution slug. */
export const solutionDiagrams: Record<string, Diagram> = {
  "queue-management": queueFlow,
  "cctv-surveillance": cctvArchitecture,
  "biometric-access-control": attendanceFlow,
};
