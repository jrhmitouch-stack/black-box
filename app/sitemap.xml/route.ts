import { siteConfig } from '@/lib/data/site';
import { episodes } from '@/lib/data/episodes';
import { products } from '@/lib/data/products';
import { publications } from '@/lib/data/publications';

const staticRoutes = [
  '',
  '/services',
  '/publications',
  '/channel',
  '/products',
  '/contact',
  '/about',
  '/faq',
  '/legal/privacy',
  '/legal/terms',
  '/search',
  '/sitemap',
  '/favorites'
];

export function GET() {
  const urls = [
    ...staticRoutes.map((route) => `${siteConfig.baseUrl}${route}`),
    ...publications.map((item) => `${siteConfig.baseUrl}/publications/${item.slug}`),
    ...episodes.map((item) => `${siteConfig.baseUrl}/channel/${item.slug}`),
    ...products.map((item) => `${siteConfig.baseUrl}/products/${item.slug}`)
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `<url><loc>${url}</loc><changefreq>weekly</changefreq><priority>0.7</priority></url>`
  )
  .join('')}
</urlset>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml' }
  });
}
