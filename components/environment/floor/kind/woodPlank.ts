"use client";

import { useEffect, useMemo } from "react";
import { CanvasTexture, RepeatWrapping } from "three";
import { ROOM_HALF_SIZE } from "@/lib/three/environment-config";
import type { FloorMaterialConfig } from "./types";

/** roomSize=ROOM_HALF_SIZE*4 일 때의 기준 텍스처 반복 횟수 */
const BASE_TEXTURE_REPEAT = 3;
/** 바닥 메시 기준 크기 (Floor.tsx의 roomSize 계산과 동일) */
const BASE_ROOM_SIZE = ROOM_HALF_SIZE * 4;

/** seed 기반으로 0~1 난수를 반환하는 결정적 노이즈 함수 */
function seededNoise(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

/** roomSize에 맞춰 텍스처 반복 횟수를 계산해 판자 크기를 일정하게 유지합니다. */
function getTextureRepeat(roomSize: number) {
  return BASE_TEXTURE_REPEAT * (roomSize / BASE_ROOM_SIZE);
}

/** 나무 판자 바닥에 필요한 머티리얼 속성을 생성합니다. */
export function useWoodPlankMaterial(roomSize: number): FloorMaterialConfig {
  const textureRepeat = useMemo(
    () => getTextureRepeat(roomSize),
    [roomSize],
  );
  // 나무 판자 색상/결/이음새를 그린 베이스 텍스처입니다.
  const woodColorMap = useMemo(() => {
    const size = 1024;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const plankCount = 8;
    const plankWidth = size / plankCount;
    const palette = ["#a56f42", "#9a653c", "#b37947", "#8f5d36"];

    for (let plankIndex = 0; plankIndex < plankCount; plankIndex += 1) {
      const x = plankIndex * plankWidth;
      ctx.fillStyle = palette[plankIndex % palette.length];
      ctx.fillRect(x, 0, plankWidth, size);

      // 판자 결 무늬(세로 방향)를 얇은 라인으로 여러 번 겹쳐 그립니다.
      for (let grainIndex = 0; grainIndex < 120; grainIndex += 1) {
        const seed = plankIndex * 1000 + grainIndex;
        const grainX = x + seededNoise(seed + 1) * plankWidth;
        const grainAlpha = 0.03 + seededNoise(seed + 2) * 0.08;
        ctx.fillStyle = `rgba(60, 35, 20, ${grainAlpha})`;
        ctx.fillRect(grainX, 0, 1 + seededNoise(seed + 3) * 2, size);
      }

      // 판자 경계선(이음새) 강조
      ctx.fillStyle = "rgba(35, 20, 10, 0.24)";
      ctx.fillRect(x, 0, 2, size);
    }

    const texture = new CanvasTexture(canvas);
    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;
    return texture;
  }, []);

  // 거칠기 맵: 약한 밝기 노이즈를 넣어 판자마다 반사 정도를 다르게 합니다.
  const woodRoughnessMap = useMemo(() => {
    const size = 512;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#aaaaaa";
    ctx.fillRect(0, 0, size, size);

    for (let i = 0; i < 3000; i += 1) {
      const lightness = 120 + seededNoise(i + 11) * 80;
      ctx.fillStyle = `rgb(${lightness}, ${lightness}, ${lightness})`;
      ctx.fillRect(
        seededNoise(i + 21) * size,
        seededNoise(i + 31) * size,
        1 + seededNoise(i + 41) * 2,
        1 + seededNoise(i + 51) * 2,
      );
    }

    const texture = new CanvasTexture(canvas);
    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;
    return texture;
  }, []);

  // roomSize가 바뀌면 텍스처 반복만 조절해 판자 문양이 늘어나지 않게 합니다.
  useEffect(() => {
    for (const texture of [woodColorMap, woodRoughnessMap]) {
      if (!texture) continue;
      texture.repeat.set(textureRepeat, textureRepeat);
      texture.needsUpdate = true;
    }
  }, [woodColorMap, woodRoughnessMap, textureRepeat]);

  // 컴포넌트 언마운트 시 생성한 텍스처를 해제합니다.
  useEffect(() => {
    return () => {
      woodColorMap?.dispose();
      woodRoughnessMap?.dispose();
    };
  }, [woodColorMap, woodRoughnessMap]);

  return {
    color: "#ffffff",
    map: woodColorMap ?? undefined,
    roughnessMap: woodRoughnessMap ?? undefined,
    roughness: 0.82, // 실내 원목 바닥처럼 비교적 매트하게 유지
    metalness: 0.02,
  };
}
