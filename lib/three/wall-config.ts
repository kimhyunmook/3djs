import { GROUND_Y } from "./config";
import {
  ROOM_HALF_EXTENT,
  ROOM_SIZE,
  WALL_CENTER_Y,
  WALL_HEIGHT,
  WALL_THICKNESS,
} from "./environment-config";
import {
  getBackWallCenterZ,
  getWindowCenterY,
  WINDOW_CENTER_X,
  WINDOW_HEIGHT,
  WINDOW_WIDTH,
} from "./window-config";

export type WallMeshConfig = {
  position: [number, number, number];
  size: [number, number, number];
};

/** 뒤쪽 벽 중심 Z */
export { getBackWallCenterZ } from "./window-config";

/** 좌·우 벽 중심 X (±) */
export function getSideWallCenterX(side: "left" | "right") {
  const offset = ROOM_HALF_EXTENT + WALL_THICKNESS / 2;
  return side === "left" ? -offset : offset;
}

/** 창문 주변을 뚫은 뒤쪽 벽 조각 목록 */
function getBackWallSegmentConfigs(): WallMeshConfig[] {
  const backWallCenterZ = getBackWallCenterZ();
  const windowCenterY = getWindowCenterY();
  const windowHalfWidth = WINDOW_WIDTH / 2;
  const windowHalfHeight = WINDOW_HEIGHT / 2;
  const windowLeft = WINDOW_CENTER_X - windowHalfWidth;
  const windowRight = WINDOW_CENTER_X + windowHalfWidth;
  const windowBottom = windowCenterY - windowHalfHeight;
  const windowTop = windowCenterY + windowHalfHeight;

  const xMin = -ROOM_HALF_EXTENT - WALL_THICKNESS;
  const xMax = ROOM_HALF_EXTENT + WALL_THICKNESS;
  const floorY = GROUND_Y;
  const ceilingY = GROUND_Y + WALL_HEIGHT;

  return [
    // 창문 왼쪽 벽면
    {
      position: [(xMin + windowLeft) / 2, WALL_CENTER_Y, backWallCenterZ],
      size: [windowLeft - xMin, WALL_HEIGHT, WALL_THICKNESS],
    },
    // 창문 오른쪽 벽면
    {
      position: [(windowRight + xMax) / 2, WALL_CENTER_Y, backWallCenterZ],
      size: [xMax - windowRight, WALL_HEIGHT, WALL_THICKNESS],
    },
    // 창문 상단 린텔
    {
      position: [
        WINDOW_CENTER_X,
        (windowTop + ceilingY) / 2,
        backWallCenterZ,
      ],
      size: [WINDOW_WIDTH, ceilingY - windowTop, WALL_THICKNESS],
    },
    // 창문 하단 셀(창턱 아래 벽)
    {
      position: [
        WINDOW_CENTER_X,
        (floorY + windowBottom) / 2,
        backWallCenterZ,
      ],
      size: [WINDOW_WIDTH, windowBottom - floorY, WALL_THICKNESS],
    },
  ];
}

/** Background.tsx 벽 메시와 동일한 벽 배치·크기 정의 */
export function getWallMeshConfigs(): WallMeshConfig[] {
  const sideWallCenterXLeft = getSideWallCenterX("left");
  const sideWallCenterXRight = getSideWallCenterX("right");

  return [
    ...getBackWallSegmentConfigs(),
    {
      position: [sideWallCenterXLeft, WALL_CENTER_Y, 0],
      size: [WALL_THICKNESS, WALL_HEIGHT, ROOM_SIZE],
    },
    {
      position: [sideWallCenterXRight, WALL_CENTER_Y, 0],
      size: [WALL_THICKNESS, WALL_HEIGHT, ROOM_SIZE],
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
