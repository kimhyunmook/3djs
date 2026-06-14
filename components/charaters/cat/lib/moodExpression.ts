import type { MoodBranch } from "@/lib/character/mood";
import type {
  EyeExpression,
  MouthExpression,
} from "@/lib/character/moodExpression";

/** 고양이 기분 구간별 눈 표정 */
export const catEyeExpressionByMood: Record<MoodBranch, EyeExpression> = {
  great: {
    shape: "arc",
    scale: [1.1, 1, 0.4],
    radius: 0.1,
    yOffset: 0.078,
    rotation: [0, 0, 0],
    arc: {
      // 바깥 끝은 살짝 내려가고 중앙은 더 올려 ^ 형 눈웃음
      points: [
        { x: -0.024, y: -0.002, z: 0 },
        { x: -0.013, y: 0.013, z: 0.01 },
        { x: 0, y: 0.017, z: 0.015 },
        { x: 0.013, y: 0.013, z: 0.01 },
        { x: 0.024, y: -0.002, z: 0 },
      ],
      tubeRadius: 0.0065,
    },
  },
  good: {
    shape: "dot",
    scale: [1, 1, 0.4],
    radius: 0.026,
    yOffset: 0.06,
    rotation: [0, 0, 0],
  },
  okay: {
    shape: "dot",
    scale: [1, 0.45, 0.4],
    radius: 0.026,
    yOffset: 0.06,
    rotation: [0, 0, 0],
  },
  bad: {
    shape: "dot",
    scale: [1, 0.35, 0.4],
    radius: 0.024,
    yOffset: 0.055,
    rotation: [0.45, 0, 0],
  },
};

/** 고양이 기분 구간별 입 표정 */
export const catMouthExpressionByMood: Record<MoodBranch, MouthExpression> = {
  great: {
    points: [
      { x: -0.06, y: 0.01, zDelta: -0.01 },
      { x: -0.03, y: -0.02, zDelta: 0 },
      { x: 0, y: 0.01, zDelta: 0.005 },
      { x: 0.03, y: -0.02, zDelta: 0 },
      { x: 0.06, y: 0.01, zDelta: -0.01 },
    ],
    tubeRadius: 0.008,
  },
  good: {
    points: [
      { x: -0.06, y: 0.01, zDelta: -0.01 },
      { x: -0.03, y: -0.02, zDelta: 0 },
      { x: 0, y: 0.01, zDelta: 0.005 },
      { x: 0.03, y: -0.02, zDelta: 0 },
      { x: 0.06, y: 0.01, zDelta: -0.01 },
    ],
    tubeRadius: 0.008,
  },
  okay: {
    points: [
      { x: -0.06, y: -0.005, zDelta: -0.01 },
      { x: -0.03, y: -0.005, zDelta: 0 },
      { x: 0, y: -0.005, zDelta: 0.005 },
      { x: 0.03, y: -0.005, zDelta: 0 },
      { x: 0.06, y: -0.005, zDelta: -0.01 },
    ],
    tubeRadius: 0.007,
  },
  bad: {
    // 양 끝은 살짝 내려가고 중앙을 크게 올린 U자 스마일
    points: [
      { x: -0.01, y: 0.01, zDelta: -0.01 },
      { x: -0.03, y: -0.02, zDelta: 0 },
      { x: 0, y: 0.01, zDelta: 0.005 },
      { x: 0.03, y: -0.02, zDelta: 0 },
      { x: 0.01, y: 0.01, zDelta: -0.01 },
    ],
    tubeRadius: 0.008,
  },
};
