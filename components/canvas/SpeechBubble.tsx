"use client";

import { Html } from "@react-three/drei";

type SpeechBubbleProps = {
  /** 말풍선에 표시할 텍스트 */
  text: string;
  /** 캐릭터 루트 기준 말풍선 위치 */
  offset?: [number, number, number];
};

/** 캐릭터 머리 위 3D 말풍선 */
export function SpeechBubble({
  text,
  // 말풍선 기본 위치입니다. [x, y, z] 값으로 원하는 위치로 수정하세요.
  offset = [0, 1.45, 0],
}: SpeechBubbleProps) {
  if (!text) return null;

  return (
    <Html
      // 실제 말풍선 위치 적용 지점입니다.
      position={offset}
      center
      distanceFactor={10}
      style={{ pointerEvents: "none", userSelect: "none" }}
      zIndexRange={[100, 0]}
    >
      <div className="relative w-fit min-w-[400px] max-w-[500px] rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-center shadow-lg">
        <p className="text-sm leading-snug font-medium whitespace-pre-wrap wrap-anywhere text-zinc-900">
          {text}
        </p>
        <span
          aria-hidden
          className="absolute top-full left-1/2 -translate-x-1/2 border-x-8 border-t-8 border-x-transparent border-t-white"
        />
        <span
          aria-hidden
          className="absolute top-[calc(100%+1px)] left-1/2 -translate-x-1/2 border-x-[9px] border-t-[9px] border-x-transparent border-t-zinc-200"
        />
      </div>
    </Html>
  );
}
