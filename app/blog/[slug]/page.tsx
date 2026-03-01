import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/lib/substack'
import ArticleCard from '@/components/article-card'
import BlogInlineCta from '@/components/blog/inline-cta'
import { getArticleSchema } from '@/lib/structured-data'

export const revalidate = 3600
export const dynamicParams = true

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return { title: 'Artigo não encontrado' }
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.pubDate,
    },
  }
}

function splitContentAtPercent(html: string, percent: number): [string, string] {
  const closingPTags = [...html.matchAll(/<\/p>/gi)]
  if (closingPTags.length < 2) return [html, '']

  const targetIndex = Math.floor(html.length * percent)
  let bestMatch = closingPTags[0]

  for (const match of closingPTags) {
    if (match.index !== undefined && match.index <= targetIndex) {
      bestMatch = match
    } else {
      break
    }
  }

  const splitPos = (bestMatch.index ?? 0) + bestMatch[0].length
  return [html.slice(0, splitPos), html.slice(splitPos)]
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) notFound()

  const relatedPosts = await getRelatedPosts(slug, 3)
  const [firstHalf, secondHalf] = splitContentAtPercent(post.content, 0.4)

  const formattedDate = new Date(post.pubDate).toLocaleDateString('pt-BR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getArticleSchema(post)) }}
      />
      {/* ── Article Header ────────────────────────────────────────────── */}
      <div className="max-w-content mx-auto px-6 pt-section pb-8">
        <p className="text-caption text-muted-foreground uppercase tracking-widest">
          BLOG / {formattedDate}
        </p>
        <h1 className="text-display-sm font-serif mt-3 leading-tight">
          {post.title}
        </h1>
        <p className="text-caption text-muted-foreground mt-4">
          Por Flávia · {post.readingTime} min de leitura
        </p>
      </div>

      {/* ── Article Body (first half) ─────────────────────────────────── */}
      <div className="max-w-content mx-auto px-6">
        <div
          className="prose prose-stone max-w-none"
          dangerouslySetInnerHTML={{ __html: firstHalf }}
        />
      </div>

      {/* ── Inline CTA (at ~40%) ──────────────────────────────────────── */}
      {secondHalf && <BlogInlineCta />}

      {/* ── Article Body (second half) ────────────────────────────────── */}
      {secondHalf && (
        <div className="max-w-content mx-auto px-6">
          <div
            className="prose prose-stone max-w-none"
            dangerouslySetInnerHTML={{ __html: secondHalf }}
          />
        </div>
      )}

      {/* ── Post-Article CTA ──────────────────────────────────────────── */}
      <div className="max-w-content mx-auto px-6 py-section text-center">
        <h2 className="text-heading-md font-serif">Se este texto ressoou...</h2>
        <p className="text-body text-muted-foreground mt-3">
          Conheça o trabalho da Flávia ou agende uma conversa.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Button asChild>
            <Link href="/agendar">Agendar sessão</Link>
          </Button>
          <Link
            href="/sobre"
            className="text-body text-secondary hover:text-primary underline underline-offset-4 self-center transition-colors"
          >
            Conhecer mais →
          </Link>
        </div>
      </div>

      {/* ── Related Articles ──────────────────────────────────────────── */}
      {relatedPosts.length > 0 && (
        <div className="max-w-wide mx-auto px-6 pb-section">
          <h2 className="text-heading-md font-serif mb-8">Continue lendo</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((rPost) => (
              <ArticleCard key={rPost.slug} {...rPost} />
            ))}
          </div>
        </div>
      )}
    </>
  )
}
