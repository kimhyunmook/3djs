"use client";

import { DoubleSide } from "three";
import {
  getWindowPlacement,
  WINDOW_FRAME_THICKNESS,
  WINDOW_HEIGHT,
  WINDOW_WIDTH,
} from "@/lib/three/window-config";

/** 뒤쪽 벽 창문 */
export function Window({ skyColor = "#fffef5" }: { skyColor?: string }) {
  const { centerX, centerY, innerFaceZ, outerFaceZ } = getWindowPlacement();
  const frameZ = innerFaceZ + 0.01;

  return (
    <group name="window">
      {/* 창틀 상·하·좌·우 */}
      {(
        [
          [
            centerX,
            centerY + WINDOW_HEIGHT / 2 + WINDOW_FRAME_THICKNESS / 2,
            WINDOW_WIDTH + WINDOW_FRAME_THICKNESS * 2,
            WINDOW_FRAME_THICKNESS,
          ],
          [
            centerX,
            centerY - WINDOW_HEIGHT / 2 - WINDOW_FRAME_THICKNESS / 2,
            WINDOW_WIDTH + WINDOW_FRAME_THICKNESS * 2,
            WINDOW_FRAME_THICKNESS,
          ],
          [
            centerX - (WINDOW_WIDTH / 2 + WINDOW_FRAME_THICKNESS / 2),
            centerY,
            WINDOW_FRAME_THICKNESS,
            WINDOW_HEIGHT,
          ],
          [
            centerX + (WINDOW_WIDTH / 2 + WINDOW_FRAME_THICKNESS / 2),
            centerY,
            WINDOW_FRAME_THICKNESS,
            WINDOW_HEIGHT,
          ],
        ] as const
      ).map(([x, y, w, h], index) => (
        <mesh key={`frame-${index}`} position={[x, y, frameZ]}>
          <boxGeometry args={[w, h, WINDOW_FRAME_THICKNESS]} />
          <meshStandardMaterial color="#c9a87c" roughness={0.75} />
        </mesh>
      ))}

      {/* 창문 유리 */}
      <mesh position={[centerX, centerY, innerFaceZ + 0.015]}>
        <planeGeometry args={[WINDOW_WIDTH, WINDOW_HEIGHT]} />
        <meshPhysicalMaterial
          color="#dbeafe"
          transparent
          opacity={0.32}
          roughness={0.05}
          metalness={0.05}
          transmission={0.7}
          thickness={0.02}
          side={DoubleSide}
        />
      </mesh>

      {/* 창 밖 하늘 */}
      <mesh position={[centerX, centerY, outerFaceZ - 0.05]}>
        <planeGeometry args={[WINDOW_WIDTH * 1.25, WINDOW_HEIGHT * 1.25]} />
        <meshBasicMaterial color={skyColor} toneMapped={false} />
      </mesh>
    </group>
  );
}
