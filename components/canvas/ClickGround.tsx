"use client";

import { GROUND_Y } from "@/lib/three/config";
import type { ThreeEvent } from "@react-three/fiber";

type ClickGroundProps = {
  onClickGround: (point: [number, number, number]) => void;
};

export function ClickGround({ onClickGround }: ClickGroundProps) {
  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    onClickGround([event.point.x, GROUND_Y, event.point.z]);
  };

  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, GROUND_Y + 0.001, 0]}
      onClick={handleClick}
    >
      <planeGeometry args={[20, 20]} />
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
