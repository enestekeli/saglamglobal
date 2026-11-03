import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Article, ArticleBlock } from "@/data/types";
import { formatDate } from "@/lib/utils";

type Callout = Extract<ArticleBlock, { type: "callout" }>;

/**
 * Rehber listesinin açılış yazısı: solda büyük serif başlık ve özet,
 * sağda yazının "Sağlam Global notu"nu alıntılayan koyu kart.
 * Bağlantı yalnızca başlıkta; tıklanabilir alan pseudo-element ile tüm karta yayılır.
 */
export function FeaturedArticle({ article }: { article: Article }) {
  const callout = article.body.find((b): b is Callout => b.type === "callout");
  const quote = callout ? callout.text : article.excerpt;

  return (
    <article className="group relative grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-8">
      {/* Metin */}
      <div className="flex flex-col justify-center lg:col-span-7 lg:pr-10">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="eyebrow">
            <span className="h-px w-6 bg-gold-3" aria-hidden />
            {article.category}
          </span>
          <span className="flex items-center gap-2.5 text-[0.8125rem] text-muted">
            <span>{article.readingMinutes} dk okuma</span>
            <span className="size-1 rounded-full bg-gold-3/60" aria-hidden />
            <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time>
          </span>
        </div>

        <h2 className="text-display-md mt-6 max-w-[22ch] text-ink transition-colors duration-500 ease-out-expo group-hover:text-gold-3">
          <Link
            href={`/rehber/${article.slug}`}
            className="after:absolute after:inset-0 after:z-10 after:content-['']"
          >
            {article.title}
          </Link>
        </h2>

        <p className="mt-6 max-w-[56ch] text-[1.0625rem] leading-relaxed text-muted">{article.excerpt}</p>

        <span className="mt-8 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-ink" aria-hidden>
          <span className="link-underline group-hover:[&::after]:[transform:scaleX(1)] group-hover:[&::after]:[transform-origin:left]">
            Yazıyı okuyun
          </span>
          <ArrowUpRight
            className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.5}
          />
        </span>
      </div>

      {/* Koyu alıntı kartı */}
      <div className="surface-ink grain relative flex min-h-[320px] flex-col overflow-hidden rounded-xl p-8 text-ivory transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 lg:col-span-5 lg:p-10">
        <span
          aria-hidden
          className="pointer-events-none absolute -top-8 right-2 select-none font-display text-[11rem] font-light leading-none text-gold/15 lg:-top-10 lg:text-[15rem]"
        >
          “
        </span>

        <div className="relative z-10 flex items-center justify-between gap-4">
          <span className="eyebrow-inverse">
            <span className="h-px w-6 bg-gold-2" aria-hidden />
            {article.category}
          </span>
          <span className="rounded-full border border-line-inverse-strong px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ivory/80">
            Öne çıkan
          </span>
        </div>

        <p className="relative z-10 mt-auto pt-16 font-display text-xl font-light leading-snug text-ivory/90 md:text-2xl">
          {quote}
        </p>
        {callout && (
          <span className="relative z-10 mt-5 text-[0.8125rem] tracking-[0.04em] text-ivory/50">— {callout.title}</span>
        )}
      </div>
    </article>
  );
}
