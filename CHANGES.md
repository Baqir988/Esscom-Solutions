# Website update, December 2026

This update fixed the 11 issues from the content audit, then redesigned the site and added interactive tools. Anything that needs an answer from ESSCOM is in [OWNER_INPUT_NEEDED.md](OWNER_INPUT_NEEDED.md).

## Audit issues

| # | Issue | What was done |
| --- | --- | --- |
| 1 | Templated product descriptions | The template is gone. All 60 public products have their own description, benefits and "who it's for", plus their own title, search description, sharing tags and structured data. Company structured data, the sitemap and `robots.txt` cover public pages only. |
| 2 | Specifications hidden | 59 specifications on 14 products are now shown, with one note asking buyers to confirm before ordering. None is marked "Verified", because ESSCOM has not confirmed any yet. Products without specifications show no table. |
| 3 | Disclaimers that put customers off | Removed across the site and replaced with one short line about representative product images. |
| 4 | Pages that should not be public | The internal camera note, the seven solar example appliances and the Household category were removed. Their old addresses lead to the products or CCTV page. The appliances became presets in the solar calculator. Any category with no public products is hidden everywhere, which currently applies to CNC. |
| 5 | Empty Projects and Clients pages | Both are out of the menu, sitemap and search results until real records exist. The homepage shows "How we work" and the company's capabilities instead. |
| 6 | Biometric and CCTV pages unpublished | Both solution pages are live and linked from the menu, homepage and related products. |
| 7 | Next.js out of date | Upgraded from 16.4.3 to 16.5.2, with React 19.3.1. `npm audit` reports no known vulnerabilities. |
| 8 | Srinagar Highway misspelled | Corrected everywhere. |
| 9 | Brand name and email | The brand is written ESSCOM everywhere, except inside the Facebook address. The old Gmail address was removed, and email buttons stay hidden until a business address is set. |
| 10 | No map links | Each office has a "Get directions" button that opens Google Maps. |
| 11 | README and leftover file | README rewritten, the `.tmp` image deleted and `*.tmp` ignored by Git. |

## New features

- **Solar load calculator** at `/solar-load-calculator/`: estimates daily use, peak load, inverter size and number of panels, shows a chart by appliance, and sends the list to the enquiry form.
- **Product comparison:** choose two or three products in one category and see their specifications side by side, with differences marked and bars for numeric values.
- **Catalog:** instant search, category buttons, sorting and a result count. Filters are kept in the page address so a view can be shared.
- **Product pages:** photo enlargement with zoom, related products, and a quote button that fills in the product name.
- **Enquiry form:** checks each answer, then opens WhatsApp with the message ready to send. The website stores nothing.
- **CCTV coverage plan:** switch between home, shop and warehouse layouts to see what each camera covers.
- **Diagrams:** queue, attendance and camera-system steps, each with a text version.
- **Offices map:** a simple map on Home and About with links to directions.
- **Header, menu and contact:** the header shrinks on scroll, "Get a Quote" is always in reach, and phones have WhatsApp and call buttons. There is also a new 404 page.
- **Motion:** short and subtle, and turned off for visitors who ask their device for reduced motion.

## Animated illustrations and design refinements

**Homepage.** The illustration now repeats every 8 seconds without a visible restart. A ticket prints, the signal reaches the display, the number and counter move on, a fingerprint is scanned and approved, and the camera pans. Numbers run from 001 to 099, then start again.

**Page heroes.** Every page now opens with the same style of hero and its own illustration:

| Page | Illustration |
| --- | --- |
| Solutions | Queue, CCTV, solar and attendance connected to one centre |
| Queue Management | People moving through a line as numbers are called |
| CCTV & Surveillance | Floor plan swept by three cameras, with a recorder and screens |
| Attendance & Access | Fingerprint and face scan, with log entries appearing |
| Products | Equipment icons floating on a grid |
| Product categories | Representative product photo on a lit backdrop |
| Solar Products | Panels, inverter, battery and home with energy flowing |
| Product pages | Product photo on a lit backdrop |
| Solar Calculator | Energy meter with a moving needle, sun and battery |
| About Us | The steps from consultation to quotation |
| Contact Us | Map with pins that open each office in Google Maps |
| Projects, Clients & Partners | Connected systems; the working steps |
| Privacy Policy | Shield with a lock |
| Page not found | A kiosk issuing ticket number 404 |

Illustrations stop while they are off screen or the tab is hidden. Each has a pause button, because accessibility rules require one for movement longer than five seconds. Visitors who ask their device for reduced motion see a still picture.

**Design refinements**

- **Menus:** icons and a one-line description for every item, smooth opening, and arrow-key support.
- **Phone menu:** fills the screen, slides in, and keeps "Get a quote" at the bottom.
- **Colours and buttons:** one brand blue instead of several, and the same button and card behaviour everywhere.
- **How we work:** now a dark band, also shown on each solution page.
- **Footer:** separate Solutions, Products, Company and Contact columns.
- **Back to top:** a button on long pages.

**Left out:** a loading state on the enquiry form. It opens WhatsApp immediately, so there is nothing to wait for.

**For ESSCOM to decide:** installation and support steps appear in the About illustration and the "How we work" section only once ESSCOM confirms it offers them. The other open questions are in [OWNER_INPUT_NEEDED.md](OWNER_INPUT_NEEDED.md).

## Removed

- `src/app/[page]/page.tsx`, `src/lib/inquiry.ts`, `src/data/showcase.ts`
- Homepage sections replaced by new ones: `applications-preview`, `approach-section`, `client-partner-preview`, `portfolio-visual`, `why-esscom`
- Components no longer used: `quote-cta`, `connected-systems`, `system-illustration`
- `public/images/client-brochure/queue-equipment.webp.tmp`
- About 60 unused style rules

## Not done, and why

- **Dark mode:** left out. Most product photos have white backgrounds and would look patchy on a dark page.
- **Embedded Google map:** left out to keep the Contact page fast. "Get directions" does the same job.
- **Detailed map outline:** the Contact page shows a simplified outline that fades out in the north, so no disputed border is drawn.
- **Site survey, installation and support steps:** written but hidden until ESSCOM confirms it offers them.
- **Wrong or small photos:** five products still show the wrong item. Replacements are needed from ESSCOM.
- **Prices in search results:** the product data has no price, so Google may list that as a missing optional field. It does not stop pages from being listed.

## Checks

- Type check, lint, 45 unit tests and the production build all pass.
- The browser tests pass in Chrome and in WebKit, the engine Safari uses. They cover every page type at seven widths from 320 to 1920 pixels, keyboard use, looping illustrations, reduced motion, console errors, redirects and automated accessibility checks. Real phones were not tested.
- Testing in WebKit found that menu links could not be clicked in Safari. That is fixed.
- The homepage ran for 2.5 minutes without stopping. The number changed every 8 seconds, all parts stayed in step, it held 60 frames per second, memory stayed level and there were no console errors. A faster run confirmed that 099 is followed by 001.
- Lighthouse, two runs on a local production build with simulated mobile speed. Accessibility, Best Practices and SEO scored 100 on all six pages, and nothing moved while loading (layout shift 0).

| Page | Performance |
| --- | --- |
| Home | 94–95 |
| Catalog | 92 |
| ES-900P camera | 93–94 |
| CCTV solution | 96 |
| Solar calculator | 95 |
| Contact | 96 |
