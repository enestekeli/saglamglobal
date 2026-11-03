import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MeridianGlobe } from "@/components/brand/meridian-globe";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  description: "Aradığınız sayfa taşınmış, adı değişmiş ya da hiç var olmamış olabilir.",
  robots: { index: false, follow: true },
};

const shortcuts = [
  { label: "Hizmetler", href: "/hizmetler" },
  { label: "Ülkeler", href: "/ulkeler" },
  { label: "Rehber", href: "/rehber" },
  { label: "Ön değerlendirme", href: "/on-degerlendirme" },
];

export default function NotFound() {
  return (
    <section className="surface-ink grain relative flex min-h-svh items-center overflow-hidden text-ivory">
      {/* Soluk küre dekoru */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 items-center justify-end opacity-40 lg:flex"
      >
        <MeridianGlobe className="w-[680px] max-w-none translate-x-[22%]" />
      </div>

      <div className="container-x relative z-10 pb-20 pt-32 lg:pt-40">
        <div className="max-w-2xl">
          <span className="eyebrow-inverse animate-fade-up">
            <span className="h-px w-6 bg-gold-2" aria-hidden />
            404
          </span>

          <h1 className="text-display-xl animate-fade-up delay-1 mt-6">
            Bu rota <span className="accent-italic">haritada</span> yok.
          </h1>

          <p className="animate-fade-up delay-2 mt-7 max-w-[46ch] text-lg leading-relaxed text-ivory/70">
            Aradığınız sayfa taşınmış, adı değişmiş ya da hiç var olmamış olabilir. Ana sayfadan
            yeniden yola çıkabilir ya da bize yazabilirsiniz; rotayı birlikte buluruz.
          </p>

          <div className="animate-fade-up delay-3 mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/" size="lg" arrow>
              Ana sayfaya dön
            </Button>
            <Button href="/iletisim" variant="ghost-inverse" size="lg">
              Bize yazın
            </Button>
          </div>

          <nav
            aria-label="Sık ziyaret edilen sayfalar"
            className="animate-fade-up delay-5 mt-16 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line-inverse pt-7 text-[0.8125rem] text-ivory/50"
          >
            <span className="uppercase tracking-[0.16em]">Sık ziyaret edilenler</span>
            {shortcuts.map((s) => (
              <Link key={s.href} href={s.href} className="link-underline text-ivory/80 transition-colors hover:text-ivory">
                {s.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
