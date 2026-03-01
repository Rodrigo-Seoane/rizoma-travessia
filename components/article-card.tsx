import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

interface ArticleCardProps {
  title: string;
  excerpt: string;
  /** ISO date string, formatted with toLocaleDateString("pt-BR") */
  pubDate: string;
  slug: string;
  /** Whether to show the excerpt below the title (default: true) */
  showExcerpt?: boolean;
}

export default function ArticleCard({
  title,
  excerpt,
  pubDate,
  slug,
  showExcerpt = true,
}: ArticleCardProps) {
  const formattedDate = new Date(pubDate).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <article className="bg-card rounded-lg p-6 shadow-soft border border-border hover:shadow-card transition-shadow">
      <Link href={`/blog/${slug}`} className="block group">
        <time className="text-caption text-muted-foreground" dateTime={pubDate}>
          {formattedDate}
        </time>

        <h2 className="text-heading-sm font-serif mt-2">{title}</h2>

        {showExcerpt && (
          <p className="text-body-sm text-muted-foreground mt-2">{excerpt}</p>
        )}

        <span className="inline-flex items-center gap-1 mt-4 text-secondary group-hover:text-primary transition-colors text-body-sm font-medium">
          Ler
          <ArrowRight size={16} aria-hidden="true" />
        </span>
      </Link>
    </article>
  );
}
