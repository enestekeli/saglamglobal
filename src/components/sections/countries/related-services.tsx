import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "@/components/ui/icon";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import type { Service } from "@/data/types";

/** Bu ülke için önerilen üç hizmet (eşleşme yoksa genel başlangıç seti). */
export function RelatedServices({ services }: { services: Service[] }) {
  return (
    <RevealGroup as="ul" stagger={0.1} className="grid gap-5 md:grid-cols-3">
      {services.map((s) => (
        <RevealItem key={s.slug} as="li">
          <Link
            href={`/hizmetler/${s.slug}`}
            className="group flex h-full flex-col gap-5 rounded-xl border border-line bg-paper p-7 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-ink"
          >
            <span
              aria-hidden
              className="flex size-11 items-center justify-center rounded-full border border-line bg-ivory text-ink transition-colors duration-500 group-hover:border-gold-3 group-hover:text-gold-3"
            >
              <ServiceIcon name={s.icon} className="size-5" />
            </span>
            <div>
              <h3 className="font-display text-xl font-normal leading-snug text-ink">{s.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.short}</p>
            </div>
            <span className="mt-auto inline-flex items-center gap-2 text-[0.8125rem] font-medium text-ink">
              Hizmeti inceleyin
              <ArrowUpRight
                className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
                aria-hidden
              />
            </span>
          </Link>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
