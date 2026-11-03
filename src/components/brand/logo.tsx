import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

/** Sağlam Global markası: küre üzerinde üç meridyen çizgisi. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={cn("size-9", className)}
      aria-hidden
    >
      <circle cx="20" cy="20" r="18.5" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="20" cy="20" rx="8" ry="18.5" stroke="currentColor" strokeWidth="1" opacity="0.85" />
      <ellipse cx="20" cy="20" rx="14.5" ry="18.5" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
      <line x1="1.5" y1="20" x2="38.5" y2="20" stroke="currentColor" strokeWidth="1" opacity="0.7" />
      <circle cx="27" cy="12" r="2" fill="var(--gold)" />
    </svg>
  );
}

export function Logo({
  inverse = false,
  className,
  withText = true,
}: {
  inverse?: boolean;
  className?: string;
  withText?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — ana sayfa`}
      className={cn(
        "group inline-flex items-center gap-3 transition-colors duration-300",
        inverse ? "text-ivory" : "text-ink",
        className,
      )}
    >
      <LogoMark className="transition-transform duration-700 ease-out-expo group-hover:rotate-[15deg]" />
      {withText && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.25rem] font-medium tracking-[-0.01em] whitespace-nowrap">
            {site.name}
          </span>
          <span
            className={cn(
              "mt-1 text-[0.5625rem] font-semibold uppercase tracking-[0.26em]",
              inverse ? "text-gold-2" : "text-gold-3",
            )}
          >
            Vize · Eğitim
          </span>
        </span>
      )}
    </Link>
  );
}
