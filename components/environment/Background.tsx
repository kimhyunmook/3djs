"use client";

import type { ReactNode } from "react";
import { Ceiling } from "./Ceiling";
import { Floor } from "./floor/Floor";
import { Walls } from "./Walls";
import { Window } from "./Window";

type BackgroundProps = {
  children: ReactNode;
  /** 창 밖 하늘 색상 (실시간 시간대 반영) */
  windowSkyColor?: string;
};

/** 바닥·벽 등 배경 메시를 담당하고, 씬 콘텐츠는 children으로 받음 */
export function Background({ children, windowSkyColor }: BackgroundProps) {
  return (
    <group name="background">
      <Floor kind="woodPlank" />
      <Walls />
      <Ceiling />
      <Window skyColor={windowSkyColor} />
      {children}
    </group>
  );
}
