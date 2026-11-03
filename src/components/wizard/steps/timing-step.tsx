"use client";

import { TIMING_OPTIONS, TRAVELERS_OPTIONS, type Timing, type Travelers } from "@/lib/assessment";
import { ChipRadioGroup } from "../choice";

export function TimingStep({
  timing,
  travelers,
  onChange,
}: {
  timing: Timing | null;
  travelers: Travelers | null;
  onChange: (patch: { timing?: Timing; travelers?: Travelers }) => void;
}) {
  return (
    <div className="divide-y divide-line">
      <ChipRadioGroup
        className="pb-7"
        label="Planlanan seyahat ya da başlangıç"
        hint="Randevu takvimi ve hazırlık süresi buna göre planlanır."
        options={TIMING_OPTIONS}
        value={timing}
        onChange={(t) => onChange({ timing: t })}
      />
      <ChipRadioGroup
        className="pt-7"
        label="Kaç kişi başvuracak?"
        hint="Aile başvurularında belge listesi ve harçlar kişi başı hesaplanır."
        options={TRAVELERS_OPTIONS}
        value={travelers}
        onChange={(t) => onChange({ travelers: t })}
      />
    </div>
  );
}
