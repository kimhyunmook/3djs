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
import { Experience } from "./Experience";

export default function SceneCanvas() {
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
        style={{ width: "100%", height: "100%", background: "#ffffff" }}
      >
        <color attach="background" args={["#ffffff"]} />
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />
        <Suspense fallback={null}>
          <Experience />
          <Preload all />
        </Suspense>
      </Canvas>
      <Loader
        containerStyles={{
          background: "rgba(255, 255, 255, 0.85)",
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
