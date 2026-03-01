import type { Metadata } from 'next'
import Image from 'next/image'
import SectionCta from '@/components/section-cta'
import { getPersonSchema } from '@/lib/structured-data'

export const metadata: Metadata = {
  title: 'Sobre Flávia — Esquizoanalista em Barcelona',
  description:
    'Conheça Flávia — filósofa, esquizoanalista, inventora de mundos possíveis. Sua história, seu método, e por que ela faz o que faz.',
}

export default function SobrePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getPersonSchema()) }}
      />
      {/* ── 1. Personal Hero ──────────────────────────────────────────── */}
      <section className="max-w-hero mx-auto px-6 py-section">
        <div className="flex flex-col md:flex-row items-start gap-12">
          <Image
            src="/images/flavia-portrait.jpg"
            alt="Flávia sorrindo em ambiente natural"
            width={280}
            height={380}
            priority
            className="rounded-xl object-cover shadow-elevated shrink-0"
          />
          <div>
            <h1 className="text-display font-serif">Flávia</h1>
            <p className="text-heading-lg font-serif text-muted-foreground mt-2">
              Filósofa. Esquizoanalista. Inventora de mundos possíveis.
            </p>
            <p className="text-body text-foreground/80 mt-6 leading-relaxed">
              [Parágrafo de abertura — quem é a Flávia, de onde vem, por que
              Barcelona]
            </p>
          </div>
        </div>
      </section>

      {/* ── 2. Minha travessia ────────────────────────────────────────── */}
      <section className="max-w-content mx-auto px-6 py-section">
        <h2 className="text-heading-lg font-serif mb-8">Minha travessia</h2>
        <p className="text-body text-foreground/80 mb-6 leading-relaxed">
          [Texto narrativo da travessia da Flávia — parágrafo 1]
        </p>
        <p className="text-body text-foreground/80 mb-6 leading-relaxed">
          [Texto narrativo da travessia da Flávia — parágrafo 2]
        </p>
        <p className="text-body text-foreground/80 mb-6 leading-relaxed">
          [Texto narrativo da travessia da Flávia — parágrafo 3]
        </p>
        <p className="text-body text-foreground/80 mb-6 leading-relaxed">
          [Texto narrativo da travessia da Flávia — parágrafo 4]
        </p>
        <p className="text-body text-foreground/80 mb-6 leading-relaxed">
          [Texto narrativo da travessia da Flávia — parágrafo 5]
        </p>
      </section>

      {/* ── 3. O que é esquizoanálise? ────────────────────────────────── */}
      <section className="max-w-content mx-auto px-6 py-section">
        <h2 className="text-heading-lg font-serif mb-6">
          O que é esquizoanálise?
        </h2>
        <p className="text-body text-foreground/80 mb-6 leading-relaxed">
          [Explicação acessível do método — parágrafo 1]
        </p>
        <p className="text-body text-foreground/80 mb-6 leading-relaxed">
          [Explicação acessível do método — parágrafo 2]
        </p>
        <p className="text-body text-foreground/80 mb-6 leading-relaxed">
          [Explicação acessível do método — parágrafo 3]
        </p>

        {/* Visual comparison block */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="bg-muted rounded-lg p-6">
            <h3 className="text-heading-sm font-serif mb-3 text-muted-foreground">
              Terapia convencional
            </h3>
            <p className="text-body">
              Pergunta: o que há de errado com você?
            </p>
          </div>
          <div className="bg-primary/10 rounded-lg p-6 border border-primary/20">
            <h3 className="text-heading-sm font-serif mb-3 text-primary">
              Esquizoanálise
            </h3>
            <p className="text-body">
              Pergunta: que outros mundos você pode inventar?
            </p>
          </div>
        </div>
      </section>

      {/* ── 4. Formação e percurso ────────────────────────────────────── */}
      <section className="max-w-content mx-auto px-6 py-12">
        <h2 className="text-heading-md font-serif mb-6">
          Formação e percurso
        </h2>
        <ul className="space-y-2">
          <li className="text-body text-foreground/80">
            [Lista de formação — aguardando Flávia]
          </li>
        </ul>
      </section>

      {/* ── 5. CTA Section ────────────────────────────────────────────── */}
      <div className="max-w-wide mx-auto px-6 py-section">
        <SectionCta
          heading="Se algo aqui ressoou, vamos conversar."
          body="Uma sessão não é compromisso — é um encontro."
          primaryLabel="Agendar uma sessão"
          primaryHref="/agendar"
        />
      </div>
    </>
  )
}
