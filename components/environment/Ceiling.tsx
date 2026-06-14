"use client";

import { GROUND_Y } from "@/lib/three/config";
import {
  ROOM_CEILING_COLOR,
  ROOM_SIZE,
  WALL_HEIGHT,
} from "@/lib/three/environment-config";

/** 방 상단 천장 판 */
export function Ceiling() {
  const roomSize = ROOM_SIZE;

  return (
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, GROUND_Y + WALL_HEIGHT, 0]}>
      <planeGeometry args={[roomSize, roomSize]} />
      <meshStandardMaterial color={ROOM_CEILING_COLOR} roughness={0.92} />
    </mesh>
  );
}
