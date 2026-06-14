"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useCharacterSpeech } from "@/components/CharacterSpeechProvider";
import { CharacterActionButtons } from "@/components/CharacterActionButtons";
import { CharacterChat } from "@/components/CharacterChat";
import { MoodGaugeBar } from "@/components/MoodGaugeBar";
import { SunlightToggle } from "@/components/SunlightToggle";
import { getDisciplineSpeech } from "@/lib/character/discipline";
import { getRandomFeedRefusalSpeech, getRandomFeedSpeech } from "@/lib/character/feed";
import useAutoSpeech from "@/hooks/useAutoSpeech";
import { catAutoSpeechByMood } from "@/components/charaters/cat/lib/autoSpeech";
import useMoodGauge from "@/hooks/useMoodGauge";
import useRealTimeSunlight from "@/hooks/useRealTimeSunlight";
import { INDOOR_BG_COLOR } from "@/lib/three/environment-config";

const SceneCanvas = dynamic(() => import("@/components/canvas/SceneCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center" style={{ background: INDOOR_BG_COLOR }}>
      <p className="text-sm text-zinc-400">3D 씬 준비 중...</p>
    </div>
  ),
});

const FEED_REFUSAL_SATIETY_THRESHOLD = 60;

export function CharacterViewer() {
  // 천장 햇빛 조명 on/off (기본값: 켜짐)
  const [isSunlightOn, setIsSunlightOn] = useState(true);
  // 밥주기 성공 시 증가해 3D 씬에 먹기 모션을 전달합니다.
  const [feedActionKey, setFeedActionKey] = useState(0);
  // 포만감 60초마다 1 감소, 포만감 3 감소마다 기분 1 감소, 포만감 0이면 기분 10초마다 1 감소
  const {
    mood,
    satiety,
    minMood,
    maxMood,
    minSatiety,
    maxSatiety,
    feedMood,
    disciplineMood,
  } = useMoodGauge();
  const { showSpeech } = useCharacterSpeech();
  // 기분·포만감이 0보다 클 때만 랜덤 자동 이동 허용
  const canAutoMove = mood > minMood && satiety > minSatiety;

  // 밥주기: 포만감 +100, 기분 +10~20(랜덤) + 반응 대사 출력
  const handleFeed = () => {
    // 포만감이 60 이상이면 식사를 거부하고 수치 변화 이벤트를 막습니다.
    if (satiety >= FEED_REFUSAL_SATIETY_THRESHOLD) {
      showSpeech(getRandomFeedRefusalSpeech());
      return;
    }

    feedMood();
    setFeedActionKey((prev) => prev + 1);
    showSpeech(getRandomFeedSpeech());
  };

  // 훈육: -30~+30 랜덤 기분 변화 + 결과 대사 출력
  const handleDiscipline = () => {
    const delta = disciplineMood();
    showSpeech(getDisciplineSpeech(delta));
  };
  // 기분 구간에 따라 랜덤 주기로 자동 대사 출력
  useAutoSpeech({ mood, autoSpeechByMood: catAutoSpeechByMood });
  // 로컬 시각 기준 햇빛 상태 (UI 표시용)
  const sunlight = useRealTimeSunlight();

  return (
    <div className="relative h-screen w-full" style={{ background: INDOOR_BG_COLOR }}>
      <SceneCanvas
        mood={mood}
        canAutoMove={canAutoMove}
        isSunlightOn={isSunlightOn}
        feedActionKey={feedActionKey}
      />
      <div className="pointer-events-none absolute right-4 top-4 z-20 flex flex-col items-end gap-3">
        <MoodGaugeBar
          mood={mood}
          minMood={minMood}
          maxMood={maxMood}
          satiety={satiety}
          minSatiety={minSatiety}
          maxSatiety={maxSatiety}
        />
        <div className="pointer-events-auto">
          <SunlightToggle
            isOn={isSunlightOn}
            onToggle={() => setIsSunlightOn((prev) => !prev)}
            timeLabel={sunlight.timeLabel}
            period={sunlight.period}
          />
        </div>
      </div>
      {/* 채팅 입력 UI와 캐릭터 액션 버튼을 캔버스 오버레이로 배치 */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
        <CharacterActionButtons
          onFeed={handleFeed}
          onDiscipline={handleDiscipline}
        />
        <div className="pointer-events-auto">
          <CharacterChat />
        </div>
      </div>
    </div>
  );
}
