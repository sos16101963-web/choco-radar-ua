import { renderSitemapIndexXml, XML_HEADERS } from '@/lib/sitemapData';

export const dynamic = 'force-static';

export function GET() {
  return new Response(renderSitemapIndexXml(), { headers: XML_HEADERS });
}
