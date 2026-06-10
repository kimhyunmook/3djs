"use client";

import {
  DEFAULT_ANIMATION,
  DEFAULT_CHARACTER_POSITION,
  WALK_ANIMATION,
} from "@/lib/three/config";
import { useCallback, useRef, useState } from "react";
import type { Group } from "three";
import type { CharacterProps } from "../components/canvas/types/type";
import useCharacterMovement from "./useCharacterMovement";
import useProceduralAnimation from "./useProceduralAnimation";

export default function useCharacter({
  position = DEFAULT_CHARACTER_POSITION,
  target,
  onTargetReached,
}: CharacterProps) {
  const groupRef = useRef<Group>(null);
  const animRef = useRef<Group>(null);
  const isMovingRef = useRef(false);
  const leftWhiskerRef = useRef<Group>(null);
  const rightWhiskerRef = useRef<Group>(null);
  // 이동 완료 후 위치를 기억해 리렌더 시 원점으로 되돌아가지 않게 함
  const [currentPosition, setCurrentPosition] = useState(position);

  const playAnimation = useCallback((name: string) => {
    isMovingRef.current = name === WALK_ANIMATION;
  }, []);

  const handleTargetReached = useCallback(
    (reachedPosition: [number, number, number]) => {
      setCurrentPosition(reachedPosition);
      onTargetReached?.(reachedPosition);
    },
    [onTargetReached],
  );

  useCharacterMovement({
    groupRef,
    playAnimation,
    position: currentPosition,
    target,
    onTargetReached: handleTargetReached,
    idleAnimation: DEFAULT_ANIMATION,
    walkAnimation: WALK_ANIMATION,
  });

  useProceduralAnimation({
    animRef,
    isMovingRef,
    whiskerRefs: [leftWhiskerRef, rightWhiskerRef],
  });

  return {
    groupRef,
    animRef,
    whiskerRefs: [leftWhiskerRef, rightWhiskerRef] as const,
  };
}
