/** 캐릭터 고정 대사 */
export const message = {
  default: "냥? 그건 아직 잘 모르겠어. 다른 말 해볼래?",
  greeting: "안녕! 반가워. 오늘은 뭐 하고 싶어?",
  name: "나는 이 방을 지키는 고양이야. 편하게 말 걸어줘!",
  mood: "지금 기분은 최고야. 너랑 이야기하니까 더 좋아졌어.",
  help: "바닥을 클릭하면 내가 그쪽으로 걸어가. 스페이스를 누르면 카메라가 나를 따라와.",
  longtext:
    "hihihihihihihihiihihihihhihihihihhihihhihihihhihihhihihhihihihhihihihihhihihihhihihihhihihihhihihhihihhihihihhihihhihhihhihihihhihihhihihihhihihihhihhihihhihihhihihhihihhihihhihhihii",
} as const;

/** 사용자 입력에 맞는 캐릭터 대사를 반환합니다. */
export function getCharacterReply(input: string): string {
  const text = input.trim().toLowerCase();
  if (!text) return message.default;

  switch (true) {
    case text.includes("안녕") || text.includes("hello") || text.includes("hi"):
      return message.greeting;
    case text.includes("이름") ||
      text.includes("누구") ||
      text.includes("who are you"):
      return message.name;
    case text.includes("기분") ||
      text.includes("어때") ||
      text.includes("how are you"):
      return message.mood;
    case text.includes("도움") ||
      text.includes("help") ||
      text.includes("조작") ||
      text.includes("방법"):
      return message.help;
    case text.includes("긴글"):
      return message.longtext;
    default:
      return message.default;
  }
}
