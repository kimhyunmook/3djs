import { getMoodBranch, type MoodBranch } from "./mood";

/** 배열에서 무작위 항목 하나를 반환합니다. */
export function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

/** 기분 구간별 자동 대사 목록에서 무작위 대사를 반환합니다. */
export function getRandomAutoSpeech(
  mood: number,
  autoSpeechByMood: Record<MoodBranch, readonly string[]>,
): string {
  const branch = getMoodBranch(mood);
  return pickRandom(autoSpeechByMood[branch]);
}
