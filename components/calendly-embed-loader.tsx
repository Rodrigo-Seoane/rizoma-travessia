'use client'

import dynamic from 'next/dynamic'

const CalendlyEmbed = dynamic(() => import('@/components/calendly-embed'), {
  ssr: false,
  loading: () => (
    <div className="min-h-[630px] rounded-xl bg-muted animate-pulse border border-border" />
  ),
})

export default function CalendlyEmbedLoader() {
  return <CalendlyEmbed />
}
