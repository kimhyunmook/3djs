import type { MoodBranch } from "@/lib/character/mood";

/** good/great 구간에서 good·great 눈 표정을 번갈아 재생하는 설정 */
export const catEyeFlashConfig: {
  flashableBranches: readonly MoodBranch[];
  inactiveBranch: MoodBranch;
  activeBranch: MoodBranch;
} = {
  flashableBranches: ["good", "great"],
  inactiveBranch: "good",
  activeBranch: "great",
};
