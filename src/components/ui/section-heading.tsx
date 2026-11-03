import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/**
 * Editoryal bölüm başlığı: eyebrow + büyük serif başlık + opsiyonel açıklama.
 * `inverse` koyu zeminlerde kullanılır.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  inverse = false,
  size = "lg",
  className,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  inverse?: boolean;
  size?: "lg" | "md";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <span className={inverse ? "eyebrow-inverse" : "eyebrow"}>
          <span className={cn("h-px w-6", inverse ? "bg-gold-2" : "bg-gold-3")} aria-hidden />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          size === "lg" ? "text-display-lg" : "text-display-md",
          "max-w-[18ch]",
          inverse ? "text-ivory" : "text-ink",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "max-w-[58ch] text-[1.0625rem] leading-relaxed",
            inverse ? "text-ivory/70" : "text-muted",
          )}
        >
          {description}
        </p>
      )}
      {children}
    </div>
  );
}
