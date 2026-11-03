import type { Metadata } from "next";
import { Lock, UserCheck, BadgeCheck } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { AssessmentWizard } from "@/components/wizard/assessment-wizard";
import { countries } from "@/data/countries";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { toWizardCountry, toWizardService } from "@/lib/assessment";

export const metadata: Metadata = {
  title: "Ücretsiz Ön Değerlendirme",
  description:
    "Dört dakikalık ücretsiz ön değerlendirme ile vize başvurunuzun gerçek şansını öğrenin: risk analizi, yazılı yol haritası, belge listesi, süre ve maliyet tahmini.",
};

const trust = [
  {
    icon: Lock,
    title: "KVKK uyumlu",
    text: "Bilgileriniz yalnızca size atanan danışmanla paylaşılır; üçüncü taraflara aktarılmaz.",
  },
  {
    icon: UserCheck,
    title: "Danışman onayı",
    text: "Otomatik sonuç, bir danışman tarafından gözden geçirilir ve yazılı olarak iletilir.",
  },
  {
    icon: BadgeCheck,
    title: "Ücretsiz ve taahhütsüz",
    text: "Değerlendirme için ücret ya da ön ödeme istenmez; devam etmek sizin kararınız.",
  },
];

export default function OnDegerlendirmePage() {
  /* İstemciye yalnızca sihirbazın ihtiyaç duyduğu, serileştirilebilir alanlar geçer. */
  const wizardCountries = countries.map(toWizardCountry);
  const wizardServices = services.map(toWizardService);

  return (
    <>
      <PageHero
        compact
        eyebrow="Ücretsiz · 4 dakika · Taahhütsüz"
        title={
          <>
            Başvurunuzun <span className="accent-italic">gerçek</span> şansını öğrenin.
          </>
        }
        description="Beş kısa adımda profilinizi konsolosluk ölçütleriyle karşılaştırıyoruz. Sonunda yazılı bir yol haritası, belge listesi, süre ve maliyet tahmini sizin olur."
        crumbs={[{ label: "Ön Değerlendirme" }]}
      />

      <section className="bg-ivory py-12 lg:py-20">
        <div className="container-x">
          <AssessmentWizard
            countries={wizardCountries}
            services={wizardServices}
            whatsappNumber={site.whatsapp.replace(/\D/g, "")}
            responsePromise={site.responsePromise}
          />

          {/* Güven satırları */}
          <div className="mt-16 border-t border-line pt-8 lg:mt-20">
            <h2 className="sr-only">Güvence</h2>
            <ul className="grid gap-8 sm:grid-cols-3 sm:gap-6">
              {trust.map((t) => (
                <li key={t.title} className="flex gap-4">
                  <span
                    className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line text-gold-3"
                    aria-hidden
                  >
                    <t.icon className="size-[18px]" strokeWidth={1.25} />
                  </span>
                  <div>
                    <h3 className="font-sans text-[0.9375rem] font-medium text-ink">{t.title}</h3>
                    <p className="mt-1 max-w-[36ch] text-[0.875rem] leading-relaxed text-muted">{t.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
