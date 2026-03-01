import Link from "next/link";
import { Button } from "@/components/ui/button";
import NavLinks from "@/components/layout/nav-links";
import MobileNav from "@/components/layout/mobile-nav";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="max-w-wide mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="font-serif font-bold tracking-wide text-foreground"
        >
          RIZOMA TRAVESSIA
        </Link>

        {/* Desktop navigation */}
        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Navegação principal"
        >
          <NavLinks variant="desktop" />
          <Button asChild>
            <Link href="/agendar">Agendar Sessão</Link>
          </Button>
        </nav>

        {/* Mobile hamburger + Sheet */}
        <MobileNav />
      </div>
    </header>
  );
}
