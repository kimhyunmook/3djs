"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  AdaptiveDpr,
  AdaptiveEvents,
  Loader,
  Preload,
} from "@react-three/drei";
import { CANVAS_DPR } from "@/lib/three/config";
import { INDOOR_BG_COLOR } from "@/lib/three/environment-config";
import { Experience } from "./Experience";

type SceneCanvasProps = {
  /** 현재 기분 수치 (0~100) */
  mood: number;
  /** 랜덤 자동 이동 가능 여부 */
  canAutoMove: boolean;
  /** 천장 햇빛 조명 켜짐 여부 */
  isSunlightOn: boolean;
  /** 밥주기 성공 시 증가해 먹기 모션을 트리거합니다. */
  feedActionKey?: number;
};

export default function SceneCanvas({
  mood,
  canAutoMove,
  isSunlightOn,
  feedActionKey = 0,
}: SceneCanvasProps) {
  return (
    <>
      <Canvas
        shadows
        dpr={CANVAS_DPR}
        camera={{ position: [0, 1.5, 4.8], fov: 50, near: 0.1, far: 100 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: false,
        }}
        style={{ width: "100%", height: "100%", background: INDOOR_BG_COLOR }}
      >
        <color attach="background" args={[INDOOR_BG_COLOR]} />
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />
        <Suspense fallback={null}>
          <Experience
            mood={mood}
            canAutoMove={canAutoMove}
            isSunlightOn={isSunlightOn}
            feedActionKey={feedActionKey}
          />
          <Preload all />
        </Suspense>
      </Canvas>
      <Loader
        containerStyles={{
          background: "rgba(235, 228, 217, 0.85)",
        }}
        innerStyles={{
          width: "160px",
          height: "2px",
          background: "#27272a",
        }}
        barStyles={{
          background: "#fafafa",
        }}
        dataInterpolation={(p) => `캐릭터 로딩 ${p.toFixed(0)}%`}
      />
    </>
  );
}
