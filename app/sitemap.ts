// //app/sitemap.ts
// import type { MetadataRoute } from 'next';
// import { getCategories, getPosts } from '@/lib/data';
// import { SITE_CONFIG } from '@/lib/site';

// export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
//   const [categories, posts] = await Promise.all([getCategories(), getPosts()]);

//   const staticPages: MetadataRoute.Sitemap = [
//     {
//       url: SITE_CONFIG.url,
//       lastModified: new Date(),
//       changeFrequency: 'daily',
//       priority: 1,
//     },
//     {
//       url: `${SITE_CONFIG.url}/blog`,
//       lastModified: new Date(),
//       changeFrequency: 'daily',
//       priority: 0.9,
//     },
//     {
//       url: `${SITE_CONFIG.url}/about`,
//       lastModified: new Date(),
//       changeFrequency: 'monthly',
//       priority: 0.5,
//     },
//   ];

//   const categoryPages: MetadataRoute.Sitemap = categories.map((cat) => ({
//     url: `${SITE_CONFIG.url}/category/${cat.slug}`,
//     lastModified: new Date(cat.created_at),
//     changeFrequency: 'weekly',
//     priority: 0.7,
//   }));

//   const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
//     url: `${SITE_CONFIG.url}/blog/${post.slug}`,
//     lastModified: new Date(post.updated_at || post.published_at),
//     changeFrequency: 'weekly',
//     priority: 0.8,
//   }));

//   return [...staticPages, ...categoryPages, ...postPages];
// }

// app/sitemap.ts
import type { MetadataRoute } from 'next';
import { createClient } from '@supabase/supabase-js';
import { SITE_CONFIG } from '@/lib/site';

// everything in this file is dynamic, so we can use a fresh Supabase client to avoid caching issues
export const dynamic = 'force-dynamic';

// only include posts that are published and have a published_at date in the past
const freshSupabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  {
    global: {
      fetch: (input, init) => fetch(input, { ...init, cache: 'no-store' }),
    },
  }
);

type SitemapPost = {
  slug: string;
  category_id: string | null;
  updated_at: string | null;
  published_at: string;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [postsRes, catsRes] = await Promise.all([
    freshSupabase
      .from('posts')
      .select('slug, category_id, updated_at, published_at')
      .eq('status', 'published')
      .lte('published_at', new Date().toISOString())
      .order('published_at', { ascending: false }),
    freshSupabase.from('categories').select('id, slug, created_at'),
  ]);

  const posts = (postsRes.data ?? []) as SitemapPost[];
  const categories = catsRes.data ?? [];

  const postDate = (p: SitemapPost) => new Date(p.updated_at || p.published_at);

  const maxDate = (dates: Date[], fallback: Date) =>
    dates.length ? new Date(Math.max(...dates.map((d) => d.getTime()))) : fallback;

  const latestPost = maxDate(posts.map(postDate), new Date('2026-09-25'));

  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_CONFIG.url, lastModified: latestPost, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_CONFIG.url}/blog`, lastModified: latestPost, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_CONFIG.url}/about`, changeFrequency: 'monthly', priority: 0.5 },
  ];

  const categoryPages: MetadataRoute.Sitemap = categories
    .map((cat) => {
      const catPosts = posts.filter((p) => p.category_id === cat.id);
      return {
        cat,
        count: catPosts.length,
        last: maxDate(catPosts.map(postDate), new Date(cat.created_at)),
      };
    })
    .filter((c) => c.count > 0) // show only categories with posts
    .map(({ cat, last }) => ({
      url: `${SITE_CONFIG.url}/category/${cat.slug}`,
      lastModified: last,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));

  const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_CONFIG.url}/blog/${post.slug}`,
    lastModified: postDate(post),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [...staticPages, ...categoryPages, ...postPages];
}