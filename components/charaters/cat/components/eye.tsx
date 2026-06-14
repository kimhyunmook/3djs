import { CAT_COLORS } from "@/lib/three/cat-config";
import type { MoodBranch } from "@/lib/character/mood";
import { getEyeExpression } from "@/lib/character/moodExpression";
import { catEyeExpressionByMood } from "../lib/moodExpression";
import { useMemo } from "react";
import { CatmullRomCurve3, Vector3 } from "three";

type CatEyeProps = {
  x: number;
  faceZ: number;
  moodBranch: MoodBranch;
};

function CatEye({ x, faceZ, moodBranch }: CatEyeProps) {
  const expression = getEyeExpression(catEyeExpressionByMood, moodBranch);

  // 기분 구간별 웃는 눈(arc) 곡선 생성
  const arcCurve = useMemo(() => {
    const arc = expression.arc;
    if (!arc) return null;

    return new CatmullRomCurve3(
      arc.points.map((point) => new Vector3(point.x, point.y, point.z)),
    );
  }, [expression.arc]);

  if (expression.shape === "arc" && arcCurve && expression.arc) {
    return (
      <group
        position={[x, expression.yOffset, faceZ - 0.01]}
        scale={expression.scale}
        rotation={expression.rotation}
      >
        <mesh castShadow={false} receiveShadow={false}>
          <tubeGeometry
            args={[arcCurve, 24, expression.arc.tubeRadius, 4, false]}
          />
          <meshBasicMaterial color={CAT_COLORS.face} toneMapped={false} />
        </mesh>
      </group>
    );
  }

  return (
    <group
      position={[x, expression.yOffset, faceZ - 0.01]}
      scale={expression.scale}
      rotation={expression.rotation}
    >
      <mesh castShadow={false} receiveShadow={false}>
        <sphereGeometry args={[expression.radius, 16, 16]} />
        <meshBasicMaterial color={CAT_COLORS.face} toneMapped={false} />
      </mesh>
    </group>
  );
}

export default CatEye;
