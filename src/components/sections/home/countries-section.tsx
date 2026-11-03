import Link from "next/link";
import { ArrowUpRight, MoveHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { countries, popularCountries, regions } from "@/data/countries";
import { formatDate } from "@/lib/utils";
import { StripControls } from "./strip-controls";
import { Flag } from "@/components/ui/flag";

const STRIP_ID = "populer-ulkeler-seridi";

/** "15 takvim günü (yoğun sezonda 45 güne kadar)" → "15 takvim günü" */
function brief(text: string) {
  const cut = text.split(/\s*[(·]/)[0]?.trim();
  return cut && cut.length > 0 ? cut : text;
}

/** En güncel `updatedAt` (ISO string karşılaştırması yeterli). */
const latestUpdate = countries.reduce(
  (max, c) => (c.updatedAt > max ? c.updatedAt : max),
  countries[0]?.updatedAt ?? "2026-01-01",
);

/**
 * Ana sayfa — Ülkeler: popüler ülkeler için yatay kaydırmalı kart şeridi.
 * Şerit, container'ın sağ kenarını aşarak akar; sol kenar başlıkla hizalıdır.
 */
export function CountriesSection() {
  return (
    <section className="bg-ivory py-24 lg:py-32">
      {/* Başlık + düğme */}
      <div className="container-x">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <SectionHeading
            eyebrow="Ülkeler"
            title={
              <>
                Hangi <span className="accent-italic">kapı</span> sizin?
              </>
            }
            description={
              <>
                {countries.length} ülke, tek şablon: vize türleri, işlem süreleri, harçlar, belge
                listesi ve ret sebepleri aynı düzende. Bilgiler düzenli olarak gözden geçirilir;
                son güncelleme {formatDate(latestUpdate)}.
              </>
            }
          />
          <Button href="/ulkeler" variant="outline" className="shrink-0 self-start lg:self-auto" arrow>
            Tüm ülkeler
          </Button>
        </Reveal>
      </div>

      {/* Kaydırmalı şerit — sağa doğru taşar */}
      <div className="container-x mt-14 lg:mt-16">
        <Reveal delay={0.1} className="-mr-5 sm:-mr-8 lg:-mr-14 xl:-mr-20">
          <ul
            id={STRIP_ID}
            aria-label="Popüler ülkeler"
            className="no-scrollbar -ml-1.5 -mt-2 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain scroll-pl-1.5 pb-2 pl-1.5 pr-5 pt-2 sm:pr-8 lg:pr-14 xl:pr-20"
          >
            {popularCountries.map((c, i) => {
              const primary = c.visaTypes[0];
              return (
                <li key={c.slug} className="w-[78vw] shrink-0 snap-start sm:w-[360px] lg:w-[380px]">
                  <Link
                    href={`/ulkeler/${c.slug}`}
                    className="group flex h-full min-h-[320px] flex-col justify-between rounded-xl border border-line bg-paper p-7 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-ink"
                  >
                    {/* Üst: bayrak + ülke kodu çipi, bölge etiketi */}
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                      <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-line px-3 py-1 text-sm text-ink">
                        <Flag code={c.flag} />
                        <span className="text-[0.8125rem] font-medium tracking-[0.08em]" aria-hidden>
                          {c.code}
                        </span>
                        <span className="sr-only">{c.name}</span>
                      </span>
                      <span className="eyebrow shrink-0 whitespace-nowrap text-[0.625rem]">
                        <span className="h-px w-4 bg-gold-3" aria-hidden />
                        {c.regionLabel}
                      </span>
                    </div>

                    {/* Orta: sıra + başkent, ad, tagline */}
                    <div className="mt-9">
                      <span className="flex items-baseline gap-2.5">
                        <span className="index-num" aria-hidden>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-xs text-muted-2">{c.capital}</span>
                      </span>
                      <h3 className="text-display-sm mt-2 text-ink">{c.name}</h3>
                      <p className="mt-2 max-w-[30ch] text-[0.9375rem] leading-relaxed text-muted">
                        {c.tagline}
                      </p>
                    </div>

                    {/* Alt: bilgi satırları + tarih + ok */}
                    <div className="mt-9">
                      {primary && (
                        <dl className="divide-y divide-line border-t border-line">
                          <div className="flex items-start justify-between gap-4 py-2.5">
                            <dt className="shrink-0 text-[0.6875rem] font-medium uppercase leading-snug tracking-[0.18em] text-muted-2">
                              İşlem süresi
                            </dt>
                            <dd className="max-w-[14ch] text-right text-sm leading-snug text-ink sm:max-w-none">
                              <span aria-hidden title={primary.processing}>
                                {brief(primary.processing)}
                              </span>
                              <span className="sr-only">{primary.processing}</span>
                            </dd>
                          </div>
                          <div className="flex items-start justify-between gap-4 py-2.5">
                            <dt className="shrink-0 text-[0.6875rem] font-medium uppercase leading-snug tracking-[0.18em] text-muted-2">
                              Harç
                            </dt>
                            <dd className="max-w-[14ch] text-right text-sm leading-snug text-ink sm:max-w-none">
                              <span aria-hidden title={primary.fee}>
                                {brief(primary.fee)}
                              </span>
                              <span className="sr-only">{primary.fee}</span>
                            </dd>
                          </div>
                        </dl>
                      )}
                      <div className="mt-4 flex items-center justify-between gap-4 border-t border-line pt-4">
                        <span className="text-xs text-muted-2">Güncelleme: {formatDate(c.updatedAt)}</span>
                        <span
                          className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink transition-all duration-500 ease-out-expo group-hover:border-ink group-hover:bg-ink group-hover:text-ivory"
                          aria-hidden
                        >
                          <ArrowUpRight
                            className="size-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            strokeWidth={1.5}
                          />
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>

      {/* Bölge çipleri + kaydırma ipucu + ileri/geri denetimi */}
      <div className="container-x mt-10">
        <Reveal delay={0.2} className="flex flex-wrap items-center gap-2.5">
          {regions.map((r) => {
            const count = countries.filter((c) => c.region === r.key).length;
            return (
              <Link
                key={r.key}
                href="/ulkeler"
                className="inline-flex items-center gap-3 rounded-full border border-line px-4 py-2 text-[0.8125rem] text-ink transition-colors duration-500 ease-out-expo hover:border-ink"
              >
                <span>{r.label}</span>
                <span className="index-num tabular-nums" aria-hidden>
                  {String(count).padStart(2, "0")}
                </span>
                <span className="sr-only">{count} ülke</span>
              </Link>
            );
          })}
          <div className="ml-auto flex items-center gap-4">
            <span className="inline-flex items-center gap-2 text-xs text-muted-2 lg:hidden">
              <MoveHorizontal className="size-4" strokeWidth={1.5} aria-hidden />
              Kaydırın
            </span>
            <StripControls targetId={STRIP_ID} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
