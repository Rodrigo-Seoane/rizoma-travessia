import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from '@phosphor-icons/react/dist/ssr'
import { Button } from '@/components/ui/button'
import { getServiceSchema } from '@/lib/structured-data'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export const metadata: Metadata = {
  title: 'Sessão Individual de Esquizoanálise — 50 EUR | Rizoma Travessia',
  description:
    'Esquizoanálise online para brasileiros. Sessões individuais de 50 min, 50 EUR. Sem pacotes obrigatórios. Agende com Flávia em Barcelona.',
}

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

const audienceItems = [
  'Você sente que não pertence — nem ao lugar de onde veio, nem onde está agora',
  'A terapia convencional parece querer te \u2018consertar\u2019 para encaixar numa caixa que você nunca coube',
  'Você quer entender seus padrões sem ficar presa no mesmo looping',
  'Precisa de alguém que entenda o que é ser brasileira longe do Brasil',
  'Quer inventar modos de vida mais potentes',
]

const steps = [
  {
    number: '①',
    title: 'Você agenda um horário',
    description:
      'Escolha o dia e horário que funciona para você via Calendly.',
  },
  {
    number: '②',
    title: 'Nos encontramos online (ou presencial)',
    description:
      'Sessões de ~50 minutos via Google Meet. Presencial em Barcelona mediante disponibilidade.',
  },
  {
    number: '③',
    title: 'Começamos a cartografar juntas',
    description:
      'Não há modelo pronto. O trabalho se inventa no encontro.',
  },
]

const expectItems = [
  'Escuta profunda',
  'Perguntas que deslocam',
  'Espaço para inventar',
  'Português do Brasil',
]

const dontExpectItems = [
  'Diagnósticos',
  'Receitas prontas',
  '\u2018Consertos\u2019',
  'Adaptação forçada',
  'Looping no sintoma',
]

const faqItems = [
  {
    question: 'Preciso ter experiência com terapia?',
    answer: '[Resposta — aguardando Flávia]',
  },
  {
    question: 'Qual a diferença entre esquizoanálise e psicanálise?',
    answer: '[Resposta — aguardando Flávia]',
  },
  {
    question: 'Posso agendar de qualquer país?',
    answer: '[Resposta — aguardando Flávia]',
  },
  {
    question: 'E se eu não souber o que falar?',
    answer: '[Resposta — aguardando Flávia]',
  },
  {
    question: 'Como funciona o pagamento?',
    answer: '[Resposta — aguardando Flávia]',
  },
]

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function ServicosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getServiceSchema()) }}
      />
      {/* ── 1. Offer Hero ─────────────────────────────────────────────── */}
      <section className="max-w-hero mx-auto px-6 py-section text-center">
        <h1 className="text-display font-serif">
          Sessão Individual de Esquizoanálise
        </h1>
        <p className="text-heading-lg font-serif text-muted-foreground mt-4 max-w-content mx-auto">
          Um espaço para inventar outros modos de existir — com alguém que
          fala a sua língua.
        </p>
        <p className="text-body text-muted-foreground mt-4">
          Online (Brasil e exterior) ou presencial (Barcelona). Em português.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href="/agendar">Agendar minha sessão — 50€</Link>
        </Button>
      </section>

      {/* ── 2. Para quem é ──────────────────────────────────────────── */}
      <section className="max-w-content mx-auto px-6 py-section">
        <h2 className="text-heading-lg font-serif mb-8">
          Para quem é este trabalho
        </h2>
        <ul className="space-y-4">
          {audienceItems.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <ArrowRight
                className="text-secondary mt-1 shrink-0"
                size={20}
                aria-hidden="true"
              />
              <p className="text-body">{item}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ── 3. Como funciona ──────────────────────────────────────────── */}
      <section className="max-w-content mx-auto px-6 py-section">
        <h2 className="text-heading-lg font-serif mb-10">Como funciona</h2>
        <div className="space-y-8">
          {steps.map((step) => (
            <div key={step.number} className="flex items-start gap-6">
              <span className="text-display font-serif text-primary/20 leading-none shrink-0">
                {step.number}
              </span>
              <div>
                <h3 className="text-heading-sm font-serif">{step.title}</h3>
                <p className="text-body-sm text-muted-foreground mt-1">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 4. O que esperar ──────────────────────────────────────────── */}
      <section className="max-w-content mx-auto px-6 py-section">
        <h2 className="text-heading-lg font-serif mb-8">
          O que esperar (e o que não esperar)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Espere */}
          <div className="bg-primary/5 rounded-xl p-8 border border-primary/15">
            <h3 className="text-heading-sm font-serif text-primary mb-4">
              Espere
            </h3>
            <ul className="space-y-3">
              {expectItems.map((item) => (
                <li key={item} className="text-body">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Não espere */}
          <div className="bg-muted rounded-xl p-8 border border-border">
            <h3 className="text-heading-sm font-serif text-muted-foreground mb-4">
              Não espere
            </h3>
            <ul className="space-y-3">
              {dontExpectItems.map((item) => (
                <li key={item} className="text-body">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── 5. Investimento (CTA #2) ──────────────────────────────────── */}
      <section className="max-w-narrow mx-auto px-6 py-section">
        <div className="bg-card rounded-2xl p-12 text-center shadow-card">
          <h2 className="text-heading-lg font-serif mb-6">Investimento</h2>
          <p className="text-display font-serif text-primary">50 EUR</p>
          <p className="text-body text-muted-foreground">por sessão</p>
          <p className="text-body-sm text-muted-foreground mt-4">
            Pagamento via transferência bancária ou PIX. Sessões avulsas —
            sem pacotes obrigatórios.
          </p>
          <Button asChild size="lg" className="mt-6">
            <Link href="/agendar">Agendar minha sessão</Link>
          </Button>
        </div>
      </section>

      {/* ── 6. FAQ ────────────────────────────────────────────────────── */}
      <section className="max-w-content mx-auto px-6 py-section">
        <h2 className="text-heading-lg font-serif mb-8">
          Perguntas frequentes
        </h2>
        <Accordion type="single" collapsible className="w-full">
          {faqItems.map((faq, index) => (
            <AccordionItem key={index} value={`faq-${index}`}>
              <AccordionTrigger className="text-body text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-body-sm text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* ── 7. Final CTA (CTA #3) ────────────────────────────────────── */}
      <section className="max-w-narrow mx-auto px-6 py-section text-center">
        <h2 className="text-heading-md font-serif">
          Pronta para começar?
        </h2>
        <p className="text-body text-muted-foreground mt-3">
          Se você chegou até aqui, talvez esse encontro já esteja
          acontecendo.
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link href="/agendar">Agendar minha sessão</Link>
        </Button>
      </section>
    </>
  )
}
