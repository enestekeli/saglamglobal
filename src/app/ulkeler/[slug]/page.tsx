import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/sections/home/cta-band";
import { QuickLook } from "@/components/sections/countries/quick-look";
import { SectionNav, type SectionNavItem } from "@/components/sections/countries/section-nav";
import { CountrySection } from "@/components/sections/countries/country-section";
import { VisaTypes } from "@/components/sections/countries/visa-types";
import { Documents } from "@/components/sections/countries/documents";
import { Tips } from "@/components/sections/countries/tips";
import { Rejections } from "@/components/sections/countries/rejections";
import { Education } from "@/components/sections/countries/education";
import { RelatedServices } from "@/components/sections/countries/related-services";
import { countries, getCountry } from "@/data/countries";
import { services } from "@/data/services";
import type { ServiceSlug } from "@/data/types";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

/** Eşleşen hizmet yoksa gösterilen bilinçli başlangıç seti. */
const FALLBACK_SERVICES: ServiceSlug[] = ["turistik-vize", "ogrenci-vizesi", "vize-reddi-itiraz"];

export function generateStaticParams() {
  return countries.map((c) => ({ slug: c.slug }));
}

/** Metnin ilk cümlesi (meta açıklaması için). */
function firstSentence(text: string) {
  const end = text.indexOf(". ");
  return end === -1 ? text : text.slice(0, end + 1);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const country = getCountry(slug);
  if (!country) return { title: "Ülke bulunamadı" };
  return {
    title: `${country.name} Vizesi`,
    description: `${country.tagline} ${firstSentence(country.intro)}`,
  };
}

export default async function CountryPage({ params }: Props) {
  const { slug } = await params;
  const country = getCountry(slug);
  if (!country) notFound();

  const related = services.filter((s) => s.relatedCountries.includes(slug)).slice(0, 3);
  const isFallback = related.length === 0;
  const relatedServices = isFallback
    ? FALLBACK_SERVICES.flatMap((fs) => services.filter((s) => s.slug === fs))
    : related;

  const navItems: SectionNavItem[] = [
    { id: "vize-turleri", label: "Vize türleri" },
    { id: "belgeler", label: "Gerekli belgeler" },
    { id: "ipuclari", label: "İpuçları" },
    { id: "ret", label: "Ret sebepleri" },
    ...(country.education ? [{ id: "egitim", label: "Eğitim" }] : []),
    { id: "hizmetler", label: "Hizmetler" },
  ];

  return (
    <>
      <PageHero
        eyebrow={country.regionLabel}
        title={country.name}
        description={country.intro}
        crumbs={[{ label: "Ülkeler", href: "/ulkeler" }, { label: country.name }]}
        aside={<QuickLook country={country} />}
      />

      <section className="bg-ivory py-16 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-x-12">
          <aside className="lg:col-span-3">
            <SectionNav items={navItems} />
          </aside>

          <div className="lg:col-span-9">
            <CountrySection
              id="vize-turleri"
              eyebrow="Başvuru seçenekleri"
              title={
                <>
                  Vize <span className="accent-italic">türleri</span>
                </>
              }
              description={`${country.name} için başvurabileceğiniz vize türleri, ortalama işlem süreleri ve resmî harçlar. Hangisinin profilinize uyduğunu ön değerlendirmede birlikte netleştiririz.`}
            >
              <VisaTypes items={country.visaTypes} />
            </CountrySection>

            <CountrySection
              id="belgeler"
              eyebrow="Kontrol listesi"
              title="Gerekli belgeler"
              description="Konsolosluğun standart listesi. Profilinize göre ek belge istenebilir; size özel kontrol listenizi başvurudan önce teslim ederiz."
            >
              <Documents items={country.documents} />
            </CountrySection>

            <CountrySection
              id="ipuclari"
              eyebrow="Deneyimden"
              title="İpuçları"
              description={`${country.name} dosyalarında en sık karşılaştığımız ayrıntılar. Küçük görünür, sonucu belirler.`}
            >
              <Tips items={country.tips} />
            </CountrySection>

            <CountrySection
              id="ret"
              eyebrow="Şeffaflık"
              title="Ret sebepleri"
              description="Ret kararlarının büyük bölümü aşağıdaki nedenlere dayanır. Bu nedenleri önceden kapatırız."
            >
              <Rejections items={country.rejectionReasons} />
            </CountrySection>

            {country.education && (
              <CountrySection
                id="egitim"
                eyebrow="Yurt dışı eğitim"
                title="Eğitim imkânları"
                description="Diller, ücret aralığı, yaşam maliyeti ve mezuniyet sonrası haklar bir bakışta."
              >
                <Education data={country.education} />
              </CountrySection>
            )}

            <CountrySection
              id="hizmetler"
              eyebrow="Sağlam Global ile"
              title={isFallback ? "Sık tercih edilen hizmetler" : "Bu ülke için hizmetler"}
              description={
                isFallback
                  ? "Her ülke için başlangıç noktası olan üç hizmetimiz. Hepsi ücretsiz ön değerlendirmeyle başlar."
                  : "Hedefinize göre en sık tercih edilen üç hizmetimiz. Hepsi ücretsiz ön değerlendirmeyle başlar."
              }
            >
              <RelatedServices services={relatedServices} />
            </CountrySection>

            <p className="mt-12 border-t border-line pt-6 text-sm italic text-muted">
              Bilgiler {formatDate(country.updatedAt)} tarihinde güncellendi. Harç ve süreler
              konsolosluk kararına göre değişebilir.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
