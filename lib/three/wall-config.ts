import {
  ROOM_HALF_SIZE,
  WALL_CENTER_Y,
  WALL_HEIGHT,
  WALL_THICKNESS,
} from "./environment-config";

export type WallMeshConfig = {
  position: [number, number, number];
  size: [number, number, number];
};

/** Walls.tsx 메시와 동일한 벽 배치·크기 정의 */
export function getWallMeshConfigs(): WallMeshConfig[] {
  const roomSize = ROOM_HALF_SIZE * 2;
  const wallOffset = ROOM_HALF_SIZE + WALL_THICKNESS / 2;

  return [
    {
      position: [0, WALL_CENTER_Y, -wallOffset],
      size: [roomSize + WALL_THICKNESS * 2, WALL_HEIGHT, WALL_THICKNESS],
    },
    {
      position: [-wallOffset, WALL_CENTER_Y, 0],
      size: [WALL_THICKNESS, WALL_HEIGHT, roomSize],
    },
    {
      position: [wallOffset, WALL_CENTER_Y, 0],
      size: [WALL_THICKNESS, WALL_HEIGHT, roomSize],
    },
  ];
}

export type WallCollider = {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
};

/** 벽 메시의 XZ 평면 충돌 박스 */
export function getWallColliders(): WallCollider[] {
  return getWallMeshConfigs().map(({ position, size }) => ({
    minX: position[0] - size[0] / 2,
    maxX: position[0] + size[0] / 2,
    minZ: position[2] - size[2] / 2,
    maxZ: position[2] + size[2] / 2,
  }));
}
