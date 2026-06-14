"use client";

import { Environment, OrbitControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useCallback, useEffect, useRef, useState } from "react";
import { MOUSE, Vector3 } from "three";
import type { Group } from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import useRealTimeSunlight from "@/hooks/useRealTimeSunlight";
import { Background } from "@/components/environment/Background";
import { Character } from "./Character";
import { ClickGround, ClickMarker } from "./ClickGround";
import { RealTimeSunlightLights } from "./RealTimeSunlightLights";

type ExperienceProps = {
  /** 현재 기분 수치 (0~100) */
  mood: number;
  /** 랜덤 자동 이동 가능 여부 */
  canAutoMove: boolean;
  /** 천장 햇빛 조명 켜짐 여부 */
  isSunlightOn: boolean;
  /** 밥주기 성공 시 증가해 먹기 모션을 트리거합니다. */
  feedActionKey?: number;
};

/** 햇빛 off 시 실내 기본 밝기 */
const AMBIENT_OFF_INTENSITY = 0.62;

export function Experience({ mood, canAutoMove, isSunlightOn, feedActionKey = 0 }: ExperienceProps) {
  const sunlight = useRealTimeSunlight();
  const [target, setTarget] = useState<[number, number, number] | null>(null);
  // 기본값: 캐릭터 팔로우 모드 ON
  const [isFollowCharacter, setIsFollowCharacter] = useState(true);
  // 캐릭터 루트 그룹 참조
  const characterRef = useRef<Group | null>(null);
  // OrbitControls 인스턴스 참조
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  // 타겟 높이를 고정해 시점이 바닥을 보지 않게 보정
  const followTargetOffsetRef = useRef(new Vector3(0, 0.55, 0));

  const handleCharacterGroupRef = useCallback((node: Group | null) => {
    characterRef.current = node;
  }, []);

  useEffect(() => {
    // Space 키로 캐릭터 팔로우 모드를 토글
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code !== "Space" || event.repeat) return;
      event.preventDefault();
      setIsFollowCharacter((prev) => !prev);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useFrame(() => {
    if (!isFollowCharacter || !characterRef.current || !controlsRef.current)
      return;

    const characterPosition = characterRef.current.position;
    const followTarget = new Vector3(
      characterPosition.x,
      characterPosition.y,
      characterPosition.z,
    ).add(followTargetOffsetRef.current);

    // 타겟만 따라가고 카메라 거리/각도는 OrbitControls가 유지 (휠 줌 가능)
    controlsRef.current.target.lerp(followTarget, 0.2);
    controlsRef.current.update();
  });

  return (
    <>
      <ambientLight
        intensity={
          isSunlightOn ? sunlight.ambientIntensity : AMBIENT_OFF_INTENSITY
        }
        color={isSunlightOn ? sunlight.ambientColor : "#fffaf8"}
      />
      {isSunlightOn && <RealTimeSunlightLights sunlight={sunlight} />}

      <Environment preset="apartment" />

      <Background windowSkyColor={isSunlightOn ? sunlight.windowSkyColor : "#fffef5"}>
        <ClickGround onClickGround={setTarget} />
        {target && <ClickMarker position={target} />}

        <Character
          mood={mood}
          canAutoMove={canAutoMove}
          feedActionKey={feedActionKey}
          target={target}
          onTargetReached={() => setTarget(null)}
          onGroupRef={handleCharacterGroupRef}
        />
      </Background>

      <OrbitControls
        ref={controlsRef}
        // 현재 씬의 기본 컨트롤러로 사용
        makeDefault
        // 화면 평행이동(Pan) 비활성화
        enablePan={false}
        // 카메라 최소 거리 (너무 가까이 접근 방지)
        minDistance={2.2}
        // 카메라 최대 거리 (더 넓은 화면을 볼 수 있게 확대)
        maxDistance={16}
        // 위에서 내려다보는 최소 각도 제한
        minPolarAngle={Math.PI / 5}
        // 아래에서 올려다보는 최대 각도 제한
        maxPolarAngle={Math.PI / 2.1}
        // 카메라가 회전할 기준 타겟
        target={[0, 0.55, 0]}
        // 우클릭 드래그 회전 속도 (기본값 1.0)
        rotateSpeed={0.4}
        mouseButtons={{
          // 휠 클릭 드래그: 줌(돌리)
          MIDDLE: MOUSE.DOLLY,
          // 우클릭 드래그: 카메라 회전
          RIGHT: MOUSE.ROTATE,
        }}
      />
    </>
  );
}
