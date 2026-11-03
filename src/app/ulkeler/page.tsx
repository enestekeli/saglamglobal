import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import {
  CountryFilter,
  type CountryCardData,
} from "@/components/sections/countries/country-filter";
import { countries, regions } from "@/data/countries";

export const metadata: Metadata = {
  title: "Ülkeler",
  description: `Schengen'den Kuzey Amerika'ya ${countries.length} ülke için vize türleri, işlem süreleri, harçlar ve belge listeleri; hepsi aynı şablonda, son güncelleme tarihiyle.`,
};

/**
 * "15 takvim günü (yoğun sezonda 45 güne kadar)" → "15 takvim günü";
 * "127 £ (6 ay) · 475 £ (2 yıl)" → "127 £". Kart için kısa biçim.
 */
function brief(value: string) {
  const first = value.split(" · ")[0] ?? value;
  return first.replace(/\s*\([^)]*\)/g, "").trim();
}

export default function CountriesPage() {
  const cards: CountryCardData[] = countries.map((c) => {
    const first = c.visaTypes[0];
    return {
      slug: c.slug,
      name: c.name,
      flag: c.flag,
      region: c.region,
      regionLabel: c.regionLabel,
      tagline: c.tagline,
      processing: first ? brief(first.processing) : "—",
      fee: first ? brief(first.fee) : "—",
      hasEducation: Boolean(c.education),
    };
  });

  return (
    <>
      <PageHero
        eyebrow="Ülkeler"
        title={
          <>
            {countries.length} ülke, <span className="accent-italic">tek</span> standart.
          </>
        }
        description="Her ülke sayfası aynı şablonla hazırlanır: vize türleri, işlem süresi, harç, belge listesi ve son güncelleme tarihi. Karşılaştırmak için sayfa değiştirmeniz yeterli."
        crumbs={[{ label: "Ülkeler" }]}
      />

      <section className="bg-ivory py-16 lg:py-24">
        <div className="container-x">
          <CountryFilter countries={cards} regions={regions} />
          <p className="mt-12 border-t border-line pt-6 text-sm italic text-muted">
            Harç ve süreler yaklaşık; her sayfada güncelleme tarihi yazar.
          </p>
        </div>
      </section>
    </>
  );
}
