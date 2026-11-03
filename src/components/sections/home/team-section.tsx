import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { team } from "@/data/content";

/** Ekip bölümü: fotoğraf yerine altın çerçeveli baş harf, çizgiyle ayrılmış dört kolon. */
export function TeamSection() {
  return (
    <section className="bg-ivory py-24 lg:py-32">
      <div className="container-x">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <SectionHeading
            eyebrow="Ekip"
            title={
              <>
                İsmi ve yüzü olan <span className="accent-italic">danışmanlar</span>.
              </>
            }
            description="Dosyanızı kimin hazırladığını bilirsiniz; her görüşmede aynı danışmanla muhatap olursunuz."
          />
          <Button href="/hakkimizda" variant="outline" className="shrink-0 self-start lg:self-auto">
            Ekip ve metodoloji
          </Button>
        </Reveal>

        <RevealGroup as="ul" className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 lg:mt-20 lg:grid-cols-4">
          {team.map((member) => (
            <RevealItem key={member.name} as="li" className="group flex flex-col border-t border-line pt-6">
              <span
                aria-hidden
                className="flex size-16 items-center justify-center rounded-full border border-gold-3 font-display text-xl text-gold-3 transition-colors duration-500 ease-out-expo group-hover:bg-gold-3 group-hover:text-ivory"
              >
                {member.initials}
              </span>

              <h3 className="mt-6 font-display text-xl text-ink">{member.name}</h3>
              <p className="mt-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-gold-3">
                {member.role}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{member.focus}</p>

              <div className="mt-5 flex flex-wrap items-center gap-1.5 pt-1">
                <span className="mr-1 inline-flex items-center gap-2 text-xs font-medium text-ink">
                  <span className="size-1 rounded-full bg-gold-3" aria-hidden />
                  {member.years} yıl
                </span>
                {member.languages.map((lang) => (
                  <span key={lang} className="rounded-full bg-ivory-2 px-2.5 py-1 text-xs text-ink/80">
                    {lang}
                  </span>
                ))}
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
