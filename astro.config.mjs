import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Until the custom domain is connected, the site is served at exzellent.github.io/<repo>.
// The deploy workflow sets PAGES_BASE; locally it is '/'. Always build links with import.meta.env.BASE_URL.
// When exzellentgruppe.de is connected: set PAGES_SITE=https://exzellentgruppe.de and drop PAGES_BASE,
// so canonical URLs, hreflang, the sitemap and social cards point at the real domain.
export default defineConfig({
  site: process.env.PAGES_SITE ?? 'https://exzellent.github.io',
  base: process.env.PAGES_BASE ?? '/',
  i18n: { defaultLocale: 'de', locales: ['de', 'en'], routing: { prefixDefaultLocale: false } },
  integrations: [
    // Writes sitemap-index.xml + sitemap-0.xml under the base path. The 404 page stays out.
    sitemap({ filter: (page) => !/\/404\/?$/.test(page) }),
  ],
});
