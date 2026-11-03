import { Hero } from "@/components/sections/home/hero";
import { PartnersSection } from "@/components/sections/home/partners-section";
import { ServicesSection } from "@/components/sections/home/services-section";
import { ProcessSection } from "@/components/sections/home/process-section";
import { CountriesSection } from "@/components/sections/home/countries-section";
import { StatsSection } from "@/components/sections/home/stats-section";
import { TestimonialsSection } from "@/components/sections/home/testimonials-section";
import { TeamSection } from "@/components/sections/home/team-section";
import { FaqSection } from "@/components/sections/home/faq-section";
import { CtaBand } from "@/components/sections/home/cta-band";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PartnersSection />
      <ServicesSection />
      <ProcessSection />
      <CountriesSection />
      <StatsSection />
      <TestimonialsSection />
      <TeamSection />
      <FaqSection />
      <CtaBand />
    </>
  );
}
