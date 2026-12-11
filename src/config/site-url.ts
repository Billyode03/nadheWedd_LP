/**
 * Public URL of the landing page (no trailing slash). Used for canonical, og:url,
 * absolute OG image, JSON-LD, sitemap.xml and robots.txt.
 *
 * Order: SITE_URL env var → Vercel's production domain (VERCEL_PROJECT_PRODUCTION_URL:
 * the custom domain once it is added in Vercel, the *.vercel.app domain before that)
 * → the planned domain below (local builds).
 */
export const PRIMARY_DOMAIN = 'https://nadhewedd.com';

const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = (
  process.env.SITE_URL || (vercelProduction ? `https://${vercelProduction}` : PRIMARY_DOMAIN)
).replace(/\/$/, '');
