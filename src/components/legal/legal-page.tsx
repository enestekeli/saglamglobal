import { Info } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { site } from "@/data/site";
import { formatDate } from "@/lib/utils";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalPageProps {
  title: string;
  eyebrow: string;
  /** ISO tarih, örn. "2026-10-01" */
  updated: string;
  intro: string;
  sections: LegalSection[];
}

function sectionId(index: number) {
  return `bolum-${index + 1}`;
}

/**
 * Yasal metinler için ortak sayfa: kompakt koyu hero, solda yapışkan
 * içindekiler, sağda numaralı bölümler. Uyarı kutusu, bölümler ve künye
 * aynı 72ch ölçü çizgisinde kalır.
 */
export function LegalPage({ title, eyebrow, updated, intro, sections }: LegalPageProps) {
  return (
    <>
      <PageHero compact eyebrow={eyebrow} title={title} description={intro} crumbs={[{ label: title }]}>
        <p className="text-[0.8125rem] text-ivory/55">
          Son güncelleme:{" "}
          <time dateTime={updated} className="text-ivory/85">
            {formatDate(updated)}
          </time>
        </p>
      </PageHero>

      <section className="bg-ivory py-16 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* İçindekiler */}
          <nav aria-label="Bölümler" className="lg:sticky lg:top-32 lg:col-span-3 lg:self-start">
            <span className="eyebrow">
              <span className="h-px w-6 bg-gold-3" aria-hidden />
              İçindekiler
            </span>
            <ol className="mt-5 flex flex-col gap-2.5 border-l border-line pl-5">
              {sections.map((s, i) => (
                <li key={s.heading}>
                  <a
                    href={`#${sectionId(i)}`}
                    className="flex gap-3 text-[0.875rem] leading-snug text-muted transition-colors duration-300 hover:text-ink"
                  >
                    <span className="index-num mt-0.5 shrink-0 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span>{s.heading}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Metin */}
          <div className="max-w-[72ch] lg:col-span-8 lg:col-start-5">
            <div
              role="note"
              className="flex items-start gap-4 rounded-lg border border-line bg-paper p-5 text-sm leading-relaxed text-muted"
            >
              <Info className="mt-0.5 size-4 shrink-0 text-gold-3" strokeWidth={1.5} aria-hidden />
              <p>Bu metin örnek bir şablondur; yayın öncesi hukuk danışmanınızca gözden geçirilmelidir.</p>
            </div>

            <div className="mt-12">
              {sections.map((s, i) => (
                <section
                  key={s.heading}
                  id={sectionId(i)}
                  aria-labelledby={`${sectionId(i)}-baslik`}
                  className="scroll-mt-32 border-t border-line py-10 first:border-t-0 first:pt-0 last:pb-0"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="index-num shrink-0 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <h2 id={`${sectionId(i)}-baslik`} className="text-display-sm text-ink">
                      {s.heading}
                    </h2>
                  </div>
                  {s.paragraphs.map((p, j) => (
                    <p key={j} className="mt-5 text-[1rem] leading-relaxed text-ink/80">
                      {p}
                    </p>
                  ))}
                  {s.bullets && s.bullets.length > 0 && (
                    <ul className="mt-5 flex flex-col gap-2.5">
                      {s.bullets.map((b, j) => (
                        <li key={j} className="flex gap-4 text-[1rem] leading-relaxed text-ink/80">
                          <span className="mt-[0.65rem] size-1.5 shrink-0 rounded-full bg-gold-3" aria-hidden />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <div className="mt-14 border-t border-line-strong pt-8 text-[0.875rem] leading-relaxed text-muted">
              <p className="font-medium text-ink">{site.legalName}</p>
              <p className="mt-1">
                {site.address.line1}, {site.address.line2}
              </p>
              <p className="mt-1">
                <a href={`mailto:${site.email}`} className="link-underline text-ink">
                  {site.email}
                </a>
                <span className="mx-2 text-muted-2" aria-hidden>·</span>
                <a href={site.phoneHref} className="link-underline text-ink">
                  {site.phone}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
