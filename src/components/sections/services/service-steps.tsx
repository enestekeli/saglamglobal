import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import type { Service } from "@/data/types";
import { indexLabel } from "./price";

/** Hizmet detayı — "Nasıl ilerliyoruz" adımları, dört kolon, çizgiyle ayrılmış. */
export function ServiceSteps({ service }: { service: Service }) {
  return (
    <section className="surface-paper relative py-24 lg:py-32">
      <div aria-hidden className="hairline-ink absolute inset-x-0 top-0" />
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Süreç"
            title={
              <>
                Nasıl <span className="accent-italic">ilerliyoruz</span>
              </>
            }
            description="Dört adım, tek muhatap. Her aşamada neyin, ne zaman ve kim tarafından yapılacağı yazılı olarak elinizde olur."
          />
        </Reveal>

        <RevealGroup
          as="ol"
          className="mt-14 grid divide-y divide-line border-y border-line lg:mt-20 lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:border-b-0"
          stagger={0.08}
        >
          {service.steps.map((step, i) => (
            <RevealItem
              as="li"
              key={step.title}
              className="py-8 lg:px-8 lg:py-12 lg:first:pl-0 lg:last:pr-0"
            >
              <span className="index-num text-3xl tabular-nums">{indexLabel(i)}</span>
              <h3 className="text-display-sm mt-6 text-ink">{step.title}</h3>
              <p className="mt-3 max-w-[32ch] text-[0.9375rem] leading-relaxed text-muted">{step.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
