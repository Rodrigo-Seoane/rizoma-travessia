import type { Metadata } from "next";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import GuiaForm from "@/components/guia/guia-form";

export const metadata: Metadata = {
  title:
    "Guia Gratuito — 3 Perguntas que Podem Mudar Como Você Entende Sua Crise",
  description:
    "Baixe grátis o mini-guia de esquizoanálise com 3 perguntas para cartografar o que te atravessa. Por Flávia, esquizoanalista.",
  robots: { index: false },
};

const GUIDE_ITEMS = [
  "Pergunta 1: Para mapear de onde vem o que te atravessa",
  "Pergunta 2: Para identificar o que ainda pulsa em você",
  "Pergunta 3: Para começar a inventar outros possíveis",
] as const;

export default function GuiaPage() {
  return (
    <section className="max-w-narrow mx-auto px-6 py-section-lg text-center">
      <Badge className="bg-accent/20 text-accent-foreground border-accent/30">
        GUIA GRATUITO
      </Badge>

      <h1 className="text-display font-serif mt-6">
        3 perguntas que podem mudar como você entende sua crise
      </h1>

      <p className="text-body text-muted-foreground mt-6">
        Um mini-guia esquizoanalítico com 3 perguntas para cartografar o que te
        atravessa — e começar a ver sua crise como passagem, não como problema.
      </p>

      <Separator className="my-8" />

      <h2 className="text-heading-sm font-serif text-left">
        O que você vai encontrar:
      </h2>

      <ul className="text-left mt-4 space-y-3">
        {GUIDE_ITEMS.map((item) => (
          <li key={item} className="flex items-start gap-3 text-body">
            <ArrowRight
              className="mt-1 size-5 shrink-0 text-accent"
              weight="bold"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <Separator className="my-8" />

      <GuiaForm />

      <p className="text-caption text-muted-foreground mt-4">
        Ao se cadastrar, você recebe o guia + conteúdos da Flávia via e-mail.
        Sem spam. Cancele quando quiser.
      </p>
    </section>
  );
}
