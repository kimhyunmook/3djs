"use client";

import { getRoomMovementLimit } from "@/lib/three/window-config";
import {
  CHARACTER_COLLISION_RADIUS,
  isPointInsideWall,
} from "@/lib/three/wall-collision";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { UseRandomWanderOptions } from "@/hooks/types/type";

const DEFAULT_MIN_DELAY_MS = 900;
const DEFAULT_MAX_DELAY_MS = 2800;
const DEFAULT_PADDING = CHARACTER_COLLISION_RADIUS + 0.2;
const MAX_RANDOM_POINT_RETRY = 20;

export default function useRandomWander({
  enabled,
  y,
  minDelayMs = DEFAULT_MIN_DELAY_MS,
  maxDelayMs = DEFAULT_MAX_DELAY_MS,
  padding = DEFAULT_PADDING,
}: UseRandomWanderOptions) {
  // 현재 랜덤 이동 목표 좌표
  const [target, setTarget] = useState<[number, number, number] | null>(null);
  // 다음 랜덤 목표 생성 타이머
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevEnabledRef = useRef(enabled);

  // 벽과 겹치지 않도록 이동 가능한 범위를 계산
  const movementLimit = useMemo(() => getRoomMovementLimit(padding), [padding]);

  const clearTimer = useCallback(() => {
    if (!timerRef.current) return;
    clearTimeout(timerRef.current);
    timerRef.current = null;
  }, []);

  const getRandomPoint = useCallback((): [number, number, number] => {
    for (let i = 0; i < MAX_RANDOM_POINT_RETRY; i += 1) {
      const x = (Math.random() * 2 - 1) * movementLimit;
      const z = (Math.random() * 2 - 1) * movementLimit;
      if (!isPointInsideWall(x, z)) {
        return [x, y, z];
      }
    }
    return [0, y, 0];
  }, [movementLimit, y]);

  const scheduleNextTarget = useCallback(() => {
    clearTimer();
    if (!enabled) return;
    const delay = minDelayMs + Math.random() * (maxDelayMs - minDelayMs);
    timerRef.current = setTimeout(() => {
      setTarget(getRandomPoint());
    }, delay);
  }, [clearTimer, enabled, getRandomPoint, maxDelayMs, minDelayMs]);

  const handleTargetReached = useCallback(() => {
    setTarget(null);
    scheduleNextTarget();
  }, [scheduleNextTarget]);

  useEffect(() => {
    if (!enabled) {
      clearTimer();
      setTarget(null);
      prevEnabledRef.current = false;
      return;
    }

    const reEnabled = !prevEnabledRef.current;
    prevEnabledRef.current = true;

    // 비활성화 후 다시 켜지면 타이머를 새로 시작합니다.
    if (reEnabled || (!target && !timerRef.current)) {
      scheduleNextTarget();
    }
  }, [clearTimer, enabled, scheduleNextTarget, target]);

  useEffect(() => clearTimer, [clearTimer]);

  return {
    randomTarget: target,
    onRandomTargetReached: handleTargetReached,
  };
}
