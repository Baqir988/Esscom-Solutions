/** Writes structured data for search engines; renders nothing when there is no data. */
export function JsonLd({ data }: { data: object | object[] | undefined }) {
  if (!data) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
