const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** The public address. Vercel provides it; set NEXT_PUBLIC_SITE_URL to use another one. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (host ? `https://${host}` : 'http://localhost:3000');
