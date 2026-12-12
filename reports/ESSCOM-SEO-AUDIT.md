# ESSCOM Automated SEO & Indexing Audit

**Audit date:** 12 December 2026  
**Project:** Next.js production-configured build for https://esscom.com.pk  
**Live access:** The audit runner could not fetch the production site. Browser access returned “URL is not accessible,” and Node fetch failed. Thus all route-level HTTP and rendered HTML results below are explicitly from the local production build, not from Vercel.

## Results at a glance

| Measure | Result |
|---|---|
| Public indexable URLs found in sitemap | 89 unique |
| Route composition | 7 main pages (home plus six sections), 1 solution detail, 13 product categories, 68 product details |
| URLs successfully tested against local production build | 89/89 returned HTTP 200 |
| URLs successfully tested on the live production domain | 0/89; the host was inaccessible from this runner |
| Missing / duplicate titles or descriptions | 0 / 0 |
| Canonicals | 89/89 match the official production URL |
| Public robots / Googlebot metadata | 89/89 are index, follow |
| Public X-Robots-Tag headers | 0 found in local production responses |
| Internal page links checked | 90 unique targets; all returned HTTP 200 locally |
| Images | 501 rendered image instances, 64 unique local image paths; all referenced image URLs returned HTTP 200 locally; 0 missing alt attributes |
| Google indexing status | Not independently checked; no authorized Search Console API or connection is available |

The homepage was previously reported by the site owner as indexed in Search Console. This audit did not independently verify that report or inspect Google indexing for the other URLs.

## Findings and fixes

### Indexing and deployment configuration

The prior fix in src/lib/deployment.ts is present and passed its test matrix. A fresh production build was run with VERCEL_ENV=production, NEXT_PUBLIC_SITE_URL=https://esscom.com.pk, and the stale SITE_INDEXING=staging value. Production output remained indexable, confirming that the staging flag does not override a production deployment. Preview deployments remain non-indexable by the same deployment policy.

All 89 sitemap pages rendered exactly one robots meta directive of index, follow and one Googlebot directive of index, follow. No X-Robots-Tag header was returned by local production responses. next.config.ts defines no custom robots header and vercel.json contains only security headers; no middleware file was found. The only local non-indexable content route is /privacy/ (noindex, nofollow), which is intentionally excluded from the sitemap. Next.js also marks not-found output noindex. The staging placeholder route list is empty.

Only .env.example is present in the project root; no local runtime environment file was found. Its documentation says local builds default to staging and Vercel Preview remains noindex. Vercel dashboard values were not available for inspection.

### Robots.txt and sitemap

Local production responses returned HTTP 200 for both files. robots.txt allows / and references https://esscom.com.pk/sitemap.xml. The generated sitemap is valid XML with 89 unique URLs, all on the official HTTPS origin. It includes all currently published page, solution, product-category and product-detail routes. It omits privacy and has no project detail URLs because no projects are currently approved/published; the projects index page is included. No fabricated lastmod values are emitted because the content records do not provide authoritative modification dates.

### Page metadata, links, headings and images

Across the 89 rendered public pages, titles and descriptions are present and unique, canonical URLs match each sitemap URL, and each page has one H1. The full sitemap crawl found 90 unique internal page-link targets, all returning HTTP 200 on the local production server. It also checked all 501 rendered image instances: there were no missing alt attributes. All 64 unique referenced image URLs returned HTTP 200 locally. These checks establish local output integrity, not external CDN or live Vercel availability.

### Structured data and social metadata

The production root layout emits the existing Organization and WebSite JSON-LD. Existing page metadata uses canonical-gated Open Graph and Twitter card data. The audit did not add or alter schema or social metadata. Live sharing-image availability could not be checked because production was unreachable; local image references are part of the local asset checks above.

### Performance and responsive checks

The latest recorded Lighthouse baseline in VALIDATION.md is from 29 October 2026, not a new live measurement: Home / Products / Contact Performance 94 / 98 / 95, Accessibility 100 / 100 / 100, Best Practices 100 / 100 / 100, SEO 63 / 63 / 63, LCP 2.57 / 2.36 / 2.46 seconds, CLS 0, and TBT 207 / 85 / 177 ms. The report notes the homepage narrowly misses the LCP target and INP was not measured. The SEO scores predate this production-configured indexing audit and should not be interpreted as current Google results.

