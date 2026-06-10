"use client";

import type { ReactNode } from "react";
import { Floor } from "./floor/Floor";
import { Walls } from "./Walls";

type BackgroundProps = {
  children: ReactNode;
};

/** 바닥·벽 등 배경 메시를 담당하고, 씬 콘텐츠는 children으로 받음 */
export function Background({ children }: BackgroundProps) {
  return (
    <group name="background">
      <Floor kind="woodPlank" />
      <Walls />
      {children}
    </group>
  );
}
