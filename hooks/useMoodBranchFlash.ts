"use client";

import type { MoodBranch } from "@/lib/character/mood";
import { useCallback, useEffect, useRef, useState } from "react";
import type { UseMoodBranchFlashOptions } from "@/hooks/types/type";

const DEFAULT_MIN_HOLD_MS = 800;
const DEFAULT_MAX_HOLD_MS = 1_500;
const DEFAULT_MIN_INTERVAL_MS = 2_000;
const DEFAULT_MAX_INTERVAL_MS = 6_000;

/** min~max 사이 무작위 정수(ms)를 반환합니다. */
function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

/** 지정 구간에서 inactive/active 표정을 랜덤 간격으로 번갈아 반환합니다. */
export default function useMoodBranchFlash({
  moodBranch,
  flashableBranches,
  inactiveBranch,
  activeBranch,
  minHoldMs = DEFAULT_MIN_HOLD_MS,
  maxHoldMs = DEFAULT_MAX_HOLD_MS,
  minIntervalMs = DEFAULT_MIN_INTERVAL_MS,
  maxIntervalMs = DEFAULT_MAX_INTERVAL_MS,
}: UseMoodBranchFlashOptions) {
  const [showActiveBranch, setShowActiveBranch] = useState(false);
  const moodBranchRef = useRef(moodBranch);
  moodBranchRef.current = moodBranch;

  const scheduleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  /** 현재 기분이 플래시 가능 구간인지 확인합니다. */
  const canFlash = flashableBranches.includes(moodBranch);

  const clearTimers = useCallback(() => {
    if (scheduleTimerRef.current) {
      clearTimeout(scheduleTimerRef.current);
      scheduleTimerRef.current = null;
    }
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  }, []);

  const scheduleNextFlash = useCallback(() => {
    clearTimers();
    if (!flashableBranches.includes(moodBranchRef.current)) {
      setShowActiveBranch(false);
      return;
    }

    scheduleTimerRef.current = setTimeout(() => {
      if (!flashableBranches.includes(moodBranchRef.current)) {
        return;
      }

      setShowActiveBranch(true);

      holdTimerRef.current = setTimeout(() => {
        setShowActiveBranch(false);
        scheduleNextFlash();
      }, randomBetween(minHoldMs, maxHoldMs));
    }, randomBetween(minIntervalMs, maxIntervalMs));
  }, [
    clearTimers,
    flashableBranches,
    maxHoldMs,
    maxIntervalMs,
    minHoldMs,
    minIntervalMs,
  ]);

  useEffect(() => {
    if (!canFlash) {
      clearTimers();
      setShowActiveBranch(false);
      return;
    }

    scheduleNextFlash();
    return clearTimers;
  }, [canFlash, clearTimers, scheduleNextFlash]);

  /** 플래시 가능 구간이면 inactive/active를 번갈아, 그 외에는 기분 구간 그대로 사용 */
  const flashedMoodBranch: MoodBranch = canFlash
    ? showActiveBranch
      ? activeBranch
      : inactiveBranch
    : moodBranch;

  return flashedMoodBranch;
}
