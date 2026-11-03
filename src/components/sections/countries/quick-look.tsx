import { Button } from "@/components/ui/button";
import { primaryCta } from "@/data/site";
import type { Country } from "@/data/types";
import { formatDate } from "@/lib/utils";

/**
 * CTA altındaki not; /on-degerlendirme sayfasının eyebrow'uyla birebir aynı
 * ifade (süre değişirse iki yer birlikte güncellenir).
 */
const CTA_NOTE = "Ücretsiz · 4 dakika · Taahhütsüz";

/** Ülke sayfası hero'sunun sağında duran "Hızlı bakış" kartı. */
export function QuickLook({ country }: { country: Country }) {
  const rows = [
    { label: "Başkent", value: country.capital },
    { label: "Bölge", value: country.regionLabel },
    { label: "Vize türü", value: `${country.visaTypes.length} seçenek` },
    { label: "Son güncelleme", value: formatDate(country.updatedAt) },
  ];

  return (
    <div className="rounded-xl border border-line-inverse bg-ink-2/60 p-8">
      <span className="eyebrow-inverse">
        <span className="h-px w-6 bg-gold-2" aria-hidden />
        Hızlı bakış
      </span>

      <dl className="mt-6 divide-y divide-line-inverse border-y border-line-inverse">
        {rows.map((r) => (
          <div key={r.label} className="flex items-baseline justify-between gap-6 py-3.5">
            <dt className="text-[0.75rem] font-medium uppercase tracking-[0.16em] text-ivory/50">
              {r.label}
            </dt>
            <dd className="text-right text-[0.9375rem] text-ivory">{r.value}</dd>
          </div>
        ))}
      </dl>

      <Button href={primaryCta.href} arrow className="mt-7 w-full">
        {primaryCta.label}
      </Button>
      <p className="mt-4 text-center text-[0.75rem] text-ivory/45">{CTA_NOTE}</p>
    </div>
  );
}