A fresh npm run test:e2e attempt did not complete cleanly in this runner. The Chrome project could not launch because the installed Chrome distribution is missing. WebKit runs reported image-load assertions while lazy images were still offscreen, a navigation expectation timeout, and a full-page screenshot exceeding the browser’s 32,767-pixel limit; some WebKit tests passed, but the runner timed out before producing a final summary. The repository’s prior 29 October validation recorded 234 responsive route/viewport observations across Chrome and WebKit; that historical pass does not replace a clean current rerun.

## URL-by-URL local production audit

Every row below was fetched from the local Next.js production server after the production-configured build. GSC index status is intentionally “Not checked” for every page because this workspace has no authorized Search Console integration. None of the statuses in this table asserts that the live Vercel response is currently the same.

| # | Production URL | Local prod HTTP | Robots / Googlebot | Canonical | Title + description | Sitemap | GSC index status |
|---:|---|---:|---|---|---|---|---|
| 1 | https://esscom.com.pk/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 2 | https://esscom.com.pk/about/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 3 | https://esscom.com.pk/solutions/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 4 | https://esscom.com.pk/products/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 5 | https://esscom.com.pk/projects/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 6 | https://esscom.com.pk/clients-partners/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 7 | https://esscom.com.pk/contact/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 8 | https://esscom.com.pk/solutions/queue-management/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 9 | https://esscom.com.pk/products/tf-70-biometric-terminal/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 10 | https://esscom.com.pk/products/es-fa-1500-terminal/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 11 | https://esscom.com.pk/products/es-400da-rfid-terminal/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 12 | https://esscom.com.pk/products/es-5000a-biometric-terminal/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 13 | https://esscom.com.pk/products/facial-attendance-terminals/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 14 | https://esscom.com.pk/products/fingerprint-attendance-terminals/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 15 | https://esscom.com.pk/products/rfid-attendance-readers-cards/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 16 | https://esscom.com.pk/products/biometric-access-control-system/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 17 | https://esscom.com.pk/products/magnetic-door-lock/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 18 | https://esscom.com.pk/products/electric-bolt-lock/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 19 | https://esscom.com.pk/products/gsm-panic-alarm/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 20 | https://esscom.com.pk/products/multimedia-projector/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 21 | https://esscom.com.pk/products/projector-screens/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 22 | https://esscom.com.pk/products/paper-shredder/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 23 | https://esscom.com.pk/products/fire-alarm-system/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 24 | https://esscom.com.pk/products/pos-touch-system/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 25 | https://esscom.com.pk/products/pos-terminal/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 26 | https://esscom.com.pk/products/electronic-cash-register/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 27 | https://esscom.com.pk/products/es-1250-laser-scanner/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 28 | https://esscom.com.pk/products/laser-barcode-scanner/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 29 | https://esscom.com.pk/products/wired-barcode-scanner/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 30 | https://esscom.com.pk/products/wireless-barcode-scanner/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 31 | https://esscom.com.pk/products/omnidirectional-barcode-scanner/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 32 | https://esscom.com.pk/products/thermal-receipt-printer/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 33 | https://esscom.com.pk/products/pos-cash-drawer/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 34 | https://esscom.com.pk/products/desktop-thermal-transfer-printer/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 35 | https://esscom.com.pk/products/ess-queue-management-system/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 36 | https://esscom.com.pk/products/queue-ticket-kiosk/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 37 | https://esscom.com.pk/products/queue-counter-display/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 38 | https://esscom.com.pk/products/queue-operator-keypad/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 39 | https://esscom.com.pk/products/outdoor-speed-dome-camera/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 40 | https://esscom.com.pk/products/indoor-speed-dome-camera/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 41 | https://esscom.com.pk/products/unmapped-es-camera-models/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 42 | https://esscom.com.pk/products/es-0022-outdoor-dome/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 43 | https://esscom.com.pk/products/es-1200sd-outdoor-dome/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 44 | https://esscom.com.pk/products/es-900p-weatherproof-camera/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 45 | https://esscom.com.pk/products/es-600p-weatherproof-camera/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 46 | https://esscom.com.pk/products/es-700p-camera/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 47 | https://esscom.com.pk/products/es-300p-dome-camera/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 48 | https://esscom.com.pk/products/es12-ptz-camera/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 49 | https://esscom.com.pk/products/indoor-color-ccd-camera/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 50 | https://esscom.com.pk/products/video-recording-system/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 51 | https://esscom.com.pk/products/cctv-monitoring-equipment/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 52 | https://esscom.com.pk/products/smd-digital-pole-streamer-p6/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 53 | https://esscom.com.pk/products/outdoor-p4-led-module/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 54 | https://esscom.com.pk/products/p3-outdoor-smd-screen/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 55 | https://esscom.com.pk/products/led-smd-screens-gtp/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 56 | https://esscom.com.pk/products/telephone-exchange/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 57 | https://esscom.com.pk/products/fax-machine/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 58 | https://esscom.com.pk/products/audio-conference-system/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 59 | https://esscom.com.pk/products/computer-laptop-it/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 60 | https://esscom.com.pk/products/networking-equipment/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 61 | https://esscom.com.pk/products/maintenance-free-battery/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 62 | https://esscom.com.pk/products/generator/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 63 | https://esscom.com.pk/products/techno-smart-lockers/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 64 | https://esscom.com.pk/products/solar-panels/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 65 | https://esscom.com.pk/products/solar-panel-mounting-structures/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 66 | https://esscom.com.pk/products/automatic-sliding-gates/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 67 | https://esscom.com.pk/products/road-blockers/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 68 | https://esscom.com.pk/products/turnstile-gates/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 69 | https://esscom.com.pk/products/parking-barriers-bollards/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 70 | https://esscom.com.pk/products/television/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 71 | https://esscom.com.pk/products/air-conditioner/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 72 | https://esscom.com.pk/products/microwave-oven/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 73 | https://esscom.com.pk/products/electric-motor/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 74 | https://esscom.com.pk/products/water-heater/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 75 | https://esscom.com.pk/products/refrigerator/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 76 | https://esscom.com.pk/products/washing-machine/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 77 | https://esscom.com.pk/products/category/biometric-access-control/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 78 | https://esscom.com.pk/products/category/office-presentation/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 79 | https://esscom.com.pk/products/category/pos-retail/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 80 | https://esscom.com.pk/products/category/queue-management/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 81 | https://esscom.com.pk/products/category/cctv-surveillance/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 82 | https://esscom.com.pk/products/category/digital-signage/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 83 | https://esscom.com.pk/products/category/it-communications/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 84 | https://esscom.com.pk/products/category/power-backup/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 85 | https://esscom.com.pk/products/category/smart-lockers/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 86 | https://esscom.com.pk/products/category/solar-products/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 87 | https://esscom.com.pk/products/category/cnc-fabrication/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 88 | https://esscom.com.pk/products/category/physical-security/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |
| 89 | https://esscom.com.pk/products/category/household-electronics/ | 200 | index, follow / index, follow | Match | Present, unique | Yes | Not checked |

