"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { DoubleSide, type Group } from "three";
import OutlineMesh from "../../common/OutlineMash";

/** 밥그릇 색상 */
const BOWL_COLORS = {
  outer: "#f28b82",
  inner: "#f4b8a8",
  rim: "#e06b5f",
  kibble: "#c4842a",
  kibbleHighlight: "#e0a84a",
  outline: "#1a1a1a",
} as const;

/** 고양이 앞 바닥에 놓이는 밥그릇 위치 */
const BOWL_POSITION: [number, number, number] = [0, 0.02, 0.62];

/** 사료 알갱이 배치 좌표 */
const KIBBLE_POSITIONS: [number, number, number][] = [
  [0, 0.045, 0],
  [-0.045, 0.04, 0.02],
  [0.05, 0.038, -0.015],
  [-0.02, 0.05, -0.03],
  [0.03, 0.042, 0.035],
  [-0.055, 0.036, -0.02],
  [0.015, 0.048, 0.01],
  [0.04, 0.04, 0.02],
];

type FoodBowlProps = {
  /** 밥먹기 중 표시 여부 */
  visible: boolean;
};

/** 고양이 앞에 나타나는 사료 담긴 밥그릇 */
function FoodBowl({ visible }: FoodBowlProps) {
  const groupRef = useRef<Group>(null);
  const showStartRef = useRef(0);
  const wasVisibleRef = useRef(false);

  const kibbleNodes = useMemo(
    () =>
      KIBBLE_POSITIONS.map((position, index) => (
        <mesh
          key={index}
          position={position}
          rotation={[0.2, index * 0.7, index * 0.4]}
          castShadow={false}
          receiveShadow={false}
        >
          <sphereGeometry args={[0.022, 8, 8]} />
          <meshToonMaterial
            color={index % 2 === 0 ? BOWL_COLORS.kibble : BOWL_COLORS.kibbleHighlight}
          />
        </mesh>
      )),
    [],
  );

  useFrame(({ clock }) => {
    const bowl = groupRef.current;
    if (!bowl) return;

    if (!visible) {
      wasVisibleRef.current = false;
      bowl.scale.setScalar(0);
      return;
    }

    const t = clock.elapsedTime;
    if (!wasVisibleRef.current) {
      showStartRef.current = t;
      wasVisibleRef.current = true;
    }

    const elapsed = t - showStartRef.current;
    const popIn = Math.min(elapsed / 0.25, 1);
    const easedPopIn = 1 - (1 - popIn) ** 3;
    const chew = Math.sin(elapsed * 10);

    bowl.scale.setScalar(easedPopIn);
    bowl.position.y = BOWL_POSITION[1] + Math.abs(chew) * 0.004 * easedPopIn;
  });

  if (!visible) return null;

  return (
    <group ref={groupRef} position={BOWL_POSITION}>
      {/* 그릇 바닥 */}
      <mesh position={[0, 0.012, 0]} castShadow={false} receiveShadow={false}>
        <cylinderGeometry args={[0.1, 0.11, 0.024, 20]} />
        <meshToonMaterial color={BOWL_COLORS.inner} />
      </mesh>

      {/* 그릇 외벽 */}
      <OutlineMesh scale={1.04} color={BOWL_COLORS.outline}>
        <cylinderGeometry args={[0.14, 0.1, 0.05, 20, 1, true]} />
      </OutlineMesh>
      <mesh castShadow={false} receiveShadow={false}>
        <cylinderGeometry args={[0.135, 0.095, 0.05, 20, 1, true]} />
        <meshToonMaterial color={BOWL_COLORS.outer} side={DoubleSide} />
      </mesh>

      {/* 그릇 테두리 */}
      <mesh position={[0, 0.026, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow={false} receiveShadow={false}>
        <torusGeometry args={[0.13, 0.012, 10, 24]} />
        <meshToonMaterial color={BOWL_COLORS.rim} />
      </mesh>

      {/* 사료 알갱이 */}
      <group position={[0, 0.02, 0]}>{kibbleNodes}</group>
    </group>
  );
}

export default FoodBowl;
