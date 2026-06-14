import type { Group } from "three";

export type CharacterProps = {
  animation?: string;
  position?: [number, number, number];
  scale?: number;
  /** 현재 기분 수치 (0~100) */
  mood?: number;
  /** 랜덤 자동 이동 가능 여부 */
  canAutoMove?: boolean;
  /** 밥주기 성공 시 증가해 먹기 모션을 트리거합니다. */
  feedActionKey?: number;
  target?: [number, number, number] | null;
  onTargetReached?: (position: [number, number, number]) => void;
  /** 캐릭터 루트 그룹이 마운트/언마운트될 때 호출됩니다. */
  onGroupRef?: (node: Group | null) => void;
};
