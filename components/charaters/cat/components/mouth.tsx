import { CAT_COLORS } from "@/lib/three/cat-config";
import type { MoodBranch } from "@/lib/character/mood";
import { getMouthExpression } from "@/lib/character/moodExpression";
import { catMouthExpressionByMood } from "../lib/moodExpression";
import { useMemo } from "react";
import { CatmullRomCurve3, Vector3 } from "three";

type CatMouthProps = {
  faceZ: number;
  moodBranch: MoodBranch;
};

function CatMouth({ faceZ, moodBranch }: CatMouthProps) {
  const expression = getMouthExpression(catMouthExpressionByMood, moodBranch);

  // 기분 구간별 입 곡선 생성
  const mouthCurve = useMemo(
    () =>
      new CatmullRomCurve3(
        expression.points.map(
          (point) =>
            new Vector3(point.x, point.y, faceZ + point.zDelta),
        ),
      ),
    [expression.points, faceZ],
  );

  return (
    <mesh castShadow={false} receiveShadow={false}>
      <tubeGeometry
        args={[mouthCurve, 40, expression.tubeRadius, 6, false]}
      />
      <meshBasicMaterial color={CAT_COLORS.face} toneMapped={false} />
    </mesh>
  );
}

export default CatMouth;
