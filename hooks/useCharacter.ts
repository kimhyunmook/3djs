"use client";

import {
  DEFAULT_ANIMATION,
  DEFAULT_CHARACTER_POSITION,
  WALK_ANIMATION,
} from "@/lib/three/config";
import { EATING_DURATION_MS } from "@/lib/character/feed";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Group } from "three";
import type { CharacterProps } from "../components/canvas/types/type";
import useCharacterMovement from "./useCharacterMovement";
import useProceduralAnimation from "./useProceduralAnimation";
import useRandomWander from "./useRandomWander";

export default function useCharacter({
  position = DEFAULT_CHARACTER_POSITION,
  target,
  onTargetReached,
  canAutoMove = true,
  feedActionKey = 0,
  mood = 100,
}: CharacterProps) {
  const groupRef = useRef<Group>(null);
  const animRef = useRef<Group>(null);
  const isMovingRef = useRef(false);
  const isEatingRef = useRef(false);
  const eatingStartTimeRef = useRef(0);
  const moodRef = useRef(mood);
  const leftWhiskerRef = useRef<Group>(null);
  const rightWhiskerRef = useRef<Group>(null);
  const [isEating, setIsEating] = useState(false);
  moodRef.current = mood;
  // 이동 완료 후 위치를 기억해 리렌더 시 원점으로 되돌아가지 않게 함
  const [currentPosition, setCurrentPosition] = useState(position);
  const { randomTarget, onRandomTargetReached } = useRandomWander({
    // 수동 목표가 없고 기분·포만감이 0보다 클 때만 랜덤 배회 활성화
    enabled: !target && canAutoMove && !isEating,
    y: currentPosition[1],
  });

  const playAnimation = useCallback((name: string) => {
    isMovingRef.current = name === WALK_ANIMATION;
  }, []);

  // 밥주기 성공 시 먹기 모션을 시작합니다.
  useEffect(() => {
    if (!feedActionKey) return;

    eatingStartTimeRef.current = 0;
    isEatingRef.current = true;
    setIsEating(true);

    const timer = setTimeout(() => {
      isEatingRef.current = false;
      eatingStartTimeRef.current = 0;
      setIsEating(false);
    }, EATING_DURATION_MS);

    return () => clearTimeout(timer);
  }, [feedActionKey]);

  const handleTargetReached = useCallback(
    (reachedPosition: [number, number, number]) => {
      setCurrentPosition(reachedPosition);
      // 수동 목표 우선: 클릭 이동이 끝났을 때만 외부 콜백 호출
      if (target) {
        onTargetReached?.(reachedPosition);
        return;
      }
      onRandomTargetReached();
    },
    [onRandomTargetReached, onTargetReached, target],
  );

  // 수동 목표가 있으면 수동 목표, 없으면 랜덤 목표를 사용
  const resolvedTarget = target ?? randomTarget;

  useCharacterMovement({
    groupRef,
    playAnimation,
    position: currentPosition,
    target: resolvedTarget,
    onTargetReached: handleTargetReached,
    isEatingRef,
    moodRef,
    idleAnimation: DEFAULT_ANIMATION,
    walkAnimation: WALK_ANIMATION,
  });

  useProceduralAnimation({
    animRef,
    isMovingRef,
    isEatingRef,
    eatingStartTimeRef,
    eatingDurationSec: EATING_DURATION_MS / 1000,
    moodRef,
    whiskerRefs: [leftWhiskerRef, rightWhiskerRef],
  });

  return {
    groupRef,
    animRef,
    whiskerRefs: [leftWhiskerRef, rightWhiskerRef] as const,
    isEating,
  };
}
