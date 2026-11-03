import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { ServiceIcon } from "@/components/ui/icon";
import type { Service } from "@/data/types";
import { indexLabel, priceFromLabel } from "./price";

/**
 * Hizmet listesindeki büyük kart. Kartın tamamı bir bağlantıdır; hover'da
 * hafifçe yükselir, çerçevesi koyulaşır ve ok çemberi dolar.
 */
export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Link
      href={`/hizmetler/${service.slug}`}
      className="group flex h-full flex-col rounded-xl border border-line bg-paper p-8 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-ink hover:shadow-soft lg:p-10"
    >
      <div className="flex items-center justify-between">
        <span className="index-num tabular-nums">{indexLabel(index)}</span>
        <ServiceIcon name={service.icon} className="size-6 text-gold-3" aria-hidden />
      </div>

      <h3 className="text-display-md mt-10 text-ink">{service.name}</h3>
      <p className="mt-3 max-w-[34ch] font-display text-lg italic leading-snug text-muted">
        {service.promise}
      </p>

      <ul className="mb-10 mt-8 space-y-2.5" aria-label="Öne çıkan başlıklar">
        {service.highlights.slice(0, 3).map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink/80">
            <Check className="mt-[0.3rem] size-3.5 shrink-0 text-gold-3" strokeWidth={2} aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-end justify-between gap-6 border-t border-line pt-6">
        <dl className="flex flex-wrap gap-x-8 gap-y-3">
          <div>
            <dt className="text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-muted-2">
              Başlangıç
            </dt>
            <dd className="mt-1.5 font-display text-lg leading-none text-ink">
              {priceFromLabel(service.priceFrom)}
            </dd>
          </div>
          <div>
            <dt className="text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-muted-2">
              Süre
            </dt>
            <dd className="mt-1.5 font-display text-lg leading-none text-ink">{service.duration}</dd>
          </div>
        </dl>

        <span
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink transition-all duration-500 ease-out-expo group-hover:border-ink group-hover:bg-ink group-hover:text-ivory"
          aria-hidden
        >
          <ArrowUpRight
            className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.75}
          />
        </span>
        <span className="sr-only">Detayları görün</span>
      </div>
    </Link>
  );
}
