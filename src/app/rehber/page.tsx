import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { articles } from "@/data/articles";
import { formatDate } from "@/lib/utils";
import { FeaturedArticle } from "@/components/sections/rehber/featured-article";
import { ArticleCard } from "@/components/sections/rehber/article-card";

export const metadata: Metadata = {
  title: "Rehber",
  description:
    "Schengen harçlarından ABD mülakatına, İngiltere öğrenci vizesinden Almanya Fırsat Kartı'na; güncel vize ve yurt dışı eğitim rehberleri. Her yazıda güncelleme tarihi.",
};

export default function RehberPage() {
  const [featured, ...rest] = articles;
  const categories = Array.from(new Set(articles.map((a) => a.category)));
  const latestUpdate = articles.reduce(
    (latest, a) => (a.updatedAt > latest ? a.updatedAt : latest),
    articles[0]?.updatedAt ?? "2026-01-01",
  );

  const facts = [
    { value: String(articles.length), label: "Yazı" },
    { value: String(categories.length), label: "Kategori" },
    { value: formatDate(latestUpdate), label: "Son güncelleme" },
  ];

  return (
    <>
      <PageHero
        eyebrow="Rehber"
        title={
          <>
            Okuyan <span className="accent-italic">bilir</span>, bilen alır.
          </>
        }
        description="Konsoloslukların ne istediğini, neden istediğini ve en sık nerede hata yapıldığını anlatan güncel vize ve eğitim rehberleri. Her yazının üzerinde son güncelleme tarihi bulunur; kurallar değiştikçe metinler yenilenir."
        crumbs={[{ label: "Rehber" }]}
      >
        <dl className="flex flex-wrap gap-x-10 gap-y-5 border-t border-line-inverse pt-7">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-1">
              <dt className="order-2 text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-ivory/50">{f.label}</dt>
              <dd className="order-1 font-display text-2xl font-light tracking-[-0.01em] text-ivory">{f.value}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section className="bg-ivory py-16 lg:py-24">
        <div className="container-x">
          {featured && (
            <Reveal amount={0.05}>
              <FeaturedArticle article={featured} />
            </Reveal>
          )}

          {rest.length > 0 && (
            <>
              <div className="mt-20 flex flex-col gap-6 border-b border-line pb-8 md:flex-row md:items-end md:justify-between lg:mt-28">
                <SectionHeading eyebrow="Arşiv" title="Tüm yazılar" size="md" />
                <p className="text-[0.8125rem] leading-relaxed text-muted md:max-w-[40ch] md:text-right">
                  {categories.map((c, i) => (
                    <span key={c}>
                      {i > 0 && (
                        <span className="mx-2 inline-block size-1 translate-y-[-2px] rounded-full bg-gold-3/60" aria-hidden />
                      )}
                      {c}
                    </span>
                  ))}
                </p>
              </div>

              <RevealGroup className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((a) => (
                  <RevealItem key={a.slug} className="flex">
                    <ArticleCard article={a} className="w-full" />
                  </RevealItem>
                ))}
              </RevealGroup>
            </>
          )}
        </div>
      </section>
    </>
  );
}
