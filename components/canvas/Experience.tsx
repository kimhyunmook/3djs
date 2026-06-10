"use client";

import { Environment, OrbitControls } from "@react-three/drei";
import { useState } from "react";
import { MOUSE } from "three";
import { SHADOW_MAP_SIZE } from "@/lib/three/config";
import { Background } from "@/components/environment/Background";
import { Character } from "./Character";
import { ClickGround, ClickMarker } from "./ClickGround";

export function Experience() {
  const [target, setTarget] = useState<[number, number, number] | null>(null);

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight
        // 광원의 위치 (x, y, z)
        position={[4, 6, 4]}
        // 광원 밝기
        intensity={1.1}
        // 그림자 생성 활성화
        castShadow
        // 그림자 맵 해상도 (값이 클수록 선명하지만 비용 증가)
        shadow-mapSize={[SHADOW_MAP_SIZE, SHADOW_MAP_SIZE]}
        // 그림자 떨림(아크네) 완화용 바이어스
        shadow-bias={-0.0001}
        // 그림자 카메라의 원거리 클리핑
        shadow-camera-far={20}
        // 그림자 카메라 좌측 범위
        shadow-camera-left={-4}
        // 그림자 카메라 우측 범위
        shadow-camera-right={4}
        // 그림자 카메라 상단 범위
        shadow-camera-top={4}
        // 그림자 카메라 하단 범위
        shadow-camera-bottom={-4}
      />

      <Environment preset="city" />

      <Background>
        <ClickGround onClickGround={setTarget} />
        {target && <ClickMarker position={target} />}

        <Character target={target} onTargetReached={() => setTarget(null)} />
      </Background>

      {/* <ContactShadows
        position={[0, GROUND_Y, 0]}
        opacity={0.45}
        scale={8}
        blur={2.5}
        far={3}
      /> */}

      <OrbitControls
        // 현재 씬의 기본 컨트롤러로 사용
        makeDefault
        // 화면 평행이동(Pan) 비활성화
        enablePan={false}
        // 카메라 최소 거리 (너무 가까이 접근 방지)
        minDistance={2.2}
        // 카메라 최대 거리 (더 넓은 화면을 볼 수 있게 확대)
        maxDistance={12}
        // 위에서 내려다보는 최소 각도 제한
        minPolarAngle={Math.PI / 5}
        // 아래에서 올려다보는 최대 각도 제한
        maxPolarAngle={Math.PI / 2.1}
        // 카메라가 회전할 기준 타겟
        target={[0, 0.55, 0]}
        mouseButtons={{
          // 좌클릭 드래그: 카메라 회전
          LEFT: MOUSE.ROTATE,
          // 휠 클릭 드래그: 줌(돌리)
          MIDDLE: MOUSE.DOLLY,
          // 우클릭 드래그: 카메라 회전
          RIGHT: MOUSE.ROTATE,
        }}
      />
    </>
  );
}
