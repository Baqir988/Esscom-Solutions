import sharp from "sharp";

const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#eef3fa"/>
  <path d="M0 0h610c-24 158 28 309-8 630H0z" fill="#0b1f3a"/>
  <path d="M0 0h15v630H0z" fill="#06b6d4"/>
  <text x="68" y="92" fill="#f8fafc" font-family="Arial, sans-serif" font-size="34" font-weight="700" letter-spacing="2">ESSCOM</text>
  <rect x="68" y="127" width="58" height="5" rx="2.5" fill="#06b6d4"/>
  <text x="68" y="210" fill="#67e8f9" font-family="Arial, sans-serif" font-size="19" font-weight="700" letter-spacing="2">QUEUE MANAGEMENT</text>
  <text x="68" y="282" fill="#ffffff" font-family="Arial, sans-serif" font-size="48" font-weight="700">Clearer service flow</text>
  <text x="68" y="344" fill="#ffffff" font-family="Arial, sans-serif" font-size="38" font-weight="600">for business operations</text>
  <text x="68" y="421" fill="#cbd5e1" font-family="Arial, sans-serif" font-size="21">Ticketing · Counter displays · Service systems</text>
  <text x="68" y="462" fill="#cbd5e1" font-family="Arial, sans-serif" font-size="19">Islamabad · Lahore · Pakistan</text>
  <rect x="68" y="525" width="320" height="1" fill="#334155"/>
  <text x="68" y="563" fill="#94a3b8" font-family="Arial, sans-serif" font-size="15" letter-spacing="1">BUSINESS TECHNOLOGY SOLUTIONS</text>
  <rect x="642" y="48" width="510" height="534" rx="22" fill="#ffffff"/>
</svg>`);

const image = await sharp("public/images/catalog-refresh/queue-ticket-kiosk.jpeg")
  .resize(470, 500, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 1 } })
  .png()
  .toBuffer();

await sharp(svg)
  .composite([{ input: image, left: 662, top: 65 }])
  .png()
  .toFile("public/images/esscom-og.png");
