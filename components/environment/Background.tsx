"use client";

import type { ReactNode } from "react";
import { getWallMeshConfigs } from "@/lib/three/wall-config";
import { Ceiling } from "./Ceiling";
import { Floor } from "./floor/Floor";
import { Wall } from "./wall/Wall";
import type { WallKind } from "./wall/kind";
import { Window } from "./Window";

type BackgroundProps = {
  children: ReactNode;
  /** 창 밖 하늘 색상 (실시간 시간대 반영) */
  windowSkyColor?: string;
  /** Wall에서 사용할 벽 종류 (기본값: basic) */
  wallKind?: WallKind;
};

/** 바닥·벽 등 배경 메시를 담당하고, 씬 콘텐츠는 children으로 받음 */
export function Background({
  children,
  windowSkyColor,
  wallKind = "basic",
}: BackgroundProps) {
  return (
    <group name="background">
      <Floor kind="woodPlank" />
      {getWallMeshConfigs().map((wall) => (
        <Wall
          key={`${wall.position.join("-")}`}
          position={wall.position}
          size={wall.size}
          kind={wallKind}
        />
      ))}
      <Ceiling />
      <Window skyColor={windowSkyColor} />
      {children}
    </group>
  );
}
