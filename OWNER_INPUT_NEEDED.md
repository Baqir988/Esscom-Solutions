# Information needed from ESSCOM

The website never guesses. Where a fact is missing, the matching section is hidden or uses neutral wording. This page lists what is needed, where it goes and why it matters. Send the answers to whoever maintains the site, or edit the file named in each section.

## Most important

| What is needed | Where it goes | Why |
| --- | --- | --- |
| **Business email address**, such as info@esscom.com.pk | `EMAIL` in `src/data/site.ts` | The old Gmail address carried another company's name, so it was removed. All email buttons are hidden until a new address is added. |
| **Is facebook.com/ESSComEngineering your page?** | `socialLinks` in `src/data/site.ts` | It is linked in the footer and given to Google as your official page. |
| **Do you offer site surveys, installation and after-sales support?** | `processSteps` in `src/data/company.ts`: set `confirmed: true` | "How we work" shows only Consultation, Requirements, System design and Quotation. The other three are written but hidden. |
| **Correct product photos** (listed below) | `public/images/catalog-refresh/` and `src/data/products.ts` | Some photos show a different item, and 45 products are hidden for lack of a photo. |
| **Specification check** (listed below) | `verified` in `src/data/product-content.ts` | Confirmed values get a "Verified" badge, which helps buyers decide. |
| **Completed projects and client names** | `src/data/projects.ts`, `src/data/clients.ts` | These are the strongest proof you can show a new customer. Both pages are out of the menu while empty. |

## Also useful

| What is needed | Where it goes | Why |
| --- | --- | --- |
| Real company figures, such as years in business or systems delivered | `companyStats` in `src/data/company.ts` | The figures section is hidden until there are real numbers. |
| Exact map location of each office | `mapsUrl` in `src/data/site.ts` | "Get directions" currently searches Google Maps for the address. A link to your own Google Maps listing is more exact. |
| Which cameras are ES-0015, ES-0018 and ES-0014? | `src/data/products.ts` | The profile lists these numbers without saying what they are, so they were taken off the site. See `internal/notes.md`. |
| Legal review of the privacy page | `src/app/privacy/page.tsx` | It describes how the site works now, but no lawyer has checked it. |

## Photos

### Photos that show the wrong item

These products are public with the photo they had before. Please replace these first.

| Product | What the photo shows |
| --- | --- |
| Automatic / Motorized Sliding Gates | A parking barrier |
| Networking Equipment | A telephone system |
| CCTV Monitoring Equipment | A video recorder |
| Desktop Thermal Transfer Barcode Printer | A receipt printer |
| Omnidirectional Barcode Scanner | A handheld scanner |

### Photos that are too small to look sharp

ES-400DA terminal, barcode scanners, Desktop Thermal Transfer Barcode Printer and the LED screens. A photo at least 1,600 pixels wide is ideal.

### Hidden products that need a photo

Each of these has no photo of the right item. Send photos only for the ones you still sell.

- **Attendance and access control:** TF-150 Portable Biometric Attendance System, Electric Cosey Lock, Digital Exit Button, Complete HR Management Software, Walk-Through Security Gate
- **Office equipment:** Photocopier, Computer Accessories, Laser Printer, Printers & Scanners, Typewriter, Laminator, Binding Machine, Label Machine, Bank Note Counter, Office Paper & Label Products, Portable DVD Players, Bluetooth Devices, Musical Instruments, Water Dispenser, Office Automation Equipment
- **Point of sale:** Mini Dot Matrix Printer, POS Paper Rolls, Label Printing Scale, POS Software
- **CCTV and communications:** Camera Lenses & Brackets, Walkie-Talkie / Two-Way Radio, Telecommunication Systems
- **Power and solar:** Pure Sine Wave UPS, Power Source System, 6 kVA UPS Reference, Solar UPS (Pure Sine Wave), Solar Charge Cart, Solar Maintenance-Free Battery, DC Home Solution, DC Fan, DC Lights, Solar Street Light, Solar Water Pump, Solar System Accessories
- **Fabrication, gates and furniture:** Wallers CNC Laser Cutting Service, Hydraulic Gates, Access Control Gates, Ticket Dispensers, Steel Cabinets, Racks & Almirahs, Automatic Doors & Shutters

