"use client";

type CharacterActionButtonsProps = {
  /** 밥주기 버튼 클릭 시 호출 */
  onFeed: () => void;
  /** 훈육 버튼 클릭 시 호출 */
  onDiscipline: () => void;
};

type ActionButtonProps = {
  /** 버튼 접근성 라벨 */
  ariaLabel: string;
  /** 버튼 하단 텍스트 */
  label: string;
  /** 버튼 아이콘 */
  emoji: string;
  /** 원형 버튼 스타일 */
  circleClassName: string;
  /** 클릭 핸들러 */
  onClick: () => void;
};

/** 모바일 게임 스타일 액션 버튼 */
function ActionButton({
  ariaLabel,
  label,
  emoji,
  circleClassName,
  onClick,
}: ActionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="group flex flex-col items-center gap-1"
    >
      <span
        className={`flex h-14 w-14 items-center justify-center rounded-full border-2 text-2xl transition-transform active:translate-y-0.5 group-hover:brightness-105 ${circleClassName}`}
      >
        {emoji}
      </span>
      <span className="rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-bold tracking-wide text-white shadow-sm">
        {label}
      </span>
    </button>
  );
}

/** 채팅창 위에 배치되는 캐릭터 상호작용 버튼 묶음 */
export function CharacterActionButtons({
  onFeed,
  onDiscipline,
}: CharacterActionButtonsProps) {
  return (
    <div className="pointer-events-auto flex justify-end gap-3 px-4 pb-2">
      <ActionButton
        ariaLabel="훈육"
        label="훈육"
        emoji="📋"
        onClick={onDiscipline}
        circleClassName="border-indigo-300 bg-linear-to-b from-indigo-300 to-violet-600 shadow-[0_4px_0_0_#4338ca,0_6px_12px_rgba(0,0,0,0.25)] active:shadow-[0_2px_0_0_#4338ca,0_3px_6px_rgba(0,0,0,0.2)]"
      />
      
      <ActionButton
        ariaLabel="밥주기"
        label="밥주기"
        emoji="🍖"
        onClick={onFeed}
        circleClassName="border-amber-300 bg-linear-to-b from-amber-300 to-orange-500 shadow-[0_4px_0_0_#c2410c,0_6px_12px_rgba(0,0,0,0.25)] active:shadow-[0_2px_0_0_#c2410c,0_3px_6px_rgba(0,0,0,0.2)]"
      />
    </div>
  );
}
