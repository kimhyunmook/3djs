"use client";

import { GROUND_Y } from "@/lib/three/config";
import {
  ROOM_SIZE,
  ROOM_SURFACE_COLOR,
} from "@/lib/three/environment-config";
import type { FloorKind, FloorMaterialConfig } from "./kind";
import { useWoodPlankMaterial } from "./kind";

type FloorProps = {
  /** Floor에서 사용할 바닥 종류 (기본값: basic) */
  kind?: FloorKind;
};

/** 클릭 이동용 바닥과 동일한 높이의 보이는 바닥 메시 및 격자 시트 */
export function Floor({ kind = "basic" }: FloorProps) {
  const roomSize = ROOM_SIZE;
  const woodPlankMaterial = useWoodPlankMaterial(roomSize);
  // basic은 Floor 루트에서 관리하는 기본 머티리얼입니다.
  const baseMaterial: FloorMaterialConfig = {
    color: ROOM_SURFACE_COLOR || "#eeeeee",
    roughness: 0.7, // 너무 반사되지 않게 매트한 느낌 조절
    metalness: 0.1,
  };
  // 선택된 kind가 있으면 기본값 위에 오버라이드합니다.
  const kindMaterial = kind === "woodPlank" ? woodPlankMaterial : undefined;

  return (
    <group>
      {/* 1. 기본 바닥 판 (그림자를 받고 기본 색상을 채워줌) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, GROUND_Y, 0]}>
        <planeGeometry args={[roomSize, roomSize]} />
        <meshStandardMaterial
          color={kindMaterial?.color ?? baseMaterial.color}
          map={kindMaterial?.map}
          roughnessMap={kindMaterial?.roughnessMap}
          roughness={kindMaterial?.roughness ?? baseMaterial.roughness}
          metalness={kindMaterial?.metalness ?? baseMaterial.metalness}
        />
      </mesh>
    </group>
  );
}
