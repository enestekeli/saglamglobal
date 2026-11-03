import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { groupUnderline } from "./group-underline";

/** Şeffaflık: ret sebepleri. Çarpı yerine küçük altın nokta. */
export function Rejections({ items }: { items: string[] }) {
  return (
    <div>
      <RevealGroup as="ul" className="divide-y divide-line border-y border-line">
        {items.map((reason) => (
          <RevealItem key={reason} as="li" className="flex items-start gap-4 py-4">
            <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold-3" />
            <span className="text-[0.9375rem] leading-relaxed text-ink">{reason}</span>
          </RevealItem>
        ))}
      </RevealGroup>

      <p className="mt-6 text-sm text-muted">
        Daha önce ret aldıysanız:{" "}
        <Link
          href="/hizmetler/vize-reddi-itiraz"
          className="group inline-flex items-center gap-1.5 font-medium text-ink transition-colors duration-300 hover:text-gold-3"
        >
          <span className={groupUnderline}>ücretsiz ret analizi</span>
          <ArrowUpRight
            className="size-3.5 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.75}
            aria-hidden
          />
        </Link>
      </p>
    </div>
  );
}
