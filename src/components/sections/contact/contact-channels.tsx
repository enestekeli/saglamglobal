import { Clock, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/data/site";

type Channel = {
  Icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

const channels: Channel[] = [
  { Icon: Phone, label: "Telefon", value: site.phone, href: site.phoneHref },
  { Icon: MessageCircle, label: "WhatsApp", value: site.whatsapp, href: site.whatsappHref, external: true },
  { Icon: Mail, label: "E-posta", value: site.email, href: `mailto:${site.email}` },
  {
    Icon: MapPin,
    label: "Adres",
    value: `${site.address.line1}, ${site.address.line2}`,
    href: site.address.mapsHref,
    external: true,
  },
  { Icon: Clock, label: "Çalışma saatleri", value: site.hours },
];

const remoteSteps = [
  "Görüşmeler online: telefon ya da görüntülü, size uyan saatte.",
  "Belgeler şifreli portal üzerinden paylaşılır; e-postayla evrak dolaşmaz.",
  "Konsolosluğa yalnızca biyometri için gidersiniz; randevuyu biz alırız.",
];

/** İletişim kanalları listesi + uzaktan çalışma kartı (sol kolon). */
export function ContactChannels() {
  return (
    <Reveal>
      <span className="eyebrow">
        <span className="h-px w-6 bg-gold-3" aria-hidden />
        Kanallar
      </span>
      <h2 className="text-display-md mt-4">Doğrudan ulaşın.</h2>
      <p className="mt-3 max-w-[40ch] text-[0.9375rem] leading-relaxed text-muted">
        Formu doldurmak istemiyorsanız aşağıdaki kanalların her biri aynı ekibe çıkar.
      </p>

      <ul className="mt-8">
        {channels.map(({ Icon, label, value, href, external }, i) => (
          <li
            key={label}
            className={i === channels.length - 1 ? "flex gap-5 border-y border-line py-5" : "flex gap-5 border-t border-line py-5"}
          >
            <Icon className="mt-1 size-5 shrink-0 text-gold-3" strokeWidth={1.5} aria-hidden />
            <div className="min-w-0">
              <span className="block text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-muted">{label}</span>
              {href ? (
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener" : undefined}
                  className="link-underline mt-1.5 inline-block break-words text-[1.0625rem] text-ink transition-colors duration-300 hover:text-gold-3"
                >
                  {value}
                </a>
              ) : (
                <span className="mt-1.5 block text-[1.0625rem] text-ink">{value}</span>
              )}
            </div>
          </li>
        ))}
      </ul>

      <div className="surface-ink grain relative mt-10 overflow-hidden rounded-xl p-8 text-ivory">
        <div className="relative z-10">
          <span className="eyebrow-inverse">
            <span className="h-px w-6 bg-gold-2" aria-hidden />
            Uzaktan çalışma
          </span>
          <h3 className="text-display-sm mt-4 text-ivory">Ofise gelmeden de başlayabilirsiniz.</h3>
          <ul className="mt-6 flex flex-col gap-4">
            {remoteSteps.map((step) => (
              <li key={step} className="flex gap-4 text-[0.9375rem] leading-relaxed text-ivory/70">
                <span aria-hidden className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-gold-2" />
                {step}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}
