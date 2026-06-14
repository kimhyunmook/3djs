"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { UseProceduralAnimationOptions } from "@/hooks/types/type";

/** 밥먹기 모션에서 앞으로 숙이는 각도 */
const EATING_LEAN_ANGLE = 0.32;
/** 밥그릇 쪽으로 고개를 내미는 전방 이동량 */
const EATING_FORWARD_OFFSET = 0.06;
/** 기분 0일 때 누운 자세 X 회전 */
const LIE_DOWN_ROTATION_X = Math.PI / 2.15;
/** 기분 0일 때 누운 자세 Y 이동 */
const LIE_DOWN_Y_OFFSET = -0.36;
/** 기분 0일 때 누운 자세 Z 이동 */
const LIE_DOWN_Z_OFFSET = 0.08;
/** 누운 자세 전환 속도 */
const LIE_DOWN_BLEND_SPEED = 0.1;

export default function useProceduralAnimation({
  animRef,
  isMovingRef,
  isEatingRef,
  eatingStartTimeRef,
  eatingDurationSec = 2.6,
  moodRef,
  whiskerRefs = [],
}: UseProceduralAnimationOptions) {
  const lieDownBlendRef = useRef(0);

  useFrame(({ clock }) => {
    const anim = animRef.current;
    if (!anim) return;

    const t = clock.elapsedTime;
    const moving = isMovingRef.current;
    const targetLieDown = (moodRef?.current ?? 1) <= 0 ? 1 : 0;
    lieDownBlendRef.current +=
      (targetLieDown - lieDownBlendRef.current) * LIE_DOWN_BLEND_SPEED;
    const lieDownBlend = lieDownBlendRef.current;

    // 밥먹기: 앞으로 숙이고 씹는 듯한 상하·스케일 진동
    if (isEatingRef?.current && eatingStartTimeRef) {
      if (eatingStartTimeRef.current <= 0) {
        eatingStartTimeRef.current = t;
      }

      const elapsed = t - eatingStartTimeRef.current;
      if (elapsed < eatingDurationSec) {
        const progress = elapsed / eatingDurationSec;
        const chew = Math.sin(elapsed * 10);
        const fadeOut = progress > 0.85 ? (1 - progress) / 0.15 : 1;
        const lean = EATING_LEAN_ANGLE * fadeOut;

        anim.rotation.x = lean + chew * 0.04;
        anim.rotation.z = chew * 0.02;
        anim.position.y = -lean * 0.18 + Math.abs(chew) * 0.025;
        anim.position.z = EATING_FORWARD_OFFSET * fadeOut;
        anim.scale.set(
          1 + Math.abs(chew) * 0.02,
          1 - Math.abs(chew) * 0.04,
          1 + Math.abs(chew) * 0.01,
        );

        whiskerRefs.forEach((ref, i) => {
          if (!ref.current) return;
          ref.current.rotation.y = Math.sin(elapsed * 10 + i) * 0.08 * (i === 0 ? 1 : -1);
        });
        return;
      }

      isEatingRef.current = false;
      eatingStartTimeRef.current = 0;
      anim.rotation.x = 0;
      anim.position.z = 0;
    }

    // 기분 0: 바닥에 누워 천천히 호흡
    if (targetLieDown > 0 && lieDownBlend > 0.01) {
      const breath = Math.sin(t * 1.6) * 0.006;

      anim.rotation.x = lieDownBlend * LIE_DOWN_ROTATION_X + breath * 0.5;
      anim.rotation.z = 0;
      anim.position.y = 0.5;
      anim.position.z = lieDownBlend * LIE_DOWN_Z_OFFSET;
      anim.scale.set(
        1 + breath * 0.008,
        1 - breath * 0.005,
        1 + breath * 0.004,
      );

      whiskerRefs.forEach((ref) => {
        if (!ref.current) return;
        ref.current.rotation.y = 0;
      });
      return;
    }

    anim.rotation.x = 0;
    anim.position.z = 0;

    if (moving) {
      const bounce = Math.abs(Math.sin(t * 14));
      anim.position.y = bounce * 0.07;
      anim.rotation.z = Math.sin(t * 14) * 0.04;
      anim.scale.set(1 + bounce * 0.04, 1 - bounce * 0.06, 1 + bounce * 0.02);
    } else {
      const breath = Math.sin(t * 2.2);
      anim.position.y = breath * 0.012;
      anim.rotation.z = 0;
      anim.scale.set(1 + breath * 0.015, 1 - breath * 0.01, 1);
    }

    whiskerRefs.forEach((ref, i) => {
      if (!ref.current) return;
      const wobble = moving
        ? Math.sin(t * 14 + i * 0.5) * 0.12
        : Math.sin(t * 1.5 + i) * 0.03;
      ref.current.rotation.y = wobble * (i === 0 ? 1 : -1);
    });
  });
}
