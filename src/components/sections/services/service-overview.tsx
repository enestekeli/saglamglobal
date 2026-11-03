import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import type { Service } from "@/data/types";

/** Hizmet detayı — büyük açıklama paragrafı ve yanında kapsam listesi. */
export function ServiceOverview({ service }: { service: Service }) {
  return (
    <section className="bg-ivory py-24 lg:py-32" aria-labelledby="genel-bakis">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-6">
          <h2 id="genel-bakis" className="eyebrow font-sans">
            <span className="h-px w-6 bg-gold-3" aria-hidden />
            Genel bakış
          </h2>
          <p className="mt-7 max-w-[40ch] font-display text-xl font-light leading-snug text-ink lg:text-2xl">
            {service.description}
          </p>
        </Reveal>

        <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.1}>
          <h3 className="eyebrow font-sans">
            <span className="h-px w-6 bg-gold-3" aria-hidden />
            Hizmete dahil olanlar
          </h3>
          <ul className="mt-7 border-b border-line">
            {service.highlights.map((item) => (
              <li key={item} className="flex items-start gap-4 border-t border-line py-4">
                <Check className="mt-1 size-4 shrink-0 text-gold-3" strokeWidth={1.75} aria-hidden />
                <span className="text-[0.9375rem] leading-relaxed text-ink">{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
