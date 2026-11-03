import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServiceIcon } from "@/components/ui/icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/services";

const priceFormatter = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 });

/** Başlangıç ücreti etiketi: 0 ise ücretsiz, değilse "4.500 ₺’den" (sembol sonda, tipografik kesme). */
function priceLabel(priceFrom: number) {
  return priceFrom === 0 ? "Ücretsiz" : `${priceFormatter.format(priceFrom)} ₺’den`;
}

/**
 * Editoryal, numaralı hizmet listesi. Her satır tamamen tıklanabilir bir bağlantıdır;
 * kartlar gölgeyle değil ince çizgilerle ayrılır. Mobilde kolonlar alt alta düşer.
 */
export function ServicesSection() {
  return (
    <section className="bg-ivory py-24 lg:py-32">
      <div className="container-x">
        {/* Başlık + açıklama: 7/5 asimetrik bölünme */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              eyebrow="Hizmetler"
              title={
                <>
                  Her başvuru türü için <span className="accent-italic">ayrı</span> bir uzmanlık.
                </>
              }
            />
          </Reveal>

          <Reveal
            delay={0.12}
            className="flex flex-col items-start gap-7 lg:col-span-5 lg:self-end lg:pb-1.5 lg:pl-6"
          >
            <p className="max-w-[46ch] text-[1.0625rem] leading-relaxed text-muted">
              Sekiz hizmet, tek standart: her dosya başvurduğunuz konsolosluğun güncel beklentisine
              göre kurulur, ikinci bir danışman tarafından denetlenir ve yazılı bir teklifle başlar.
              Hangi başlığın size uyduğundan emin değilseniz ön değerlendirme sizi doğru hizmete
              yönlendirir.
            </p>
            <Button href="/hizmetler" variant="outline">
              Tüm hizmetler
            </Button>
          </Reveal>
        </div>

        {/* Liste */}
        <RevealGroup as="ul" stagger={0.06} className="mt-16 lg:mt-20">
          {services.map((service, i) => (
            <RevealItem as="li" key={service.slug} className="border-b border-line first:border-t">
              <Link
                href={`/hizmetler/${service.slug}`}
                className="group relative isolate grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-4 gap-y-1.5 py-7 before:absolute before:inset-0 before:-z-10 before:bg-paper before:opacity-0 before:transition-opacity before:duration-500 before:ease-out-expo hover:before:opacity-100 lg:grid-cols-12 lg:items-center lg:gap-x-6 lg:gap-y-0 lg:py-8"
              >
                {/* 01 */}
                <span className="index-num col-start-1 row-start-1 pt-2 tabular-nums lg:col-span-1 lg:row-start-auto lg:pt-0">
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* İkon + ad */}
                <div className="col-start-2 row-start-1 flex min-w-0 items-center gap-3.5 lg:col-span-5 lg:row-start-auto">
                  <ServiceIcon name={service.icon} className="size-5 shrink-0 text-gold-3" aria-hidden />
                  <h3 className="text-display-sm text-ink transition-colors duration-500 ease-out-expo group-hover:text-gold-3">
                    {service.name}
                  </h3>
                </div>

                {/* Kapsam */}
                <p className="col-start-2 row-start-2 text-sm leading-relaxed text-muted lg:col-span-3 lg:row-start-auto lg:pr-6">
                  {service.short}
                </p>

                {/* Ücret + süre */}
                <div className="col-start-2 row-start-3 mt-2 flex flex-col gap-0.5 lg:col-span-2 lg:row-start-auto lg:mt-0">
                  <span className="text-sm font-medium text-ink">{priceLabel(service.priceFrom)}</span>
                  <span className="text-xs leading-snug text-muted-2">{service.duration}</span>
                </div>

                {/* Ok: mobilde üç satırın ortasında küçük çember, lg'de satır sonunda tam boy */}
                <span
                  aria-hidden
                  className="col-start-3 row-span-3 flex size-9 shrink-0 items-center justify-center self-center rounded-full border border-line-strong text-ink transition-all duration-500 ease-out-expo group-hover:border-ink group-hover:bg-ink group-hover:text-ivory lg:col-span-1 lg:row-span-1 lg:size-10 lg:self-auto lg:justify-self-end"
                >
                  <ArrowUpRight
                    className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal amount={0.1}>
          <p className="mt-6 max-w-[70ch] text-xs leading-relaxed text-muted-2">
            Belirtilen tutarlar danışmanlık ücretidir; konsolosluk harcı, aracı kurum bedeli ve sigorta
            teklifte ayrı kalemler olarak gösterilir. Süreler konsolosluğa ve sezona göre değişebilir.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
