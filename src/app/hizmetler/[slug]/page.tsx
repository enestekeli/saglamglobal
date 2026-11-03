import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { ServicePriceCard } from "@/components/sections/services/service-price-card";
import { ServiceOverview } from "@/components/sections/services/service-overview";
import { ServiceSteps } from "@/components/sections/services/service-steps";
import { ServiceFaq } from "@/components/sections/services/service-faq";
import { ServiceCountries } from "@/components/sections/services/service-countries";
import { OtherServices } from "@/components/sections/services/other-services";
import { CtaBand } from "@/components/sections/home/cta-band";
import { getService, services } from "@/data/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) {
    return { title: "Hizmet bulunamadı" };
  }
  return {
    title: service.name,
    description: service.promise,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <PageHero
        eyebrow={service.short}
        title={service.name}
        description={service.promise}
        crumbs={[{ label: "Hizmetler", href: "/hizmetler" }, { label: service.name }]}
        aside={<ServicePriceCard service={service} />}
      />

      <ServiceOverview service={service} />
      <ServiceSteps service={service} />
      <ServiceFaq service={service} />
      <ServiceCountries service={service} />
      <OtherServices current={service} />
      <CtaBand />
    </>
  );
}
