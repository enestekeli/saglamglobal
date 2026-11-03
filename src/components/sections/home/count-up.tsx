"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

const trNumber = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 });
const defaultFormatter = (n: number) => trNumber.format(n);

export interface CountUpProps {
  /** Hedef değer */
  value: number;
  /** Örn. "%" */
  prefix?: string;
  /** Örn. "+" */
  suffix?: string;
  /** Saniye cinsinden sayım süresi */
  duration?: number;
  className?: string;
  /** Varsayılan: tr-TR Intl (12.400) */
  formatter?: (n: number) => string;
}

/**
 * Görünüm alanına girince 0'dan hedef değere sayan rakam.
 *
 * Sunucu ilk render'ında hedef değeri yazar (hidrasyon farkı olmaz);
 * görünür olunca **bir kez** 0'dan sayar. Ara kareler React state'e değil,
 * `useTransform` + `motion.span` ile doğrudan DOM'a yazılır; yani sayım
 * sırasında yeniden render tetiklenmez. Sayım başladıktan sonra `value`
 * değişirse yeniden sayılmaz; yeni değere doğrudan atlanır (`jump`).
 * Ekran okuyucular için nihai değer ayrıca sr-only olarak verilir,
 * animasyonlu metin aria-hidden'dır. prefers-reduced-motion açıksa sayım yapılmaz.
 */
export function CountUp({
  value,
  prefix = "",
  suffix = "",
  duration = 1.6,
  className,
  formatter = defaultFormatter,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const progress = useMotionValue(value);
  const text = useTransform(progress, (v) => `${prefix}${formatter(Math.round(v))}${suffix}`);

  /** Sayım efektinin bağımlılığı olmadan en güncel hedefi okumak için. */
  const targetRef = useRef(value);

  // `value` sonradan değişirse yeniden saymak yerine doğrudan yeni değere atla.
  // (jump, süren bir animasyon varsa onu da durdurur.)
  useEffect(() => {
    if (targetRef.current === value) return;
    targetRef.current = value;
    progress.jump(value);
  }, [value, progress]);

  // Görünür olunca bir kez 0'dan hedefe say. `value` kasıtlı olarak bağımlılık
  // değil; değişimi yukarıdaki efekt ele alır.
  useEffect(() => {
    if (!inView || reduceMotion) return;
    progress.set(0);
    const controls = animate(progress, targetRef.current, {
      duration,
      ease: [0.16, 1, 0.3, 1],
    });
    return () => controls.stop();
  }, [inView, reduceMotion, duration, progress]);

  const finalText = `${prefix}${formatter(value)}${suffix}`;

  return (
    <span ref={ref} className={cn("inline-block tabular-nums", className)}>
      <motion.span aria-hidden>{text}</motion.span>
      <span className="sr-only">{finalText}</span>
    </span>
  );
}
