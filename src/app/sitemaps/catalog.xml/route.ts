import { getSitemapEntries, renderUrlSetXml, XML_HEADERS } from '@/lib/sitemapData';

export const dynamic = 'force-static';

export function GET() {
  return new Response(renderUrlSetXml(getSitemapEntries('catalog')), { headers: XML_HEADERS });
}
