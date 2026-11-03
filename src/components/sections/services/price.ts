import { formatTRY } from "@/lib/utils";

/** "01", "02" … biçiminde iki haneli sayı. */
export function pad2(n: number) {
  return String(n).padStart(2, "0");
}

/** Sıfır tabanlı dizi indeksinden görünen sıra numarası ("01"). */
export function indexLabel(i: number) {
  return pad2(i + 1);
}

/** Başlangıç ücreti: 0 → "Ücretsiz", aksi hâlde "₺4.500". */
export function priceLabel(priceFrom: number) {
  return priceFrom === 0 ? "Ücretsiz" : formatTRY(priceFrom);
}

/** Liste ve tabloda kullanılan "₺4.500'den" biçimi. */
export function priceFromLabel(priceFrom: number) {
  return priceFrom === 0 ? "Ücretsiz" : `${formatTRY(priceFrom)}'den`;
}
