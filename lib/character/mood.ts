/** 기분 게이지 구간별 분류 */
export type MoodBranch = "great" | "good" | "okay" | "bad";

/** 기분 수치를 구간으로 변환합니다. */
export function getMoodBranch(mood: number): MoodBranch {
  if (mood >= 76) return "great";
  if (mood >= 51) return "good";
  if (mood >= 26) return "okay";
  return "bad";
}
