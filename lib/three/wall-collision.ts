import { getWallColliders, type WallCollider } from "./wall-config";

/** 캐릭터 충돌 판정 반경 */
export const CHARACTER_COLLISION_RADIUS = 0.35;

/** 원(캐릭터)이 벽 AABB와 겹치는지 검사 */
function circleIntersectsAabb(
  x: number,
  z: number,
  radius: number,
  wall: WallCollider,
): boolean {
  const closestX = Math.max(wall.minX, Math.min(x, wall.maxX));
  const closestZ = Math.max(wall.minZ, Math.min(z, wall.maxZ));
  const dx = x - closestX;
  const dz = z - closestZ;
  return dx * dx + dz * dz < radius * radius;
}

/** 어떤 벽과도 충돌하는지 검사 */
function circleIntersectsAnyWall(
  x: number,
  z: number,
  radius: number,
): boolean {
  return getWallColliders().some((wall) =>
    circleIntersectsAabb(x, z, radius, wall),
  );
}

/** 이동 시 벽 충돌만 검사해 축별 슬라이딩 적용 */
export function resolveWallMovement(
  currentX: number,
  currentZ: number,
  nextX: number,
  nextZ: number,
  radius = CHARACTER_COLLISION_RADIUS,
): [number, number] {
  // X축 이동 먼저 시도
  let x = nextX;
  const z = currentZ;
  if (circleIntersectsAnyWall(x, z, radius)) {
    x = currentX;
  }

  // 이어서 Z축 이동 시도
  let zAfter = nextZ;
  if (circleIntersectsAnyWall(x, zAfter, radius)) {
    zAfter = currentZ;
  }

  return [x, zAfter];
}

/** 클릭 지점이 벽 안쪽이면 true */
export function isPointInsideWall(
  x: number,
  z: number,
  radius = CHARACTER_COLLISION_RADIUS,
): boolean {
  return circleIntersectsAnyWall(x, z, radius);
}
