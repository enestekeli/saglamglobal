import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Article } from "@/data/types";
import { cn, formatDate } from "@/lib/utils";

/**
 * Rehber yazı kartı: üstte ince çizgi, kategori etiketi, serif başlık,
 * kısa özet ve okuma süresi · tarih satırı. Tüm kart bağlantıdır.
 */
export function ArticleCard({ article, className }: { article: Article; className?: string }) {
  return (
    <Link
      href={`/rehber/${article.slug}`}
      className={cn(
        "group flex h-full flex-col border-t border-line pt-6 transition-colors duration-500 ease-out-expo hover:border-gold-3",
        className,
      )}
    >
      <span className="eyebrow">
        <span
          className="h-px w-6 bg-gold-3 transition-all duration-500 ease-out-expo group-hover:w-10"
          aria-hidden
        />
        {article.category}
      </span>

      <h3 className="mt-4 font-display text-xl leading-snug text-ink transition-colors duration-500 ease-out-expo group-hover:text-gold-3 md:text-[1.375rem]">
        {article.title}
      </h3>

      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{article.excerpt}</p>

      <span className="mt-auto flex items-center justify-between gap-4 pt-6 text-[0.8125rem] text-muted">
        <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span>{article.readingMinutes} dk okuma</span>
          <span className="size-1 rounded-full bg-gold-3/60" aria-hidden />
          <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time>
        </span>
        <ArrowUpRight
          className="size-4 shrink-0 text-ink transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.5}
          aria-hidden
        />
      </span>
    </Link>
  );
}
