import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import type { Article } from "@/data/types";
import { ArticleCard } from "./article-card";

/** Makale sonunda "Diğer yazılar": üç kart + tüm rehbere bağlantı. */
export function RelatedArticles({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;

  return (
    <section className="mt-20 border-t border-line pt-16 lg:mt-28 lg:pt-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading eyebrow="Devam edin" title="Diğer yazılar" size="md" />
        <Link
          href="/rehber"
          className="group inline-flex items-center gap-2 text-[0.9375rem] font-medium text-ink transition-colors duration-300 hover:text-gold-3"
        >
          <span className="link-underline">Tüm rehber</span>
          <ArrowUpRight
            className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.5}
            aria-hidden
          />
        </Link>
      </div>

      <RevealGroup className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <RevealItem key={a.slug} className="flex">
            <ArticleCard article={a} className="w-full" />
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
