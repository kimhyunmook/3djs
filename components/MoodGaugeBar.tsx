"use client";

import { StatusGaugeBar } from "@/components/StatusGaugeBar";

type MoodGaugeBarProps = {
  mood: number;
  minMood: number;
  maxMood: number;
  satiety: number;
  minSatiety: number;
  maxSatiety: number;
};

export function MoodGaugeBar({
  mood,
  minMood,
  maxMood,
  satiety,
  minSatiety,
  maxSatiety,
}: MoodGaugeBarProps) {
  return (
    <aside className="rounded-xl border border-zinc-200/80 bg-white/85 p-3 shadow-lg shadow-zinc-900/10 backdrop-blur-sm">
      <div className="mb-2">
        <p className="text-xs font-bold text-zinc-800">상태 게이지</p>
      </div>

      <div className="flex flex-col gap-2">
        <StatusGaugeBar
          label="기분"
          value={mood}
          min={minMood}
          max={maxMood}
          barColorClassName="bg-linear-to-r from-emerald-400 to-emerald-600"
          valueColorClassName="text-emerald-700"
        />
        <StatusGaugeBar
          label="포만감"
          value={satiety}
          min={minSatiety}
          max={maxSatiety}
          barColorClassName="bg-linear-to-r from-amber-400 to-orange-500"
          valueColorClassName="text-orange-700"
        />
      </div>
    </aside>
  );
}
