"use client";

import { useAnimations } from "@react-three/drei";
import { useCallback, useEffect, useRef, type RefObject } from "react";
import type { AnimationAction, AnimationClip, Group } from "three";

type UseCharacterAnimationOptions = {
  groupRef: RefObject<Group | null>;
  animations: AnimationClip[];
  initialAnimation: string;
  fadeDuration?: number;
};

type UseCharacterAnimationReturn = {
  playAnimation: (name: string) => void;
};

export default function useCharacterAnimation({
  groupRef,
  animations,
  initialAnimation,
  fadeDuration = 0.2,
}: UseCharacterAnimationOptions): UseCharacterAnimationReturn {
  const { actions } = useAnimations(animations, groupRef);
  const actionsRef = useRef<Record<string, AnimationAction | null>>({});
  const currentAnimRef = useRef(initialAnimation);

  useEffect(() => {
    actionsRef.current = actions;
  }, [actions]);

  const playAnimation = useCallback(
    (name: string) => {
      if (currentAnimRef.current === name) return;

      const next = actionsRef.current[name];
      const prev = actionsRef.current[currentAnimRef.current];
      if (!next) return;

      prev?.fadeOut(fadeDuration);
      next.reset().fadeIn(fadeDuration).play();
      currentAnimRef.current = name;
    },
    [fadeDuration],
  );

  useEffect(() => {
    playAnimation(initialAnimation);
  }, [actions, initialAnimation, playAnimation]);

  return { playAnimation };
}
