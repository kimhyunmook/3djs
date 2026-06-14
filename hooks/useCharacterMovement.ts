"use client";

import {
  ARRIVAL_THRESHOLD,
  DEFAULT_ANIMATION,
  MOVE_SPEED,
  WALK_ANIMATION,
} from "@/lib/three/config";
import { resolveWallMovement } from "@/lib/three/wall-collision";
import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { Vector3 } from "three";
import type { UseCharacterMovementOptions } from "@/hooks/types/type";

export default function useCharacterMovement({
  groupRef,
  playAnimation,
  position,
  target,
  onTargetReached,
  isEatingRef,
  moodRef,
  moveSpeed = MOVE_SPEED,
  arrivalThreshold = ARRIVAL_THRESHOLD,
  walkAnimation = WALK_ANIMATION,
  idleAnimation = DEFAULT_ANIMATION,
}: UseCharacterMovementOptions) {
  const targetRef = useRef<Vector3 | null>(null);
  const isMovingRef = useRef(false);
  const wasMoodBlockedRef = useRef(false);

  useEffect(() => {
    if (target) {
      targetRef.current = new Vector3(target[0], target[1], target[2]);
    } else {
      targetRef.current = null;
    }
  }, [target]);

  useEffect(() => {
    if (!groupRef.current) return;
    groupRef.current.position.set(position[0], position[1], position[2]);
  }, [groupRef, position]);

  useFrame((_, delta) => {
    const groupObj = groupRef.current;
    if (!groupObj) return;

    // 밥먹기·기분 0일 때 이동을 멈춥니다.
    const moodBlocked = (moodRef?.current ?? 1) <= 0;
    if (isEatingRef?.current || moodBlocked) {
      if (isMovingRef.current) {
        isMovingRef.current = false;
        playAnimation(idleAnimation);
      }
      targetRef.current = null;
      if (moodBlocked) {
        wasMoodBlockedRef.current = true;
      }
      return;
    }

    // 기분이 0에서 회복되면 target prop을 다시 동기화합니다.
    if (wasMoodBlockedRef.current) {
      wasMoodBlockedRef.current = false;
      if (target) {
        targetRef.current = new Vector3(target[0], target[1], target[2]);
      }
    }

    const dest = targetRef.current;
    if (!dest) {
      if (isMovingRef.current) {
        isMovingRef.current = false;
        playAnimation(idleAnimation);
      }
      return;
    }

    const dx = dest.x - groupObj.position.x;
    const dz = dest.z - groupObj.position.z;
    const distance = Math.hypot(dx, dz);

    if (distance < arrivalThreshold) {
      groupObj.position.x = dest.x;
      groupObj.position.z = dest.z;
      targetRef.current = null;
      isMovingRef.current = false;
      playAnimation(idleAnimation);
      onTargetReached?.([dest.x, groupObj.position.y, dest.z]);
      return;
    }

    if (!isMovingRef.current) {
      isMovingRef.current = true;
      playAnimation(walkAnimation);
    }

    const step = moveSpeed * delta;
    const ratio = Math.min(step / distance, 1);
    const prevX = groupObj.position.x;
    const prevZ = groupObj.position.z;
    const nextX = prevX + dx * ratio;
    const nextZ = prevZ + dz * ratio;
    const [x, z] = resolveWallMovement(prevX, prevZ, nextX, nextZ);

    // 벽에 막혀 이동하지 못하면 목표를 취소
    if (x === prevX && z === prevZ) {
      targetRef.current = null;
      isMovingRef.current = false;
      playAnimation(idleAnimation);
      return;
    }

    groupObj.position.x = x;
    groupObj.position.z = z;
    groupObj.rotation.y = Math.atan2(dx, dz);
  });
}