## Products with little information

46 public products have no specifications in the company profile. Their descriptions explain the equipment in general terms. For each one you sell, a brand, model number and three or four key facts would improve the page.

- **Biometric Attendance & Access Control:** Facial Attendance Terminals, Fingerprint Attendance Terminals, RFID Readers & Identification Cards, Biometric Access Control System, Electric Magnetic Door Lock, Electric Bolt Lock, GSM Panic Alarm
- **Office & Presentation Equipment:** Multimedia Projector, Projector Screens, Paper Shredder, Fire Alarm System
- **Point-of-Sale & Retail Equipment:** ES-1250 Laser Barcode Scanner, Laser Barcode Scanner, Wired Barcode Scanner, Wireless Barcode Scanner, Omnidirectional Barcode Scanner, Thermal Receipt Printer, POS Cash Drawer
- **Queue Management Equipment:** ESS-Queue Management System, Queue Ticket Kiosk, Queue Counter Display, Queue Counter Operator Keypad
- **CCTV & Surveillance:** Outdoor High-Speed Dome Camera, Indoor Speed-Dome Camera, ES-0022 Outdoor High-Speed Dome Camera, Indoor Color CCD Camera, Digital Video Recording System, CCTV Monitoring Equipment
- **Digital Signage & LED Displays:** SMD Digital Pole Streamer Screen — Outdoor P6, Outdoor P4.0 High-Refresh LED Display Module, P3 Outdoor SMD Screen, LED & SMD Display Screens
- **IT & Communication Equipment:** Telephone Exchange / PABX, Facsimile / Fax Machine, Audio Conference System, Laptops & IT Equipment, Networking Equipment
- **Power & Backup Equipment:** Maintenance-Free Battery, Generator
- **Smart Lockers:** Techno Smart Lockers
- **Solar Products & Accessories:** Solar Panels, Solar Panel Structures & Stands
- **Gates, Barriers & Physical Security:** Automatic / Motorized Sliding Gates, Road Blockers, Turnstile Gates, Parking Barriers & Bollards

## Specifications to check

These 59 values come from the company profile and are shown on the site with the note "Specifications may vary by model. Contact us to confirm before ordering." None has been confirmed yet. Once you have checked a value, set `verified: true` on that row.

