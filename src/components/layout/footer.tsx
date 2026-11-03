import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { InstagramIcon, LinkedinIcon, YoutubeIcon } from "@/components/brand/social-icons";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
import { popularCountries } from "@/data/countries";
import { primaryCta, site } from "@/data/site";

export function Footer() {
  const year = site.copyrightYear;
  return (
    <footer className="surface-ink grain relative overflow-hidden text-ivory">
      {/* Büyük arka plan harfleri */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-10 left-0 right-0 select-none overflow-hidden text-center font-display whitespace-nowrap text-[12.5vw] font-light leading-none tracking-[-0.04em] text-ivory/[0.035]"
      >
        Sağlam Global
      </div>

      <div className="container-x relative z-10">
        {/* CTA satırı */}
        <div className="flex flex-col gap-8 border-b border-line-inverse py-16 md:flex-row md:items-end md:justify-between lg:py-24">
          <div className="max-w-2xl">
            <span className="eyebrow-inverse">
              <span className="h-px w-6 bg-gold-2" aria-hidden />
              Bugün başlayın
            </span>
            <h2 className="text-display-lg mt-5">
              Dört dakikalık form, <span className="accent-italic">yazılı</span> yol haritası.
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href={primaryCta.href} size="lg" arrow>
              {primaryCta.label}
            </Button>
            <Button href={site.whatsappHref} variant="outline-inverse" size="lg" target="_blank" rel="noopener">
              WhatsApp
            </Button>
          </div>
        </div>

        {/* Link kolonları */}
        <div className="grid gap-12 py-16 md:grid-cols-12 lg:py-20">
          <div className="md:col-span-4">
            <Logo inverse />
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-ivory/65">
              {site.legalName}. {site.founded}&apos;den beri vize ve yurt dışı eğitim başvurularını
              şeffaflık, titizlik ve yazılı taahhütle yönetiyoruz.
            </p>
            <div className="mt-8 flex gap-3">
              {[
                { href: site.social.instagram, Icon: InstagramIcon, label: "Instagram" },
                { href: site.social.linkedin, Icon: LinkedinIcon, label: "LinkedIn" },
                { href: site.social.youtube, Icon: YoutubeIcon, label: "YouTube" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border border-line-inverse-strong text-ivory/80 transition-all duration-300 hover:border-gold-2 hover:text-gold-2"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Hizmetler" className="md:col-span-3">
            {services.map((s) => (
              <FooterLink key={s.slug} href={`/hizmetler/${s.slug}`}>
                {s.name}
              </FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Popüler ülkeler" className="md:col-span-2">
            {popularCountries.slice(0, 8).map((c) => (
              <FooterLink key={c.slug} href={`/ulkeler/${c.slug}`}>
                {c.name}
              </FooterLink>
            ))}
            <FooterLink href="/ulkeler">Tüm ülkeler →</FooterLink>
          </FooterCol>

          <FooterCol title="İletişim" className="md:col-span-3">
            <a href={site.phoneHref} className="link-underline text-ivory/80 hover:text-ivory">
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="link-underline text-ivory/80 hover:text-ivory">
              {site.email}
            </a>
            <a
              href={site.address.mapsHref}
              target="_blank"
              rel="noopener"
              className="text-ivory/65 hover:text-ivory"
            >
              {site.address.line1}
              <br />
              {site.address.line2}
            </a>
            <p className="pt-2 text-[0.8125rem] text-ivory/50">{site.hours}</p>
          </FooterCol>
        </div>

        {/* Alt bar */}
        <div className="flex flex-col gap-4 border-t border-line-inverse py-8 text-[0.8125rem] text-ivory/50 md:flex-row md:items-center md:justify-between">
          <p>© {year} {site.legalName}. Tüm hakları saklıdır.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/kvkk" className="hover:text-ivory">KVKK Aydınlatma</Link>
            <Link href="/gizlilik" className="hover:text-ivory">Gizlilik</Link>
            <Link href="/cerez-politikasi" className="hover:text-ivory">Çerez Politikası</Link>
            <Link href="/sozlesme" className="hover:text-ivory">Hizmet Sözleşmesi</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <h3 className="eyebrow-inverse font-sans">{title}</h3>
      <ul className="mt-6 flex flex-col gap-3 text-[0.9375rem]">
        {Array.isArray(children)
          ? children.map((child, i) => <li key={i}>{child}</li>)
          : <li>{children}</li>}
      </ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1 text-ivory/80 transition-colors hover:text-ivory"
    >
      {children}
      <ArrowUpRight
        className="size-3 opacity-0 transition-all duration-300 group-hover:opacity-100"
        strokeWidth={1.5}
        aria-hidden
      />
    </Link>
  );
}
