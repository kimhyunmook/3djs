import type { MoodBranch } from "./mood";

/** 웃는 눈(arc) 곡선 포인트 */
export type ArcEyePoint = {
  x: number;
  y: number;
  z: number;
};

/** 웃는 눈(arc) 설정 */
export type ArcEyeConfig = {
  points: readonly ArcEyePoint[];
  tubeRadius: number;
};

/** 눈 표정 설정 */
export type EyeExpression = {
  /** dot: 동그란 눈, arc: 웃는 눈 */
  shape: "dot" | "arc";
  scale: [number, number, number];
  radius: number;
  yOffset: number;
  rotation: [number, number, number];
  /** shape가 arc일 때 사용하는 곡선 설정 */
  arc?: ArcEyeConfig;
};

/** 입 곡선 포인트 (faceZ 기준 상대값) */
export type MouthPoint = {
  x: number;
  y: number;
  zDelta: number;
};

/** 입 표정 설정 */
export type MouthExpression = {
  points: readonly MouthPoint[];
  tubeRadius: number;
};

/** 기분 구간에 맞는 눈 표정을 반환합니다. */
export function getEyeExpression(
  expressions: Record<MoodBranch, EyeExpression>,
  moodBranch: MoodBranch,
): EyeExpression {
  return expressions[moodBranch];
}

/** 기분 구간에 맞는 입 표정을 반환합니다. */
export function getMouthExpression(
  expressions: Record<MoodBranch, MouthExpression>,
  moodBranch: MoodBranch,
): MouthExpression {
  return expressions[moodBranch];
}
