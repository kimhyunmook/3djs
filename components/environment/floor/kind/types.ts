import type { Texture } from "three";

/** 바닥 재질에 덮어쓸 수 있는 속성 타입 */
export type FloorMaterialConfig = {
  color?: string;
  roughness?: number;
  metalness?: number;
  map?: Texture;
  roughnessMap?: Texture;
};

/** Floor에서 선택 가능한 바닥 종류 */
export type FloorKind = "basic" | "woodPlank";
