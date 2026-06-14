/** 말풍선이 화면에 유지되는 공통 시간(ms) */
export const SPEECH_BUBBLE_DURATION_MS = 4000;

/** 자동 대사 생성 최소 간격(ms) */
export const AUTO_SPEECH_MIN_INTERVAL_MS = 8000;

/** 자동 대사 생성 최대 간격(ms) */
export const AUTO_SPEECH_MAX_INTERVAL_MS = 20000;

/** 자동 대사 다음 예약까지 랜덤 지연(ms) */
export function getRandomAutoSpeechDelay(
  minMs = AUTO_SPEECH_MIN_INTERVAL_MS,
  maxMs = AUTO_SPEECH_MAX_INTERVAL_MS,
): number {
  return minMs + Math.random() * (maxMs - minMs);
}

/** 수동 말풍선 종료 후 자동 대사가 다시 나오기까지 대기(ms) */
export function getAutoSpeechDelayAfterManualSpeech(
  minMs = AUTO_SPEECH_MIN_INTERVAL_MS,
  maxMs = AUTO_SPEECH_MAX_INTERVAL_MS,
): number {
  return SPEECH_BUBBLE_DURATION_MS + getRandomAutoSpeechDelay(minMs, maxMs);
}
