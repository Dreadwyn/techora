import { getCollection } from 'astro:content';
import { SITE } from '@data/site';

export async function GET(context) {
  const site = (context.site?.toString() || SITE.url).replace(/\/$/, '');
  const guides = (await getCollection('guides', ({ data }) => data.status === 'published' && data.locale === 'en'))
    .sort((a, b) => b.data.updated.getTime() - a.data.updated.getTime());

  const items = guides
    .map(
      (g) => `
    <item>
      <title><![CDATA[${g.data.title}]]></title>
      <description><![CDATA[${g.data.description}]]></description>
      <link>${site}/guides/${g.slug}/</link>
      <guid>${site}/guides/${g.slug}/</guid>
      <pubDate>${g.data.published.toUTCString()}</pubDate>
    </item>`
    )
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${SITE.name}</title>
    <description>${SITE.tagline}</description>
    <link>${site}/</link>
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
