import { CAT_COLORS } from "@/lib/three/cat-config";
import { type RefObject } from "react";

// 수염 한쪽당 3개 — 위·중앙·아래 각도
const WHISKER_ANGLES = [-0.15, 0, 0.15];
const WHISKER_SIDES = [-1.3, 1.3] as const;

type CatWhiskersProps = {
  faceZ: number;
  whiskerRefs?: RefObject<import("three").Group | null>[];
};

function CatWhiskers({ faceZ, whiskerRefs }: CatWhiskersProps) {
  return (
    <>
      {WHISKER_SIDES.map((side, sideIndex) => (
        <group
          key={side}
          ref={whiskerRefs?.[sideIndex]}
          position={[side * 0.16, 0.06, faceZ - 0.01]}
        >
          {WHISKER_ANGLES.map((angle, i) => (
            <mesh
              key={i}
              castShadow={false}
              receiveShadow={false}
              rotation={[angle, side * 0.4, 0]}
              position={[side * 0.14, (i - 1) * 0.05, -0.1]}
            >
              <boxGeometry args={[0.22, 0.018, 0.018]} />
              <meshBasicMaterial color={CAT_COLORS.face} toneMapped={false} />
            </mesh>
          ))}
        </group>
      ))}
    </>
  );
}

export default CatWhiskers;
