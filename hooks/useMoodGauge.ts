"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { UseMoodGaugeOptions } from "@/hooks/types/type";

const DEFAULT_MAX = 100;
const DEFAULT_MIN = 0;
const FEED_SATIETY_AMOUNT = 100;
const FEED_MOOD_MIN_GAIN = 10;
const FEED_MOOD_MAX_GAIN = 20;
const DEFAULT_SATIETY_DECREASE_INTERVAL_MS = 1000;
const DEFAULT_MOOD_DECREASE_PER_SATIETY_LOSS = 5;
const DEFAULT_EMPTY_SATIETY_MOOD_DECREASE_INTERVAL_MS = 1000;
const DEFAULT_EMPTY_SATIETY_MOOD_DECREASE_AMOUNT = 2;

export default function useMoodGauge({
  initialMood = DEFAULT_MAX,
  initialSatiety = DEFAULT_MAX,
  minMood = DEFAULT_MIN,
  maxMood = DEFAULT_MAX,
  minSatiety = DEFAULT_MIN,
  maxSatiety = DEFAULT_MAX,
  satietyDecreaseIntervalMs = DEFAULT_SATIETY_DECREASE_INTERVAL_MS,
  moodDecreasePerSatietyLoss = DEFAULT_MOOD_DECREASE_PER_SATIETY_LOSS,
  emptySatietyMoodDecreaseIntervalMs = DEFAULT_EMPTY_SATIETY_MOOD_DECREASE_INTERVAL_MS,
  emptySatietyMoodDecreaseAmount = DEFAULT_EMPTY_SATIETY_MOOD_DECREASE_AMOUNT,
}: UseMoodGaugeOptions = {}) {
  // 캐릭터 기분 수치 상태 (0~100)
  const [mood, setMood] = useState(() =>
    Math.min(Math.max(initialMood, minMood), maxMood),
  );
  // 캐릭터 포만감 수치 상태 (0~100)
  const [satiety, setSatiety] = useState(() =>
    Math.min(Math.max(initialSatiety, minSatiety), maxSatiety),
  );
  // 포만감 감소 누적치 (3이 쌓일 때마다 기분 1 감소)
  const satietyLossAccumulatorRef = useRef(0);

  // 포만감 감소에 따라 기분을 1씩 줄입니다.
  const applyMoodDecreaseFromSatietyLoss = useCallback(
    (lossCount: number) => {
      if (lossCount <= 0) return;

      satietyLossAccumulatorRef.current += lossCount;

      const moodDecreaseCount = Math.floor(
        satietyLossAccumulatorRef.current / moodDecreasePerSatietyLoss,
      );
      if (moodDecreaseCount <= 0) return;

      satietyLossAccumulatorRef.current -=
        moodDecreaseCount * moodDecreasePerSatietyLoss;
      setMood((prevMood) =>
        Math.max(prevMood - moodDecreaseCount, minMood),
      );
    },
    [minMood, moodDecreasePerSatietyLoss],
  );

  useEffect(() => {
    // 60초마다 포만감 1 감소, 누적 3 감소 시 기분 1 감소
    const intervalId = setInterval(() => {
      setSatiety((prevSatiety) => {
        if (prevSatiety <= minSatiety) return prevSatiety;

        applyMoodDecreaseFromSatietyLoss(1);
        return prevSatiety - 1;
      });
    }, satietyDecreaseIntervalMs);

    return () => clearInterval(intervalId);
  }, [
    applyMoodDecreaseFromSatietyLoss,
    minSatiety,
    satietyDecreaseIntervalMs,
  ]);

  useEffect(() => {
    // 포만감이 0이면 1초마다 기분 2 감소
    if (satiety > minSatiety) return;

    const intervalId = setInterval(() => {
      setMood((prevMood) =>
        Math.max(prevMood - emptySatietyMoodDecreaseAmount, minMood),
      );
    }, emptySatietyMoodDecreaseIntervalMs);

    return () => clearInterval(intervalId);
  }, [
    emptySatietyMoodDecreaseAmount,
    emptySatietyMoodDecreaseIntervalMs,
    minMood,
    minSatiety,
    satiety,
  ]);

  // 밥주기: 포만감 +100, 기분은 +10~20 랜덤 상승
  const feedMood = useCallback(() => {
    const moodGain =
      Math.floor(Math.random() * (FEED_MOOD_MAX_GAIN - FEED_MOOD_MIN_GAIN + 1)) +
      FEED_MOOD_MIN_GAIN;

    setMood((prevMood) => Math.min(prevMood + moodGain, maxMood));
    setSatiety((prevSatiety) =>
      Math.min(prevSatiety + FEED_SATIETY_AMOUNT, maxSatiety),
    );
  }, [maxMood, maxSatiety]);

  // 훈육 시 -30~+30 범위의 랜덤 변화량을 적용합니다.
  const disciplineMood = useCallback(() => {
    const delta = Math.floor(Math.random() * 61) - 30;
    setMood((prevMood) =>
      Math.min(Math.max(prevMood + delta, minMood), maxMood),
    );
    return delta;
  }, [minMood, maxMood]);

  return {
    mood,
    satiety,
    minMood,
    maxMood,
    minSatiety,
    maxSatiety,
    feedMood,
    disciplineMood,
  };
}
