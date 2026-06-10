"use client";

import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import { useState } from "react";
import { GROUND_Y, SHADOW_MAP_SIZE } from "@/lib/three/config";
import { Character } from "./Character";
import { ClickGround, ClickMarker } from "./ClickGround";

export function Experience() {
  const [target, setTarget] = useState<[number, number, number] | null>(null);

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[4, 6, 4]}
        intensity={1.1}
        castShadow
        shadow-mapSize={[SHADOW_MAP_SIZE, SHADOW_MAP_SIZE]}
        shadow-bias={-0.0001}
        shadow-camera-far={20}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
      />

      <Environment preset="city" />

      <ClickGround onClickGround={setTarget} />
      {target && <ClickMarker position={target} />}

      <Character
        target={target}
        onTargetReached={() => setTarget(null)}
      />

      <ContactShadows
        position={[0, GROUND_Y, 0]}
        opacity={0.45}
        scale={8}
        blur={2.5}
        far={3}
      />

      <OrbitControls
        makeDefault
        enablePan={false}
        minDistance={2.2}
        maxDistance={8}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.1}
        target={[0, 0.55, 0]}
      />
    </>
  );
}
