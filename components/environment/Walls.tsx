"use client";

import { ROOM_SURFACE_COLOR } from "@/lib/three/environment-config";
import { getWallMeshConfigs } from "@/lib/three/wall-config";

type WallProps = {
  position: [number, number, number];
  size: [number, number, number];
};

/** 단일 벽 메시 */
function Wall({ position, size }: WallProps) {
  return (
    <mesh position={position} receiveShadow castShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={ROOM_SURFACE_COLOR} roughness={0.88} />
    </mesh>
  );
}

/** 뒤·좌·우 3면 벽으로 방 공간을 구성 */
export function Walls() {
  return (
    <group>
      {getWallMeshConfigs().map((wall) => (
        <Wall key={`${wall.position.join("-")}`} {...wall} />
      ))}
    </group>
  );
}
