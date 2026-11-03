import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { primaryCta, site } from "@/data/site";

/** Makale kenar çubuğu: ücretsiz ön değerlendirme çağrısı + WhatsApp bağlantısı. */
export function HelpCard() {
  return (
    <div className="rounded-xl border border-line bg-paper p-7">
      <span className="eyebrow">
        <span className="h-px w-6 bg-gold-3" aria-hidden />
        Ücretsiz · Taahhütsüz
      </span>
      <h2 className="mt-4 font-display text-2xl leading-tight text-ink">Bu konuda yardım</h2>
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
        Dosyanızı dört dakikalık ön değerlendirmeyle bize anlatın; aynı gün yazılı yol haritası,
        belge listesi ve net fiyat teklifi gönderelim.
      </p>

      <Button href={primaryCta.href} arrow className="mt-6 w-full">
        {primaryCta.label}
      </Button>

      <a
        href={site.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex items-center justify-center gap-2 text-[0.875rem] font-medium text-ink transition-colors duration-300 hover:text-gold-3"
      >
        <MessageCircle className="size-4" strokeWidth={1.5} aria-hidden />
        <span className="link-underline">WhatsApp&apos;tan yazın</span>
        <span className="sr-only">(yeni sekmede açılır)</span>
      </a>

      <p className="mt-6 border-t border-line pt-4 text-[0.75rem] leading-relaxed text-muted-2">
        {site.responsePromise}. {site.hours}.
      </p>
    </div>
  );
}
