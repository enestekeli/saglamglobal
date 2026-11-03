"use client";

import {
  EMPLOYMENT_OPTIONS,
  INCOME_OPTIONS,
  PASSPORT_OPTIONS,
  PRIOR_VISA_OPTIONS,
  REFUSAL_OPTIONS,
  type Employment,
  type Income,
  type Passport,
  type PriorVisa,
  type Refusal,
} from "@/lib/assessment";
import { ChipMultiGroup, ChipRadioGroup } from "../choice";

export interface ProfileValue {
  employment: Employment | null;
  income: Income | null;
  priorVisas: PriorVisa[];
  refusal: Refusal | null;
  passport: Passport | null;
}

export function ProfileStep({
  value,
  onChange,
}: {
  value: ProfileValue;
  onChange: (patch: Partial<ProfileValue>) => void;
}) {
  return (
    <div className="divide-y divide-line">
      <ChipRadioGroup
        className="pb-7"
        label="Meslek durumu"
        options={EMPLOYMENT_OPTIONS}
        value={value.employment}
        onChange={(employment) => onChange({ employment })}
      />
      <ChipRadioGroup
        className="py-7"
        label="Aylık net gelir"
        hint="Hane geliri değil, başvuru sahibinin geliri."
        options={INCOME_OPTIONS}
        value={value.income}
        onChange={(income) => onChange({ income })}
      />
      <ChipMultiGroup
        className="py-7"
        label="Daha önce aldığınız vizeler"
        hint="Birden fazla seçebilirsiniz."
        options={PRIOR_VISA_OPTIONS}
        value={value.priorVisas}
        exclusive="none"
        onChange={(priorVisas) => onChange({ priorVisas })}
      />
      <ChipRadioGroup
        className="py-7"
        label="Daha önce ret aldınız mı?"
        options={REFUSAL_OPTIONS}
        value={value.refusal}
        onChange={(refusal) => onChange({ refusal })}
      />
      <ChipRadioGroup
        className="pt-7"
        label="Pasaport durumu"
        options={PASSPORT_OPTIONS}
        value={value.passport}
        onChange={(passport) => onChange({ passport })}
      />
    </div>
  );
}
