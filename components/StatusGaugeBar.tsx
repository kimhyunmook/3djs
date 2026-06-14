"use client";

type StatusGaugeBarProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  barColorClassName: string;
  trackColorClassName?: string;
  valueColorClassName?: string;
};

/** 수치형 상태를 공통 UI로 보여주는 게이지 바 */
export function StatusGaugeBar({
  label,
  value,
  min,
  max,
  barColorClassName,
  trackColorClassName = "bg-zinc-200/90",
  valueColorClassName = "text-zinc-700",
}: StatusGaugeBarProps) {
  // 퍼센트 계산 시 0으로 나누는 상황을 방지
  const safeRange = Math.max(max - min, 1);
  // 현재 수치를 0~100% 값으로 변환
  const percent = Math.max(0, Math.min(100, ((value - min) / safeRange) * 100));

  return (
    <div className="rounded-lg border border-zinc-200/80 bg-white/70 p-2.5">
      <div className="mb-1.5 flex items-center justify-between">
        <p className="text-[11px] font-semibold tracking-wide text-zinc-700">{label}</p>
        <p className={`text-[11px] font-semibold ${valueColorClassName}`}>
          {Math.round(value)} / {max}
        </p>
      </div>
      <div className={`h-2.5 w-52 overflow-hidden rounded-full ${trackColorClassName}`}>
        <div
          className={`h-full rounded-full transition-all duration-500 ${barColorClassName}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
