import { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/substack'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://rizomatravessia.com'

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: 'monthly', priority: 1.0 },
    { url: `${siteUrl}/sobre`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/servicos`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/blog`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${siteUrl}/guia`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/agendar`, changeFrequency: 'monthly', priority: 0.9 },
  ]

  try {
    const posts = await getAllPosts()
    const blogEntries = posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: new Date(post.pubDate),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))
    return [...staticRoutes, ...blogEntries]
  } catch {
    return staticRoutes
  }
}
