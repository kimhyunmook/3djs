"use client";

import useMoodBranchFlash from "@/hooks/useMoodBranchFlash";
import { getMoodBranch } from "@/lib/character/mood";
import { CAT_COLORS } from "@/lib/three/cat-config";
import { type RefObject } from "react";
import OutlineMesh from "../common/OutlineMash";
import CatEar from "./components/ear";
import CatEye from "./components/eye";
import CatMouth from "./components/mouth";
import CatWhiskers from "./components/whisker";
import { catEyeFlashConfig } from "./lib/eyeFlash";

// 머리 타원 비율 — 가로(X) 넓게, 세로(Y) 납작하게
const HEAD_RADIUS = 0.52;
const HEAD_SCALE: [number, number, number] = [1.15, 0.92, 1];
const OUTLINE_INFLATE = 1.05; // BackSide 외곽선이 몸체보다 살짝 바깥으로 나오도록

// 얼굴 부품들이 머리 표면에 자연스럽게 위치하도록 Z축 값을 전반적으로 올렸습니다.
const FACE_Z = 0.515;

type ProceduralCatProps = {
  /** 현재 기분 수치 (0~100) */
  mood: number;
  whiskerRefs?: RefObject<import("three").Group | null>[];
};

export function Cat({ mood, whiskerRefs }: ProceduralCatProps) {
  // 기분 수치를 구간으로 변환해 눈·입 표정에 공통 적용
  const moodBranch = getMoodBranch(mood);
  // good/great 구간에서는 good 눈을 기본으로 두고 랜덤 간격으로 great 눈 표정을 재생
  const eyeMoodBranch = useMoodBranchFlash({
    moodBranch,
    ...catEyeFlashConfig,
  });

  return (
    <group position={[0, 0.52, 0]}>
      {/* 머리 외곽선  */}
      <OutlineMesh
        scale={[
          HEAD_SCALE[0] * OUTLINE_INFLATE,
          HEAD_SCALE[1] * OUTLINE_INFLATE,
          HEAD_SCALE[2] * OUTLINE_INFLATE,
        ]}
        color={CAT_COLORS.outline}
      >
        <sphereGeometry args={[HEAD_RADIUS, 32, 32]} />
      </OutlineMesh>

      {/* 머리 */}
      <mesh scale={HEAD_SCALE} castShadow={false} receiveShadow={false}>
        <sphereGeometry args={[HEAD_RADIUS, 32, 32]} />
        <meshToonMaterial color={CAT_COLORS.body} />
      </mesh>

      {/* 왼쪽 귀 */}
      <CatEar position={[-0.34, 0.38, 0.02]} rotation={[0, 0, 0.35]} />

      {/* 오른쪽 귀 */}
      <CatEar position={[0.34, 0.38, 0.02]} rotation={[0, 0, -0.35]} />

      {/* 눈 — good/great 구간은 good 기본 + 랜덤 great 플래시 */}
      <CatEye x={-0.14} faceZ={FACE_Z} moodBranch={eyeMoodBranch} />
      <CatEye x={0.14} faceZ={FACE_Z} moodBranch={eyeMoodBranch} />

      {/* 입 — 기분 구간별 표정 */}
      <CatMouth faceZ={FACE_Z} moodBranch={moodBranch} />

      {/* 수염 */}
      <CatWhiskers faceZ={FACE_Z} whiskerRefs={whiskerRefs} />

    </group>
  );
}
