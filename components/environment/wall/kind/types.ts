import type { Texture } from "three";

/** 벽 재질에 덮어쓸 수 있는 속성 타입 */
export type WallMaterialConfig = {
  color?: string;
  roughness?: number;
  metalness?: number;
  map?: Texture;
  roughnessMap?: Texture;
};

/** Wall에서 선택 가능한 벽 종류 */
export type WallKind = "basic";
