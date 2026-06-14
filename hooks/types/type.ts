import type { RefObject } from "react";
import type { AnimationClip, Group, Object3D } from "three";
import type { MoodBranch } from "@/lib/character/mood";

export type UseCharacterMovementOptions = {
  groupRef: RefObject<Group | null>;
  playAnimation: (name: string) => void;
  position: [number, number, number];
  target?: [number, number, number] | null;
  onTargetReached?: (position: [number, number, number]) => void;
  /** 밥먹기 중이면 이동을 멈춥니다. */
  isEatingRef?: RefObject<boolean>;
  /** 기분이 0이면 이동을 멈춥니다. */
  moodRef?: RefObject<number>;
  moveSpeed?: number;
  arrivalThreshold?: number;
  walkAnimation?: string;
  idleAnimation?: string;
};

export type UseMoodGaugeOptions = {
  initialMood?: number;
  initialSatiety?: number;
  minMood?: number;
  maxMood?: number;
  minSatiety?: number;
  maxSatiety?: number;
  satietyDecreaseIntervalMs?: number;
  moodDecreasePerSatietyLoss?: number;
  /** 포만감이 0일 때 기분 감소 주기(ms) */
  emptySatietyMoodDecreaseIntervalMs?: number;
  /** 포만감이 0일 때 주기당 기분 감소량 */
  emptySatietyMoodDecreaseAmount?: number;
};

export type UseCharacterAnimationOptions = {
  groupRef: RefObject<Group | null>;
  animations: AnimationClip[];
  initialAnimation: string;
  fadeDuration?: number;
};

export type UseCharacterAnimationReturn = {
  playAnimation: (name: string) => void;
};

export type UseCharacterModelOptions = {
  modelPath?: string;
};

export type UseCharacterModelReturn = {
  clone: Object3D;
  animations: AnimationClip[];
};

export type UseAutoSpeechOptions = {
  mood: number;
  /** 캐릭터별 기분 구간 자동 대사 목록 */
  autoSpeechByMood: Record<MoodBranch, readonly string[]>;
  enabled?: boolean;
  minIntervalMs?: number;
  maxIntervalMs?: number;
};

export type UseMoodBranchFlashOptions = {
  moodBranch: MoodBranch;
  /** 플래시 재생 가능한 기분 구간 */
  flashableBranches: readonly MoodBranch[];
  /** 플래시 꺼짐 상태 구간 */
  inactiveBranch: MoodBranch;
  /** 플래시 켜짐 상태 구간 */
  activeBranch: MoodBranch;
  /** 표정 유지 시간 최소값(ms) */
  minHoldMs?: number;
  /** 표정 유지 시간 최대값(ms) */
  maxHoldMs?: number;
  /** 표정 재생 간격 최소값(ms) */
  minIntervalMs?: number;
  /** 표정 재생 간격 최대값(ms) */
  maxIntervalMs?: number;
};

export type UseProceduralAnimationOptions = {
  animRef: RefObject<Group | null>;
  isMovingRef: RefObject<boolean>;
  /** 밥먹기 모션 재생 여부 */
  isEatingRef?: RefObject<boolean>;
  /** 밥먹기 모션 시작 시각(초) */
  eatingStartTimeRef?: RefObject<number>;
  /** 밥먹기 모션 지속 시간(초) */
  eatingDurationSec?: number;
  /** 현재 기분 수치 */
  moodRef?: RefObject<number>;
  whiskerRefs?: RefObject<Group | null>[];
};

export type UseRandomWanderOptions = {
  enabled: boolean;
  y: number;
  minDelayMs?: number;
  maxDelayMs?: number;
  padding?: number;
};
