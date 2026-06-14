"use client";

import { useCharacterSpeech } from "@/components/CharacterSpeechProvider";
import { getRandomAutoSpeech } from "@/lib/character/autoSpeech";
import {
  AUTO_SPEECH_MAX_INTERVAL_MS,
  AUTO_SPEECH_MIN_INTERVAL_MS,
  getAutoSpeechDelayAfterManualSpeech,
  getRandomAutoSpeechDelay,
} from "@/lib/character/speech";
import { useCallback, useEffect, useRef } from "react";
import type { UseAutoSpeechOptions } from "@/hooks/types/type";

/** 기분 구간에 따라 랜덤 주기로 자동 대사를 출력합니다. */
export default function useAutoSpeech({
  mood,
  autoSpeechByMood,
  enabled = true,
  minIntervalMs = AUTO_SPEECH_MIN_INTERVAL_MS,
  maxIntervalMs = AUTO_SPEECH_MAX_INTERVAL_MS,
}: UseAutoSpeechOptions) {
  const { showSpeech, registerAutoScheduleReset } = useCharacterSpeech();
  // 타이머 콜백에서 최신 기분값을 참조
  const moodRef = useRef(mood);
  moodRef.current = mood;
  // 다음 자동 대사 예약 타이머
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (!timerRef.current) return;
    clearTimeout(timerRef.current);
    timerRef.current = null;
  }, []);

  const scheduleAfterDelay = useCallback(
    (delayMs: number) => {
      clearTimer();
      if (!enabled) return;

      timerRef.current = setTimeout(() => {
        showSpeech(getRandomAutoSpeech(moodRef.current, autoSpeechByMood), {
          resetAutoSchedule: false,
        });
        scheduleAfterDelay(getRandomAutoSpeechDelay(minIntervalMs, maxIntervalMs));
      }, delayMs);
    },
    [autoSpeechByMood, clearTimer, enabled, maxIntervalMs, minIntervalMs, showSpeech],
  );

  const scheduleNextSpeech = useCallback(() => {
    scheduleAfterDelay(getRandomAutoSpeechDelay(minIntervalMs, maxIntervalMs));
  }, [maxIntervalMs, minIntervalMs, scheduleAfterDelay]);

  useEffect(() => {
    scheduleNextSpeech();
    return clearTimer;
  }, [clearTimer, scheduleNextSpeech]);

  // 액션·채팅 말풍선 표시 시 자동 대사 타이머를 초기화합니다.
  useEffect(() => {
    return registerAutoScheduleReset(() => {
      scheduleAfterDelay(
        getAutoSpeechDelayAfterManualSpeech(minIntervalMs, maxIntervalMs),
      );
    });
  }, [registerAutoScheduleReset, scheduleAfterDelay]);

  return { scheduleNextSpeech };
}
