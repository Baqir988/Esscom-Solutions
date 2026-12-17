# ESSCOM website

The public website of ESSCOM, live at https://esscom.com.pk. It is built with Next.js 16 (App Router), React 19, strict TypeScript and Tailwind CSS. Pages are prerendered at build time. There is no database, login, analytics or server that stores visitor data.

- What changed most recently: [CHANGES.md](CHANGES.md)
- What ESSCOM still needs to supply or confirm: [OWNER_INPUT_NEEDED.md](OWNER_INPUT_NEEDED.md)

## Run it locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For a production preview, run `npm run build` and then `npm run start`.

## Where content lives

| To change | Edit |
| --- | --- |
| Phone, WhatsApp, email, offices, hours, social links | `src/data/site.ts` |
| Company introduction, capabilities, "How we work" steps, company figures | `src/data/company.ts` |
| Product list, names and photos | `src/data/products.ts` |
| Product descriptions, benefits and specifications | `src/data/product-content.ts` |
| Product categories | `src/data/product-categories.ts` |
| Solution pages | `src/data/solutions.ts` |
| Step and system diagrams | `src/data/diagrams.ts` |
| Solar calculator appliances | `src/data/appliance-presets.ts` |
| Projects | `src/data/projects.ts` |
| Clients and partners | `src/data/clients.ts`, `src/data/partners.ts` |
| Menu and footer links | `src/data/navigation.ts` |
| Illustrations at the top of each page | `src/components/visuals/`, with their movement in `src/app/scenes.css` |
| Removed addresses and where they lead | `next.config.ts` |

Business details are read from `site.ts` only. Do not type a phone number or address into a component.

Sections with no data are not shown. Empty categories, projects, clients and company figures stay out of the menus and the sitemap until real records exist.

### Email address

`EMAIL` at the top of `src/data/site.ts` is the address shown everywhere on the site. Change that one line to use a new address, or set it to `null` to hide every email button, card and structured-data field.

### Products

60 of the 105 products on file are public. The other 45 are held back because there is no photo that shows the right item.

To add a product:

1. Add a row to the right category in `src/data/products.ts`: address slug, name, internal source note, model and image id. The source note is never shown on the site.
2. Add an entry with the same slug to `src/data/product-content.ts`: `summary`, `overview`, `benefits`, `audience` and, if known, `specs`. A product without its own wording is never published.
3. Give it a photo. Put the original in `public/images/catalog-refresh/`, run `npm run media:catalog-refresh` to create the smaller copies, then list it under `refreshedMedia` in `products.ts`.

To publish one of the 45, do step 3 and, if it has no wording yet, step 2.

### The `verified` flag

Every specification has a `verified` flag. Both kinds are shown on the product page, with one note asking buyers to confirm before ordering.

- `false`: the value comes from the company profile and nobody has checked it.
- `true`: ESSCOM has confirmed it. The row gets a "Verified" badge.

Change a row to `true` only after checking that value. Do not change them in bulk.

### Projects and clients

Add records to `projects.ts` and `clients.ts`. A record appears when `published` is `true`, `verificationStatus` is `"approved"` and it has an approved photo or logo. The menu links, sitemap entries and homepage sections then appear by themselves. The fields are described in [OWNER_INPUT_NEEDED.md](OWNER_INPUT_NEEDED.md).

## Enquiries

The contact form checks the visitor's answers, then opens WhatsApp with the message ready to send. The website does not send or store anything. `src/lib/enquiry.ts` builds the message, and links such as "Request quote" fill in the product name.

## Checks

Run these before pushing:

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run test:e2e
```

`npm run test:e2e` needs a finished build, Google Chrome, and WebKit (`npm run test:browser:install`). It starts its own server on port 3101. It covers every page type at seven screen widths, keyboard use, reduced motion, and accessibility.

With `npm run start` running in another terminal:

```sh
npm run check:routes -- http://127.0.0.1:3000
npm run measure:performance -- http://127.0.0.1:3000 final
```

## Deploy

Vercel builds and publishes every push to `main`. Pushes to other branches create a private preview that search engines are told to ignore.

1. Work on a branch and run the checks above.
2. Merge into `main` and push.
3. Open https://esscom.com.pk and check the pages you changed.

Environment variables are read at build time, so redeploy after changing one.

| Variable | Use |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://esscom.com.pk` for Production. Leave it unset for previews. |
| `SITE_INDEXING` | `production` for Production. Previews are never indexed. |

Leave the Output Directory setting in Vercel empty. To see canonical links and structured data locally, build with `NEXT_PUBLIC_SITE_URL=https://esscom.com.pk`.

## Files that stay private

`.gitignore` keeps source documents, `private/`, internal audit registers, secrets and test output out of Git. Never force them in.

`npm run media:inspect` and `npm run media:prepare` process photos taken from the company profile. They need the private archive, so they do not work from a fresh copy of this repository. The `PHASE*_REPORT.md`, `*_AUDIT.md`, `VALIDATION.md` and `DEPLOYMENT_CHECKLIST.md` files record earlier work and may not match the current site.
