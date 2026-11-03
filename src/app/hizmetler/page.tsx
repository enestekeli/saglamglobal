import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";
import { ServicesGrid } from "@/components/sections/services/services-grid";
import { PricingTable } from "@/components/sections/services/pricing-table";
import { CtaBand } from "@/components/sections/home/cta-band";
import { primaryCta } from "@/data/site";

export const metadata: Metadata = {
  title: "Hizmetler",
  description:
    "Turistik vizeden oturum iznine sekiz hizmet; şeffaf başlangıç ücreti, yazılı yol haritası ve süreç boyunca tek muhatap. Sağlam Global vize ve yurt dışı eğitim danışmanlığı.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Hizmetler"
        title={
          <>
            Her başvuru <span className="accent-italic">ayrı</span> bir dosya, ayrı bir uzmanlık.
          </>
        }
        description="Turistik vizeden oturum iznine sekiz ayrı hizmet; her biri için önceden açıklanan şeffaf bir ücret ve süreç boyunca tek bir muhatap. Dosyanız, başvurduğunuz konsolosluğun beklediği dilde ve eksiksiz hazırlanır."
        crumbs={[{ label: "Hizmetler" }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button href={primaryCta.href} size="lg" arrow>
            {primaryCta.label}
          </Button>
          <Button href="#fiyatlandirma" variant="ghost-inverse" size="lg" className="link-underline px-2">
            Fiyat tablosuna gidin
          </Button>
        </div>
      </PageHero>

      <ServicesGrid />
      <PricingTable />
      <CtaBand />
    </>
  );
}
