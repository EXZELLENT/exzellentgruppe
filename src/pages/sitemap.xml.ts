import type { APIRoute } from 'astro';

/**
 * Convenience alias: @astrojs/sitemap writes sitemap-index.xml (+ sitemap-0.xml).
 * Many tools look for /sitemap.xml first, so this serves the same sitemap index under that name.
 */
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const part = new URL(`${base}/sitemap-0.xml`, site).href;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${part}</loc></sitemap></sitemapindex>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
