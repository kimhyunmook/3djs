import { GROUND_Y } from "./config";

/** 방 바닥 한 변 길이 (Floor·Ceiling·벽 공통) */
export const ROOM_SIZE = 24;

/** 방 중심에서 바닥/벽 가장자리까지 거리 */
export const ROOM_HALF_EXTENT = ROOM_SIZE / 2;

/** @deprecated ROOM_HALF_EXTENT 사용 */
export const ROOM_HALF_SIZE = ROOM_HALF_EXTENT;

/** 벽 높이 */
export const WALL_HEIGHT = 4;

/** 벽 두께 */
export const WALL_THICKNESS = 0.2;

/** 바닥·벽 기본 색상 (따뜻한 실내 톤) */
export const ROOM_SURFACE_COLOR = "#f5efe6";

/** 천장 색상 */
export const ROOM_CEILING_COLOR = "#faf7f2";

/** 캔버스·실내 배경색 */
export const INDOOR_BG_COLOR = "#ebe4d9";

/** 실내 조명 색상 (밝고 부드러운 낮 빛) */
export const SUNLIGHT_COLOR = "#fffef8";

/** 벽 중심 Y (바닥 기준) */
export const WALL_CENTER_Y = GROUND_Y + WALL_HEIGHT / 2;
