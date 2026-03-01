import type { Metadata } from 'next'
import { Check } from '@phosphor-icons/react/dist/ssr'
import { Separator } from '@/components/ui/separator'
import CalendlyEmbedLoader from '@/components/calendly-embed-loader'

export const metadata: Metadata = {
  title: 'Agendar Sessão de Esquizoanálise | Rizoma Travessia',
  description:
    'Agende sua sessão individual de esquizoanálise com Flávia. Online (Brasil e exterior) ou presencial (Barcelona). 50 EUR/sessão.',
}

const checklistItems = [
  'Sessão de ~50 minutos',
  'Online via Google Meet',
  'Investimento: 50 EUR/sessão',
  'Pagamento após o agendamento',
]

export default function AgendarPage() {
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'contato@rizomatravessia.com'

  return (
    <>
      {/* ── Page heading ──────────────────────────────────────────────── */}
      <div className="max-w-wide mx-auto px-6 pt-section pb-8">
        <h1 className="text-heading-lg font-serif">Agendar uma sessão</h1>
      </div>

      {/* ── Two-column layout ─────────────────────────────────────────── */}
      <div className="max-w-wide mx-auto px-6 pb-section">
        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-12 items-start">
          {/* Left column — info sidebar */}
          <aside className="md:sticky md:top-24">
            <h2 className="text-heading-sm font-serif mb-4">Como funciona</h2>
            <ul className="space-y-3">
              {checklistItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-body-sm"
                >
                  <Check
                    className="text-primary mt-0.5 shrink-0"
                    size={18}
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <Separator className="my-6" />

            <h2 className="text-heading-sm font-serif mb-2">Dúvidas?</h2>
            <p className="text-body-sm text-muted-foreground">
              Escreva para{' '}
              <a
                href={`mailto:${contactEmail}`}
                className="text-secondary hover:text-primary underline"
              >
                {contactEmail}
              </a>
            </p>
          </aside>

          {/* Right column — Calendly widget */}
          <div>
            <CalendlyEmbedLoader />
          </div>
        </div>
      </div>
    </>
  )
}
