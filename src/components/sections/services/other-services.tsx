import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { services } from "@/data/services";
import type { Service } from "@/data/types";
import { indexLabel, priceFromLabel } from "./price";

/**
 * Hizmet detayı — diğer hizmetlerden üç küçük kart. Mevcut hizmetten sonraki
 * üçünü döngüsel olarak seçer; böylece her sayfada farklı bir üçlü görünür.
 */
export function OtherServices({ current }: { current: Service }) {
  const idx = services.findIndex((s) => s.slug === current.slug);
  const others = [...services.slice(idx + 1), ...services.slice(0, idx)]
    .filter((s) => s.slug !== current.slug)
    .slice(0, 3);

  if (others.length === 0) return null;

  return (
    <section className="border-t border-line bg-ivory py-24 lg:py-32">
      <div className="container-x">
        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading size="md" eyebrow="Keşfedin" title="Diğer hizmetler" />
          <Link
            href="/hizmetler"
            className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors duration-300 hover:text-gold-3"
          >
            <span className="link-underline">Tüm hizmetler</span>
            <ArrowUpRight
              className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
              aria-hidden
            />
          </Link>
        </Reveal>

        <RevealGroup as="ul" className="mt-10 grid gap-5 md:grid-cols-3" stagger={0.08}>
          {others.map((service) => (
            <RevealItem as="li" key={service.slug} className="h-full">
              <Link
                href={`/hizmetler/${service.slug}`}
                className="group flex h-full flex-col rounded-lg border border-line bg-paper p-6 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-ink hover:shadow-soft"
              >
                <div className="flex items-center justify-between">
                  <span className="index-num tabular-nums">{indexLabel(services.indexOf(service))}</span>
                  <ServiceIcon name={service.icon} className="size-5 text-gold-3" aria-hidden />
                </div>
                <h3 className="text-display-sm mt-8 text-ink">{service.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{service.short}</p>
                <div className="mt-auto flex items-center justify-between gap-4 pt-7">
                  <span className="font-display text-[1.0625rem] text-ink">
                    {priceFromLabel(service.priceFrom)}
                  </span>
                  <ArrowUpRight
                    className="size-4 text-ink transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                </div>
                <span className="sr-only">Detayları görün</span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
