"use client";

import { GROUND_Y } from "@/lib/three/config";
import { ROOM_SIZE } from "@/lib/three/environment-config";
import { isPointInsideWall } from "@/lib/three/wall-collision";
import type { ThreeEvent } from "@react-three/fiber";

type ClickGroundProps = {
  onClickGround: (point: [number, number, number]) => void;
};

export function ClickGround({ onClickGround }: ClickGroundProps) {
  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    // 벽 위 클릭은 무시 (이동 구역 제한이 아닌 벽 충돌만 적용)
    if (isPointInsideWall(event.point.x, event.point.z)) return;
    onClickGround([event.point.x, GROUND_Y, event.point.z]);
  };

  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, GROUND_Y + 0.001, 0]}
      onClick={handleClick}
    >
      <planeGeometry args={[ROOM_SIZE, ROOM_SIZE]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  );
}

type ClickMarkerProps = {
  position: [number, number, number];
};

export function ClickMarker({ position }: ClickMarkerProps) {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[position[0], position[1] + 0.02, position[2]]}
    >
      <ringGeometry args={[0.12, 0.22, 32]} />
      <meshBasicMaterial color="#fafafa" transparent opacity={0.7} />
    </mesh>
  );
}
