import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="max-w-narrow mx-auto px-6 py-section-lg text-center">
      <h1 className="text-display-sm font-serif">Página não encontrada</h1>
      <p className="text-body text-muted-foreground mt-4">
        Este caminho não existe — mas outros mundos possíveis sim.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Voltar para o início</Link>
      </Button>
    </div>
  )
}
