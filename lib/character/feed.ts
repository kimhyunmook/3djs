/** 밥먹기 모션 재생 시간(ms) */
export const EATING_DURATION_MS = 2600;

/** 밥을 줬을 때 캐릭터가 말하는 대사 목록 */
export const feedSpeechLines = [
  // "냠냠! 맛있어!",
  "음~ 배불 티비~!",
  // "오늘 밥도 최고야!",
  // "배불러~ 기분이 좋아졌어!",
  // "역시 밥이 최고야!",
] as const;

/** 포만감이 높아 식사를 거부할 때 캐릭터가 말하는 대사 목록 */
export const feedRefusalSpeechLines = [
  "지금은 배가 너무 불러...",
  "더는 못 먹겠어 냥!",
  "아직 포만감이 높아서 괜찮아~",
  "지금은 식사 안 해도 돼!",
  "조금 이따가 먹을게!",
] as const;

/** 밥주기 대사 중 하나를 무작위로 반환합니다. */
export function getRandomFeedSpeech(): string {
  const index = Math.floor(Math.random() * feedSpeechLines.length);
  return feedSpeechLines[index];
}

/** 식사 거부 대사 중 하나를 무작위로 반환합니다. */
export function getRandomFeedRefusalSpeech(): string {
  const index = Math.floor(Math.random() * feedRefusalSpeechLines.length);
  return feedRefusalSpeechLines[index];
}
