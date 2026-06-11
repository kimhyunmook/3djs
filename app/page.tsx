import { CharacterViewer } from "@/components/canvas/CharacterViewer";
import { CharacterChat } from "@/components/CharacterChat";
import { CharacterSpeechProvider } from "@/components/CharacterSpeechProvider";

export default function Home() {
  return (
    <CharacterSpeechProvider>
      <main className="flex flex-1 flex-col overflow-hidden border-2 border-red-500">
        <CharacterViewer />
        <CharacterChat />
      </main>
    </CharacterSpeechProvider>
  );
}
