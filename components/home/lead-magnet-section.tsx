'use client'

import { useRouter } from 'next/navigation'
import EmailCaptureForm from '@/components/email-capture-form'

export default function LeadMagnetSection() {
  const router = useRouter()

  return (
    <section className="max-w-narrow mx-auto px-6 py-section">
      <div className="bg-card rounded-2xl p-10 shadow-card">
        <h2 className="text-heading-md font-serif text-center mb-2">
          3 perguntas que podem mudar como você entende sua crise
        </h2>
        <p className="text-body-sm text-muted-foreground text-center mb-6">
          Um mini-guia esquizoanalítico gratuito para cartografar o que te atravessa — e começar a ver sua crise como passagem.
        </p>
        <EmailCaptureForm
          source="home"
          onSuccess={() => router.push('/obrigado')}
        />
      </div>
    </section>
  )
}
