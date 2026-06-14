import { GROUND_Y } from "./config";
import { WALL_HEIGHT } from "./environment-config";
import { getWindowPlacement } from "./window-config";

/** 하루 시간대 구간 */
export type SunPeriod = "night" | "dawn" | "morning" | "noon" | "afternoon" | "sunset";

/** 실시간 햇빛 계산 결과 */
export type RealTimeSunlightState = {
  period: SunPeriod;
  timeLabel: string;
  /** 태양광(directional) 사용 여부 */
  isDaylight: boolean;
  sunPosition: [number, number, number];
  sunIntensity: number;
  sunColor: string;
  ambientIntensity: number;
  ambientColor: string;
  hemisphereIntensity: number;
  skyColor: string;
  groundColor: string;
  windowSkyColor: string;
};

const SUNRISE_HOUR = 6;
const SUNSET_HOUR = 19;

/** 시간대 구간 한글 라벨 */
export const SUN_PERIOD_LABEL: Record<SunPeriod, string> = {
  night: "밤",
  dawn: "새벽",
  morning: "아침",
  noon: "낮",
  afternoon: "오후",
  sunset: "노을",
};

/** 0~1 범위로 값을 고정 */
function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

/** Date를 소수 시간(0~24)으로 변환 */
function getHourDecimal(date: Date) {
  return date.getHours() + date.getMinutes() / 60 + date.getSeconds() / 3600;
}

/** 현재 시각 기준 시간대 구간 판별 */
function getSunPeriod(hour: number): SunPeriod {
  if (hour < SUNRISE_HOUR || hour >= SUNSET_HOUR) return "night";
  if (hour < 8) return "dawn";
  if (hour < 11) return "morning";
  if (hour < 14) return "noon";
  if (hour < 17) return "afternoon";
  return "sunset";
}

/** 로컬 시각 기준 햇빛·실내 조명 상태 계산 */
export function calculateRealTimeSunlight(
  date: Date = new Date(),
): RealTimeSunlightState {
  const hour = getHourDecimal(date);
  const period = getSunPeriod(hour);
  const { centerX, outerFaceZ } = getWindowPlacement();
  const timeLabel = date.toLocaleTimeString("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  if (period === "night") {
    return {
      period,
      timeLabel,
      isDaylight: false,
      sunPosition: [centerX, GROUND_Y + WALL_HEIGHT, outerFaceZ - 5],
      sunIntensity: 0,
      sunColor: "#fffef8",
      ambientIntensity: 0.38,
      ambientColor: "#64748b",
      hemisphereIntensity: 0.18,
      skyColor: "#1e293b",
      groundColor: "#334155",
      windowSkyColor: "#1e3a5f",
    };
  }

  // 일출~일몰: 창문(-Z) 방향 태양 궤적
  const dayProgress = clamp(
    (hour - SUNRISE_HOUR) / (SUNSET_HOUR - SUNRISE_HOUR),
    0,
    1,
  );
  const elevation = Math.sin(dayProgress * Math.PI) * (Math.PI / 2.8);
  const azimuth = (dayProgress - 0.5) * 1.4;

  const sunX = centerX + Math.sin(azimuth) * 5;
  const sunY = GROUND_Y + 3 + Math.sin(elevation) * 15;
  const sunZ = outerFaceZ - Math.cos(elevation) * 10;

  let sunColor = "#fffef8";
  let sunIntensity = 0.95;
  let ambientIntensity = 0.48;
  let ambientColor = "#fffaf8";
  let hemisphereIntensity = 0.35;
  let skyColor = "#ffffff";
  let groundColor = "#f5efe6";
  let windowSkyColor = "#fffef5";

  switch (period) {
    case "dawn":
      sunColor = "#ffd4a3";
      sunIntensity = 0.55;
      ambientIntensity = 0.42;
      windowSkyColor = "#ffe8c8";
      break;
    case "morning":
      sunColor = "#fff4e8";
      sunIntensity = 0.82;
      windowSkyColor = "#fff8ee";
      break;
    case "noon":
      sunColor = "#ffffff";
      sunIntensity = 1.05;
      ambientIntensity = 0.5;
      windowSkyColor = "#ffffff";
      break;
    case "afternoon":
      sunColor = "#fff0dc";
      sunIntensity = 0.9;
      windowSkyColor = "#fff5e8";
      break;
    case "sunset":
      sunColor = "#ffb080";
      sunIntensity = 0.6;
      ambientIntensity = 0.45;
      ambientColor = "#fff0e8";
      windowSkyColor = "#ffd0a0";
      hemisphereIntensity = 0.28;
      break;
  }

  return {
    period,
    timeLabel,
    isDaylight: true,
    sunPosition: [sunX, sunY, sunZ],
    sunIntensity,
    sunColor,
    ambientIntensity,
    ambientColor,
    hemisphereIntensity,
    skyColor,
    groundColor,
    windowSkyColor,
  };
}
