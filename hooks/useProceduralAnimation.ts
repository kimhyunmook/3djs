"use client";

import { useFrame } from "@react-three/fiber";
import type { RefObject } from "react";
import type { Group } from "three";

type UseProceduralAnimationOptions = {
  animRef: RefObject<Group | null>;
  isMovingRef: RefObject<boolean>;
  whiskerRefs?: RefObject<Group | null>[];
};

export default function useProceduralAnimation({
  animRef,
  isMovingRef,
  whiskerRefs = [],
}: UseProceduralAnimationOptions) {
  useFrame(({ clock }) => {
    const anim = animRef.current;
    if (!anim) return;

    const t = clock.elapsedTime;
    const moving = isMovingRef.current;

    if (moving) {
      const bounce = Math.abs(Math.sin(t * 14));
      anim.position.y = bounce * 0.07;
      anim.rotation.z = Math.sin(t * 14) * 0.04;
      anim.scale.set(
        1 + bounce * 0.04,
        1 - bounce * 0.06,
        1 + bounce * 0.02,
      );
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
