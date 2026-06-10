"use client";

import { MODEL_PATH } from "@/lib/three/config";
import { useGLTF } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import type { AnimationClip, Object3D } from "three";
import { SkeletonUtils } from "three-stdlib";

useGLTF.preload(MODEL_PATH);

type UseCharacterModelOptions = {
  modelPath?: string;
};

type UseCharacterModelReturn = {
  clone: Object3D;
  animations: AnimationClip[];
};

export default function useCharacterModel({
  modelPath = MODEL_PATH,
}: UseCharacterModelOptions = {}): UseCharacterModelReturn {
  const { scene, animations } = useGLTF(modelPath);
  const clone = useMemo(() => SkeletonUtils.clone(scene), [scene]);

  useEffect(() => {
    clone.traverse((child) => {
      if ("isMesh" in child && child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [clone]);

  return { clone, animations };
}
