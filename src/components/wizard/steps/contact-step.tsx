"use client";

import { useId, type ComponentProps } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ContactValue {
  name: string;
  phone: string;
  email: string;
  kvkk: boolean;
}

export type ContactField = keyof ContactValue;

function TextField({
  id,
  label,
  invalid,
  className,
  ...rest
}: { id: string; label: string; invalid?: boolean; className?: string } & Omit<ComponentProps<"input">, "id" | "className">) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[0.75rem] font-medium uppercase tracking-[0.16em] text-ink">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={invalid || undefined}
        className={cn(
          "mt-2.5 h-12 w-full rounded-md border bg-ivory/60 px-4 text-[1rem] text-ink placeholder:text-muted-2",
          "transition-colors duration-300 focus:border-ink focus:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40",
          invalid ? "border-danger" : "border-line hover:border-line-strong",
        )}
        {...rest}
      />
    </div>
  );
}

export function ContactStep({
  value,
  onChange,
  invalidField,
}: {
  value: ContactValue;
  onChange: (patch: Partial<ContactValue>) => void;
  invalidField: ContactField | null;
}) {
  const base = useId();
  const ids = {
    name: `${base}-name`,
    phone: `${base}-phone`,
    email: `${base}-email`,
    kvkk: `${base}-kvkk`,
  };

  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField
          id={ids.name}
          label="Ad Soyad"
          className="sm:col-span-2"
          autoComplete="name"
          placeholder="Adınız ve soyadınız"
          value={value.name}
          invalid={invalidField === "name"}
          onChange={(e) => onChange({ name: e.target.value })}
        />
        <TextField
          id={ids.phone}
          label="Telefon"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+90 5xx xxx xx xx"
          value={value.phone}
          invalid={invalidField === "phone"}
          onChange={(e) => onChange({ phone: e.target.value })}
        />
        <TextField
          id={ids.email}
          label="E-posta"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="ornek@eposta.com"
          value={value.email}
          invalid={invalidField === "email"}
          onChange={(e) => onChange({ email: e.target.value })}
        />
      </div>

      {/* KVKK onayı */}
      <label
        htmlFor={ids.kvkk}
        className={cn(
          "mt-8 flex cursor-pointer items-start gap-3.5 rounded-lg border p-4 transition-colors duration-300",
          invalidField === "kvkk" ? "border-danger" : "border-line hover:border-line-strong",
        )}
      >
        <span className="relative mt-0.5 flex size-5 shrink-0 items-center justify-center">
          <input
            id={ids.kvkk}
            type="checkbox"
            checked={value.kvkk}
            aria-invalid={invalidField === "kvkk" || undefined}
            onChange={(e) => onChange({ kvkk: e.target.checked })}
            className="peer size-5 cursor-pointer appearance-none rounded-sm border border-line-strong bg-paper transition-colors duration-300 checked:border-ink checked:bg-ink"
          />
          <Check
            className="pointer-events-none absolute size-3.5 text-ivory opacity-0 transition-opacity duration-200 peer-checked:opacity-100"
            strokeWidth={2.5}
            aria-hidden
          />
        </span>
        <span className="text-[0.9375rem] leading-relaxed text-muted">
          <Link href="/kvkk" className="link-underline font-medium text-ink" onClick={(e) => e.stopPropagation()}>
            KVKK aydınlatma metnini
          </Link>{" "}
          okudum; kişisel verilerimin ön değerlendirme ve iletişim amacıyla işlenmesini kabul ediyorum.
        </span>
      </label>

      <p className="mt-5 text-[0.8125rem] leading-relaxed text-muted-2">
        Bilgileriniz yalnızca size atanan danışmanla paylaşılır; pazarlama listesine eklenmez.
      </p>
    </div>
  );
}
