import type { Group } from "three";

export type CharacterProps = {
  animation?: string;
  position?: [number, number, number];
  scale?: number;
  target?: [number, number, number] | null;
  onTargetReached?: (position: [number, number, number]) => void;
  /** 캐릭터 루트 그룹이 마운트/언마운트될 때 호출됩니다. */
  onGroupRef?: (node: Group | null) => void;
};
