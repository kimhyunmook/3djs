/** 훈육 후 기분이 좋아졌을 때 대사 */
const positiveDisciplineSpeechLines = [
  "알겠어! 다음엔 더 잘할게!",
  "훈육 덕분에 기분이 좋아졌어!",
  "칭찬받은 것 같아서 뿌듯해!",
  "열심히 훈련할게!",
] as const;

/** 훈육 후 기분이 나빠졌을 때 대사 */
const negativeDisciplineSpeechLines = [
  "으... 너무 혼났어.",
  "훈육은 좋은데 기분이 가라앉았어.",
  "조금 속상해...",
  "다음엔 안 그럴게...",
] as const;

/** 훈육 후 기분 변화가 거의 없을 때 대사 */
const neutralDisciplineSpeechLines = [
  "음... 뭐 그럭저럭?",
  "훈육 끝! 별일 없었어.",
  "알겠다는 표정만 지었어.",
] as const;

/** 훈육 결과 변화량에 맞는 대사를 반환합니다. */
export function getDisciplineSpeech(delta: number): string {
  const lines =
    delta > 0
      ? positiveDisciplineSpeechLines
      : delta < 0
        ? negativeDisciplineSpeechLines
        : neutralDisciplineSpeechLines;
  const index = Math.floor(Math.random() * lines.length);
  return lines[index];
}
