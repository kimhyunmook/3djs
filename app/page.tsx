import { CharacterViewer } from "@/components/canvas/CharacterViewer";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col border-2 border-red-500">
      <CharacterViewer />
    </main>
  );
}
