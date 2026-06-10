import { GROUND_Y } from "./config";

/** 방 가로·세로 절반 크기 */
export const ROOM_HALF_SIZE = 6;

/** 벽 높이 */
export const WALL_HEIGHT = 4;

/** 벽 두께 */
export const WALL_THICKNESS = 0.2;

/** 바닥·벽 기본 색상 */
export const ROOM_SURFACE_COLOR = "#f4f4f5";

/** 벽 중심 Y (바닥 기준) */
export const WALL_CENTER_Y = GROUND_Y + WALL_HEIGHT / 2;
