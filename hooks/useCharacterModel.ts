"use client";

import { MODEL_PATH } from "@/lib/three/config";
import { useGLTF } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import { SkeletonUtils } from "three-stdlib";
import type {
  UseCharacterModelOptions,
  UseCharacterModelReturn,
} from "@/hooks/types/type";

useGLTF.preload(MODEL_PATH);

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
