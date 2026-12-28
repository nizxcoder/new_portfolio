const normalizeUrl = (url: string) => url.replace(/\/+$/, "");

const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();

export const siteUrl =
  configuredUrl
    ? normalizeUrl(configuredUrl)
    : vercelUrl
      ? `https://${normalizeUrl(vercelUrl)}`
      : "http://localhost:3000";
