import { GROUND_Y } from "./config";
import {
  ROOM_HALF_EXTENT,
  WALL_THICKNESS,
} from "./environment-config";

/** 창문 가로·세로 크기 */
export const WINDOW_WIDTH = 2.8;
export const WINDOW_HEIGHT = 2.0;

/** 바닥에서 창문 하단(창턱)까지 높이 */
export const WINDOW_SILL_HEIGHT = 0.95;

/** 뒤쪽 벽에서 창문 중심 X (약간 오른쪽으로 배치) */
export const WINDOW_CENTER_X = 2.5;

/** 창틀 두께 */
export const WINDOW_FRAME_THICKNESS = 0.08;

/** 뒤쪽 벽 중심 Z */
export function getBackWallCenterZ() {
  return -(ROOM_HALF_EXTENT + WALL_THICKNESS / 2);
}

/** 창문 중심 Y 좌표 */
export function getWindowCenterY() {
  return GROUND_Y + WINDOW_SILL_HEIGHT + WINDOW_HEIGHT / 2;
}

/** 창문·유리 배치에 쓰는 공통 좌표 */
export function getWindowPlacement() {
  const backWallCenterZ = getBackWallCenterZ();
  // 방 안쪽 벽면 Z
  const innerFaceZ = backWallCenterZ + WALL_THICKNESS / 2;
  const centerY = getWindowCenterY();

  return {
    centerX: WINDOW_CENTER_X,
    centerY,
    backWallCenterZ,
    innerFaceZ,
    outerFaceZ: backWallCenterZ - WALL_THICKNESS / 2,
  };
}

/** 방 이동 가능 반경 (벽 안쪽 여유 포함) */
export function getRoomMovementLimit(padding: number) {
  return Math.max(ROOM_HALF_EXTENT - padding, 0);
}
