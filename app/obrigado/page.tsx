import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Pronto! Seu Guia Está a Caminho | Rizoma Travessia",
  robots: { index: false },
};

export default function ObrigadoPage() {
  return (
    <section className="max-w-content mx-auto px-6 py-section-lg text-center">
      <h1 className="text-heading-lg font-serif">
        Pronto. O guia está a caminho.
      </h1>

      <p className="text-body text-foreground/80 mt-4">
        Enviamos o mini-guia para o seu e-mail. Se não aparecer em alguns
        minutos, verifique a pasta de spam ou promoções.
      </p>

      <Separator className="my-10" />

      <h2 className="text-heading-md font-serif">Enquanto isso...</h2>

      <p className="text-body text-muted-foreground mt-3">
        Que tal conhecer o trabalho da Flávia?
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
        <Button asChild size="lg">
          <Link href="/sobre">Conhecer a Flávia</Link>
        </Button>

        <Link
          href="/agendar"
          className="text-body text-secondary hover:text-primary underline underline-offset-4 self-center transition-colors"
        >
          Ou agendar uma sessão &rarr;
        </Link>
      </div>
    </section>
  );
}
