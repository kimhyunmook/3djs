"use client";

import { DEFAULT_CHARACTER_POSITION } from "@/lib/three/config";
import { CAT_SCALE } from "@/lib/three/cat-config";
import useCharacter from "@/hooks/useCharacter";
import { useCharacterSpeech } from "@/components/CharacterSpeechProvider";
import { CharacterProps } from "./types/type";
import { Cat } from "../charaters/cat";
import FoodBowl from "../charaters/cat/components/foodBowl";
import { SpeechBubble } from "./SpeechBubble";
import { useCallback } from "react";
import type { Group } from "three";

export function Character({
  position = DEFAULT_CHARACTER_POSITION,
  scale = CAT_SCALE,
  mood = 100,
  canAutoMove = true,
  feedActionKey = 0,
  target,
  onTargetReached,
  onGroupRef,
}: CharacterProps) {
  const { speech } = useCharacterSpeech();
  const { groupRef, animRef, whiskerRefs, isEating } = useCharacter({
    position,
    target,
    onTargetReached,
    canAutoMove,
    feedActionKey,
    mood,
  });

  // 내부 이동 ref와 부모 전달용 ref를 동시에 연결
  const handleGroupRef = useCallback(
    (node: Group | null) => {
      groupRef.current = node;
      onGroupRef?.(node);
    },
    [groupRef, onGroupRef],
  );

  return (
    <group ref={handleGroupRef} scale={scale} dispose={null}>
      <FoodBowl visible={isEating} />
      <group ref={animRef}>
        <Cat mood={mood} whiskerRefs={[...whiskerRefs]} />
      </group>
      {speech && <SpeechBubble text={speech} />}
    </group>
  );
}
