"use client";

import { CAT_COLORS } from "@/lib/three/cat-config";
import { type RefObject } from "react";
import OutlineMesh from "../common/OutlineMash";
import CatEar from "./components/ear";
import CatEye from "./components/eye";
import CatMouth from "./components/mouth";

// 머리 타원 비율 — 가로(X) 넓게, 세로(Y) 납작하게
const HEAD_RADIUS = 0.52;
const HEAD_SCALE: [number, number, number] = [1.15, 0.92, 1];
const OUTLINE_INFLATE = 1.05; // BackSide 외곽선이 몸체보다 살짝 바깥으로 나오도록

// 얼굴 부품들이 머리 표면에 자연스럽게 위치하도록 Z축 값을 전반적으로 올렸습니다.
const FACE_Z = 0.515;

type ProceduralCatProps = {
  whiskerRefs?: RefObject<import("three").Group | null>[];
};

export function ProceduralCat({ whiskerRefs }: ProceduralCatProps) {
  const whiskerAngles = [-0.15, 0, 0.15];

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
      <mesh receiveShadow scale={HEAD_SCALE}>
        <sphereGeometry args={[HEAD_RADIUS, 32, 32]} />
        <meshToonMaterial color={CAT_COLORS.body} />
      </mesh>

      {/* 왼쪽 귀 */}
      <CatEar position={[-0.34, 0.38, 0.02]} rotation={[0, 0, 0.35]} />

      {/* 오른쪽 귀 */}
      <CatEar position={[0.34, 0.38, 0.02]} rotation={[0, 0, -0.35]} />

      {/* 눈 */}
      <CatEye x={-0.14} faceZ={FACE_Z} />
      <CatEye x={0.14} faceZ={FACE_Z} />

      {/* 입 — w 곡선 */}
      <CatMouth faceZ={FACE_Z} />

      {/* 수염 */}
      {([-1.3, 1.3] as const).map((side, sideIndex) => (
        <group
          key={side}
          ref={whiskerRefs?.[sideIndex]}
          position={[side * 0.16, 0.06, FACE_Z - 0.01]}
        >
          {whiskerAngles.map((angle, i) => (
            <mesh
              key={i}
              rotation={[angle, side * 0.4, 0]}
              position={[side * 0.14, (i - 1) * 0.05, -0.1]}
            >
              <boxGeometry args={[0.22, 0.018, 0.018]} />
              <meshToonMaterial color={CAT_COLORS.face} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}