## Verification commands and results

| Check | Result |
|---|---|
| npm run build with production environment markers and SITE_INDEXING=staging | PASS; Next.js generated the production routes |
| npm run test | PASS; 32 tests |
| npm run typecheck | PASS |
| npm run check:routes -- http://127.0.0.1:4199 | PASS; 11 direct routes, 16 static assets, 9 expected 404 destinations |
| npm run lint | FAIL; four warnings are in generated .github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs (unused crypto, serializedToolInput, toolInput, and payload) and the script treats warnings as errors |
| Source lint excluding generated modernize runtime | PASS; npx eslint . --max-warnings=0 --ignore-pattern **/.github/modernize/** |
| npm run test:e2e | INCOMPLETE/FAIL in this runner; see responsive-check notes above |
| Live HTTPS, Vercel response headers, live robots.txt and live sitemap | NOT VERIFIED; production host was inaccessible from this audit environment |

## Remaining actions

1. No Search Console API or authorized Google connection was available. To obtain actual indexed/not-indexed results for all 89 URLs, authorize a Search Console integration or run URL Inspection / indexing exports in the ESSCOM property. Do not treat this report’s technical checks as Google indexing confirmation.
2. Recheck the live homepage and representative detail pages, plus live /robots.txt and /sitemap.xml, from an external network after deployment. Inspect response headers for any Vercel dashboard or edge-injected X-Robots-Tag that is not present in the repository configuration.
3. For a clean current browser pass, install the configured Chrome channel and rerun npm run test:e2e; review the WebKit lazy-image, navigation timeout, and oversized screenshot failures separately.
4. No verified sitemap modification dates are available. Add a lastModified source only when maintained content timestamps exist.
5. The repository exposes no relevant Vercel environment values, so this audit cannot verify dashboard overrides. The source policy requires Vercel’s production marker for guaranteed production-mode configuration; preview indexing remains restricted.

No source files were changed during this audit because local production output showed no sitemap-page indexing, metadata, canonical, robots, header, or local link/image failures. The only new deliverable is this report. No deployment or GitHub push was performed.
