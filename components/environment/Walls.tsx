"use client";

import {
  ROOM_HALF_SIZE,
  ROOM_SURFACE_COLOR,
  WALL_CENTER_Y,
  WALL_HEIGHT,
  WALL_THICKNESS,
} from "@/lib/three/environment-config";

type WallProps = {
  position: [number, number, number];
  size: [number, number, number];
};

/** 단일 벽 메시 */
function Wall({ position, size }: WallProps) {
  return (
    <mesh position={position} receiveShadow castShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={ROOM_SURFACE_COLOR} />
    </mesh>
  );
}

/** 뒤·좌·우 3면 벽으로 방 공간을 구성 */
export function Walls() {
  const roomSize = ROOM_HALF_SIZE * 2;
  const wallOffset = ROOM_HALF_SIZE + WALL_THICKNESS / 2;

  return (
    <group>
      <Wall
        position={[0, WALL_CENTER_Y, -wallOffset]}
        size={[roomSize + WALL_THICKNESS * 2, WALL_HEIGHT, WALL_THICKNESS]}
      />
      <Wall
        position={[-wallOffset, WALL_CENTER_Y, 0]}
        size={[WALL_THICKNESS, WALL_HEIGHT, roomSize]}
      />
      <Wall
        position={[wallOffset, WALL_CENTER_Y, 0]}
        size={[WALL_THICKNESS, WALL_HEIGHT, roomSize]}
      />
    </group>
  );
}
