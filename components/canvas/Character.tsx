"use client";

import { DEFAULT_CHARACTER_POSITION } from "@/lib/three/config";
import { CAT_SCALE } from "@/lib/three/cat-config";
import useCharacter from "@/hooks/useCharacter";
import { CharacterProps } from "./types/type";
import { ProceduralCat } from "../charaters/cat/ProceduralCat";
import { useCallback } from "react";
import type { Group } from "three";

export function Character({
  position = DEFAULT_CHARACTER_POSITION,
  scale = CAT_SCALE,
  target,
  onTargetReached,
  groupRefExternal,
}: CharacterProps) {
  const { groupRef, animRef, whiskerRefs } = useCharacter({
    position,
    target,
    onTargetReached,
  });

  // 내부 이동 ref와 부모 전달용 ref를 동시에 연결
  const handleGroupRef = useCallback(
    (node: Group | null) => {
      groupRef.current = node;
      if (!groupRefExternal) return;
      if (typeof groupRefExternal === "function") {
        groupRefExternal(node);
        return;
      }
      groupRefExternal.current = node;
    },
    [groupRef, groupRefExternal],
  );

  return (
    <group ref={handleGroupRef} scale={scale} dispose={null}>
      <group ref={animRef}>
        <ProceduralCat whiskerRefs={[...whiskerRefs]} />
      </group>
    </group>
  );
}
