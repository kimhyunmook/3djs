"use client";

import type { SunPeriod } from "@/lib/three/realTimeSunlight";
import { SUN_PERIOD_LABEL } from "@/lib/three/realTimeSunlight";

type SunlightToggleProps = {
  /** 햇빛 켜짐 여부 */
  isOn: boolean;
  /** 햇빛 on/off 토글 */
  onToggle: () => void;
  /** 현재 시각 (예: 오후 2:30) */
  timeLabel: string;
  /** 현재 시간대 구간 */
  period: SunPeriod;
};

/** 실시간 햇빛 on/off 버튼 */
export function SunlightToggle({
  isOn,
  onToggle,
  timeLabel,
  period,
}: SunlightToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isOn}
      className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold shadow-md backdrop-blur-sm transition-colors ${
        isOn
          ? "border-amber-200 bg-amber-50/95 text-amber-900 hover:bg-amber-100"
          : "border-zinc-200 bg-white/90 text-zinc-600 hover:bg-zinc-50"
      }`}
    >
      <span className="block">{isOn ? "☀️ 햇빛 ON" : "🌙 햇빛 OFF"}</span>
      {isOn && (
        <span className="mt-1 block text-[10px] font-normal opacity-80">
          {timeLabel} · {SUN_PERIOD_LABEL[period]}
        </span>
      )}
    </button>
  );
}
