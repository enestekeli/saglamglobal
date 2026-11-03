import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { getCountry } from "@/data/countries";
import type { Country, Service } from "@/data/types";
import { Flag } from "@/components/ui/flag";

/** Hizmet detayı — ilgili ülkelerin çip bağlantıları. Veri setinde olmayan ülkeler atlanır. */
export function ServiceCountries({ service }: { service: Service }) {
  const related = service.relatedCountries
    .map((slug) => getCountry(slug))
    .filter((c): c is Country => c !== undefined);

  if (related.length === 0) return null;

  return (
    <section className="border-t border-line bg-ivory py-24 lg:py-32">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-4">
          <SectionHeading
            size="md"
            eyebrow="Ülkeler"
            title="İlgili ülkeler"
            description="Bu hizmette en sık çalıştığımız destinasyonlar. Her ülke sayfasında güncel harç, işlem süresi ve belge listesi bulunur."
          />
        </Reveal>
        <Reveal className="lg:col-span-8 lg:pt-1" delay={0.1}>
          <ul className="flex flex-wrap gap-3" aria-label="İlgili ülkeler">
            {related.map((country) => (
              <li key={country.slug}>
                <Link
                  href={`/ulkeler/${country.slug}`}
                  className="inline-flex items-center gap-2.5 rounded-full border border-line bg-paper px-4 py-2 text-sm font-medium text-ink transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-ivory"
                >
                  <span className="text-base leading-none" aria-hidden>
                    <Flag code={country.flag} />
                  </span>
                  {country.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/ulkeler"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors duration-300 hover:text-gold-3"
          >
            <span className="link-underline">Tüm ülkeleri inceleyin</span>
            <ArrowUpRight
              className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
              aria-hidden
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
