const FALLBACK_SITE_URL = "https://socialmind.vercel.app";

export function getSiteUrl() {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!envUrl) return FALLBACK_SITE_URL;
  return envUrl.replace(/\/+$/, "");
}
