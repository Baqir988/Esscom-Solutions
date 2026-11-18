# ESSCOM website

A corporate technology website built through Phases 1-5, with Phase 6 media preparation, using Next.js App Router, React, strict TypeScript, Tailwind CSS, Lucide icons, and locally bundled Inter. The application is frontend-only and uses Next.js standard production output for Vercel; eligible routes are prerendered during the build. No database, authentication, API backend, analytics, or non-operational contact form is included.

The current release is a **staging/review website**. The official phone/WhatsApp number and business email supplied by ESSCOM are configured site-wide. The Islamabad and Lahore office addresses are configured site-wide. Map links and social profiles remain pending. Product models, installations, client/partner relationships, and legal copy remain approval-dependent. Phase 6 extracted every embedded profile image and prepared private WebP derivatives. Historical profile images remain subject to rights and division attribution checks. Only queue management is currently published as a solution category based on ESSCOM-specific references; other catalog categories await confirmation.

## Setup and local preview

Use Node.js **24.x** and npm. Exact dependency versions are recorded in package-lock.json. On Windows, use npm.cmd if PowerShell blocks npm.ps1.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Production preview:

```sh
npm run build
npm run start
```

The production server uses Next.js next start and serves the .next build. Stop the dev server first, or choose a different port (PowerShell: $env:PORT=3001).

