import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { articles, getArticle } from "@/data/articles";
import { formatDate } from "@/lib/utils";
import { ArticleBody } from "@/components/sections/rehber/article-body";
import { ArticleToc } from "@/components/sections/rehber/article-toc";
import { HelpCard } from "@/components/sections/rehber/help-card";
import { RelatedArticles } from "@/components/sections/rehber/related-articles";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Yazı bulunamadı" };
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
    },
  };
}

/** Breadcrumb için başlığı kelime sınırından kısaltır. */
function shortenTitle(title: string, max = 44) {
  if (title.length <= max) return title;
  const cut = title.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 20 ? cut.slice(0, lastSpace) : cut).replace(/[:,;–-]$/, "")}…`;
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const others = articles.filter((a) => a.slug !== article.slug);
  const related = [
    ...others.filter((a) => a.category === article.category),
    ...others.filter((a) => a.category !== article.category),
  ].slice(0, 3);

  return (
    <>
      <PageHero
        compact
        eyebrow={article.category}
        title={article.title}
        description={article.excerpt}
        crumbs={[{ label: "Rehber", href: "/rehber" }, { label: shortenTitle(article.title) }]}
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.8125rem] text-ivory/60">
          <span className="flex items-center gap-2">
            <Clock className="size-3.5" strokeWidth={1.5} aria-hidden />
            {article.readingMinutes} dk okuma
          </span>
          <span className="size-1 rounded-full bg-gold-2/60" aria-hidden />
          <span>
            Yayın{" "}
            <time dateTime={article.publishedAt} className="text-ivory/85">
              {formatDate(article.publishedAt)}
            </time>
          </span>
          <span className="size-1 rounded-full bg-gold-2/60" aria-hidden />
          <span>
            Güncelleme{" "}
            <time dateTime={article.updatedAt} className="text-ivory/85">
              {formatDate(article.updatedAt)}
            </time>
          </span>
        </div>
      </PageHero>

      <section className="bg-ivory py-16 lg:py-24">
        <div className="container-x">
          {/*
            Tek ızgara, üç öge: İçindekiler (mobilde makaleden önce, masaüstünde sağ üst),
            makale (iki satır boyunca sol 8 kolon) ve yardım kartı (sağ alt, yapışkan).
            Böylece İçindekiler DOM'da yalnızca bir kez yer alır.
          */}
          <div className="grid gap-16 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-8">
            <ArticleToc
              blocks={article.body}
              className="lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:ml-6 lg:self-start"
            />

            {/* Makale */}
            <article className="lg:col-span-8 lg:col-start-1 lg:row-span-2 lg:row-start-1">
              <ArticleBody blocks={article.body} />

              {/* Yazar satırı */}
              <footer className="mt-14 flex max-w-[68ch] flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <span
                    className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold-3/60 font-display text-base text-gold-3"
                    aria-hidden
                  >
                    M
                  </span>
                  <div>
                    <p className="text-[0.9375rem] font-medium text-ink">Sağlam Global Danışmanlık Ekibi</p>
                    <p className="text-[0.8125rem] text-muted">Vize ve yurt dışı eğitim danışmanları</p>
                  </div>
                </div>
                <p className="max-w-[34ch] text-[0.8125rem] leading-relaxed text-muted-2">
                  Bilgiler {formatDate(article.updatedAt)} itibarıyla günceldir; konsolosluk kuralları
                  değişebilir.
                </p>
              </footer>
            </article>

            {/* Kenar çubuğu */}
            <aside
              className="lg:sticky lg:top-32 lg:col-span-4 lg:col-start-9 lg:self-start lg:pl-6"
              aria-label="Yardım"
            >
              <HelpCard />
            </aside>
          </div>

          <RelatedArticles articles={related} />
        </div>
      </section>
    </>
  );
}
