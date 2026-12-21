import { getCollection } from 'astro:content';
import { siteSettings } from '@/lib/data';

export async function GET() {
  if (siteSettings.siteMode === 'demo') return new Response(null, { status: 404, statusText: 'Not Found' });
  const posts = (await getCollection('blog')).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  return new Response(
    JSON.stringify(
      posts.map((p) => ({
        slug: p.slug,
        title: p.data.title,
        description: p.data.description,
        pubDate: p.data.pubDate.toISOString(),
        category: p.data.category,
        heroImage: p.data.heroImage ?? `/blog-${p.slug}-hero.webp`,
      }))
    ),
    { headers: { 'Content-Type': 'application/json' } }
  );
}
