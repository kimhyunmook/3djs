import { ReactNode } from "react";
import { BackSide } from "three";

type OutlineMeshProps = {
  children: ReactNode;
  scale?: number | [number, number, number];
  color?: string;
};

function OutlineMesh({ children, scale = 1.06, color }: OutlineMeshProps) {
  // 귀는 균일 스케일, 머리는 타원 스케일 배열 지원
  const scaleVec: [number, number, number] =
    typeof scale === "number" ? [scale, scale, scale] : scale;

  return (
    <group scale={scaleVec}>
      <mesh>
        {children}
        <meshBasicMaterial color={color} side={BackSide} />
      </mesh>
    </group>
  );
}

export default OutlineMesh;
