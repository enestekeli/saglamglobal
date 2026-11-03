import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/**
 * Sonsuz kayan şerit. İçerik otomatik olarak iki kez render edilir.
 * Hover'da durur; prefers-reduced-motion'da sabit kalır.
 */
export function Marquee({
  children,
  className,
  trackClassName,
  reverse = false,
  speed = "normal",
}: {
  children: ReactNode;
  className?: string;
  trackClassName?: string;
  reverse?: boolean;
  speed?: "slow" | "normal" | "fast";
}) {
  const duration = speed === "slow" ? "80s" : speed === "fast" ? "28s" : "48s";
  return (
    <div className={cn("overflow-hidden mask-fade-x", className)}>
      <div
        className={cn("marquee-track", trackClassName)}
        style={{
          animationDuration: duration,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
