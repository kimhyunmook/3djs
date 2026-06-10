export const MODEL_PATH = "/models/robot.glb";

export const DEFAULT_ANIMATION = "Idle";
export const WALK_ANIMATION = "Walking";

export const MOVE_SPEED = 2.5;
export const ARRIVAL_THRESHOLD = 0.08;

export const CANVAS_DPR: [number, number] = [1, 1.5];

export const SHADOW_MAP_SIZE = 612;

export const GROUND_Y = -0.5;

/** 캐릭터 기본 스폰 위치 (참조 안정성을 위해 상수로 관리) */
export const DEFAULT_CHARACTER_POSITION: [number, number, number] = [
  0,
  GROUND_Y,
  0,
];
