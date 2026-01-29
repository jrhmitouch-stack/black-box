import { siteConfig } from '@/lib/data/site';
import { publications } from '@/lib/data/publications';

export function GET() {
  const items = publications
    .map(
      (item) => `
<item>
  <title>${item.title}</title>
  <link>${siteConfig.baseUrl}/publications/${item.slug}</link>
  <description>${item.excerpt}</description>
  <pubDate>${new Date(item.date).toUTCString()}</pubDate>
</item>`
    )
    .join('');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${siteConfig.name}</title>
    <link>${siteConfig.baseUrl}</link>
    <description>${siteConfig.description}</description>
    ${items}
  </channel>
</rss>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml' }
  });
}
