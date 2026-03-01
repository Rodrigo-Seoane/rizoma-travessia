"use client";

import { useState } from "react";
import Link from "next/link";
import { List } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import NavLinks from "@/components/layout/nav-links";

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setOpen(true)}
        aria-label="Abrir menu"
      >
        <List size={24} />
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" aria-label="Menu de navegação">
          <SheetHeader>
            <SheetTitle className="font-serif font-bold tracking-wide text-left">
              RIZOMA TRAVESSIA
            </SheetTitle>
          </SheetHeader>

          <nav className="mt-8 flex flex-col gap-8" aria-label="Navegação principal">
            <NavLinks
              variant="mobile"
              onLinkClick={() => setOpen(false)}
            />

            <Button asChild className="w-full h-[48px]">
              <Link href="/agendar" onClick={() => setOpen(false)}>
                Agendar Sessão
              </Link>
            </Button>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}
