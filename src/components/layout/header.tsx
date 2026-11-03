"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Phone, X, Menu } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { nav, primaryCta, site } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Tüm sayfalar koyu bir hero bandı ile başlar; header en üstte şeffaf,
 * kaydırınca koyu cam efektine döner. Mobilde tam ekran lacivert menü.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  /* Rota değişince mobil menüyü kapat (render sırasında durum uyarlama deseni). */
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out-expo",
          scrolled
            ? "bg-ink/85 backdrop-blur-xl border-b border-line-inverse"
            : "bg-transparent border-b border-transparent",
        )}
      >
        <div
          className={cn(
            "container-x flex items-center justify-between transition-all duration-500",
            scrolled ? "h-16 lg:h-[4.5rem]" : "h-20 lg:h-24",
          )}
        >
          <Logo inverse />

          <nav className="hidden items-center gap-6 whitespace-nowrap lg:flex xl:gap-8" aria-label="Ana menü">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "link-underline text-[0.875rem] font-medium tracking-[0.01em] transition-colors duration-300",
                    active ? "text-gold-2" : "text-ivory/85 hover:text-ivory",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 whitespace-nowrap text-[0.875rem] font-medium text-ivory/80 transition-colors hover:text-ivory xl:flex"
            >
              <Phone className="size-4" strokeWidth={1.5} aria-hidden />
              {site.phone}
            </a>
            <Button href={primaryCta.href} size="sm" arrow>
              {primaryCta.short}
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex size-11 items-center justify-center rounded-full border border-line-inverse-strong text-ivory lg:hidden"
            aria-label="Menüyü aç"
            aria-expanded={open}
          >
            <Menu className="size-5" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="surface-ink grain fixed inset-0 z-[60] flex flex-col lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menü"
          >
            <div className="container-x flex h-20 items-center justify-between">
              <Logo inverse />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex size-11 items-center justify-center rounded-full border border-line-inverse-strong text-ivory"
                aria-label="Menüyü kapat"
              >
                <X className="size-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="container-x mt-6 flex flex-1 flex-col" aria-label="Mobil menü">
              {nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-line-inverse"
                >
                  <Link
                    href={item.href}
                    className="flex items-baseline justify-between py-5 text-ivory"
                  >
                    <span className="font-display text-[2rem] font-light leading-none">{item.label}</span>
                    <span className="index-num text-gold-2">{String(i + 1).padStart(2, "0")}</span>
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="mt-auto flex flex-col gap-4 pb-10 pt-8"
              >
                <Button href={primaryCta.href} size="lg" arrow className="w-full">
                  {primaryCta.label}
                </Button>
                <a
                  href={site.phoneHref}
                  className="flex items-center justify-center gap-2 text-ivory/80"
                >
                  <Phone className="size-4" strokeWidth={1.5} aria-hidden />
                  {site.phone}
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
