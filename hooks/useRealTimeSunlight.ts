"use client";

import {
  calculateRealTimeSunlight,
  type RealTimeSunlightState,
} from "@/lib/three/realTimeSunlight";
import { useEffect, useState } from "react";

const UPDATE_INTERVAL_MS = 30_000;

/** 로컬 시각 기준 실시간 햇빛 상태 (30초마다 갱신) */
export default function useRealTimeSunlight(): RealTimeSunlightState {
  const [sunlight, setSunlight] = useState<RealTimeSunlightState>(() =>
    calculateRealTimeSunlight(),
  );

  useEffect(() => {
    const update = () => setSunlight(calculateRealTimeSunlight());
    update();
    const timer = setInterval(update, UPDATE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  return sunlight;
}
