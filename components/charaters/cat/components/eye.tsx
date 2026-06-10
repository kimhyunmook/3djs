import { CAT_COLORS } from "@/lib/three/cat-config";

function CatEye({ x, faceZ }: { x: number; faceZ: number }) {
  return (
    // 평면 원대신 얇은 구체(Sphere)를 사용하여 어느 각도에서나 자연스럽게 보이도록 수정
    <group position={[x, 0.06, faceZ - 0.01]} scale={[1, 1, 0.4]}>
      <mesh>
        <sphereGeometry args={[0.026, 16, 16]} />
        <meshBasicMaterial color={CAT_COLORS.face} toneMapped={false} />
      </mesh>
    </group>
  );
}

export default CatEye;
