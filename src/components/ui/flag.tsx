import { cn } from "@/lib/utils";

/**
 * SVG ülke bayrağı (flag-icons). Emoji bayraklar Windows'ta harf olarak
 * düştüğü için her yerde bu bileşen kullanılır. `code`: ISO 3166-1 alpha-2.
 * Boyut, font-size ile ölçeklenir (1em yükseklik, 4:3 oran).
 */
export function Flag({ code, className }: { code: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "fi inline-block shrink-0 rounded-[2px] align-[-0.1em] shadow-[0_0_0_1px_rgba(11,15,26,0.12)]",
        `fi-${code.toLowerCase()}`,
        className,
      )}
    />
  );
}
