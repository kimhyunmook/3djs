"use client";

import { SHADOW_MAP_SIZE } from "@/lib/three/config";
import type { RealTimeSunlightState } from "@/lib/three/realTimeSunlight";

type RealTimeSunlightLightsProps = {
  /** 실시간 햇빛 상태 */
  sunlight: RealTimeSunlightState;
};

/** 실시간 시간대 기반 햇빛·하늘 조명 */
export function RealTimeSunlightLights({ sunlight }: RealTimeSunlightLightsProps) {
  if (!sunlight.isDaylight) {
    return (
      <hemisphereLight
        color={sunlight.skyColor}
        groundColor={sunlight.groundColor}
        intensity={sunlight.hemisphereIntensity}
      />
    );
  }

  return (
    <>
      <hemisphereLight
        color={sunlight.skyColor}
        groundColor={sunlight.groundColor}
        intensity={sunlight.hemisphereIntensity}
      />
      <directionalLight
        position={sunlight.sunPosition}
        intensity={sunlight.sunIntensity}
        color={sunlight.sunColor}
        castShadow
        shadow-mapSize={[SHADOW_MAP_SIZE, SHADOW_MAP_SIZE]}
        shadow-bias={-0.00008}
        shadow-camera-far={30}
        shadow-camera-left={-13}
        shadow-camera-right={13}
        shadow-camera-top={13}
        shadow-camera-bottom={-13}
      />
    </>
  );
}
