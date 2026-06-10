import { CAT_COLORS } from "@/lib/three/cat-config";
import { useMemo } from "react";
import { CatmullRomCurve3, Vector3 } from "three";

function CatMouth({ faceZ }: { faceZ: number }) {
  // 둥근 머리 표면(곡률)에 맞춰서 입 중심(X=0)으로 갈수록 Z축이 더 튀어나오도록 입체적 배치
  const mouthCurve = useMemo(
    () =>
      new CatmullRomCurve3([
        new Vector3(-0.06, 0.01, faceZ - 0.01), // 왼쪽 끝
        new Vector3(-0.03, -0.02, faceZ), // 왼쪽 아래 곡선
        new Vector3(0, 0.01, faceZ + 0.005), // 가운데 솟은 부분
        new Vector3(0.03, -0.02, faceZ), // 오른쪽 아래 곡선
        new Vector3(0.06, 0.01, faceZ - 0.01), // 오른쪽 끝
      ]),
    [],
  );

  return (
    <mesh>
      <tubeGeometry args={[mouthCurve, 40, 0.008, 6, false]} />
      <meshToonMaterial color={CAT_COLORS.face} />
    </mesh>
  );
}

export default CatMouth;
