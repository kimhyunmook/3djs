"use client";

import type { WallKind, WallMaterialConfig } from "./kind";
import { getBasicWallMaterial } from "./kind";

type WallProps = {
  position: [number, number, number];
  size: [number, number, number];
  /** Wall에서 사용할 벽 종류 (기본값: basic) */
  kind?: WallKind;
};

/** kind에 맞는 벽 머티리얼 설정을 반환합니다. */
function getWallMaterialByKind(kind: WallKind): WallMaterialConfig {
  switch (kind) {
    case "basic":
    default:
      return getBasicWallMaterial();
  }
}

/** 단일 벽 메시 */
export function Wall({ position, size, kind = "basic" }: WallProps) {
  const material = getWallMaterialByKind(kind);

  return (
    <mesh position={position} receiveShadow castShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={material.color}
        map={material.map}
        roughnessMap={material.roughnessMap}
        roughness={material.roughness}
        metalness={material.metalness}
      />
    </mesh>
  );
}