## Checks

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run test:browser:install
npm run test:e2e
```

Deployment indexing behavior is covered by unit tests; use the configured Vercel Preview environment to verify real deployment metadata and routes.

Browser tests require installed Google Chrome and Playwright WebKit. They start and stop a Next.js production server on an isolated port. The suite covers 13 public routes at 320, 360, 390, 430, 768, 1024, 1280, 1440, and 1920 pixels; navigation, focus, search/filter/sort/reset, FAQs, 404s, and axe WCAG A/AA checks. These are desktop browser engines, not physical Android/iPhone tests. WebKit link keyboard activation is tested with explicit focus because its platform default can skip links on Tab. Unit tests cover publication gates and unexposed product/project templates using synthetic fixtures confined to tests/.

With a separate preview running:

```sh
npm run check:routes -- http://127.0.0.1:3001
npm run measure:performance -- http://127.0.0.1:3001 final
```

Lighthouse uses one cold navigation per representative route, default simulated mobile throttling, and local headless Chrome. JSON reports go to ignored artifacts/. INP requires interaction/field measurement and is not supplied by this navigation audit. Test screenshots and traces are in ignored test-results/; HTML results are in playwright-report/. See PHASE5_REPORT.md and VALIDATION.md for executed results and limitations.

## Structure

- src/app/: homepage, About, Solutions and queue-management detail page, Products, Projects, Clients & Partners, Contact, staging Privacy, custom 404, robots and sitemap.
- src/components/: shared layout/UI, contact, catalog, portfolio, and content sections.
- src/data/: centralized solutions, products, projects, clients, partners, and brand/contact configuration.
- src/types/: typed records, media, publication gates, and contact data.
- src/lib/: search/filter logic, contact URLs, publication selectors, deployment policy, metadata, route inventory.
- src/hooks/: hydration readiness and mobile dialog behavior.
- public/images/, public/logos/, public/icons/: approved local assets only; source-profile images and logos remain private.
- scripts/: route/link checks, performance measurement, and private media workflows.
- tests/: unit/rendering tests plus tests/e2e/ browser coverage.

The internal CONTENT_VERIFICATION.md is maintained locally and excluded from GitHub by .gitignore. Share it only through an approved internal channel. Do not commit source profiles, private records, credentials, .env.local, build outputs, or QA artifacts.

## Updating content

### Solutions

Edit src/data/solutions.ts. The same records power navigation, directory cards, homepage, related links, and static detail routes. Use unique slugs and valid relatedSlugs. Only queue management is currently published based on the profile’s ESS-Queue Management System and Powered by ESSCOM Solutions references. CCTV, biometric/access, POS, digital signage, IT/communications, and broader capability claims require division/scope confirmation before publication.

### Products

Add typed Product records to src/data/products.ts. Every model needs a unique id/slug, a published solution categoryId, description/overview, keywords, approved images, applications, and valid relatedProductIds. Publish only with verificationStatus: "approved" and published: true. Features/specifications have separate verified flags. Never infer availability, pricing, stock, warranties, or manufacturer relationships.

With no approved product models, the catalog shows three queue-system equipment categories and links to the queue solution. Product detail templates exist, but no fictional detail routes are generated. next.config.ts enables the page.product.tsx extension only when published records exist; keep this convention so unpublished templates never become public routes.

### Projects

Add Project records to src/data/projects.ts with attributed scope, requirements, solution, technology, industry, valid solutionIds, and permission to publish. Approval and publication flags plus an approved actual-installation photograph are required. Outcome records have separate verification flags. Do not expose sensitive site/security layouts. page.project.tsx uses the same conditional route convention as products. Filters appear only when the published collection has enough applicable records.

### Clients and partners

Use src/data/clients.ts and partners.ts. Names, logo rights, relationship type, and any official HTTPS links require approval. A manufacturer or historical parent-company reference is not automatically an ESSCOM partner. Unapproved names belong outside src/ and public/.

### Contact information

Update only src/data/site.ts with company-provided phone/WhatsApp numbers (international country code included), email, office entries, optional Google Maps URLs, and HTTPS social links. Do not copy the broader profile's contact block. Missing/invalid channels are hidden; no form claims to send anything.

src/lib/contact.ts normalizes telephone/WhatsApp numbers without guessing a country, encodes contextual messages and email subjects, and validates Maps destinations. ContactActions, ContactCTA, product quote links, and the footer share this configuration. The product/solution/project name comes from structured data. Links open the chosen app; the visitor must send the inquiry there. Automated tests validate URL construction with synthetic fixtures, not actual message delivery. [WhatsApp click-to-chat reference](https://faq.whatsapp.com/5913398998672934).

### Images and fonts

Public visuals currently use code-drawn conceptual illustrations and a generic queue glyph favicon (not an ESSCOM logo). No DOCX image or logo is public. Private media contains 616 unique extracted images and 502 WebP derivatives across responsive sizes. Inter is one local variable WOFF2 (48,256 bytes) with swap display. Avoid adding remote font requests.

Future approved assets should be resized and compressed to appropriate WebP/AVIF dimensions before entering public/. Store src, alt, width, height, approved, and kind in MediaAsset. Keep aspect ratios reserved. ApprovedImage provides lazy loading and error fallback; MediaGallery supports approved thumbnails. Website images currently use approved local source variants and do not depend on a remote image service. Raw source images remain outside public/. Do not publish a profile image without documented media rights and division attribution.

## SEO and indexing

Copy .env.example to .env.local only if you need local URL configuration. Variables are read at build time; changing them requires a rebuild.

| Variable | Meaning |
| --- | --- |
| NEXT_PUBLIC_SITE_URL | Actual assigned HTTPS origin, without a path/query/fragment; never a fictional custom domain. |
| SITE_INDEXING | Defaults to staging. Set production only after business and launch approval. |
| VERCEL_ENV / VERCEL_URL | Vercel-provided deployment context; previews use their own generated origin and always stay noindex. |
| VERCEL_PROJECT_PRODUCTION_URL | Vercel's fallback production origin; does not enable indexing by itself. |

Local builds without a URL omit canonicals and structured data. Preview builds emit noindex/nofollow and an empty sitemap. robots.txt allows crawling so search engines can read the noindex metadata; noindex is not access control. Keep Vercel Deployment Protection enabled for review releases.

Production indexing requires both SITE_INDEXING=production and an explicit valid NEXT_PUBLIC_SITE_URL outside a Vercel preview environment. Only published content routes enter the sitemap. Privacy stays noindex and excluded until legal wording is approved; the custom 404 remains noindex. Each page has unique title/description and Open Graph/Twitter metadata. WebSite JSON-LD includes only the brand name and real configured URL; no unsupported company claims, ratings, addresses, or awards are added.

## Production build and Vercel output

next.config.ts uses Next.js default production output (no output: export) with trailingSlash enabled and images.unoptimized enabled. Run npm run build to create .next/, then npm run start to serve the production build locally. Routes that can be prerendered are still generated as static HTML by Next; the project no longer requires an out/ directory. Metadata routes remain build-time generated; there are no API routes or server actions.

Vercel should use the Next.js framework preset and its default output handling. Do not set an Output Directory override such as out; if one was previously entered in Vercel Project Settings, clear it and redeploy. vercel.json keeps the build/install commands and response security headers, while leaving output artifact selection to Vercel.

## GitHub preparation

A local Git repository is initialized; no remote is configured or pushed. Create/select an authorized GitHub repository, preferably private while reviewing business content. Before pushing, verify git remote -v and git status. Review staged files with git diff --cached --stat. .gitignore excludes node_modules, .next, out, secrets, private source documents, internal content verification, and test artifacts; only .env.example is allowlisted.

Add the exact authorized remote with git remote add origin YOUR_REPOSITORY_URL, then push the intended branch. Never substitute an unrelated account/repository or force-push existing history.

## Vercel staging deployment

The repository includes vercel.json with the Next.js framework preset, npm ci, npm run build, and basic response security headers. It intentionally does not specify outputDirectory; Vercel detects Next.js runtime output. Select Node.js 24.x and set the project root to the directory containing package.json. Vercel handles asset compression; confirm deployed response headers during post-deployment QA.

ESSCOM is commercial. [Vercel requires Pro or Enterprise for commercial usage](https://vercel.com/docs/limits/fair-use-guidelines). An authorized owner must verify the existing team plan; do not use Hobby, purchase a plan automatically, or change billing.

For the first preview, after verifying the account/team:

```sh
npx vercel login
npx vercel whoami
npx vercel teams ls
npx vercel link --scope AUTHORIZED_TEAM
npx vercel --scope AUTHORIZED_TEAM
```

Use an existing authorized project or create ESSCOM under the confirmed team. Do not add --prod for this first release. Keep SITE_INDEXING=staging in both Preview and Production environment settings initially. Leave NEXT_PUBLIC_SITE_URL unset for preview so VERCEL_URL supplies the actual generated origin. Keep system environment variables exposed to the build and retain deployment protection. Confirm the CLI's account, project, plan, and returned .vercel.app URL; do not paste credentials into source files or chat.

After preview verification, connect the authorized GitHub repository in the Vercel project's Git settings. Choose the production branch deliberately; pushes to other branches create previews. Review environment-variable scopes before each deployment. [Vercel preview environments](https://vercel.com/docs/deployments/environments) and [system variables](https://vercel.com/docs/environment-variables/system-environment-variables).

Verify HTTPS, direct/deep links and refresh, custom 404s, assets and prefetched RSC files, mobile menus, catalog controls, FAQs, console, and configured contact links on the actual URL. Do not disable protection to get a public performance scan. Record the verified URL in DEPLOYMENT_CHECKLIST.md. No actual Vercel deployment is currently recorded.

## Later production/domain release

Before indexing: approve the legal/privacy text, company copy, contact channels, asset rights, and required business records; complete physical-device checks and authorize launch. Set NEXT_PUBLIC_SITE_URL to the assigned production .vercel.app origin and SITE_INDEXING=production only then. Rebuild and inspect canonical URLs, sitemap, robots, structured data, and response headers.

A future custom domain must first be purchased/owned and authorized separately. Add it in Vercel Project Settings > Domains, apply Vercel's displayed DNS records, verify HTTPS and redirects, update NEXT_PUBLIC_SITE_URL, and redeploy. No domain purchase or billing change is part of this phase.

## Profile media workflow

See ESSCOM_FINAL_CONTENT_AND_MEDIA_AUDIT.md for current findings and MEDIA_INVENTORY.md for the full count and per-asset review. PHASE6_REPORT.md records the earlier image-processing pass, which was superseded by the current rights and attribution audit. MEDIA_INVENTORY.md, CONTENT_VERIFICATION.md, HIGH_RESOLUTION_ASSETS_REQUIRED.md, PORTFOLIO_AND_PARTNER_APPROVAL.md, ESSCOM_FINAL_CONTENT_AND_MEDIA_AUDIT.md, src/data/media-manifest.json, scripts/profile-review.mjs annotations, and private/company-profile/ archive are local internal artifacts; review current .gitignore before publishing the repository. Keep a separate authorized backup of them; a clean public checkout intentionally does not contain the original profile or review material.

The DOCX is available in reference-documents/ for local review. The extraction script accepts an explicit source path and never edits that document. For a fresh source file, run:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/extract-profile.ps1 -Source 'C:\Users\Lenovo\Downloads\PROFILE TECHNOWORD (NEW)_compressed (2) (1).docx'
npm run media:inspect
# Review all contact sheets; maintain the private scripts/profile-review.mjs annotations.
npm run media:prepare
npm run check:media
npm run check:media:browser
```

