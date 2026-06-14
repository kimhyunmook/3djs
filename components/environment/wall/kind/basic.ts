import { ROOM_SURFACE_COLOR } from "@/lib/three/environment-config";
import type { WallMaterialConfig } from "./types";

/** 기본 실내 벽면 머티리얼 속성을 반환합니다. */
export function getBasicWallMaterial(): WallMaterialConfig {
  return {
    color: ROOM_SURFACE_COLOR,
    roughness: 0.88,
    metalness: 0.05,
  };
}
