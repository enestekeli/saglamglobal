"use server";

/**
 * İletişim formu sunucu eylemi.
 *
 * TODO (e-posta entegrasyonu): Başarılı gönderimde kaydı Resend ya da SMTP
 * (nodemailer) ile info@ adresine iletmek için buraya bir `sendContactMail(record)`
 * çağrısı eklenecek. Şimdilik kayıt yalnızca sunucu günlüğüne yazılır.
 */

export type ContactState = {
  ok: boolean;
  message?: string;
  errors?: Record<string, string>;
  /** Hatalı gönderimde alanların son değerleri; form sıfırlanınca geri yazılır. */
  values?: Record<string, string>;
};

const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RE_PHONE = /^\+?\d{10,15}$/;

const FIELDS = ["name", "email", "phone", "subject", "country", "slot", "message"] as const;
type FieldName = (typeof FIELDS)[number];

function read(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Bal küpü: insanlar bu alanı görmez, botlar doldurur. Sessizce "başarılı" dön.
  if (read(formData, "website")) return { ok: true };

  const values = Object.fromEntries(FIELDS.map((f) => [f, read(formData, f)])) as Record<FieldName, string>;
  const kvkk = formData.get("kvkk") === "on";
  const errors: Record<string, string> = {};

  if (values.name.length < 2) errors.name = "Lütfen adınızı ve soyadınızı yazın.";

  if (!values.email) errors.email = "E-posta adresi gerekli.";
  else if (!RE_EMAIL.test(values.email)) errors.email = "Geçerli bir e-posta adresi girin.";

  const phoneDigits = values.phone.replace(/[\s().-]/g, "");
  if (!values.phone) errors.phone = "Telefon numarası gerekli.";
  else if (!RE_PHONE.test(phoneDigits)) errors.phone = "Geçerli bir telefon numarası girin (örn. +90 5xx xxx xx xx).";

  if (!values.subject) errors.subject = "Lütfen bir konu seçin.";
  if (!values.country) errors.country = "Lütfen hedef ülkeyi seçin.";

  if (values.message.length < 10) errors.message = "Mesajınız en az 10 karakter olmalı.";
  else if (values.message.length > 3000) errors.message = "Mesaj 3000 karakteri aşamaz.";

  if (!kvkk) errors.kvkk = "Devam etmek için KVKK aydınlatma metnini onaylamanız gerekir.";

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      message: "Lütfen işaretli alanları kontrol edin.",
      errors,
      values: { ...values, kvkk: kvkk ? "on" : "" },
    };
  }

  const record = {
    ...values,
    phone: phoneDigits,
    kvkk,
    receivedAt: new Date().toISOString(),
  };
  console.log("[iletisim] Yeni mesaj:", JSON.stringify(record));

  return { ok: true };
}
