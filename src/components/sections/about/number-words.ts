/**
 * Küçük sayıları Türkçe yazıya çevirir (1–20); aralık dışında rakam döner.
 * Hakkımızda bölümlerinde ekip/yıl sayılarını veriden türetmek için.
 */
const ONES = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"];

export function numberWord(n: number): string {
  if (!Number.isInteger(n) || n < 1 || n > 20) return String(n);
  if (n < 10) return ONES[n];
  if (n === 10) return "on";
  if (n === 20) return "yirmi";
  return `on ${ONES[n - 10]}`;
}

/** İlk harfi büyük (Türkçe: i → İ). */
export function numberWordCapital(n: number): string {
  const w = numberWord(n);
  return w.charAt(0).toLocaleUpperCase("tr-TR") + w.slice(1);
}
