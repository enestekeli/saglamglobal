import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { team } from "@/data/content";
import { numberWord, numberWordCapital } from "./number-words";

/** Ekip: fotoğraf yerine altın çerçeveli baş harf; çizgiyle ayrılmış geniş satırlar. */
export function TeamGrid() {
  return (
    <section className="bg-ivory py-24 lg:py-32" aria-labelledby="team-title">
      <div className="container-x">
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Ekip"
            title={
              <span id="team-title">
                {numberWordCapital(team.length)} uzman, tek standart.
              </span>
            }
            description={`Her dosyada iki göz. Alanına göre uzmanlaşmış ${numberWord(team.length)} danışman; biri dosyayı kurar, diğeri teslimden önce denetler.`}
          />
          <p className="shrink-0 text-[0.75rem] font-medium uppercase tracking-[0.16em] text-muted">
            {team.reduce((sum, m) => sum + m.years, 0)} yıl toplam deneyim
          </p>
        </Reveal>

        <RevealGroup as="ul" className="mt-14 grid border-b border-line lg:grid-cols-2 lg:gap-x-16" stagger={0.1}>
          {team.map((m) => (
            <RevealItem key={m.name} as="li" className="border-t border-line py-10 lg:py-12">
              <article className="flex items-start gap-5 sm:gap-7">
                <span
                  aria-hidden
                  className="flex size-20 shrink-0 items-center justify-center rounded-full border border-gold-3 font-display text-2xl font-light text-gold-3"
                >
                  {m.initials}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="text-display-sm">{m.name}</h3>
                    <span className="text-[0.75rem] font-medium uppercase tracking-[0.16em] text-muted">
                      {m.years} yıl deneyim
                    </span>
                  </div>
                  <p className="mt-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-gold-3">{m.role}</p>

                  <p className="mt-5 text-[0.9375rem] font-medium leading-snug text-ink">{m.focus}</p>
                  <p className="mt-3 max-w-[50ch] text-[0.9375rem] leading-relaxed text-muted">{m.bio}</p>

                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${m.name} dilleri`}>
                    {m.languages.map((lang) => (
                      <li
                        key={lang}
                        className="rounded-full border border-line px-3 py-1 text-[0.75rem] font-medium tracking-[0.04em] text-ink/80"
                      >
                        {lang}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
