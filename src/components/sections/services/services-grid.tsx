import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { services } from "@/data/services";
import { ServiceCard } from "./service-card";
import { pad2 } from "./price";

/** /hizmetler — sekiz hizmetin iki kolonlu büyük kart ızgarası. */
export function ServicesGrid() {
  return (
    <section className="bg-ivory py-24 lg:py-32" aria-labelledby="hizmet-katalogu">
      <div className="container-x">
        <div className="flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="flex flex-col gap-5">
            <span className="eyebrow">
              <span className="h-px w-6 bg-gold-3" aria-hidden />
              Hizmet kataloğu · {pad2(services.length)}
            </span>
            <h2 id="hizmet-katalogu" className="text-display-md max-w-[18ch] text-ink">
              Sekiz hizmet, tek standart.
            </h2>
          </div>
          <p className="max-w-[46ch] text-sm leading-relaxed text-muted lg:pb-1">
            Ücretler danışmanlık hizmetine aittir; konsolosluk harcı, sigorta ve okul ücretleri
            ilgili kuruma doğrudan ödenir.
          </p>
        </div>

        <RevealGroup as="ul" className="mt-10 grid gap-5 lg:grid-cols-2 lg:gap-6" stagger={0.06}>
          {services.map((service, i) => (
            <RevealItem as="li" key={service.slug} className="h-full">
              <ServiceCard service={service} index={i} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
