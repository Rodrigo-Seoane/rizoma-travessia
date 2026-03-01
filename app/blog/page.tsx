import type { Metadata } from 'next'
import { getAllPosts } from '@/lib/substack'
import ArticleCard from '@/components/article-card'
import { Button } from '@/components/ui/button'
import { getBlogSchema } from '@/lib/structured-data'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Blog — Reflexões e Cartografias | Rizoma Travessia',
  description:
    'Reflexões, cartografias e perguntas que deslocam. Conteúdo da Flávia sobre esquizoanálise, identidade e modos de existir.',
}

export default async function BlogPage() {
  const posts = await getAllPosts()
  const substackUrl = process.env.NEXT_PUBLIC_SUBSTACK_URL || 'https://rizomatravessia.substack.com'

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getBlogSchema()) }}
      />
      {/* ── Blog Header ───────────────────────────────────────────────── */}
      <div className="max-w-wide mx-auto px-6 pt-section pb-12">
        <h1 className="text-display font-serif">Blog</h1>
        <p className="text-body-lg text-muted-foreground mt-4 max-w-content">
          Reflexões, cartografias e perguntas que deslocam. Conteúdo da Flávia via Substack.
        </p>
      </div>

      {/* ── Article Grid ──────────────────────────────────────────────── */}
      <div className="max-w-wide mx-auto px-6 pb-section">
        {posts.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-body text-muted-foreground">
              Conteúdo em breve. Enquanto isso, visite o blog no Substack.
            </p>
            <a
              href={substackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-primary underline underline-offset-4 text-body mt-4 inline-block transition-colors"
            >
              Visitar Substack →
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <ArticleCard key={post.slug} {...post} />
            ))}
          </div>
        )}
      </div>

      {/* ── Newsletter CTA ────────────────────────────────────────────── */}
      <div className="max-w-narrow mx-auto px-6 py-section">
        <div className="bg-card rounded-2xl p-10 text-center shadow-soft">
          <h2 className="text-heading-md font-serif">
            Receba conteúdos como esses
          </h2>
          <p className="text-body-sm text-muted-foreground mt-3">
            Assine a newsletter da Flávia no Substack.
          </p>
          <Button asChild variant="outline" className="mt-6">
            <a
              href={`${substackUrl}/subscribe`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Assinar newsletter
            </a>
          </Button>
        </div>
      </div>
    </>
  )
}
