"use client";

import { DEFAULT_CHARACTER_POSITION } from "@/lib/three/config";
import { CAT_SCALE } from "@/lib/three/cat-config";
import useCharacter from "@/hooks/useCharacter";
import { CharacterProps } from "./types/type";
import { ProceduralCat } from "../charaters/cat/ProceduralCat";

export function Character({
  position = DEFAULT_CHARACTER_POSITION,
  scale = CAT_SCALE,
  target,
  onTargetReached,
}: CharacterProps) {
  const { groupRef, animRef, whiskerRefs } = useCharacter({
    position,
    target,
    onTargetReached,
  });

  return (
    <group ref={groupRef} scale={scale} dispose={null}>
      <group ref={animRef}>
        <ProceduralCat whiskerRefs={[...whiskerRefs]} />
      </group>
    </group>
  );
}
