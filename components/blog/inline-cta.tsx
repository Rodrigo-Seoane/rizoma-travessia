'use client'

import { useRouter } from 'next/navigation'
import EmailCaptureForm from '@/components/email-capture-form'

export default function BlogInlineCta() {
  const router = useRouter()

  return (
    <div className="max-w-narrow mx-auto my-12 bg-card rounded-xl p-8 border border-border shadow-soft">
      <h3 className="text-heading-sm font-serif">Quer ir mais fundo?</h3>
      <p className="text-body-sm text-muted-foreground mt-2">
        Baixe o guia gratuito com 3 perguntas esquizoanalíticas para cartografar sua crise.
      </p>
      <div className="mt-4">
        <EmailCaptureForm
          source="blog-inline"
          buttonLabel="Baixar grátis"
          microcopy=""
          onSuccess={() => router.push('/obrigado')}
        />
      </div>
    </div>
  )
}
