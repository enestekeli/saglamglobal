"use client";

import { useActionState, useEffect, useId, type ComponentProps, type ReactNode } from "react";
import Link from "next/link";
import { Check, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { submitContact, type ContactState } from "@/lib/actions";
import { cn } from "@/lib/utils";

const initialState: ContactState = { ok: false };

const SLOTS = ["Sabah 09–12", "Öğle 12–15", "Akşam 15–19"];

/** Hata sonrası odak sırası: formdaki görsel sıra ile aynı. */
const FOCUS_ORDER = ["name", "email", "phone", "subject", "country", "slot", "message", "kvkk"];

const inputCls =
  "w-full rounded-none border-0 border-b border-line-strong bg-transparent py-3 text-base text-ink placeholder:text-muted-2 transition-colors duration-300 focus:border-gold focus:outline-none focus:ring-0 aria-invalid:border-danger";
const labelCls =
  "text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-muted transition-colors duration-300 group-focus-within/field:text-gold-3";

export function ContactForm({
  subjects,
  countries,
  whatsappHref,
}: {
  subjects: string[];
  countries: string[];
  whatsappHref: string;
}) {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const uid = useId();
  const errors = state.errors ?? {};
  const values = state.values ?? {};
  const id = (name: string) => `${uid}-${name}`;

  // Hatalı gönderimde odağı ilk hatalı alana taşı; ekran okuyucu etiketi ve hatayı birlikte duyar.
  useEffect(() => {
    if (!state.errors) return;
    const first = FOCUS_ORDER.find((name) => state.errors?.[name]);
    if (first) document.getElementById(`${uid}-${first}`)?.focus();
  }, [state.errors, uid]);

  if (state.ok) {
    return <SuccessCard whatsappHref={whatsappHref} />;
  }

  const a11y = (name: string) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id(name)}-error` : undefined,
  });

  return (
    <form action={formAction} noValidate className="relative">
      {/* Bal küpü: insanlar görmez, botlar doldurur */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-0 size-px overflow-hidden">
        <label htmlFor={id("website")}>Web sitesi</label>
        <input id={id("website")} type="text" name="website" tabIndex={-1} aria-hidden="true" autoComplete="off" defaultValue="" />
      </div>

      <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
        <Field id={id("name")} label="Ad Soyad" required error={errors.name}>
          <input
            id={id("name")}
            name="name"
            type="text"
            autoComplete="name"
            required
            defaultValue={values.name}
            placeholder="Adınız ve soyadınız"
            className={inputCls}
            {...a11y("name")}
          />
        </Field>

        <Field id={id("email")} label="E-posta" required error={errors.email}>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            defaultValue={values.email}
            placeholder="ornek@eposta.com"
            className={inputCls}
            {...a11y("email")}
          />
        </Field>

        <Field id={id("phone")} label="Telefon" required error={errors.phone}>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required
            defaultValue={values.phone}
            placeholder="+90 5xx xxx xx xx"
            className={inputCls}
            {...a11y("phone")}
          />
        </Field>

        <Field id={id("subject")} label="Konu" required error={errors.subject}>
          <Select id={id("subject")} name="subject" defaultValue={values.subject} required {...a11y("subject")}>
            <option value="">Seçiniz</option>
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
            <option value="Diğer">Diğer</option>
          </Select>
        </Field>

        <Field id={id("country")} label="Hedef ülke" required error={errors.country}>
          <Select id={id("country")} name="country" defaultValue={values.country} required {...a11y("country")}>
            <option value="">Seçiniz</option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
            <option value="Henüz karar vermedim">Henüz karar vermedim</option>
          </Select>
        </Field>

        <Field id={id("slot")} label="Tercih edilen görüşme saati" error={errors.slot}>
          <Select id={id("slot")} name="slot" defaultValue={values.slot} {...a11y("slot")}>
            <option value="">Fark etmez</option>
            {SLOTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
        </Field>

        <Field id={id("message")} label="Mesaj" required error={errors.message} className="sm:col-span-2">
          <textarea
            id={id("message")}
            name="message"
            rows={5}
            required
            defaultValue={values.message}
            placeholder="Seyahat ya da eğitim planınızı, varsa önceki başvurularınızı kısaca anlatın."
            className={cn(inputCls, "min-h-32 resize-y leading-relaxed")}
            {...a11y("message")}
          />
        </Field>

        <div className="sm:col-span-2">
          <label htmlFor={id("kvkk")} className="flex cursor-pointer items-start gap-3">
            <input
              id={id("kvkk")}
              name="kvkk"
              type="checkbox"
              required
              defaultChecked={values.kvkk === "on"}
              className="peer sr-only"
              {...a11y("kvkk")}
            />
            <span
              aria-hidden
              className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-sm border border-line-strong transition-all duration-300 peer-checked:border-ink peer-checked:bg-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold"
            >
              <Check className="size-3.5 text-ivory" strokeWidth={2.5} />
            </span>
            <span className="text-sm leading-relaxed text-muted">
              <Link href="/kvkk" className="link-underline text-ink hover:text-gold-3">
                KVKK aydınlatma metnini
              </Link>{" "}
              okudum; iletişim bilgilerimin bu talebi yanıtlamak için işlenmesini kabul ediyorum.
            </span>
          </label>
          {errors.kvkk && (
            <p id={`${id("kvkk")}-error`} className="mt-2 text-xs text-danger">
              {errors.kvkk}
            </p>
          )}
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" arrow disabled={pending} aria-busy={pending}>
          {pending ? "Gönderiliyor…" : "Mesajı gönder"}
        </Button>
        <p className="text-[0.8125rem] leading-relaxed text-muted sm:max-w-[30ch] sm:text-right" aria-live="polite">
          {state.message && !state.ok ? (
            <span className="text-danger">{state.message}</span>
          ) : (
            <>Bilgileriniz yalnızca bu talebi yanıtlamak için kullanılır; üçüncü taraflarla paylaşılmaz.</>
          )}
        </p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  required = false,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("group/field flex flex-col", className)}>
      <label htmlFor={id} className={cn(labelCls, error && "text-danger")}>
        {label}
        {required && (
          <span className="ml-1 text-gold-3" aria-hidden>
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

function Select({
  className,
  children,
  ...rest
}: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select {...rest} className={cn(inputCls, "cursor-pointer appearance-none pr-8", className)}>
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 text-muted"
        strokeWidth={1.5}
        aria-hidden
      />
    </div>
  );
}

function SuccessCard({ whatsappHref }: { whatsappHref: string }) {
  return (
    <div role="status" aria-live="polite" className="grain relative overflow-hidden rounded-xl bg-ink p-8 text-ivory lg:p-10">
      <div className="relative z-10">
        <span className="flex size-14 items-center justify-center rounded-full bg-gold text-ink">
          <Check className="size-6" strokeWidth={2} aria-hidden />
        </span>
        <h3 className="text-display-md mt-8 text-ivory">Mesajınız ulaştı.</h3>
        <p className="mt-4 max-w-[46ch] text-[1.0625rem] leading-relaxed text-ivory/70">
          Mesai saatlerinde 15 dakika içinde dönüyoruz. Acele ediyorsanız WhatsApp hattımız açık; aynı ekip yanıtlar.
        </p>
        <div className="mt-8">
          <Button href={whatsappHref} variant="outline-inverse" size="lg" target="_blank" rel="noopener">
            WhatsApp ile yazın
          </Button>
        </div>
      </div>
    </div>
  );
}
