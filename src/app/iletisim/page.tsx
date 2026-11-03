import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { ContactChannels } from "@/components/sections/contact/contact-channels";
import { ContactForm } from "@/components/sections/contact/contact-form";
import { countries } from "@/data/countries";
import { services } from "@/data/services";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "İletişim",
  description: `Sağlam Global ile iletişime geçin: telefon, WhatsApp, e-posta ya da form. ${site.responsePromise}. ${site.hours}. Şehir dışındaysanız görüşmeler online, belgeler güvenli portal üzerinden.`,
};

export default function IletisimPage() {
  const subjects = services.map((s) => s.name);
  const countryNames = countries.map((c) => c.name);

  return (
    <>
      <PageHero
        compact
        eyebrow="İletişim"
        title={
          <>
            Mesai saatlerinde <span className="accent-italic">15 dakikada</span> dönüş.
          </>
        }
        description={`${site.hours}. Şehir dışındaysanız fark etmez: görüşmeler online, belgeler güvenli portal üzerinden; konsolosluğa yalnızca biyometri için gidersiniz.`}
        crumbs={[{ label: "İletişim" }]}
      />

      <section className="bg-ivory py-16 lg:py-24" aria-labelledby="contact-form-title">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <ContactChannels />
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <Reveal delay={0.1}>
              <span className="eyebrow">
                <span className="h-px w-6 bg-gold-3" aria-hidden />
                Form
              </span>
              <h2 id="contact-form-title" className="text-display-md mt-4">
                Bize yazın.
              </h2>
              <p className="mt-3 max-w-[52ch] text-[0.9375rem] leading-relaxed text-muted">
                Ne kadar ayrıntı verirseniz ilk yanıtımız o kadar somut olur. Yıldızlı alanlar zorunludur.
              </p>
              <div className="mt-10">
                <ContactForm subjects={subjects} countries={countryNames} whatsappHref={site.whatsappHref} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
