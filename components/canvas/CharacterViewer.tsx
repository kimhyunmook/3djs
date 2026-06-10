"use client";

import dynamic from "next/dynamic";

const SceneCanvas = dynamic(() => import("@/components/canvas/SceneCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-zinc-950">
      <p className="text-sm text-zinc-400">3D 씬 준비 중...</p>
    </div>
  ),
});

export function CharacterViewer() {
  return (
    <div className="relative h-screen w-full bg-white">
      <SceneCanvas />
    </div>
  );
}