Sharp is an explicit development dependency. The extraction uses Windows PowerShell/.NET ZIP/XML APIs. It preserves all original bytes, including exact duplicates, and maps relationships to nearby text, XML sections and cached page segments. Cached segments are not printed page numbers. A different source document requires a fresh visual review and updated classification notes; do not blindly reuse the existing ID annotations.

The local review gallery is private/company-profile/review.html. It links unmodified originals and privately optimized variants. No private source files belong in public/. Do not import media-manifest.json into application code: it includes unapproved historical and personnel context. The website imports only the public allowlist src/data/media.ts.

### Publish a specifically approved image

1. Record the approved asset ID, image rights, ESSCOM attribution, permitted placement and display limitations in the internal approval register. Product-category imagery does not establish model availability/specifications. Projects, people, clients, partners and facilities need their own attribution/consent decisions.
2. Choose the best reviewed original/derivative, keeping native size and full product framing. Request larger source files where needed; do not upscale. The old publish helper is intentionally disabled; do not enable it or copy media into public until individual rights and attribution approvals are recorded.
3. Keep each public `MediaAsset` in `src/data/media.ts` with descriptive alt, verified native width/height, `approved: true`, `kind`, `sourceAssetId`, `sourceReference`, a clearly qualified caption, and local responsive variants. The application never calls the Next runtime image API.
4. Map the asset ID in `mediaPlacements.solutions` or `mediaPlacements.equipment`. This updates shared solution cards/detail visuals and equipment cards on the homepage/catalog. Product/project image arrays and approved relationship logos can reuse `getApprovedMedia(id)`; keep their separate publication gates. Do not add a project/client record just to display a photograph.
5. Keep any hero below its source-size limit. The current low-resolution logo is not a replacement for approved vector artwork. About/Home general visuals remain unchanged until suitable attributed assets exist.
6. Rebuild and rerun media, export and browser checks, then measure performance before a protected Vercel preview. Update the internal manifest/report to reflect actual approvals and published variants. Actual product/project galleries still need public-route testing once their records are approved.

Responsive WebP selection is browser-native through picture/source; dimensions reserve space, low-priority images are lazy, and missing/unapproved media uses existing fallbacks. No new runtime image/gallery dependency was introduced. Private image checks require the local review archive; normal build, lint, unit tests and website browser tests work without it.


## Profile-based catalog update

The product catalog is now centralized in `src/data/products.ts`, with category attribution/source metadata in `src/data/product-categories.ts`. It contains 113 historical product, equipment-family, and service references across 13 searchable categories, with static detail pages. The catalog is not a stock/availability statement: cards and detail pages disclose the profile source and division/ownership status. Queue Management is the only category explicitly identified with ESSCom Solutions; TECHNOVATION, Techno Solar, Wallers, and factory-section references are labeled separately. See `PRODUCT_CATALOG_AUDIT.md` and `CONTENT_VERIFICATION.md`.

Selected embedded profile photographs are used in product categories as representative imagery only. Optimized public variants are under `public/images/profile-catalog/`; source originals remain in the private archive. Project, client, partner and logo images are not included. Phone, WhatsApp, and email inquiry actions use the official contact values configured in src/data/site.ts.
