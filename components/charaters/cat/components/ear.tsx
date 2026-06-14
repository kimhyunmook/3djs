import { CAT_COLORS } from "@/lib/three/cat-config";
import OutlineMesh from "../../common/OutlineMash";

type CatEarProps = {
  position: [number, number, number];
  rotation: [number, number, number];
};
function CatEar({ position, rotation }: CatEarProps) {
  return (
    <group position={position} rotation={rotation}>
      <OutlineMesh scale={1.3} color={CAT_COLORS.outline}>
        <coneGeometry args={[0.16, 0.28, 4]} />
      </OutlineMesh>
      <mesh position={[0, 0.02, 0]} castShadow={false} receiveShadow={false}>
        <coneGeometry args={[0.14, 0.26, 4]} />
        <meshToonMaterial color={CAT_COLORS.body} />
      </mesh>
    </group>
  );
}

export default CatEar;
