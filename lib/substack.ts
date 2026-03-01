import Parser from 'rss-parser'

export interface SubstackPost {
  slug: string
  title: string
  excerpt: string
  content: string
  pubDate: string
  link: string
  readingTime: number
}

type CustomFeed = Record<string, never>
type CustomItem = { 'content:encoded': string }

const parser = new Parser<CustomFeed, CustomItem>({
  customFields: { item: ['content:encoded'] },
})

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim()
}

function calculateReadingTime(html: string): number {
  const text = stripHtml(html)
  const words = text.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}

function extractSlug(link: string): string {
  try {
    const url = new URL(link)
    const segments = url.pathname.split('/').filter(Boolean)
    return segments[segments.length - 1] || ''
  } catch {
    return link.split('/').filter(Boolean).pop() || ''
  }
}

export async function getAllPosts(): Promise<SubstackPost[]> {
  const substackUrl = process.env.NEXT_PUBLIC_SUBSTACK_URL

  if (!substackUrl) {
    console.warn('[substack] NEXT_PUBLIC_SUBSTACK_URL not set')
    return []
  }

  try {
    const feedUrl = `${substackUrl}/feed`
    const res = await fetch(feedUrl, { next: { revalidate: 3600 } })

    if (!res.ok) {
      console.error(`[substack] RSS fetch failed: ${res.status}`)
      return []
    }

    const xml = await res.text()
    const feed = await parser.parseString(xml)

    return feed.items.map((item) => {
      const rawContent = item['content:encoded'] || item.content || ''
      const rawDescription = item.contentSnippet || item.content || ''

      return {
        slug: extractSlug(item.link || ''),
        title: item.title || 'Sem título',
        excerpt: stripHtml(rawDescription).slice(0, 200).trim(),
        content: rawContent,
        pubDate: item.isoDate || item.pubDate || new Date().toISOString(),
        link: item.link || '',
        readingTime: calculateReadingTime(rawContent),
      }
    })
  } catch (error) {
    console.error('[substack] Error fetching RSS:', error)
    return []
  }
}

export async function getPostBySlug(slug: string): Promise<SubstackPost | null> {
  const posts = await getAllPosts()
  return posts.find((post) => post.slug === slug) || null
}

export async function getRelatedPosts(
  currentSlug: string,
  count: number = 3
): Promise<SubstackPost[]> {
  const posts = await getAllPosts()
  return posts.filter((post) => post.slug !== currentSlug).slice(0, count)
}
