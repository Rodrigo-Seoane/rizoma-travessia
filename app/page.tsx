import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import LeadMagnetSection from '@/components/home/lead-magnet-section'
import { getProfessionalServiceSchema } from '@/lib/structured-data'

export const metadata: Metadata = {
  title: 'Terapeuta Online para Brasileiros no Exterior | Rizoma Travessia',
  description:
    'Esquizoanálise online para brasileiros que estão em crise com o mundo e consigo mesmos. Com Flávia, esquizoanalista em Barcelona.',
  openGraph: { type: 'website' },
}

const quotes = [
  'Me sinto estranha em todos os lugares — não me reconheço mais no Brasil, mas também não sou daqui.',
  "Tentei terapia mas parece que o terapeuta quer me 'consertar' para encaixar numa caixa que eu nunca coube.",
  'Minha vida mudou mas eu não sei quem sou nessa vida nova.',
  'Preciso de alguém que fale minha língua — não só o português, mas meu jeito de ver o mundo.',
]

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getProfessionalServiceSchema()) }}
      />
      {/* ── 1. Hero Section ───────────────────────────────────────────── */}
      <section className="max-w-hero mx-auto px-6 py-12 md:py-section-lg text-center">
        <h1 className="text-display font-serif text-foreground">
          Você não precisa se encaixar. Precisa inventar outros mundos possíveis.
        </h1>
        <p className="text-body-lg text-muted-foreground mt-6 max-w-content mx-auto">
          Esquizoanálise online para brasileiros que estão em crise com o mundo — e consigo mesmos.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <Button asChild size="lg">
            <Link href="/agendar">Agendar uma sessão</Link>
          </Button>
          <Link
            href="/guia"
            className="text-body text-muted-foreground hover:text-foreground underline underline-offset-4 self-center transition-colors"
          >
            Baixar guia gratuito
          </Link>
        </div>
      </section>

      {/* ── 2. "Você se reconhece?" Section ───────────────────────────── */}
      <section className="max-w-wide mx-auto px-6 py-section">
        <h2 className="text-heading-lg font-serif text-center mb-10">
          Você se reconhece?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {quotes.map((quote, i) => (
            <blockquote
              key={i}
              className="bg-card border border-border rounded-lg p-6 shadow-soft"
            >
              <p className="text-body-lg italic text-foreground">
                &ldquo;{quote}&rdquo;
              </p>
            </blockquote>
          ))}
        </div>
      </section>

      {/* ── 3. "O que é diferente" Section ─────────────────────────────── */}
      <section className="max-w-hero mx-auto px-6 py-section">
        <h2 className="text-heading-lg font-serif">
          Isso não é terapia convencional.
        </h2>
        <p className="text-body text-foreground/80 mt-4">
          A esquizoanálise não pergunta &ldquo;o que há de errado com você&rdquo;. Ela pergunta: &ldquo;que outros mundos você pode inventar?&rdquo;
        </p>
        <p className="text-body text-foreground/80 mt-4">
          Não se trata de adaptar você ao mundo como ele é. Se trata de cartografar os movimentos que te atravessam — e encontrar linhas de fuga, passagens, outros possíveis.
        </p>
        <p className="text-body text-foreground/80 mt-4">
          [Texto sobre o diferencial da esquizoanálise — aguardando Flávia]
        </p>
        <Link
          href="/sobre"
          className="text-secondary hover:text-primary underline underline-offset-4 text-body mt-6 inline-block transition-colors"
        >
          Saiba mais sobre o método →
        </Link>
      </section>

      {/* ── 4. Lead Magnet Section ─────────────────────────────────────── */}
      <LeadMagnetSection />

      {/* ── 5. "Sobre a Flávia" Section ────────────────────────────────── */}
      <section className="max-w-wide mx-auto px-6 py-section">
        <div className="flex flex-col md:flex-row items-start gap-12">
          <Image
            src="/images/flavia-portrait.jpg"
            alt="Retrato de Flávia, esquizoanalista"
            width={200}
            height={200}
            className="rounded-full object-cover shadow-elevated shrink-0"
          />
          <div>
            <h2 className="text-heading-md font-serif">Flávia</h2>
            <p className="text-body text-foreground/80 mt-3">
              [Bio breve da Flávia — 3 linhas sobre quem ela é, o que a move, e por que escolheu Barcelona como base]
            </p>
            <p className="text-body-sm text-muted-foreground mt-2">
              [Formação resumida — filósofa, esquizoanalista, etc.]
            </p>
            <Link
              href="/sobre"
              className="text-secondary hover:text-primary underline underline-offset-4 text-body mt-4 inline-block transition-colors"
            >
              Conheça minha história →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
