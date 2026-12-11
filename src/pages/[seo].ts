import type { APIRoute, GetStaticPaths } from 'astro';
import { SITE_URL } from '../config/site';

export const getStaticPaths: GetStaticPaths = () => [
  { params: { seo: 'robots.txt' } },
  { params: { seo: 'sitemap.xml' } },
];

export const GET: APIRoute = ({ params }) => {
  if (params.seo === 'robots.txt') {
    return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
  const lastmod = new Date().toISOString().slice(0, 10);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${SITE_URL}/</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
