import { Marquee } from "@/components/ui/marquee";
import { partners } from "@/data/content";

/**
 * Hero'nun hemen altındaki ince güven bandı.
 * Akreditasyon ve üyelikler logo görseli yerine tipografik rozet olarak akar;
 * aralarında küçük altın noktalar ritmi kurar.
 */
export function PartnersSection() {
  return (
    <section aria-labelledby="partners-heading" className="relative bg-ivory py-8 lg:py-10">
      <div aria-hidden className="hairline-ink absolute inset-x-0 top-0" />

      <div className="container-x grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Bölüm başlığı: lg altında yalnızca ekran okuyucuya, lg'de görsel eyebrow */}
        <h2
          id="partners-heading"
          className="eyebrow sr-only lg:not-sr-only lg:col-span-4 lg:whitespace-nowrap"
        >
          <span className="h-px w-6 shrink-0 bg-gold-3" aria-hidden />
          Akreditasyon ve üyelikler
        </h2>

        {/* Şerit: mobilde kenarlara taşar, lg'de sağ 8 kolonda kalır */}
        <div className="-mx-5 min-w-0 sm:-mx-8 lg:col-span-8 lg:mx-0">
          <Marquee speed="slow">
            {partners.map((partner) => (
              <span key={partner} className="flex items-center">
                <span className="whitespace-nowrap px-7 font-display text-[0.95rem] tracking-[0.04em] text-ink/75">
                  {partner}
                </span>
                <span className="size-1.5 shrink-0 rounded-full bg-gold-3" aria-hidden />
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
