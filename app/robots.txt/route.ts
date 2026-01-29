import { siteConfig } from '@/lib/data/site';

export function GET() {
  const content = `User-agent: *
Allow: /
Sitemap: ${siteConfig.baseUrl}/sitemap.xml
`;
  return new Response(content, {
    headers: { 'Content-Type': 'text/plain' }
  });
}