| Product | Specification | Value shown | Status |
| --- | --- | --- | --- |
| [TF-70 Biometric Attendance System](https://esscom.com.pk/products/tf-70-biometric-terminal/) | Identification | Fingerprint, RFID card, password | Not confirmed |
| [TF-70 Biometric Attendance System](https://esscom.com.pk/products/tf-70-biometric-terminal/) | Fingerprint capacity | 3,000 | Not confirmed |
| [TF-70 Biometric Attendance System](https://esscom.com.pk/products/tf-70-biometric-terminal/) | Log capacity | 100,000 | Not confirmed |
| [TF-70 Biometric Attendance System](https://esscom.com.pk/products/tf-70-biometric-terminal/) | Connectivity | TCP/IP, USB Host, RS232/485 | Not confirmed |
| [TF-70 Biometric Attendance System](https://esscom.com.pk/products/tf-70-biometric-terminal/) | Battery backup | 4-hour lithium battery | Not confirmed |
| [ES-FA 1500 Facial & Fingerprint Terminal](https://esscom.com.pk/products/es-fa-1500-terminal/) | Face capacity | 700 | Not confirmed |
| [ES-FA 1500 Facial & Fingerprint Terminal](https://esscom.com.pk/products/es-fa-1500-terminal/) | Fingerprint capacity | 3,000 (expandable to 10,000) | Not confirmed |
| [ES-FA 1500 Facial & Fingerprint Terminal](https://esscom.com.pk/products/es-fa-1500-terminal/) | Card capacity | 10,000 | Not confirmed |
| [ES-FA 1500 Facial & Fingerprint Terminal](https://esscom.com.pk/products/es-fa-1500-terminal/) | Log capacity | 100,000 | Not confirmed |
| [ES-FA 1500 Facial & Fingerprint Terminal](https://esscom.com.pk/products/es-fa-1500-terminal/) | Display | 4.3-inch TFT touchscreen | Not confirmed |
| [ES-FA 1500 Facial & Fingerprint Terminal](https://esscom.com.pk/products/es-fa-1500-terminal/) | Processor | Multi-Bio 600, 630 MHz | Not confirmed |
| [ES-FA 1500 Facial & Fingerprint Terminal](https://esscom.com.pk/products/es-fa-1500-terminal/) | Memory | 256 MB Flash, 64 MB SDRAM | Not confirmed |
| [ES-400DA RFID Attendance System](https://esscom.com.pk/products/es-400da-rfid-terminal/) | Identification | RFID card, password | Not confirmed |
| [ES-400DA RFID Attendance System](https://esscom.com.pk/products/es-400da-rfid-terminal/) | Card capacity | 30,000 | Not confirmed |
| [ES-400DA RFID Attendance System](https://esscom.com.pk/products/es-400da-rfid-terminal/) | Log capacity | 100,000 | Not confirmed |
| [ES-400DA RFID Attendance System](https://esscom.com.pk/products/es-400da-rfid-terminal/) | Output | Wiegand | Not confirmed |
| [ES-5000A Biometric Access & Attendance System](https://esscom.com.pk/products/es-5000a-biometric-terminal/) | Identification | Fingerprint, RFID card, password | Not confirmed |
| [ES-5000A Biometric Access & Attendance System](https://esscom.com.pk/products/es-5000a-biometric-terminal/) | Fingerprint capacity | 3,000 | Not confirmed |
| [ES-5000A Biometric Access & Attendance System](https://esscom.com.pk/products/es-5000a-biometric-terminal/) | Log capacity | 100,000 | Not confirmed |
| [ES-5000A Biometric Access & Attendance System](https://esscom.com.pk/products/es-5000a-biometric-terminal/) | Connectivity | TCP/IP, USB Host, RS232/485 | Not confirmed |
| [POS Touch System](https://esscom.com.pk/products/pos-touch-system/) | Touch panel | Five-wire resistive | Not confirmed |
| [POS Touch System](https://esscom.com.pk/products/pos-touch-system/) | Processor | Intel Atom 1.8 | Not confirmed |
| [POS Touch System](https://esscom.com.pk/products/pos-touch-system/) | RAM | 2 GB | Not confirmed |
| [POS Touch System](https://esscom.com.pk/products/pos-touch-system/) | Storage | 160 GB HDD | Not confirmed |
| [POS Terminal](https://esscom.com.pk/products/pos-terminal/) | Processor | Intel Atom 1.8 | Not confirmed |
| [POS Terminal](https://esscom.com.pk/products/pos-terminal/) | RAM | 1 GB | Not confirmed |
| [POS Terminal](https://esscom.com.pk/products/pos-terminal/) | Storage | 80 GB HDD | Not confirmed |
| [Electronic Cash Register](https://esscom.com.pk/products/electronic-cash-register/) | Item (PLU) capacity | 15,000 | Not confirmed |
| [Electronic Cash Register](https://esscom.com.pk/products/electronic-cash-register/) | Receipt roll | 58 mm, internal | Not confirmed |
| [Desktop Thermal Transfer Barcode Printer](https://esscom.com.pk/products/desktop-thermal-transfer-printer/) | Print speed | 4 ips | Not confirmed |
| [Desktop Thermal Transfer Barcode Printer](https://esscom.com.pk/products/desktop-thermal-transfer-printer/) | Resolution | 203 DPI | Not confirmed |
| [Desktop Thermal Transfer Barcode Printer](https://esscom.com.pk/products/desktop-thermal-transfer-printer/) | Maximum print width | 104 mm | Not confirmed |
| [Desktop Thermal Transfer Barcode Printer](https://esscom.com.pk/products/desktop-thermal-transfer-printer/) | Maximum print length | 1,016 mm | Not confirmed |
| [Desktop Thermal Transfer Barcode Printer](https://esscom.com.pk/products/desktop-thermal-transfer-printer/) | Memory | 2 MB DRAM, 2 MB Flash | Not confirmed |
| [ES-1200SD Outdoor Dome Camera](https://esscom.com.pk/products/es-1200sd-outdoor-dome/) | Preset positions | 128 | Not confirmed |
| [ES-1200SD Outdoor Dome Camera](https://esscom.com.pk/products/es-1200sd-outdoor-dome/) | Patrol tracks | 6, with 256 preset positions each | Not confirmed |
| [ES-1200SD Outdoor Dome Camera](https://esscom.com.pk/products/es-1200sd-outdoor-dome/) | Privacy masks | 6 | Not confirmed |
| [ES-1200SD Outdoor Dome Camera](https://esscom.com.pk/products/es-1200sd-outdoor-dome/) | Control interface | RS485 | Not confirmed |
| [ES-1200SD Outdoor Dome Camera](https://esscom.com.pk/products/es-1200sd-outdoor-dome/) | Alarm connections | 4 inputs, 1 output | Not confirmed |
| [ES-900P Weatherproof Color IR Camera](https://esscom.com.pk/products/es-900p-weatherproof-camera/) | Image sensor | 1/3-inch Sony Super HAD CCD | Not confirmed |
| [ES-900P Weatherproof Color IR Camera](https://esscom.com.pk/products/es-900p-weatherproof-camera/) | Resolution | 600 TVL | Not confirmed |
| [ES-900P Weatherproof Color IR Camera](https://esscom.com.pk/products/es-900p-weatherproof-camera/) | Infrared LEDs | 36 | Not confirmed |
| [ES-900P Weatherproof Color IR Camera](https://esscom.com.pk/products/es-900p-weatherproof-camera/) | Infrared range | 60 m | Not confirmed |
| [ES-900P Weatherproof Color IR Camera](https://esscom.com.pk/products/es-900p-weatherproof-camera/) | Power | DC 12 V, 500 mA | Not confirmed |
| [ES-600P Weatherproof Color IR Camera](https://esscom.com.pk/products/es-600p-weatherproof-camera/) | Image sensor | 1/3-inch Sony Super HAD CCD | Not confirmed |
| [ES-600P Weatherproof Color IR Camera](https://esscom.com.pk/products/es-600p-weatherproof-camera/) | Resolution | 480 TVL | Not confirmed |
| [ES-600P Weatherproof Color IR Camera](https://esscom.com.pk/products/es-600p-weatherproof-camera/) | Infrared LEDs | 36 | Not confirmed |
| [ES-600P Weatherproof Color IR Camera](https://esscom.com.pk/products/es-600p-weatherproof-camera/) | Infrared range | 60 m | Not confirmed |
| [ES-600P Weatherproof Color IR Camera](https://esscom.com.pk/products/es-600p-weatherproof-camera/) | Power | DC 12 V, 500 mA | Not confirmed |
| [ES-700P Weatherproof Color IR Camera](https://esscom.com.pk/products/es-700p-camera/) | Image sensor | 1/4-inch Sony CCD | Not confirmed |
| [ES-700P Weatherproof Color IR Camera](https://esscom.com.pk/products/es-700p-camera/) | Resolution | 420 TVL | Not confirmed |
| [ES-700P Weatherproof Color IR Camera](https://esscom.com.pk/products/es-700p-camera/) | Infrared LEDs | 36 | Not confirmed |
| [ES-700P Weatherproof Color IR Camera](https://esscom.com.pk/products/es-700p-camera/) | Infrared range | 20–30 m | Not confirmed |
| [ES-300P Indoor Color IR Dome Camera](https://esscom.com.pk/products/es-300p-dome-camera/) | Image sensor | 1/3-inch Sony Super CCD | Not confirmed |
| [ES-300P Indoor Color IR Dome Camera](https://esscom.com.pk/products/es-300p-dome-camera/) | Resolution | 420 TVL | Not confirmed |
| [ES-300P Indoor Color IR Dome Camera](https://esscom.com.pk/products/es-300p-dome-camera/) | Infrared LEDs | 35 | Not confirmed |
| [ES-300P Indoor Color IR Dome Camera](https://esscom.com.pk/products/es-300p-dome-camera/) | Infrared range | 15 m | Not confirmed |
| [ES-300P Indoor Color IR Dome Camera](https://esscom.com.pk/products/es-300p-dome-camera/) | Power | DC 12 V, 500 mA | Not confirmed |
| [ES12 High-Speed Outdoor PTZ Camera](https://esscom.com.pk/products/es12-ptz-camera/) | Low-light rating | 0.7 lux | Not confirmed |

### Values left out because the source is unclear

| Product | What the profile says | Question |
| --- | --- | --- |
| Laser Barcode Scanner | Visible laser diode, 650 nm ±10 nm | Which scanner does this describe? |
| Wired Barcode Scanner | Scan distance 10–700 mm; scanning speed 60 | 60 of what per second? |
| Thermal Receipt Printer | 58 mm / 80 mm paper; 70 mm/s / 250 mm/s | Which speed belongs to which printer? |
| LED & SMD Display Screens | "GTP" | What does it mean? |

## What to send for each project

| Field | Example of what to write |
| --- | --- |
| Title | Short name of the job |
| Location | City, or a general area if the client prefers |
| Sector | Bank, hospital, school, shop, factory and so on |
| System type | Queue management, CCTV, or biometric and access control |
| Scope | What ESSCOM supplied or did |
| Requirement and solution | One or two sentences on the problem and how it was solved |
| Equipment | Products used |
| Photos | At least one real photo, with permission to publish it |
| Year | Year completed |
| Client quote (optional) | Exact words, the person's name and role, and written permission |

Do not send photos that reveal camera positions, server rooms or other security details.

A project record looks like this. Replace every value in capitals.

```ts
{
  id: "PROJECT-SLUG", slug: "PROJECT-SLUG", title: "TITLE",
  location: "CITY", industry: "SECTOR", year: YEAR,
  solutionIds: ["queue-management"],
  description: "ONE-SENTENCE SUMMARY", overview: "SHORT OVERVIEW",
  requirement: "WHAT THE CLIENT NEEDED", solutionProvided: "WHAT WAS DONE",
  scope: "WHAT ESSCOM WAS RESPONSIBLE FOR", equipment: ["EQUIPMENT"],
  outcomes: [], relatedProductIds: [],
  images: [{ src: "/images/projects/FILE.webp", alt: "WHAT THE PHOTO SHOWS", width: WIDTH, height: HEIGHT, approved: true, kind: "photograph" }],
  clientQuote: { text: "EXACT WORDS", name: "NAME", role: "ROLE" }, // optional
  published: true, verificationStatus: "approved",
}
```

## What to send for each client

The client's name, sector, logo file (SVG, or PNG at least 400 pixels wide), website if any, and permission to show the logo.

```ts
{
  id: "CLIENT-SLUG", name: "CLIENT NAME", category: "SECTOR", relationship: "client",
  website: "https://CLIENT-WEBSITE",
  logo: { src: "/logos/FILE.svg", alt: "CLIENT NAME logo", width: WIDTH, height: HEIGHT, approved: true, kind: "logo" },
  published: true, verificationStatus: "approved",
}
```
