import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/sections/home/cta-band";
import { Manifesto } from "@/components/sections/about/manifesto";
import { StoryTimeline } from "@/components/sections/about/story-timeline";
import { TeamGrid } from "@/components/sections/about/team-grid";
import { Methodology } from "@/components/sections/about/methodology";
import { Accreditations } from "@/components/sections/about/accreditations";
import { HeroFacts } from "@/components/sections/about/hero-facts";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "2011'den beri vize ve yurt dışı eğitim danışmanlığı. Garanti vermeyiz; şeffaflık, titizlik ve yazılı taahhütle dosyanızın en güçlü hâlini hazırlarız. Ekibimiz, hikâyemiz ve onay oranı metodolojimiz.",
};

export default function HakkimizdaPage() {
  return (
    <>
      <PageHero
        eyebrow="Hakkımızda"
        title={
          <>
            Garanti <span className="accent-italic">vermeyiz</span>; yöntem veririz.
          </>
        }
        description={`${site.founded}'den beri vize ve yurt dışı eğitim başvurularını yönetiyoruz. Vize kararı konsolosluğundur; biz dosyanın en güçlü hâlini hazırlar, her adımı yazılı olarak taahhüt ederiz.`}
        crumbs={[{ label: "Hakkımızda" }]}
        aside={<HeroFacts />}
      />
      <Manifesto />
      <StoryTimeline />
      <TeamGrid />
      <Methodology />
      <Accreditations />
      <CtaBand />
    </>
  );
}
