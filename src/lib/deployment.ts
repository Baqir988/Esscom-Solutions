export type DeploymentEnvironment = {
  NEXT_PUBLIC_SITE_URL?: string;
  VERCEL_ENV?: string;
  VERCEL_URL?: string;
  VERCEL_PROJECT_PRODUCTION_URL?: string;
  SITE_INDEXING?: string;
};

const officialProductionUrl = "https://esscom.com.pk";

function origin(value?: string) {
  if (!value?.trim()) return undefined;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash || url.pathname !== "/") return undefined;
    return url.origin;
  } catch { return undefined; }
}

/** Preview builds never inherit a production canonical or indexing permission. */
export function deploymentConfig(env: DeploymentEnvironment) {
  const preview = !!env.VERCEL_ENV && env.VERCEL_ENV !== "production";
  const productionDeployment = env.VERCEL_ENV === "production";
  const configured = origin(env.NEXT_PUBLIC_SITE_URL);
  if (env.NEXT_PUBLIC_SITE_URL?.trim() && !configured && !preview && !productionDeployment)
    throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTPS origin with no credentials, path, query, or fragment.");
  const generated = env.VERCEL_URL ? origin(`https://${env.VERCEL_URL}`) : undefined;
  const production = env.VERCEL_PROJECT_PRODUCTION_URL ? origin(`https://${env.VERCEL_PROJECT_PRODUCTION_URL}`) : undefined;
  const url = preview ? generated : productionDeployment ? officialProductionUrl : configured ?? production ?? generated;
  // Vercel's production target always serves the approved public domain. An old
  // SITE_INDEXING=staging value must not silently noindex the production site.
  const officialDomain = configured === officialProductionUrl;
  // The explicitly approved public origin is authoritative when Vercel's deployment marker or an old SITE_INDEXING value is missing/stale.
  // Only the approved public domain may be indexed. `SITE_INDEXING` is an
  // additional opt-in for local/CI production builds, not permission to index
  // arbitrary preview or test origins.
  const indexable = !preview && (productionDeployment || officialDomain);
  if (env.SITE_INDEXING === "production" && !preview && !configured && !productionDeployment)
    throw new Error("Production indexing requires an approved NEXT_PUBLIC_SITE_URL.");
  return { url, indexable };
}

export const deployment = deploymentConfig({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  VERCEL_ENV: process.env.VERCEL_ENV,
  VERCEL_URL: process.env.VERCEL_URL,
  VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
  SITE_INDEXING: process.env.SITE_INDEXING,
});
