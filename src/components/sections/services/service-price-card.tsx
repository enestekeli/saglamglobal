import { Button } from "@/components/ui/button";
import { primaryCta, site } from "@/data/site";
import type { Service } from "@/data/types";
import { priceLabel } from "./price";

const labelClass = "text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-ivory/50";

/** Hizmet detayı hero'sunun sağındaki fiyat ve kapsam kartı. */
export function ServicePriceCard({ service }: { service: Service }) {
  return (
    <div
      role="group"
      aria-labelledby="fiyat-karti-baslik"
      className="rounded-xl border border-line-inverse bg-ink-2/60 p-8 backdrop-blur"
    >
      <p id="fiyat-karti-baslik" className="eyebrow-inverse">
        <span className="h-px w-6 bg-gold-2" aria-hidden />
        Başlangıç ücreti
      </p>
      <p className="mt-4 font-display text-4xl font-light tracking-[-0.02em] text-ivory md:text-5xl">
        {priceLabel(service.priceFrom)}
      </p>
      <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-ivory/60">{service.priceNote}</p>

      <dl className="mt-7 space-y-6 border-t border-line-inverse pt-6">
        <div className="flex items-start justify-between gap-6">
          <dt className={labelClass}>Ortalama süre</dt>
          <dd className="max-w-[22ch] text-right text-[0.9375rem] leading-snug text-ivory">
            {service.duration}
          </dd>
        </div>
        <div>
          <dt className={labelClass}>Kimler için</dt>
          <dd className="mt-3">
            <ul className="space-y-2">
              {service.audience.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.9375rem] leading-snug text-ivory/85">
                  <span className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-gold-2" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>

      <Button href={primaryCta.href} size="lg" arrow className="mt-8 w-full">
        Ücretsiz ön değerlendirme
      </Button>
      <p className="mt-3 text-center text-xs text-ivory/45">
        Taahhütsüz · {site.responsePromise.toLocaleLowerCase("tr-TR")}
      </p>
    </div>
  );
}
