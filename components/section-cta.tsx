import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MAX_WIDTH_MAP = {
  narrow: "max-w-narrow",
  content: "max-w-content",
  hero: "max-w-hero",
  wide: "max-w-wide",
} as const;

interface SectionCtaProps {
  heading: string;
  body?: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  /** Controls the maximum width of the container (default: "narrow") */
  maxWidth?: keyof typeof MAX_WIDTH_MAP;
  className?: string;
}

export default function SectionCta({
  heading,
  body,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  maxWidth = "narrow",
  className,
}: SectionCtaProps) {
  return (
    <section
      className={cn(
        "bg-card rounded-xl p-12 text-center mx-auto",
        MAX_WIDTH_MAP[maxWidth],
        className
      )}
    >
      <h2 className="text-heading-md font-serif">{heading}</h2>

      {body && (
        <p className="text-body text-muted-foreground mt-3">{body}</p>
      )}

      <div className="mt-6 flex flex-col items-center gap-4">
        <Button asChild>
          <Link href={primaryHref}>{primaryLabel}</Link>
        </Button>

        {secondaryLabel && secondaryHref && (
          <Link
            href={secondaryHref}
            className="text-body-sm text-muted-foreground hover:text-foreground underline underline-offset-4 transition-colors"
          >
            {secondaryLabel}
          </Link>
        )}
      </div>
    </section>
  );
}
