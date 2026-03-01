"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "Sobre" },
  { href: "/servicos", label: "Serviços" },
  { href: "/blog", label: "Blog" },
] as const;

interface NavLinksProps {
  /** "desktop" renders inline links; "mobile" renders stacked links */
  variant?: "desktop" | "mobile";
  /** Callback fired after a mobile link is clicked (to close the Sheet) */
  onLinkClick?: () => void;
  className?: string;
}

export default function NavLinks({
  variant = "desktop",
  onLinkClick,
  className,
}: NavLinksProps) {
  const pathname = usePathname();

  return (
    <ul
      className={cn(
        variant === "desktop"
          ? "flex items-center gap-6"
          : "flex flex-col gap-4",
        className
      )}
    >
      {NAV_ITEMS.map(({ href, label }) => {
        const isActive =
          href === "/" ? pathname === "/" : pathname.startsWith(href);

        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onLinkClick}
              className={cn(
                "text-body transition-colors",
                isActive
                  ? "text-foreground font-semibold underline underline-offset-4"
                  : "text-muted-foreground hover:text-foreground",
                variant === "mobile" && "text-body-lg"
              )}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
