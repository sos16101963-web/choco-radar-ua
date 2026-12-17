const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.crafohab.com.ua').replace(/\/$/, '');
const INDEXNOW_KEY = 'c7f4a9e2b1d84f6a9c3e5b7d2a8f1e4c';

function extractLocs(xml) {
  return Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1].trim());
}

async function fetchText(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: HTTP ${res.status}`);
  }
  return res.text();
}

async function collectSitemapUrls(sitemapUrl) {
  const xml = await fetchText(sitemapUrl);
  const locs = extractLocs(xml);

  if (xml.includes('<sitemapindex')) {
    const nested = [];
    for (const childUrl of locs) {
      console.log(`  Fetching child sitemap: ${childUrl}`);
      const childUrls = await collectSitemapUrls(childUrl);
      nested.push(...childUrls);
    }
    return nested;
  }

  return locs;
}

async function main() {
  const sitemapUrl = `${SITE_URL}/sitemap.xml`;
  console.log(`Fetching sitemap from ${sitemapUrl}...`);

  const urls = Array.from(new Set(await collectSitemapUrls(sitemapUrl)));

  if (urls.length === 0) {
    throw new Error('No <loc> URLs found in sitemap.xml');
  }

  const host = new URL(SITE_URL).host;
  const payload = {
    host,
    key: INDEXNOW_KEY,
    keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
    urlList: urls,
  };

  console.log(`Submitting ${urls.length} unique URLs for host ${host} to IndexNow...`);

  const res = await fetch('https://api.indexnow.org/IndexNow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const responseText = await res.text();
  console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
  if (responseText) {
    console.log(responseText);
  }

  if (res.status < 200 || res.status >= 300) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
