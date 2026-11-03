import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { partners } from "@/data/content";

/** Akreditasyonlar: logo yerine tipografik rozetler, hairline ızgara. */
export function Accreditations() {
  return (
    <section className="bg-ivory py-24 lg:py-32" aria-labelledby="accreditation-title">
      <div className="container-x">
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Akreditasyon"
            size="md"
            title={
              <span id="accreditation-title">
                Üyelikler ve sertifikalar.
              </span>
            }
          />
          <p className="max-w-[36ch] text-[0.9375rem] leading-relaxed text-muted">
            Tamamı yıllık olarak yenilenir; belgelerin güncel kopyasını ofiste ya da talep üzerine e-posta ile görebilirsiniz.
          </p>
        </Reveal>

        <RevealGroup as="ul" className="mt-12 grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4" stagger={0.06}>
          {partners.map((p) => (
            <RevealItem
              key={p}
              as="li"
              className="group/badge flex min-h-28 items-center justify-center bg-ivory px-5 py-8 text-center transition-colors duration-500 ease-out-expo hover:bg-paper"
            >
              <span className="flex flex-col items-center gap-3">
                <span
                  aria-hidden
                  className="size-1.5 rounded-full bg-gold/60 transition-colors duration-500 group-hover/badge:bg-gold"
                />
                <span className="font-display text-base leading-snug text-ink md:text-lg">{p}</span>
              </span>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
