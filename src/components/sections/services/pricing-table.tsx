import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { services } from "@/data/services";
import { indexLabel, priceFromLabel } from "./price";

const thClass =
  "pb-4 pr-6 text-left align-bottom text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-gold-3";

const scope = [
  { label: "Dahil", text: "Ön değerlendirme, evrak planı, form ve randevu, dosya denetimi, sonuç takibi." },
  { label: "Hariç", text: "Konsolosluk harcı, seyahat sigortası, tercüme ve apostil, okul ücretleri." },
];

/** /hizmetler — şeffaf fiyatlandırma tablosu. */
export function PricingTable() {
  return (
    <section id="fiyatlandirma" className="surface-paper relative scroll-mt-24 py-24 lg:py-32">
      <div aria-hidden className="hairline-ink absolute inset-x-0 top-0" />
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="min-w-0 lg:col-span-4">
          <SectionHeading
            eyebrow="Şeffaf fiyat"
            title="Teklifte sürpriz yok."
            description="Konsolosluk harcı ve seyahat sigortası danışmanlık ücretinden ayrı tutulur; teklifinizi kalem kalem, yazılı olarak alırsınız. Sonradan eklenen bir ücret yoktur."
          />
          <dl className="mt-10 max-w-[40ch] border-b border-line">
            {scope.map((row) => (
              <div key={row.label} className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-line py-4">
                <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-ink">
                  {row.label}
                </dt>
                <dd className="text-sm leading-relaxed text-muted">{row.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="min-w-0 lg:col-span-8" delay={0.1}>
          <div className="relative -mx-5 sm:-mx-8 lg:mx-0">
            <div className="no-scrollbar overflow-x-auto px-5 sm:px-8 lg:px-0">
              <table className="w-full min-w-[40rem] border-collapse">
                <caption className="sr-only">
                  Hizmetlere göre başlangıç ücreti, ortalama süre ve fiyat notu
                </caption>
                <thead>
                  <tr className="border-b border-line-strong">
                    <th scope="col" className={thClass}>
                      Hizmet
                    </th>
                    <th scope="col" className={thClass}>
                      Başlangıç ücreti
                    </th>
                    <th scope="col" className={thClass}>
                      Ortalama süre
                    </th>
                    <th scope="col" className={`${thClass} pr-0`}>
                      Not
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((service, i) => (
                    <tr
                      key={service.slug}
                      className="border-b border-line transition-colors duration-300 hover:bg-ivory-2/40"
                    >
                      <th scope="row" className="py-5 pr-6 text-left align-top font-normal">
                        <Link
                          href={`/hizmetler/${service.slug}`}
                          className="inline-flex items-baseline gap-3 font-display text-[1.0625rem] text-ink transition-colors duration-300 hover:text-gold-3"
                        >
                          <span className="index-num tabular-nums">{indexLabel(i)}</span>
                          <span className="link-underline whitespace-nowrap">{service.name}</span>
                        </Link>
                      </th>
                      <td className="whitespace-nowrap py-5 pr-6 align-top font-display text-[1.0625rem] text-ink">
                        {priceFromLabel(service.priceFrom)}
                      </td>
                      <td className="py-5 pr-6 align-top text-[0.9375rem] leading-relaxed text-ink/80">
                        {service.duration}
                      </td>
                      <td className="min-w-[16rem] py-5 align-top text-sm leading-relaxed text-muted">
                        {service.priceNote}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-linear-to-l from-paper to-transparent lg:hidden"
            />
          </div>
          <p className="mt-6 text-xs leading-relaxed text-muted-2">
            <span className="lg:hidden">Tabloyu yana kaydırarak tüm sütunları görebilirsiniz. </span>
            Ücretler başlangıç değeridir; dosyanın kapsamına göre kesin teklif ön değerlendirme sonrasında
            yazılı olarak iletilir.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
