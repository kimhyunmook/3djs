import { RefObject } from "react";
import type { Group } from "three";

export type UseCharacterMovementOptions = {
  groupRef: RefObject<Group | null>;
  playAnimation: (name: string) => void;
  position: [number, number, number];
  target?: [number, number, number] | null;
  onTargetReached?: (position: [number, number, number]) => void;
  moveSpeed?: number;
  arrivalThreshold?: number;
  walkAnimation?: string;
  idleAnimation?: string;
};
